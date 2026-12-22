export const id = 349;
export const ids = [349];
export const modules = {
  44511: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => tm
    });
    var Qk = Gk(68),
      hk = Gk(87),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(4458),
      Jk = Gk(41946),
      dk = Gk(1424),
      Zk = Gk(38949),
      jk = Gk(7014),
      Mk = Gk(44519),
      nk = Gk(44460),
      ek = Gk(1913),
      Xk = Gk(1770),
      Uk = Gk(1807),
      gk = Gk(44527),
      lk = Gk(44447),
      pk = Gk(722),
      qk = Gk(151);
    const Ck = 5;

    function Rk(kk, mk) {
      return null !== mk && kk.achName.toLowerCase() === mk.toLowerCase()
    }
    var Pk = Gk(5566),
      Lk = Gk(4931),
      ik = Gk(1355),
      Ik = Gk(2132),
      Tk = Gk(44534),
      vk = Gk(1322);

    function Sk(kk) {
      let {
        friends: mk,
        achievementKey: Gk,
        companion: hk
      } = kk;
      const {
        t: ck,
        selectedLanguage: Hk
      } = (0, dk.F)(), {
        userContext: Jk
      } = (0, ik.b)(), [Zk, jk] = (0, Qk.useState)(null), [Mk, nk] = (0, Qk.useState)(null), ek = (0, Qk.useRef)(!0);
      (0, Qk.useEffect)((() => (ek.current = !0, () => {
        ek.current = !1
      })), []);
      const Xk = function(kk, mk, Gk) {
        const Qk = (0, qk.e)(kk.achHeld, mk);
        if (!Qk) return null;
        const hk = Qk.achNamed.map((mk => kk.achFriends[mk]));
        null !== Qk.achWith && (hk.push(kk.achFriends[Qk.achWith]), hk.sort(((kk, mk) => kk.achName.localeCompare(mk.achName))));
        const ck = kk => Rk(kk, Gk),
          xk = hk.some(ck),
          Hk = xk ? Qk.achCount - 1 : Qk.achCount;
        return 0 === Hk ? null : {
          count: Hk,
          named: hk.filter((kk => !ck(kk))).slice(0, Ck),
          others: xk
        }
      }(mk, Gk, hk);
      if (!Xk) return null;
      const gk = (null === Zk || void 0 === Zk ? void 0 : Zk.key) === Gk ? function(kk, mk) {
          return kk.filter((kk => !Rk(kk, mk)))
        }(Zk.friends, hk) : null,
        lk = gk && gk.length > 0 ? gk : null,
        pk = null !== lk && void 0 !== lk ? lk : Xk.named,
        Pk = lk ? 0 : Xk.count - Xk.named.length,
        Lk = lk ? lk.length : Xk.count;
      return (0, vk.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, vk.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, vk.jsx)(Uk.c, {
            name: "user-group"
          }), uk(ck, Lk.toLocaleString(Hk.code), 1 === Lk, Xk.others)]
        }), pk.length > 0 && (0, vk.jsxs)("span", {
          className: xk()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== lk
          }),
          children: [pk.map((kk => (0, vk.jsx)(Dk, {
            friend: kk
          }, kk.achName))), Pk > 0 && (0, vk.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Mk === Gk,
            onClick: () => {
              if (Mk === Gk) return;
              const kk = Gk;
              nk(kk), (0, Tk.b)(Jk, kk).then((mk => {
                ek.current && mk && mk.length > 0 && jk({
                  key: kk,
                  friends: mk
                })
              })).catch((kk => {
                console.error("Failed to load an achievement's friends", kk), ek.current && Ik.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                ek.current && nk((mk => mk === kk ? null : mk))
              }))
            },
            children: ck("achievements:friendsMore", {
              count: Pk.toLocaleString(Hk.code)
            })
          })]
        })]
      })
    }

    function uk(kk, mk, Gk, Qk) {
      return Qk ? Gk ? kk("achievements:otherFriendsHaveOne") : kk("achievements:otherFriendsHaveMany", {
        count: mk
      }) : Gk ? kk("achievements:friendsHaveOne") : kk("achievements:friendsHaveMany", {
        count: mk
      })
    }

    function Dk(kk) {
      let {
        friend: mk
      } = kk;
      const Gk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => () => {
        Lk.b.release(Gk)
      }), []), (0, vk.jsx)("button", {
        ref: Gk,
        type: "button",
        className: "AchievementFriendName",
        [Lk.d]: !0,
        onClick: () => {
          const kk = (0, Pk.e)(mk.achName);
          Lk.b.toggle(Gk, {
            playerSocialPreview: null !== kk && void 0 !== kk ? kk : ak(mk),
            isFriend: !0,
            showLocation: void 0 !== kk,
            anchor: Gk.current
          })
        },
        children: mk.achName
      })
    }

    function ak(kk) {
      return {
        isError: !1,
        name: kk.achName,
        urlId: kk.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: pk.c,
        location: {
          status: "offline"
        }
      }
    }
    var wk = Gk(41908),
      Ek = Gk(44451),
      Yk = Gk(44502),
      Ok = Gk(44436),
      Kk = Gk(44470),
      bk = Gk(41939),
      tk = Gk(1500);

    function Bk(kk) {
      let {
        badge: mk,
        snapshot: Gk,
        context: hk,
        shownKey: ck,
        onShowTier: Hk,
        onClose: Jk,
        nowMs: Zk
      } = kk;
      const {
        t: Mk,
        selectedLanguage: Xk
      } = (0, dk.F)(), pk = (0, nk.D)(mk, ck), qk = (0, nk.x)(mk, pk), Ck = null === pk.unlockedAt, Rk = (0, bk.k)(Mk, pk), Pk = Ck ? pk : mk.next, Lk = null === Pk || null === Pk.countsIn || Pk.hidden ? null : (0, bk.g)(Mk, Pk.countsIn, Pk.scope, Pk.countsInMaxPerMinute), ik = hk.rarities.get(pk.key), Ik = Ck || pk.toClaim ? (0, bk.J)(Mk, Xk.code, pk.xp) : null, Tk = (0, Ek.l)(Mk, Xk.code, pk, Zk), uk = (0, Qk.useRef)(null), Dk = (0, Qk.useRef)(null), {
        after: ak
      } = (0, jk.d)(uk, "y", pk.key), Yk = (0, Qk.useRef)(!0);
      return (0, Qk.useEffect)((() => {
        var kk;
        null === ck || Yk.current || (null === (kk = Dk.current) || void 0 === kk || kk.focus());
        Yk.current = !1
      }), [ck]), (0, vk.jsxs)(tk.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: uk,
        className: xk()("AchievementCabinetDetail", (0, lk.c)(pk.difficulty), {
          MoreBelow: ak
        }),
        children: [(0, vk.jsx)(ek.S, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Mk("notifications:close"),
          onClick: Jk,
          children: (0, vk.jsx)(Uk.c, {
            name: "xmark"
          })
        }), (0, vk.jsxs)("div", {
          ref: Dk,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, vk.jsx)(wk.e, {
            className: "AchievementCabinetDetailIcon",
            scope: pk.scope,
            id: pk.id,
            locked: Ck,
            hidden: pk.hidden
          }), (0, vk.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, vk.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, bk.z)(Mk, pk)
            }), (0, vk.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, vk.jsx)("span", {
                children: (0, bk.s)(Mk, pk.scope)
              }), pk.tier && (0, vk.jsx)("span", {
                children: (0, bk.u)(Mk, pk.tier)
              }), (0, vk.jsx)(lk.b, {
                difficulty: pk.difficulty
              }), null !== Ik && (0, vk.jsx)("span", {
                children: Ik
              }), pk.toClaim && (0, vk.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Mk("achievements:toClaimTag")
              }), null !== Tk && (0, vk.jsx)("span", {
                children: Tk
              })]
            })]
          })]
        }), (Rk || null !== Lk) && (0, vk.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Rk, null !== Lk && (0, vk.jsx)(Vk, {
            text: Lk
          })]
        }), (0, vk.jsx)(Nk, {
          view: pk
        }), ik && (0, vk.jsx)(Kk.e, {
          rarity: ik
        }), null !== pk.companion && (0, vk.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, vk.jsx)(Uk.c, {
            name: "user-group"
          }), Mk("achievements:earnedWith", {
            name: pk.companion
          })]
        }), hk.friends && (0, vk.jsx)(Sk, {
          friends: hk.friends,
          achievementKey: pk.key,
          companion: pk.companion
        }), (hk.claims || hk.saveShowcase) && (0, vk.jsxs)("div", {
          className: xk()("AchievementCabinetDetailActions", {
            Hidden: Ck
          }),
          children: [hk.claims && (0, vk.jsx)(gk.c, {
            badge: mk,
            claims: hk.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== mk.face.unlockedAt && hk.saveShowcase && (0, vk.jsx)(zk, {
            badge: mk,
            snapshot: Gk,
            save: hk.saveShowcase
          })]
        }), qk.length > 0 && (0, vk.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: qk.map((kk => (0, vk.jsx)("li", {
            children: (0, vk.jsx)(Wk, {
              view: kk,
              next: kk === mk.next,
              onPick: () => {
                Hk(kk.key)
              }
            })
          }, kk.key)))
        })]
      })
    }

    function Nk(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, dk.F)();
      return null !== mk.unlockedAt ? (0, vk.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: mk.undated ? Gk("achievements:earned") : Gk("achievements:unlockedOn", {
          date: (0, bk.e)(Qk.code, mk.unlockedAt)
        })
      }) : mk.hidden ? (0, vk.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Gk("achievements:secretProgress")
      }) : mk.progress && (0, vk.jsx)(Ok.d, {
        value: mk.progress.value,
        target: mk.progress.target
      })
    }

    function Wk(kk) {
      let {
        view: mk,
        next: Gk,
        onPick: Qk
      } = kk;
      const {
        t: hk,
        selectedLanguage: ck
      } = (0, dk.F)(), Hk = null === mk.unlockedAt, Jk = Hk ? (0, bk.J)(hk, ck.code, mk.xp) : mk.undated ? hk("achievements:earned") : (0, bk.e)(ck.code, mk.unlockedAt);
      return (0, vk.jsxs)("button", {
        type: "button",
        className: xk()("AchievementCabinetTier", (0, lk.c)(mk.difficulty), {
          Locked: Hk,
          Next: Gk
        }),
        onClick: Qk,
        children: [(0, vk.jsx)(wk.e, {
          scope: mk.scope,
          id: mk.id,
          locked: Hk,
          hidden: mk.hidden,
          lockBadge: !1
        }), (0, vk.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, vk.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, vk.jsx)("span", {
              children: (0, bk.z)(hk, mk)
            }), (0, vk.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, vk.jsx)(lk.b, {
                difficulty: mk.difficulty
              }), null !== Jk && (0, vk.jsxs)("span", {
                children: [Jk, mk.toClaim && (0, vk.jsxs)(vk.Fragment, {
                  children: [" \xb7 ", (0, vk.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: hk("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, vk.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, bk.k)(hk, mk)
          }), Gk && (0, vk.jsx)(Nk, {
            view: mk
          })]
        })]
      })
    }

    function Vk(kk) {
      let {
        text: mk
      } = kk;
      return (0, vk.jsx)(Xk.h, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, vk.jsx)("div", {
          className: "CircleInfoTooltip",
          children: mk
        }),
        children: (0, vk.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": mk,
          children: (0, vk.jsx)(Uk.c, {
            name: "circle-question"
          })
        })
      })
    }

    function zk(kk) {
      let {
        badge: mk,
        snapshot: Gk,
        save: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), [xk, Hk] = (0, Qk.useState)(!1), Zk = (0, Yk.g)(), [jk, Mk] = (0, Qk.useState)(null), gk = kk => (0, nk.e)(mk, kk), lk = Gk.showcase.some(gk), pk = !lk && Gk.showcase.length >= Jk.h;
      return (0, vk.jsxs)(vk.Fragment, {
        children: [(0, vk.jsx)(Xk.h, {
          tooltipInner: ck("achievements:showcaseFull"),
          hideTooltip: !pk,
          children: (0, vk.jsxs)(ek.ab, {
            className: "AchievementCabinetDetailAction",
            active: lk,
            disabled: pk || xk || Zk,
            onClick: () => {
              const kk = mk.face.key;
              Hk(!0), Mk(null), hk(lk ? Gk.showcase.filter((kk => !gk(kk))) : [...Gk.showcase, kk]).catch((mk => {
                console.warn("Couldn't save the achievement showcase", mk), Mk(kk)
              })).finally((() => {
                Hk(!1)
              }))
            },
            children: [(0, vk.jsx)(Uk.c, {
              name: "star"
            }), ck(lk ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), jk === mk.face.key && (0, vk.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: ck("achievements:showcaseFailed")
        })]
      })
    }
    var Ak = Gk(450);
    const yk = (0, Qk.memo)((function(kk) {
      let {
        badge: mk,
        rarities: Gk,
        picked: Qk,
        onPick: hk,
        dragProps: ck,
        endsIn: Hk = null,
        caption: Jk = null
      } = kk;
      const {
        t: Zk,
        selectedLanguage: jk
      } = (0, dk.F)(), {
        face: Mk
      } = mk, ek = mk.tiers.length > 1, Xk = Gk.get(Mk.key), Uk = (0, nk.i)(mk), gk = null !== Uk, lk = [(0, bk.z)(Zk, Mk), ...Xk ? [(0, bk.q)(Zk, jk.code, Xk)] : [], ...gk ? [Zk("achievements:toClaimTag")] : [], ...Hk ? [(0, bk.o)(Zk, jk.code, Hk)] : [], ...null !== Jk ? [Jk] : []].join(" \xb7 ");
      return (0, vk.jsxs)("button", {
        ...ck,
        type: "button",
        className: xk()("AchievementCabinetBadge", {
          Picked: Qk,
          ToClaim: gk
        }),
        "aria-pressed": Qk,
        title: lk,
        onClick: kk => {
          hk(mk.key, kk.currentTarget)
        },
        children: [(0, vk.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, vk.jsx)(wk.e, {
            scope: Mk.scope,
            id: Mk.id,
            locked: null === Mk.unlockedAt,
            hidden: Mk.hidden,
            lockBadge: !1
          }), Uk && (0, vk.jsx)("span", {
            className: xk()("AchievementCabinetBadgeClaim", {
              Here: Uk.here
            })
          }), Hk && (0, vk.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, bk.y)(Zk, jk.code, Hk)
          }), ek && (0, vk.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: mk.tiers.map((kk => (0, vk.jsx)("span", {
              className: xk()("AchievementCabinetBadgeTier", {
                Earned: null !== kk.unlockedAt,
                ToClaim: kk.toClaim
              })
            }, kk.key)))
          })]
        }), null !== Jk && (0, vk.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Jk
        })]
      })
    }), Fk);

    function Fk(kk, mk) {
      let {
        endsIn: Gk = null,
        ...Qk
      } = kk, {
        endsIn: hk = null,
        ...ck
      } = mk;
      return (0, Ak.Xc)(Qk, ck) && (0, Ak.Xc)(Gk, hk)
    }
    var fk = Gk(44465);

    function rk(kk) {
      let {
        snapshot: mk,
        set: Gk,
        badges: Qk,
        summary: hk,
        retiresAtMs: ck,
        nowMs: Hk,
        rarities: Jk,
        picked: Zk,
        onPick: jk,
        dragProps: Mk,
        sectionRef: nk
      } = kk;
      const {
        t: ek,
        selectedLanguage: Xk
      } = (0, dk.F)(), gk = Xk.code, lk = (0, fk.q)(mk, Gk.scope), pk = null === ck || hk.mastered ? null : (0, Ek.c)(ck, Hk), qk = ek("achievements:toClaim", {
        count: hk.toClaim.toLocaleString(gk)
      });
      return (0, vk.jsxs)("section", {
        ref: nk,
        className: "AchievementCabinetShelf",
        children: [(0, vk.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [hk.mastered && (0, vk.jsx)(Uk.c, {
            name: "crown"
          }), (0, vk.jsx)("span", {
            children: (0, bk.s)(ek, Gk.scope)
          }), lk > 0 && (0, vk.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === lk ? ek("achievements:secretsEarnedOne") : ek("achievements:secretsEarnedMany", {
              count: lk.toLocaleString(gk)
            })
          }), pk && (0, vk.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, bk.o)(ek, gk, pk)
          }), (0, vk.jsx)("span", {
            className: xk()("AchievementCabinetShelfCount", {
              Mastered: hk.mastered
            }),
            children: ek("achievements:unlockedCount", {
              unlocked: hk.unlocked,
              total: hk.total
            })
          }), hk.toClaim > 0 && (0, vk.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: qk,
            "aria-label": qk,
            children: hk.toClaim.toLocaleString(gk)
          })]
        }), (0, vk.jsx)(tk.c, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: Qk.map((kk => {
            const mk = (0, Ek.e)(kk, Hk);
            return (0, vk.jsx)(yk, {
              badge: kk,
              rarities: Jk,
              picked: kk === Zk,
              onPick: jk,
              dragProps: Mk(kk),
              endsIn: null === mk || mk === ck ? null : (0, Ek.c)(mk, Hk)
            }, kk.key)
          }))
        })]
      })
    }

    function sk(kk) {
      let {
        groups: mk,
        rarities: Gk,
        picked: Qk,
        onPick: hk,
        dragProps: ck
      } = kk;
      const {
        t: xk,
        selectedLanguage: Hk
      } = (0, dk.F)();
      return (0, vk.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, vk.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, vk.jsx)("span", {
            children: xk("achievements:limitedTime")
          })
        }), mk.map((kk => {
          var mk;
          let {
            set: Jk,
            badges: dk
          } = kk;
          return (0, vk.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Jk && (0, vk.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, bk.s)(xk, Jk.scope)
            }), (0, vk.jsx)(tk.c, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: dk.map((kk => {
                const mk = (0, Ek.p)(kk.face.definition);
                return (0, vk.jsx)(yk, {
                  badge: kk,
                  rarities: Gk,
                  picked: kk === Qk,
                  onPick: hk,
                  dragProps: ck(kk),
                  caption: null === mk ? null : (0, bk.f)(Hk.code, mk)
                }, kk.key)
              }))
            })]
          }, null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.scope) && void 0 !== mk ? mk : "")
        }))]
      })
    }
    var km = Gk(44540),
      mm = Gk(38952);

    function Gm(kk) {
      let {
        tabs: mk,
        onPick: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null),
        ck = mk.map((kk => kk.value)).join(),
        {
          before: Hk,
          after: Jk
        } = (0, jk.d)(hk, "x", ck),
        dk = (kk, mk) => {
          const Gk = hk.current,
            Qk = kk * Gk.clientWidth * .75,
            ck = (0, jk.c)(Gk, "x", Gk.scrollLeft + Qk),
            xk = kk < 0 ? Gk.firstElementChild : Gk.lastElementChild;
          (kk < 0 ? !ck.before : !ck.after) && xk instanceof HTMLElement && document.activeElement === mk && mk.matches(":focus-visible") && xk.focus({
            preventScroll: !0
          }), Gk.scrollBy({
            left: Qk,
            behavior: "smooth"
          })
        };
      return (0, vk.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Hk && (0, vk.jsx)(Qm, {
          direction: -1,
          onClick: dk
        }), (0, vk.jsx)("div", {
          ref: hk,
          className: xk()("AchievementSetPicker", {
            FadeBefore: Hk,
            FadeAfter: Jk
          }),
          children: mk.map((kk => (0, vk.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: ek.lb,
            onClick: () => {
              Gk(kk.value)
            },
            children: [(0, vk.jsx)(mm.d, {
              icon: kk.icon
            }), kk.label]
          }, kk.value)))
        }), Jk && (0, vk.jsx)(Qm, {
          direction: 1,
          onClick: dk
        })]
      })
    }

    function Qm(kk) {
      let {
        direction: mk,
        onClick: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, vk.jsx)("button", {
        type: "button",
        className: xk()("AchievementSetPickerArrow", mk < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Qk(mk < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: kk => {
          Gk(mk, kk.currentTarget)
        },
        children: (0, vk.jsx)(Uk.c, {
          name: mk < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var hm = Gk(44543);
    const cm = "Held";

    function xm(kk) {
      return kk.classList.contains(cm)
    }

    function Hm(kk) {
      kk.classList.remove(cm), kk.style.flexBasis = ""
    }

    function Jm(kk, mk, Gk) {
      const Qk = function(kk, mk, Gk) {
        const Qk = kk.scrollHeight - mk.offsetHeight - Gk;
        return kk.scrollTop + kk.clientHeight - Qk
      }(kk, mk, Gk);
      return Qk <= 0 ? null : Math.max(0, Math.ceil(Qk - Gk))
    }

    function dm(kk, mk) {
      null !== mk ? (kk.classList.add(cm), kk.style.flexBasis = `${mk}px`) : Hm(kk)
    }

    function Zm(kk, mk, Gk) {
      if (!xm(mk)) return;
      const Qk = Jm(kk, mk, Gk);
      (null === Qk || Qk < mk.offsetHeight) && dm(mk, Qk)
    }

    function jm(kk, mk, Gk) {
      const hk = (0, Qk.useRef)(null),
        ck = (0, Qk.useCallback)((() => parseFloat(getComputedStyle(mk.current).rowGap) || 0), [mk]),
        xk = (0, Qk.useCallback)((() => {
          var mk, Gk, Qk;
          mk = kk.current, Gk = hk.current, Qk = ck(), Gk.offsetHeight > 0 && dm(Gk, Jm(mk, Gk, Qk))
        }), [kk, ck]),
        Hk = (0, Qk.useCallback)((() => {
          Hm(hk.current)
        }), []),
        Jk = (0, Qk.useCallback)((() => {
          xm(hk.current) && Zm(kk.current, hk.current, ck())
        }), [kk, ck]);
      return (0, Qk.useEffect)((() => {
        const Qk = kk.current,
          xk = mk.current;
        if (null === Qk || null === xk) return;
        let Hk = 0;
        const Jk = new ResizeObserver((() => {
          cancelAnimationFrame(Hk), Hk = requestAnimationFrame((() => {
            const kk = hk.current;
            null !== kk && xm(kk) && (window.matchMedia(Gk).matches ? Zm(Qk, kk, ck()) : Hm(kk))
          }))
        }));
        return Jk.observe(Qk), Jk.observe(xk), () => {
          Jk.disconnect(), cancelAnimationFrame(Hk)
        }
      }), [kk, mk, Gk, ck]), {
        spaceRef: hk,
        closing: xk,
        release: Hk,
        onShelvesScroll: Jk
      }
    }

    function Mm(kk, mk, Gk) {
      const Qk = [...kk];
      return Gk < Qk.length ? [Qk[mk], Qk[Gk]] = [Qk[Gk], Qk[mk]] : Qk.push(...Qk.splice(mk, 1)), Qk
    }

    function nm(kk, mk, Gk) {
      let Qk;
      if ("shelf" === mk.from) {
        if (null === mk.badge.face.unlockedAt || "off" === Gk) return null;
        Qk = function(kk, mk, Gk) {
          const Qk = kk.findIndex((kk => (0, nk.e)(mk, kk))),
            hk = [...kk];
          return -1 !== Qk ? (hk[Qk] = mk.face.key, Mm(hk, Qk, Gk)) : (Gk < hk.length ? hk[Gk] = mk.face.key : hk.push(mk.face.key), hk)
        }(kk, mk.badge, Gk)
      } else {
        if (mk.index < 0 || mk.index >= kk.length) return null;
        const {
          index: hk
        } = mk;
        Qk = "off" === Gk ? kk.filter(((kk, mk) => mk !== hk)) : Mm(kk, hk, Gk)
      }
      return Qk.length === kk.length && Qk.every(((mk, Gk) => mk === kk[Gk])) || Qk.length > Jk.h ? null : Qk
    }
    const em = 400,
      Xm = 8,
      Um = 24,
      gm = 48,
      lm = .84,
      pm = 50,
      qm = "data-achievement-drop",
      Cm = {
        phase: "idle"
      },
      om = {
        type: "none"
      };

    function Rm(kk, mk) {
      return {
        state: kk,
        effect: mk
      }
    }

    function Pm(kk) {
      return Rm(Cm, "dragging" === kk.phase ? {
        type: "cancel"
      } : "pending" === kk.phase ? {
        type: "release"
      } : om)
    }

    function Lm(kk, mk, Gk) {
      return Math.hypot(mk - kk.startX, Gk - kk.startY) > Xm
    }

    function im(kk) {
      return String(kk)
    }
    var Im = Gk(12999);
    const Tm = 600,
      Sm = 150;

    function um(kk, mk) {
      var Gk, Qk, hk;
      return "off" === (hk = null === (Gk = document.elementFromPoint(kk, mk)) || void 0 === Gk || null === (Qk = Gk.closest(`[${qm}]`)) || void 0 === Qk ? void 0 : Qk.getAttribute(qm)) || "row" === hk ? hk : null !== hk && void 0 !== hk && /^\d+$/.test(hk) ? Number(hk) : null
    }

    function Dm(kk) {
      const mk = new AbortController;
      window.addEventListener("click", (Gk => {
        Gk.target instanceof Node && kk.contains(Gk.target) && (Gk.preventDefault(), Gk.stopPropagation()), mk.abort()
      }), {
        capture: !0,
        signal: mk.signal
      }), setTimeout((() => {
        mk.abort()
      }), Tm)
    }

    function am(kk, mk, Gk, Qk, hk, ck, xk) {
      let Hk, Jk = Cm,
        dk = 0,
        Zk = 0,
        jk = null,
        Mk = {
          x: kk.clientX,
          y: kk.clientY
        },
        nk = !1,
        ek = !1;
      const Xk = new AbortController,
        Uk = kk.target instanceof Node && kk.target !== mk ? kk.target : null;
      null === Uk || void 0 === Uk || Uk.addEventListener("touchmove", hk, {
        passive: !1,
        signal: Xk.signal
      });
      const gk = () => {
          if (null === jk) return null;
          const kk = (mk = Mk.x, Gk = Mk.y, Qk = jk.height, {
            x: mk,
            y: Gk - Um - Qk / 2
          });
          var mk, Gk, Qk;
          jk.moveTo(kk.x, kk.y);
          const hk = um(kk.x, kk.y);
          return ek = "number" === typeof hk || "row" === hk, "row" === hk ? null : hk
        },
        lk = (kk, mk) => {
          Mk = {
            x: kk,
            y: mk
          }, ck().over(Gk, gk())
        },
        pk = kk => {
          const mk = kk - Zk;
          if (Zk = kk, dk = requestAnimationFrame(pk), null === Qk || !nk || ek) return;
          const Gk = Qk.getBoundingClientRect(),
            hk = Qk.scrollTop;
          Qk.scrollTop += function(kk, mk, Gk, Qk) {
            const hk = Math.min(gm, (Gk - mk) / 3);
            if (hk <= 0) return 0;
            const ck = kk < mk + hk ? -(mk + hk - kk) : kk > Gk - hk ? kk - (Gk - hk) : 0;
            if (0 === ck) return 0;
            const xk = Math.ceil(lm * Math.min(Qk, pm) * Math.min(1, Math.abs(ck) / hk));
            return Math.sign(ck) * xk
          }(Mk.y, Gk.top, Gk.bottom, mk), Qk.scrollTop !== hk && lk(Mk.x, Mk.y)
        },
        qk = kk => {
          var Gk;
          clearTimeout(Hk), cancelAnimationFrame(dk), Xk.abort(), null === (Gk = jk) || void 0 === Gk || Gk.remove(), jk = null, kk && Dm(mk), xk()
        },
        Ck = kk => {
          switch (kk.type) {
            case "none":
              return;
            case "wait":
              return void(Hk = setTimeout((() => {
                Rk({
                  type: "hold"
                })
              }), em));
            case "release":
              return void qk(!1);
            case "pickUp":
              return Im.d.play("badgePickedUp"), jk = function(kk) {
                var mk, Gk;
                const Qk = null !== (mk = kk.querySelector(".AchievementIcon")) && void 0 !== mk ? mk : kk,
                  hk = document.createElement("div");
                hk.className = "AchievementShowcaseTouchDragBadge", hk.style.fontSize = getComputedStyle(kk).fontSize, hk.append(Qk.cloneNode(!0)), (null !== (Gk = kk.closest(".AchievementCabinetView")) && void 0 !== Gk ? Gk : document.body).append(hk);
                const ck = hk.getBoundingClientRect();
                return {
                  height: ck.height,
                  moveTo: (kk, mk) => {
                    hk.style.transform = `translate(${kk-ck.left-ck.width/2}px, ${mk-ck.top-ck.height/2}px)`
                  },
                  remove: () => {
                    hk.remove()
                  }
                }
              }(mk), ck().pickUp(Gk), lk(kk.x, kk.y), void(dk = requestAnimationFrame((kk => {
                Zk = kk, pk(kk)
              })));
            case "drag":
              return nk = kk.moved, void lk(kk.x, kk.y);
            case "drop": {
              Mk = {
                x: kk.x,
                y: kk.y
              };
              const mk = gk();
              return qk(!0), void ck().drop(Gk, mk)
            }
            case "cancel":
              return qk(!0), void ck().cancel();
            case "tap":
              return qk(!1), ck().cancel(), mk.click(), void Dm(mk)
          }
        },
        Rk = kk => {
          const mk = function(kk, mk) {
            switch (mk.type) {
              case "press": {
                if ("idle" !== kk.phase) return Rm(kk, om);
                const {
                  pointerId: Gk,
                  x: Qk,
                  y: hk
                } = mk;
                return Rm({
                  phase: "pending",
                  pointerId: Gk,
                  startX: Qk,
                  startY: hk,
                  x: Qk,
                  y: hk
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === kk.phase || mk.pointerId === kk.pointerId ? Rm(kk, om) : Pm(kk);
              case "move": {
                if ("idle" === kk.phase || mk.pointerId !== kk.pointerId) return Rm(kk, om);
                const {
                  x: Gk,
                  y: Qk
                } = mk;
                if ("pending" === kk.phase) return Lm(kk, Gk, Qk) ? Pm(kk) : Rm({
                  ...kk,
                  x: Gk,
                  y: Qk
                }, om);
                const hk = kk.moved || Lm(kk, Gk, Qk);
                return Rm({
                  ...kk,
                  moved: hk
                }, {
                  type: "drag",
                  x: Gk,
                  y: Qk,
                  moved: hk
                })
              }
              case "hold":
                return "pending" !== kk.phase ? Rm(kk, om) : Rm({
                  phase: "dragging",
                  pointerId: kk.pointerId,
                  startX: kk.startX,
                  startY: kk.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: kk.x,
                  y: kk.y
                });
              case "up":
                return "idle" === kk.phase || mk.pointerId !== kk.pointerId ? Rm(kk, om) : "pending" === kk.phase ? Rm(Cm, {
                  type: "release"
                }) : Rm(Cm, kk.moved || Lm(kk, mk.x, mk.y) ? {
                  type: "drop",
                  x: mk.x,
                  y: mk.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === kk.phase || void 0 !== mk.pointerId && mk.pointerId !== kk.pointerId ? Rm(kk, om) : Pm(kk)
            }
          }(Jk, kk);
          Jk = mk.state, Ck(mk.effect)
        },
        {
          signal: Pk
        } = Xk;
      return window.addEventListener("pointerdown", (kk => {
        Rk({
          type: "pointerDown",
          pointerId: kk.pointerId
        })
      }), {
        capture: !0,
        signal: Pk
      }), window.addEventListener("pointermove", (kk => {
        Rk({
          type: "move",
          pointerId: kk.pointerId,
          x: kk.clientX,
          y: kk.clientY
        })
      }), {
        signal: Pk
      }), window.addEventListener("pointerup", (kk => {
        Rk({
          type: "up",
          pointerId: kk.pointerId,
          x: kk.clientX,
          y: kk.clientY
        })
      }), {
        signal: Pk
      }), window.addEventListener("pointercancel", (kk => {
        Rk({
          type: "cancel",
          pointerId: kk.pointerId
        })
      }), {
        signal: Pk
      }), window.addEventListener("contextmenu", (kk => {
        kk.preventDefault()
      }), {
        capture: !0,
        signal: Pk
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Rk({
          type: "cancel"
        })
      }), {
        signal: Pk
      }), window.addEventListener("blur", (() => {
        Rk({
          type: "cancel"
        })
      }), {
        signal: Pk
      }), Rk({
        type: "press",
        pointerId: kk.pointerId,
        x: kk.clientX,
        y: kk.clientY
      }), {
        dispatch: Rk,
        dragging: () => "dragging" === Jk.phase
      }
    }

    function wm(kk, mk, Gk) {
      const [hk, ck] = (0, Qk.useState)(null), [xk, Hk] = (0, Qk.useState)(null), [Jk, dk] = (0, Qk.useState)((() => window.matchMedia("(pointer: fine)").matches)), Zk = (0, Qk.useRef)(void 0), jk = (0, Qk.useCallback)((() => {
        clearTimeout(Zk.current), ck(null), Hk(null)
      }), []), Mk = function(kk, mk) {
        const Gk = (0, Qk.useRef)(mk);
        Gk.current = mk;
        const hk = (0, Qk.useRef)(null),
          ck = (0, Qk.useCallback)((() => {
            var kk;
            null === (kk = hk.current) || void 0 === kk || kk.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Qk.useEffect)((() => ck), [ck]);
        const xk = (0, Qk.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Qk.useEffect)((() => {
          const mk = kk.current;
          if (null === mk) return;
          const Gk = new AbortController,
            {
              signal: Qk
            } = Gk;
          return mk.addEventListener("scroll", (() => {
            xk.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Qk
          }), mk.addEventListener("pointercancel", (() => {
            xk.current.swiped = !0
          }), {
            signal: Qk
          }), window.addEventListener("pointerup", (() => {
            xk.current.swiped = !1
          }), {
            signal: Qk
          }), () => {
            Gk.abort()
          }
        }), [kk]);
        const Hk = (0, Qk.useCallback)((kk => {
            var mk;
            null !== (mk = hk.current) && void 0 !== mk && mk.dragging() && kk.cancelable && kk.preventDefault()
          }), []),
          Jk = (0, Qk.useCallback)((kk => {
            null === kk || void 0 === kk || kk.addEventListener("touchmove", Hk, {
              passive: !1
            })
          }), [Hk]);
        return {
          press: (0, Qk.useCallback)(((mk, Qk, ck) => {
            if (!mk.isPrimary || null !== hk.current) return;
            if (xk.current.swiped && performance.now() - xk.current.lastScrollAt < Sm) return;
            const Jk = am(mk, Qk, ck, kk.current, Hk, (() => Gk.current), (() => {
              hk.current === Jk && (hk.current = null)
            }));
            hk.current = Jk
          }), [kk, Hk]),
          cancel: ck,
          scrollBlocker: Jk
        }
      }(Gk, {
        pickUp: ck,
        over: (mk, Gk) => {
          Hk(null !== Gk && null !== nm(kk, mk, Gk) ? Gk : null)
        },
        drop: (Gk, Qk) => {
          const hk = null === Qk ? null : nm(kk, Gk, Qk);
          jk(), null !== hk && (null === mk || void 0 === mk || mk(hk))
        },
        cancel: jk
      }), nk = kk.join("\n"), {
        cancel: ek
      } = Mk;
      (0, Qk.useEffect)((() => {
        ek(), clearTimeout(Zk.current), ck(null), Hk(null)
      }), [nk, ek]);
      const Xk = mk => null === hk ? null : nm(kk, hk, mk),
        Uk = kk => ({
          [qm]: im(kk),
          onDragOver: mk => {
            mk.currentTarget.contains(mk.target) && (mk.stopPropagation(), null !== Xk(kk) ? (mk.preventDefault(), mk.dataTransfer.dropEffect = "move", Hk(kk)) : Hk(null))
          },
          onDragLeave: mk => {
            (function(kk) {
              const {
                relatedTarget: mk,
                currentTarget: Gk,
                clientX: Qk,
                clientY: hk
              } = kk;
              if (mk instanceof Node) return !Gk.contains(mk);
              const ck = Gk.getBoundingClientRect();
              return Qk < ck.left || Qk >= ck.right || hk < ck.top || hk >= ck.bottom
            })(mk) && Hk((mk => mk === kk ? null : mk))
          },
          onDrop: Gk => {
            Gk.preventDefault(), Gk.stopPropagation();
            const Qk = Xk(kk);
            jk(), null !== Qk && (null === mk || void 0 === mk || mk(Qk))
          }
        }),
        {
          press: gk,
          scrollBlocker: lk
        } = Mk,
        pk = (0, Qk.useCallback)((kk => ({
          ref: lk,
          draggable: Jk,
          onPointerDown: mk => {
            dk("mouse" === mk.pointerType), "mouse" !== mk.pointerType && gk(mk.nativeEvent, mk.currentTarget, kk)
          },
          onDragStart: mk => {
            ! function(kk) {
              kk.dataTransfer.effectAllowed = "move", kk.dataTransfer.setData("text/plain", "")
            }(mk), clearTimeout(Zk.current), Zk.current = setTimeout((() => {
              ck(kk)
            }))
          },
          onDragEnd: jk
        })), [lk, Jk, gk, jk]),
        qk = (0, Qk.useMemo)((() => {
          const kk = new WeakMap;
          return mk => {
            let Gk = kk.get(mk);
            return void 0 === Gk && (Gk = pk({
              from: "shelf",
              badge: mk
            }), kk.set(mk, Gk)), Gk
          }
        }), [pk]);
      return {
        shelfBadge: kk => null !== mk && null !== kk.face.unlockedAt ? qk(kk) : void 0,
        slot: (kk, Gk) => ({
          props: null === mk ? {} : {
            ...Gk ? pk({
              from: "showcase",
              index: kk
            }) : {},
            ...Uk(kk)
          },
          dragged: "showcase" === (null === hk || void 0 === hk ? void 0 : hk.from) && hk.index === kk,
          target: null !== Xk(kk),
          over: xk === kk
        }),
        row: () => null === mk ? {} : {
          [qm]: im("row"),
          onDragOver: kk => {
            kk.stopPropagation(), Hk(null)
          },
          onDrop: kk => {
            kk.stopPropagation()
          }
        },
        off: () => null === mk ? {} : Uk("off")
      }
    }
    const Em = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Ym = .6,
      Om = 120,
      Km = "creatorGames";

    function bm(kk, mk) {
      return mk.offsetHeight + (parseFloat(getComputedStyle(kk).rowGap) || 0)
    }

    function tm(kk) {
      let {
        snapshot: mk,
        context: Gk,
        openOnKey: ck = null,
        tabsInMenuBar: ek
      } = kk;
      const {
        t: Xk
      } = (0, dk.F)(), [Uk, gk] = (0, Qk.useState)(null), lk = (0, Qk.useRef)(null), pk = (0, Qk.useRef)(null), qk = (0, Qk.useRef)(null), Ck = (0, Qk.useRef)(null), Rk = (0, Qk.useRef)(null), Pk = (0, Qk.useRef)(null), Lk = (0, Ek.s)(mk.shown.sets), ik = (0, Qk.useMemo)((() => (0, nk.m)(mk, Lk)), [mk, Lk]), Ik = ik.map((kk => kk.scope)).join(), Tk = void 0 === mk.otherPlayer || null !== Gk.saveShowcase, Sk = function(kk, mk) {
        const [Gk, hk] = (0, Qk.useState)(null), ck = mk && !1 !== Gk, {
          cabinet: xk,
          column: Hk,
          showcase: Jk,
          shelves: dk
        } = kk;
        (0, Qk.useLayoutEffect)((() => {
          const kk = xk.current,
            mk = Hk.current,
            Gk = Jk.current;
          if (null === kk || null === mk || null === Gk) return;
          const Qk = () => {
            const Qk = window.matchMedia(Em).matches ? kk.clientHeight * Ym : 0;
            hk(mk.clientHeight - Qk - bm(mk, Gk) >= Om)
          };
          Qk();
          const ck = new ResizeObserver(Qk);
          return ck.observe(mk), ck.observe(Gk), () => {
            ck.disconnect()
          }
        }), [xk, Hk, Jk, ck]);
        const Zk = (0, Qk.useRef)(null);
        return (0, Qk.useLayoutEffect)((() => {
          if (null === Gk) return;
          const kk = Zk.current;
          if (Zk.current = ck, !1 !== kk || !ck) return;
          const mk = Hk.current,
            Qk = Jk.current,
            hk = dk.current,
            xk = null === hk || void 0 === hk ? void 0 : hk.querySelector(".AchievementCabinetBadge.Picked");
          if (mk && Qk && hk && xk) {
            const kk = xk.getBoundingClientRect(),
              Gk = hk.getBoundingClientRect().top - kk.top;
            Gk > 0 && Gk < bm(mk, Qk) + kk.height && (hk.scrollTop -= Gk)
          }
        }), [Hk, Jk, dk, ck, Gk]), ck
      }({
        cabinet: Rk,
        column: qk,
        showcase: Ck,
        shelves: lk
      }, Tk && mk.showcase.length > 0), uk = (0, Qk.useMemo)((() => (0, Ek.i)(mk, Lk)), [mk, Lk]), {
        after: Dk
      } = (0, jk.d)(lk, "y", `${Ik}|${Sk}|${uk.length>0}`), {
        saveShowcase: ak
      } = Gk, Ok = (0, Yk.g)(), Kk = wm(mk.showcase, ak && !Ok ? kk => {
        ak(kk).catch((kk => {
          console.warn("Couldn't save the achievement showcase", kk)
        }))
      } : null, lk), tk = (0, Qk.useMemo)((() => ik.map((kk => ({
        set: kk,
        badges: (0, nk.z)(mk, kk, Lk),
        summary: (0, fk.s)(mk, kk, Lk),
        retiresAtMs: (0, Ek.q)(kk)
      })))), [mk, ik, Lk]), Nk = (0, Qk.useMemo)((() => [...tk, ...uk].flatMap((kk => kk.badges))), [tk, uk]), [Wk] = (0, Qk.useState)((() => null !== ck && (0, nk.h)(Nk, ck) ? ck : null)), [Vk, zk] = (0, Qk.useState)((() => {
        const kk = null === Wk ? null : (0, nk.h)(Nk, Wk);
        return null === Wk || null === kk || kk.face.key === Wk ? null : {
          badgeKey: kk.key,
          tierKey: Wk
        }
      })), [Ak, yk] = (0, Qk.useState)(null !== Wk), [Fk, mm] = (0, Qk.useState)((() => ({
        withRecord: mk.hasRecord,
        key: null !== Wk && void 0 !== Wk ? Wk : (0, nk.t)(mk, tk[0].badges)
      })));
      !Fk.withRecord && mk.hasRecord && mm({
        withRecord: !0,
        key: null !== Wk && void 0 !== Wk ? Wk : (0, nk.t)(mk, tk[0].badges)
      }), (0, Qk.useEffect)((() => {
        if (null === Wk) return;
        const kk = requestAnimationFrame((() => {
          var kk;
          const mk = null === (kk = lk.current) || void 0 === kk ? void 0 : kk.querySelector(".AchievementCabinetBadge.Picked");
          null === mk || void 0 === mk || mk.scrollIntoView({
            block: window.matchMedia(Em).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(kk)
        }
      }), []);
      const Qm = jm(lk, pk, Em),
        cm = Qm.release,
        xm = null !== Uk && void 0 !== Uk ? Uk : Fk.key,
        Hm = null === xm ? null : (0, nk.h)(Nk, xm),
        Jm = (0, Qk.useCallback)(((kk, mk) => {
          cm(), gk(kk), zk(null), yk(!0), null !== mk && window.matchMedia(Em).matches && requestAnimationFrame((() => {
            mk.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [cm]),
        dm = tk.map((kk => {
          let {
            set: mk,
            summary: Gk
          } = kk;
          return {
            value: mk.scope,
            icon: Gk.mastered ? "crown" : mk.scope === Hk.cb ? "user" : "gamepad",
            label: (0, bk.s)(Xk, mk.scope)
          }
        }));
      (0, hm.d)(mk).length > 0 && dm.push({
        value: Km,
        icon: "hammer",
        label: Xk("achievements:creatorGames")
      });
      const Zm = (0, Mk.d)({
          pages: dm.map((kk => kk.value)),
          bodyRef: lk,
          innerRef: pk,
          tabsRef: Pk,
          mountedCount: dm.length,
          lastMounted: null
        }),
        Mm = kk => {
          if (kk !== Km) {
            var mk, Gk;
            const Qk = tk.find((mk => mk.set.scope === kk)).badges,
              hk = null !== (mk = (0, nk.p)(Qk)) && void 0 !== mk ? mk : null === (Gk = Qk[0]) || void 0 === Gk ? void 0 : Gk.key;
            hk && (gk(hk), zk(null))
          }
          cm(), (0, hk.flushSync)((() => {
            yk(!1)
          })), Zm.jumpTo(kk)
        },
        nm = Tk && (0, vk.jsxs)("div", {
          ...Kk.row(),
          ref: Ck,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Jk.h
          }, ((kk, Gk) => {
            const Qk = Gk < mk.showcase.length ? (0, fk.h)(mk, mk.showcase[Gk]) : null,
              hk = Kk.slot(Gk, null !== Qk),
              ck = {
                ...hk.props,
                className: xk()("AchievementCabinetShowcaseSlot", {
                  Dragged: hk.dragged,
                  DropTarget: hk.target,
                  DropOver: hk.over
                })
              };
            return Qk ? (0, vk.jsx)("button", {
              ...ck,
              type: "button",
              onClick: kk => {
                Jm(Qk.key, Sk ? null : kk.currentTarget)
              },
              children: (0, vk.jsx)(wk.e, {
                scope: Qk.scope,
                id: Qk.id,
                locked: !1
              })
            }, Gk) : (0, vk.jsx)("span", {
              ...ck
            }, Gk)
          })), (0, vk.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Xk("achievements:showcaseLabel")
          })]
        });
      return (0, vk.jsxs)("div", {
        ref: Rk,
        className: xk()("AchievementCabinetView", {
          SheetOpen: Ak && null !== Hm
        }),
        children: [!ek && (0, vk.jsx)(Gm, {
          tabs: dm,
          onPick: Mm
        }), (0, vk.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, vk.jsxs)("div", {
            ...Kk.off(),
            ref: qk,
            className: "AchievementCabinetShelvesColumn",
            children: [Sk && nm, (0, vk.jsx)("div", {
              ...Zm.scrollerProps,
              onScroll: () => {
                Qm.onShelvesScroll(), Zm.scrollerProps.onScroll()
              },
              ref: lk,
              className: xk()("AchievementCabinetShelves", {
                MoreBelow: Dk
              }),
              children: (0, vk.jsxs)("div", {
                ref: pk,
                className: "AchievementCabinetShelvesInner",
                children: [ek && (0, vk.jsx)(Zk.e, {
                  tabs: dm,
                  value: Zm.lit,
                  ariaLabel: Xk("achievements:tab"),
                  reselectable: !0,
                  onChange: Mm,
                  rowRef: Pk
                }), !Sk && nm, tk.map((kk => {
                  let {
                    set: Qk,
                    badges: hk,
                    summary: ck,
                    retiresAtMs: xk
                  } = kk;
                  return (0, vk.jsx)(rk, {
                    snapshot: mk,
                    set: Qk,
                    badges: hk,
                    summary: ck,
                    retiresAtMs: xk,
                    nowMs: Lk,
                    rarities: Gk.rarities,
                    picked: Hm,
                    onPick: Jm,
                    dragProps: Kk.shelfBadge,
                    sectionRef: Zm.sectionRef(Qk.scope)
                  }, Qk.scope)
                })), uk.length > 0 && (0, vk.jsx)(sk, {
                  groups: uk,
                  rarities: Gk.rarities,
                  picked: Hm,
                  onPick: Jm,
                  dragProps: Kk.shelfBadge
                }), (0, vk.jsx)("div", {
                  ref: Zm.sectionRef(Km),
                  children: (0, vk.jsx)(km.b, {
                    snapshot: mk
                  })
                }), (0, vk.jsx)("div", {
                  ref: Qm.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Hm && (0, vk.jsx)(Bk, {
            badge: Hm,
            snapshot: mk,
            context: Gk,
            shownKey: (null === Vk || void 0 === Vk ? void 0 : Vk.badgeKey) === Hm.key ? Vk.tierKey : null,
            onShowTier: kk => {
              zk({
                badgeKey: Hm.key,
                tierKey: kk
              })
            },
            onClose: () => {
              Qm.closing(), yk(!1)
            },
            nowMs: Lk
          }, Hm.key)]
        })]
      })
    }
  },
  44527: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      c: () => Zk,
      f: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1424),
      ck = Gk(1913),
      xk = Gk(44460),
      Hk = Gk(41939),
      Jk = Gk(1322);

    function dk(kk) {
      const [mk, Gk] = (0, Qk.useState)(null), [hk, ck] = (0, Qk.useState)(null);
      return {
        claiming: mk === kk,
        failed: hk === kk,
        send: mk => {
          Gk(kk), ck(null), mk().catch((mk => {
            console.warn("Couldn't claim achievements", mk), ck(kk)
          })).finally((() => {
            Gk((mk => mk === kk ? null : mk))
          }))
        }
      }
    }

    function Zk(kk) {
      let {
        badge: mk,
        claims: Gk,
        className: Qk,
        failedClassName: Zk
      } = kk;
      const {
        t: jk,
        selectedLanguage: Mk
      } = (0, hk.F)(), nk = dk(mk.key), ek = (0, xk.i)(mk);
      return ek ? ek.here ? (0, Jk.jsxs)(Jk.Fragment, {
        children: [(0, Jk.jsx)(ck.k, {
          className: Qk,
          disabled: nk.claiming,
          onClick: () => {
            nk.send((() => Gk.claim(ek.keys)))
          },
          children: [jk("achievements:claim"), ...(0, Hk.C)(jk, Mk.code, ek.xp, ek.rewards)].join(" \xb7 ")
        }), nk.failed && (0, Jk.jsx)("span", {
          className: Zk,
          children: jk("achievements:claimFailed")
        })]
      }) : (0, Jk.jsx)(ck.k, {
        className: Qk,
        disabled: !0,
        children: jk("achievements:claimIn", {
          game: (0, Hk.s)(jk, mk.face.scope)
        })
      }) : null
    }

    function jk(kk) {
      let {
        snapshot: mk,
        claims: Gk,
        className: Qk,
        failedClassName: xk
      } = kk;
      const {
        t: Hk,
        selectedLanguage: Zk
      } = (0, hk.F)(), jk = dk("all"), Mk = mk.claimable.length;
      return 0 === Mk ? null : (0, Jk.jsxs)(Jk.Fragment, {
        children: [(0, Jk.jsx)(ck.k, {
          className: Qk,
          disabled: jk.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Mk)
          },
          onClick: () => {
            jk.send(Gk.claimAll)
          },
          children: Hk("achievements:claimAll", {
            count: Mk.toLocaleString(Zk.code)
          })
        }), jk.failed && (0, Jk.jsx)("span", {
          className: xk,
          children: Hk("achievements:claimFailed")
        })]
      })
    }
  },
  44540: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      d: () => nk
    });
    Gk(44441);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1500),
      Jk = Gk(41908),
      dk = Gk(44436),
      Zk = Gk(41939),
      jk = Gk(44543),
      Mk = Gk(1322);

    function nk() {
      const {
        t: kk
      } = (0, xk.F)();
      return (0, Mk.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: kk("achievements:unverifiedHint"),
        children: kk("achievements:unverified")
      })
    }

    function ek(kk) {
      let {
        snapshot: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, xk.F)(), hk = Qk.code, Hk = (0, jk.d)(mk);
      return (0, Mk.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Mk.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Hk.length ? Gk("achievements:creatorGamesEmpty") : Gk((0, Zk.R)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Hk.map((kk => (0, Mk.jsxs)("section", {
          className: ck()("AchievementCreatorGame", {
            Current: kk.current
          }),
          children: [(0, Mk.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Mk.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: kk.name
            }), (0, Mk.jsx)(nk, {}), (0, Mk.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === kk.total ? Gk("achievements:creatorUnlockedCount", {
                count: kk.unlocked.toLocaleString(hk)
              }) : Gk("achievements:unlockedCount", {
                unlocked: kk.unlocked.toLocaleString(hk),
                total: kk.total.toLocaleString(hk)
              })
            })]
          }), kk.achievements.map((kk => (0, Mk.jsx)(Uk, {
            view: kk
          }, kk.key)))]
        }, kk.scope)))]
      })
    }
    const Xk = (0, Qk.memo)((function(kk) {
      let {
        snapshot: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return 0 === (0, jk.d)(mk).length ? null : (0, Mk.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Mk.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Gk("achievements:creatorGames")
        }), (0, Mk.jsx)(ek, {
          snapshot: mk
        })]
      })
    }));

    function Uk(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, xk.F)(), hk = null === mk.unlockedAt;
      return (0, Mk.jsxs)(Hk.c, {
        level: 2,
        surface: hk ? "panel" : "card",
        className: ck()("AchievementRow", {
          Locked: hk
        }),
        children: [(0, Mk.jsx)(Jk.e, {
          className: "AchievementRowIcon",
          scope: mk.scope,
          id: mk.id,
          locked: hk
        }), (0, Mk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Mk.jsx)("span", {
            className: "AchievementRowTitle",
            children: mk.title
          }), (0, Mk.jsx)("span", {
            className: "AchievementRowDescription",
            children: mk.description
          }), (0, Mk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [mk.progress && (0, Mk.jsx)(dk.d, {
              value: mk.progress.value,
              target: mk.progress.target
            }), null !== mk.unlockedAt && (0, Mk.jsx)("span", {
              children: Gk("achievements:unlockedOn", {
                date: (0, Zk.e)(Qk.code, mk.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44487: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(41512),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(41939),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        level: mk,
        totalXp: Gk,
        wide: Qk = !1
      } = kk;
      const {
        t: Zk,
        selectedLanguage: jk
      } = (0, xk.F)();
      if (!ck.c) return null;
      const Mk = jk.code,
        nk = (0, Jk.Q)(Zk, Mk, mk);
      let ek;
      return Qk ? ek = nk : void 0 !== Gk && (ek = Zk("achievements:xp", {
        xp: Gk.toLocaleString(Mk)
      })), (0, dk.jsxs)("div", {
        className: hk()("AchievementLevelChip", {
          Wide: Qk
        }),
        title: nk,
        children: [(0, dk.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, ck.f)(mk.level)
          },
          children: [(0, dk.jsx)(Hk.c, {
            name: "trophy"
          }), Zk("achievements:accountLevel", {
            level: mk.level.toLocaleString(Mk)
          })]
        }), (Qk || void 0 !== ek) && (0, dk.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Qk && (0, dk.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, dk.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * mk.xpIntoLevel / mk.xpForNextLevel + "%"
              }
            })
          }), void 0 !== ek && (0, dk.jsx)("span", {
            className: "AchievementLevelChipText",
            children: ek
          })]
        })]
      })
    }
  },
  44489: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    const Qk = 64;
    var hk = Gk(1958),
      ck = Gk(1362),
      xk = Gk(5399),
      Hk = Gk(41951);
    async function Jk(kk) {
      const mk = await ck.userContextManager.getCurrentUserContext(),
        Gk = [];
      try {
        for (let ck = 0; ck < kk.length; ck += Qk) {
          const Hk = {
              achKeys: kk.slice(ck, ck + Qk)
            },
            Jk = await hk.b.makeSocialApiRequest("/social/claim-achievements", mk, Hk, {
              retries: 0
            });
          if (Gk.push(...Jk.achClaimed), Jk.achPass) {
            const {
              achPassSeasonId: kk,
              achPassXp: Gk,
              achPassGainedXp: Qk
            } = Jk.achPass;
            xk.d.noteClaimedXp(mk, kk, Gk, Qk)
          }
        }
      } finally {
        (0, Hk.invalidatePlayerAchievements)()
      }
      return Gk
    }
  },
  44502: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk,
      g: () => Zk
    });
    var Qk = Gk(68),
      hk = Gk(1958),
      ck = Gk(1362),
      xk = Gk(41951);
    let Hk = 0;
    const Jk = new Set;

    function dk(kk) {
      Hk = kk;
      for (const mk of Jk) mk()
    }

    function Zk() {
      const [kk, mk] = (0, Qk.useState)(Hk > 0);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          mk(Hk > 0)
        };
        return kk(), Jk.add(kk), () => {
          Jk.delete(kk)
        }
      }), []), kk
    }
    async function jk(kk) {
      dk(Hk + 1);
      try {
        const mk = {
            achKeys: [...kk]
          },
          Gk = await hk.b.makeSocialApiRequest("/social/set-achievement-showcase", await ck.userContextManager.getCurrentUserContext(), mk, {
            retries: 0
          });
        return (0, xk.invalidatePlayerAchievements)(), Gk.achShowcase
      } finally {
        dk(Hk - 1)
      }
    }
  },
  44543: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => ck
    });
    var Qk = Gk(4454);

    function hk(kk, mk) {
      let Gk = 0;
      for (const ck in kk.unlocks) {
        var hk;
        (null === (hk = (0, Qk.j)(ck)) || void 0 === hk ? void 0 : hk.scope) === mk && Gk++
      }
      return Gk
    }

    function ck(kk) {
      const {
        creatorSet: mk
      } = kk, Gk = [];
      if (mk) {
        const {
          scope: ck,
          name: xk
        } = mk.game, Hk = mk.achievements.map((mk => {
          const Gk = (0, Qk.g)(ck, mk.id),
            hk = Object.hasOwn(kk.unlocks, Gk) ? kk.unlocks[Gk] : null,
            xk = Object.hasOwn(kk.counters, Gk) ? kk.counters[Gk] : 0;
          return {
            key: Gk,
            scope: ck,
            id: mk.id,
            title: mk.title,
            description: mk.description,
            unlockedAt: hk,
            progress: null === hk && void 0 !== mk.target ? {
              value: Math.min(xk, mk.target),
              target: mk.target
            } : null
          }
        }));
        Gk.push({
          scope: ck,
          name: xk,
          current: !0,
          unlocked: hk(kk, ck),
          total: Hk.length,
          achievements: [...Hk.filter((kk => null !== kk.unlockedAt)), ...Hk.filter((kk => null === kk.unlockedAt))]
        })
      }
      for (const Qk of kk.creatorGames) Qk.scope !== (null === mk || void 0 === mk ? void 0 : mk.game.scope) && Gk.push({
        scope: Qk.scope,
        name: Qk.name,
        current: !1,
        unlocked: hk(kk, Qk.scope),
        total: null,
        achievements: []
      });
      return Gk
    }

    function xk(kk, mk) {
      const Gk = (0, Qk.j)(mk);
      if (!Gk || !(0, Qk.h)(Gk.scope)) return null;
      const [hk] = ck(kk), xk = null !== hk && void 0 !== hk && hk.current && hk.scope === Gk.scope ? hk.achievements.find((kk => kk.key === mk)) : void 0;
      return xk ? {
        ...xk,
        gameName: hk.name
      } : null
    }
  },
  44534: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      f: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(1958),
      ck = Gk(1355);
    const xk = 6e4;
    let Hk = null;

    function Jk() {
      const {
        userContext: kk,
        isUserContextUpdating: mk
      } = (0, ck.b)(), [Gk, Jk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        if (mk) return;
        let Gk = !0;
        return Jk(null),
          function(kk, mk) {
            var Gk;
            if ((null === (Gk = Hk) || void 0 === Gk ? void 0 : Gk.userContext) === kk && mk - Hk.requestedAtMs < xk) return Hk.response;
            const Qk = hk.b.makeSocialApiRequest("/social/get-friends-achievements", kk, {}),
              ck = {
                userContext: kk,
                response: Qk,
                requestedAtMs: mk
              };
            return Hk = ck, Qk.catch((() => {
              Hk === ck && (Hk = null)
            })), Qk
          }(kk, Date.now()).then((kk => {
            Gk && null !== kk.achHeld && Jk(kk)
          })).catch((kk => {
            console.error("Failed to load friends' achievements", kk)
          })), () => {
            Gk = !1
          }
      }), [mk, kk]), Gk
    }
    let dk = null;

    function Zk(kk, mk) {
      if (dk) return dk(mk);
      const Gk = {
        achKey: mk
      };
      return hk.b.makeSocialApiRequest("/social/get-achievement-friends", kk, Gk).then((kk => kk.achFriends))
    }
  },
  44497: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      h: () => jk,
      j: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(41925),
      ck = Gk(44390),
      xk = Gk(44489),
      Hk = Gk(44502),
      Jk = Gk(44465),
      dk = Gk(44504);
    const Zk = {
        saveShowcase: Hk.e,
        claim: xk.b
      },
      jk = {
        achAll: !0
      };

    function Mk(kk, mk) {
      const [Gk, xk] = (0, Qk.useState)(null), Hk = (0, Qk.useRef)(kk);
      (0, Qk.useEffect)((() => {
        Hk.current = kk
      }), [kk]);
      const Zk = (0, dk.c)(),
        jk = (0, Qk.useMemo)((() => {
          var mk;
          if (null === kk || void 0 === kk || !kk.achView || !kk.achAll) return null;
          const Qk = (null === Gk || void 0 === Gk ? void 0 : Gk.over) === kk ? Gk : null,
            xk = null === (mk = kk.achOwnClaimable) || void 0 === mk ? void 0 : mk.filter((kk => !(null !== Qk && void 0 !== Qk && Qk.claimed.includes(kk))));
          let Hk;
          if (xk && kk.achOwnAll) Hk = function(kk, mk, Gk, Qk) {
            var xk;
            const Hk = {
              ...mk.achClaims
            };
            for (const hk of Object.keys(mk.achUnlocks)) Object.hasOwn(Hk, hk) || Gk.includes(hk) || (Hk[hk] = 0);
            return (0, ck.d)({
              hasRecord: (null !== (xk = kk.achView.achXp) && void 0 !== xk ? xk : 0) > 0 || Object.keys(mk.achUnlocks).length > 0,
              releasedScopes: kk.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: mk.achUnlocks,
              claims: Hk,
              counters: mk.achCounters,
              showcase: kk.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, hk.d, Qk)
          }(kk, kk.achOwnAll, xk, Zk);
          else {
            const mk = (0, Jk.d)(kk.achView, kk.achAll, kk.achReleasedScopes);
            Hk = xk ? function(kk, mk, Gk) {
              const Qk = {
                ...kk.claims
              };
              for (const hk of mk) delete Qk[hk];
              const ck = mk.filter((kk => hk.d.givesClaimAt(kk, Gk))),
                xk = ck.filter((kk => hk.d.isClaimableIn(kk, [])));
              return {
                ...kk,
                hasRecord: kk.xp > 0 || Object.keys(kk.unlocks).length > 0,
                claims: Qk,
                unclaimed: ck,
                claimable: xk
              }
            }(mk, xk, Zk) : mk
          }
          return null !== Qk && void 0 !== Qk && Qk.showcase ? {
            ...Hk,
            showcase: Qk.showcase
          } : Hk
        }), [kk, Gk, Zk]);
      if (!mk) return {
        snapshot: jk,
        saveShowcase: null,
        claims: null
      };
      const Mk = kk => {
          const mk = Hk.current;
          mk && xk((Gk => kk((null === Gk || void 0 === Gk ? void 0 : Gk.over) === mk ? Gk : {
            over: mk,
            showcase: null,
            claimed: []
          })))
        },
        nk = async kk => {
          if (kk.length > 0) {
            const Gk = await mk.claim(kk);
            Mk((kk => ({
              ...kk,
              claimed: [...kk.claimed, ...Gk]
            })))
          }
        };
      return {
        snapshot: jk,
        saveShowcase: async kk => {
          const Gk = await mk.saveShowcase(kk);
          Mk((kk => ({
            ...kk,
            showcase: Gk
          })))
        },
        claims: {
          claim: nk,
          claimAll: () => {
            var kk;
            return nk(null !== (kk = null === jk || void 0 === jk ? void 0 : jk.claimable) && void 0 !== kk ? kk : [])
          }
        }
      }
    }
  },
  44504: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(68),
      hk = Gk(44430),
      ck = Gk(5201);

    function xk() {
      const [kk, mk] = (0, Qk.useState)(ck.z);
      return (0, Qk.useEffect)((() => (0, hk.d)((() => {
        mk((0, ck.z)())
      }))), []), kk
    }
  },
  44519: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(68);

    function hk(kk) {
      let {
        pages: mk,
        bodyRef: Gk,
        innerRef: hk,
        tabsRef: ck,
        mountedCount: xk,
        lastMounted: Hk,
        placeFocused: Jk
      } = kk;
      const dk = (0, Qk.useRef)(new Map),
        [Zk, jk] = (0, Qk.useState)(null),
        Mk = (0, Qk.useRef)(Zk),
        nk = (0, Qk.useRef)(0),
        [ek, Xk] = (0, Qk.useState)(mk[0]),
        Uk = null !== Zk && void 0 !== Zk ? Zk : mk.includes(ek) ? ek : mk[0],
        gk = (0, Qk.useRef)(Jk);
      gk.current = Jk;
      const lk = kk => {
          Mk.current = kk, jk(kk)
        },
        pk = kk => {
          var mk;
          const Qk = Gk.current,
            hk = dk.current.get(kk);
          void 0 !== hk && (!0 !== (null === (mk = gk.current) || void 0 === mk ? void 0 : mk.call(gk, hk)) && (null === hk.previousElementSibling ? Qk.scrollTop = 0 : hk.scrollIntoView({
            block: "start"
          })), nk.current = Qk.scrollTop)
        },
        qk = () => {
          null !== Mk.current && pk(Mk.current)
        },
        Ck = () => {
          const kk = Gk.current,
            Qk = kk.getBoundingClientRect().top,
            hk = mk.map((kk => {
              var mk, Gk;
              return (null !== (mk = null === (Gk = dk.current.get(kk)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().top) && void 0 !== mk ? mk : 1 / 0) - Qk
            })),
            ck = null === Hk && kk.scrollTop + kk.clientHeight >= kk.scrollHeight - 1;
          Xk(mk[function(kk, mk) {
            if (mk) return kk.length - 1;
            const Gk = kk.findLastIndex((kk => kk <= 1));
            return Math.max(0, Gk)
          }(hk, ck)])
        },
        Rk = () => {
          null !== Mk.current && (lk(null), Ck())
        };
      (0, Qk.useLayoutEffect)((() => {
        null === Mk.current || mk.includes(Mk.current) || Rk()
      })), (0, Qk.useLayoutEffect)((() => {
        const kk = Mk.current;
        null !== kk && (null === Hk || mk.indexOf(Hk) < mk.indexOf(kk)) && pk(kk)
      }), [xk]), (0, Qk.useEffect)((() => {
        const kk = new ResizeObserver(qk);
        return kk.observe(Gk.current), kk.observe(hk.current), () => {
          kk.disconnect()
        }
      }), []);
      const Pk = (0, Qk.useRef)(new Map);
      return {
        lit: Uk,
        held: Zk,
        jumpTo: kk => {
          lk(kk), pk(kk)
        },
        placeHeld: qk,
        sectionRef: kk => {
          let mk = Pk.current.get(kk);
          return void 0 === mk && (mk = mk => {
            mk ? dk.current.set(kk, mk) : dk.current.delete(kk)
          }, Pk.current.set(kk, mk)), mk
        },
        scrollerProps: {
          onScroll: () => {
            null === Mk.current ? Ck() : Math.abs(Gk.current.scrollTop - nk.current) > 1 && Rk()
          },
          onClick: kk => {
            var mk;
            null !== (mk = ck.current) && void 0 !== mk && mk.contains(kk.target) || Rk()
          },
          onFocus: kk => {
            var mk;
            const Gk = null === Mk.current ? null : dk.current.get(Mk.current);
            !Gk || Gk.contains(kk.target) || null !== (mk = ck.current) && void 0 !== mk && mk.contains(kk.target) || Rk()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);