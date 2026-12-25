export const id = 350;
export const ids = [350];
export const modules = {
  44521: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Jr
    });
    var kt = Bt(69),
      St = Bt(91),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(4610),
      Yt = Bt(42143),
      Dt = Bt(1452),
      dt = Bt(39160),
      xt = Bt(7197),
      nt = Bt(44529),
      Ut = Bt(44464),
      Mt = Bt(1902),
      it = Bt(1787),
      Wt = Bt(1815),
      ft = Bt(44532),
      Kt = Bt(44458),
      Zt = Bt(455),
      Xt = Bt(147);
    const Qt = 5;

    function wt(tt, rt) {
      return null !== rt && tt.achName.toLowerCase() === rt.toLowerCase()
    }
    var ht = Bt(5731),
      Ot = Bt(5077),
      jt = Bt(1366),
      Pt = Bt(2153),
      ct = Bt(44539),
      bt = Bt(1338);

    function mt(tt) {
      let {
        friends: rt,
        achievementKey: Bt,
        companion: St
      } = tt;
      const {
        t: Nt,
        selectedLanguage: Lt
      } = (0, Dt.B)(), {
        userContext: Yt
      } = (0, jt.e)(), [dt, xt] = (0, kt.useState)(null), [nt, Ut] = (0, kt.useState)(null), Mt = (0, kt.useRef)(!0);
      (0, kt.useEffect)((() => (Mt.current = !0, () => {
        Mt.current = !1
      })), []);
      const it = function(tt, rt, Bt) {
        const kt = (0, Xt.c)(tt.achHeld, rt);
        if (!kt) return null;
        const St = kt.achNamed.map((rt => tt.achFriends[rt]));
        null !== kt.achWith && (St.push(tt.achFriends[kt.achWith]), St.sort(((tt, rt) => tt.achName.localeCompare(rt.achName))));
        const Nt = tt => wt(tt, Bt),
          gt = St.some(Nt),
          Lt = gt ? kt.achCount - 1 : kt.achCount;
        return 0 === Lt ? null : {
          count: Lt,
          named: St.filter((tt => !Nt(tt))).slice(0, Qt),
          others: gt
        }
      }(rt, Bt, St);
      if (!it) return null;
      const ft = (null === dt || void 0 === dt ? void 0 : dt.key) === Bt ? function(tt, rt) {
          return tt.filter((tt => !wt(tt, rt)))
        }(dt.friends, St) : null,
        Kt = ft && ft.length > 0 ? ft : null,
        Zt = null !== Kt && void 0 !== Kt ? Kt : it.named,
        ht = Kt ? 0 : it.count - it.named.length,
        Ot = Kt ? Kt.length : it.count;
      return (0, bt.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, bt.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, bt.jsx)(Wt.b, {
            name: "user-group"
          }), yt(Nt, Ot.toLocaleString(Lt.code), 1 === Ot, it.others)]
        }), Zt.length > 0 && (0, bt.jsxs)("span", {
          className: gt()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Kt
          }),
          children: [Zt.map((tt => (0, bt.jsx)(Ft, {
            friend: tt
          }, tt.achName))), ht > 0 && (0, bt.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: nt === Bt,
            onClick: () => {
              if (nt === Bt) return;
              const tt = Bt;
              Ut(tt), (0, ct.c)(Yt, tt).then((rt => {
                Mt.current && rt && rt.length > 0 && xt({
                  key: tt,
                  friends: rt
                })
              })).catch((tt => {
                console.error("Failed to load an achievement's friends", tt), Mt.current && Pt.m.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Mt.current && Ut((rt => rt === tt ? null : rt))
              }))
            },
            children: Nt("achievements:friendsMore", {
              count: ht.toLocaleString(Lt.code)
            })
          })]
        })]
      })
    }

    function yt(tt, rt, Bt, kt) {
      return kt ? Bt ? tt("achievements:otherFriendsHaveOne") : tt("achievements:otherFriendsHaveMany", {
        count: rt
      }) : Bt ? tt("achievements:friendsHaveOne") : tt("achievements:friendsHaveMany", {
        count: rt
      })
    }

    function Ft(tt) {
      let {
        friend: rt
      } = tt;
      const Bt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => () => {
        Ot.d.release(Bt)
      }), []), (0, bt.jsx)("button", {
        ref: Bt,
        type: "button",
        className: "AchievementFriendName",
        [Ot.e]: !0,
        onClick: () => {
          const tt = (0, ht.b)(rt.achName);
          Ot.d.toggle(Bt, {
            playerSocialPreview: null !== tt && void 0 !== tt ? tt : pt(rt),
            isFriend: !0,
            showLocation: void 0 !== tt,
            anchor: Bt.current
          })
        },
        children: rt.achName
      })
    }

    function pt(tt) {
      return {
        isError: !1,
        name: tt.achName,
        urlId: tt.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Zt.c,
        location: {
          status: "offline"
        }
      }
    }
    var st = Bt(42105),
      Ct = Bt(44461),
      Vt = Bt(44509),
      Tt = Bt(44447),
      ut = Bt(44471),
      Jt = Bt(42139),
      At = Bt(1540);

    function qt(tt) {
      let {
        badge: rt,
        snapshot: Bt,
        context: St,
        shownKey: Nt,
        onShowTier: Lt,
        onClose: Yt,
        nowMs: dt
      } = tt;
      const {
        t: nt,
        selectedLanguage: it
      } = (0, Dt.B)(), Zt = (0, Ut.t)(rt, Nt), Xt = (0, Ut.p)(rt, Zt), Qt = null === Zt.unlockedAt, wt = (0, Jt.j)(nt, Zt), ht = Qt ? Zt : rt.next, Ot = null === ht || null === ht.countsIn || ht.hidden ? null : (0, Jt.h)(nt, ht.countsIn, ht.scope, ht.countsInMaxPerMinute), jt = St.rarities.get(Zt.key), Pt = Qt || Zt.toClaim ? (0, Jt.M)(nt, it.code, Zt.xp) : null, ct = (0, Ct.k)(nt, it.code, Zt, dt), yt = (0, kt.useRef)(null), Ft = (0, kt.useRef)(null), {
        after: pt
      } = (0, xt.g)(yt, "y", Zt.key), Vt = (0, kt.useRef)(!0);
      return (0, kt.useEffect)((() => {
        var tt;
        null === Nt || Vt.current || (null === (tt = Ft.current) || void 0 === tt || tt.focus());
        Vt.current = !1
      }), [Nt]), (0, bt.jsxs)(At.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: yt,
        className: gt()("AchievementCabinetDetail", (0, Kt.e)(Zt.difficulty), {
          MoreBelow: pt
        }),
        children: [(0, bt.jsx)(Mt.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: nt("notifications:close"),
          onClick: Yt,
          children: (0, bt.jsx)(Wt.b, {
            name: "xmark"
          })
        }), (0, bt.jsxs)("div", {
          ref: Ft,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, bt.jsx)(st.c, {
            className: "AchievementCabinetDetailIcon",
            scope: Zt.scope,
            id: Zt.id,
            locked: Qt,
            hidden: Zt.hidden
          }), (0, bt.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, bt.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Jt.B)(nt, Zt)
            }), (0, bt.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, bt.jsx)("span", {
                children: (0, Jt.t)(nt, Zt.scope)
              }), Zt.tier && (0, bt.jsx)("span", {
                children: (0, Jt.w)(nt, Zt.tier)
              }), (0, bt.jsx)(Kt.b, {
                difficulty: Zt.difficulty
              }), null !== Pt && (0, bt.jsx)("span", {
                children: Pt
              }), Zt.toClaim && (0, bt.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: nt("achievements:toClaimTag")
              }), null !== ct && (0, bt.jsx)("span", {
                children: ct
              })]
            })]
          })]
        }), (wt || null !== Ot) && (0, bt.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [wt, null !== Ot && (0, bt.jsx)(ot, {
            text: Ot
          })]
        }), (0, bt.jsx)(zt, {
          view: Zt
        }), jt && (0, bt.jsx)(ut.e, {
          rarity: jt
        }), null !== Zt.companion && (0, bt.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, bt.jsx)(Wt.b, {
            name: "user-group"
          }), nt("achievements:earnedWith", {
            name: Zt.companion
          })]
        }), St.friends && (0, bt.jsx)(mt, {
          friends: St.friends,
          achievementKey: Zt.key,
          companion: Zt.companion
        }), (St.claims || St.saveShowcase) && (0, bt.jsxs)("div", {
          className: gt()("AchievementCabinetDetailActions", {
            Hidden: Qt
          }),
          children: [St.claims && (0, bt.jsx)(ft.h, {
            badge: rt,
            claims: St.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== rt.face.unlockedAt && St.saveShowcase && (0, bt.jsx)(et, {
            badge: rt,
            snapshot: Bt,
            save: St.saveShowcase
          })]
        }), Xt.length > 0 && (0, bt.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Xt.map((tt => (0, bt.jsx)("li", {
            children: (0, bt.jsx)(lt, {
              view: tt,
              next: tt === rt.next,
              onPick: () => {
                Lt(tt.key)
              }
            })
          }, tt.key)))
        })]
      })
    }

    function zt(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, Dt.B)();
      return null !== rt.unlockedAt ? (0, bt.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: rt.undated ? Bt("achievements:earned") : Bt("achievements:unlockedOn", {
          date: (0, Jt.c)(kt.code, rt.unlockedAt)
        })
      }) : rt.hidden ? (0, bt.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Bt("achievements:secretProgress")
      }) : rt.progress && (0, bt.jsx)(Tt.c, {
        value: rt.progress.value,
        target: rt.progress.target
      })
    }

    function lt(tt) {
      let {
        view: rt,
        next: Bt,
        onPick: kt
      } = tt;
      const {
        t: St,
        selectedLanguage: Nt
      } = (0, Dt.B)(), Lt = null === rt.unlockedAt, Yt = Lt ? (0, Jt.M)(St, Nt.code, rt.xp) : rt.undated ? St("achievements:earned") : (0, Jt.c)(Nt.code, rt.unlockedAt);
      return (0, bt.jsxs)("button", {
        type: "button",
        className: gt()("AchievementCabinetTier", (0, Kt.e)(rt.difficulty), {
          Locked: Lt,
          Next: Bt
        }),
        onClick: kt,
        children: [(0, bt.jsx)(st.c, {
          scope: rt.scope,
          id: rt.id,
          locked: Lt,
          hidden: rt.hidden,
          lockBadge: !1
        }), (0, bt.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, bt.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, bt.jsx)("span", {
              children: (0, Jt.B)(St, rt)
            }), (0, bt.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, bt.jsx)(Kt.b, {
                difficulty: rt.difficulty
              }), null !== Yt && (0, bt.jsxs)("span", {
                children: [Yt, rt.toClaim && (0, bt.jsxs)(bt.Fragment, {
                  children: [" \xb7 ", (0, bt.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: St("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, bt.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Jt.j)(St, rt)
          }), Bt && (0, bt.jsx)(zt, {
            view: rt
          })]
        })]
      })
    }

    function ot(tt) {
      let {
        text: rt
      } = tt;
      return (0, bt.jsx)(it.h, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, bt.jsx)("div", {
          className: "CircleInfoTooltip",
          children: rt
        }),
        children: (0, bt.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": rt,
          children: (0, bt.jsx)(Wt.b, {
            name: "circle-question"
          })
        })
      })
    }

    function et(tt) {
      let {
        badge: rt,
        snapshot: Bt,
        save: St
      } = tt;
      const {
        t: Nt
      } = (0, Dt.B)(), [gt, Lt] = (0, kt.useState)(!1), dt = (0, Vt.h)(), [xt, nt] = (0, kt.useState)(null), ft = tt => (0, Ut.c)(rt, tt), Kt = Bt.showcase.some(ft), Zt = !Kt && Bt.showcase.length >= Yt.e;
      return (0, bt.jsxs)(bt.Fragment, {
        children: [(0, bt.jsx)(it.h, {
          tooltipInner: Nt("achievements:showcaseFull"),
          hideTooltip: !Zt,
          children: (0, bt.jsxs)(Mt.X, {
            className: "AchievementCabinetDetailAction",
            active: Kt,
            disabled: Zt || gt || dt,
            onClick: () => {
              const tt = rt.face.key;
              Lt(!0), nt(null), St(Kt ? Bt.showcase.filter((tt => !ft(tt))) : [...Bt.showcase, tt]).catch((rt => {
                console.warn("Couldn't save the achievement showcase", rt), nt(tt)
              })).finally((() => {
                Lt(!1)
              }))
            },
            children: [(0, bt.jsx)(Wt.b, {
              name: "star"
            }), Nt(Kt ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), xt === rt.face.key && (0, bt.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Nt("achievements:showcaseFailed")
        })]
      })
    }
    var Ht = Bt(155);
    const vt = (0, kt.memo)((function(tt) {
      let {
        badge: rt,
        rarities: Bt,
        picked: kt,
        onPick: St,
        dragProps: Nt,
        endsIn: Lt = null,
        caption: Yt = null
      } = tt;
      const {
        t: dt,
        selectedLanguage: xt
      } = (0, Dt.B)(), {
        face: nt
      } = rt, Mt = rt.tiers.length > 1, it = Bt.get(nt.key), Wt = (0, Ut.h)(rt), ft = null !== Wt, Kt = [(0, Jt.B)(dt, nt), ...it ? [(0, Jt.r)(dt, xt.code, it)] : [], ...ft ? [dt("achievements:toClaimTag")] : [], ...Lt ? [(0, Jt.p)(dt, xt.code, Lt)] : [], ...null !== Yt ? [Yt] : []].join(" \xb7 ");
      return (0, bt.jsxs)("button", {
        ...Nt,
        type: "button",
        className: gt()("AchievementCabinetBadge", {
          Picked: kt,
          ToClaim: ft
        }),
        "aria-pressed": kt,
        title: Kt,
        onClick: tt => {
          St(rt.key, tt.currentTarget)
        },
        children: [(0, bt.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, bt.jsx)(st.c, {
            scope: nt.scope,
            id: nt.id,
            locked: null === nt.unlockedAt,
            hidden: nt.hidden,
            lockBadge: !1
          }), Wt && (0, bt.jsx)("span", {
            className: gt()("AchievementCabinetBadgeClaim", {
              Here: Wt.here
            })
          }), Lt && (0, bt.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Jt.A)(dt, xt.code, Lt)
          }), Mt && (0, bt.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: rt.tiers.map((tt => (0, bt.jsx)("span", {
              className: gt()("AchievementCabinetBadgeTier", {
                Earned: null !== tt.unlockedAt,
                ToClaim: tt.toClaim
              })
            }, tt.key)))
          })]
        }), null !== Yt && (0, bt.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Yt
        })]
      })
    }), It);

    function It(tt, rt) {
      let {
        endsIn: Bt = null,
        ...kt
      } = tt, {
        endsIn: St = null,
        ...Nt
      } = rt;
      return (0, Ht.cd)(kt, Nt) && (0, Ht.cd)(Bt, St)
    }
    var Gt = Bt(44468);

    function Rt(tt) {
      let {
        snapshot: rt,
        set: Bt,
        badges: kt,
        summary: St,
        retiresAtMs: Nt,
        nowMs: Lt,
        rarities: Yt,
        picked: dt,
        onPick: xt,
        dragProps: nt,
        sectionRef: Ut
      } = tt;
      const {
        t: Mt,
        selectedLanguage: it
      } = (0, Dt.B)(), ft = it.code, Kt = (0, Gt.w)(rt, Bt.scope), Zt = null === Nt || St.mastered ? null : (0, Ct.c)(Nt, Lt), Xt = Mt("achievements:toClaim", {
        count: St.toClaim.toLocaleString(ft)
      });
      return (0, bt.jsxs)("section", {
        ref: Ut,
        className: "AchievementCabinetShelf",
        children: [(0, bt.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [St.mastered && (0, bt.jsx)(Wt.b, {
            name: "crown"
          }), (0, bt.jsx)("span", {
            children: (0, Jt.t)(Mt, Bt.scope)
          }), Kt > 0 && (0, bt.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Kt ? Mt("achievements:secretsEarnedOne") : Mt("achievements:secretsEarnedMany", {
              count: Kt.toLocaleString(ft)
            })
          }), Zt && (0, bt.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, Jt.p)(Mt, ft, Zt)
          }), (0, bt.jsx)("span", {
            className: gt()("AchievementCabinetShelfCount", {
              Mastered: St.mastered
            }),
            children: Mt("achievements:unlockedCount", {
              unlocked: St.unlocked,
              total: St.total
            })
          }), St.toClaim > 0 && (0, bt.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: Xt,
            "aria-label": Xt,
            children: St.toClaim.toLocaleString(ft)
          })]
        }), (0, bt.jsx)(At.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: kt.map((tt => {
            const rt = (0, Ct.e)(tt, Lt);
            return (0, bt.jsx)(vt, {
              badge: tt,
              rarities: Yt,
              picked: tt === dt,
              onPick: xt,
              dragProps: nt(tt),
              endsIn: null === rt || rt === Nt ? null : (0, Ct.c)(rt, Lt)
            }, tt.key)
          }))
        })]
      })
    }

    function Et(tt) {
      let {
        groups: rt,
        rarities: Bt,
        picked: kt,
        onPick: St,
        dragProps: Nt
      } = tt;
      const {
        t: gt,
        selectedLanguage: Lt
      } = (0, Dt.B)();
      return (0, bt.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, bt.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, bt.jsx)("span", {
            children: gt("achievements:limitedTime")
          })
        }), rt.map((tt => {
          var rt;
          let {
            set: Yt,
            badges: Dt
          } = tt;
          return (0, bt.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Yt && (0, bt.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Jt.t)(gt, Yt.scope)
            }), (0, bt.jsx)(At.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Dt.map((tt => {
                const rt = (0, Ct.o)(tt.face.definition);
                return (0, bt.jsx)(vt, {
                  badge: tt,
                  rarities: Bt,
                  picked: tt === kt,
                  onPick: St,
                  dragProps: Nt(tt),
                  caption: null === rt ? null : (0, Jt.f)(Lt.code, rt)
                }, tt.key)
              }))
            })]
          }, null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.scope) && void 0 !== rt ? rt : "")
        }))]
      })
    }
    var tr = Bt(44545),
      rr = Bt(39169);

    function Br(tt) {
      let {
        tabs: rt,
        onPick: Bt
      } = tt;
      const St = (0, kt.useRef)(null),
        Nt = rt.map((tt => tt.value)).join(),
        {
          before: Lt,
          after: Yt
        } = (0, xt.g)(St, "x", Nt),
        Dt = (tt, rt) => {
          const Bt = St.current,
            kt = tt * Bt.clientWidth * .75,
            Nt = (0, xt.c)(Bt, "x", Bt.scrollLeft + kt),
            gt = tt < 0 ? Bt.firstElementChild : Bt.lastElementChild;
          (tt < 0 ? !Nt.before : !Nt.after) && gt instanceof HTMLElement && document.activeElement === rt && rt.matches(":focus-visible") && gt.focus({
            preventScroll: !0
          }), Bt.scrollBy({
            left: kt,
            behavior: "smooth"
          })
        };
      return (0, bt.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Lt && (0, bt.jsx)(kr, {
          direction: -1,
          onClick: Dt
        }), (0, bt.jsx)("div", {
          ref: St,
          className: gt()("AchievementSetPicker", {
            FadeBefore: Lt,
            FadeAfter: Yt
          }),
          children: rt.map((tt => (0, bt.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Mt.hb,
            onClick: () => {
              Bt(tt.value)
            },
            children: [(0, bt.jsx)(rr.b, {
              icon: tt.icon
            }), tt.label]
          }, tt.value)))
        }), Yt && (0, bt.jsx)(kr, {
          direction: 1,
          onClick: Dt
        })]
      })
    }

    function kr(tt) {
      let {
        direction: rt,
        onClick: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, bt.jsx)("button", {
        type: "button",
        className: gt()("AchievementSetPickerArrow", rt < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": kt(rt < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: tt => {
          Bt(rt, tt.currentTarget)
        },
        children: (0, bt.jsx)(Wt.b, {
          name: rt < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Sr = Bt(44547);
    const Nr = "Held";

    function gr(tt) {
      return tt.classList.contains(Nr)
    }

    function Lr(tt) {
      tt.classList.remove(Nr), tt.style.flexBasis = ""
    }

    function Yr(tt, rt, Bt) {
      const kt = function(tt, rt, Bt) {
        const kt = tt.scrollHeight - rt.offsetHeight - Bt;
        return tt.scrollTop + tt.clientHeight - kt
      }(tt, rt, Bt);
      return kt <= 0 ? null : Math.max(0, Math.ceil(kt - Bt))
    }

    function Dr(tt, rt) {
      null !== rt ? (tt.classList.add(Nr), tt.style.flexBasis = `${rt}px`) : Lr(tt)
    }

    function dr(tt, rt, Bt) {
      if (!gr(rt)) return;
      const kt = Yr(tt, rt, Bt);
      (null === kt || kt < rt.offsetHeight) && Dr(rt, kt)
    }

    function xr(tt, rt, Bt) {
      const St = (0, kt.useRef)(null),
        Nt = (0, kt.useCallback)((() => parseFloat(getComputedStyle(rt.current).rowGap) || 0), [rt]),
        gt = (0, kt.useCallback)((() => {
          var rt, Bt, kt;
          rt = tt.current, Bt = St.current, kt = Nt(), Bt.offsetHeight > 0 && Dr(Bt, Yr(rt, Bt, kt))
        }), [tt, Nt]),
        Lt = (0, kt.useCallback)((() => {
          Lr(St.current)
        }), []),
        Yt = (0, kt.useCallback)((() => {
          gr(St.current) && dr(tt.current, St.current, Nt())
        }), [tt, Nt]);
      return (0, kt.useEffect)((() => {
        const kt = tt.current,
          gt = rt.current;
        if (null === kt || null === gt) return;
        let Lt = 0;
        const Yt = new ResizeObserver((() => {
          cancelAnimationFrame(Lt), Lt = requestAnimationFrame((() => {
            const tt = St.current;
            null !== tt && gr(tt) && (window.matchMedia(Bt).matches ? dr(kt, tt, Nt()) : Lr(tt))
          }))
        }));
        return Yt.observe(kt), Yt.observe(gt), () => {
          Yt.disconnect(), cancelAnimationFrame(Lt)
        }
      }), [tt, rt, Bt, Nt]), {
        spaceRef: St,
        closing: gt,
        release: Lt,
        onShelvesScroll: Yt
      }
    }

    function nr(tt, rt, Bt) {
      const kt = [...tt];
      return Bt < kt.length ? [kt[rt], kt[Bt]] = [kt[Bt], kt[rt]] : kt.push(...kt.splice(rt, 1)), kt
    }

    function Ur(tt, rt, Bt) {
      let kt;
      if ("shelf" === rt.from) {
        if (null === rt.badge.face.unlockedAt || "off" === Bt) return null;
        kt = function(tt, rt, Bt) {
          const kt = tt.findIndex((tt => (0, Ut.c)(rt, tt))),
            St = [...tt];
          return -1 !== kt ? (St[kt] = rt.face.key, nr(St, kt, Bt)) : (Bt < St.length ? St[Bt] = rt.face.key : St.push(rt.face.key), St)
        }(tt, rt.badge, Bt)
      } else {
        if (rt.index < 0 || rt.index >= tt.length) return null;
        const {
          index: St
        } = rt;
        kt = "off" === Bt ? tt.filter(((tt, rt) => rt !== St)) : nr(tt, St, Bt)
      }
      return kt.length === tt.length && kt.every(((rt, Bt) => rt === tt[Bt])) || kt.length > Yt.e ? null : kt
    }
    const Mr = 400,
      ir = 8,
      Wr = 24,
      fr = 48,
      Kr = .84,
      Zr = 50,
      Xr = "data-achievement-drop",
      Qr = {
        phase: "idle"
      },
      wr = {
        type: "none"
      };

    function hr(tt, rt) {
      return {
        state: tt,
        effect: rt
      }
    }

    function Or(tt) {
      return hr(Qr, "dragging" === tt.phase ? {
        type: "cancel"
      } : "pending" === tt.phase ? {
        type: "release"
      } : wr)
    }

    function jr(tt, rt, Bt) {
      return Math.hypot(rt - tt.startX, Bt - tt.startY) > ir
    }

    function Pr(tt) {
      return String(tt)
    }
    var cr = Bt(13329);
    const br = 600,
      mr = 150;

    function yr(tt, rt) {
      var Bt, kt, St;
      return "off" === (St = null === (Bt = document.elementFromPoint(tt, rt)) || void 0 === Bt || null === (kt = Bt.closest(`[${Xr}]`)) || void 0 === kt ? void 0 : kt.getAttribute(Xr)) || "row" === St ? St : null !== St && void 0 !== St && /^\d+$/.test(St) ? Number(St) : null
    }

    function Fr(tt) {
      const rt = new AbortController;
      window.addEventListener("click", (Bt => {
        Bt.target instanceof Node && tt.contains(Bt.target) && (Bt.preventDefault(), Bt.stopPropagation()), rt.abort()
      }), {
        capture: !0,
        signal: rt.signal
      }), setTimeout((() => {
        rt.abort()
      }), br)
    }

    function pr(tt, rt, Bt, kt, St, Nt, gt) {
      let Lt, Yt = Qr,
        Dt = 0,
        dt = 0,
        xt = null,
        nt = {
          x: tt.clientX,
          y: tt.clientY
        },
        Ut = !1,
        Mt = !1;
      const it = new AbortController,
        Wt = tt.target instanceof Node && tt.target !== rt ? tt.target : null;
      null === Wt || void 0 === Wt || Wt.addEventListener("touchmove", St, {
        passive: !1,
        signal: it.signal
      });
      const ft = () => {
          if (null === xt) return null;
          const tt = (rt = nt.x, Bt = nt.y, kt = xt.height, {
            x: rt,
            y: Bt - Wr - kt / 2
          });
          var rt, Bt, kt;
          xt.moveTo(tt.x, tt.y);
          const St = yr(tt.x, tt.y);
          return Mt = "number" === typeof St || "row" === St, "row" === St ? null : St
        },
        Kt = (tt, rt) => {
          nt = {
            x: tt,
            y: rt
          }, Nt().over(Bt, ft())
        },
        Zt = tt => {
          const rt = tt - dt;
          if (dt = tt, Dt = requestAnimationFrame(Zt), null === kt || !Ut || Mt) return;
          const Bt = kt.getBoundingClientRect(),
            St = kt.scrollTop;
          kt.scrollTop += function(tt, rt, Bt, kt) {
            const St = Math.min(fr, (Bt - rt) / 3);
            if (St <= 0) return 0;
            const Nt = tt < rt + St ? -(rt + St - tt) : tt > Bt - St ? tt - (Bt - St) : 0;
            if (0 === Nt) return 0;
            const gt = Math.ceil(Kr * Math.min(kt, Zr) * Math.min(1, Math.abs(Nt) / St));
            return Math.sign(Nt) * gt
          }(nt.y, Bt.top, Bt.bottom, rt), kt.scrollTop !== St && Kt(nt.x, nt.y)
        },
        Xt = tt => {
          var Bt;
          clearTimeout(Lt), cancelAnimationFrame(Dt), it.abort(), null === (Bt = xt) || void 0 === Bt || Bt.remove(), xt = null, tt && Fr(rt), gt()
        },
        Qt = tt => {
          switch (tt.type) {
            case "none":
              return;
            case "wait":
              return void(Lt = setTimeout((() => {
                wt({
                  type: "hold"
                })
              }), Mr));
            case "release":
              return void Xt(!1);
            case "pickUp":
              return cr.f.play("badgePickedUp"), xt = function(tt) {
                var rt, Bt;
                const kt = null !== (rt = tt.querySelector(".AchievementIcon")) && void 0 !== rt ? rt : tt,
                  St = document.createElement("div");
                St.className = "AchievementShowcaseTouchDragBadge", St.style.fontSize = getComputedStyle(tt).fontSize, St.append(kt.cloneNode(!0)), (null !== (Bt = tt.closest(".AchievementCabinetView")) && void 0 !== Bt ? Bt : document.body).append(St);
                const Nt = St.getBoundingClientRect();
                return {
                  height: Nt.height,
                  moveTo: (tt, rt) => {
                    St.style.transform = `translate(${tt-Nt.left-Nt.width/2}px, ${rt-Nt.top-Nt.height/2}px)`
                  },
                  remove: () => {
                    St.remove()
                  }
                }
              }(rt), Nt().pickUp(Bt), Kt(tt.x, tt.y), void(Dt = requestAnimationFrame((tt => {
                dt = tt, Zt(tt)
              })));
            case "drag":
              return Ut = tt.moved, void Kt(tt.x, tt.y);
            case "drop": {
              nt = {
                x: tt.x,
                y: tt.y
              };
              const rt = ft();
              return Xt(!0), void Nt().drop(Bt, rt)
            }
            case "cancel":
              return Xt(!0), void Nt().cancel();
            case "tap":
              return Xt(!1), Nt().cancel(), rt.click(), void Fr(rt)
          }
        },
        wt = tt => {
          const rt = function(tt, rt) {
            switch (rt.type) {
              case "press": {
                if ("idle" !== tt.phase) return hr(tt, wr);
                const {
                  pointerId: Bt,
                  x: kt,
                  y: St
                } = rt;
                return hr({
                  phase: "pending",
                  pointerId: Bt,
                  startX: kt,
                  startY: St,
                  x: kt,
                  y: St
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === tt.phase || rt.pointerId === tt.pointerId ? hr(tt, wr) : Or(tt);
              case "move": {
                if ("idle" === tt.phase || rt.pointerId !== tt.pointerId) return hr(tt, wr);
                const {
                  x: Bt,
                  y: kt
                } = rt;
                if ("pending" === tt.phase) return jr(tt, Bt, kt) ? Or(tt) : hr({
                  ...tt,
                  x: Bt,
                  y: kt
                }, wr);
                const St = tt.moved || jr(tt, Bt, kt);
                return hr({
                  ...tt,
                  moved: St
                }, {
                  type: "drag",
                  x: Bt,
                  y: kt,
                  moved: St
                })
              }
              case "hold":
                return "pending" !== tt.phase ? hr(tt, wr) : hr({
                  phase: "dragging",
                  pointerId: tt.pointerId,
                  startX: tt.startX,
                  startY: tt.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: tt.x,
                  y: tt.y
                });
              case "up":
                return "idle" === tt.phase || rt.pointerId !== tt.pointerId ? hr(tt, wr) : "pending" === tt.phase ? hr(Qr, {
                  type: "release"
                }) : hr(Qr, tt.moved || jr(tt, rt.x, rt.y) ? {
                  type: "drop",
                  x: rt.x,
                  y: rt.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === tt.phase || void 0 !== rt.pointerId && rt.pointerId !== tt.pointerId ? hr(tt, wr) : Or(tt)
            }
          }(Yt, tt);
          Yt = rt.state, Qt(rt.effect)
        },
        {
          signal: ht
        } = it;
      return window.addEventListener("pointerdown", (tt => {
        wt({
          type: "pointerDown",
          pointerId: tt.pointerId
        })
      }), {
        capture: !0,
        signal: ht
      }), window.addEventListener("pointermove", (tt => {
        wt({
          type: "move",
          pointerId: tt.pointerId,
          x: tt.clientX,
          y: tt.clientY
        })
      }), {
        signal: ht
      }), window.addEventListener("pointerup", (tt => {
        wt({
          type: "up",
          pointerId: tt.pointerId,
          x: tt.clientX,
          y: tt.clientY
        })
      }), {
        signal: ht
      }), window.addEventListener("pointercancel", (tt => {
        wt({
          type: "cancel",
          pointerId: tt.pointerId
        })
      }), {
        signal: ht
      }), window.addEventListener("contextmenu", (tt => {
        tt.preventDefault()
      }), {
        capture: !0,
        signal: ht
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && wt({
          type: "cancel"
        })
      }), {
        signal: ht
      }), window.addEventListener("blur", (() => {
        wt({
          type: "cancel"
        })
      }), {
        signal: ht
      }), wt({
        type: "press",
        pointerId: tt.pointerId,
        x: tt.clientX,
        y: tt.clientY
      }), {
        dispatch: wt,
        dragging: () => "dragging" === Yt.phase
      }
    }

    function ar(tt, rt, Bt) {
      const [St, Nt] = (0, kt.useState)(null), [gt, Lt] = (0, kt.useState)(null), [Yt, Dt] = (0, kt.useState)((() => window.matchMedia("(pointer: fine)").matches)), dt = (0, kt.useRef)(void 0), xt = (0, kt.useCallback)((() => {
        clearTimeout(dt.current), Nt(null), Lt(null)
      }), []), nt = function(tt, rt) {
        const Bt = (0, kt.useRef)(rt);
        Bt.current = rt;
        const St = (0, kt.useRef)(null),
          Nt = (0, kt.useCallback)((() => {
            var tt;
            null === (tt = St.current) || void 0 === tt || tt.dispatch({
              type: "cancel"
            })
          }), []);
        (0, kt.useEffect)((() => Nt), [Nt]);
        const gt = (0, kt.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, kt.useEffect)((() => {
          const rt = tt.current;
          if (null === rt) return;
          const Bt = new AbortController,
            {
              signal: kt
            } = Bt;
          return rt.addEventListener("scroll", (() => {
            gt.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: kt
          }), rt.addEventListener("pointercancel", (() => {
            gt.current.swiped = !0
          }), {
            signal: kt
          }), window.addEventListener("pointerup", (() => {
            gt.current.swiped = !1
          }), {
            signal: kt
          }), () => {
            Bt.abort()
          }
        }), [tt]);
        const Lt = (0, kt.useCallback)((tt => {
            var rt;
            null !== (rt = St.current) && void 0 !== rt && rt.dragging() && tt.cancelable && tt.preventDefault()
          }), []),
          Yt = (0, kt.useCallback)((tt => {
            null === tt || void 0 === tt || tt.addEventListener("touchmove", Lt, {
              passive: !1
            })
          }), [Lt]);
        return {
          press: (0, kt.useCallback)(((rt, kt, Nt) => {
            if (!rt.isPrimary || null !== St.current) return;
            if (gt.current.swiped && performance.now() - gt.current.lastScrollAt < mr) return;
            const Yt = pr(rt, kt, Nt, tt.current, Lt, (() => Bt.current), (() => {
              St.current === Yt && (St.current = null)
            }));
            St.current = Yt
          }), [tt, Lt]),
          cancel: Nt,
          scrollBlocker: Yt
        }
      }(Bt, {
        pickUp: Nt,
        over: (rt, Bt) => {
          Lt(null !== Bt && null !== Ur(tt, rt, Bt) ? Bt : null)
        },
        drop: (Bt, kt) => {
          const St = null === kt ? null : Ur(tt, Bt, kt);
          xt(), null !== St && (null === rt || void 0 === rt || rt(St))
        },
        cancel: xt
      }), Ut = tt.join("\n"), {
        cancel: Mt
      } = nt;
      (0, kt.useEffect)((() => {
        Mt(), clearTimeout(dt.current), Nt(null), Lt(null)
      }), [Ut, Mt]);
      const it = rt => null === St ? null : Ur(tt, St, rt),
        Wt = tt => ({
          [Xr]: Pr(tt),
          onDragOver: rt => {
            rt.currentTarget.contains(rt.target) && (rt.stopPropagation(), null !== it(tt) ? (rt.preventDefault(), rt.dataTransfer.dropEffect = "move", Lt(tt)) : Lt(null))
          },
          onDragLeave: rt => {
            (function(tt) {
              const {
                relatedTarget: rt,
                currentTarget: Bt,
                clientX: kt,
                clientY: St
              } = tt;
              if (rt instanceof Node) return !Bt.contains(rt);
              const Nt = Bt.getBoundingClientRect();
              return kt < Nt.left || kt >= Nt.right || St < Nt.top || St >= Nt.bottom
            })(rt) && Lt((rt => rt === tt ? null : rt))
          },
          onDrop: Bt => {
            Bt.preventDefault(), Bt.stopPropagation();
            const kt = it(tt);
            xt(), null !== kt && (null === rt || void 0 === rt || rt(kt))
          }
        }),
        {
          press: ft,
          scrollBlocker: Kt
        } = nt,
        Zt = (0, kt.useCallback)((tt => ({
          ref: Kt,
          draggable: Yt,
          onPointerDown: rt => {
            Dt("mouse" === rt.pointerType), "mouse" !== rt.pointerType && ft(rt.nativeEvent, rt.currentTarget, tt)
          },
          onDragStart: rt => {
            ! function(tt) {
              tt.dataTransfer.effectAllowed = "move", tt.dataTransfer.setData("text/plain", "")
            }(rt), clearTimeout(dt.current), dt.current = setTimeout((() => {
              Nt(tt)
            }))
          },
          onDragEnd: xt
        })), [Kt, Yt, ft, xt]),
        Xt = (0, kt.useMemo)((() => {
          const tt = new WeakMap;
          return rt => {
            let Bt = tt.get(rt);
            return void 0 === Bt && (Bt = Zt({
              from: "shelf",
              badge: rt
            }), tt.set(rt, Bt)), Bt
          }
        }), [Zt]);
      return {
        shelfBadge: tt => null !== rt && null !== tt.face.unlockedAt ? Xt(tt) : void 0,
        slot: (tt, Bt) => ({
          props: null === rt ? {} : {
            ...Bt ? Zt({
              from: "showcase",
              index: tt
            }) : {},
            ...Wt(tt)
          },
          dragged: "showcase" === (null === St || void 0 === St ? void 0 : St.from) && St.index === tt,
          target: null !== it(tt),
          over: gt === tt
        }),
        row: () => null === rt ? {} : {
          [Xr]: Pr("row"),
          onDragOver: tt => {
            tt.stopPropagation(), Lt(null)
          },
          onDrop: tt => {
            tt.stopPropagation()
          }
        },
        off: () => null === rt ? {} : Wt("off")
      }
    }
    const sr = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Cr = .6,
      Vr = 120,
      Tr = "creatorGames";

    function ur(tt, rt) {
      return rt.offsetHeight + (parseFloat(getComputedStyle(tt).rowGap) || 0)
    }

    function Jr(tt) {
      let {
        snapshot: rt,
        context: Bt,
        openOnKey: Nt = null,
        tabsInMenuBar: Mt
      } = tt;
      const {
        t: it
      } = (0, Dt.B)(), [Wt, ft] = (0, kt.useState)(null), Kt = (0, kt.useRef)(null), Zt = (0, kt.useRef)(null), Xt = (0, kt.useRef)(null), Qt = (0, kt.useRef)(null), wt = (0, kt.useRef)(null), ht = (0, kt.useRef)(null), Ot = (0, Ct.u)(rt.shown.sets), jt = (0, kt.useMemo)((() => (0, Ut.i)(rt, Ot)), [rt, Ot]), Pt = jt.map((tt => tt.scope)).join(), ct = void 0 === rt.otherPlayer || null !== Bt.saveShowcase, mt = function(tt, rt) {
        const [Bt, St] = (0, kt.useState)(null), Nt = rt && !1 !== Bt, {
          cabinet: gt,
          column: Lt,
          showcase: Yt,
          shelves: Dt
        } = tt;
        (0, kt.useLayoutEffect)((() => {
          const tt = gt.current,
            rt = Lt.current,
            Bt = Yt.current;
          if (null === tt || null === rt || null === Bt) return;
          const kt = () => {
            const kt = window.matchMedia(sr).matches ? tt.clientHeight * Cr : 0;
            St(rt.clientHeight - kt - ur(rt, Bt) >= Vr)
          };
          kt();
          const Nt = new ResizeObserver(kt);
          return Nt.observe(rt), Nt.observe(Bt), () => {
            Nt.disconnect()
          }
        }), [gt, Lt, Yt, Nt]);
        const dt = (0, kt.useRef)(null);
        return (0, kt.useLayoutEffect)((() => {
          if (null === Bt) return;
          const tt = dt.current;
          if (dt.current = Nt, !1 !== tt || !Nt) return;
          const rt = Lt.current,
            kt = Yt.current,
            St = Dt.current,
            gt = null === St || void 0 === St ? void 0 : St.querySelector(".AchievementCabinetBadge.Picked");
          if (rt && kt && St && gt) {
            const tt = gt.getBoundingClientRect(),
              Bt = St.getBoundingClientRect().top - tt.top;
            Bt > 0 && Bt < ur(rt, kt) + tt.height && (St.scrollTop -= Bt)
          }
        }), [Lt, Yt, Dt, Nt, Bt]), Nt
      }({
        cabinet: wt,
        column: Xt,
        showcase: Qt,
        shelves: Kt
      }, ct && rt.showcase.length > 0), yt = (0, kt.useMemo)((() => (0, Ct.h)(rt, Ot)), [rt, Ot]), {
        after: Ft
      } = (0, xt.g)(Kt, "y", `${Pt}|${mt}|${yt.length>0}`), {
        saveShowcase: pt
      } = Bt, Tt = (0, Vt.h)(), ut = ar(rt.showcase, pt && !Tt ? tt => {
        pt(tt).catch((tt => {
          console.warn("Couldn't save the achievement showcase", tt)
        }))
      } : null, Kt), At = (0, kt.useMemo)((() => jt.map((tt => ({
        set: tt,
        badges: (0, Ut.s)(rt, tt, Ot),
        summary: (0, Gt.B)(rt, tt, Ot),
        retiresAtMs: (0, Ct.r)(tt)
      })))), [rt, jt, Ot]), zt = (0, kt.useMemo)((() => [...At, ...yt].flatMap((tt => tt.badges))), [At, yt]), [lt] = (0, kt.useState)((() => null !== Nt && (0, Ut.g)(zt, Nt) ? Nt : null)), [ot, et] = (0, kt.useState)((() => {
        const tt = null === lt ? null : (0, Ut.g)(zt, lt);
        return null === lt || null === tt || tt.face.key === lt ? null : {
          badgeKey: tt.key,
          tierKey: lt
        }
      })), [Ht, vt] = (0, kt.useState)(null !== lt), [It, rr] = (0, kt.useState)((() => ({
        withRecord: rt.hasRecord,
        key: null !== lt && void 0 !== lt ? lt : (0, Ut.o)(rt, At[0].badges)
      })));
      !It.withRecord && rt.hasRecord && rr({
        withRecord: !0,
        key: null !== lt && void 0 !== lt ? lt : (0, Ut.o)(rt, At[0].badges)
      }), (0, kt.useEffect)((() => {
        if (null === lt) return;
        const tt = requestAnimationFrame((() => {
          var tt;
          const rt = null === (tt = Kt.current) || void 0 === tt ? void 0 : tt.querySelector(".AchievementCabinetBadge.Picked");
          null === rt || void 0 === rt || rt.scrollIntoView({
            block: window.matchMedia(sr).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(tt)
        }
      }), []);
      const kr = xr(Kt, Zt, sr),
        Nr = kr.release,
        gr = null !== Wt && void 0 !== Wt ? Wt : It.key,
        Lr = null === gr ? null : (0, Ut.g)(zt, gr),
        Yr = (0, kt.useCallback)(((tt, rt) => {
          Nr(), ft(tt), et(null), vt(!0), null !== rt && window.matchMedia(sr).matches && requestAnimationFrame((() => {
            rt.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [Nr]),
        Dr = At.map((tt => {
          let {
            set: rt,
            summary: Bt
          } = tt;
          return {
            value: rt.scope,
            icon: Bt.mastered ? "crown" : rt.scope === Lt.db ? "user" : "gamepad",
            label: (0, Jt.t)(it, rt.scope)
          }
        }));
      (0, Sr.g)(rt).length > 0 && Dr.push({
        value: Tr,
        icon: "hammer",
        label: it("achievements:creatorGames")
      });
      const dr = (0, nt.e)({
          pages: Dr.map((tt => tt.value)),
          bodyRef: Kt,
          innerRef: Zt,
          tabsRef: ht,
          mountedCount: Dr.length,
          lastMounted: null
        }),
        nr = tt => {
          if (tt !== Tr) {
            var rt, Bt;
            const kt = At.find((rt => rt.set.scope === tt)).badges,
              St = null !== (rt = (0, Ut.m)(kt)) && void 0 !== rt ? rt : null === (Bt = kt[0]) || void 0 === Bt ? void 0 : Bt.key;
            St && (ft(St), et(null))
          }
          Nr(), (0, St.flushSync)((() => {
            vt(!1)
          })), dr.jumpTo(tt)
        },
        Ur = ct && (0, bt.jsxs)("div", {
          ...ut.row(),
          ref: Qt,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Yt.e
          }, ((tt, Bt) => {
            const kt = Bt < rt.showcase.length ? (0, Gt.k)(rt, rt.showcase[Bt]) : null,
              St = ut.slot(Bt, null !== kt),
              Nt = {
                ...St.props,
                className: gt()("AchievementCabinetShowcaseSlot", {
                  Dragged: St.dragged,
                  DropTarget: St.target,
                  DropOver: St.over
                })
              };
            return kt ? (0, bt.jsx)("button", {
              ...Nt,
              type: "button",
              onClick: tt => {
                Yr(kt.key, mt ? null : tt.currentTarget)
              },
              children: (0, bt.jsx)(st.c, {
                scope: kt.scope,
                id: kt.id,
                locked: !1
              })
            }, Bt) : (0, bt.jsx)("span", {
              ...Nt
            }, Bt)
          })), (0, bt.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: it("achievements:showcaseLabel")
          })]
        });
      return (0, bt.jsxs)("div", {
        ref: wt,
        className: gt()("AchievementCabinetView", {
          SheetOpen: Ht && null !== Lr
        }),
        children: [!Mt && (0, bt.jsx)(Br, {
          tabs: Dr,
          onPick: nr
        }), (0, bt.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, bt.jsxs)("div", {
            ...ut.off(),
            ref: Xt,
            className: "AchievementCabinetShelvesColumn",
            children: [mt && Ur, (0, bt.jsx)("div", {
              ...dr.scrollerProps,
              onScroll: () => {
                kr.onShelvesScroll(), dr.scrollerProps.onScroll()
              },
              ref: Kt,
              className: gt()("AchievementCabinetShelves", {
                MoreBelow: Ft
              }),
              children: (0, bt.jsxs)("div", {
                ref: Zt,
                className: "AchievementCabinetShelvesInner",
                children: [Mt && (0, bt.jsx)(dt.d, {
                  tabs: Dr,
                  value: dr.lit,
                  ariaLabel: it("achievements:tab"),
                  reselectable: !0,
                  onChange: nr,
                  rowRef: ht
                }), !mt && Ur, At.map((tt => {
                  let {
                    set: kt,
                    badges: St,
                    summary: Nt,
                    retiresAtMs: gt
                  } = tt;
                  return (0, bt.jsx)(Rt, {
                    snapshot: rt,
                    set: kt,
                    badges: St,
                    summary: Nt,
                    retiresAtMs: gt,
                    nowMs: Ot,
                    rarities: Bt.rarities,
                    picked: Lr,
                    onPick: Yr,
                    dragProps: ut.shelfBadge,
                    sectionRef: dr.sectionRef(kt.scope)
                  }, kt.scope)
                })), yt.length > 0 && (0, bt.jsx)(Et, {
                  groups: yt,
                  rarities: Bt.rarities,
                  picked: Lr,
                  onPick: Yr,
                  dragProps: ut.shelfBadge
                }), (0, bt.jsx)("div", {
                  ref: dr.sectionRef(Tr),
                  children: (0, bt.jsx)(tr.e, {
                    snapshot: rt
                  })
                }), (0, bt.jsx)("div", {
                  ref: kr.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Lr && (0, bt.jsx)(qt, {
            badge: Lr,
            snapshot: rt,
            context: Bt,
            shownKey: (null === ot || void 0 === ot ? void 0 : ot.badgeKey) === Lr.key ? ot.tierKey : null,
            onShowTier: tt => {
              et({
                badgeKey: Lr.key,
                tierKey: tt
              })
            },
            onClose: () => {
              kr.closing(), vt(!1)
            },
            nowMs: Ot
          }, Lr.key)]
        })]
      })
    }
  },
  44532: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      h: () => dt,
      j: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1452),
      Nt = Bt(1902),
      gt = Bt(44464),
      Lt = Bt(42139),
      Yt = Bt(1338);

    function Dt(tt) {
      const [rt, Bt] = (0, kt.useState)(null), [St, Nt] = (0, kt.useState)(null);
      return {
        claiming: rt === tt,
        failed: St === tt,
        send: rt => {
          Bt(tt), Nt(null), rt().catch((rt => {
            console.warn("Couldn't claim achievements", rt), Nt(tt)
          })).finally((() => {
            Bt((rt => rt === tt ? null : rt))
          }))
        }
      }
    }

    function dt(tt) {
      let {
        badge: rt,
        claims: Bt,
        className: kt,
        failedClassName: dt
      } = tt;
      const {
        t: xt,
        selectedLanguage: nt
      } = (0, St.B)(), Ut = Dt(rt.key), Mt = (0, gt.h)(rt);
      return Mt ? Mt.here ? (0, Yt.jsxs)(Yt.Fragment, {
        children: [(0, Yt.jsx)(Nt.l, {
          className: kt,
          disabled: Ut.claiming,
          onClick: () => {
            Ut.send((() => Bt.claim(Mt.keys)))
          },
          children: [xt("achievements:claim"), ...(0, Lt.F)(xt, nt.code, Mt.xp, Mt.rewards)].join(" \xb7 ")
        }), Ut.failed && (0, Yt.jsx)("span", {
          className: dt,
          children: xt("achievements:claimFailed")
        })]
      }) : (0, Yt.jsx)(Nt.l, {
        className: kt,
        disabled: !0,
        children: xt("achievements:claimIn", {
          game: (0, Lt.t)(xt, rt.face.scope)
        })
      }) : null
    }

    function xt(tt) {
      let {
        snapshot: rt,
        claims: Bt,
        className: kt,
        failedClassName: gt
      } = tt;
      const {
        t: Lt,
        selectedLanguage: dt
      } = (0, St.B)(), xt = Dt("all"), nt = rt.claimable.length;
      return 0 === nt ? null : (0, Yt.jsxs)(Yt.Fragment, {
        children: [(0, Yt.jsx)(Nt.l, {
          className: kt,
          disabled: xt.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(nt)
          },
          onClick: () => {
            xt.send(Bt.claimAll)
          },
          children: Lt("achievements:claimAll", {
            count: nt.toLocaleString(dt.code)
          })
        }), xt.failed && (0, Yt.jsx)("span", {
          className: gt,
          children: Lt("achievements:claimFailed")
        })]
      })
    }
  },
  44545: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      f: () => Ut
    });
    Bt(44453);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1540),
      Yt = Bt(42105),
      Dt = Bt(44447),
      dt = Bt(42139),
      xt = Bt(44547),
      nt = Bt(1338);

    function Ut() {
      const {
        t: tt
      } = (0, gt.B)();
      return (0, nt.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: tt("achievements:unverifiedHint"),
        children: tt("achievements:unverified")
      })
    }

    function Mt(tt) {
      let {
        snapshot: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, gt.B)(), St = kt.code, Lt = (0, xt.g)(rt);
      return (0, nt.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, nt.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Lt.length ? Bt("achievements:creatorGamesEmpty") : Bt((0, dt.U)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Lt.map((tt => (0, nt.jsxs)("section", {
          className: Nt()("AchievementCreatorGame", {
            Current: tt.current
          }),
          children: [(0, nt.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, nt.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: tt.name
            }), (0, nt.jsx)(Ut, {}), (0, nt.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === tt.total ? Bt("achievements:creatorUnlockedCount", {
                count: tt.unlocked.toLocaleString(St)
              }) : Bt("achievements:unlockedCount", {
                unlocked: tt.unlocked.toLocaleString(St),
                total: tt.total.toLocaleString(St)
              })
            })]
          }), tt.achievements.map((tt => (0, nt.jsx)(Wt, {
            view: tt
          }, tt.key)))]
        }, tt.scope)))]
      })
    }
    const it = (0, kt.memo)((function(tt) {
      let {
        snapshot: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)();
      return 0 === (0, xt.g)(rt).length ? null : (0, nt.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, nt.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Bt("achievements:creatorGames")
        }), (0, nt.jsx)(Mt, {
          snapshot: rt
        })]
      })
    }));

    function Wt(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, gt.B)(), St = null === rt.unlockedAt;
      return (0, nt.jsxs)(Lt.d, {
        level: 2,
        surface: St ? "panel" : "card",
        className: Nt()("AchievementRow", {
          Locked: St
        }),
        children: [(0, nt.jsx)(Yt.c, {
          className: "AchievementRowIcon",
          scope: rt.scope,
          id: rt.id,
          locked: St
        }), (0, nt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nt.jsx)("span", {
            className: "AchievementRowTitle",
            children: rt.title
          }), (0, nt.jsx)("span", {
            className: "AchievementRowDescription",
            children: rt.description
          }), (0, nt.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [rt.progress && (0, nt.jsx)(Dt.c, {
              value: rt.progress.value,
              target: rt.progress.target
            }), null !== rt.unlockedAt && (0, nt.jsx)("span", {
              children: Bt("achievements:unlockedOn", {
                date: (0, dt.c)(kt.code, rt.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44498: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(41701),
      gt = Bt(1452),
      Lt = Bt(1815),
      Yt = Bt(42139),
      Dt = Bt(1338);

    function dt(tt) {
      let {
        level: rt,
        totalXp: Bt,
        wide: kt = !1
      } = tt;
      const {
        t: dt,
        selectedLanguage: xt
      } = (0, gt.B)();
      if (!Nt.b) return null;
      const nt = xt.code,
        Ut = (0, Yt.Q)(dt, nt, rt);
      let Mt;
      return kt ? Mt = Ut : void 0 !== Bt && (Mt = dt("achievements:xp", {
        xp: Bt.toLocaleString(nt)
      })), (0, Dt.jsxs)("div", {
        className: St()("AchievementLevelChip", {
          Wide: kt
        }),
        title: Ut,
        children: [(0, Dt.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Nt.i)(rt.level)
          },
          children: [(0, Dt.jsx)(Lt.b, {
            name: "trophy"
          }), dt("achievements:accountLevel", {
            level: rt.level.toLocaleString(nt)
          })]
        }), (kt || void 0 !== Mt) && (0, Dt.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [kt && (0, Dt.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Dt.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * rt.xpIntoLevel / rt.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Mt && (0, Dt.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Mt
          })]
        })]
      })
    }
  },
  44502: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    const kt = 64;
    var St = Bt(1960),
      Nt = Bt(1375),
      gt = Bt(5359),
      Lt = Bt(42152);
    async function Yt(tt) {
      const rt = await Nt.userContextManager.getCurrentUserContext(),
        Bt = [];
      try {
        for (let Nt = 0; Nt < tt.length; Nt += kt) {
          const Lt = {
              achKeys: tt.slice(Nt, Nt + kt)
            },
            Yt = await St.e.makeSocialApiRequest("/social/claim-achievements", rt, Lt, {
              retries: 0
            });
          if (Bt.push(...Yt.achClaimed), Yt.achPass) {
            const {
              achPassSeasonId: tt,
              achPassXp: Bt,
              achPassGainedXp: kt
            } = Yt.achPass;
            gt.d.noteClaimedXp(rt, tt, Bt, kt)
          }
        }
      } finally {
        (0, Lt.invalidatePlayerAchievements)()
      }
      return Bt
    }
  },
  44509: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      h: () => dt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(1375),
      gt = Bt(42152);
    let Lt = 0;
    const Yt = new Set;

    function Dt(tt) {
      Lt = tt;
      for (const rt of Yt) rt()
    }

    function dt() {
      const [tt, rt] = (0, kt.useState)(Lt > 0);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          rt(Lt > 0)
        };
        return tt(), Yt.add(tt), () => {
          Yt.delete(tt)
        }
      }), []), tt
    }
    async function xt(tt) {
      Dt(Lt + 1);
      try {
        const rt = {
            achKeys: [...tt]
          },
          Bt = await St.e.makeSocialApiRequest("/social/set-achievement-showcase", await Nt.userContextManager.getCurrentUserContext(), rt, {
            retries: 0
          });
        return (0, gt.invalidatePlayerAchievements)(), Bt.achShowcase
      } finally {
        Dt(Lt - 1)
      }
    }
  },
  44547: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Nt
    });
    var kt = Bt(4607);

    function St(tt, rt) {
      let Bt = 0;
      for (const Nt in tt.unlocks) {
        var St;
        (null === (St = (0, kt.l)(Nt)) || void 0 === St ? void 0 : St.scope) === rt && Bt++
      }
      return Bt
    }

    function Nt(tt) {
      const {
        creatorSet: rt
      } = tt, Bt = [];
      if (rt) {
        const {
          scope: Nt,
          name: gt
        } = rt.game, Lt = rt.achievements.map((rt => {
          const Bt = (0, kt.f)(Nt, rt.id),
            St = Object.hasOwn(tt.unlocks, Bt) ? tt.unlocks[Bt] : null,
            gt = Object.hasOwn(tt.counters, Bt) ? tt.counters[Bt] : 0;
          return {
            key: Bt,
            scope: Nt,
            id: rt.id,
            title: rt.title,
            description: rt.description,
            unlockedAt: St,
            progress: null === St && void 0 !== rt.target ? {
              value: Math.min(gt, rt.target),
              target: rt.target
            } : null
          }
        }));
        Bt.push({
          scope: Nt,
          name: gt,
          current: !0,
          unlocked: St(tt, Nt),
          total: Lt.length,
          achievements: [...Lt.filter((tt => null !== tt.unlockedAt)), ...Lt.filter((tt => null === tt.unlockedAt))]
        })
      }
      for (const kt of tt.creatorGames) kt.scope !== (null === rt || void 0 === rt ? void 0 : rt.game.scope) && Bt.push({
        scope: kt.scope,
        name: kt.name,
        current: !1,
        unlocked: St(tt, kt.scope),
        total: null,
        achievements: []
      });
      return Bt
    }

    function gt(tt, rt) {
      const Bt = (0, kt.l)(rt);
      if (!Bt || !(0, kt.i)(Bt.scope)) return null;
      const [St] = Nt(tt), gt = null !== St && void 0 !== St && St.current && St.scope === Bt.scope ? St.achievements.find((tt => tt.key === rt)) : void 0;
      return gt ? {
        ...gt,
        gameName: St.name
      } : null
    }
  },
  44539: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      f: () => Yt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(1366);
    const gt = 6e4;
    let Lt = null;

    function Yt() {
      const {
        userContext: tt,
        isUserContextUpdating: rt
      } = (0, Nt.e)(), [Bt, Yt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        if (rt) return;
        let Bt = !0;
        return Yt(null),
          function(tt, rt) {
            var Bt;
            if ((null === (Bt = Lt) || void 0 === Bt ? void 0 : Bt.userContext) === tt && rt - Lt.requestedAtMs < gt) return Lt.response;
            const kt = St.e.makeSocialApiRequest("/social/get-friends-achievements", tt, {}),
              Nt = {
                userContext: tt,
                response: kt,
                requestedAtMs: rt
              };
            return Lt = Nt, kt.catch((() => {
              Lt === Nt && (Lt = null)
            })), kt
          }(tt, Date.now()).then((tt => {
            Bt && null !== tt.achHeld && Yt(tt)
          })).catch((tt => {
            console.error("Failed to load friends' achievements", tt)
          })), () => {
            Bt = !1
          }
      }), [rt, tt]), Bt
    }
    let Dt = null;

    function dt(tt, rt) {
      if (Dt) return Dt(rt);
      const Bt = {
        achKey: rt
      };
      return St.e.makeSocialApiRequest("/social/get-achievement-friends", tt, Bt).then((tt => tt.achFriends))
    }
  },
  44506: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      e: () => xt,
      g: () => nt
    });
    var kt = Bt(69),
      St = Bt(42123),
      Nt = Bt(44406),
      gt = Bt(44502),
      Lt = Bt(44509),
      Yt = Bt(44468),
      Dt = Bt(44513);
    const dt = {
        saveShowcase: Lt.e,
        claim: gt.d
      },
      xt = {
        achAll: !0
      };

    function nt(tt, rt) {
      const [Bt, gt] = (0, kt.useState)(null), Lt = (0, kt.useRef)(tt);
      (0, kt.useEffect)((() => {
        Lt.current = tt
      }), [tt]);
      const dt = (0, Dt.b)(),
        xt = (0, kt.useMemo)((() => {
          var rt;
          if (null === tt || void 0 === tt || !tt.achView || !tt.achAll) return null;
          const kt = (null === Bt || void 0 === Bt ? void 0 : Bt.over) === tt ? Bt : null,
            gt = null === (rt = tt.achOwnClaimable) || void 0 === rt ? void 0 : rt.filter((tt => !(null !== kt && void 0 !== kt && kt.claimed.includes(tt))));
          let Lt;
          if (gt && tt.achOwnAll) Lt = function(tt, rt, Bt, kt) {
            var gt;
            const Lt = {
              ...rt.achClaims
            };
            for (const St of Object.keys(rt.achUnlocks)) Object.hasOwn(Lt, St) || Bt.includes(St) || (Lt[St] = 0);
            return (0, Nt.e)({
              hasRecord: (null !== (gt = tt.achView.achXp) && void 0 !== gt ? gt : 0) > 0 || Object.keys(rt.achUnlocks).length > 0,
              releasedScopes: tt.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: rt.achUnlocks,
              claims: Lt,
              counters: rt.achCounters,
              showcase: tt.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, St.d, kt)
          }(tt, tt.achOwnAll, gt, dt);
          else {
            const rt = (0, Yt.e)(tt.achView, tt.achAll, tt.achReleasedScopes);
            Lt = gt ? function(tt, rt, Bt) {
              const kt = {
                ...tt.claims
              };
              for (const St of rt) delete kt[St];
              const Nt = rt.filter((tt => St.d.givesClaimAt(tt, Bt))),
                gt = Nt.filter((tt => St.d.isClaimableIn(tt, [])));
              return {
                ...tt,
                hasRecord: tt.xp > 0 || Object.keys(tt.unlocks).length > 0,
                claims: kt,
                unclaimed: Nt,
                claimable: gt
              }
            }(rt, gt, dt) : rt
          }
          return null !== kt && void 0 !== kt && kt.showcase ? {
            ...Lt,
            showcase: kt.showcase
          } : Lt
        }), [tt, Bt, dt]);
      if (!rt) return {
        snapshot: xt,
        saveShowcase: null,
        claims: null
      };
      const nt = tt => {
          const rt = Lt.current;
          rt && gt((Bt => tt((null === Bt || void 0 === Bt ? void 0 : Bt.over) === rt ? Bt : {
            over: rt,
            showcase: null,
            claimed: []
          })))
        },
        Ut = async tt => {
          if (tt.length > 0) {
            const Bt = await rt.claim(tt);
            nt((tt => ({
              ...tt,
              claimed: [...tt.claimed, ...Bt]
            })))
          }
        };
      return {
        snapshot: xt,
        saveShowcase: async tt => {
          const Bt = await rt.saveShowcase(tt);
          nt((tt => ({
            ...tt,
            showcase: Bt
          })))
        },
        claims: {
          claim: Ut,
          claimAll: () => {
            var tt;
            return Ut(null !== (tt = null === xt || void 0 === xt ? void 0 : xt.claimable) && void 0 !== tt ? tt : [])
          }
        }
      }
    }
  },
  44513: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(69),
      St = Bt(44439),
      Nt = Bt(5331);

    function gt() {
      const [tt, rt] = (0, kt.useState)(Nt.w);
      return (0, kt.useEffect)((() => (0, St.c)((() => {
        rt((0, Nt.w)())
      }))), []), tt
    }
  },
  44529: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(69);

    function St(tt) {
      let {
        pages: rt,
        bodyRef: Bt,
        innerRef: St,
        tabsRef: Nt,
        mountedCount: gt,
        lastMounted: Lt,
        placeFocused: Yt
      } = tt;
      const Dt = (0, kt.useRef)(new Map),
        [dt, xt] = (0, kt.useState)(null),
        nt = (0, kt.useRef)(dt),
        Ut = (0, kt.useRef)(0),
        [Mt, it] = (0, kt.useState)(rt[0]),
        Wt = null !== dt && void 0 !== dt ? dt : rt.includes(Mt) ? Mt : rt[0],
        ft = (0, kt.useRef)(Yt);
      ft.current = Yt;
      const Kt = tt => {
          nt.current = tt, xt(tt)
        },
        Zt = tt => {
          var rt;
          const kt = Bt.current,
            St = Dt.current.get(tt);
          void 0 !== St && (!0 !== (null === (rt = ft.current) || void 0 === rt ? void 0 : rt.call(ft, St)) && (null === St.previousElementSibling ? kt.scrollTop = 0 : St.scrollIntoView({
            block: "start"
          })), Ut.current = kt.scrollTop)
        },
        Xt = () => {
          null !== nt.current && Zt(nt.current)
        },
        Qt = () => {
          const tt = Bt.current,
            kt = tt.getBoundingClientRect().top,
            St = rt.map((tt => {
              var rt, Bt;
              return (null !== (rt = null === (Bt = Dt.current.get(tt)) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect().top) && void 0 !== rt ? rt : 1 / 0) - kt
            })),
            Nt = null === Lt && tt.scrollTop + tt.clientHeight >= tt.scrollHeight - 1;
          it(rt[function(tt, rt) {
            if (rt) return tt.length - 1;
            const Bt = tt.findLastIndex((tt => tt <= 1));
            return Math.max(0, Bt)
          }(St, Nt)])
        },
        wt = () => {
          null !== nt.current && (Kt(null), Qt())
        };
      (0, kt.useLayoutEffect)((() => {
        null === nt.current || rt.includes(nt.current) || wt()
      })), (0, kt.useLayoutEffect)((() => {
        const tt = nt.current;
        null !== tt && (null === Lt || rt.indexOf(Lt) < rt.indexOf(tt)) && Zt(tt)
      }), [gt]), (0, kt.useEffect)((() => {
        const tt = new ResizeObserver(Xt);
        return tt.observe(Bt.current), tt.observe(St.current), () => {
          tt.disconnect()
        }
      }), []);
      const ht = (0, kt.useRef)(new Map);
      return {
        lit: Wt,
        held: dt,
        jumpTo: tt => {
          Kt(tt), Zt(tt)
        },
        placeHeld: Xt,
        sectionRef: tt => {
          let rt = ht.current.get(tt);
          return void 0 === rt && (rt = rt => {
            rt ? Dt.current.set(tt, rt) : Dt.current.delete(tt)
          }, ht.current.set(tt, rt)), rt
        },
        scrollerProps: {
          onScroll: () => {
            null === nt.current ? Qt() : Math.abs(Bt.current.scrollTop - Ut.current) > 1 && wt()
          },
          onClick: tt => {
            var rt;
            null !== (rt = Nt.current) && void 0 !== rt && rt.contains(tt.target) || wt()
          },
          onFocus: tt => {
            var rt;
            const Bt = null === nt.current ? null : Dt.current.get(nt.current);
            !Bt || Bt.contains(tt.target) || null !== (rt = Nt.current) && void 0 !== rt && rt.contains(tt.target) || wt()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);