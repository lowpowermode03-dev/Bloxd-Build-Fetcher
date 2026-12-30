export const id = 352;
export const ids = [352];
export const modules = {
  45061: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Qd
    });
    var sw = xw(66),
      Kw = xw(77),
      ow = xw(1412),
      vw = xw.n(ow),
      Ow = xw(5185),
      Ww = xw(42630),
      Sw = xw(1567),
      Cw = xw(39674),
      Hw = xw(2470),
      bw = xw(45065),
      mw = xw(45e3),
      Dw = xw(2053),
      Yw = xw(1912),
      tw = xw(1943),
      Mw = xw(45069),
      nw = xw(44988),
      Vw = xw(448),
      Iw = xw(149);
    const Nw = 5;

    function Pw(ww, dw) {
      return null !== dw && ww.achName.toLowerCase() === dw.toLowerCase()
    }
    var yw = xw(3957),
      Ew = xw(3783),
      fw = xw(1473),
      Jw = xw(2337),
      pw = xw(45076),
      Tw = xw(1446);

    function Uw(ww) {
      let {
        friends: dw,
        achievementKey: xw,
        companion: Kw
      } = ww;
      const {
        t: ow,
        selectedLanguage: Ow
      } = (0, Sw.I)(), {
        userContext: Ww
      } = (0, fw.b)(), [Cw, Hw] = (0, sw.useState)(null), [bw, mw] = (0, sw.useState)(null), Dw = (0, sw.useRef)(!0);
      (0, sw.useEffect)((() => (Dw.current = !0, () => {
        Dw.current = !1
      })), []);
      const Yw = function(ww, dw, xw) {
        const sw = (0, Iw.e)(ww.achHeld, dw);
        if (!sw) return null;
        const Kw = sw.achNamed.map((dw => ww.achFriends[dw]));
        null !== sw.achWith && (Kw.push(ww.achFriends[sw.achWith]), Kw.sort(((ww, dw) => ww.achName.localeCompare(dw.achName))));
        const ow = ww => Pw(ww, xw),
          vw = Kw.some(ow),
          Ow = vw ? sw.achCount - 1 : sw.achCount;
        return 0 === Ow ? null : {
          count: Ow,
          named: Kw.filter((ww => !ow(ww))).slice(0, Nw),
          others: vw
        }
      }(dw, xw, Kw);
      if (!Yw) return null;
      const Mw = (null === Cw || void 0 === Cw ? void 0 : Cw.key) === xw ? function(ww, dw) {
          return ww.filter((ww => !Pw(ww, dw)))
        }(Cw.friends, Kw) : null,
        nw = Mw && Mw.length > 0 ? Mw : null,
        Vw = null !== nw && void 0 !== nw ? nw : Yw.named,
        yw = nw ? 0 : Yw.count - Yw.named.length,
        Ew = nw ? nw.length : Yw.count;
      return (0, Tw.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Tw.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Tw.jsx)(tw.b, {
            name: "user-group"
          }), iw(ow, Ew.toLocaleString(Ow.code), 1 === Ew, Yw.others)]
        }), Vw.length > 0 && (0, Tw.jsxs)("span", {
          className: vw()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== nw
          }),
          children: [Vw.map((ww => (0, Tw.jsx)(aw, {
            friend: ww
          }, ww.achName))), yw > 0 && (0, Tw.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: bw === xw,
            onClick: () => {
              if (bw === xw) return;
              const ww = xw;
              mw(ww), (0, pw.d)(Ww, ww).then((dw => {
                Dw.current && dw && dw.length > 0 && Hw({
                  key: ww,
                  friends: dw
                })
              })).catch((ww => {
                console.error("Failed to load an achievement's friends", ww), Dw.current && Jw.f.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Dw.current && mw((dw => dw === ww ? null : dw))
              }))
            },
            children: ow("achievements:friendsMore", {
              count: yw.toLocaleString(Ow.code)
            })
          })]
        })]
      })
    }

    function iw(ww, dw, xw, sw) {
      return sw ? xw ? ww("achievements:otherFriendsHaveOne") : ww("achievements:otherFriendsHaveMany", {
        count: dw
      }) : xw ? ww("achievements:friendsHaveOne") : ww("achievements:friendsHaveMany", {
        count: dw
      })
    }

    function aw(ww) {
      let {
        friend: dw
      } = ww;
      const xw = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => () => {
        Ew.e.release(xw)
      }), []), (0, Tw.jsx)("button", {
        ref: xw,
        type: "button",
        className: "AchievementFriendName",
        [Ew.f]: !0,
        onClick: () => {
          const ww = (0, yw.d)(dw.achName);
          Ew.e.toggle(xw, {
            playerSocialPreview: null !== ww && void 0 !== ww ? ww : Aw(dw),
            isFriend: !0,
            showLocation: void 0 !== ww,
            anchor: xw.current
          })
        },
        children: dw.achName
      })
    }

    function Aw(ww) {
      return {
        isError: !1,
        name: ww.achName,
        urlId: ww.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Vw.b,
        location: {
          status: "offline"
        }
      }
    }
    var jw = xw(42597),
      hw = xw(44994),
      qw = xw(45055),
      uw = xw(44979),
      rw = xw(45014),
      lw = xw(42626),
      kw = xw(1649);

    function Qw(ww) {
      let {
        badge: dw,
        snapshot: xw,
        context: Kw,
        shownKey: ow,
        onShowTier: Ow,
        onClose: Ww,
        nowMs: Cw
      } = ww;
      const {
        t: bw,
        selectedLanguage: Yw
      } = (0, Sw.I)(), Vw = (0, mw.B)(dw, ow), Iw = (0, mw.v)(dw, Vw), Nw = null === Vw.unlockedAt, Pw = (0, lw.k)(bw, Vw), yw = Nw ? Vw : dw.next, Ew = null === yw || null === yw.countsIn || yw.hidden ? null : (0, lw.i)(bw, yw.countsIn, yw.scope, yw.countsInMaxPerMinute), fw = Kw.rarities.get(Vw.key), Jw = Nw || Vw.toClaim ? (0, lw.M)(bw, Yw.code, Vw.xp) : null, pw = (0, hw.i)(bw, Yw.code, Vw, Cw), iw = (0, sw.useRef)(null), aw = (0, sw.useRef)(null), {
        after: Aw
      } = (0, Hw.e)(iw, "y", Vw.key), qw = (0, sw.useRef)(!0);
      return (0, sw.useEffect)((() => {
        var ww;
        null === ow || qw.current || (null === (ww = aw.current) || void 0 === ww || ww.focus());
        qw.current = !1
      }), [ow]), (0, Tw.jsxs)(kw.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: iw,
        className: vw()("AchievementCabinetDetail", (0, nw.f)(Vw.difficulty), {
          MoreBelow: Aw
        }),
        children: [(0, Tw.jsx)(Dw.P, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: bw("notifications:close"),
          onClick: Ww,
          children: (0, Tw.jsx)(tw.b, {
            name: "xmark"
          })
        }), (0, Tw.jsxs)("div", {
          ref: aw,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Tw.jsx)(jw.c, {
            className: "AchievementCabinetDetailIcon",
            scope: Vw.scope,
            id: Vw.id,
            locked: Nw,
            hidden: Vw.hidden
          }), (0, Tw.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Tw.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, lw.E)(bw, Vw)
            }), (0, Tw.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Tw.jsx)("span", {
                children: (0, lw.z)(bw, Vw.scope)
              }), Vw.tier && (0, Tw.jsx)("span", {
                children: (0, lw.A)(bw, Vw.tier)
              }), (0, Tw.jsx)(nw.c, {
                difficulty: Vw.difficulty
              }), null !== Jw && (0, Tw.jsx)("span", {
                children: Jw
              }), Vw.toClaim && (0, Tw.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: bw("achievements:toClaimTag")
              }), null !== pw && (0, Tw.jsx)("span", {
                children: pw
              })]
            })]
          })]
        }), (Pw || null !== Ew) && (0, Tw.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Pw, null !== Ew && (0, Tw.jsx)(ew, {
            text: Ew
          })]
        }), (0, Tw.jsx)(Rw, {
          view: Vw
        }), fw && (0, Tw.jsx)(rw.b, {
          rarity: fw
        }), null !== Vw.companion && (0, Tw.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Tw.jsx)(tw.b, {
            name: "user-group"
          }), bw("achievements:earnedWith", {
            name: Vw.companion
          })]
        }), Kw.friends && (0, Tw.jsx)(Uw, {
          friends: Kw.friends,
          achievementKey: Vw.key,
          companion: Vw.companion
        }), (Kw.claims || Kw.saveShowcase) && (0, Tw.jsxs)("div", {
          className: vw()("AchievementCabinetDetailActions", {
            Hidden: Nw
          }),
          children: [Kw.claims && (0, Tw.jsx)(Mw.c, {
            badge: dw,
            claims: Kw.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== dw.face.unlockedAt && Kw.saveShowcase && (0, Tw.jsx)(Gw, {
            badge: dw,
            snapshot: xw,
            save: Kw.saveShowcase
          })]
        }), Iw.length > 0 && (0, Tw.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Iw.map((ww => (0, Tw.jsx)("li", {
            children: (0, Tw.jsx)(zw, {
              view: ww,
              next: ww === dw.next,
              onPick: () => {
                Ow(ww.key)
              }
            })
          }, ww.key)))
        })]
      })
    }

    function Rw(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, Sw.I)();
      return null !== dw.unlockedAt ? (0, Tw.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: dw.undated ? xw("achievements:earned") : xw("achievements:unlockedOn", {
          date: (0, lw.c)(sw.code, dw.unlockedAt)
        })
      }) : dw.hidden ? (0, Tw.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: xw("achievements:secretProgress")
      }) : dw.progress && (0, Tw.jsx)(uw.e, {
        value: dw.progress.value,
        target: dw.progress.target
      })
    }

    function zw(ww) {
      let {
        view: dw,
        next: xw,
        onPick: sw
      } = ww;
      const {
        t: Kw,
        selectedLanguage: ow
      } = (0, Sw.I)(), Ow = null === dw.unlockedAt, Ww = Ow ? (0, lw.M)(Kw, ow.code, dw.xp) : dw.undated ? Kw("achievements:earned") : (0, lw.c)(ow.code, dw.unlockedAt);
      return (0, Tw.jsxs)("button", {
        type: "button",
        className: vw()("AchievementCabinetTier", (0, nw.f)(dw.difficulty), {
          Locked: Ow,
          Next: xw
        }),
        onClick: sw,
        children: [(0, Tw.jsx)(jw.c, {
          scope: dw.scope,
          id: dw.id,
          locked: Ow,
          hidden: dw.hidden,
          lockBadge: !1
        }), (0, Tw.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Tw.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Tw.jsx)("span", {
              children: (0, lw.E)(Kw, dw)
            }), (0, Tw.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Tw.jsx)(nw.c, {
                difficulty: dw.difficulty
              }), null !== Ww && (0, Tw.jsxs)("span", {
                children: [Ww, dw.toClaim && (0, Tw.jsxs)(Tw.Fragment, {
                  children: [" \xb7 ", (0, Tw.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Kw("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Tw.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, lw.k)(Kw, dw)
          }), xw && (0, Tw.jsx)(Rw, {
            view: dw
          })]
        })]
      })
    }

    function ew(ww) {
      let {
        text: dw
      } = ww;
      return (0, Tw.jsx)(Yw.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Tw.jsx)("div", {
          className: "CircleInfoTooltip",
          children: dw
        }),
        children: (0, Tw.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": dw,
          children: (0, Tw.jsx)(tw.b, {
            name: "circle-question"
          })
        })
      })
    }

    function Gw(ww) {
      let {
        badge: dw,
        snapshot: xw,
        save: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), [vw, Ow] = (0, sw.useState)(!1), Cw = (0, qw.i)(), [Hw, bw] = (0, sw.useState)(null), Mw = ww => (0, mw.b)(dw, ww), nw = xw.showcase.some(Mw), Vw = !nw && xw.showcase.length >= Ww.e;
      return (0, Tw.jsxs)(Tw.Fragment, {
        children: [(0, Tw.jsx)(Yw.g, {
          tooltipInner: ow("achievements:showcaseFull"),
          hideTooltip: !Vw,
          children: (0, Tw.jsxs)(Dw.Y, {
            className: "AchievementCabinetDetailAction",
            active: nw,
            disabled: Vw || vw || Cw,
            onClick: () => {
              const ww = dw.face.key;
              Ow(!0), bw(null), Kw(nw ? xw.showcase.filter((ww => !Mw(ww))) : [...xw.showcase, ww]).catch((dw => {
                console.warn("Couldn't save the achievement showcase", dw), bw(ww)
              })).finally((() => {
                Ow(!1)
              }))
            },
            children: [(0, Tw.jsx)(tw.b, {
              name: "star"
            }), ow(nw ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Hw === dw.face.key && (0, Tw.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: ow("achievements:showcaseFailed")
        })]
      })
    }
    var Fw = xw(161);
    const Zw = (0, sw.memo)((function(ww) {
      let {
        badge: dw,
        rarities: xw,
        picked: sw,
        onPick: Kw,
        dragProps: ow,
        endsIn: Ow = null,
        caption: Ww = null
      } = ww;
      const {
        t: Cw,
        selectedLanguage: Hw
      } = (0, Sw.I)(), {
        face: bw
      } = dw, Dw = dw.tiers.length > 1, Yw = xw.get(bw.key), tw = (0, mw.h)(dw), Mw = null !== tw, nw = [(0, lw.E)(Cw, bw), ...Yw ? [(0, lw.w)(Cw, Hw.code, Yw)] : [], ...Mw ? [Cw("achievements:toClaimTag")] : [], ...Ow ? [(0, lw.p)(Cw, Hw.code, Ow)] : [], ...null !== Ww ? [Ww] : []].join(" \xb7 ");
      return (0, Tw.jsxs)("button", {
        ...ow,
        type: "button",
        className: vw()("AchievementCabinetBadge", {
          Picked: sw,
          ToClaim: Mw
        }),
        "aria-pressed": sw,
        title: nw,
        onClick: ww => {
          Kw(dw.key, ww.currentTarget)
        },
        children: [(0, Tw.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Tw.jsx)(jw.c, {
            scope: bw.scope,
            id: bw.id,
            locked: null === bw.unlockedAt,
            hidden: bw.hidden,
            lockBadge: !1
          }), tw && (0, Tw.jsx)("span", {
            className: vw()("AchievementCabinetBadgeClaim", {
              Here: tw.here
            })
          }), Ow && (0, Tw.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, lw.C)(Cw, Hw.code, Ow)
          }), Dw && (0, Tw.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: dw.tiers.map((ww => (0, Tw.jsx)("span", {
              className: vw()("AchievementCabinetBadgeTier", {
                Earned: null !== ww.unlockedAt,
                ToClaim: ww.toClaim
              })
            }, ww.key)))
          })]
        }), null !== Ww && (0, Tw.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Ww
        })]
      })
    }), Xw);

    function Xw(ww, dw) {
      let {
        endsIn: xw = null,
        ...sw
      } = ww, {
        endsIn: Kw = null,
        ...ow
      } = dw;
      return (0, Fw.Zc)(sw, ow) && (0, Fw.Zc)(xw, Kw)
    }
    var Bw = xw(45006);

    function Lw(ww) {
      let {
        snapshot: dw,
        set: xw,
        badges: sw,
        summary: Kw,
        retiresAtMs: ow,
        nowMs: Ow,
        rarities: Ww,
        picked: Cw,
        onPick: Hw,
        dragProps: bw,
        sectionRef: mw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: Yw
      } = (0, Sw.I)(), Mw = Yw.code, nw = (0, Bw.p)(dw, xw.scope), Vw = null === ow || Kw.mastered ? null : (0, hw.b)(ow, Ow), Iw = Dw("achievements:toClaim", {
        count: Kw.toClaim.toLocaleString(Mw)
      });
      return (0, Tw.jsxs)("section", {
        ref: mw,
        className: "AchievementCabinetShelf",
        children: [(0, Tw.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Kw.mastered && (0, Tw.jsx)(tw.b, {
            name: "crown"
          }), (0, Tw.jsx)("span", {
            children: (0, lw.z)(Dw, xw.scope)
          }), nw > 0 && (0, Tw.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === nw ? Dw("achievements:secretsEarnedOne") : Dw("achievements:secretsEarnedMany", {
              count: nw.toLocaleString(Mw)
            })
          }), Vw && (0, Tw.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, lw.p)(Dw, Mw, Vw)
          }), (0, Tw.jsx)("span", {
            className: vw()("AchievementCabinetShelfCount", {
              Mastered: Kw.mastered
            }),
            children: Dw("achievements:unlockedCount", {
              unlocked: Kw.unlocked,
              total: Kw.total
            })
          }), Kw.toClaim > 0 && (0, Tw.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: Iw,
            "aria-label": Iw,
            children: Kw.toClaim.toLocaleString(Mw)
          })]
        }), (0, Tw.jsx)(kw.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: sw.map((ww => {
            const dw = (0, hw.d)(ww, Ow);
            return (0, Tw.jsx)(Zw, {
              badge: ww,
              rarities: Ww,
              picked: ww === Cw,
              onPick: Hw,
              dragProps: bw(ww),
              endsIn: null === dw || dw === ow ? null : (0, hw.b)(dw, Ow)
            }, ww.key)
          }))
        })]
      })
    }

    function gw(ww) {
      let {
        groups: dw,
        rarities: xw,
        picked: sw,
        onPick: Kw,
        dragProps: ow
      } = ww;
      const {
        t: vw,
        selectedLanguage: Ow
      } = (0, Sw.I)();
      return (0, Tw.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Tw.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Tw.jsx)("span", {
            children: vw("achievements:limitedTime")
          })
        }), dw.map((ww => {
          var dw;
          let {
            set: Ww,
            badges: Sw
          } = ww;
          return (0, Tw.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Ww && (0, Tw.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, lw.z)(vw, Ww.scope)
            }), (0, Tw.jsx)(kw.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Sw.map((ww => {
                const dw = (0, hw.m)(ww.face.definition);
                return (0, Tw.jsx)(Zw, {
                  badge: ww,
                  rarities: xw,
                  picked: ww === sw,
                  onPick: Kw,
                  dragProps: ow(ww),
                  caption: null === dw ? null : (0, lw.f)(Ow.code, dw)
                }, ww.key)
              }))
            })]
          }, null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.scope) && void 0 !== dw ? dw : "")
        }))]
      })
    }
    var wd = xw(45078),
      dd = xw(39680);

    function xd(ww) {
      let {
        tabs: dw,
        onPick: xw
      } = ww;
      const Kw = (0, sw.useRef)(null),
        ow = dw.map((ww => ww.value)).join(),
        {
          before: Ow,
          after: Ww
        } = (0, Hw.e)(Kw, "x", ow),
        Sw = (ww, dw) => {
          const xw = Kw.current,
            sw = ww * xw.clientWidth * .75,
            ow = (0, Hw.d)(xw, "x", xw.scrollLeft + sw),
            vw = ww < 0 ? xw.firstElementChild : xw.lastElementChild;
          (ww < 0 ? !ow.before : !ow.after) && vw instanceof HTMLElement && document.activeElement === dw && CSS.supports("selector(:focus-visible)") && dw.matches(":focus-visible") && vw.focus({
            preventScroll: !0
          }), xw.scrollBy({
            left: sw,
            behavior: "smooth"
          })
        };
      return (0, Tw.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Ow && (0, Tw.jsx)(sd, {
          direction: -1,
          onClick: Sw
        }), (0, Tw.jsx)("div", {
          ref: Kw,
          className: vw()("AchievementSetPicker", {
            FadeBefore: Ow,
            FadeAfter: Ww
          }),
          children: dw.map((ww => (0, Tw.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Dw.eb,
            onClick: () => {
              xw(ww.value)
            },
            children: [(0, Tw.jsx)(dd.d, {
              icon: ww.icon
            }), ww.label]
          }, ww.value)))
        }), Ww && (0, Tw.jsx)(sd, {
          direction: 1,
          onClick: Sw
        })]
      })
    }

    function sd(ww) {
      let {
        direction: dw,
        onClick: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, Tw.jsx)("button", {
        type: "button",
        className: vw()("AchievementSetPickerArrow", dw < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": sw(dw < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ww => {
          xw(dw, ww.currentTarget)
        },
        children: (0, Tw.jsx)(tw.b, {
          name: dw < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Kd = xw(45087);
    const od = "Held";

    function vd(ww) {
      return ww.classList.contains(od)
    }

    function Od(ww) {
      ww.classList.remove(od), ww.style.flexBasis = ""
    }

    function Wd(ww, dw, xw) {
      const sw = function(ww, dw, xw) {
        const sw = ww.scrollHeight - dw.offsetHeight - xw;
        return ww.scrollTop + ww.clientHeight - sw
      }(ww, dw, xw);
      return sw <= 0 ? null : Math.max(0, Math.ceil(sw - xw))
    }

    function Sd(ww, dw) {
      null !== dw ? (ww.classList.add(od), ww.style.flexBasis = `${dw}px`) : Od(ww)
    }

    function Cd(ww, dw, xw) {
      if (!vd(dw)) return;
      const sw = Wd(ww, dw, xw);
      (null === sw || sw < dw.offsetHeight) && Sd(dw, sw)
    }

    function Hd(ww, dw, xw) {
      const Kw = (0, sw.useRef)(null),
        ow = (0, sw.useCallback)((() => parseFloat(getComputedStyle(dw.current).rowGap) || 0), [dw]),
        vw = (0, sw.useCallback)((() => {
          var dw, xw, sw;
          dw = ww.current, xw = Kw.current, sw = ow(), xw.offsetHeight > 0 && Sd(xw, Wd(dw, xw, sw))
        }), [ww, ow]),
        Ow = (0, sw.useCallback)((() => {
          Od(Kw.current)
        }), []),
        Ww = (0, sw.useCallback)((() => {
          vd(Kw.current) && Cd(ww.current, Kw.current, ow())
        }), [ww, ow]);
      return (0, sw.useEffect)((() => {
        const sw = ww.current,
          vw = dw.current;
        if (null === sw || null === vw) return;
        let Ow = 0;
        const Ww = new ResizeObserver((() => {
          cancelAnimationFrame(Ow), Ow = requestAnimationFrame((() => {
            const ww = Kw.current;
            null !== ww && vd(ww) && (window.matchMedia(xw).matches ? Cd(sw, ww, ow()) : Od(ww))
          }))
        }));
        return Ww.observe(sw), Ww.observe(vw), () => {
          Ww.disconnect(), cancelAnimationFrame(Ow)
        }
      }), [ww, dw, xw, ow]), {
        spaceRef: Kw,
        closing: vw,
        release: Ow,
        onShelvesScroll: Ww
      }
    }

    function bd(ww, dw, xw) {
      const sw = [...ww];
      return xw < sw.length ? [sw[dw], sw[xw]] = [sw[xw], sw[dw]] : sw.push(...sw.splice(dw, 1)), sw
    }

    function md(ww, dw, xw) {
      let sw;
      if ("shelf" === dw.from) {
        if (null === dw.badge.face.unlockedAt || "off" === xw) return null;
        sw = function(ww, dw, xw) {
          const sw = ww.findIndex((ww => (0, mw.b)(dw, ww))),
            Kw = [...ww];
          return -1 !== sw ? (Kw[sw] = dw.face.key, bd(Kw, sw, xw)) : (xw < Kw.length ? Kw[xw] = dw.face.key : Kw.push(dw.face.key), Kw)
        }(ww, dw.badge, xw)
      } else {
        if (dw.index < 0 || dw.index >= ww.length) return null;
        const {
          index: Kw
        } = dw;
        sw = "off" === xw ? ww.filter(((ww, dw) => dw !== Kw)) : bd(ww, Kw, xw)
      }
      return sw.length === ww.length && sw.every(((dw, xw) => dw === ww[xw])) || sw.length > Ww.e ? null : sw
    }
    const Dd = 400,
      Yd = 8,
      td = 24,
      cd = 48,
      Md = .84,
      nd = 50,
      Vd = "data-achievement-drop",
      Id = {
        phase: "idle"
      },
      Nd = {
        type: "none"
      };

    function Pd(ww, dw) {
      return {
        state: ww,
        effect: dw
      }
    }

    function yd(ww) {
      return Pd(Id, "dragging" === ww.phase ? {
        type: "cancel"
      } : "pending" === ww.phase ? {
        type: "release"
      } : Nd)
    }

    function Ed(ww, dw, xw) {
      return Math.hypot(dw - ww.startX, xw - ww.startY) > Yd
    }

    function fd(ww) {
      return String(ww)
    }
    var Jd = xw(13685);
    const pd = 600,
      Td = 150;

    function Ud(ww, dw) {
      var xw, sw, Kw;
      return "off" === (Kw = null === (xw = document.elementFromPoint(ww, dw)) || void 0 === xw || null === (sw = xw.closest(`[${Vd}]`)) || void 0 === sw ? void 0 : sw.getAttribute(Vd)) || "row" === Kw ? Kw : null !== Kw && void 0 !== Kw && /^\d+$/.test(Kw) ? Number(Kw) : null
    }

    function Ad(ww) {
      const dw = new AbortController;
      window.addEventListener("click", (xw => {
        xw.target instanceof Node && ww.contains(xw.target) && (xw.preventDefault(), xw.stopPropagation()), dw.abort()
      }), {
        capture: !0,
        signal: dw.signal
      }), setTimeout((() => {
        dw.abort()
      }), pd)
    }

    function jd(ww, dw, xw, sw, Kw, ow, vw) {
      let Ow, Ww = Id,
        Sw = 0,
        Cw = 0,
        Hw = null,
        bw = {
          x: ww.clientX,
          y: ww.clientY
        },
        mw = !1,
        Dw = !1;
      const Yw = new AbortController,
        tw = ww.target instanceof Node && ww.target !== dw ? ww.target : null;
      null === tw || void 0 === tw || tw.addEventListener("touchmove", Kw, {
        passive: !1,
        signal: Yw.signal
      });
      const Mw = () => {
          if (null === Hw) return null;
          const ww = (dw = bw.x, xw = bw.y, sw = Hw.height, {
            x: dw,
            y: xw - td - sw / 2
          });
          var dw, xw, sw;
          Hw.moveTo(ww.x, ww.y);
          const Kw = Ud(ww.x, ww.y);
          return Dw = "number" === typeof Kw || "row" === Kw, "row" === Kw ? null : Kw
        },
        nw = (ww, dw) => {
          bw = {
            x: ww,
            y: dw
          }, ow().over(xw, Mw())
        },
        Vw = ww => {
          const dw = ww - Cw;
          if (Cw = ww, Sw = requestAnimationFrame(Vw), null === sw || !mw || Dw) return;
          const xw = sw.getBoundingClientRect(),
            Kw = sw.scrollTop;
          sw.scrollTop += function(ww, dw, xw, sw) {
            const Kw = Math.min(cd, (xw - dw) / 3);
            if (Kw <= 0) return 0;
            const ow = ww < dw + Kw ? -(dw + Kw - ww) : ww > xw - Kw ? ww - (xw - Kw) : 0;
            if (0 === ow) return 0;
            const vw = Math.ceil(Md * Math.min(sw, nd) * Math.min(1, Math.abs(ow) / Kw));
            return Math.sign(ow) * vw
          }(bw.y, xw.top, xw.bottom, dw), sw.scrollTop !== Kw && nw(bw.x, bw.y)
        },
        Iw = ww => {
          var xw;
          clearTimeout(Ow), cancelAnimationFrame(Sw), Yw.abort(), null === (xw = Hw) || void 0 === xw || xw.remove(), Hw = null, ww && Ad(dw), vw()
        },
        Nw = ww => {
          switch (ww.type) {
            case "none":
              return;
            case "wait":
              return void(Ow = setTimeout((() => {
                Pw({
                  type: "hold"
                })
              }), Dd));
            case "release":
              return void Iw(!1);
            case "pickUp":
              return Jd.h.play("badgePickedUp"), Hw = function(ww) {
                var dw, xw;
                const sw = null !== (dw = ww.querySelector(".AchievementIcon")) && void 0 !== dw ? dw : ww,
                  Kw = document.createElement("div");
                Kw.className = "AchievementShowcaseTouchDragBadge", Kw.style.fontSize = getComputedStyle(ww).fontSize, Kw.append(sw.cloneNode(!0)), (null !== (xw = ww.closest(".AchievementCabinetView")) && void 0 !== xw ? xw : document.body).append(Kw);
                const ow = Kw.getBoundingClientRect();
                return {
                  height: ow.height,
                  moveTo: (ww, dw) => {
                    Kw.style.transform = `translate(${ww-ow.left-ow.width/2}px, ${dw-ow.top-ow.height/2}px)`
                  },
                  remove: () => {
                    Kw.remove()
                  }
                }
              }(dw), ow().pickUp(xw), nw(ww.x, ww.y), void(Sw = requestAnimationFrame((ww => {
                Cw = ww, Vw(ww)
              })));
            case "drag":
              return mw = ww.moved, void nw(ww.x, ww.y);
            case "drop": {
              bw = {
                x: ww.x,
                y: ww.y
              };
              const dw = Mw();
              return Iw(!0), void ow().drop(xw, dw)
            }
            case "cancel":
              return Iw(!0), void ow().cancel();
            case "tap":
              return Iw(!1), ow().cancel(), dw.click(), void Ad(dw)
          }
        },
        Pw = ww => {
          const dw = function(ww, dw) {
            switch (dw.type) {
              case "press": {
                if ("idle" !== ww.phase) return Pd(ww, Nd);
                const {
                  pointerId: xw,
                  x: sw,
                  y: Kw
                } = dw;
                return Pd({
                  phase: "pending",
                  pointerId: xw,
                  startX: sw,
                  startY: Kw,
                  x: sw,
                  y: Kw
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ww.phase || dw.pointerId === ww.pointerId ? Pd(ww, Nd) : yd(ww);
              case "move": {
                if ("idle" === ww.phase || dw.pointerId !== ww.pointerId) return Pd(ww, Nd);
                const {
                  x: xw,
                  y: sw
                } = dw;
                if ("pending" === ww.phase) return Ed(ww, xw, sw) ? yd(ww) : Pd({
                  ...ww,
                  x: xw,
                  y: sw
                }, Nd);
                const Kw = ww.moved || Ed(ww, xw, sw);
                return Pd({
                  ...ww,
                  moved: Kw
                }, {
                  type: "drag",
                  x: xw,
                  y: sw,
                  moved: Kw
                })
              }
              case "hold":
                return "pending" !== ww.phase ? Pd(ww, Nd) : Pd({
                  phase: "dragging",
                  pointerId: ww.pointerId,
                  startX: ww.startX,
                  startY: ww.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ww.x,
                  y: ww.y
                });
              case "up":
                return "idle" === ww.phase || dw.pointerId !== ww.pointerId ? Pd(ww, Nd) : "pending" === ww.phase ? Pd(Id, {
                  type: "release"
                }) : Pd(Id, ww.moved || Ed(ww, dw.x, dw.y) ? {
                  type: "drop",
                  x: dw.x,
                  y: dw.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ww.phase || void 0 !== dw.pointerId && dw.pointerId !== ww.pointerId ? Pd(ww, Nd) : yd(ww)
            }
          }(Ww, ww);
          Ww = dw.state, Nw(dw.effect)
        },
        {
          signal: yw
        } = Yw;
      return window.addEventListener("pointerdown", (ww => {
        Pw({
          type: "pointerDown",
          pointerId: ww.pointerId
        })
      }), {
        capture: !0,
        signal: yw
      }), window.addEventListener("pointermove", (ww => {
        Pw({
          type: "move",
          pointerId: ww.pointerId,
          x: ww.clientX,
          y: ww.clientY
        })
      }), {
        signal: yw
      }), window.addEventListener("pointerup", (ww => {
        Pw({
          type: "up",
          pointerId: ww.pointerId,
          x: ww.clientX,
          y: ww.clientY
        })
      }), {
        signal: yw
      }), window.addEventListener("pointercancel", (ww => {
        Pw({
          type: "cancel",
          pointerId: ww.pointerId
        })
      }), {
        signal: yw
      }), window.addEventListener("contextmenu", (ww => {
        ww.preventDefault()
      }), {
        capture: !0,
        signal: yw
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Pw({
          type: "cancel"
        })
      }), {
        signal: yw
      }), window.addEventListener("blur", (() => {
        Pw({
          type: "cancel"
        })
      }), {
        signal: yw
      }), Pw({
        type: "press",
        pointerId: ww.pointerId,
        x: ww.clientX,
        y: ww.clientY
      }), {
        dispatch: Pw,
        dragging: () => "dragging" === Ww.phase
      }
    }

    function hd(ww, dw, xw) {
      const [Kw, ow] = (0, sw.useState)(null), [vw, Ow] = (0, sw.useState)(null), [Ww, Sw] = (0, sw.useState)((() => window.matchMedia("(pointer: fine)").matches)), Cw = (0, sw.useRef)(void 0), Hw = (0, sw.useCallback)((() => {
        clearTimeout(Cw.current), ow(null), Ow(null)
      }), []), bw = function(ww, dw) {
        const xw = (0, sw.useRef)(dw);
        xw.current = dw;
        const Kw = (0, sw.useRef)(null),
          ow = (0, sw.useCallback)((() => {
            var ww;
            null === (ww = Kw.current) || void 0 === ww || ww.dispatch({
              type: "cancel"
            })
          }), []);
        (0, sw.useEffect)((() => ow), [ow]);
        const vw = (0, sw.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, sw.useEffect)((() => {
          const dw = ww.current;
          if (null === dw) return;
          const xw = new AbortController,
            {
              signal: sw
            } = xw;
          return dw.addEventListener("scroll", (() => {
            vw.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: sw
          }), dw.addEventListener("pointercancel", (() => {
            vw.current.swiped = !0
          }), {
            signal: sw
          }), window.addEventListener("pointerup", (() => {
            vw.current.swiped = !1
          }), {
            signal: sw
          }), () => {
            xw.abort()
          }
        }), [ww]);
        const Ow = (0, sw.useCallback)((ww => {
            var dw;
            null !== (dw = Kw.current) && void 0 !== dw && dw.dragging() && ww.cancelable && ww.preventDefault()
          }), []),
          Ww = (0, sw.useCallback)((ww => {
            null === ww || void 0 === ww || ww.addEventListener("touchmove", Ow, {
              passive: !1
            })
          }), [Ow]);
        return {
          press: (0, sw.useCallback)(((dw, sw, ow) => {
            if (!dw.isPrimary || null !== Kw.current) return;
            if (vw.current.swiped && performance.now() - vw.current.lastScrollAt < Td) return;
            const Ww = jd(dw, sw, ow, ww.current, Ow, (() => xw.current), (() => {
              Kw.current === Ww && (Kw.current = null)
            }));
            Kw.current = Ww
          }), [ww, Ow]),
          cancel: ow,
          scrollBlocker: Ww
        }
      }(xw, {
        pickUp: ow,
        over: (dw, xw) => {
          Ow(null !== xw && null !== md(ww, dw, xw) ? xw : null)
        },
        drop: (xw, sw) => {
          const Kw = null === sw ? null : md(ww, xw, sw);
          Hw(), null !== Kw && (null === dw || void 0 === dw || dw(Kw))
        },
        cancel: Hw
      }), mw = ww.join("\n"), {
        cancel: Dw
      } = bw;
      (0, sw.useEffect)((() => {
        Dw(), clearTimeout(Cw.current), ow(null), Ow(null)
      }), [mw, Dw]);
      const Yw = dw => null === Kw ? null : md(ww, Kw, dw),
        tw = ww => ({
          [Vd]: fd(ww),
          onDragOver: dw => {
            dw.currentTarget.contains(dw.target) && (dw.stopPropagation(), null !== Yw(ww) ? (dw.preventDefault(), dw.dataTransfer.dropEffect = "move", Ow(ww)) : Ow(null))
          },
          onDragLeave: dw => {
            (function(ww) {
              const {
                relatedTarget: dw,
                currentTarget: xw,
                clientX: sw,
                clientY: Kw
              } = ww;
              if (dw instanceof Node) return !xw.contains(dw);
              const ow = xw.getBoundingClientRect();
              return sw < ow.left || sw >= ow.right || Kw < ow.top || Kw >= ow.bottom
            })(dw) && Ow((dw => dw === ww ? null : dw))
          },
          onDrop: xw => {
            xw.preventDefault(), xw.stopPropagation();
            const sw = Yw(ww);
            Hw(), null !== sw && (null === dw || void 0 === dw || dw(sw))
          }
        }),
        {
          press: Mw,
          scrollBlocker: nw
        } = bw,
        Vw = (0, sw.useCallback)((ww => ({
          ref: nw,
          draggable: Ww,
          onPointerDown: dw => {
            Sw("mouse" === dw.pointerType), "mouse" !== dw.pointerType && Mw(dw.nativeEvent, dw.currentTarget, ww)
          },
          onDragStart: dw => {
            ! function(ww) {
              ww.dataTransfer.effectAllowed = "move", ww.dataTransfer.setData("text/plain", "")
            }(dw), clearTimeout(Cw.current), Cw.current = setTimeout((() => {
              ow(ww)
            }))
          },
          onDragEnd: Hw
        })), [nw, Ww, Mw, Hw]),
        Iw = (0, sw.useMemo)((() => {
          const ww = new WeakMap;
          return dw => {
            let xw = ww.get(dw);
            return void 0 === xw && (xw = Vw({
              from: "shelf",
              badge: dw
            }), ww.set(dw, xw)), xw
          }
        }), [Vw]);
      return {
        shelfBadge: ww => null !== dw && null !== ww.face.unlockedAt ? Iw(ww) : void 0,
        slot: (ww, xw) => ({
          props: null === dw ? {} : {
            ...xw ? Vw({
              from: "showcase",
              index: ww
            }) : {},
            ...tw(ww)
          },
          dragged: "showcase" === (null === Kw || void 0 === Kw ? void 0 : Kw.from) && Kw.index === ww,
          target: null !== Yw(ww),
          over: vw === ww
        }),
        row: () => null === dw ? {} : {
          [Vd]: fd("row"),
          onDragOver: ww => {
            ww.stopPropagation(), Ow(null)
          },
          onDrop: ww => {
            ww.stopPropagation()
          }
        },
        off: () => null === dw ? {} : tw("off")
      }
    }
    const qd = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      ud = .6,
      rd = 120,
      ld = "creatorGames";

    function kd(ww, dw) {
      return dw.offsetHeight + (parseFloat(getComputedStyle(ww).rowGap) || 0)
    }

    function Qd(ww) {
      let {
        snapshot: dw,
        context: xw,
        openOnKey: ow = null,
        tabsInMenuBar: Dw
      } = ww;
      const {
        t: Yw
      } = (0, Sw.I)(), [tw, Mw] = (0, sw.useState)(null), nw = (0, sw.useRef)(null), Vw = (0, sw.useRef)(null), Iw = (0, sw.useRef)(null), Nw = (0, sw.useRef)(null), Pw = (0, sw.useRef)(null), yw = (0, sw.useRef)(null), Ew = (0, hw.t)(dw.shown.sets), fw = (0, sw.useMemo)((() => (0, mw.l)(dw, Ew)), [dw, Ew]), Jw = fw.map((ww => ww.scope)).join(), pw = void 0 === dw.otherPlayer || null !== xw.saveShowcase, Uw = function(ww, dw) {
        const [xw, Kw] = (0, sw.useState)(null), ow = dw && !1 !== xw, {
          cabinet: vw,
          column: Ow,
          showcase: Ww,
          shelves: Sw
        } = ww;
        (0, sw.useLayoutEffect)((() => {
          const ww = vw.current,
            dw = Ow.current,
            xw = Ww.current;
          if (null === ww || null === dw || null === xw) return;
          const sw = () => {
            const sw = window.matchMedia(qd).matches ? ww.clientHeight * ud : 0;
            Kw(dw.clientHeight - sw - kd(dw, xw) >= rd)
          };
          sw();
          const ow = new ResizeObserver(sw);
          return ow.observe(dw), ow.observe(xw), () => {
            ow.disconnect()
          }
        }), [vw, Ow, Ww, ow]);
        const Cw = (0, sw.useRef)(null);
        return (0, sw.useLayoutEffect)((() => {
          if (null === xw) return;
          const ww = Cw.current;
          if (Cw.current = ow, !1 !== ww || !ow) return;
          const dw = Ow.current,
            sw = Ww.current,
            Kw = Sw.current,
            vw = null === Kw || void 0 === Kw ? void 0 : Kw.querySelector(".AchievementCabinetBadge.Picked");
          if (dw && sw && Kw && vw) {
            const ww = vw.getBoundingClientRect(),
              xw = Kw.getBoundingClientRect().top - ww.top;
            xw > 0 && xw < kd(dw, sw) + ww.height && (Kw.scrollTop -= xw)
          }
        }), [Ow, Ww, Sw, ow, xw]), ow
      }({
        cabinet: Pw,
        column: Iw,
        showcase: Nw,
        shelves: nw
      }, pw && dw.showcase.length > 0), iw = (0, sw.useMemo)((() => (0, hw.g)(dw, Ew)), [dw, Ew]), {
        after: aw
      } = (0, Hw.e)(nw, "y", `${Jw}|${Uw}|${iw.length>0}`), {
        saveShowcase: Aw
      } = xw, uw = (0, qw.i)(), rw = hd(dw.showcase, Aw && !uw ? ww => {
        Aw(ww).catch((ww => {
          console.warn("Couldn't save the achievement showcase", ww)
        }))
      } : null, nw), kw = (0, sw.useMemo)((() => fw.map((ww => ({
        set: ww,
        badges: (0, mw.x)(dw, ww, Ew),
        summary: (0, Bw.w)(dw, ww, Ew),
        retiresAtMs: (0, hw.q)(ww)
      })))), [dw, fw, Ew]), Rw = (0, sw.useMemo)((() => [...kw, ...iw].flatMap((ww => ww.badges))), [kw, iw]), [zw] = (0, sw.useState)((() => null !== ow && (0, mw.f)(Rw, ow) ? ow : null)), [ew, Gw] = (0, sw.useState)((() => {
        const ww = null === zw ? null : (0, mw.f)(Rw, zw);
        return null === zw || null === ww || ww.face.key === zw ? null : {
          badgeKey: ww.key,
          tierKey: zw
        }
      })), [Fw, Zw] = (0, sw.useState)(null !== zw), [Xw, dd] = (0, sw.useState)((() => ({
        withRecord: dw.hasRecord,
        key: null !== zw && void 0 !== zw ? zw : (0, mw.t)(dw, kw[0].badges)
      })));
      !Xw.withRecord && dw.hasRecord && dd({
        withRecord: !0,
        key: null !== zw && void 0 !== zw ? zw : (0, mw.t)(dw, kw[0].badges)
      }), (0, sw.useEffect)((() => {
        if (null === zw) return;
        const ww = requestAnimationFrame((() => {
          var ww;
          const dw = null === (ww = nw.current) || void 0 === ww ? void 0 : ww.querySelector(".AchievementCabinetBadge.Picked");
          null === dw || void 0 === dw || dw.scrollIntoView({
            block: window.matchMedia(qd).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ww)
        }
      }), []);
      const sd = Hd(nw, Vw, qd),
        od = sd.release,
        vd = null !== tw && void 0 !== tw ? tw : Xw.key,
        Od = null === vd ? null : (0, mw.f)(Rw, vd),
        Wd = (0, sw.useCallback)(((ww, dw) => {
          od(), Mw(ww), Gw(null), Zw(!0), null !== dw && window.matchMedia(qd).matches && requestAnimationFrame((() => {
            dw.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [od]),
        Sd = kw.map((ww => {
          let {
            set: dw,
            summary: xw
          } = ww;
          return {
            value: dw.scope,
            icon: xw.mastered ? "crown" : dw.scope === Ow.vb ? "user" : "gamepad",
            label: (0, lw.z)(Yw, dw.scope)
          }
        }));
      (0, Kd.e)(dw).length > 0 && Sd.push({
        value: ld,
        icon: "hammer",
        label: Yw("achievements:creatorGames")
      });
      const Cd = (0, bw.d)({
          pages: Sd.map((ww => ww.value)),
          bodyRef: nw,
          innerRef: Vw,
          tabsRef: yw,
          mountedCount: Sd.length,
          lastMounted: null
        }),
        bd = ww => {
          if (ww !== ld) {
            var dw, xw;
            const sw = kw.find((dw => dw.set.scope === ww)).badges,
              Kw = null !== (dw = (0, mw.p)(sw)) && void 0 !== dw ? dw : null === (xw = sw[0]) || void 0 === xw ? void 0 : xw.key;
            Kw && (Mw(Kw), Gw(null))
          }
          od(), (0, Kw.flushSync)((() => {
            Zw(!1)
          })), Cd.jumpTo(ww)
        },
        md = pw && (0, Tw.jsxs)("div", {
          ...rw.row(),
          ref: Nw,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Ww.e
          }, ((ww, xw) => {
            const sw = xw < dw.showcase.length ? (0, Bw.g)(dw, dw.showcase[xw]) : null,
              Kw = rw.slot(xw, null !== sw),
              ow = {
                ...Kw.props,
                className: vw()("AchievementCabinetShowcaseSlot", {
                  Dragged: Kw.dragged,
                  DropTarget: Kw.target,
                  DropOver: Kw.over
                })
              };
            return sw ? (0, Tw.jsx)("button", {
              ...ow,
              type: "button",
              onClick: ww => {
                Wd(sw.key, Uw ? null : ww.currentTarget)
              },
              children: (0, Tw.jsx)(jw.c, {
                scope: sw.scope,
                id: sw.id,
                locked: !1
              })
            }, xw) : (0, Tw.jsx)("span", {
              ...ow
            }, xw)
          })), (0, Tw.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Yw("achievements:showcaseLabel")
          })]
        });
      return (0, Tw.jsxs)("div", {
        ref: Pw,
        className: vw()("AchievementCabinetView", {
          SheetOpen: Fw && null !== Od
        }),
        children: [!Dw && (0, Tw.jsx)(xd, {
          tabs: Sd,
          onPick: bd
        }), (0, Tw.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Tw.jsxs)("div", {
            ...rw.off(),
            ref: Iw,
            className: "AchievementCabinetShelvesColumn",
            children: [Uw && md, (0, Tw.jsx)("div", {
              ...Cd.scrollerProps,
              onScroll: () => {
                sd.onShelvesScroll(), Cd.scrollerProps.onScroll()
              },
              ref: nw,
              className: vw()("AchievementCabinetShelves", {
                MoreBelow: aw
              }),
              children: (0, Tw.jsxs)("div", {
                ref: Vw,
                className: "AchievementCabinetShelvesInner",
                children: [Dw && (0, Tw.jsx)(Cw.d, {
                  tabs: Sd,
                  value: Cd.lit,
                  ariaLabel: Yw("achievementsTab:name"),
                  reselectable: !0,
                  onChange: bd,
                  rowRef: yw
                }), !Uw && md, kw.map((ww => {
                  let {
                    set: sw,
                    badges: Kw,
                    summary: ow,
                    retiresAtMs: vw
                  } = ww;
                  return (0, Tw.jsx)(Lw, {
                    snapshot: dw,
                    set: sw,
                    badges: Kw,
                    summary: ow,
                    retiresAtMs: vw,
                    nowMs: Ew,
                    rarities: xw.rarities,
                    picked: Od,
                    onPick: Wd,
                    dragProps: rw.shelfBadge,
                    sectionRef: Cd.sectionRef(sw.scope)
                  }, sw.scope)
                })), iw.length > 0 && (0, Tw.jsx)(gw, {
                  groups: iw,
                  rarities: xw.rarities,
                  picked: Od,
                  onPick: Wd,
                  dragProps: rw.shelfBadge
                }), (0, Tw.jsx)("div", {
                  ref: Cd.sectionRef(ld),
                  children: (0, Tw.jsx)(wd.b, {
                    snapshot: dw
                  })
                }), (0, Tw.jsx)("div", {
                  ref: sd.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Od && (0, Tw.jsx)(Qw, {
            badge: Od,
            snapshot: dw,
            context: xw,
            shownKey: (null === ew || void 0 === ew ? void 0 : ew.badgeKey) === Od.key ? ew.tierKey : null,
            onShowTier: ww => {
              Gw({
                badgeKey: Od.key,
                tierKey: ww
              })
            },
            onClose: () => {
              sd.closing(), Zw(!1)
            },
            nowMs: Ew
          }, Od.key)]
        })]
      })
    }
  },
  45069: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw,
      c: () => Cw,
      g: () => Sw
    });
    var sw = xw(66),
      Kw = xw(1567),
      ow = xw(2053),
      vw = xw(45e3),
      Ow = xw(42626),
      Ww = xw(1446);

    function Sw(ww) {
      const [dw, xw] = (0, sw.useState)(null), [Kw, ow] = (0, sw.useState)(null);
      return {
        claiming: dw === ww,
        failed: Kw === ww,
        send: dw => {
          xw(ww), ow(null), dw().catch((dw => {
            console.warn("Couldn't claim achievements", dw), ow(ww)
          })).finally((() => {
            xw((dw => dw === ww ? null : dw))
          }))
        }
      }
    }

    function Cw(ww) {
      let {
        badge: dw,
        claims: xw,
        className: sw,
        failedClassName: Cw
      } = ww;
      const {
        t: Hw,
        selectedLanguage: bw
      } = (0, Kw.I)(), mw = Sw(dw.key), Dw = (0, vw.h)(dw);
      return Dw ? Dw.here ? (0, Ww.jsxs)(Ww.Fragment, {
        children: [(0, Ww.jsx)(ow.m, {
          className: sw,
          disabled: mw.claiming,
          onClick: () => {
            mw.send((() => xw.claim(Dw.keys)))
          },
          children: [Hw("achievements:claim"), ...(0, Ow.H)(Hw, bw.code, Dw.xp, Dw.rewards)].join(" \xb7 ")
        }), mw.failed && (0, Ww.jsx)("span", {
          className: Cw,
          children: Hw("achievements:claimFailed")
        })]
      }) : (0, Ww.jsx)(ow.m, {
        className: sw,
        disabled: !0,
        children: Hw("achievements:claimIn", {
          game: (0, Ow.z)(Hw, dw.face.scope)
        })
      }) : null
    }

    function Hw(ww) {
      let {
        snapshot: dw,
        claims: xw,
        className: sw,
        failedClassName: vw
      } = ww;
      const {
        t: Ow,
        selectedLanguage: Cw
      } = (0, Kw.I)(), Hw = Sw("all"), bw = dw.claimable.length;
      return 0 === bw ? null : (0, Ww.jsxs)(Ww.Fragment, {
        children: [(0, Ww.jsx)(ow.m, {
          className: sw,
          disabled: Hw.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(bw)
          },
          onClick: () => {
            Hw.send(xw.claimAll)
          },
          children: Ow("achievements:claimAll", {
            count: bw.toLocaleString(Cw.code)
          })
        }), Hw.failed && (0, Ww.jsx)("span", {
          className: vw,
          children: Ow("achievements:claimFailed")
        })]
      })
    }
  },
  45078: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      f: () => mw
    });
    xw(44982);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1649),
      Ww = xw(42597),
      Sw = xw(44979),
      Cw = xw(42626),
      Hw = xw(45087),
      bw = xw(1446);

    function mw() {
      const {
        t: ww
      } = (0, vw.I)();
      return (0, bw.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ww("achievements:unverifiedHint"),
        children: ww("achievements:unverified")
      })
    }

    function Dw(ww) {
      let {
        snapshot: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, vw.I)(), Kw = sw.code, Ow = (0, Hw.e)(dw);
      return (0, bw.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, bw.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ow.length ? xw("achievements:creatorGamesEmpty") : xw((0, Cw.X)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Ow.map((ww => (0, bw.jsxs)("section", {
          className: ow()("AchievementCreatorGame", {
            Current: ww.current
          }),
          children: [(0, bw.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, bw.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ww.name
            }), (0, bw.jsx)(mw, {}), (0, bw.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ww.total ? xw("achievements:creatorUnlockedCount", {
                count: ww.unlocked.toLocaleString(Kw)
              }) : xw("achievements:unlockedCount", {
                unlocked: ww.unlocked.toLocaleString(Kw),
                total: ww.total.toLocaleString(Kw)
              })
            })]
          }), ww.achievements.map((ww => (0, bw.jsx)(tw, {
            view: ww
          }, ww.key)))]
        }, ww.scope)))]
      })
    }
    const Yw = (0, sw.memo)((function(ww) {
      let {
        snapshot: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)();
      return 0 === (0, Hw.e)(dw).length ? null : (0, bw.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, bw.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: xw("achievements:creatorGames")
        }), (0, bw.jsx)(Dw, {
          snapshot: dw
        })]
      })
    }));

    function tw(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, vw.I)(), Kw = null === dw.unlockedAt;
      return (0, bw.jsxs)(Ow.e, {
        level: 2,
        surface: Kw ? "panel" : "card",
        className: ow()("AchievementRow", {
          Locked: Kw
        }),
        children: [(0, bw.jsx)(Ww.c, {
          className: "AchievementRowIcon",
          scope: dw.scope,
          id: dw.id,
          locked: Kw
        }), (0, bw.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bw.jsx)("span", {
            className: "AchievementRowTitle",
            children: dw.title
          }), (0, bw.jsx)("span", {
            className: "AchievementRowDescription",
            children: dw.description
          }), (0, bw.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [dw.progress && (0, bw.jsx)(Sw.e, {
              value: dw.progress.value,
              target: dw.progress.target
            }), null !== dw.unlockedAt && (0, bw.jsx)("span", {
              children: xw("achievements:unlockedOn", {
                date: (0, Cw.c)(sw.code, dw.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45031: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(42175),
      vw = xw(1567),
      Ow = xw(1943),
      Ww = xw(42626),
      Sw = xw(1446);

    function Cw(ww) {
      let {
        level: dw,
        totalXp: xw,
        wide: sw = !1
      } = ww;
      const {
        t: Cw,
        selectedLanguage: Hw
      } = (0, vw.I)();
      if (!ow.c) return null;
      const bw = Hw.code,
        mw = (0, Ww.T)(Cw, bw, dw);
      let Dw;
      return sw ? Dw = mw : void 0 !== xw && (Dw = Cw("achievements:xp", {
        xp: xw.toLocaleString(bw)
      })), (0, Sw.jsxs)("div", {
        className: Kw()("AchievementLevelChip", {
          Wide: sw
        }),
        title: mw,
        children: [(0, Sw.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, ow.f)(dw.level)
          },
          children: [(0, Sw.jsx)(Ow.b, {
            name: "trophy"
          }), Cw("achievements:accountLevel", {
            level: dw.level.toLocaleString(bw)
          })]
        }), (sw || void 0 !== Dw) && (0, Sw.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [sw && (0, Sw.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Sw.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * dw.xpIntoLevel / dw.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Dw && (0, Sw.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Dw
          })]
        })]
      })
    }
  },
  45040: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww
    });
    const sw = 64;
    var Kw = xw(2100),
      ow = xw(1481),
      vw = xw(5275),
      Ow = xw(42638);
    async function Ww(ww) {
      const dw = await ow.userContextManager.getCurrentUserContext(),
        xw = [];
      try {
        for (let ow = 0; ow < ww.length; ow += sw) {
          const Ow = {
              achKeys: ww.slice(ow, ow + sw)
            },
            Ww = await Kw.d.makeSocialApiRequest("/social/claim-achievements", dw, Ow, {
              retries: 0
            });
          if (xw.push(...Ww.achClaimed), Ww.achPass) {
            const {
              achPassSeasonId: ww,
              achPassXp: xw,
              achPassGainedXp: sw
            } = Ww.achPass;
            vw.d.noteClaimedXp(dw, ww, xw, sw)
          }
        }
      } finally {
        (0, Ow.invalidatePlayerAchievements)()
      }
      return xw
    }
  },
  45055: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      i: () => Cw
    });
    var sw = xw(66),
      Kw = xw(2100),
      ow = xw(1481),
      vw = xw(42638);
    let Ow = 0;
    const Ww = new Set;

    function Sw(ww) {
      Ow = ww;
      for (const dw of Ww) dw()
    }

    function Cw() {
      const [ww, dw] = (0, sw.useState)(Ow > 0);
      return (0, sw.useEffect)((() => {
        const ww = () => {
          dw(Ow > 0)
        };
        return ww(), Ww.add(ww), () => {
          Ww.delete(ww)
        }
      }), []), ww
    }
    async function Hw(ww) {
      Sw(Ow + 1);
      try {
        const dw = {
            achKeys: [...ww]
          },
          xw = await Kw.d.makeSocialApiRequest("/social/set-achievement-showcase", await ow.userContextManager.getCurrentUserContext(), dw, {
            retries: 0
          });
        return (0, vw.invalidatePlayerAchievements)(), xw.achShowcase
      } finally {
        Sw(Ow - 1)
      }
    }
  },
  45087: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => ow
    });
    var sw = xw(5183);

    function Kw(ww, dw) {
      let xw = 0;
      for (const ow in ww.unlocks) {
        var Kw;
        (null === (Kw = (0, sw.k)(ow)) || void 0 === Kw ? void 0 : Kw.scope) === dw && xw++
      }
      return xw
    }

    function ow(ww) {
      const {
        creatorSet: dw
      } = ww, xw = [];
      if (dw) {
        const {
          scope: ow,
          name: vw
        } = dw.game, Ow = dw.achievements.map((dw => {
          const xw = (0, sw.e)(ow, dw.id),
            Kw = Object.hasOwn(ww.unlocks, xw) ? ww.unlocks[xw] : null,
            vw = Object.hasOwn(ww.counters, xw) ? ww.counters[xw] : 0;
          return {
            key: xw,
            scope: ow,
            id: dw.id,
            title: dw.title,
            description: dw.description,
            unlockedAt: Kw,
            progress: null === Kw && void 0 !== dw.target ? {
              value: Math.min(vw, dw.target),
              target: dw.target
            } : null
          }
        }));
        xw.push({
          scope: ow,
          name: vw,
          current: !0,
          unlocked: Kw(ww, ow),
          total: Ow.length,
          achievements: [...Ow.filter((ww => null !== ww.unlockedAt)), ...Ow.filter((ww => null === ww.unlockedAt))]
        })
      }
      for (const sw of ww.creatorGames) sw.scope !== (null === dw || void 0 === dw ? void 0 : dw.game.scope) && xw.push({
        scope: sw.scope,
        name: sw.name,
        current: !1,
        unlocked: Kw(ww, sw.scope),
        total: null,
        achievements: []
      });
      return xw
    }

    function vw(ww, dw) {
      const xw = (0, sw.k)(dw);
      if (!xw || !(0, sw.g)(xw.scope)) return null;
      const [Kw] = ow(ww), vw = null !== Kw && void 0 !== Kw && Kw.current && Kw.scope === xw.scope ? Kw.achievements.find((ww => ww.key === dw)) : void 0;
      return vw ? {
        ...vw,
        gameName: Kw.name
      } : null
    }
  },
  45076: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      h: () => Ww
    });
    var sw = xw(66),
      Kw = xw(2100),
      ow = xw(1473);
    const vw = 6e4;
    let Ow = null;

    function Ww() {
      const {
        userContext: ww,
        isUserContextUpdating: dw
      } = (0, ow.b)(), [xw, Ww] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        if (dw) return;
        let xw = !0;
        return Ww(null),
          function(ww, dw) {
            var xw;
            if ((null === (xw = Ow) || void 0 === xw ? void 0 : xw.userContext) === ww && dw - Ow.requestedAtMs < vw) return Ow.response;
            const sw = Kw.d.makeSocialApiRequest("/social/get-friends-achievements", ww, {}),
              ow = {
                userContext: ww,
                response: sw,
                requestedAtMs: dw
              };
            return Ow = ow, sw.catch((() => {
              Ow === ow && (Ow = null)
            })), sw
          }(ww, Date.now()).then((ww => {
            xw && null !== ww.achHeld && Ww(ww)
          })).catch((ww => {
            console.error("Failed to load friends' achievements", ww)
          })), () => {
            xw = !1
          }
      }), [dw, ww]), xw
    }
    let Sw = null;

    function Cw(ww, dw) {
      if (Sw) return Sw(dw);
      const xw = {
        achKey: dw
      };
      return Kw.d.makeSocialApiRequest("/social/get-achievement-friends", ww, xw).then((ww => ww.achFriends))
    }
  },
  45049: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      i: () => Hw,
      l: () => bw
    });
    var sw = xw(66),
      Kw = xw(42611),
      ow = xw(44929),
      vw = xw(45040),
      Ow = xw(45055),
      Ww = xw(45006),
      Sw = xw(45059);
    const Cw = {
        saveShowcase: Ow.e,
        claim: vw.e
      },
      Hw = {
        achAll: !0
      };

    function bw(ww, dw) {
      const [xw, vw] = (0, sw.useState)(null), Ow = (0, sw.useRef)(ww);
      (0, sw.useEffect)((() => {
        Ow.current = ww
      }), [ww]);
      const Cw = (0, Sw.b)(),
        Hw = (0, sw.useMemo)((() => {
          var dw;
          if (null === ww || void 0 === ww || !ww.achView || !ww.achAll) return null;
          const sw = (null === xw || void 0 === xw ? void 0 : xw.over) === ww ? xw : null,
            vw = null === (dw = ww.achOwnClaimable) || void 0 === dw ? void 0 : dw.filter((ww => !(null !== sw && void 0 !== sw && sw.claimed.includes(ww))));
          let Ow;
          if (vw && ww.achOwnAll) Ow = function(ww, dw, xw, sw) {
            var vw;
            const Ow = {
              ...dw.achClaims
            };
            for (const Kw of Object.keys(dw.achUnlocks)) Object.hasOwn(Ow, Kw) || xw.includes(Kw) || (Ow[Kw] = 0);
            return (0, ow.e)({
              hasRecord: (null !== (vw = ww.achView.achXp) && void 0 !== vw ? vw : 0) > 0 || Object.keys(dw.achUnlocks).length > 0,
              releasedScopes: ww.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: dw.achUnlocks,
              claims: Ow,
              counters: dw.achCounters,
              showcase: ww.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Kw.h, sw)
          }(ww, ww.achOwnAll, vw, Cw);
          else {
            const dw = (0, Ww.c)(ww.achView, ww.achAll, ww.achReleasedScopes);
            Ow = vw ? function(ww, dw, xw) {
              const sw = {
                ...ww.claims
              };
              for (const Kw of dw) delete sw[Kw];
              const ow = dw.filter((ww => Kw.h.givesClaimAt(ww, xw))),
                vw = ow.filter((ww => Kw.h.isClaimableIn(ww, [])));
              return {
                ...ww,
                hasRecord: ww.xp > 0 || Object.keys(ww.unlocks).length > 0,
                claims: sw,
                unclaimed: ow,
                claimable: vw
              }
            }(dw, vw, Cw) : dw
          }
          return null !== sw && void 0 !== sw && sw.showcase ? {
            ...Ow,
            showcase: sw.showcase
          } : Ow
        }), [ww, xw, Cw]);
      if (!dw) return {
        snapshot: Hw,
        saveShowcase: null,
        claims: null
      };
      const bw = ww => {
          const dw = Ow.current;
          dw && vw((xw => ww((null === xw || void 0 === xw ? void 0 : xw.over) === dw ? xw : {
            over: dw,
            showcase: null,
            claimed: []
          })))
        },
        mw = async ww => {
          if (ww.length > 0) {
            const xw = await dw.claim(ww);
            bw((ww => ({
              ...ww,
              claimed: [...ww.claimed, ...xw]
            })))
          }
        };
      return {
        snapshot: Hw,
        saveShowcase: async ww => {
          const xw = await dw.saveShowcase(ww);
          bw((ww => ({
            ...ww,
            showcase: xw
          })))
        },
        claims: {
          claim: mw,
          claimAll: () => {
            var ww;
            return mw(null !== (ww = null === Hw || void 0 === Hw ? void 0 : Hw.claimable) && void 0 !== ww ? ww : [])
          }
        }
      }
    }
  },
  45059: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(66),
      Kw = xw(44977),
      ow = xw(5266);

    function vw() {
      const [ww, dw] = (0, sw.useState)(ow.D);
      return (0, sw.useEffect)((() => (0, Kw.c)((() => {
        dw((0, ow.D)())
      }))), []), ww
    }
  },
  45065: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(66);

    function Kw(ww) {
      let {
        pages: dw,
        bodyRef: xw,
        innerRef: Kw,
        tabsRef: ow,
        mountedCount: vw,
        lastMounted: Ow,
        placeFocused: Ww
      } = ww;
      const Sw = (0, sw.useRef)(new Map),
        [Cw, Hw] = (0, sw.useState)(null),
        bw = (0, sw.useRef)(Cw),
        mw = (0, sw.useRef)(0),
        [Dw, Yw] = (0, sw.useState)(dw[0]),
        tw = null !== Cw && void 0 !== Cw ? Cw : dw.includes(Dw) ? Dw : dw[0],
        Mw = (0, sw.useRef)(Ww);
      Mw.current = Ww;
      const nw = ww => {
          bw.current = ww, Hw(ww)
        },
        Vw = ww => {
          var dw;
          const sw = xw.current,
            Kw = Sw.current.get(ww);
          void 0 !== Kw && (!0 !== (null === (dw = Mw.current) || void 0 === dw ? void 0 : dw.call(Mw, Kw)) && (null === Kw.previousElementSibling ? sw.scrollTop = 0 : Kw.scrollIntoView({
            block: "start"
          })), mw.current = sw.scrollTop)
        },
        Iw = () => {
          null !== bw.current && Vw(bw.current)
        },
        Nw = () => {
          const ww = xw.current,
            sw = ww.getBoundingClientRect().top,
            Kw = dw.map((ww => {
              var dw, xw;
              return (null !== (dw = null === (xw = Sw.current.get(ww)) || void 0 === xw ? void 0 : xw.getBoundingClientRect().top) && void 0 !== dw ? dw : 1 / 0) - sw
            })),
            ow = null === Ow && ww.scrollTop + ww.clientHeight >= ww.scrollHeight - 1;
          Yw(dw[function(ww, dw) {
            if (dw) return ww.length - 1;
            const xw = ww.findLastIndex((ww => ww <= 1));
            return Math.max(0, xw)
          }(Kw, ow)])
        },
        Pw = () => {
          null !== bw.current && (nw(null), Nw())
        };
      (0, sw.useLayoutEffect)((() => {
        null === bw.current || dw.includes(bw.current) || Pw()
      })), (0, sw.useLayoutEffect)((() => {
        const ww = bw.current;
        null !== ww && (null === Ow || dw.indexOf(Ow) < dw.indexOf(ww)) && Vw(ww)
      }), [vw]), (0, sw.useEffect)((() => {
        const ww = new ResizeObserver(Iw);
        return ww.observe(xw.current), ww.observe(Kw.current), () => {
          ww.disconnect()
        }
      }), []);
      const yw = (0, sw.useRef)(new Map);
      return {
        lit: tw,
        held: Cw,
        jumpTo: ww => {
          nw(ww), Vw(ww)
        },
        placeHeld: Iw,
        sectionRef: ww => {
          let dw = yw.current.get(ww);
          return void 0 === dw && (dw = dw => {
            dw ? Sw.current.set(ww, dw) : Sw.current.delete(ww)
          }, yw.current.set(ww, dw)), dw
        },
        scrollerProps: {
          onScroll: () => {
            null === bw.current ? Nw() : Math.abs(xw.current.scrollTop - mw.current) > 1 && Pw()
          },
          onClick: ww => {
            var dw;
            null !== (dw = ow.current) && void 0 !== dw && dw.contains(ww.target) || Pw()
          },
          onFocus: ww => {
            var dw;
            const xw = null === bw.current ? null : Sw.current.get(bw.current);
            !xw || xw.contains(ww.target) || null !== (dw = ow.current) && void 0 !== dw && dw.contains(ww.target) || Pw()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);