export const id = 182;
export const ids = [182];
export const modules = {
  10257: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => Gi
    });
    var ei = Ui(5259),
      Ri = Ui(4054),
      Wi = Ui(5516),
      mi = Ui(1366);

    function li(ii) {
      let {
        item: ui
      } = ii;
      if ("giftVoucher" === ui.kind) {
        const ii = (0, ei.c)(ui.pack);
        return null === ii ? null : (0, mi.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ii,
          alt: "",
          draggable: !1
        })
      }
      const Ui = function(ii) {
        switch (ii.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ii.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ii.currency, amount: ii.amount
            };
          default:
            return null
        }
      }(ui);
      return null === Ui ? null : (0, mi.jsx)(Wi.d, {
        reward: Ui
      })
    }

    function Gi(ii, ui) {
      switch (ii.kind) {
        case "giftVoucher":
          return {
            title: (0, Ri.k)(ii.pack), detail: ui("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: ui("metaInventory:xpBoostTitle", {
              multiplier: ii.multiplier
            }), detail: ui("metaInventory:xpBoostDetail", {
              minutes: ii.minutes
            })
          };
        case "gameGold":
          return {
            title: ui(`metaInventory:goldTitle_${ii.currency}`, {
              amount: ii.amount
            }), detail: ui(`metaInventory:goldArrives_${ii.currency}`)
          }
      }
    }
  },
  10263: (ii, ui, Ui) => {
    function ei(ii) {
      switch (ii.kind) {
        case "giftVoucher":
          return `voucher:${ii.pack}`;
        case "xpBoost":
          return `boost:${ii.multiplier}:${ii.minutes}`;
        case "gameGold":
          return `gold:${ii.currency}:${ii.amount}`
      }
    }

    function Ri(ii) {
      const ui = new Map;
      for (const Ri of ii) {
        var Ui;
        const ii = ei(Ri);
        ui.set(ii, [...null !== (Ui = ui.get(ii)) && void 0 !== Ui ? Ui : [], Ri])
      }
      return [...ui.entries()].map((ii => {
        let [ui, Ui] = ii;
        return {
          key: ui,
          items: [...Ui].sort(((ii, ui) => {
            var Ui, ei;
            return (null !== (Ui = ii.expiresAt) && void 0 !== Ui ? Ui : 1 / 0) - (null !== (ei = ui.expiresAt) && void 0 !== ei ? ei : 1 / 0) || ii.createdAt - ui.createdAt
          }))
        }
      }))
    }
    Ui.d(ui, {
      e: () => Ri
    })
  },
  38965: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(1545),
      Wi = Ui(1470),
      mi = Ui(121),
      li = Ui(38974),
      Gi = Ui(1397),
      Ii = Ui(1939),
      vi = Ui(2304),
      Si = Ui(1845),
      Pi = Ui(1366);

    function Di(ii) {
      var ui;
      let {
        onRenamed: Ui,
        passEscape: Di = !1,
        autoFocus: Zi = !1
      } = ii;
      const {
        t: Xi
      } = (0, Wi.H)(), {
        userContext: Qi
      } = (0, Gi.d)(), [zi, Yi] = (0, ei.useState)(null !== (ui = Qi.getPlayerName()) && void 0 !== ui ? ui : ""), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(!1), Ti = (0, ei.useRef)(null), qi = (0, ei.useRef)(Ui);
      qi.current = Ui;
      const gi = (0, ei.useRef)(!0);

      function ri(ii) {
        ii !== zi && ((0, Ri.q)(ii) ? (ii = (0, Ri.s)(ii), si(Xi("homePage:nameCharacters"))) : si(null), Ti.current && (Ti.current.value = ii), Yi(ii))
      }
      return (0, ei.useEffect)((() => (gi.current = !0, () => {
        gi.current = !1
      })), []), (0, ei.useEffect)((() => {
        var ii;
        Yi(null !== (ii = Qi.getPlayerName()) && void 0 !== ii ? ii : "")
      }), [Qi]), (0, ei.useEffect)((() => {
        const ii = Ti.current;
        Zi && ii && (ii.focus(), ii.setSelectionRange(ii.value.length, ii.value.length))
      }), []), (0, Pi.jsxs)(Pi.Fragment, {
        children: [(0, Pi.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Pi.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [mi.featureFlags.canChangeName && (0, Pi.jsx)(vi.c, {
              className: "EnterName",
              placeholderText: Xi("homePage:enterName"),
              maxLength: Ri.k,
              defaultValue: zi,
              onValueChange: ii => {
                ri(ii)
              },
              forcedText: Oi || !mi.featureFlags.canChangeName ? zi : null,
              blurOnEnter: !0,
              passEscape: Di,
              domRef: Ti
            }), (0, Pi.jsx)(Ii.e, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                ri((0, Ri.h)())
              },
              children: (0, Pi.jsx)(Si.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !mi.featureFlags.canChangeName && (0, Pi.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Ri.e)(zi, !mi.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Pi.jsx)(Ii.e, {
            className: "ChooseNameButton",
            disabled: Oi || zi === Qi.getPlayerName(),
            onClick: () => {
              zi.length < Ri.m ? si(Xi("homePage:changeNameMinLengthError", {
                length: Ri.m
              })) : zi.length > Ri.k ? si(Xi("homePage:changeNameMaxLengthError", {
                length: Ri.k
              })) : (ti(!0), si(null), (0, li.l)(Qi, zi).then((ii => {
                var ui;
                "changed" === ii.outcome && (null === (ui = qi.current) || void 0 === ui || ui.call(qi, ii.name));
                gi.current && (ti(!1), "taken" === ii.outcome ? si(Xi("homePage:nameTaken")) : "refused" === ii.outcome ? si(ii.message) : "failed" === ii.outcome && si(Xi((0, li.i)(ii.failure))))
              })))
            },
            children: Xi("general:choose")
          })]
        }), di && (0, Pi.jsx)("div", {
          className: "ChooseAccNameError",
          children: di
        })]
      })
    }
  },
  38992: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      f: () => vi
    });
    var ei = Ui(1470),
      Ri = Ui(121),
      Wi = Ui(7500),
      mi = Ui(1397),
      li = Ui(1939),
      Gi = Ui(1845),
      Ii = Ui(1366);

    function vi(ii) {
      return Ri.featureFlags.useLogin && (null !== ii.loggedInInfo || ii.isLoggedIn())
    }

    function Si(ii) {
      let {
        className: ui
      } = ii;
      const {
        t: Ui
      } = (0, ei.H)(), {
        userContext: Ri
      } = (0, mi.d)();
      return vi(Ri) ? (0, Ii.jsxs)(li.N, {
        onClick: () => {
          (0, Wi.f)(Ri.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Ri.type
        },
        className: ui,
        children: [(0, Ii.jsx)(Gi.e, {
          name: "right-from-bracket"
        }), Ui("auth:signOut")]
      }) : null
    }
  },
  38960: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => PU
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(778),
      mi = Ui(2145),
      li = Ui(4823),
      Gi = Ui(4774),
      Ii = Ui(1390),
      vi = Ui(2140),
      Si = Ui(4836),
      Pi = Ui(10248),
      Di = Ui(1397),
      Zi = Ui(2579),
      Xi = Ui(764),
      Qi = Ui(1956),
      zi = Ui(4776),
      Yi = Ui(5203),
      di = Ui(7816),
      si = Ui(4056),
      Oi = Ui(1320),
      ti = Ui.n(Oi),
      Ti = Ui(1470),
      qi = Ui(1845),
      gi = Ui(1939),
      ri = Ui(1366);

    function ki(ii) {
      let {
        status: ui,
        shownName: Ui,
        onRetry: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ti.H)();
      return (0, ri.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, ri.jsx)(qi.e, {
          name: "face-dizzy"
        }), (0, ri.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === ui ? Ri("socialBar:playerNotFound", {
            playerName: Ui
          }) : Ri("playerProfile:loadFailed")
        }), "failed" === ui && (0, ri.jsx)(gi.e, {
          onClick: ei,
          children: Ri("general:tryAgain")
        })]
      })
    }
    var ji = Ui(10486),
      ni = Ui(7304),
      Vi = Ui(1996),
      Hi = Ui(10372);

    function Ei(ii, ui, Ui) {
      return Vi.d.setProfileVisibility(ii, ui, Ui)
    }
    var fi = Ui(10364),
      Ni = Ui(2650),
      yi = Ui(6875),
      Ki = Ui(121),
      ci = Ui(7315),
      oi = Ui(38965);

    function Fi(ii) {
      let {
        player: ui,
        isEditing: Ui,
        onEdit: ei,
        onClose: Ri,
        onRenamed: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ti.H)();
      if (Ui) return (0, ri.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, ri.jsx)(oi.b, {
          onRenamed: Wi,
          passEscape: !0,
          autoFocus: !0
        }), (0, ri.jsx)(gi.U, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Ri,
          children: mi("general:cancel")
        })]
      });
      const li = (0, ri.jsx)(Zi.b, {
        text: (0, Xi.s)(ui.ranks, ui.name, ui.nameColour)
      });
      return ei ? (0, ri.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: mi("playerProfile:changeName"),
        onClick: ei,
        children: [li, (0, ri.jsx)(qi.e, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, ri.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: li
      })
    }
    var xi = Ui(1329),
      ai = Ui(4359),
      Ai = Ui(38983),
      Mi = Ui(2209);

    function bi(ii) {
      let {
        previewRef: ui,
        onClosed: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Ti.H)(), {
        userContext: Wi
      } = (0, Di.d)(), mi = (0, xi.i)(), li = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => {
        var ii;
        const ei = li.current;
        !mi && ei && (li.current = null, null !== (ii = ui.current) && void 0 !== ii && ii.isReady() && ui.current.setAllCosmetics(Wi.getPlayerCosmetics()), ei.whenSaved().then((ii => {
          "saved" === ii ? Ui() : "failed" === ii && Mi.h.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [mi]), (0, ri.jsxs)(gi.e, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          li.current = (0, Ai.h)(), (0, ai.d)("profile")
        },
        children: [(0, ri.jsx)(qi.e, {
          name: "shirt"
        }), Ri("general:customize")]
      })
    }
    var Ji = Ui(2829),
      wi = Ui(2975),
      Bi = Ui(38992),
      Li = Ui(1557);

    function Ci(ii) {
      let {
        mode: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ti.H)(), [Ri, Wi] = (0, ei.useState)(!1);
      return "prominent" === ui ? (0, ri.jsxs)(Li.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, ri.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, ri.jsx)(qi.e, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Ui("socialBar:logInToSaveProgress")]
        }), (0, ri.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Ui("savePrompt:popupBodyNoMinutes")
        }), (0, ri.jsx)(wi.e, {
          showProgressUpdateMessage: !0
        }), (0, ri.jsx)(Bi.d, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, ri.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, ri.jsxs)(Li.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Ri,
          onClick: () => {
            Wi(!Ri)
          },
          children: [(0, ri.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, ri.jsx)(qi.e, {
              name: "user"
            })
          }), (0, ri.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, ri.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Ui("homePage:account")
            }), (0, ri.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Ui("quietSignOutOnly" === ui ? "auth:signOut" : Ki.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, ri.jsx)(qi.e, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Ri && (0, ri.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== ui && (0, ri.jsx)(wi.e, {
            showProgressUpdateMessage: !0
          }), (0, ri.jsx)(Bi.d, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var iu = Ui(424),
      uu = Ui(171);
    const Uu = (0, Ui(4733).d)() ? {
      Loader: (0, ei.lazy)((() => Promise.all([Ui.e(315), Ui.e(309), Ui.e(313), Ui.e(317), Ui.e(350), Ui.e(211)]).then((() => Ui(44446))))),
      prefetch: (ii, ui) => {
        Ui.e(316).then((() => Ui(42068))).then((Ui => {
          Ui.prefetchPlayerAchievements(ii, ui)
        })).catch((ii => {
          console.warn("Failed to prefetch a profile's achievements", ii)
        }))
      }
    } : null;
    var eu = Ui(7227);
    Ui(10240);
    var Ru = Ui(2013),
      Wu = Ui(6956),
      mu = Ui(10257),
      lu = Ui(10263),
      Gu = Ui(7824),
      Iu = Ui(5508);
    const vu = 6;

    function Su() {
      const {
        t: ii
      } = (0, Ti.H)(), {
        userContext: ui
      } = (0, Di.d)(), Ui = (0, Iu.B)(ui);
      if (null === Ui || 0 === Ui.items.length) return null;
      const ei = (0, lu.e)(Ui.items),
        Ri = function(ii) {
          return ii.items.filter((ii => ii.isNew)).length
        }(Ui) > 0;
      return (0, ri.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, ri.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, ri.jsx)(Wu.b, {}), ii("metaInventory:title")]
        }), (0, ri.jsxs)(Ru.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Gu.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, ri.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: ei.slice(0, vu).map((ii => (0, ri.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, ri.jsx)(mu.c, {
                item: ii.items[0]
              }), ii.items.length > 1 && (0, ri.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", ii.items.length]
              })]
            }, ii.key)))
          }), (0, ri.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Ri && (0, ri.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: ii("metaInventory:new")
            }), ii("metaInventory:seeAll"), (0, ri.jsx)(qi.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function Pu(ii) {
      let {
        icon: ui,
        label: Ui,
        value: ei,
        tone: Ri
      } = ii;
      return (0, ri.jsxs)(Li.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Ri}`,
        children: [(0, ri.jsx)(qi.e, {
          name: ui,
          className: "PlayerProfileStatIcon"
        }), (0, ri.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, ri.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Ui
          }), (0, ri.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: ei
          })]
        })]
      })
    }
    var Du = Ui(5438);

    function Zu(ii) {
      var ui;
      let {
        profile: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Ti.H)();
      let Wi = ei("homePage:profileUnknown");
      if (Ui.lastOnline) {
        const ii = (0, Ti.s)(Ri.code, "homePage:profileTimeAgo");
        Wi = ei("homePage:profileTimeAgo", {
          time: (0, uu.W)(ii, Ui.lastOnline, Date.now())
        })
      }
      let mi = ei("homePage:profileUnknown");
      Ui.accountCreatedAt && (mi = new Date(Ui.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const li = null !== (ui = Ui.matchesPlayed) && void 0 !== ui ? ui : 0;
      return (0, ri.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Ui.timePlayedHidden && (0, ri.jsx)(Pu, {
          tone: "indigo",
          icon: "hourglass",
          label: ei("homePage:profileTimePlayed"),
          value: (0, Du.c)(Ui.totalPlayMinutes)
        }), (0, ri.jsx)(Pu, {
          tone: "teal",
          icon: "wifi",
          label: ei("homePage:profileLastOnline"),
          value: Wi
        }), (0, ri.jsx)(Pu, {
          tone: "pink",
          icon: "calendar",
          label: ei("homePage:profileJoined"),
          value: mi
        }), li > 0 && (0, ri.jsx)(Pu, {
          tone: "orange",
          icon: "swords",
          label: ei("homePage:profileMatchesPlayed"),
          value: li.toLocaleString()
        })]
      })
    }
    var Xu = Ui(6801);

    function Qu(ii) {
      let {
        releasedGames: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ti.H)();
      return (0, ri.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, ri.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Ui("homePage:profileReleasedGames")
        }), 0 === ui.length && (0, ri.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Ui("homePage:profileNoReleasedGames")
        }), ui.length > 0 && (0, ri.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: ui.map((ii => (0, ri.jsx)(Xu.g, {
            source: {
              type: "preview",
              preview: ii
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, ii.schematicId)))
        })]
      })
    }
    var zu = Ui(38995),
      Yu = Ui(7233);
    var du = Ui(5583),
      su = Ui(1815),
      Ou = Ui(7306),
      tu = Ui(7312);

    function Tu(ii, ui, Ui) {
      const ei = [];
      for (let Ri = Ui - (0, Yu.t)(Ui); Ri + Yu.d > ui; Ri -= Yu.d) {
        const Wi = [];
        for (let ei = Ri; ei < Ri + Yu.d; ei++) Wi.push(ei < ui || ei > Ui ? null : {
          day: ei,
          played: ii.has(ei)
        });
        ei.push({
          start: Ri,
          days: Wi
        })
      }
      return ei
    }
    const qu = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function hu(ii) {
      return ii instanceof HTMLElement && void 0 !== ii.dataset.day ? {
        element: ii,
        day: Number(ii.dataset.day)
      } : null
    }
    const gu = (0, ei.memo)((function(ii) {
        var ui, Ui, Ri, Wi;
        let {
          playDays: mi,
          hidden: li,
          extraPlayedDay: Gi,
          visibility: Ii,
          onVisibilityChange: vi,
          userContext: Si,
          ownStreak: Pi,
          streakSaveWaitMs: Di,
          lastInGameDays: Zi,
          onStreakSaved: Xi
        } = ii;
        const {
          t: Qi,
          selectedLanguage: zi
        } = (0, Ti.H)(), [Yi, di] = (0, ei.useState)("last12Months"), [si, Oi] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)(null), {
          played: ki,
          lastDay: ji
        } = (0, ei.useMemo)((() => {
          const ii = new Set((0, Yu.r)(mi));
          return null !== Gi && ii.add(Gi), {
            played: ii,
            lastDay: Math.max((0, Yu.o)(), ...ii)
          }
        }), [mi, Gi]), Vi = (0, ei.useMemo)((() => new Set(null === Pi || void 0 === Pi ? void 0 : Pi.savedPlayDays)), [null === Pi || void 0 === Pi ? void 0 : Pi.savedPlayDays]), Hi = (0, ei.useMemo)((() => new Set(null === Pi || void 0 === Pi ? void 0 : Pi.frozenPlayDays)), [null === Pi || void 0 === Pi ? void 0 : Pi.frozenPlayDays]), Ei = null !== (ui = null === Pi || void 0 === Pi ? void 0 : Pi.streakSavePrice) && void 0 !== ui ? ui : null, fi = null !== (Ui = null === Pi || void 0 === Pi ? void 0 : Pi.streakFreezePrice) && void 0 !== Ui ? Ui : null, Ni = null !== Ei, yi = (0, ei.useMemo)((() => {
          if (!Ni) return null;
          const ii = function(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let ei = ui - 1; ei >= ui - Ui; ei--)
              if (!ii.has(ei)) return ii.has(ei - 1) ? ei : null;
            return null
          }(new Set((0, Yu.r)(mi)), ji);
          return null !== ii && null !== Zi && ii >= Zi.first && ii <= Zi.last ? null : ii
        }), [Ni, mi, ji, Zi]), Ki = null !== yi || null !== fi, [ci, oi] = (0, ei.useState)(0), Fi = (0, ei.useMemo)((() => {
          var ii;
          const ui = null === Zi ? null : null !== (ii = Zi.endedAt) && void 0 !== ii ? ii : Date.now(),
            Ui = Math.max(Date.now() + Di, null === ui ? 0 : ui + 3e5);
          return Ui > Date.now() ? Ui : null
        }), [Di, Zi, mi, ci]);
        (0, ei.useEffect)((() => {
          if (null === Fi || !Ki) return;
          const ii = setTimeout((() => {
            Xi().finally((() => {
              oi((ii => ii + 1))
            }))
          }), Fi - Date.now());
          return () => {
            clearTimeout(ii)
          }
        }), [Fi, Ki, Xi]);
        const xi = (0, ei.useCallback)(((ii, ui) => {
            gi(null === ii ? null : {
              refusal: ii,
              day: ui
            })
          }), []),
          [ai, Ai] = (0, ei.useState)(null),
          Mi = null === qi || null === yi || qi.day !== yi && "dayChanged" !== qi.refusal || "inGame" === qi.refusal && null === Fi ? null : qi.refusal,
          bi = (0, Yu.x)(ji),
          {
            weeks: Ji,
            daysPlayed: wi,
            streak: Bi
          } = (0, ei.useMemo)((() => {
            const {
              first: ii,
              last: ui
            } = (0, Yu.k)(Yi, ji);
            let Ui = 0;
            for (const ei of ki) ei >= ii && ei <= ui && !Hi.has(ei) && Ui++;
            return {
              weeks: Tu(ki, ii, ui),
              daysPlayed: Ui,
              streak: (0, Yu.i)(ki, ji)
            }
          }), [ki, ji, Yi, Hi]),
          Ci = (0, ei.useMemo)((() => {
            const ii = [{
              value: "last12Months",
              label: Qi("homePage:profileDaysPlayedLast12Months")
            }];
            for (let ui = bi; ui >= Yu.g; ui--) ii.push({
              value: String(ui),
              label: String(ui)
            });
            return ii
          }), [bi, Qi]),
          iu = (0, ei.useMemo)((() => new Intl.DateTimeFormat(zi.code, {
            month: "short",
            timeZone: "UTC"
          })), [zi.code]),
          Uu = (0, ei.useMemo)((() => Yu.B.map((ii => ({
            value: ii,
            label: Qi(qu[ii])
          })))), [Qi]),
          eu = (0, ei.useCallback)((ii => {
            if ("mouse" !== ii.pointerType) return;
            const ui = hu(ii.target),
              Ui = ii.target === ii.currentTarget || ii.target instanceof HTMLElement && ii.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === ui && Ui || Oi(ui)
          }), []),
          Ru = (0, ei.useCallback)((ii => {
            "mouse" === ii.pointerType && Oi(null)
          }), []),
          Wu = (0, ei.useCallback)((ii => {
            Oi(hu(ii.target))
          }), []),
          mu = (0, ei.useCallback)((() => {
            Oi(null)
          }), []);
        return (0, ri.jsxs)(Li.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [li && (0, ri.jsxs)(ri.Fragment, {
            children: [(0, ri.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Qi("homePage:profileDaysPlayed")
            }), (0, ri.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Qi("homePage:profileDaysPlayedHidden")
            })]
          }), !li && (0, ri.jsxs)(ri.Fragment, {
            children: [(0, ri.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, ri.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === wi ? Qi("homePage:profileDaysPlayedCountOne") : Qi("homePage:profileDaysPlayedCount", {
                  count: wi.toLocaleString(zi.code)
                })
              }), Bi > 0 && (0, ri.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Qi("homePage:profileDaysPlayedStreak", {
                  count: Bi.toLocaleString(zi.code)
                })
              }), (null !== Ei || null !== fi) && (0, ri.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== yi && null !== Ei && (0, ri.jsx)(tu.c, {
                  day: yi,
                  today: ji,
                  played: ki,
                  price: Ei,
                  disabled: null !== Fi,
                  userContext: Si,
                  onSaved: Xi,
                  onError: xi
                }), null !== fi && (0, ri.jsx)(ni.e, {
                  held: null !== (Ri = null === Pi || void 0 === Pi ? void 0 : Pi.streakFreezes) && void 0 !== Ri ? Ri : 0,
                  price: fi,
                  disabled: null !== Fi,
                  userContext: Si,
                  onBought: Xi,
                  onError: Ai
                })]
              }), (0, ri.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, ri.jsx)(du.e, {
                  options: Ci,
                  value: null !== (Wi = Ci.find((ii => ii.value === String(Yi)))) && void 0 !== Wi ? Wi : Ci[0],
                  onChange: ii => {
                    Oi(null), di("last12Months" === ii.value ? "last12Months" : Number(ii.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Ii && (0, ri.jsx)(du.e, {
                  options: Uu,
                  value: Ii,
                  label: Qi("homePage:profileVisibility"),
                  onChange: ii => {
                    ii.value !== Ii && vi(ii.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, ri.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: eu,
              onPointerLeave: Ru,
              onClick: Wu,
              children: Ji.map((ii => {
                let {
                  start: ui,
                  days: Ui
                } = ii;
                const ei = function(ii) {
                  for (const ui of ii)
                    if (null !== ui && 1 === new Date(ui.day * uu.f).getUTCDate()) return ui.day;
                  return null
                }(Ui);
                return (0, ri.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, ri.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === ei ? null : iu.format(ei * uu.f)
                  }), Ui.map(((ii, ui) => (0, ri.jsx)("div", {
                    className: ti()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ii || void 0 === ii ? void 0 : ii.played,
                      PlayerProfilePlayGraphSaved: null !== ii && Vi.has(ii.day),
                      PlayerProfilePlayGraphFrozen: null !== ii && Hi.has(ii.day),
                      PlayerProfilePlayGraphOutside: null === ii,
                      PlayerProfilePlayGraphShown: null !== ii && ii.day === (null === si || void 0 === si ? void 0 : si.day)
                    }),
                    "data-day": null === ii ? void 0 : ii.day
                  }, ui)))]
                }, ui)
              }))
            }), null !== si && (0, ri.jsx)(su.j, {
              reference: si.element,
              placement: "top",
              className: "",
              onPressOutside: mu,
              children: Hi.has(si.day) ? Qi("streakSave:frozenDay", {
                day: (0, Ou.e)(zi.code, si.day)
              }) : Vi.has(si.day) ? Qi("streakSave:savedDay", {
                day: (0, Ou.e)(zi.code, si.day)
              }) : (0, Ou.e)(zi.code, si.day)
            }), null !== Mi && (0, ri.jsx)(tu.d, {
              refusal: Mi
            }), null === Mi && null !== ai && (0, ri.jsx)(tu.d, {
              refusal: ai
            }), null === Mi && null === ai && Ki && null !== Fi && (0, ri.jsx)(tu.e, {})]
          })]
        })
      })),
      ru = {
        teamRaceChampion: {
          nameKey: "homePage:profileTagTeamRaceChampion",
          descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
          grantedBy: "event",
          rarity: "legendary",
          maxHolders: 10
        },
        teamRaceTop10: {
          nameKey: "homePage:profileTagTeamRaceTop10",
          descriptionKey: "homePage:profileTagTeamRaceTop10Description",
          grantedBy: "event",
          rarity: "epic",
          maxHolders: 10
        },
        topGifter: {
          nameKey: "homePage:profileTagTopGifter",
          descriptionKey: "homePage:profileTagTopGifterDescription",
          grantedBy: "event",
          rarity: "legendary",
          maxHolders: 10
        },
        featuredCreator: {
          nameKey: "homePage:profileTagFeaturedCreator",
          descriptionKey: "homePage:profileTagFeaturedCreatorDescription",
          grantedBy: "staff",
          rarity: "rare"
        },
        valuableBugReport: {
          nameKey: "homePage:profileTagValuableBugReport",
          descriptionKey: "homePage:profileTagValuableBugReportDescription",
          grantedBy: "staff",
          rarity: "epic",
          onePerAccount: !0
        }
      },
      ku = (Object.keys(ru), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function ju(ii) {
      if ("string" !== typeof ii) return null;
      const ui = ii.indexOf(":"),
        Ui = ii.slice(0, ui),
        ei = ii.slice(ui + 1);
      return ui <= 0 || ! function(ii) {
        return "string" === typeof ii && Object.prototype.hasOwnProperty.call(ru, ii)
      }(Ui) || ! function(ii) {
        return "string" === typeof ii && ku.test(ii)
      }(ei) ? null : {
        family: Ui,
        month: ei
      }
    }

    function nu(ii) {
      return null !== ju(ii)
    }

    function Vu(ii) {
      return ru[ju(ii).family]
    }

    function Hu(ii) {
      const [ui, Ui] = ii.split("-").map(Number);
      return Date.UTC(ui, Ui - 1, 1)
    }
    var Eu = Ui(1803),
      fu = Ui(5243);
    const Nu = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function yu() {
      const {
        t: ii,
        selectedLanguage: ui
      } = (0, Ti.H)(), Ui = (0, ei.useMemo)((() => new Intl.DateTimeFormat(ui.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [ui.code]);
      return ui => {
        const {
          month: ei
        } = ju(ui);
        return ii(Vu(ui).nameKey, {
          month: Ui.format(Hu(ei))
        })
      }
    }

    function Ku(ii) {
      var ui;
      let {
        profileTags: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ti.H)(), Ri = yu(), Wi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.tags.filter(nu)) && void 0 !== ui ? ui : [];
      return Ui && 0 !== Wi.length ? (0, ri.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, ri.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: ei("homePage:profileTagsTitle")
        }), (0, ri.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: Wi.map((ii => {
            const ui = Ri(ii);
            return (0, ri.jsx)("button", {
              type: "button",
              className: ti()("PlayerProfileTag", Nu[Vu(ii).rarity]),
              onClick: () => {
                var ui;
                Eu.NotificationProvider.showCustomPopup({
                  body: (0, ri.jsx)(ou, {
                    tag: ii,
                    holders: Ui.holders[ii],
                    detail: null === (ui = Ui.details) || void 0 === ui ? void 0 : ui[ii]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: ui
            }, ii)
          }))
        })]
      }) : null
    }
    const cu = {
      sun: {
        team: "homePage:profileTagDetailTeamSun",
        won: "homePage:profileTagDetailTeamSunWon",
        lost: "homePage:profileTagDetailTeamSunLost"
      },
      moon: {
        team: "homePage:profileTagDetailTeamMoon",
        won: "homePage:profileTagDetailTeamMoonWon",
        lost: "homePage:profileTagDetailTeamMoonLost"
      }
    };

    function ou(ii) {
      let {
        tag: ui,
        holders: Ui,
        detail: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ti.H)(), Wi = yu(), {
        rarity: mi,
        descriptionKey: li
      } = Vu(ui), Gi = function(ii) {
        const {
          t: ui
        } = (0, Ti.H)();
        if (!ii) return null;
        const Ui = [];
        void 0 !== ii.place && Ui.push(ui("homePage:profileTagDetailPlace", {
          place: ii.place
        }));
        const ei = void 0 !== ii.team ? cu[ii.team] : void 0;
        return ei && (Ui.push(ui(ei.team)), void 0 !== ii.teamWon && Ui.push(ui(ii.teamWon ? ei.won : ei.lost))), Ui.length > 0 ? Ui.join(" \xb7 ") : null
      }(ei);
      let Ii = null;
      return 1 === Ui ? Ii = Ri("homePage:profileTagOnlyHolder") : void 0 !== Ui && (Ii = Ri("homePage:profileTagHolders", {
        count: Ui
      })), (0, ri.jsxs)("div", {
        className: ti()("PlayerProfileTagDetail", Nu[mi]),
        children: [(0, ri.jsx)(fu.b, {
          tier: mi,
          className: "PlayerProfileTagDetailRarity"
        }), (0, ri.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: Wi(ui)
        }), (0, ri.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: Ri(li)
        }), null !== Gi && (0, ri.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: Gi
        }), null !== Ii && (0, ri.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: Ii
        })]
      })
    }
    var Fu = Ui(10382),
      xu = Ui(10492);

    function au(ii) {
      let {
        name: ui,
        isOwnProfile: Ui,
        source: ei,
        goTo: Ri,
        openFullList: Wi,
        openOverlay: mi = Fu.f
      } = ii;
      const {
        t: li
      } = (0, Ti.H)();
      return (0, ri.jsx)(xu.d, {
        className: "PlayerProfileMatchHistory",
        title: li("matchHistory:title"),
        texts: (0, Fu.d)(li, ui, Ui),
        source: ei,
        onOpen: ii => {
          mi({
            name: ui,
            isOwnProfile: Ui,
            source: ei,
            start: {
              kind: "match",
              entry: ii
            },
            goTo: Ri
          })
        },
        onSeeMore: Wi,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Au = Ui(7832),
      Mu = Ui(10507),
      bu = Ui(10515),
      Ju = Ui(10480),
      wu = Ui(10358);
    const Bu = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      pu = Yu.B;
    var Lu = Ui(6951),
      Cu = Ui(5328),
      iU = Ui(1590);
    const uU = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      UU = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      eU = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      RU = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function WU(ii) {
      let {
        labelKey: ui,
        noteKey: Ui,
        values: ei,
        valueLabelKeys: Ri,
        value: Wi,
        onChange: mi,
        className: li
      } = ii;
      const {
        t: Gi
      } = (0, Ti.H)();
      return (0, ri.jsxs)("div", {
        className: void 0 === li ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${li}`,
        children: [(0, ri.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Gi(ui)
        }), void 0 !== Ui && (0, ri.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Gi(Ui)
        }), (0, ri.jsx)(Cu.e, {
          options: ei.map((ii => ({
            value: ii,
            label: Gi(Ri[ii])
          }))),
          value: Wi,
          onChange: mi,
          ariaLabel: Gi(ui)
        })]
      })
    }

    function mU(ii) {
      let {
        privacy: ui,
        setPrivacy: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ti.H)();
      return (0, ri.jsxs)(ri.Fragment, {
        children: [(0, ri.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, ri.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: ei("friendsFeed:privacyTitle")
          }), (0, ri.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: ei("friendsFeed:privacySubtitle")
          })]
        }), (0, ri.jsx)(WU, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: wu.c,
          valueLabelKeys: eU,
          value: ui.ffPlays,
          onChange: ii => {
            Ui("ffPlays", ii)
          }
        }), (0, ri.jsx)(WU, {
          labelKey: "friendsFeed:privacyStreaks",
          values: wu.f,
          valueLabelKeys: RU,
          value: ui.ffStreaks,
          onChange: ii => {
            Ui("ffStreaks", ii)
          }
        })]
      })
    }

    function lU(ii) {
      var ui;
      let {
        privacy: Ui,
        setVisibility: ei,
        setFeedPrivacy: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ti.H)(), mi = (0, Lu.g)(Ui), li = null === mi || void 0 === mi ? void 0 : mi.profile, Gi = null !== (ui = null === mi || void 0 === mi ? void 0 : mi.feed) && void 0 !== ui ? ui : null;
      return (0, ri.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, ri.jsx)(iU.c, {
          children: Wi("homePage:profilePrivacy")
        }), (0, ri.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [Bu.map((ii => {
            var ui;
            return (0, ri.jsx)(WU, {
              labelKey: uU[ii],
              noteKey: UU[ii],
              values: pu,
              valueLabelKeys: qu,
              value: null !== (ui = null === li || void 0 === li ? void 0 : li[ii]) && void 0 !== ui ? ui : null,
              onChange: ui => {
                ei(ii, ui)
              }
            }, ii)
          })), Gi && (0, ri.jsx)(mU, {
            privacy: Gi,
            setPrivacy: Ri
          })]
        })]
      })
    }

    function GU(ii) {
      let {
        privacy: ui,
        setVisibility: Ui,
        feedPrivacy: Ri,
        setFeedPrivacy: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ti.H)(), li = (0, ei.useMemo)((() => new Lu.c), []);
      (0, ei.useEffect)((() => {
        li.set({
          profile: ui,
          feed: Ri
        })
      }), [li, ui, Ri]);
      const Gi = (0, ei.useRef)(Ui);
      Gi.current = Ui;
      const Ii = (0, ei.useRef)(Wi);
      Ii.current = Wi;
      const vi = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => () => {
        var ii;
        null === (ii = vi.current) || void 0 === ii || ii.tearDownNotification()
      }), []), (0, ri.jsxs)(Li.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ii;
          null === (ii = vi.current) || void 0 === ii || ii.tearDownNotification(), vi.current = Eu.NotificationProvider.showCustomPopup({
            body: (0, ri.jsx)(lU, {
              privacy: li,
              setVisibility: (ii, ui) => {
                Gi.current(ii, ui)
              },
              setFeedPrivacy: (ii, ui) => {
                Ii.current(ii, ui)
              }
            })
          })
        },
        children: [(0, ri.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, ri.jsx)(qi.e, {
            name: "lock"
          })
        }), (0, ri.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, ri.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: mi("homePage:profilePrivacy")
          }), (0, ri.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: mi("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, ri.jsx)(qi.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const IU = (0, ei.lazy)(fi.e);

    function vU(ii) {
      var ui, Ui;
      let {
        profile: Ri,
        isOwnProfile: Wi,
        userContext: mi,
        loginMode: li,
        ownPrivacy: {
          privacy: Gi,
          setVisibility: Ii
        },
        friendsFeed: vi,
        ownAchievementsPlayer: Si,
        refetchProfile: Pi,
        matchHistorySource: Di
      } = ii;
      const Zi = (0, Ru.useNavigatePreserveSearch)(),
        Xi = (0, ei.useCallback)((ii => {
          Ii("playDays", ii)
        }), [Ii]);
      if (!Ri) return (0, ri.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, ri.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, ri.jsx)(Qi.e, {})
        })
      });
      const zi = Wi && mi.playerHasRank("youtuber"),
        Yi = null === Uu || void 0 === Uu ? void 0 : Uu.Loader,
        di = (0, Ju.I)(Ri),
        si = (0, Au.i)({
          urlId: Ri.urlId,
          name: Ri.player.name
        });
      return (0, ri.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === li && (0, ri.jsx)(Ci, {
          mode: "prominent"
        }), (0, ri.jsx)(Zu, {
          profile: Ri
        }), (0, ri.jsx)(Ku, {
          profileTags: Ri.profileTags
        }), Wi && (0, ri.jsx)(Su, {}), void 0 !== Ri.playDays && (0, ri.jsx)(gu, {
          playDays: Ri.playDays,
          hidden: !0 === Ri.playDaysHidden,
          extraPlayedDay: Wi && void 0 !== Ri.playDaysVisibility ? (0, eu.f)(Ri.player.name) : null,
          visibility: null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.playDays) && void 0 !== ui ? ui : null,
          onVisibilityChange: Xi,
          userContext: mi,
          ownStreak: Wi ? Ri : null,
          streakSaveWaitMs: Wi && null !== (Ui = Ri.streakSaveWaitMs) && void 0 !== Ui ? Ui : 0,
          lastInGameDays: Wi ? (0, eu.d)(Ri.player.name) : null,
          onStreakSaved: Pi
        }, Ri.player.name), null !== Di && (0, ri.jsx)(au, {
          name: Ri.player.name,
          isOwnProfile: Wi,
          source: Di,
          goTo: Zi,
          openFullList: () => {
            const ii = (0, Au.c)({
              urlId: Ri.urlId,
              name: Ri.player.name
            });
            null === ii ? (0, Fu.f)({
              name: Ri.player.name,
              isOwnProfile: Wi,
              source: Di,
              start: {
                kind: "list"
              },
              goTo: Zi
            }) : Zi(ii)
          }
        }, `matchHistory:${Ri.player.name}`), null !== di && (0, ri.jsx)(bu.b, {
          clips: di,
          saver: Wi ? Mu.f : null,
          goTo: Zi,
          openFullList: null === si ? null : () => {
            Zi(si)
          }
        }, `savedMatches:${Ri.player.name}`), Yi && (0, ri.jsx)(ei.Suspense, {
          fallback: null,
          children: (0, ri.jsx)(Yi, {
            player: Wi ? Si : Ri.player,
            isOwnProfile: Wi
          })
        }), (Ri.socialLinks.length > 0 || zi) && (0, ri.jsx)(zu.d, {
          socialLinks: Ri.socialLinks,
          editable: zi,
          userContext: mi,
          onLinksUpdated: Pi
        }), (0, ri.jsx)(Qu, {
          releasedGames: Ri.releasedGames
        }), vi.feed && (0, ri.jsx)(ei.Suspense, {
          fallback: null,
          children: (0, ri.jsx)(IU, {
            feed: vi.feed
          })
        }), ("quiet" === li || "quietSignOutOnly" === li) && (0, ri.jsx)(Ci, {
          mode: li
        }), Wi && void 0 !== Ri.privacy && null !== Gi && (0, ri.jsx)(GU, {
          privacy: Gi,
          setVisibility: Ii,
          feedPrivacy: vi.privacy,
          setFeedPrivacy: vi.setPrivacy
        })]
      })
    }
    var SU = Ui(96);

    function PU() {
      var ii, ui, Ui, Oi;
      const Ti = (0, Ii.y)(),
        {
          playerName: qi,
          playerUrlName: gi
        } = (0, Ri.C)(),
        Vi = (0, Ri.x)(),
        oi = (0, Wi.g)(Vi.pathname),
        xi = oi && ("urlId" in oi ? `urlId:${oi.urlId}` : `name:${oi.lowerCaseName}`),
        ai = (0, ei.useRef)(xi);
      ai.current = xi;
      const {
        userContext: Ai,
        isUserContextUpdating: Mi
      } = (0, Di.d)(), wi = (0, ei.useRef)(null), Bi = (0, ei.useRef)(null), Li = (0, ei.useRef)(null), Ci = (0, ei.useRef)(!1), eu = (0, ei.useRef)(null), [Wu, mu] = (0, ei.useState)((() => {
        const ii = oi && Yi.d.peek(Ai, oi);
        return ii ? {
          status: "loaded",
          profile: ii,
          playerKey: xi
        } : {
          status: "loading"
        }
      })), [lu, Gu] = (0, ei.useState)(0);
      (0, ei.useEffect)(zi.g, []), (0, Pi.b)();
      const [Iu] = (0, ei.useState)(di.n), {
        isOwnPath: vu,
        ownNamePlayer: Su,
        ownAchievementsPlayer: Pu
      } = function(ii, ui, Ui) {
        var Ri;
        const Wi = ui.getPlayerName(),
          mi = !Ui && null !== ii && "lowerCaseName" in ii && "" !== Wi && ii.lowerCaseName === Wi.toLowerCase(),
          li = (0, ei.useMemo)((() => ({
            name: Wi
          })), [Wi]);
        (0, ei.useEffect)((() => {
          mi && (null === Uu || void 0 === Uu || Uu.prefetch(ui, li))
        }), [mi, ui]);
        const Gi = null !== (Ri = ui.getPlayerCosmetics().nameColour) && void 0 !== Ri ? Ri : iu.d,
          Ii = (0, ei.useMemo)((() => {
            const ii = ui.getPlayerRanks();
            return {
              name: Wi,
              ranks: ii,
              nameColour: (0, uu.$b)(ii, Gi)
            }
          }), [ui, Wi, Gi]);
        return {
          isOwnPath: mi,
          ownNamePlayer: Ii,
          ownAchievementsPlayer: li
        }
      }(oi, Ai, Mi);
      (0, ei.useEffect)((() => {
        var ii, ui;
        if (Mi) return;
        if (!oi) return void mu({
          status: "notFound",
          playerKey: xi
        });
        const Ui = "urlId" in oi && (null === (ii = Bi.current) || void 0 === ii ? void 0 : ii.urlId) === oi.urlId && Li.current === Ai;
        if (Ui && Ci.current) return;
        const ei = Ui ? null : Yi.d.peek(Ai, oi);
        let Ri = !1;
        const Wi = ii => "loaded" === ii.status && (ii.playerKey === xi || "urlId" in oi && ii.profile.urlId === oi.urlId);
        ei ? (Li.current = Ai, Ci.current = !1, mu({
          status: "loaded",
          profile: ei,
          playerKey: xi
        }), Yi.d.invalidate(oi)) : mu((ii => Wi(ii) ? ii : {
          status: "loading"
        }));
        return (null !== (ui = (0, Gi.g)(Ai, oi)) && void 0 !== ui ? ui : (0, li.h)(Ai, oi)).then((ii => {
          Ri || ("loaded" === ii.status && (Li.current = Ai, Ci.current = !0), mu((ui => "failed" === ii.status && Wi(ui) ? ui : {
            ...ii,
            playerKey: xi
          })))
        })), () => {
          Ri = !0
        }
      }), [Mi, xi, Ai, lu]);
      const Du = "loading" === Wu.status || Wu.playerKey === xi || "loaded" === Wu.status && !!oi && "urlId" in oi && Wu.profile.urlId === oi.urlId ? Wu : {
          status: "loading"
        },
        Zu = "loaded" === Du.status ? Du.profile : null,
        Xu = "loading" === Du.status ? null : (0, li.e)(Du),
        Qu = null !== Zu && void 0 !== Zu && Zu.urlId ? (0, Wi.k)({
          urlId: Zu.urlId,
          name: Zu.player.name
        }) : null;
      (0, vi.f)(Qu);
      const zu = null !== Zu && void 0 !== Zu && Zu.player.cosmetics.profileEffect ? si.f[Zu.player.cosmetics.profileEffect] : void 0,
        Yu = null !== Zu && !Mi && Ai.getPlayerName().toLowerCase() === Zu.player.name.toLowerCase(),
        du = (0, Ni.d)(null === Zu || void 0 === Zu ? void 0 : Zu.player.name),
        su = Yu || vu;
      Bi.current = Zu;
      const Ou = (0, ei.useCallback)((() => {
          if (!oi) return Promise.resolve(!1);
          Yi.d.invalidate(oi);
          const ii = Yi.d.get(Ai, oi).then((ui => {
            const Ui = eu.current;
            return Ui && Ui !== ii ? Ui : ai.current === xi && (Ci.current = !0, mu({
              status: "loaded",
              profile: ui,
              playerKey: xi
            }), !0)
          })).catch((ui => {
            console.error("Failed to refresh user profile", ui);
            const Ui = eu.current;
            return !(!Ui || Ui === ii) && Ui
          }));
          return eu.current = ii, ii
        }), [xi, Ai]),
        tu = (0, ei.useMemo)((() => function(ii) {
          return null !== ii && void 0 !== ii && ii.privacy ? ii.privacy : void 0 === (null === ii || void 0 === ii ? void 0 : ii.playDaysVisibility) ? null : {
            playDays: ii.playDaysVisibility
          }
        }(Zu)), [Zu]),
        Tu = (0, fi.k)(Ai, su ? fi.h : du && null !== (ii = null === Zu || void 0 === Zu ? void 0 : Zu.urlId) && void 0 !== ii ? ii : null),
        qu = Tu.refetch,
        hu = (0, ei.useCallback)((ii => ("playDays" !== ii && "timePlayed" !== ii || qu(), Ou())), [Ou, qu]),
        gu = function(ii, ui, Ui, Ri) {
          const {
            picks: Wi,
            setPick: mi
          } = (0, Hi.b)(ii, ui, Ei, Ri, "Failed to set profile visibility");
          return {
            privacy: (0, ei.useMemo)((() => null === Ui ? null : {
              ...Ui,
              ...Wi
            }), [Ui, Wi]),
            setVisibility: mi
          }
        }(Ai, null !== (ui = null === Zu || void 0 === Zu ? void 0 : Zu.player.name) && void 0 !== ui ? ui : null, tu, hu),
        ru = function(ii) {
          const {
            userContext: ui,
            isUserContextUpdating: Ui
          } = (0, Di.d)(), ei = (0, Ji.j)({
            enabled: ii && !Ui
          });
          return ii && null !== ei ? ui.isLoggedIn() ? ei.length > 0 ? "quiet" : Ki.featureFlags.useLogin ? "quietSignOutOnly" : null : ei.length > 0 ? "prominent" : null : null
        }(su),
        {
          isEditingName: ku,
          startEditingName: ju,
          stopEditingName: nu,
          onOwnNameChanged: Vu
        } = function(ii, ui, Ui, Ri) {
          const mi = (0, Ru.useNavigatePreserveSearch)(),
            [li, Gi] = (0, ei.useState)(!1),
            Ii = (0, ei.useRef)(null);
          return (0, ei.useEffect)((() => {
            Gi(!1)
          }), [ii]), {
            isEditingName: li,
            startEditingName: (0, ei.useCallback)((ii => {
              Ii.current = ii, Gi(!0)
            }), []),
            stopEditingName: (0, ei.useCallback)((() => {
              Gi(!1)
            }), []),
            onOwnNameChanged: (0, ei.useCallback)((ii => {
              var ei;
              const li = Ii.current;
              Ii.current = null;
              const vi = null !== li && (null === (ei = ui.current) || void 0 === ei ? void 0 : ei.player.name) === li.player.name && ui.current.urlId === li.urlId;
              (0, SU.unstable_batchedUpdates)((() => {
                Gi(!1), vi && li.urlId && Ui((ui => "loaded" !== ui.status || ui.profile.urlId !== li.urlId ? ui : {
                  ...ui,
                  profile: {
                    ...ui.profile,
                    player: {
                      ...ui.profile.player,
                      name: ii
                    }
                  }
                }))
              })), vi && (li.urlId ? Ri() : mi((0, Wi.k)({
                name: ii
              }), {
                replace: !0
              }))
            }), [Ri, ui, Ui])
          }
        }(xi, Bi, mu, Ou);
      ! function(ii, ui, Ui, Ri, mi) {
        const li = (0, Ru.useNavigatePreserveSearch)(),
          Gi = (0, ei.useRef)(null);
        (0, ei.useEffect)((() => {
          if (mi || !ii) return;
          if (ui) return void(Gi.current = {
            playerKey: Ui,
            userContext: Ri
          });
          const ei = Gi.current;
          if (Gi.current = null, (null === ei || void 0 === ei ? void 0 : ei.playerKey) !== Ui || ei.userContext === Ri) return;
          const Ii = Ri.getPlayerName();
          Ii ? li((0, Wi.k)({
            name: Ii
          }), {
            replace: !0
          }) : (0, Ru.navigateToHomePage)()
        }), [mi, ii, ui, Ui, Ri])
      }(Zu, Yu, xi, Ai, Mi), (0, ci.d)((() => {
        ku ? nu() : (0, di.m)()
      }));
      const Hu = (0, ei.useRef)(!1);
      (0, ei.useEffect)((() => {
        Hu.current = (0, Si.e)(Vi.state) || Hu.current && (0, vi.e)(Vi.state)
      }), [Vi.key]);
      const Eu = !(0, vi.b)(Qu, Vi.pathname);
      (0, ei.useEffect)((() => {
        Hu.current && Zu && Yu && Eu && (Hu.current = !1, ju(Zu))
      }), [Zu, Yu, Eu, xi, ju]), (0, ni.h)(Yu ? Zu : null, Ai, Ou);
      const fu = (0, ji.q)().version;
      (0, ei.useEffect)((() => {
        fu > 0 && Yu && Ou()
      }), [fu]);
      const Nu = "loading" === Du.status && vu,
        yu = Ai.getPlayerCosmetics(),
        Ku = (0, ei.useRef)(null);
      Ku.current = Nu ? yu : null;
      const cu = Zu ? Zu.player.cosmetics : yu,
        ou = function(ii, ui, Ui, Ri) {
          const Wi = (0, ei.useCallback)((() => {
            var ii, ei, Wi;
            const mi = null !== (ii = null === (ei = ui.current) || void 0 === ei ? void 0 : ei.player.cosmetics) && void 0 !== ii ? ii : null === Ri || void 0 === Ri ? void 0 : Ri.current;
            return !(!mi || null === (Wi = Ui.current) || void 0 === Wi || !Wi.isReady()) && (Ui.current.setAllCosmetics(mi), !0)
          }), [ui, Ui, Ri]);
          return (0, ei.useEffect)((() => {
            if (!ii) return;
            let ui, Ui = !1;
            const ei = () => {
              Ui || Wi() || (ui = setTimeout(ei, 100))
            };
            return ei(), () => {
              Ui = !0, clearTimeout(ui)
            }
          }), [ii, Wi]), Wi
        }(Zu, Bi, wi, Ku),
        Fu = (0, ei.useMemo)((() => oi && !Mi ? (0, Mu.d)(Ai, oi, Yu) : null), [xi, Ai, Mi, Yu]);
      return (0, ri.jsxs)("div", {
        className: ti()("PlayerProfile", {
          PlayerProfilePortrait: Ti,
          PlayerProfileContinued: Iu
        }),
        children: [Xu && (0, ri.jsx)(mi.b, {
          meta: Xu
        }), (0, ri.jsx)(di.e, {
          effect: zu && (0, ri.jsx)(zu, {}),
          children: Zu && !Mi && !Yu && Ki.featureFlags.useSocialFeatures && (0, ri.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, ri.jsx)(yi.b, {
              playerName: Zu.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === Du.status && !Nu && (0, ri.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, ri.jsx)(Qi.e, {})
        }), ("notFound" === Du.status || "failed" === Du.status) && (0, ri.jsx)(ki, {
          status: Du.status,
          shownName: null !== gi && void 0 !== gi ? gi : qi,
          onRetry: () => {
            Gu((ii => ii + 1))
          }
        }), (Zu || Nu) && (0, ri.jsxs)("div", {
          className: ti()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Uu
          }),
          children: [(0, ri.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(Yu || !Zu) && (0, ri.jsx)(Fi, {
              player: null !== (Ui = null === Zu || void 0 === Zu ? void 0 : Zu.player) && void 0 !== Ui ? Ui : Su,
              isEditing: null !== Zu && ku,
              onEdit: Zu ? () => {
                ju(Zu)
              } : void 0,
              onClose: nu,
              onRenamed: Vu
            }), Zu && !Yu && (0, ri.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, ri.jsx)(Zi.b, {
                text: (0, Xi.s)(Zu.player.ranks, Zu.player.name, Zu.player.nameColour),
                friendBadgeFor: du ? Zu.player.name : void 0
              })
            }), (0, ri.jsx)("div", {
              className: ti()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Oi = cu.back) && void 0 !== Oi ? Oi : "back_none")
              }),
              children: (0, ri.jsx)(zi.b, {
                ref: wi,
                loadingOutfit: cu,
                onReady: () => {
                  ou()
                }
              })
            }), Yu && (0, ri.jsx)(bi, {
              previewRef: wi,
              onClosed: () => {
                Ou()
              }
            })]
          }), (0, ri.jsx)(vU, {
            profile: Zu,
            isOwnProfile: Yu,
            userContext: Ai,
            loginMode: ru,
            ownPrivacy: gu,
            friendsFeed: Tu,
            ownAchievementsPlayer: Pu,
            refetchProfile: Ou,
            matchHistorySource: Fu
          })]
        })]
      })
    }
  },
  10515: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di,
      e: () => Xi,
      i: () => Zi
    });
    Ui(10390);
    var ei = Ui(80),
      Ri = Ui(10495),
      Wi = Ui(1470),
      mi = Ui(1803),
      li = Ui(1970),
      Gi = Ui(1939),
      Ii = Ui(1845),
      vi = Ui(10486),
      Si = Ui(10480),
      Pi = Ui(1366);

    function Di(ii) {
      let {
        clips: ui,
        saver: Ui,
        goTo: mi,
        openFullList: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)(), [vi, Si] = (0, ei.useState)(!1), Di = Zi(ui);
      if (0 === Di.length) return null;
      const Qi = Di.length > Ri.g && !vi;
      return (0, Pi.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, Pi.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Ii("matchHistory:savedMatches")
        }), (0, Pi.jsx)(Xi, {
          clips: Qi ? Di.slice(0, Ri.g) : Di,
          saver: Ui,
          goTo: mi
        }), Qi && (0, Pi.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Gi ? Si(!0) : Gi()
          },
          ...(0, li.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Ii("matchHistory:seeMore")
        })]
      })
    }

    function Zi(ii) {
      const {
        removed: ui
      } = (0, vi.q)();
      return ii.filter((ii => !ui.has(ii.key)))
    }

    function Xi(ii) {
      let {
        clips: ui,
        saver: Ui,
        goTo: Ri
      } = ii;
      const {
        t: Di,
        selectedLanguage: Zi
      } = (0, Wi.H)(), [Xi, Qi] = (0, ei.useState)(new Set), [zi] = (0, ei.useState)(Date.now), Yi = (0, Wi.s)(Zi.code, "homePage:profileTimeAgo");
      return (0, Pi.jsx)("div", {
        className: "MatchHistoryRows",
        children: ui.map((ii => {
          const ui = (0, Si.v)(ii.game);
          return (0, Pi.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, Pi.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Ri((0, Si.A)(ii.key, ii.game))
              },
              ...(0, li.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: ii.game
              }),
              children: [(0, Pi.jsx)(Ii.e, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, Pi.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, Pi.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === ui ? ii.game : Di(ui)
                }), (0, Pi.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Di("homePage:profileTimeAgo", {
                    time: (0, Si.C)(Yi, ii.at, zi)
                  })
                })]
              }), (0, Pi.jsx)("span", {
                className: "VisuallyHidden",
                children: Di("matchHistory:watch")
              })]
            }), null !== Ui && (0, Pi.jsx)(Gi.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: Di("matchHistory:removeSaved"),
              title: Di("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Xi.has(ii.clipId),
              onClick: () => {
                !async function(ii, ui) {
                  const {
                    clipId: Ui
                  } = ui;
                  if (!0 !== await mi.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Qi((ii => new Set([...ii, Ui])));
                  const ei = await ii.remove(Ui);
                  Qi((ii => {
                    const ui = new Set(ii);
                    return ui.delete(Ui), ui
                  })), ei ? (0, vi.i)(ui.key) : mi.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Ui, ii)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: ii.game
              },
              children: (0, Pi.jsx)(Ii.e, {
                name: "trash-can"
              })
            })]
          }, ii.clipId)
        }))
      })
    }
  },
  38995: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(7393),
      mi = Ui(1470),
      li = Ui(1845),
      Gi = Ui(1939),
      Ii = Ui(1996),
      vi = Ui(1803),
      Si = Ui(4707),
      Pi = Ui(1557),
      Di = Ui(1366);
    const Zi = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Xi(ii) {
      let {
        platform: ui
      } = ii;
      const Ui = "youtube" === ui;
      return (0, Di.jsxs)("span", {
        className: Ri()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ui
        }),
        children: [Ui && (0, Di.jsx)(Si.c, {
          variant: "white"
        }), !Ui && (0, Di.jsx)(li.e, {
          name: Zi[ui].icon,
          kit: "brands"
        })]
      })
    }

    function Qi(ii) {
      let {
        platform: ui,
        link: Ui,
        editable: ei,
        userContext: Ri,
        onLinksUpdated: Si
      } = ii;
      const {
        t: Qi
      } = (0, mi.H)(), zi = Zi[ui];
      if (!Ui && !ei) return null;

      function Yi() {
        var ii;
        if (!Ri || !Si) return;
        vi.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: zi.name
            }
          },
          prefixText: Wi.v[ui],
          placeholderText: "playBloxd",
          initialValue: null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.handle) && void 0 !== ii ? ii : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ui ? "general:remove" : void 0
        }).getResult().then((async ii => {
          if ("notificationTornDown" !== ii && null !== ii) try {
            "submit" === ii.type ? await Ii.d.setSocialLink(Ri, ui, ii.value) : await Ii.d.clearSocialLink(Ri, ui), Si()
          } catch (Ui) {
            console.error("Failed to update social link", Ui), vi.NotificationProvider.showAlertPopup({
              title: Ui.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ui) {
        const ii = `@${Ui.handle}`;
        return (0, Di.jsxs)(Pi.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": zi.color
          },
          href: Ui.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Di.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Di.jsx)(Xi, {
              platform: ui
            }), (0, Di.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Di.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ii
              })
            })]
          }), ei && (0, Di.jsx)(Pi.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Gi.cb)({
              stopPropagation: !0
            }),
            onClick: ii => {
              ii.stopPropagation(), ii.preventDefault(), Yi()
            },
            children: (0, Di.jsx)(li.e, {
              name: "pen-to-square"
            })
          }), !ei && (0, Di.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Di.jsx)(li.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Di.jsxs)(Pi.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": zi.color
        },
        ...(0, Gi.cb)(),
        onClick: () => {
          Yi()
        },
        children: [(0, Di.jsx)(Xi, {
          platform: ui
        }), (0, Di.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Di.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: zi.name
          }), (0, Di.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Qi("homePage:profileSocialLinkAdd")
          })]
        }), (0, Di.jsx)(Pi.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Di.jsx)(li.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function zi(ii) {
      let {
        socialLinks: ui,
        editable: Ui = !1,
        userContext: ei,
        onLinksUpdated: Ri
      } = ii;
      if (!Ui && 0 === ui.length) return null;
      const mi = new Map(ui.map((ii => [ii.platform, ii]))),
        li = Ui ? Wi.r : ui.map((ii => ii.platform));
      return (0, Di.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Di.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: li.map((ii => (0, Di.jsx)(Qi, {
            platform: ii,
            link: mi.get(ii),
            editable: Ui,
            userContext: ei,
            onLinksUpdated: Ri
          }, ii)))
        })
      })
    }
  },
  10364: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      h: () => li,
      k: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(10372);

    function mi() {
      return Ui.e(187).then((() => Ui(43839)))
    }
    const li = "own";

    function Gi(ii, ui, Ui) {
      return Ri.d.setFriendsFeedPrivacy(ii, ui, Ui)
    }

    function Ii(ii, ui) {
      var Ui;
      const [Ii, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(null), Di = (0, ei.useRef)({
        userContext: ii,
        target: ui
      });
      Di.current = {
        userContext: ii,
        target: ui
      };
      const Zi = (0, ei.useRef)(0),
        Xi = (0, ei.useCallback)(((ii, ui) => {
          const Ui = () => Di.current.userContext === ii && Di.current.target === ui;
          if (!Ui()) return Promise.resolve(!1);
          const ei = ++Zi.current;
          return Pi(null), Ri.d.getFriendsFeed(ii, ui === li ? null : ui).then((Ri => {
            if (ei !== Zi.current || !Ui()) return !1;
            const Wi = null === Ri.ffEntries ? null : {
              entries: Ri.ffEntries,
              players: Ri.ffPlayers,
              isOwn: ui === li,
              viewerName: ii.getPlayerName(),
              fetchedAt: Date.now()
            };
            return vi({
              userContext: ii,
              target: ui,
              feed: Wi,
              privacy: Ri.ffPrivacy
            }), Pi(null), !0
          }), (Ri => (console.error("Failed to get the friends feed", Ri), ei === Zi.current && Ui() && Pi({
            userContext: ii,
            target: ui
          }), !1)))
        }), []),
        Qi = (0, ei.useCallback)((() => {
          Zi.current++
        }), []),
        zi = (0, ei.useCallback)((() => null === ui ? Promise.resolve(!1) : Xi(ii, ui)), [ii, ui, Xi]),
        {
          picks: Yi,
          setPick: di
        } = (0, Wi.b)(ii, ui, Gi, zi, "Failed to set friends feed privacy");
      (0, ei.useEffect)((() => {
        if (null !== ui) return mi(), Xi(ii, ui), Qi
      }), [ii, ui, Xi, Qi]);
      const si = (null === Ii || void 0 === Ii ? void 0 : Ii.target) === ui && Ii.userContext === ii ? Ii : null,
        Oi = (0, ei.useMemo)((() => null !== si && void 0 !== si && si.privacy ? {
          ...si.privacy,
          ...Yi
        } : null), [si, Yi]);
      let ti = "waiting";
      return si ? ti = "answered" : (null === Si || void 0 === Si ? void 0 : Si.target) === ui && Si.userContext === ii && (ti = "failed"), {
        feed: null !== (Ui = null === si || void 0 === si ? void 0 : si.feed) && void 0 !== Ui ? Ui : null,
        privacy: Oi,
        answer: ti,
        setPrivacy: di,
        refetch: zi
      }
    }
  },
  10372: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(80),
      Ri = Ui(1803);

    function Wi(ii, ui, Ui) {
      const ei = {
        ...ii
      };
      return ei[ui] = Ui, ei
    }

    function mi(ii, ui, Ui, mi, li) {
      const [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(ui);
      vi !== ui && (Si(ui), Ii(null));
      const Pi = (0, ei.useRef)({}),
        Di = (0, ei.useRef)(0),
        Zi = (0, ei.useRef)(null),
        Xi = (0, ei.useRef)({}),
        Qi = (0, ei.useRef)(!0);
      (0, ei.useEffect)((() => (Qi.current = !0, () => {
        Qi.current = !1
      })), []);
      const zi = (0, ei.useCallback)(((ii, ui, Ui) => {
          Ii((ei => {
            const Ri = (null === ei || void 0 === ei ? void 0 : ei.userContext) === ii ? ei.bySection : {};
            return {
              userContext: ii,
              bySection: Wi(Ri, ui, Ui)
            }
          }))
        }), []),
        Yi = (0, ei.useCallback)(((ui, ei) => {
          var Gi;
          const Ii = ++Di.current;
          Pi.current[ui] = Ii, zi(ii, ui, ei);
          const vi = () => Pi.current[ui] === Ii;
          Xi.current[ui] = (null !== (Gi = Xi.current[ui]) && void 0 !== Gi ? Gi : Promise.resolve()).then((() => Ui(ii, ui, ei))).then((() => {
            var Ui;
            const Ri = (null === (Ui = Zi.current) || void 0 === Ui ? void 0 : Ui.userContext) === ii ? Zi.current.bySection : {};
            Zi.current = {
              userContext: ii,
              bySection: Wi(Ri, ui, ei)
            }, vi() && mi(ui)
          }), (Ui => {
            if (console.error(li, ui, Ui), vi()) {
              if (Qi.current) {
                zi(ii, ui, (() => {
                  var Ui;
                  return (null === (Ui = Zi.current) || void 0 === Ui ? void 0 : Ui.userContext) === ii ? Zi.current.bySection[ui] : void 0
                })());
                const ei = null === Ui || void 0 === Ui ? void 0 : Ui.errorMessageForUser;
                Ri.NotificationProvider.showAlertPopup({
                  title: null !== ei && void 0 !== ei ? ei : "general:error",
                  confirmText: "general:ok"
                })
              }
              mi(ui).then((Ui => {
                Ui && Qi.current && vi() && zi(ii, ui, void 0)
              }))
            }
          }))
        }), [ii, Ui, mi, li, zi]);
      return {
        picks: (0, ei.useMemo)((() => {
          const ui = {},
            Ui = (null === Gi || void 0 === Gi ? void 0 : Gi.userContext) === ii ? Gi.bySection : {};
          for (const ii of Object.keys(Ui)) {
            const ei = Ui[ii];
            void 0 !== ei && (ui[ii] = ei)
          }
          return ui
        }), [Gi, ii]),
        setPick: Yi
      }
    }
  },
  10248: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(2616),
      mi = Ui(1329);

    function li() {
      const ii = (0, Ri.x)();
      (0, ei.useEffect)((() => {
        Wi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), mi.h.close({
          gameState: "landingPage"
        })
      }), [ii.key])
    }
  },
  38983: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi
    });
    var ei = Ui(2616),
      Ri = Ui(1996);
    const Wi = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ii, ui) {
        ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
        for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
        if (null !== this.timer) return;
        const Ui = this.lastSentAt + 1100 - Date.now();
        Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ii) {
        const ui = Array.from(this.pending, (ii => {
          let [ui, Ui] = ii;
          return {
            lU: ui,
            GU: Ui
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ui = ++this.sends;
        for (const {
            lU: Ri
          }
          of ui) this.latestSend.set(Ri, Ui);
        const ei = ii => {
            for (const {
                lU: ei
              }
              of ui) this.latestSend.get(ei) === Ui && (ii ? this.unsaved.delete(ei) : this.unsaved.set(ei, Ui))
          },
          Wi = this.heldWaiters;
        this.heldWaiters = [];
        const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
          li = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([li, mi]).then((ii => {
          let [ui, Ui] = ii;
          return this.sendsInFlight--, ui && Ui
        })), this.inFlight.then((ii => {
          for (const ui of Wi) ui(ii)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ii) {
        return [...this.unsaved.values()].some((ui => ui > ii))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ii => {
          this.heldWaiters.push(ii)
        }))
      }
    };

    function mi() {
      const ii = Wi.sendCount;
      return {
        whenSaved: async () => {
          const ui = await Wi.whenSaved();
          return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
        }
      }
    }

    function li(ii, ui) {
      for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
      if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
      else
        for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
          lU: Ui,
          GU: Ri
        })
    }
  },
  38974: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Yi,
      i: () => Ii,
      l: () => Xi,
      n: () => Zi
    });
    var ei = Ui(433),
      Ri = Ui(1545),
      Wi = Ui(1478),
      mi = Ui(1399),
      li = Ui(2363);
    const Gi = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Ii(ii) {
      return Gi[ii]
    }

    function vi(ii) {
      return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
    }

    function Si(ii, ui, Ui) {
      return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
        retries: 3
      }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
        outcome: "failed",
        failure: vi(ii)
      })))
    }

    function Pi(ii) {
      return "outcome" in ii && "failed" === ii.outcome
    }

    function Di(ii) {
      return console.error("Error when trying to get with new name from DB", ii), {
        outcome: "refused",
        message: ii
      }
    }
    async function Zi(ii) {
      const ui = await Si(ii, "/index/name/random", {});
      return Pi(ui) ? ui : "err" in ui ? Di(ui.err) : (ii.setPlayerName(ui.name), {
        outcome: "changed",
        name: ui.name
      })
    }
    async function Xi(ii, ui) {
      const Ui = await Si(ii, "/index/name/update", {
        name: ui
      });
      return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
        outcome: "taken"
      } : (ii.setPlayerName(ui), {
        outcome: "changed",
        name: ui
      })
    }

    function Qi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const ei = 1 === ui ? 1 : 10 ** (ui - 1),
        Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
      return `${ii.slice(0,Ri.k-ui)}${Wi}`
    }
    const zi = [1, 2, 3, 4];
    async function Yi(ii, ui) {
      const Ui = await Xi(ii, ui);
      if ("taken" !== Ui.outcome) return Ui;
      for (const ei of zi) {
        const Ui = Qi(ui, ei),
          Ri = await Xi(ii, Ui);
        if ("taken" !== Ri.outcome) return Ri
      }
      return {
        outcome: "taken"
      }
    }
  },
  10358: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      c: () => Ri,
      f: () => Wi
    });
    const ei = 50,
      Ri = ["gameAndTime", "gameOnly", "hidden"],
      Wi = ["shown", "hidden"]
  },
  10240: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);