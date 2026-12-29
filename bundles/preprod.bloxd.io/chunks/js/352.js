export const id = 352;
export const ids = [352];
export const modules = {
  44978: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => zb
    });
    var xh = Bh(52),
      Vh = Bh(66),
      kh = Bh(1326),
      Oh = Bh.n(kh),
      vh = Bh(5052),
      Zh = Bh(42566),
      Rh = Bh(1467),
      nh = Bh(39557),
      oh = Bh(2260),
      Wh = Bh(44987),
      Th = Bh(44920),
      Hh = Bh(1924),
      th = Bh(1815),
      fh = Bh(1835),
      Xh = Bh(44996),
      Kh = Bh(44911),
      mh = Bh(391),
      wh = Bh(119);
    const lh = 5;

    function Ch(hh, bh) {
      return null !== bh && hh.achName.toLowerCase() === bh.toLowerCase()
    }
    var ih = Bh(3812),
      Yh = Bh(3651),
      Qh = Bh(1388),
      Lh = Bh(2150),
      ph = Bh(45002),
      dh = Bh(1364);

    function Ih(hh) {
      let {
        friends: bh,
        achievementKey: Bh,
        companion: Vh
      } = hh;
      const {
        t: kh,
        selectedLanguage: vh
      } = (0, Rh.D)(), {
        userContext: Zh
      } = (0, Qh.e)(), [nh, oh] = (0, xh.useState)(null), [Wh, Th] = (0, xh.useState)(null), Hh = (0, xh.useRef)(!0);
      (0, xh.useEffect)((() => (Hh.current = !0, () => {
        Hh.current = !1
      })), []);
      const th = function(hh, bh, Bh) {
        const xh = (0, wh.c)(hh.achHeld, bh);
        if (!xh) return null;
        const Vh = xh.achNamed.map((bh => hh.achFriends[bh]));
        null !== xh.achWith && (Vh.push(hh.achFriends[xh.achWith]), Vh.sort(((hh, bh) => hh.achName.localeCompare(bh.achName))));
        const kh = hh => Ch(hh, Bh),
          Oh = Vh.some(kh),
          vh = Oh ? xh.achCount - 1 : xh.achCount;
        return 0 === vh ? null : {
          count: vh,
          named: Vh.filter((hh => !kh(hh))).slice(0, lh),
          others: Oh
        }
      }(bh, Bh, Vh);
      if (!th) return null;
      const Xh = (null === nh || void 0 === nh ? void 0 : nh.key) === Bh ? function(hh, bh) {
          return hh.filter((hh => !Ch(hh, bh)))
        }(nh.friends, Vh) : null,
        Kh = Xh && Xh.length > 0 ? Xh : null,
        mh = null !== Kh && void 0 !== Kh ? Kh : th.named,
        ih = Kh ? 0 : th.count - th.named.length,
        Yh = Kh ? Kh.length : th.count;
      return (0, dh.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, dh.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, dh.jsx)(fh.b, {
            name: "user-group"
          }), Jh(kh, Yh.toLocaleString(vh.code), 1 === Yh, th.others)]
        }), mh.length > 0 && (0, dh.jsxs)("span", {
          className: Oh()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Kh
          }),
          children: [mh.map((hh => (0, dh.jsx)(Sh, {
            friend: hh
          }, hh.achName))), ih > 0 && (0, dh.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Wh === Bh,
            onClick: () => {
              if (Wh === Bh) return;
              const hh = Bh;
              Th(hh), (0, ph.e)(Zh, hh).then((bh => {
                Hh.current && bh && bh.length > 0 && oh({
                  key: hh,
                  friends: bh
                })
              })).catch((hh => {
                console.error("Failed to load an achievement's friends", hh), Hh.current && Lh.f.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Hh.current && Th((bh => bh === hh ? null : bh))
              }))
            },
            children: kh("achievements:friendsMore", {
              count: ih.toLocaleString(vh.code)
            })
          })]
        })]
      })
    }

    function Jh(hh, bh, Bh, xh) {
      return xh ? Bh ? hh("achievements:otherFriendsHaveOne") : hh("achievements:otherFriendsHaveMany", {
        count: bh
      }) : Bh ? hh("achievements:friendsHaveOne") : hh("achievements:friendsHaveMany", {
        count: bh
      })
    }

    function Sh(hh) {
      let {
        friend: bh
      } = hh;
      const Bh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => () => {
        Yh.e.release(Bh)
      }), []), (0, dh.jsx)("button", {
        ref: Bh,
        type: "button",
        className: "AchievementFriendName",
        [Yh.f]: !0,
        onClick: () => {
          const hh = (0, ih.d)(bh.achName);
          Yh.e.toggle(Bh, {
            playerSocialPreview: null !== hh && void 0 !== hh ? hh : ah(bh),
            isFriend: !0,
            showLocation: void 0 !== hh,
            anchor: Bh.current
          })
        },
        children: bh.achName
      })
    }

    function ah(hh) {
      return {
        isError: !1,
        name: hh.achName,
        urlId: hh.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: mh.b,
        location: {
          status: "offline"
        }
      }
    }
    var Nh = Bh(42527),
      gh = Bh(44915),
      Fh = Bh(44966),
      sh = Bh(44902),
      qh = Bh(44928),
      zh = Bh(42561),
      ch = Bh(1546);

    function Dh(hh) {
      let {
        badge: bh,
        snapshot: Bh,
        context: Vh,
        shownKey: kh,
        onShowTier: vh,
        onClose: Zh,
        nowMs: nh
      } = hh;
      const {
        t: Wh,
        selectedLanguage: th
      } = (0, Rh.D)(), mh = (0, Th.z)(bh, kh), wh = (0, Th.v)(bh, mh), lh = null === mh.unlockedAt, Ch = (0, zh.i)(Wh, mh), ih = lh ? mh : bh.next, Yh = null === ih || null === ih.countsIn || ih.hidden ? null : (0, zh.h)(Wh, ih.countsIn, ih.scope, ih.countsInMaxPerMinute), Qh = Vh.rarities.get(mh.key), Lh = lh || mh.toClaim ? (0, zh.J)(Wh, th.code, mh.xp) : null, ph = (0, gh.l)(Wh, th.code, mh, nh), Jh = (0, xh.useRef)(null), Sh = (0, xh.useRef)(null), {
        after: ah
      } = (0, oh.k)(Jh, "y", mh.key), Fh = (0, xh.useRef)(!0);
      return (0, xh.useEffect)((() => {
        var hh;
        null === kh || Fh.current || (null === (hh = Sh.current) || void 0 === hh || hh.focus());
        Fh.current = !1
      }), [kh]), (0, dh.jsxs)(ch.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Jh,
        className: Oh()("AchievementCabinetDetail", (0, Kh.f)(mh.difficulty), {
          MoreBelow: ah
        }),
        children: [(0, dh.jsx)(Hh.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Wh("notifications:close"),
          onClick: Zh,
          children: (0, dh.jsx)(fh.b, {
            name: "xmark"
          })
        }), (0, dh.jsxs)("div", {
          ref: Sh,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, dh.jsx)(Nh.e, {
            className: "AchievementCabinetDetailIcon",
            scope: mh.scope,
            id: mh.id,
            locked: lh,
            hidden: mh.hidden
          }), (0, dh.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, dh.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, zh.x)(Wh, mh)
            }), (0, dh.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, dh.jsx)("span", {
                children: (0, zh.t)(Wh, mh.scope)
              }), mh.tier && (0, dh.jsx)("span", {
                children: (0, zh.v)(Wh, mh.tier)
              }), (0, dh.jsx)(Kh.b, {
                difficulty: mh.difficulty
              }), null !== Lh && (0, dh.jsx)("span", {
                children: Lh
              }), mh.toClaim && (0, dh.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Wh("achievements:toClaimTag")
              }), null !== ph && (0, dh.jsx)("span", {
                children: ph
              })]
            })]
          })]
        }), (Ch || null !== Yh) && (0, dh.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Ch, null !== Yh && (0, dh.jsx)(Gh, {
            text: Yh
          })]
        }), (0, dh.jsx)(jh, {
          view: mh
        }), Qh && (0, dh.jsx)(qh.e, {
          rarity: Qh
        }), null !== mh.companion && (0, dh.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, dh.jsx)(fh.b, {
            name: "user-group"
          }), Wh("achievements:earnedWith", {
            name: mh.companion
          })]
        }), Vh.friends && (0, dh.jsx)(Ih, {
          friends: Vh.friends,
          achievementKey: mh.key,
          companion: mh.companion
        }), (Vh.claims || Vh.saveShowcase) && (0, dh.jsxs)("div", {
          className: Oh()("AchievementCabinetDetailActions", {
            Hidden: lh
          }),
          children: [Vh.claims && (0, dh.jsx)(Xh.d, {
            badge: bh,
            claims: Vh.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== bh.face.unlockedAt && Vh.saveShowcase && (0, dh.jsx)(yh, {
            badge: bh,
            snapshot: Bh,
            save: Vh.saveShowcase
          })]
        }), wh.length > 0 && (0, dh.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: wh.map((hh => (0, dh.jsx)("li", {
            children: (0, dh.jsx)(eh, {
              view: hh,
              next: hh === bh.next,
              onPick: () => {
                vh(hh.key)
              }
            })
          }, hh.key)))
        })]
      })
    }

    function jh(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Rh.D)();
      return null !== bh.unlockedAt ? (0, dh.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: bh.undated ? Bh("achievements:earned") : Bh("achievements:unlockedOn", {
          date: (0, zh.b)(xh.code, bh.unlockedAt)
        })
      }) : bh.hidden ? (0, dh.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Bh("achievements:secretProgress")
      }) : bh.progress && (0, dh.jsx)(sh.e, {
        value: bh.progress.value,
        target: bh.progress.target
      })
    }

    function eh(hh) {
      let {
        view: bh,
        next: Bh,
        onPick: xh
      } = hh;
      const {
        t: Vh,
        selectedLanguage: kh
      } = (0, Rh.D)(), vh = null === bh.unlockedAt, Zh = vh ? (0, zh.J)(Vh, kh.code, bh.xp) : bh.undated ? Vh("achievements:earned") : (0, zh.b)(kh.code, bh.unlockedAt);
      return (0, dh.jsxs)("button", {
        type: "button",
        className: Oh()("AchievementCabinetTier", (0, Kh.f)(bh.difficulty), {
          Locked: vh,
          Next: Bh
        }),
        onClick: xh,
        children: [(0, dh.jsx)(Nh.e, {
          scope: bh.scope,
          id: bh.id,
          locked: vh,
          hidden: bh.hidden,
          lockBadge: !1
        }), (0, dh.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, dh.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, dh.jsx)("span", {
              children: (0, zh.x)(Vh, bh)
            }), (0, dh.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, dh.jsx)(Kh.b, {
                difficulty: bh.difficulty
              }), null !== Zh && (0, dh.jsxs)("span", {
                children: [Zh, bh.toClaim && (0, dh.jsxs)(dh.Fragment, {
                  children: [" \xb7 ", (0, dh.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Vh("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, dh.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, zh.i)(Vh, bh)
          }), Bh && (0, dh.jsx)(jh, {
            view: bh
          })]
        })]
      })
    }

    function Gh(hh) {
      let {
        text: bh
      } = hh;
      return (0, dh.jsx)(th.f, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, dh.jsx)("div", {
          className: "CircleInfoTooltip",
          children: bh
        }),
        children: (0, dh.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": bh,
          children: (0, dh.jsx)(fh.b, {
            name: "circle-question"
          })
        })
      })
    }

    function yh(hh) {
      let {
        badge: bh,
        snapshot: Bh,
        save: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), [Oh, vh] = (0, xh.useState)(!1), nh = (0, Fh.c)(), [oh, Wh] = (0, xh.useState)(null), Xh = hh => (0, Th.c)(bh, hh), Kh = Bh.showcase.some(Xh), mh = !Kh && Bh.showcase.length >= Zh.d;
      return (0, dh.jsxs)(dh.Fragment, {
        children: [(0, dh.jsx)(th.f, {
          tooltipInner: kh("achievements:showcaseFull"),
          hideTooltip: !mh,
          children: (0, dh.jsxs)(Hh._, {
            className: "AchievementCabinetDetailAction",
            active: Kh,
            disabled: mh || Oh || nh,
            onClick: () => {
              const hh = bh.face.key;
              vh(!0), Wh(null), Vh(Kh ? Bh.showcase.filter((hh => !Xh(hh))) : [...Bh.showcase, hh]).catch((bh => {
                console.warn("Couldn't save the achievement showcase", bh), Wh(hh)
              })).finally((() => {
                vh(!1)
              }))
            },
            children: [(0, dh.jsx)(fh.b, {
              name: "star"
            }), kh(Kh ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), oh === bh.face.key && (0, dh.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: kh("achievements:showcaseFailed")
        })]
      })
    }
    var Ph = Bh(133);
    const rh = (0, xh.memo)((function(hh) {
      let {
        badge: bh,
        rarities: Bh,
        picked: xh,
        onPick: Vh,
        dragProps: kh,
        endsIn: vh = null,
        caption: Zh = null
      } = hh;
      const {
        t: nh,
        selectedLanguage: oh
      } = (0, Rh.D)(), {
        face: Wh
      } = bh, Hh = bh.tiers.length > 1, th = Bh.get(Wh.key), fh = (0, Th.n)(bh), Xh = null !== fh, Kh = [(0, zh.x)(nh, Wh), ...th ? [(0, zh.s)(nh, oh.code, th)] : [], ...Xh ? [nh("achievements:toClaimTag")] : [], ...vh ? [(0, zh.n)(nh, oh.code, vh)] : [], ...null !== Zh ? [Zh] : []].join(" \xb7 ");
      return (0, dh.jsxs)("button", {
        ...kh,
        type: "button",
        className: Oh()("AchievementCabinetBadge", {
          Picked: xh,
          ToClaim: Xh
        }),
        "aria-pressed": xh,
        title: Kh,
        onClick: hh => {
          Vh(bh.key, hh.currentTarget)
        },
        children: [(0, dh.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, dh.jsx)(Nh.e, {
            scope: Wh.scope,
            id: Wh.id,
            locked: null === Wh.unlockedAt,
            hidden: Wh.hidden,
            lockBadge: !1
          }), fh && (0, dh.jsx)("span", {
            className: Oh()("AchievementCabinetBadgeClaim", {
              Here: fh.here
            })
          }), vh && (0, dh.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, zh.w)(nh, oh.code, vh)
          }), Hh && (0, dh.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: bh.tiers.map((hh => (0, dh.jsx)("span", {
              className: Oh()("AchievementCabinetBadgeTier", {
                Earned: null !== hh.unlockedAt,
                ToClaim: hh.toClaim
              })
            }, hh.key)))
          })]
        }), null !== Zh && (0, dh.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Zh
        })]
      })
    }), Uh);

    function Uh(hh, bh) {
      let {
        endsIn: Bh = null,
        ...xh
      } = hh, {
        endsIn: Vh = null,
        ...kh
      } = bh;
      return (0, Ph.Wc)(xh, kh) && (0, Ph.Wc)(Bh, Vh)
    }
    var Ah = Bh(44923);

    function Mh(hh) {
      let {
        snapshot: bh,
        set: Bh,
        badges: xh,
        summary: Vh,
        retiresAtMs: kh,
        nowMs: vh,
        rarities: Zh,
        picked: nh,
        onPick: oh,
        dragProps: Wh,
        sectionRef: Th
      } = hh;
      const {
        t: Hh,
        selectedLanguage: th
      } = (0, Rh.D)(), Xh = th.code, Kh = (0, Ah.s)(bh, Bh.scope), mh = null === kh || Vh.mastered ? null : (0, gh.e)(kh, vh), wh = Hh("achievements:toClaim", {
        count: Vh.toClaim.toLocaleString(Xh)
      });
      return (0, dh.jsxs)("section", {
        ref: Th,
        className: "AchievementCabinetShelf",
        children: [(0, dh.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Vh.mastered && (0, dh.jsx)(fh.b, {
            name: "crown"
          }), (0, dh.jsx)("span", {
            children: (0, zh.t)(Hh, Bh.scope)
          }), Kh > 0 && (0, dh.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Kh ? Hh("achievements:secretsEarnedOne") : Hh("achievements:secretsEarnedMany", {
              count: Kh.toLocaleString(Xh)
            })
          }), mh && (0, dh.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, zh.n)(Hh, Xh, mh)
          }), (0, dh.jsx)("span", {
            className: Oh()("AchievementCabinetShelfCount", {
              Mastered: Vh.mastered
            }),
            children: Hh("achievements:unlockedCount", {
              unlocked: Vh.unlocked,
              total: Vh.total
            })
          }), Vh.toClaim > 0 && (0, dh.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: wh,
            "aria-label": wh,
            children: Vh.toClaim.toLocaleString(Xh)
          })]
        }), (0, dh.jsx)(ch.c, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: xh.map((hh => {
            const bh = (0, gh.h)(hh, vh);
            return (0, dh.jsx)(rh, {
              badge: hh,
              rarities: Zh,
              picked: hh === nh,
              onPick: oh,
              dragProps: Wh(hh),
              endsIn: null === bh || bh === kh ? null : (0, gh.e)(bh, vh)
            }, hh.key)
          }))
        })]
      })
    }

    function Eh(hh) {
      let {
        groups: bh,
        rarities: Bh,
        picked: xh,
        onPick: Vh,
        dragProps: kh
      } = hh;
      const {
        t: Oh,
        selectedLanguage: vh
      } = (0, Rh.D)();
      return (0, dh.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, dh.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, dh.jsx)("span", {
            children: Oh("achievements:limitedTime")
          })
        }), bh.map((hh => {
          var bh;
          let {
            set: Zh,
            badges: Rh
          } = hh;
          return (0, dh.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Zh && (0, dh.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, zh.t)(Oh, Zh.scope)
            }), (0, dh.jsx)(ch.c, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Rh.map((hh => {
                const bh = (0, gh.p)(hh.face.definition);
                return (0, dh.jsx)(rh, {
                  badge: hh,
                  rarities: Bh,
                  picked: hh === xh,
                  onPick: Vh,
                  dragProps: kh(hh),
                  caption: null === bh ? null : (0, zh.f)(vh.code, bh)
                }, hh.key)
              }))
            })]
          }, null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.scope) && void 0 !== bh ? bh : "")
        }))]
      })
    }
    var uh = Bh(45009),
      hb = Bh(39561);

    function bb(hh) {
      let {
        tabs: bh,
        onPick: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null),
        kh = bh.map((hh => hh.value)).join(),
        {
          before: vh,
          after: Zh
        } = (0, oh.k)(Vh, "x", kh),
        Rh = (hh, bh) => {
          const Bh = Vh.current,
            xh = hh * Bh.clientWidth * .75,
            kh = (0, oh.g)(Bh, "x", Bh.scrollLeft + xh),
            Oh = hh < 0 ? Bh.firstElementChild : Bh.lastElementChild;
          (hh < 0 ? !kh.before : !kh.after) && Oh instanceof HTMLElement && document.activeElement === bh && bh.matches(":focus-visible") && Oh.focus({
            preventScroll: !0
          }), Bh.scrollBy({
            left: xh,
            behavior: "smooth"
          })
        };
      return (0, dh.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [vh && (0, dh.jsx)(Bb, {
          direction: -1,
          onClick: Rh
        }), (0, dh.jsx)("div", {
          ref: Vh,
          className: Oh()("AchievementSetPicker", {
            FadeBefore: vh,
            FadeAfter: Zh
          }),
          children: bh.map((hh => (0, dh.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Hh.eb,
            onClick: () => {
              Bh(hh.value)
            },
            children: [(0, dh.jsx)(hb.c, {
              icon: hh.icon
            }), hh.label]
          }, hh.value)))
        }), Zh && (0, dh.jsx)(Bb, {
          direction: 1,
          onClick: Rh
        })]
      })
    }

    function Bb(hh) {
      let {
        direction: bh,
        onClick: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, dh.jsx)("button", {
        type: "button",
        className: Oh()("AchievementSetPickerArrow", bh < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": xh(bh < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: hh => {
          Bh(bh, hh.currentTarget)
        },
        children: (0, dh.jsx)(fh.b, {
          name: bh < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var xb = Bh(45012);
    const Vb = "Held";

    function kb(hh) {
      return hh.classList.contains(Vb)
    }

    function Ob(hh) {
      hh.classList.remove(Vb), hh.style.flexBasis = ""
    }

    function vb(hh, bh, Bh) {
      const xh = function(hh, bh, Bh) {
        const xh = hh.scrollHeight - bh.offsetHeight - Bh;
        return hh.scrollTop + hh.clientHeight - xh
      }(hh, bh, Bh);
      return xh <= 0 ? null : Math.max(0, Math.ceil(xh - Bh))
    }

    function Zb(hh, bh) {
      null !== bh ? (hh.classList.add(Vb), hh.style.flexBasis = `${bh}px`) : Ob(hh)
    }

    function Rb(hh, bh, Bh) {
      if (!kb(bh)) return;
      const xh = vb(hh, bh, Bh);
      (null === xh || xh < bh.offsetHeight) && Zb(bh, xh)
    }

    function nb(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(null),
        kh = (0, xh.useCallback)((() => parseFloat(getComputedStyle(bh.current).rowGap) || 0), [bh]),
        Oh = (0, xh.useCallback)((() => {
          var bh, Bh, xh;
          bh = hh.current, Bh = Vh.current, xh = kh(), Bh.offsetHeight > 0 && Zb(Bh, vb(bh, Bh, xh))
        }), [hh, kh]),
        vh = (0, xh.useCallback)((() => {
          Ob(Vh.current)
        }), []),
        Zh = (0, xh.useCallback)((() => {
          kb(Vh.current) && Rb(hh.current, Vh.current, kh())
        }), [hh, kh]);
      return (0, xh.useEffect)((() => {
        const xh = hh.current,
          Oh = bh.current;
        if (null === xh || null === Oh) return;
        let vh = 0;
        const Zh = new ResizeObserver((() => {
          cancelAnimationFrame(vh), vh = requestAnimationFrame((() => {
            const hh = Vh.current;
            null !== hh && kb(hh) && (window.matchMedia(Bh).matches ? Rb(xh, hh, kh()) : Ob(hh))
          }))
        }));
        return Zh.observe(xh), Zh.observe(Oh), () => {
          Zh.disconnect(), cancelAnimationFrame(vh)
        }
      }), [hh, bh, Bh, kh]), {
        spaceRef: Vh,
        closing: Oh,
        release: vh,
        onShelvesScroll: Zh
      }
    }

    function ob(hh, bh, Bh) {
      const xh = [...hh];
      return Bh < xh.length ? [xh[bh], xh[Bh]] = [xh[Bh], xh[bh]] : xh.push(...xh.splice(bh, 1)), xh
    }

    function Wb(hh, bh, Bh) {
      let xh;
      if ("shelf" === bh.from) {
        if (null === bh.badge.face.unlockedAt || "off" === Bh) return null;
        xh = function(hh, bh, Bh) {
          const xh = hh.findIndex((hh => (0, Th.c)(bh, hh))),
            Vh = [...hh];
          return -1 !== xh ? (Vh[xh] = bh.face.key, ob(Vh, xh, Bh)) : (Bh < Vh.length ? Vh[Bh] = bh.face.key : Vh.push(bh.face.key), Vh)
        }(hh, bh.badge, Bh)
      } else {
        if (bh.index < 0 || bh.index >= hh.length) return null;
        const {
          index: Vh
        } = bh;
        xh = "off" === Bh ? hh.filter(((hh, bh) => bh !== Vh)) : ob(hh, Vh, Bh)
      }
      return xh.length === hh.length && xh.every(((bh, Bh) => bh === hh[Bh])) || xh.length > Zh.d ? null : xh
    }
    const Tb = 400,
      Hb = 8,
      tb = 24,
      fb = 48,
      Xb = .84,
      Kb = 50,
      mb = "data-achievement-drop",
      wb = {
        phase: "idle"
      },
      lb = {
        type: "none"
      };

    function Cb(hh, bh) {
      return {
        state: hh,
        effect: bh
      }
    }

    function ib(hh) {
      return Cb(wb, "dragging" === hh.phase ? {
        type: "cancel"
      } : "pending" === hh.phase ? {
        type: "release"
      } : lb)
    }

    function Yb(hh, bh, Bh) {
      return Math.hypot(bh - hh.startX, Bh - hh.startY) > Hb
    }

    function Qb(hh) {
      return String(hh)
    }
    var Lb = Bh(13667);
    const pb = 600,
      db = 150;

    function Ib(hh, bh) {
      var Bh, xh, Vh;
      return "off" === (Vh = null === (Bh = document.elementFromPoint(hh, bh)) || void 0 === Bh || null === (xh = Bh.closest(`[${mb}]`)) || void 0 === xh ? void 0 : xh.getAttribute(mb)) || "row" === Vh ? Vh : null !== Vh && void 0 !== Vh && /^\d+$/.test(Vh) ? Number(Vh) : null
    }

    function Jb(hh) {
      const bh = new AbortController;
      window.addEventListener("click", (Bh => {
        Bh.target instanceof Node && hh.contains(Bh.target) && (Bh.preventDefault(), Bh.stopPropagation()), bh.abort()
      }), {
        capture: !0,
        signal: bh.signal
      }), setTimeout((() => {
        bh.abort()
      }), pb)
    }

    function Sb(hh, bh, Bh, xh, Vh, kh, Oh) {
      let vh, Zh = wb,
        Rh = 0,
        nh = 0,
        oh = null,
        Wh = {
          x: hh.clientX,
          y: hh.clientY
        },
        Th = !1,
        Hh = !1;
      const th = new AbortController,
        fh = hh.target instanceof Node && hh.target !== bh ? hh.target : null;
      null === fh || void 0 === fh || fh.addEventListener("touchmove", Vh, {
        passive: !1,
        signal: th.signal
      });
      const Xh = () => {
          if (null === oh) return null;
          const hh = (bh = Wh.x, Bh = Wh.y, xh = oh.height, {
            x: bh,
            y: Bh - tb - xh / 2
          });
          var bh, Bh, xh;
          oh.moveTo(hh.x, hh.y);
          const Vh = Ib(hh.x, hh.y);
          return Hh = "number" === typeof Vh || "row" === Vh, "row" === Vh ? null : Vh
        },
        Kh = (hh, bh) => {
          Wh = {
            x: hh,
            y: bh
          }, kh().over(Bh, Xh())
        },
        mh = hh => {
          const bh = hh - nh;
          if (nh = hh, Rh = requestAnimationFrame(mh), null === xh || !Th || Hh) return;
          const Bh = xh.getBoundingClientRect(),
            Vh = xh.scrollTop;
          xh.scrollTop += function(hh, bh, Bh, xh) {
            const Vh = Math.min(fb, (Bh - bh) / 3);
            if (Vh <= 0) return 0;
            const kh = hh < bh + Vh ? -(bh + Vh - hh) : hh > Bh - Vh ? hh - (Bh - Vh) : 0;
            if (0 === kh) return 0;
            const Oh = Math.ceil(Xb * Math.min(xh, Kb) * Math.min(1, Math.abs(kh) / Vh));
            return Math.sign(kh) * Oh
          }(Wh.y, Bh.top, Bh.bottom, bh), xh.scrollTop !== Vh && Kh(Wh.x, Wh.y)
        },
        wh = hh => {
          var Bh;
          clearTimeout(vh), cancelAnimationFrame(Rh), th.abort(), null === (Bh = oh) || void 0 === Bh || Bh.remove(), oh = null, hh && Jb(bh), Oh()
        },
        lh = hh => {
          switch (hh.type) {
            case "none":
              return;
            case "wait":
              return void(vh = setTimeout((() => {
                Ch({
                  type: "hold"
                })
              }), Tb));
            case "release":
              return void wh(!1);
            case "pickUp":
              return Lb.d.play("badgePickedUp"), oh = function(hh) {
                var bh, Bh;
                const xh = null !== (bh = hh.querySelector(".AchievementIcon")) && void 0 !== bh ? bh : hh,
                  Vh = document.createElement("div");
                Vh.className = "AchievementShowcaseTouchDragBadge", Vh.style.fontSize = getComputedStyle(hh).fontSize, Vh.append(xh.cloneNode(!0)), (null !== (Bh = hh.closest(".AchievementCabinetView")) && void 0 !== Bh ? Bh : document.body).append(Vh);
                const kh = Vh.getBoundingClientRect();
                return {
                  height: kh.height,
                  moveTo: (hh, bh) => {
                    Vh.style.transform = `translate(${hh-kh.left-kh.width/2}px, ${bh-kh.top-kh.height/2}px)`
                  },
                  remove: () => {
                    Vh.remove()
                  }
                }
              }(bh), kh().pickUp(Bh), Kh(hh.x, hh.y), void(Rh = requestAnimationFrame((hh => {
                nh = hh, mh(hh)
              })));
            case "drag":
              return Th = hh.moved, void Kh(hh.x, hh.y);
            case "drop": {
              Wh = {
                x: hh.x,
                y: hh.y
              };
              const bh = Xh();
              return wh(!0), void kh().drop(Bh, bh)
            }
            case "cancel":
              return wh(!0), void kh().cancel();
            case "tap":
              return wh(!1), kh().cancel(), bh.click(), void Jb(bh)
          }
        },
        Ch = hh => {
          const bh = function(hh, bh) {
            switch (bh.type) {
              case "press": {
                if ("idle" !== hh.phase) return Cb(hh, lb);
                const {
                  pointerId: Bh,
                  x: xh,
                  y: Vh
                } = bh;
                return Cb({
                  phase: "pending",
                  pointerId: Bh,
                  startX: xh,
                  startY: Vh,
                  x: xh,
                  y: Vh
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === hh.phase || bh.pointerId === hh.pointerId ? Cb(hh, lb) : ib(hh);
              case "move": {
                if ("idle" === hh.phase || bh.pointerId !== hh.pointerId) return Cb(hh, lb);
                const {
                  x: Bh,
                  y: xh
                } = bh;
                if ("pending" === hh.phase) return Yb(hh, Bh, xh) ? ib(hh) : Cb({
                  ...hh,
                  x: Bh,
                  y: xh
                }, lb);
                const Vh = hh.moved || Yb(hh, Bh, xh);
                return Cb({
                  ...hh,
                  moved: Vh
                }, {
                  type: "drag",
                  x: Bh,
                  y: xh,
                  moved: Vh
                })
              }
              case "hold":
                return "pending" !== hh.phase ? Cb(hh, lb) : Cb({
                  phase: "dragging",
                  pointerId: hh.pointerId,
                  startX: hh.startX,
                  startY: hh.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: hh.x,
                  y: hh.y
                });
              case "up":
                return "idle" === hh.phase || bh.pointerId !== hh.pointerId ? Cb(hh, lb) : "pending" === hh.phase ? Cb(wb, {
                  type: "release"
                }) : Cb(wb, hh.moved || Yb(hh, bh.x, bh.y) ? {
                  type: "drop",
                  x: bh.x,
                  y: bh.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === hh.phase || void 0 !== bh.pointerId && bh.pointerId !== hh.pointerId ? Cb(hh, lb) : ib(hh)
            }
          }(Zh, hh);
          Zh = bh.state, lh(bh.effect)
        },
        {
          signal: ih
        } = th;
      return window.addEventListener("pointerdown", (hh => {
        Ch({
          type: "pointerDown",
          pointerId: hh.pointerId
        })
      }), {
        capture: !0,
        signal: ih
      }), window.addEventListener("pointermove", (hh => {
        Ch({
          type: "move",
          pointerId: hh.pointerId,
          x: hh.clientX,
          y: hh.clientY
        })
      }), {
        signal: ih
      }), window.addEventListener("pointerup", (hh => {
        Ch({
          type: "up",
          pointerId: hh.pointerId,
          x: hh.clientX,
          y: hh.clientY
        })
      }), {
        signal: ih
      }), window.addEventListener("pointercancel", (hh => {
        Ch({
          type: "cancel",
          pointerId: hh.pointerId
        })
      }), {
        signal: ih
      }), window.addEventListener("contextmenu", (hh => {
        hh.preventDefault()
      }), {
        capture: !0,
        signal: ih
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Ch({
          type: "cancel"
        })
      }), {
        signal: ih
      }), window.addEventListener("blur", (() => {
        Ch({
          type: "cancel"
        })
      }), {
        signal: ih
      }), Ch({
        type: "press",
        pointerId: hh.pointerId,
        x: hh.clientX,
        y: hh.clientY
      }), {
        dispatch: Ch,
        dragging: () => "dragging" === Zh.phase
      }
    }

    function ab(hh, bh, Bh) {
      const [Vh, kh] = (0, xh.useState)(null), [Oh, vh] = (0, xh.useState)(null), [Zh, Rh] = (0, xh.useState)((() => window.matchMedia("(pointer: fine)").matches)), nh = (0, xh.useRef)(void 0), oh = (0, xh.useCallback)((() => {
        clearTimeout(nh.current), kh(null), vh(null)
      }), []), Wh = function(hh, bh) {
        const Bh = (0, xh.useRef)(bh);
        Bh.current = bh;
        const Vh = (0, xh.useRef)(null),
          kh = (0, xh.useCallback)((() => {
            var hh;
            null === (hh = Vh.current) || void 0 === hh || hh.dispatch({
              type: "cancel"
            })
          }), []);
        (0, xh.useEffect)((() => kh), [kh]);
        const Oh = (0, xh.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, xh.useEffect)((() => {
          const bh = hh.current;
          if (null === bh) return;
          const Bh = new AbortController,
            {
              signal: xh
            } = Bh;
          return bh.addEventListener("scroll", (() => {
            Oh.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: xh
          }), bh.addEventListener("pointercancel", (() => {
            Oh.current.swiped = !0
          }), {
            signal: xh
          }), window.addEventListener("pointerup", (() => {
            Oh.current.swiped = !1
          }), {
            signal: xh
          }), () => {
            Bh.abort()
          }
        }), [hh]);
        const vh = (0, xh.useCallback)((hh => {
            var bh;
            null !== (bh = Vh.current) && void 0 !== bh && bh.dragging() && hh.cancelable && hh.preventDefault()
          }), []),
          Zh = (0, xh.useCallback)((hh => {
            null === hh || void 0 === hh || hh.addEventListener("touchmove", vh, {
              passive: !1
            })
          }), [vh]);
        return {
          press: (0, xh.useCallback)(((bh, xh, kh) => {
            if (!bh.isPrimary || null !== Vh.current) return;
            if (Oh.current.swiped && performance.now() - Oh.current.lastScrollAt < db) return;
            const Zh = Sb(bh, xh, kh, hh.current, vh, (() => Bh.current), (() => {
              Vh.current === Zh && (Vh.current = null)
            }));
            Vh.current = Zh
          }), [hh, vh]),
          cancel: kh,
          scrollBlocker: Zh
        }
      }(Bh, {
        pickUp: kh,
        over: (bh, Bh) => {
          vh(null !== Bh && null !== Wb(hh, bh, Bh) ? Bh : null)
        },
        drop: (Bh, xh) => {
          const Vh = null === xh ? null : Wb(hh, Bh, xh);
          oh(), null !== Vh && (null === bh || void 0 === bh || bh(Vh))
        },
        cancel: oh
      }), Th = hh.join("\n"), {
        cancel: Hh
      } = Wh;
      (0, xh.useEffect)((() => {
        Hh(), clearTimeout(nh.current), kh(null), vh(null)
      }), [Th, Hh]);
      const th = bh => null === Vh ? null : Wb(hh, Vh, bh),
        fh = hh => ({
          [mb]: Qb(hh),
          onDragOver: bh => {
            bh.currentTarget.contains(bh.target) && (bh.stopPropagation(), null !== th(hh) ? (bh.preventDefault(), bh.dataTransfer.dropEffect = "move", vh(hh)) : vh(null))
          },
          onDragLeave: bh => {
            (function(hh) {
              const {
                relatedTarget: bh,
                currentTarget: Bh,
                clientX: xh,
                clientY: Vh
              } = hh;
              if (bh instanceof Node) return !Bh.contains(bh);
              const kh = Bh.getBoundingClientRect();
              return xh < kh.left || xh >= kh.right || Vh < kh.top || Vh >= kh.bottom
            })(bh) && vh((bh => bh === hh ? null : bh))
          },
          onDrop: Bh => {
            Bh.preventDefault(), Bh.stopPropagation();
            const xh = th(hh);
            oh(), null !== xh && (null === bh || void 0 === bh || bh(xh))
          }
        }),
        {
          press: Xh,
          scrollBlocker: Kh
        } = Wh,
        mh = (0, xh.useCallback)((hh => ({
          ref: Kh,
          draggable: Zh,
          onPointerDown: bh => {
            Rh("mouse" === bh.pointerType), "mouse" !== bh.pointerType && Xh(bh.nativeEvent, bh.currentTarget, hh)
          },
          onDragStart: bh => {
            ! function(hh) {
              hh.dataTransfer.effectAllowed = "move", hh.dataTransfer.setData("text/plain", "")
            }(bh), clearTimeout(nh.current), nh.current = setTimeout((() => {
              kh(hh)
            }))
          },
          onDragEnd: oh
        })), [Kh, Zh, Xh, oh]),
        wh = (0, xh.useMemo)((() => {
          const hh = new WeakMap;
          return bh => {
            let Bh = hh.get(bh);
            return void 0 === Bh && (Bh = mh({
              from: "shelf",
              badge: bh
            }), hh.set(bh, Bh)), Bh
          }
        }), [mh]);
      return {
        shelfBadge: hh => null !== bh && null !== hh.face.unlockedAt ? wh(hh) : void 0,
        slot: (hh, Bh) => ({
          props: null === bh ? {} : {
            ...Bh ? mh({
              from: "showcase",
              index: hh
            }) : {},
            ...fh(hh)
          },
          dragged: "showcase" === (null === Vh || void 0 === Vh ? void 0 : Vh.from) && Vh.index === hh,
          target: null !== th(hh),
          over: Oh === hh
        }),
        row: () => null === bh ? {} : {
          [mb]: Qb("row"),
          onDragOver: hh => {
            hh.stopPropagation(), vh(null)
          },
          onDrop: hh => {
            hh.stopPropagation()
          }
        },
        off: () => null === bh ? {} : fh("off")
      }
    }
    const Nb = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      gb = .6,
      Fb = 120,
      sb = "creatorGames";

    function qb(hh, bh) {
      return bh.offsetHeight + (parseFloat(getComputedStyle(hh).rowGap) || 0)
    }

    function zb(hh) {
      let {
        snapshot: bh,
        context: Bh,
        openOnKey: kh = null,
        tabsInMenuBar: Hh
      } = hh;
      const {
        t: th
      } = (0, Rh.D)(), [fh, Xh] = (0, xh.useState)(null), Kh = (0, xh.useRef)(null), mh = (0, xh.useRef)(null), wh = (0, xh.useRef)(null), lh = (0, xh.useRef)(null), Ch = (0, xh.useRef)(null), ih = (0, xh.useRef)(null), Yh = (0, gh.u)(bh.shown.sets), Qh = (0, xh.useMemo)((() => (0, Th.q)(bh, Yh)), [bh, Yh]), Lh = Qh.map((hh => hh.scope)).join(), ph = void 0 === bh.otherPlayer || null !== Bh.saveShowcase, Ih = function(hh, bh) {
        const [Bh, Vh] = (0, xh.useState)(null), kh = bh && !1 !== Bh, {
          cabinet: Oh,
          column: vh,
          showcase: Zh,
          shelves: Rh
        } = hh;
        (0, xh.useLayoutEffect)((() => {
          const hh = Oh.current,
            bh = vh.current,
            Bh = Zh.current;
          if (null === hh || null === bh || null === Bh) return;
          const xh = () => {
            const xh = window.matchMedia(Nb).matches ? hh.clientHeight * gb : 0;
            Vh(bh.clientHeight - xh - qb(bh, Bh) >= Fb)
          };
          xh();
          const kh = new ResizeObserver(xh);
          return kh.observe(bh), kh.observe(Bh), () => {
            kh.disconnect()
          }
        }), [Oh, vh, Zh, kh]);
        const nh = (0, xh.useRef)(null);
        return (0, xh.useLayoutEffect)((() => {
          if (null === Bh) return;
          const hh = nh.current;
          if (nh.current = kh, !1 !== hh || !kh) return;
          const bh = vh.current,
            xh = Zh.current,
            Vh = Rh.current,
            Oh = null === Vh || void 0 === Vh ? void 0 : Vh.querySelector(".AchievementCabinetBadge.Picked");
          if (bh && xh && Vh && Oh) {
            const hh = Oh.getBoundingClientRect(),
              Bh = Vh.getBoundingClientRect().top - hh.top;
            Bh > 0 && Bh < qb(bh, xh) + hh.height && (Vh.scrollTop -= Bh)
          }
        }), [vh, Zh, Rh, kh, Bh]), kh
      }({
        cabinet: Ch,
        column: wh,
        showcase: lh,
        shelves: Kh
      }, ph && bh.showcase.length > 0), Jh = (0, xh.useMemo)((() => (0, gh.k)(bh, Yh)), [bh, Yh]), {
        after: Sh
      } = (0, oh.k)(Kh, "y", `${Lh}|${Ih}|${Jh.length>0}`), {
        saveShowcase: ah
      } = Bh, sh = (0, Fh.c)(), qh = ab(bh.showcase, ah && !sh ? hh => {
        ah(hh).catch((hh => {
          console.warn("Couldn't save the achievement showcase", hh)
        }))
      } : null, Kh), ch = (0, xh.useMemo)((() => Qh.map((hh => ({
        set: hh,
        badges: (0, Th.y)(bh, hh, Yh),
        summary: (0, Ah.y)(bh, hh, Yh),
        retiresAtMs: (0, gh.q)(hh)
      })))), [bh, Qh, Yh]), jh = (0, xh.useMemo)((() => [...ch, ...Jh].flatMap((hh => hh.badges))), [ch, Jh]), [eh] = (0, xh.useState)((() => null !== kh && (0, Th.k)(jh, kh) ? kh : null)), [Gh, yh] = (0, xh.useState)((() => {
        const hh = null === eh ? null : (0, Th.k)(jh, eh);
        return null === eh || null === hh || hh.face.key === eh ? null : {
          badgeKey: hh.key,
          tierKey: eh
        }
      })), [Ph, rh] = (0, xh.useState)(null !== eh), [Uh, hb] = (0, xh.useState)((() => ({
        withRecord: bh.hasRecord,
        key: null !== eh && void 0 !== eh ? eh : (0, Th.t)(bh, ch[0].badges)
      })));
      !Uh.withRecord && bh.hasRecord && hb({
        withRecord: !0,
        key: null !== eh && void 0 !== eh ? eh : (0, Th.t)(bh, ch[0].badges)
      }), (0, xh.useEffect)((() => {
        if (null === eh) return;
        const hh = requestAnimationFrame((() => {
          var hh;
          const bh = null === (hh = Kh.current) || void 0 === hh ? void 0 : hh.querySelector(".AchievementCabinetBadge.Picked");
          null === bh || void 0 === bh || bh.scrollIntoView({
            block: window.matchMedia(Nb).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(hh)
        }
      }), []);
      const Bb = nb(Kh, mh, Nb),
        Vb = Bb.release,
        kb = null !== fh && void 0 !== fh ? fh : Uh.key,
        Ob = null === kb ? null : (0, Th.k)(jh, kb),
        vb = (0, xh.useCallback)(((hh, bh) => {
          Vb(), Xh(hh), yh(null), rh(!0), null !== bh && window.matchMedia(Nb).matches && requestAnimationFrame((() => {
            bh.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [Vb]),
        Zb = ch.map((hh => {
          let {
            set: bh,
            summary: Bh
          } = hh;
          return {
            value: bh.scope,
            icon: Bh.mastered ? "crown" : bh.scope === vh.qb ? "user" : "gamepad",
            label: (0, zh.t)(th, bh.scope)
          }
        }));
      (0, xb.f)(bh).length > 0 && Zb.push({
        value: sb,
        icon: "hammer",
        label: th("achievements:creatorGames")
      });
      const Rb = (0, Wh.c)({
          pages: Zb.map((hh => hh.value)),
          bodyRef: Kh,
          innerRef: mh,
          tabsRef: ih,
          mountedCount: Zb.length,
          lastMounted: null
        }),
        ob = hh => {
          if (hh !== sb) {
            var bh, Bh;
            const xh = ch.find((bh => bh.set.scope === hh)).badges,
              Vh = null !== (bh = (0, Th.r)(xh)) && void 0 !== bh ? bh : null === (Bh = xh[0]) || void 0 === Bh ? void 0 : Bh.key;
            Vh && (Xh(Vh), yh(null))
          }
          Vb(), (0, Vh.flushSync)((() => {
            rh(!1)
          })), Rb.jumpTo(hh)
        },
        Wb = ph && (0, dh.jsxs)("div", {
          ...qh.row(),
          ref: lh,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Zh.d
          }, ((hh, Bh) => {
            const xh = Bh < bh.showcase.length ? (0, Ah.j)(bh, bh.showcase[Bh]) : null,
              Vh = qh.slot(Bh, null !== xh),
              kh = {
                ...Vh.props,
                className: Oh()("AchievementCabinetShowcaseSlot", {
                  Dragged: Vh.dragged,
                  DropTarget: Vh.target,
                  DropOver: Vh.over
                })
              };
            return xh ? (0, dh.jsx)("button", {
              ...kh,
              type: "button",
              onClick: hh => {
                vb(xh.key, Ih ? null : hh.currentTarget)
              },
              children: (0, dh.jsx)(Nh.e, {
                scope: xh.scope,
                id: xh.id,
                locked: !1
              })
            }, Bh) : (0, dh.jsx)("span", {
              ...kh
            }, Bh)
          })), (0, dh.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: th("achievements:showcaseLabel")
          })]
        });
      return (0, dh.jsxs)("div", {
        ref: Ch,
        className: Oh()("AchievementCabinetView", {
          SheetOpen: Ph && null !== Ob
        }),
        children: [!Hh && (0, dh.jsx)(bb, {
          tabs: Zb,
          onPick: ob
        }), (0, dh.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, dh.jsxs)("div", {
            ...qh.off(),
            ref: wh,
            className: "AchievementCabinetShelvesColumn",
            children: [Ih && Wb, (0, dh.jsx)("div", {
              ...Rb.scrollerProps,
              onScroll: () => {
                Bb.onShelvesScroll(), Rb.scrollerProps.onScroll()
              },
              ref: Kh,
              className: Oh()("AchievementCabinetShelves", {
                MoreBelow: Sh
              }),
              children: (0, dh.jsxs)("div", {
                ref: mh,
                className: "AchievementCabinetShelvesInner",
                children: [Hh && (0, dh.jsx)(nh.d, {
                  tabs: Zb,
                  value: Rb.lit,
                  ariaLabel: th("achievementsTab:name"),
                  reselectable: !0,
                  onChange: ob,
                  rowRef: ih
                }), !Ih && Wb, ch.map((hh => {
                  let {
                    set: xh,
                    badges: Vh,
                    summary: kh,
                    retiresAtMs: Oh
                  } = hh;
                  return (0, dh.jsx)(Mh, {
                    snapshot: bh,
                    set: xh,
                    badges: Vh,
                    summary: kh,
                    retiresAtMs: Oh,
                    nowMs: Yh,
                    rarities: Bh.rarities,
                    picked: Ob,
                    onPick: vb,
                    dragProps: qh.shelfBadge,
                    sectionRef: Rb.sectionRef(xh.scope)
                  }, xh.scope)
                })), Jh.length > 0 && (0, dh.jsx)(Eh, {
                  groups: Jh,
                  rarities: Bh.rarities,
                  picked: Ob,
                  onPick: vb,
                  dragProps: qh.shelfBadge
                }), (0, dh.jsx)("div", {
                  ref: Rb.sectionRef(sb),
                  children: (0, dh.jsx)(uh.e, {
                    snapshot: bh
                  })
                }), (0, dh.jsx)("div", {
                  ref: Bb.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Ob && (0, dh.jsx)(Dh, {
            badge: Ob,
            snapshot: bh,
            context: Bh,
            shownKey: (null === Gh || void 0 === Gh ? void 0 : Gh.badgeKey) === Ob.key ? Gh.tierKey : null,
            onShowTier: hh => {
              yh({
                badgeKey: Ob.key,
                tierKey: hh
              })
            },
            onClose: () => {
              Bb.closing(), rh(!1)
            },
            nowMs: Yh
          }, Ob.key)]
        })]
      })
    }
  },
  44996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      d: () => nh,
      h: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1467),
      kh = Bh(1924),
      Oh = Bh(44920),
      vh = Bh(42561),
      Zh = Bh(1364);

    function Rh(hh) {
      const [bh, Bh] = (0, xh.useState)(null), [Vh, kh] = (0, xh.useState)(null);
      return {
        claiming: bh === hh,
        failed: Vh === hh,
        send: bh => {
          Bh(hh), kh(null), bh().catch((bh => {
            console.warn("Couldn't claim achievements", bh), kh(hh)
          })).finally((() => {
            Bh((bh => bh === hh ? null : bh))
          }))
        }
      }
    }

    function nh(hh) {
      let {
        badge: bh,
        claims: Bh,
        className: xh,
        failedClassName: nh
      } = hh;
      const {
        t: oh,
        selectedLanguage: Wh
      } = (0, Vh.D)(), Th = Rh(bh.key), Hh = (0, Oh.n)(bh);
      return Hh ? Hh.here ? (0, Zh.jsxs)(Zh.Fragment, {
        children: [(0, Zh.jsx)(kh.l, {
          className: xh,
          disabled: Th.claiming,
          onClick: () => {
            Th.send((() => Bh.claim(Hh.keys)))
          },
          children: [oh("achievements:claim"), ...(0, vh.C)(oh, Wh.code, Hh.xp, Hh.rewards)].join(" \xb7 ")
        }), Th.failed && (0, Zh.jsx)("span", {
          className: nh,
          children: oh("achievements:claimFailed")
        })]
      }) : (0, Zh.jsx)(kh.l, {
        className: xh,
        disabled: !0,
        children: oh("achievements:claimIn", {
          game: (0, vh.t)(oh, bh.face.scope)
        })
      }) : null
    }

    function oh(hh) {
      let {
        snapshot: bh,
        claims: Bh,
        className: xh,
        failedClassName: Oh
      } = hh;
      const {
        t: vh,
        selectedLanguage: nh
      } = (0, Vh.D)(), oh = Rh("all"), Wh = bh.claimable.length;
      return 0 === Wh ? null : (0, Zh.jsxs)(Zh.Fragment, {
        children: [(0, Zh.jsx)(kh.l, {
          className: xh,
          disabled: oh.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Wh)
          },
          onClick: () => {
            oh.send(Bh.claimAll)
          },
          children: vh("achievements:claimAll", {
            count: Wh.toLocaleString(nh.code)
          })
        }), oh.failed && (0, Zh.jsx)("span", {
          className: Oh,
          children: vh("achievements:claimFailed")
        })]
      })
    }
  },
  45009: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th,
      i: () => Th
    });
    Bh(44905);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1546),
      Zh = Bh(42527),
      Rh = Bh(44902),
      nh = Bh(42561),
      oh = Bh(45012),
      Wh = Bh(1364);

    function Th() {
      const {
        t: hh
      } = (0, Oh.D)();
      return (0, Wh.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: hh("achievements:unverifiedHint"),
        children: hh("achievements:unverified")
      })
    }

    function Hh(hh) {
      let {
        snapshot: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Oh.D)(), Vh = xh.code, vh = (0, oh.f)(bh);
      return (0, Wh.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Wh.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === vh.length ? Bh("achievements:creatorGamesEmpty") : Bh((0, nh.O)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), vh.map((hh => (0, Wh.jsxs)("section", {
          className: kh()("AchievementCreatorGame", {
            Current: hh.current
          }),
          children: [(0, Wh.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Wh.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: hh.name
            }), (0, Wh.jsx)(Th, {}), (0, Wh.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === hh.total ? Bh("achievements:creatorUnlockedCount", {
                count: hh.unlocked.toLocaleString(Vh)
              }) : Bh("achievements:unlockedCount", {
                unlocked: hh.unlocked.toLocaleString(Vh),
                total: hh.total.toLocaleString(Vh)
              })
            })]
          }), hh.achievements.map((hh => (0, Wh.jsx)(fh, {
            view: hh
          }, hh.key)))]
        }, hh.scope)))]
      })
    }
    const th = (0, xh.memo)((function(hh) {
      let {
        snapshot: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)();
      return 0 === (0, oh.f)(bh).length ? null : (0, Wh.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Wh.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Bh("achievements:creatorGames")
        }), (0, Wh.jsx)(Hh, {
          snapshot: bh
        })]
      })
    }));

    function fh(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Oh.D)(), Vh = null === bh.unlockedAt;
      return (0, Wh.jsxs)(vh.c, {
        level: 2,
        surface: Vh ? "panel" : "card",
        className: kh()("AchievementRow", {
          Locked: Vh
        }),
        children: [(0, Wh.jsx)(Zh.e, {
          className: "AchievementRowIcon",
          scope: bh.scope,
          id: bh.id,
          locked: Vh
        }), (0, Wh.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Wh.jsx)("span", {
            className: "AchievementRowTitle",
            children: bh.title
          }), (0, Wh.jsx)("span", {
            className: "AchievementRowDescription",
            children: bh.description
          }), (0, Wh.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [bh.progress && (0, Wh.jsx)(Rh.e, {
              value: bh.progress.value,
              target: bh.progress.target
            }), null !== bh.unlockedAt && (0, Wh.jsx)("span", {
              children: Bh("achievements:unlockedOn", {
                date: (0, nh.b)(xh.code, bh.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44951: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(42090),
      Oh = Bh(1467),
      vh = Bh(1835),
      Zh = Bh(42561),
      Rh = Bh(1364);

    function nh(hh) {
      let {
        level: bh,
        totalXp: Bh,
        wide: xh = !1
      } = hh;
      const {
        t: nh,
        selectedLanguage: oh
      } = (0, Oh.D)();
      if (!kh.c) return null;
      const Wh = oh.code,
        Th = (0, Zh.M)(nh, Wh, bh);
      let Hh;
      return xh ? Hh = Th : void 0 !== Bh && (Hh = nh("achievements:xp", {
        xp: Bh.toLocaleString(Wh)
      })), (0, Rh.jsxs)("div", {
        className: Vh()("AchievementLevelChip", {
          Wide: xh
        }),
        title: Th,
        children: [(0, Rh.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, kh.f)(bh.level)
          },
          children: [(0, Rh.jsx)(vh.b, {
            name: "trophy"
          }), nh("achievements:accountLevel", {
            level: bh.level.toLocaleString(Wh)
          })]
        }), (xh || void 0 !== Hh) && (0, Rh.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [xh && (0, Rh.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Rh.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * bh.xpIntoLevel / bh.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Hh && (0, Rh.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Hh
          })]
        })]
      })
    }
  },
  44953: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    const xh = 64;
    var Vh = Bh(1965),
      kh = Bh(1391),
      Oh = Bh(5160),
      vh = Bh(42568);
    async function Zh(hh) {
      const bh = await kh.userContextManager.getCurrentUserContext(),
        Bh = [];
      try {
        for (let kh = 0; kh < hh.length; kh += xh) {
          const vh = {
              achKeys: hh.slice(kh, kh + xh)
            },
            Zh = await Vh.c.makeSocialApiRequest("/social/claim-achievements", bh, vh, {
              retries: 0
            });
          if (Bh.push(...Zh.achClaimed), Zh.achPass) {
            const {
              achPassSeasonId: hh,
              achPassXp: Bh,
              achPassGainedXp: xh
            } = Zh.achPass;
            Oh.c.noteClaimedXp(bh, hh, Bh, xh)
          }
        }
      } finally {
        (0, vh.invalidatePlayerAchievements)()
      }
      return Bh
    }
  },
  44966: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      c: () => nh
    });
    var xh = Bh(52),
      Vh = Bh(1965),
      kh = Bh(1391),
      Oh = Bh(42568);
    let vh = 0;
    const Zh = new Set;

    function Rh(hh) {
      vh = hh;
      for (const bh of Zh) bh()
    }

    function nh() {
      const [hh, bh] = (0, xh.useState)(vh > 0);
      return (0, xh.useEffect)((() => {
        const hh = () => {
          bh(vh > 0)
        };
        return hh(), Zh.add(hh), () => {
          Zh.delete(hh)
        }
      }), []), hh
    }
    async function oh(hh) {
      Rh(vh + 1);
      try {
        const bh = {
            achKeys: [...hh]
          },
          Bh = await Vh.c.makeSocialApiRequest("/social/set-achievement-showcase", await kh.userContextManager.getCurrentUserContext(), bh, {
            retries: 0
          });
        return (0, Oh.invalidatePlayerAchievements)(), Bh.achShowcase
      } finally {
        Rh(vh - 1)
      }
    }
  },
  45012: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      f: () => kh
    });
    var xh = Bh(5049);

    function Vh(hh, bh) {
      let Bh = 0;
      for (const kh in hh.unlocks) {
        var Vh;
        (null === (Vh = (0, xh.q)(kh)) || void 0 === Vh ? void 0 : Vh.scope) === bh && Bh++
      }
      return Bh
    }

    function kh(hh) {
      const {
        creatorSet: bh
      } = hh, Bh = [];
      if (bh) {
        const {
          scope: kh,
          name: Oh
        } = bh.game, vh = bh.achievements.map((bh => {
          const Bh = (0, xh.i)(kh, bh.id),
            Vh = Object.hasOwn(hh.unlocks, Bh) ? hh.unlocks[Bh] : null,
            Oh = Object.hasOwn(hh.counters, Bh) ? hh.counters[Bh] : 0;
          return {
            key: Bh,
            scope: kh,
            id: bh.id,
            title: bh.title,
            description: bh.description,
            unlockedAt: Vh,
            progress: null === Vh && void 0 !== bh.target ? {
              value: Math.min(Oh, bh.target),
              target: bh.target
            } : null
          }
        }));
        Bh.push({
          scope: kh,
          name: Oh,
          current: !0,
          unlocked: Vh(hh, kh),
          total: vh.length,
          achievements: [...vh.filter((hh => null !== hh.unlockedAt)), ...vh.filter((hh => null === hh.unlockedAt))]
        })
      }
      for (const xh of hh.creatorGames) xh.scope !== (null === bh || void 0 === bh ? void 0 : bh.game.scope) && Bh.push({
        scope: xh.scope,
        name: xh.name,
        current: !1,
        unlocked: Vh(hh, xh.scope),
        total: null,
        achievements: []
      });
      return Bh
    }

    function Oh(hh, bh) {
      const Bh = (0, xh.q)(bh);
      if (!Bh || !(0, xh.m)(Bh.scope)) return null;
      const [Vh] = kh(hh), Oh = null !== Vh && void 0 !== Vh && Vh.current && Vh.scope === Bh.scope ? Vh.achievements.find((hh => hh.key === bh)) : void 0;
      return Oh ? {
        ...Oh,
        gameName: Vh.name
      } : null
    }
  },
  45002: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      f: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(1965),
      kh = Bh(1388);
    const Oh = 6e4;
    let vh = null;

    function Zh() {
      const {
        userContext: hh,
        isUserContextUpdating: bh
      } = (0, kh.e)(), [Bh, Zh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        if (bh) return;
        let Bh = !0;
        return Zh(null),
          function(hh, bh) {
            var Bh;
            if ((null === (Bh = vh) || void 0 === Bh ? void 0 : Bh.userContext) === hh && bh - vh.requestedAtMs < Oh) return vh.response;
            const xh = Vh.c.makeSocialApiRequest("/social/get-friends-achievements", hh, {}),
              kh = {
                userContext: hh,
                response: xh,
                requestedAtMs: bh
              };
            return vh = kh, xh.catch((() => {
              vh === kh && (vh = null)
            })), xh
          }(hh, Date.now()).then((hh => {
            Bh && null !== hh.achHeld && Zh(hh)
          })).catch((hh => {
            console.error("Failed to load friends' achievements", hh)
          })), () => {
            Bh = !1
          }
      }), [bh, hh]), Bh
    }
    let Rh = null;

    function nh(hh, bh) {
      if (Rh) return Rh(bh);
      const Bh = {
        achKey: bh
      };
      return Vh.c.makeSocialApiRequest("/social/get-achievement-friends", hh, Bh).then((hh => hh.achFriends))
    }
  },
  44958: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      d: () => oh,
      g: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(42542),
      kh = Bh(44869),
      Oh = Bh(44953),
      vh = Bh(44966),
      Zh = Bh(44923),
      Rh = Bh(44969);
    const nh = {
        saveShowcase: vh.b,
        claim: Oh.e
      },
      oh = {
        achAll: !0
      };

    function Wh(hh, bh) {
      const [Bh, Oh] = (0, xh.useState)(null), vh = (0, xh.useRef)(hh);
      (0, xh.useEffect)((() => {
        vh.current = hh
      }), [hh]);
      const nh = (0, Rh.d)(),
        oh = (0, xh.useMemo)((() => {
          var bh;
          if (null === hh || void 0 === hh || !hh.achView || !hh.achAll) return null;
          const xh = (null === Bh || void 0 === Bh ? void 0 : Bh.over) === hh ? Bh : null,
            Oh = null === (bh = hh.achOwnClaimable) || void 0 === bh ? void 0 : bh.filter((hh => !(null !== xh && void 0 !== xh && xh.claimed.includes(hh))));
          let vh;
          if (Oh && hh.achOwnAll) vh = function(hh, bh, Bh, xh) {
            var Oh;
            const vh = {
              ...bh.achClaims
            };
            for (const Vh of Object.keys(bh.achUnlocks)) Object.hasOwn(vh, Vh) || Bh.includes(Vh) || (vh[Vh] = 0);
            return (0, kh.e)({
              hasRecord: (null !== (Oh = hh.achView.achXp) && void 0 !== Oh ? Oh : 0) > 0 || Object.keys(bh.achUnlocks).length > 0,
              releasedScopes: hh.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: bh.achUnlocks,
              claims: vh,
              counters: bh.achCounters,
              showcase: hh.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Vh.e, xh)
          }(hh, hh.achOwnAll, Oh, nh);
          else {
            const bh = (0, Zh.c)(hh.achView, hh.achAll, hh.achReleasedScopes);
            vh = Oh ? function(hh, bh, Bh) {
              const xh = {
                ...hh.claims
              };
              for (const Vh of bh) delete xh[Vh];
              const kh = bh.filter((hh => Vh.e.givesClaimAt(hh, Bh))),
                Oh = kh.filter((hh => Vh.e.isClaimableIn(hh, [])));
              return {
                ...hh,
                hasRecord: hh.xp > 0 || Object.keys(hh.unlocks).length > 0,
                claims: xh,
                unclaimed: kh,
                claimable: Oh
              }
            }(bh, Oh, nh) : bh
          }
          return null !== xh && void 0 !== xh && xh.showcase ? {
            ...vh,
            showcase: xh.showcase
          } : vh
        }), [hh, Bh, nh]);
      if (!bh) return {
        snapshot: oh,
        saveShowcase: null,
        claims: null
      };
      const Wh = hh => {
          const bh = vh.current;
          bh && Oh((Bh => hh((null === Bh || void 0 === Bh ? void 0 : Bh.over) === bh ? Bh : {
            over: bh,
            showcase: null,
            claimed: []
          })))
        },
        Th = async hh => {
          if (hh.length > 0) {
            const Bh = await bh.claim(hh);
            Wh((hh => ({
              ...hh,
              claimed: [...hh.claimed, ...Bh]
            })))
          }
        };
      return {
        snapshot: oh,
        saveShowcase: async hh => {
          const Bh = await bh.saveShowcase(hh);
          Wh((hh => ({
            ...hh,
            showcase: Bh
          })))
        },
        claims: {
          claim: Th,
          claimAll: () => {
            var hh;
            return Th(null !== (hh = null === oh || void 0 === oh ? void 0 : oh.claimable) && void 0 !== hh ? hh : [])
          }
        }
      }
    }
  },
  44969: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(44898),
      kh = Bh(5157);

    function Oh() {
      const [hh, bh] = (0, xh.useState)(kh.C);
      return (0, xh.useEffect)((() => (0, Vh.e)((() => {
        bh((0, kh.C)())
      }))), []), hh
    }
  },
  44987: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh) {
      let {
        pages: bh,
        bodyRef: Bh,
        innerRef: Vh,
        tabsRef: kh,
        mountedCount: Oh,
        lastMounted: vh,
        placeFocused: Zh
      } = hh;
      const Rh = (0, xh.useRef)(new Map),
        [nh, oh] = (0, xh.useState)(null),
        Wh = (0, xh.useRef)(nh),
        Th = (0, xh.useRef)(0),
        [Hh, th] = (0, xh.useState)(bh[0]),
        fh = null !== nh && void 0 !== nh ? nh : bh.includes(Hh) ? Hh : bh[0],
        Xh = (0, xh.useRef)(Zh);
      Xh.current = Zh;
      const Kh = hh => {
          Wh.current = hh, oh(hh)
        },
        mh = hh => {
          var bh;
          const xh = Bh.current,
            Vh = Rh.current.get(hh);
          void 0 !== Vh && (!0 !== (null === (bh = Xh.current) || void 0 === bh ? void 0 : bh.call(Xh, Vh)) && (null === Vh.previousElementSibling ? xh.scrollTop = 0 : Vh.scrollIntoView({
            block: "start"
          })), Th.current = xh.scrollTop)
        },
        wh = () => {
          null !== Wh.current && mh(Wh.current)
        },
        lh = () => {
          const hh = Bh.current,
            xh = hh.getBoundingClientRect().top,
            Vh = bh.map((hh => {
              var bh, Bh;
              return (null !== (bh = null === (Bh = Rh.current.get(hh)) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect().top) && void 0 !== bh ? bh : 1 / 0) - xh
            })),
            kh = null === vh && hh.scrollTop + hh.clientHeight >= hh.scrollHeight - 1;
          th(bh[function(hh, bh) {
            if (bh) return hh.length - 1;
            const Bh = hh.findLastIndex((hh => hh <= 1));
            return Math.max(0, Bh)
          }(Vh, kh)])
        },
        Ch = () => {
          null !== Wh.current && (Kh(null), lh())
        };
      (0, xh.useLayoutEffect)((() => {
        null === Wh.current || bh.includes(Wh.current) || Ch()
      })), (0, xh.useLayoutEffect)((() => {
        const hh = Wh.current;
        null !== hh && (null === vh || bh.indexOf(vh) < bh.indexOf(hh)) && mh(hh)
      }), [Oh]), (0, xh.useEffect)((() => {
        const hh = new ResizeObserver(wh);
        return hh.observe(Bh.current), hh.observe(Vh.current), () => {
          hh.disconnect()
        }
      }), []);
      const ih = (0, xh.useRef)(new Map);
      return {
        lit: fh,
        held: nh,
        jumpTo: hh => {
          Kh(hh), mh(hh)
        },
        placeHeld: wh,
        sectionRef: hh => {
          let bh = ih.current.get(hh);
          return void 0 === bh && (bh = bh => {
            bh ? Rh.current.set(hh, bh) : Rh.current.delete(hh)
          }, ih.current.set(hh, bh)), bh
        },
        scrollerProps: {
          onScroll: () => {
            null === Wh.current ? lh() : Math.abs(Bh.current.scrollTop - Th.current) > 1 && Ch()
          },
          onClick: hh => {
            var bh;
            null !== (bh = kh.current) && void 0 !== bh && bh.contains(hh.target) || Ch()
          },
          onFocus: hh => {
            var bh;
            const Bh = null === Wh.current ? null : Rh.current.get(Wh.current);
            !Bh || Bh.contains(hh.target) || null !== (bh = kh.current) && void 0 !== bh && bh.contains(hh.target) || Ch()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);