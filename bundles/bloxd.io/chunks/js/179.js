export const id = 179;
export const ids = [179];
export const modules = {
  9750: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => fI
    });
    var AI = eI(4895),
      XI = eI(3917),
      aI = eI(5076),
      KI = eI(1336);

    function SI(II) {
      let {
        item: LI
      } = II;
      if ("giftVoucher" === LI.kind) {
        const II = (0, AI.d)(LI.pack);
        return null === II ? null : (0, KI.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: II,
          alt: "",
          draggable: !1
        })
      }
      const eI = function(II) {
        switch (II.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: II.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: II.currency, amount: II.amount
            };
          default:
            return null
        }
      }(LI);
      return null === eI ? null : (0, KI.jsx)(aI.d, {
        reward: eI
      })
    }

    function fI(II, LI) {
      switch (II.kind) {
        case "giftVoucher":
          return {
            title: (0, XI.g)(II.pack), detail: LI("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: LI("metaInventory:xpBoostTitle", {
              multiplier: II.multiplier
            }), detail: LI("metaInventory:xpBoostDetail", {
              minutes: II.minutes
            })
          };
        case "gameGold":
          return {
            title: LI(`metaInventory:goldTitle_${II.currency}`, {
              amount: II.amount
            }), detail: LI(`metaInventory:goldArrives_${II.currency}`)
          }
      }
    }
  },
  9758: (II, LI, eI) => {
    function AI(II) {
      switch (II.kind) {
        case "giftVoucher":
          return `voucher:${II.pack}`;
        case "xpBoost":
          return `boost:${II.multiplier}:${II.minutes}`;
        case "gameGold":
          return `gold:${II.currency}:${II.amount}`
      }
    }

    function XI(II) {
      const LI = new Map;
      for (const XI of II) {
        var eI;
        const II = AI(XI);
        LI.set(II, [...null !== (eI = LI.get(II)) && void 0 !== eI ? eI : [], XI])
      }
      return [...LI.entries()].map((II => {
        let [LI, eI] = II;
        return {
          key: LI,
          items: [...eI].sort(((II, LI) => {
            var eI, AI;
            return (null !== (eI = II.expiresAt) && void 0 !== eI ? eI : 1 / 0) - (null !== (AI = LI.expiresAt) && void 0 !== AI ? AI : 1 / 0) || II.createdAt - LI.createdAt
          }))
        }
      }))
    }
    eI.d(LI, {
      b: () => XI
    })
  },
  38849: (II, LI, eI) => {
    eI.d(LI, {
      e: () => HI
    });
    var AI = eI(73),
      XI = eI(1518),
      aI = eI(1438),
      KI = eI(121),
      SI = eI(38855),
      fI = eI(1367),
      GI = eI(1853),
      uI = eI(2203),
      yI = eI(1771),
      TI = eI(1336);

    function HI(II) {
      var LI;
      let {
        onRenamed: eI,
        passEscape: HI = !1,
        autoFocus: vI = !1
      } = II;
      const {
        t: cI
      } = (0, aI.C)(), {
        userContext: JI
      } = (0, fI.d)(), [BI, hI] = (0, AI.useState)(null !== (LI = JI.getPlayerName()) && void 0 !== LI ? LI : ""), [pI, zI] = (0, AI.useState)(null), [dI, CI] = (0, AI.useState)(!1), wI = (0, AI.useRef)(null), mI = (0, AI.useRef)(eI);
      mI.current = eI;
      const UI = (0, AI.useRef)(!0);

      function sI(II) {
        II !== BI && ((0, XI.n)(II) ? (II = (0, XI.r)(II), zI(cI("homePage:nameCharacters"))) : zI(null), wI.current && (wI.current.value = II), hI(II))
      }
      return (0, AI.useEffect)((() => (UI.current = !0, () => {
        UI.current = !1
      })), []), (0, AI.useEffect)((() => {
        var II;
        hI(null !== (II = JI.getPlayerName()) && void 0 !== II ? II : "")
      }), [JI]), (0, AI.useEffect)((() => {
        const II = wI.current;
        vI && II && (II.focus(), II.setSelectionRange(II.value.length, II.value.length))
      }), []), (0, TI.jsxs)(TI.Fragment, {
        children: [(0, TI.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, TI.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [KI.featureFlags.canChangeName && (0, TI.jsx)(uI.c, {
              className: "EnterName",
              placeholderText: cI("homePage:enterName"),
              maxLength: XI.g,
              defaultValue: BI,
              onValueChange: II => {
                sI(II)
              },
              forcedText: dI || !KI.featureFlags.canChangeName ? BI : null,
              blurOnEnter: !0,
              passEscape: HI,
              domRef: wI
            }), (0, TI.jsx)(GI.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                sI((0, XI.f)())
              },
              children: (0, TI.jsx)(yI.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !KI.featureFlags.canChangeName && (0, TI.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, XI.d)(BI, !KI.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, TI.jsx)(GI.f, {
            className: "ChooseNameButton",
            disabled: dI || BI === JI.getPlayerName(),
            onClick: () => {
              BI.length < XI.j ? zI(cI("homePage:changeNameMinLengthError", {
                length: XI.j
              })) : BI.length > XI.g ? zI(cI("homePage:changeNameMaxLengthError", {
                length: XI.g
              })) : (CI(!0), zI(null), (0, SI.h)(JI, BI).then((II => {
                var LI;
                "changed" === II.outcome && (null === (LI = mI.current) || void 0 === LI || LI.call(mI, II.name));
                UI.current && (CI(!1), "taken" === II.outcome ? zI(cI("homePage:nameTaken")) : "refused" === II.outcome ? zI(II.message) : "failed" === II.outcome && zI(cI((0, SI.f)(II.failure))))
              })))
            },
            children: cI("general:choose")
          })]
        }), pI && (0, TI.jsx)("div", {
          className: "ChooseAccNameError",
          children: pI
        })]
      })
    }
  },
  38866: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => uI
    });
    var AI = eI(1438),
      XI = eI(121),
      aI = eI(7074),
      KI = eI(1367),
      SI = eI(1853),
      fI = eI(1771),
      GI = eI(1336);

    function uI(II) {
      return XI.featureFlags.useLogin && (null !== II.loggedInInfo || II.isLoggedIn())
    }

    function yI(II) {
      let {
        className: LI
      } = II;
      const {
        t: eI
      } = (0, AI.C)(), {
        userContext: XI
      } = (0, KI.d)();
      return uI(XI) ? (0, GI.jsxs)(SI.N, {
        onClick: () => {
          (0, aI.f)(XI.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: XI.type
        },
        className: LI,
        children: [(0, GI.jsx)(fI.d, {
          name: "right-from-bracket"
        }), eI("auth:signOut")]
      }) : null
    }
  },
  38840: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => ue
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(748),
      KI = eI(2047),
      SI = eI(4434),
      fI = eI(4371),
      GI = eI(1360),
      uI = eI(2043),
      yI = eI(4448),
      TI = eI(9747),
      HI = eI(1367),
      vI = eI(2492),
      cI = eI(424),
      JI = eI(1864),
      BI = eI(4380),
      hI = eI(4826),
      pI = eI(7416),
      zI = eI(3921),
      dI = eI(1309),
      CI = eI.n(dI),
      wI = eI(1438),
      mI = eI(1771),
      UI = eI(1853),
      sI = eI(1336);

    function WI(II) {
      let {
        status: LI,
        shownName: eI,
        onRetry: AI
      } = II;
      const {
        t: XI
      } = (0, wI.C)();
      return (0, sI.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, sI.jsx)(mI.d, {
          name: "face-dizzy"
        }), (0, sI.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === LI ? XI("socialBar:playerNotFound", {
            playerName: eI
          }) : XI("playerProfile:loadFailed")
        }), "failed" === LI && (0, sI.jsx)(UI.f, {
          onClick: AI,
          children: XI("general:tryAgain")
        })]
      })
    }
    var FI = eI(9979),
      lI = eI(6844),
      nI = eI(1905),
      DI = eI(9884);

    function OI(II, LI, eI) {
      return nI.b.setProfileVisibility(II, LI, eI)
    }
    var MI = eI(9880),
      NI = eI(2584),
      ZI = eI(6406),
      jI = eI(121),
      QI = eI(6855),
      iI = eI(38849);

    function VI(II) {
      let {
        player: LI,
        isEditing: eI,
        onEdit: AI,
        onClose: XI,
        onRenamed: aI
      } = II;
      const {
        t: KI
      } = (0, wI.C)();
      if (eI) return (0, sI.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, sI.jsx)(iI.e, {
          onRenamed: aI,
          passEscape: !0,
          autoFocus: !0
        }), (0, sI.jsx)(UI.W, {
          className: "PlayerProfileNameEditorCancel",
          onClick: XI,
          children: KI("general:cancel")
        })]
      });
      const SI = (0, sI.jsx)(vI.b, {
        text: (0, cI.l)(LI.ranks, LI.name, LI.nameColour)
      });
      return AI ? (0, sI.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: KI("playerProfile:changeName"),
        onClick: AI,
        children: [SI, (0, sI.jsx)(mI.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, sI.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: SI
      })
    }
    var EI = eI(1315),
      xI = eI(4014),
      YI = eI(38864),
      rI = eI(2120);

    function RI(II) {
      let {
        previewRef: LI,
        onClosed: eI
      } = II;
      const {
        t: XI
      } = (0, wI.C)(), {
        userContext: aI
      } = (0, HI.d)(), KI = (0, EI.k)(), SI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        var II;
        const AI = SI.current;
        !KI && AI && (SI.current = null, null !== (II = LI.current) && void 0 !== II && II.isReady() && LI.current.setAllCosmetics(aI.getPlayerCosmetics()), AI.whenSaved().then((II => {
          "saved" === II ? eI() : "failed" === II && rI.i.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [KI]), (0, sI.jsxs)(UI.f, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          SI.current = (0, YI.i)(), (0, xI.c)("profile")
        },
        children: [(0, sI.jsx)(mI.d, {
          name: "shirt"
        }), XI("general:customize")]
      })
    }
    var qI = eI(2767),
      tI = eI(2894),
      gI = eI(38866),
      PI = eI(1533);

    function bI(II) {
      let {
        mode: LI
      } = II;
      const {
        t: eI
      } = (0, wI.C)(), [XI, aI] = (0, AI.useState)(!1);
      return "prominent" === LI ? (0, sI.jsxs)(PI.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, sI.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, sI.jsx)(mI.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), eI("socialBar:logInToSaveProgress")]
        }), (0, sI.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: eI("savePrompt:popupBodyNoMinutes")
        }), (0, sI.jsx)(tI.b, {
          showProgressUpdateMessage: !0
        }), (0, sI.jsx)(gI.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, sI.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, sI.jsxs)(PI.b, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": XI,
          onClick: () => {
            aI(!XI)
          },
          children: [(0, sI.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, sI.jsx)(mI.d, {
              name: "user"
            })
          }), (0, sI.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, sI.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: eI("homePage:account")
            }), (0, sI.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: eI("quietSignOutOnly" === LI ? "auth:signOut" : jI.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, sI.jsx)(mI.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), XI && (0, sI.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== LI && (0, sI.jsx)(tI.b, {
            showProgressUpdateMessage: !0
          }), (0, sI.jsx)(gI.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var kI = eI(703),
      oI = eI(441);
    const IL = (0, eI(4340).d)() ? {
      Loader: (0, AI.lazy)((() => Promise.all([eI.e(314), eI.e(308), eI.e(312), eI.e(316), eI.e(349), eI.e(208)]).then((() => eI(44433))))),
      prefetch: (II, LI) => {
        eI.e(315).then((() => eI(41975))).then((eI => {
          eI.prefetchPlayerAchievements(II, LI)
        })).catch((II => {
          console.warn("Failed to prefetch a profile's achievements", II)
        }))
      }
    } : null;
    var LL = eI(6755);
    eI(9736);
    var eL = eI(1921),
      AL = eI(6493),
      XL = eI(9750),
      aL = eI(9758),
      KL = eI(7429),
      SL = eI(5231);
    const fL = 6;

    function GL() {
      const {
        t: II
      } = (0, wI.C)(), {
        userContext: LI
      } = (0, HI.d)(), eI = (0, SL.y)(LI);
      if (null === eI || 0 === eI.items.length) return null;
      const AI = (0, aL.b)(eI.items),
        XI = function(II) {
          return II.items.filter((II => II.isNew)).length
        }(eI) > 0;
      return (0, sI.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, sI.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, sI.jsx)(AL.d, {}), II("metaInventory:title")]
        }), (0, sI.jsxs)(eL.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: KL.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, sI.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: AI.slice(0, fL).map((II => (0, sI.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, sI.jsx)(XL.c, {
                item: II.items[0]
              }), II.items.length > 1 && (0, sI.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", II.items.length]
              })]
            }, II.key)))
          }), (0, sI.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [XI && (0, sI.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: II("metaInventory:new")
            }), II("metaInventory:seeAll"), (0, sI.jsx)(mI.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function uL(II) {
      let {
        icon: LI,
        label: eI,
        value: AI,
        tone: XI
      } = II;
      return (0, sI.jsxs)(PI.b, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${XI}`,
        children: [(0, sI.jsx)(mI.d, {
          name: LI,
          className: "PlayerProfileStatIcon"
        }), (0, sI.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, sI.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: eI
          }), (0, sI.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: AI
          })]
        })]
      })
    }
    var yL = eI(5036);

    function TL(II) {
      var LI;
      let {
        profile: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, wI.C)();
      let aI = AI("homePage:profileUnknown");
      if (eI.lastOnline) {
        const II = (0, wI.o)(XI.code, "homePage:profileTimeAgo");
        aI = AI("homePage:profileTimeAgo", {
          time: (0, oI.Y)(II, eI.lastOnline, Date.now())
        })
      }
      let KI = AI("homePage:profileUnknown");
      eI.accountCreatedAt && (KI = new Date(eI.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const SI = null !== (LI = eI.matchesPlayed) && void 0 !== LI ? LI : 0;
      return (0, sI.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== eI.timePlayedHidden && (0, sI.jsx)(uL, {
          tone: "indigo",
          icon: "hourglass",
          label: AI("homePage:profileTimePlayed"),
          value: (0, yL.d)(eI.totalPlayMinutes)
        }), (0, sI.jsx)(uL, {
          tone: "teal",
          icon: "wifi",
          label: AI("homePage:profileLastOnline"),
          value: aI
        }), (0, sI.jsx)(uL, {
          tone: "pink",
          icon: "calendar",
          label: AI("homePage:profileJoined"),
          value: KI
        }), SI > 0 && (0, sI.jsx)(uL, {
          tone: "orange",
          icon: "swords",
          label: AI("homePage:profileMatchesPlayed"),
          value: SI.toLocaleString()
        })]
      })
    }
    var HL = eI(6332);

    function vL(II) {
      let {
        releasedGames: LI
      } = II;
      const {
        t: eI
      } = (0, wI.C)();
      return (0, sI.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, sI.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: eI("homePage:profileReleasedGames")
        }), 0 === LI.length && (0, sI.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: eI("homePage:profileNoReleasedGames")
        }), LI.length > 0 && (0, sI.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: LI.map((II => (0, sI.jsx)(HL.e, {
            source: {
              type: "preview",
              preview: II
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, II.schematicId)))
        })]
      })
    }
    var cL = eI(38871),
      JL = eI(6762);
    var BL = eI(5136),
      hL = eI(1745),
      pL = eI(6847),
      zL = eI(6849);

    function dL(II, LI, eI) {
      const AI = [];
      for (let XI = eI - (0, JL.p)(eI); XI + JL.c > LI; XI -= JL.c) {
        const aI = [];
        for (let AI = XI; AI < XI + JL.c; AI++) aI.push(AI < LI || AI > eI ? null : {
          day: AI,
          played: II.has(AI)
        });
        AI.push({
          start: XI,
          days: aI
        })
      }
      return AI
    }
    const CL = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function wL(II) {
      return II instanceof HTMLElement && void 0 !== II.dataset.day ? {
        element: II,
        day: Number(II.dataset.day)
      } : null
    }
    const mL = (0, AI.memo)((function(II) {
        var LI, eI, XI, aI;
        let {
          playDays: KI,
          hidden: SI,
          extraPlayedDay: fI,
          visibility: GI,
          onVisibilityChange: uI,
          userContext: yI,
          ownStreak: TI,
          streakSaveWaitMs: HI,
          lastInGameDays: vI,
          onStreakSaved: cI
        } = II;
        const {
          t: JI,
          selectedLanguage: BI
        } = (0, wI.C)(), [hI, pI] = (0, AI.useState)("last12Months"), [zI, dI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(null), {
          played: WI,
          lastDay: FI
        } = (0, AI.useMemo)((() => {
          const II = new Set((0, JL.l)(KI));
          return null !== fI && II.add(fI), {
            played: II,
            lastDay: Math.max((0, JL.k)(), ...II)
          }
        }), [KI, fI]), nI = (0, AI.useMemo)((() => new Set(null === TI || void 0 === TI ? void 0 : TI.savedPlayDays)), [null === TI || void 0 === TI ? void 0 : TI.savedPlayDays]), DI = (0, AI.useMemo)((() => new Set(null === TI || void 0 === TI ? void 0 : TI.frozenPlayDays)), [null === TI || void 0 === TI ? void 0 : TI.frozenPlayDays]), OI = null !== (LI = null === TI || void 0 === TI ? void 0 : TI.streakSavePrice) && void 0 !== LI ? LI : null, MI = null !== (eI = null === TI || void 0 === TI ? void 0 : TI.streakFreezePrice) && void 0 !== eI ? eI : null, NI = null !== OI, ZI = (0, AI.useMemo)((() => {
          if (!NI) return null;
          const II = function(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let AI = LI - 1; AI >= LI - eI; AI--)
              if (!II.has(AI)) return II.has(AI - 1) ? AI : null;
            return null
          }(new Set((0, JL.l)(KI)), FI);
          return null !== II && null !== vI && II >= vI.first && II <= vI.last ? null : II
        }), [NI, KI, FI, vI]), jI = null !== ZI || null !== MI, [QI, iI] = (0, AI.useState)(0), VI = (0, AI.useMemo)((() => {
          var II;
          const LI = null === vI ? null : null !== (II = vI.endedAt) && void 0 !== II ? II : Date.now(),
            eI = Math.max(Date.now() + HI, null === LI ? 0 : LI + 3e5);
          return eI > Date.now() ? eI : null
        }), [HI, vI, KI, QI]);
        (0, AI.useEffect)((() => {
          if (null === VI || !jI) return;
          const II = setTimeout((() => {
            cI().finally((() => {
              iI((II => II + 1))
            }))
          }), VI - Date.now());
          return () => {
            clearTimeout(II)
          }
        }), [VI, jI, cI]);
        const EI = (0, AI.useCallback)(((II, LI) => {
            UI(null === II ? null : {
              refusal: II,
              day: LI
            })
          }), []),
          [xI, YI] = (0, AI.useState)(null),
          rI = null === mI || null === ZI || mI.day !== ZI && "dayChanged" !== mI.refusal || "inGame" === mI.refusal && null === VI ? null : mI.refusal,
          RI = (0, JL.r)(FI),
          {
            weeks: qI,
            daysPlayed: tI,
            streak: gI
          } = (0, AI.useMemo)((() => {
            const {
              first: II,
              last: LI
            } = (0, JL.j)(hI, FI);
            let eI = 0;
            for (const AI of WI) AI >= II && AI <= LI && !DI.has(AI) && eI++;
            return {
              weeks: dL(WI, II, LI),
              daysPlayed: eI,
              streak: (0, JL.f)(WI, FI)
            }
          }), [WI, FI, hI, DI]),
          bI = (0, AI.useMemo)((() => {
            const II = [{
              value: "last12Months",
              label: JI("homePage:profileDaysPlayedLast12Months")
            }];
            for (let LI = RI; LI >= JL.e; LI--) II.push({
              value: String(LI),
              label: String(LI)
            });
            return II
          }), [RI, JI]),
          kI = (0, AI.useMemo)((() => new Intl.DateTimeFormat(BI.code, {
            month: "short",
            timeZone: "UTC"
          })), [BI.code]),
          IL = (0, AI.useMemo)((() => JL.v.map((II => ({
            value: II,
            label: JI(CL[II])
          })))), [JI]),
          LL = (0, AI.useCallback)((II => {
            if ("mouse" !== II.pointerType) return;
            const LI = wL(II.target),
              eI = II.target === II.currentTarget || II.target instanceof HTMLElement && II.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === LI && eI || dI(LI)
          }), []),
          eL = (0, AI.useCallback)((II => {
            "mouse" === II.pointerType && dI(null)
          }), []),
          AL = (0, AI.useCallback)((II => {
            dI(wL(II.target))
          }), []),
          XL = (0, AI.useCallback)((() => {
            dI(null)
          }), []);
        return (0, sI.jsxs)(PI.b, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [SI && (0, sI.jsxs)(sI.Fragment, {
            children: [(0, sI.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: JI("homePage:profileDaysPlayed")
            }), (0, sI.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: JI("homePage:profileDaysPlayedHidden")
            })]
          }), !SI && (0, sI.jsxs)(sI.Fragment, {
            children: [(0, sI.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, sI.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === tI ? JI("homePage:profileDaysPlayedCountOne") : JI("homePage:profileDaysPlayedCount", {
                  count: tI.toLocaleString(BI.code)
                })
              }), gI > 0 && (0, sI.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: JI("homePage:profileDaysPlayedStreak", {
                  count: gI.toLocaleString(BI.code)
                })
              }), (null !== OI || null !== MI) && (0, sI.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== ZI && null !== OI && (0, sI.jsx)(zL.d, {
                  day: ZI,
                  today: FI,
                  played: WI,
                  price: OI,
                  disabled: null !== VI,
                  userContext: yI,
                  onSaved: cI,
                  onError: EI
                }), null !== MI && (0, sI.jsx)(lI.e, {
                  held: null !== (XI = null === TI || void 0 === TI ? void 0 : TI.streakFreezes) && void 0 !== XI ? XI : 0,
                  price: MI,
                  disabled: null !== VI,
                  userContext: yI,
                  onBought: cI,
                  onError: YI
                })]
              }), (0, sI.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, sI.jsx)(BL.c, {
                  options: bI,
                  value: null !== (aI = bI.find((II => II.value === String(hI)))) && void 0 !== aI ? aI : bI[0],
                  onChange: II => {
                    dI(null), pI("last12Months" === II.value ? "last12Months" : Number(II.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== GI && (0, sI.jsx)(BL.c, {
                  options: IL,
                  value: GI,
                  label: JI("homePage:profileVisibility"),
                  onChange: II => {
                    II.value !== GI && uI(II.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, sI.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: LL,
              onPointerLeave: eL,
              onClick: AL,
              children: qI.map((II => {
                let {
                  start: LI,
                  days: eI
                } = II;
                const AI = function(II) {
                  for (const LI of II)
                    if (null !== LI && 1 === new Date(LI.day * oI.f).getUTCDate()) return LI.day;
                  return null
                }(eI);
                return (0, sI.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, sI.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === AI ? null : kI.format(AI * oI.f)
                  }), eI.map(((II, LI) => (0, sI.jsx)("div", {
                    className: CI()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === II || void 0 === II ? void 0 : II.played,
                      PlayerProfilePlayGraphSaved: null !== II && nI.has(II.day),
                      PlayerProfilePlayGraphFrozen: null !== II && DI.has(II.day),
                      PlayerProfilePlayGraphOutside: null === II,
                      PlayerProfilePlayGraphShown: null !== II && II.day === (null === zI || void 0 === zI ? void 0 : zI.day)
                    }),
                    "data-day": null === II ? void 0 : II.day
                  }, LI)))]
                }, LI)
              }))
            }), null !== zI && (0, sI.jsx)(hL.g, {
              reference: zI.element,
              placement: "top",
              className: "",
              onPressOutside: XL,
              children: DI.has(zI.day) ? JI("streakSave:frozenDay", {
                day: (0, pL.c)(BI.code, zI.day)
              }) : nI.has(zI.day) ? JI("streakSave:savedDay", {
                day: (0, pL.c)(BI.code, zI.day)
              }) : (0, pL.c)(BI.code, zI.day)
            }), null !== rI && (0, sI.jsx)(zL.e, {
              refusal: rI
            }), null === rI && null !== xI && (0, sI.jsx)(zL.e, {
              refusal: xI
            }), null === rI && null === xI && jI && null !== VI && (0, sI.jsx)(zL.f, {})]
          })]
        })
      })),
      UL = {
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
      sL = (Object.keys(UL), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function WL(II) {
      if ("string" !== typeof II) return null;
      const LI = II.indexOf(":"),
        eI = II.slice(0, LI),
        AI = II.slice(LI + 1);
      return LI <= 0 || ! function(II) {
        return "string" === typeof II && Object.prototype.hasOwnProperty.call(UL, II)
      }(eI) || ! function(II) {
        return "string" === typeof II && sL.test(II)
      }(AI) ? null : {
        family: eI,
        month: AI
      }
    }

    function FL(II) {
      return null !== WL(II)
    }

    function lL(II) {
      return UL[WL(II).family]
    }

    function nL(II) {
      const [LI, eI] = II.split("-").map(Number);
      return Date.UTC(LI, eI - 1, 1)
    }
    var DL = eI(1736),
      OL = eI(4871);
    const ML = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function NL() {
      const {
        t: II,
        selectedLanguage: LI
      } = (0, wI.C)(), eI = (0, AI.useMemo)((() => new Intl.DateTimeFormat(LI.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [LI.code]);
      return LI => {
        const {
          month: AI
        } = WL(LI);
        return II(lL(LI).nameKey, {
          month: eI.format(nL(AI))
        })
      }
    }

    function ZL(II) {
      var LI;
      let {
        profileTags: eI
      } = II;
      const {
        t: AI
      } = (0, wI.C)(), XI = NL(), aI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.tags.filter(FL)) && void 0 !== LI ? LI : [];
      return eI && 0 !== aI.length ? (0, sI.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, sI.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: AI("homePage:profileTagsTitle")
        }), (0, sI.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: aI.map((II => {
            const LI = XI(II);
            return (0, sI.jsx)("button", {
              type: "button",
              className: CI()("PlayerProfileTag", ML[lL(II).rarity]),
              onClick: () => {
                var LI;
                DL.NotificationProvider.showCustomPopup({
                  body: (0, sI.jsx)(QL, {
                    tag: II,
                    holders: eI.holders[II],
                    detail: null === (LI = eI.details) || void 0 === LI ? void 0 : LI[II]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: LI
            }, II)
          }))
        })]
      }) : null
    }
    const jL = {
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

    function QL(II) {
      let {
        tag: LI,
        holders: eI,
        detail: AI
      } = II;
      const {
        t: XI
      } = (0, wI.C)(), aI = NL(), {
        rarity: KI,
        descriptionKey: SI
      } = lL(LI), fI = function(II) {
        const {
          t: LI
        } = (0, wI.C)();
        if (!II) return null;
        const eI = [];
        void 0 !== II.place && eI.push(LI("homePage:profileTagDetailPlace", {
          place: II.place
        }));
        const AI = void 0 !== II.team ? jL[II.team] : void 0;
        return AI && (eI.push(LI(AI.team)), void 0 !== II.teamWon && eI.push(LI(II.teamWon ? AI.won : AI.lost))), eI.length > 0 ? eI.join(" \xb7 ") : null
      }(AI);
      let GI = null;
      return 1 === eI ? GI = XI("homePage:profileTagOnlyHolder") : void 0 !== eI && (GI = XI("homePage:profileTagHolders", {
        count: eI
      })), (0, sI.jsxs)("div", {
        className: CI()("PlayerProfileTagDetail", ML[KI]),
        children: [(0, sI.jsx)(OL.e, {
          tier: KI,
          className: "PlayerProfileTagDetailRarity"
        }), (0, sI.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: aI(LI)
        }), (0, sI.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: XI(SI)
        }), null !== fI && (0, sI.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: fI
        }), null !== GI && (0, sI.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: GI
        })]
      })
    }
    var iL = eI(9892),
      VL = eI(9994);

    function EL(II) {
      let {
        name: LI,
        isOwnProfile: eI,
        source: AI,
        goTo: XI,
        openFullList: aI,
        openOverlay: KI = iL.d
      } = II;
      const {
        t: SI
      } = (0, wI.C)();
      return (0, sI.jsx)(VL.g, {
        className: "PlayerProfileMatchHistory",
        title: SI("matchHistory:title"),
        texts: (0, iL.c)(SI, LI, eI),
        source: AI,
        onOpen: II => {
          KI({
            name: LI,
            isOwnProfile: eI,
            source: AI,
            start: {
              kind: "match",
              entry: II
            },
            goTo: XI
          })
        },
        onSeeMore: aI,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var xL = eI(7446),
      YL = eI(10009),
      rL = eI(10020),
      RL = eI(9974),
      qL = eI(9876);
    const tL = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      gL = JL.v;
    var PL = eI(6488),
      bL = eI(4953),
      kL = eI(1559);
    const oL = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      Ie = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      Le = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      ee = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function Ae(II) {
      let {
        labelKey: LI,
        noteKey: eI,
        values: AI,
        valueLabelKeys: XI,
        value: aI,
        onChange: KI,
        className: SI
      } = II;
      const {
        t: fI
      } = (0, wI.C)();
      return (0, sI.jsxs)("div", {
        className: void 0 === SI ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${SI}`,
        children: [(0, sI.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: fI(LI)
        }), void 0 !== eI && (0, sI.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: fI(eI)
        }), (0, sI.jsx)(bL.b, {
          options: AI.map((II => ({
            value: II,
            label: fI(XI[II])
          }))),
          value: aI,
          onChange: KI,
          ariaLabel: fI(LI)
        })]
      })
    }

    function Xe(II) {
      let {
        privacy: LI,
        setPrivacy: eI
      } = II;
      const {
        t: AI
      } = (0, wI.C)();
      return (0, sI.jsxs)(sI.Fragment, {
        children: [(0, sI.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, sI.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: AI("friendsFeed:privacyTitle")
          }), (0, sI.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: AI("friendsFeed:privacySubtitle")
          })]
        }), (0, sI.jsx)(Ae, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: qL.f,
          valueLabelKeys: Le,
          value: LI.ffPlays,
          onChange: II => {
            eI("ffPlays", II)
          }
        }), (0, sI.jsx)(Ae, {
          labelKey: "friendsFeed:privacyStreaks",
          values: qL.i,
          valueLabelKeys: ee,
          value: LI.ffStreaks,
          onChange: II => {
            eI("ffStreaks", II)
          }
        })]
      })
    }

    function ae(II) {
      var LI;
      let {
        privacy: eI,
        setVisibility: AI,
        setFeedPrivacy: XI
      } = II;
      const {
        t: aI
      } = (0, wI.C)(), KI = (0, PL.e)(eI), SI = null === KI || void 0 === KI ? void 0 : KI.profile, fI = null !== (LI = null === KI || void 0 === KI ? void 0 : KI.feed) && void 0 !== LI ? LI : null;
      return (0, sI.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, sI.jsx)(kL.c, {
          children: aI("homePage:profilePrivacy")
        }), (0, sI.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [tL.map((II => {
            var LI;
            return (0, sI.jsx)(Ae, {
              labelKey: oL[II],
              noteKey: Ie[II],
              values: gL,
              valueLabelKeys: CL,
              value: null !== (LI = null === SI || void 0 === SI ? void 0 : SI[II]) && void 0 !== LI ? LI : null,
              onChange: LI => {
                AI(II, LI)
              }
            }, II)
          })), fI && (0, sI.jsx)(Xe, {
            privacy: fI,
            setPrivacy: XI
          })]
        })]
      })
    }

    function Ke(II) {
      let {
        privacy: LI,
        setVisibility: eI,
        feedPrivacy: XI,
        setFeedPrivacy: aI
      } = II;
      const {
        t: KI
      } = (0, wI.C)(), SI = (0, AI.useMemo)((() => new PL.b), []);
      (0, AI.useEffect)((() => {
        SI.set({
          profile: LI,
          feed: XI
        })
      }), [SI, LI, XI]);
      const fI = (0, AI.useRef)(eI);
      fI.current = eI;
      const GI = (0, AI.useRef)(aI);
      GI.current = aI;
      const uI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => () => {
        var II;
        null === (II = uI.current) || void 0 === II || II.tearDownNotification()
      }), []), (0, sI.jsxs)(PI.b, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var II;
          null === (II = uI.current) || void 0 === II || II.tearDownNotification(), uI.current = DL.NotificationProvider.showCustomPopup({
            body: (0, sI.jsx)(ae, {
              privacy: SI,
              setVisibility: (II, LI) => {
                fI.current(II, LI)
              },
              setFeedPrivacy: (II, LI) => {
                GI.current(II, LI)
              }
            })
          })
        },
        children: [(0, sI.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, sI.jsx)(mI.d, {
            name: "lock"
          })
        }), (0, sI.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, sI.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: KI("homePage:profilePrivacy")
          }), (0, sI.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: KI("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, sI.jsx)(mI.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const Se = (0, AI.lazy)(MI.d);

    function fe(II) {
      var LI, eI;
      let {
        profile: XI,
        isOwnProfile: aI,
        userContext: KI,
        loginMode: SI,
        ownPrivacy: {
          privacy: fI,
          setVisibility: GI
        },
        friendsFeed: uI,
        ownAchievementsPlayer: yI,
        refetchProfile: TI,
        matchHistorySource: HI
      } = II;
      const vI = (0, eL.useNavigatePreserveSearch)(),
        cI = (0, AI.useCallback)((II => {
          GI("playDays", II)
        }), [GI]);
      if (!XI) return (0, sI.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, sI.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, sI.jsx)(JI.e, {})
        })
      });
      const BI = aI && KI.playerHasRank("youtuber"),
        hI = null === IL || void 0 === IL ? void 0 : IL.Loader,
        pI = (0, RL.D)(XI),
        zI = (0, xL.g)({
          urlId: XI.urlId,
          name: XI.player.name
        });
      return (0, sI.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === SI && (0, sI.jsx)(bI, {
          mode: "prominent"
        }), (0, sI.jsx)(TL, {
          profile: XI
        }), (0, sI.jsx)(ZL, {
          profileTags: XI.profileTags
        }), aI && (0, sI.jsx)(GL, {}), void 0 !== XI.playDays && (0, sI.jsx)(mL, {
          playDays: XI.playDays,
          hidden: !0 === XI.playDaysHidden,
          extraPlayedDay: aI && void 0 !== XI.playDaysVisibility ? (0, LL.c)(XI.player.name) : null,
          visibility: null !== (LI = null === fI || void 0 === fI ? void 0 : fI.playDays) && void 0 !== LI ? LI : null,
          onVisibilityChange: cI,
          userContext: KI,
          ownStreak: aI ? XI : null,
          streakSaveWaitMs: aI && null !== (eI = XI.streakSaveWaitMs) && void 0 !== eI ? eI : 0,
          lastInGameDays: aI ? (0, LL.b)(XI.player.name) : null,
          onStreakSaved: TI
        }, XI.player.name), null !== HI && (0, sI.jsx)(EL, {
          name: XI.player.name,
          isOwnProfile: aI,
          source: HI,
          goTo: vI,
          openFullList: () => {
            const II = (0, xL.b)({
              urlId: XI.urlId,
              name: XI.player.name
            });
            null === II ? (0, iL.d)({
              name: XI.player.name,
              isOwnProfile: aI,
              source: HI,
              start: {
                kind: "list"
              },
              goTo: vI
            }) : vI(II)
          }
        }, `matchHistory:${XI.player.name}`), null !== pI && (0, sI.jsx)(rL.b, {
          clips: pI,
          saver: aI ? YL.h : null,
          goTo: vI,
          openFullList: null === zI ? null : () => {
            vI(zI)
          }
        }, `savedMatches:${XI.player.name}`), hI && (0, sI.jsx)(AI.Suspense, {
          fallback: null,
          children: (0, sI.jsx)(hI, {
            player: aI ? yI : XI.player,
            isOwnProfile: aI
          })
        }), (XI.socialLinks.length > 0 || BI) && (0, sI.jsx)(cL.c, {
          socialLinks: XI.socialLinks,
          editable: BI,
          userContext: KI,
          onLinksUpdated: TI
        }), (0, sI.jsx)(vL, {
          releasedGames: XI.releasedGames
        }), uI.feed && (0, sI.jsx)(AI.Suspense, {
          fallback: null,
          children: (0, sI.jsx)(Se, {
            feed: uI.feed
          })
        }), ("quiet" === SI || "quietSignOutOnly" === SI) && (0, sI.jsx)(bI, {
          mode: SI
        }), aI && void 0 !== XI.privacy && null !== fI && (0, sI.jsx)(Ke, {
          privacy: fI,
          setVisibility: GI,
          feedPrivacy: uI.privacy,
          setFeedPrivacy: uI.setPrivacy
        })]
      })
    }
    var Ge = eI(97);

    function ue() {
      var II, LI, eI, dI;
      const wI = (0, GI.u)(),
        {
          playerName: mI,
          playerUrlName: UI
        } = (0, XI.z)(),
        nI = (0, XI.r)(),
        iI = (0, aI.d)(nI.pathname),
        EI = iI && ("urlId" in iI ? `urlId:${iI.urlId}` : `name:${iI.lowerCaseName}`),
        xI = (0, AI.useRef)(EI);
      xI.current = EI;
      const {
        userContext: YI,
        isUserContextUpdating: rI
      } = (0, HI.d)(), tI = (0, AI.useRef)(null), gI = (0, AI.useRef)(null), PI = (0, AI.useRef)(null), bI = (0, AI.useRef)(!1), LL = (0, AI.useRef)(null), [AL, XL] = (0, AI.useState)((() => {
        const II = iI && hI.c.peek(YI, iI);
        return II ? {
          status: "loaded",
          profile: II,
          playerKey: EI
        } : {
          status: "loading"
        }
      })), [aL, KL] = (0, AI.useState)(0);
      (0, AI.useEffect)(BI.g, []), (0, TI.e)();
      const [SL] = (0, AI.useState)(pI.n), {
        isOwnPath: fL,
        ownNamePlayer: GL,
        ownAchievementsPlayer: uL
      } = function(II, LI, eI) {
        var XI;
        const aI = LI.getPlayerName(),
          KI = !eI && null !== II && "lowerCaseName" in II && "" !== aI && II.lowerCaseName === aI.toLowerCase(),
          SI = (0, AI.useMemo)((() => ({
            name: aI
          })), [aI]);
        (0, AI.useEffect)((() => {
          KI && (null === IL || void 0 === IL || IL.prefetch(LI, SI))
        }), [KI, LI]);
        const fI = null !== (XI = LI.getPlayerCosmetics().nameColour) && void 0 !== XI ? XI : kI.c,
          GI = (0, AI.useMemo)((() => {
            const II = LI.getPlayerRanks();
            return {
              name: aI,
              ranks: II,
              nameColour: (0, oI.ec)(II, fI)
            }
          }), [LI, aI, fI]);
        return {
          isOwnPath: KI,
          ownNamePlayer: GI,
          ownAchievementsPlayer: SI
        }
      }(iI, YI, rI);
      (0, AI.useEffect)((() => {
        var II, LI;
        if (rI) return;
        if (!iI) return void XL({
          status: "notFound",
          playerKey: EI
        });
        const eI = "urlId" in iI && (null === (II = gI.current) || void 0 === II ? void 0 : II.urlId) === iI.urlId && PI.current === YI;
        if (eI && bI.current) return;
        const AI = eI ? null : hI.c.peek(YI, iI);
        let XI = !1;
        const aI = II => "loaded" === II.status && (II.playerKey === EI || "urlId" in iI && II.profile.urlId === iI.urlId);
        AI ? (PI.current = YI, bI.current = !1, XL({
          status: "loaded",
          profile: AI,
          playerKey: EI
        }), hI.c.invalidate(iI)) : XL((II => aI(II) ? II : {
          status: "loading"
        }));
        return (null !== (LI = (0, fI.g)(YI, iI)) && void 0 !== LI ? LI : (0, SI.g)(YI, iI)).then((II => {
          XI || ("loaded" === II.status && (PI.current = YI, bI.current = !0), XL((LI => "failed" === II.status && aI(LI) ? LI : {
            ...II,
            playerKey: EI
          })))
        })), () => {
          XI = !0
        }
      }), [rI, EI, YI, aL]);
      const yL = "loading" === AL.status || AL.playerKey === EI || "loaded" === AL.status && !!iI && "urlId" in iI && AL.profile.urlId === iI.urlId ? AL : {
          status: "loading"
        },
        TL = "loaded" === yL.status ? yL.profile : null,
        HL = "loading" === yL.status ? null : (0, SI.d)(yL),
        vL = null !== TL && void 0 !== TL && TL.urlId ? (0, aI.h)({
          urlId: TL.urlId,
          name: TL.player.name
        }) : null;
      (0, uI.e)(vL);
      const cL = null !== TL && void 0 !== TL && TL.player.cosmetics.profileEffect ? zI.c[TL.player.cosmetics.profileEffect] : void 0,
        JL = null !== TL && !rI && YI.getPlayerName().toLowerCase() === TL.player.name.toLowerCase(),
        BL = (0, NI.d)(null === TL || void 0 === TL ? void 0 : TL.player.name),
        hL = JL || fL;
      gI.current = TL;
      const pL = (0, AI.useCallback)((() => {
          if (!iI) return Promise.resolve(!1);
          hI.c.invalidate(iI);
          const II = hI.c.get(YI, iI).then((LI => {
            const eI = LL.current;
            return eI && eI !== II ? eI : xI.current === EI && (bI.current = !0, XL({
              status: "loaded",
              profile: LI,
              playerKey: EI
            }), !0)
          })).catch((LI => {
            console.error("Failed to refresh user profile", LI);
            const eI = LL.current;
            return !(!eI || eI === II) && eI
          }));
          return LL.current = II, II
        }), [EI, YI]),
        zL = (0, AI.useMemo)((() => function(II) {
          return null !== II && void 0 !== II && II.privacy ? II.privacy : void 0 === (null === II || void 0 === II ? void 0 : II.playDaysVisibility) ? null : {
            playDays: II.playDaysVisibility
          }
        }(TL)), [TL]),
        dL = (0, MI.h)(YI, hL ? MI.f : BL && null !== (II = null === TL || void 0 === TL ? void 0 : TL.urlId) && void 0 !== II ? II : null),
        CL = dL.refetch,
        wL = (0, AI.useCallback)((II => ("playDays" !== II && "timePlayed" !== II || CL(), pL())), [pL, CL]),
        mL = function(II, LI, eI, XI) {
          const {
            picks: aI,
            setPick: KI
          } = (0, DI.d)(II, LI, OI, XI, "Failed to set profile visibility");
          return {
            privacy: (0, AI.useMemo)((() => null === eI ? null : {
              ...eI,
              ...aI
            }), [eI, aI]),
            setVisibility: KI
          }
        }(YI, null !== (LI = null === TL || void 0 === TL ? void 0 : TL.player.name) && void 0 !== LI ? LI : null, zL, wL),
        UL = function(II) {
          const {
            userContext: LI,
            isUserContextUpdating: eI
          } = (0, HI.d)(), AI = (0, qI.e)({
            enabled: II && !eI
          });
          return II && null !== AI ? LI.isLoggedIn() ? AI.length > 0 ? "quiet" : jI.featureFlags.useLogin ? "quietSignOutOnly" : null : AI.length > 0 ? "prominent" : null : null
        }(hL),
        {
          isEditingName: sL,
          startEditingName: WL,
          stopEditingName: FL,
          onOwnNameChanged: lL
        } = function(II, LI, eI, XI) {
          const KI = (0, eL.useNavigatePreserveSearch)(),
            [SI, fI] = (0, AI.useState)(!1),
            GI = (0, AI.useRef)(null);
          return (0, AI.useEffect)((() => {
            fI(!1)
          }), [II]), {
            isEditingName: SI,
            startEditingName: (0, AI.useCallback)((II => {
              GI.current = II, fI(!0)
            }), []),
            stopEditingName: (0, AI.useCallback)((() => {
              fI(!1)
            }), []),
            onOwnNameChanged: (0, AI.useCallback)((II => {
              var AI;
              const SI = GI.current;
              GI.current = null;
              const uI = null !== SI && (null === (AI = LI.current) || void 0 === AI ? void 0 : AI.player.name) === SI.player.name && LI.current.urlId === SI.urlId;
              (0, Ge.unstable_batchedUpdates)((() => {
                fI(!1), uI && SI.urlId && eI((LI => "loaded" !== LI.status || LI.profile.urlId !== SI.urlId ? LI : {
                  ...LI,
                  profile: {
                    ...LI.profile,
                    player: {
                      ...LI.profile.player,
                      name: II
                    }
                  }
                }))
              })), uI && (SI.urlId ? XI() : KI((0, aI.h)({
                name: II
              }), {
                replace: !0
              }))
            }), [XI, LI, eI])
          }
        }(EI, gI, XL, pL);
      ! function(II, LI, eI, XI, KI) {
        const SI = (0, eL.useNavigatePreserveSearch)(),
          fI = (0, AI.useRef)(null);
        (0, AI.useEffect)((() => {
          if (KI || !II) return;
          if (LI) return void(fI.current = {
            playerKey: eI,
            userContext: XI
          });
          const AI = fI.current;
          if (fI.current = null, (null === AI || void 0 === AI ? void 0 : AI.playerKey) !== eI || AI.userContext === XI) return;
          const GI = XI.getPlayerName();
          GI ? SI((0, aI.h)({
            name: GI
          }), {
            replace: !0
          }) : (0, eL.navigateToHomePage)()
        }), [KI, II, LI, eI, XI])
      }(TL, JL, EI, YI, rI), (0, QI.e)((() => {
        sL ? FL() : (0, pI.j)()
      }));
      const nL = (0, AI.useRef)(!1);
      (0, AI.useEffect)((() => {
        nL.current = (0, yI.g)(nI.state) || nL.current && (0, uI.c)(nI.state)
      }), [nI.key]);
      const DL = !(0, uI.b)(vL, nI.pathname);
      (0, AI.useEffect)((() => {
        nL.current && TL && JL && DL && (nL.current = !1, WL(TL))
      }), [TL, JL, DL, EI, WL]), (0, lI.h)(JL ? TL : null, YI, pL);
      const OL = (0, FI.p)().version;
      (0, AI.useEffect)((() => {
        OL > 0 && JL && pL()
      }), [OL]);
      const ML = "loading" === yL.status && fL,
        NL = YI.getPlayerCosmetics(),
        ZL = (0, AI.useRef)(null);
      ZL.current = ML ? NL : null;
      const jL = TL ? TL.player.cosmetics : NL,
        QL = function(II, LI, eI, XI) {
          const aI = (0, AI.useCallback)((() => {
            var II, AI, aI;
            const KI = null !== (II = null === (AI = LI.current) || void 0 === AI ? void 0 : AI.player.cosmetics) && void 0 !== II ? II : null === XI || void 0 === XI ? void 0 : XI.current;
            return !(!KI || null === (aI = eI.current) || void 0 === aI || !aI.isReady()) && (eI.current.setAllCosmetics(KI), !0)
          }), [LI, eI, XI]);
          return (0, AI.useEffect)((() => {
            if (!II) return;
            let LI, eI = !1;
            const AI = () => {
              eI || aI() || (LI = setTimeout(AI, 100))
            };
            return AI(), () => {
              eI = !0, clearTimeout(LI)
            }
          }), [II, aI]), aI
        }(TL, gI, tI, ZL),
        iL = (0, AI.useMemo)((() => iI && !rI ? (0, YL.d)(YI, iI, JL) : null), [EI, YI, rI, JL]);
      return (0, sI.jsxs)("div", {
        className: CI()("PlayerProfile", {
          PlayerProfilePortrait: wI,
          PlayerProfileContinued: SL
        }),
        children: [HL && (0, sI.jsx)(KI.b, {
          meta: HL
        }), (0, sI.jsx)(pI.c, {
          effect: cL && (0, sI.jsx)(cL, {}),
          children: TL && !rI && !JL && jI.featureFlags.useSocialFeatures && (0, sI.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, sI.jsx)(ZI.d, {
              playerName: TL.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === yL.status && !ML && (0, sI.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, sI.jsx)(JI.e, {})
        }), ("notFound" === yL.status || "failed" === yL.status) && (0, sI.jsx)(WI, {
          status: yL.status,
          shownName: null !== UI && void 0 !== UI ? UI : mI,
          onRetry: () => {
            KL((II => II + 1))
          }
        }), (TL || ML) && (0, sI.jsxs)("div", {
          className: CI()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== IL
          }),
          children: [(0, sI.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(JL || !TL) && (0, sI.jsx)(VI, {
              player: null !== (eI = null === TL || void 0 === TL ? void 0 : TL.player) && void 0 !== eI ? eI : GL,
              isEditing: null !== TL && sL,
              onEdit: TL ? () => {
                WL(TL)
              } : void 0,
              onClose: FL,
              onRenamed: lL
            }), TL && !JL && (0, sI.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, sI.jsx)(vI.b, {
                text: (0, cI.l)(TL.player.ranks, TL.player.name, TL.player.nameColour),
                friendBadgeFor: BL ? TL.player.name : void 0
              })
            }), (0, sI.jsx)("div", {
              className: CI()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (dI = jL.back) && void 0 !== dI ? dI : "back_none")
              }),
              children: (0, sI.jsx)(BI.c, {
                ref: tI,
                loadingOutfit: jL,
                onReady: () => {
                  QL()
                }
              })
            }), JL && (0, sI.jsx)(RI, {
              previewRef: tI,
              onClosed: () => {
                pL()
              }
            })]
          }), (0, sI.jsx)(fe, {
            profile: TL,
            isOwnProfile: JL,
            userContext: YI,
            loginMode: UL,
            ownPrivacy: mL,
            friendsFeed: dL,
            ownAchievementsPlayer: uL,
            refetchProfile: pL,
            matchHistorySource: iL
          })]
        })]
      })
    }
  },
  10020: (II, LI, eI) => {
    eI.d(LI, {
      b: () => HI,
      e: () => cI,
      g: () => vI
    });
    eI(9900);
    var AI = eI(73),
      XI = eI(9996),
      aI = eI(1438),
      KI = eI(1736),
      SI = eI(1887),
      fI = eI(1853),
      GI = eI(1771),
      uI = eI(9979),
      yI = eI(9974),
      TI = eI(1336);

    function HI(II) {
      let {
        clips: LI,
        saver: eI,
        goTo: KI,
        openFullList: fI
      } = II;
      const {
        t: GI
      } = (0, aI.C)(), [uI, yI] = (0, AI.useState)(!1), HI = vI(LI);
      if (0 === HI.length) return null;
      const JI = HI.length > XI.c && !uI;
      return (0, TI.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, TI.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: GI("matchHistory:savedMatches")
        }), (0, TI.jsx)(cI, {
          clips: JI ? HI.slice(0, XI.c) : HI,
          saver: eI,
          goTo: KI
        }), JI && (0, TI.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === fI ? yI(!0) : fI()
          },
          ...(0, SI.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: GI("matchHistory:seeMore")
        })]
      })
    }

    function vI(II) {
      const {
        removed: LI
      } = (0, uI.p)();
      return II.filter((II => !LI.has(II.key)))
    }

    function cI(II) {
      let {
        clips: LI,
        saver: eI,
        goTo: XI
      } = II;
      const {
        t: HI,
        selectedLanguage: vI
      } = (0, aI.C)(), [cI, JI] = (0, AI.useState)(new Set), [BI] = (0, AI.useState)(Date.now), hI = (0, aI.o)(vI.code, "homePage:profileTimeAgo");
      return (0, TI.jsx)("div", {
        className: "MatchHistoryRows",
        children: LI.map((II => {
          const LI = (0, yI.t)(II.game);
          return (0, TI.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, TI.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                XI((0, yI.x)(II.key, II.game))
              },
              ...(0, SI.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: II.game
              }),
              children: [(0, TI.jsx)(GI.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, TI.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, TI.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === LI ? II.game : HI(LI)
                }), (0, TI.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: HI("homePage:profileTimeAgo", {
                    time: (0, yI.y)(hI, II.at, BI)
                  })
                })]
              }), (0, TI.jsx)("span", {
                className: "VisuallyHidden",
                children: HI("matchHistory:watch")
              })]
            }), null !== eI && (0, TI.jsx)(fI.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: HI("matchHistory:removeSaved"),
              title: HI("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: cI.has(II.clipId),
              onClick: () => {
                !async function(II, LI) {
                  const {
                    clipId: eI
                  } = LI;
                  if (!0 !== await KI.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  JI((II => new Set([...II, eI])));
                  const AI = await II.remove(eI);
                  JI((II => {
                    const LI = new Set(II);
                    return LI.delete(eI), LI
                  })), AI ? (0, uI.f)(LI.key) : KI.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(eI, II)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: II.game
              },
              children: (0, TI.jsx)(GI.d, {
                name: "trash-can"
              })
            })]
          }, II.clipId)
        }))
      })
    }
  },
  38871: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(6928),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(1853),
      GI = eI(1905),
      uI = eI(1736),
      yI = eI(4307),
      TI = eI(1533),
      HI = eI(1336);
    const vI = {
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

    function cI(II) {
      let {
        platform: LI
      } = II;
      const eI = "youtube" === LI;
      return (0, HI.jsxs)("span", {
        className: XI()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: eI
        }),
        children: [eI && (0, HI.jsx)(yI.b, {
          variant: "white"
        }), !eI && (0, HI.jsx)(SI.d, {
          name: vI[LI].icon,
          kit: "brands"
        })]
      })
    }

    function JI(II) {
      let {
        platform: LI,
        link: eI,
        editable: AI,
        userContext: XI,
        onLinksUpdated: yI
      } = II;
      const {
        t: JI
      } = (0, KI.C)(), BI = vI[LI];
      if (!eI && !AI) return null;

      function hI() {
        var II;
        if (!XI || !yI) return;
        uI.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: BI.name
            }
          },
          prefixText: aI.t[LI],
          placeholderText: "playBloxd",
          initialValue: null !== (II = null === eI || void 0 === eI ? void 0 : eI.handle) && void 0 !== II ? II : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: eI ? "general:remove" : void 0
        }).getResult().then((async II => {
          if ("notificationTornDown" !== II && null !== II) try {
            "submit" === II.type ? await GI.b.setSocialLink(XI, LI, II.value) : await GI.b.clearSocialLink(XI, LI), yI()
          } catch (eI) {
            console.error("Failed to update social link", eI), uI.NotificationProvider.showAlertPopup({
              title: eI.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (eI) {
        const II = `@${eI.handle}`;
        return (0, HI.jsxs)(TI.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": BI.color
          },
          href: eI.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, HI.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, HI.jsx)(cI, {
              platform: LI
            }), (0, HI.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, HI.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: II
              })
            })]
          }), AI && (0, HI.jsx)(TI.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fI.fb)({
              stopPropagation: !0
            }),
            onClick: II => {
              II.stopPropagation(), II.preventDefault(), hI()
            },
            children: (0, HI.jsx)(SI.d, {
              name: "pen-to-square"
            })
          }), !AI && (0, HI.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, HI.jsx)(SI.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, HI.jsxs)(TI.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": BI.color
        },
        ...(0, fI.fb)(),
        onClick: () => {
          hI()
        },
        children: [(0, HI.jsx)(cI, {
          platform: LI
        }), (0, HI.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, HI.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: BI.name
          }), (0, HI.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: JI("homePage:profileSocialLinkAdd")
          })]
        }), (0, HI.jsx)(TI.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, HI.jsx)(SI.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function BI(II) {
      let {
        socialLinks: LI,
        editable: eI = !1,
        userContext: AI,
        onLinksUpdated: XI
      } = II;
      if (!eI && 0 === LI.length) return null;
      const KI = new Map(LI.map((II => [II.platform, II]))),
        SI = eI ? aI.r : LI.map((II => II.platform));
      return (0, HI.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, HI.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: SI.map((II => (0, HI.jsx)(JI, {
            platform: II,
            link: KI.get(II),
            editable: eI,
            userContext: AI,
            onLinksUpdated: XI
          }, II)))
        })
      })
    }
  },
  9880: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      f: () => SI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1905),
      aI = eI(9884);

    function KI() {
      return eI.e(184).then((() => eI(43807)))
    }
    const SI = "own";

    function fI(II, LI, eI) {
      return XI.b.setFriendsFeedPrivacy(II, LI, eI)
    }

    function GI(II, LI) {
      var eI;
      const [GI, uI] = (0, AI.useState)(null), [yI, TI] = (0, AI.useState)(null), HI = (0, AI.useRef)({
        userContext: II,
        target: LI
      });
      HI.current = {
        userContext: II,
        target: LI
      };
      const vI = (0, AI.useRef)(0),
        cI = (0, AI.useCallback)(((II, LI) => {
          const eI = () => HI.current.userContext === II && HI.current.target === LI;
          if (!eI()) return Promise.resolve(!1);
          const AI = ++vI.current;
          return TI(null), XI.b.getFriendsFeed(II, LI === SI ? null : LI).then((XI => {
            if (AI !== vI.current || !eI()) return !1;
            const aI = null === XI.ffEntries ? null : {
              entries: XI.ffEntries,
              players: XI.ffPlayers,
              isOwn: LI === SI,
              viewerName: II.getPlayerName(),
              fetchedAt: Date.now()
            };
            return uI({
              userContext: II,
              target: LI,
              feed: aI,
              privacy: XI.ffPrivacy
            }), TI(null), !0
          }), (XI => (console.error("Failed to get the friends feed", XI), AI === vI.current && eI() && TI({
            userContext: II,
            target: LI
          }), !1)))
        }), []),
        JI = (0, AI.useCallback)((() => {
          vI.current++
        }), []),
        BI = (0, AI.useCallback)((() => null === LI ? Promise.resolve(!1) : cI(II, LI)), [II, LI, cI]),
        {
          picks: hI,
          setPick: pI
        } = (0, aI.d)(II, LI, fI, BI, "Failed to set friends feed privacy");
      (0, AI.useEffect)((() => {
        if (null !== LI) return KI(), cI(II, LI), JI
      }), [II, LI, cI, JI]);
      const zI = (null === GI || void 0 === GI ? void 0 : GI.target) === LI && GI.userContext === II ? GI : null,
        dI = (0, AI.useMemo)((() => null !== zI && void 0 !== zI && zI.privacy ? {
          ...zI.privacy,
          ...hI
        } : null), [zI, hI]);
      let CI = "waiting";
      return zI ? CI = "answered" : (null === yI || void 0 === yI ? void 0 : yI.target) === LI && yI.userContext === II && (CI = "failed"), {
        feed: null !== (eI = null === zI || void 0 === zI ? void 0 : zI.feed) && void 0 !== eI ? eI : null,
        privacy: dI,
        answer: CI,
        setPrivacy: pI,
        refetch: BI
      }
    }
  },
  9884: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73),
      XI = eI(1736);

    function aI(II, LI, eI) {
      const AI = {
        ...II
      };
      return AI[LI] = eI, AI
    }

    function KI(II, LI, eI, KI, SI) {
      const [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(LI);
      uI !== LI && (yI(LI), GI(null));
      const TI = (0, AI.useRef)({}),
        HI = (0, AI.useRef)(0),
        vI = (0, AI.useRef)(null),
        cI = (0, AI.useRef)({}),
        JI = (0, AI.useRef)(!0);
      (0, AI.useEffect)((() => (JI.current = !0, () => {
        JI.current = !1
      })), []);
      const BI = (0, AI.useCallback)(((II, LI, eI) => {
          GI((AI => {
            const XI = (null === AI || void 0 === AI ? void 0 : AI.userContext) === II ? AI.bySection : {};
            return {
              userContext: II,
              bySection: aI(XI, LI, eI)
            }
          }))
        }), []),
        hI = (0, AI.useCallback)(((LI, AI) => {
          var fI;
          const GI = ++HI.current;
          TI.current[LI] = GI, BI(II, LI, AI);
          const uI = () => TI.current[LI] === GI;
          cI.current[LI] = (null !== (fI = cI.current[LI]) && void 0 !== fI ? fI : Promise.resolve()).then((() => eI(II, LI, AI))).then((() => {
            var eI;
            const XI = (null === (eI = vI.current) || void 0 === eI ? void 0 : eI.userContext) === II ? vI.current.bySection : {};
            vI.current = {
              userContext: II,
              bySection: aI(XI, LI, AI)
            }, uI() && KI(LI)
          }), (eI => {
            if (console.error(SI, LI, eI), uI()) {
              if (JI.current) {
                BI(II, LI, (() => {
                  var eI;
                  return (null === (eI = vI.current) || void 0 === eI ? void 0 : eI.userContext) === II ? vI.current.bySection[LI] : void 0
                })());
                const AI = null === eI || void 0 === eI ? void 0 : eI.errorMessageForUser;
                XI.NotificationProvider.showAlertPopup({
                  title: null !== AI && void 0 !== AI ? AI : "general:error",
                  confirmText: "general:ok"
                })
              }
              KI(LI).then((eI => {
                eI && JI.current && uI() && BI(II, LI, void 0)
              }))
            }
          }))
        }), [II, eI, KI, SI, BI]);
      return {
        picks: (0, AI.useMemo)((() => {
          const LI = {},
            eI = (null === fI || void 0 === fI ? void 0 : fI.userContext) === II ? fI.bySection : {};
          for (const II of Object.keys(eI)) {
            const AI = eI[II];
            void 0 !== AI && (LI[II] = AI)
          }
          return LI
        }), [fI, II]),
        setPick: hI
      }
    }
  },
  9747: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(2532),
      KI = eI(1315);

    function SI() {
      const II = (0, XI.r)();
      (0, AI.useEffect)((() => {
        aI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KI.h.close({
          gameState: "landingPage"
        })
      }), [II.key])
    }
  },
  38864: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI
    });
    var AI = eI(2532),
      XI = eI(1905);
    const aI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(II, LI) {
        II !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = II;
        for (const [AI, XI] of LI) this.pending.set(AI, XI);
        if (null !== this.timer) return;
        const eI = this.lastSentAt + 1100 - Date.now();
        eI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const LI = Array.from(this.pending, (II => {
          let [LI, eI] = II;
          return {
            rI: LI,
            RI: eI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eI = ++this.sends;
        for (const {
            rI: XI
          }
          of LI) this.latestSend.set(XI, eI);
        const AI = II => {
            for (const {
                rI: AI
              }
              of LI) this.latestSend.get(AI) === eI && (II ? this.unsaved.delete(AI) : this.unsaved.set(AI, eI))
          },
          aI = this.heldWaiters;
        this.heldWaiters = [];
        const KI = XI.b.updateCosmetics(II, LI).then((() => (AI(!0), !0)), (II => (console.error("Failed to update cosmetics", II), AI(!1), !1))),
          SI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([SI, KI]).then((II => {
          let [LI, eI] = II;
          return this.sendsInFlight--, LI && eI
        })), this.inFlight.then((II => {
          for (const LI of aI) LI(II)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(II) {
        return [...this.unsaved.values()].some((LI => LI > II))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function KI() {
      const II = aI.sendCount;
      return {
        whenSaved: async () => {
          const LI = await aI.whenSaved();
          return aI.failedSince(II) ? "failed" : LI ? "saved" : "unsaved"
        }
      }
    }

    function SI(II, LI) {
      for (const [eI, AI] of LI) II.setPlayerCosmetics(eI, AI);
      if (null === AI.gameBridge.latest("connectedGame").websocketUrl) aI.save(II, LI);
      else
        for (const [eI, XI] of LI) AI.gameBridge.send("updateMyCosmetic", {
          rI: eI,
          RI: XI
        })
    }
  },
  38855: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hI,
      f: () => GI,
      h: () => cI,
      k: () => vI
    });
    var AI = eI(707),
      XI = eI(1518),
      aI = eI(1451),
      KI = eI(1374),
      SI = eI(2290);
    const fI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function GI(II) {
      return fI[II]
    }

    function uI(II) {
      return (0, SI.d)(II) ? "outdated" : II instanceof AI.d ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function yI(II, LI, eI) {
      return (0, KI.postJsonWithMetricsCookiesAndJsonResponse)(`${aI.clientSideServerUrls.indexUrl}${LI}`, eI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", LI, II), {
        outcome: "failed",
        failure: uI(II)
      })))
    }

    function TI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function HI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function vI(II) {
      const LI = await yI(II, "/index/name/random", {});
      return TI(LI) ? LI : "err" in LI ? HI(LI.err) : (II.setPlayerName(LI.name), {
        outcome: "changed",
        name: LI.name
      })
    }
    async function cI(II, LI) {
      const eI = await yI(II, "/index/name/update", {
        name: LI
      });
      return TI(eI) ? eI : "err" in eI ? HI(eI.err) : eI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(LI), {
        outcome: "changed",
        name: LI
      })
    }

    function JI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const AI = 1 === LI ? 1 : 10 ** (LI - 1),
        aI = String(AI + Math.floor(eI() * (10 ** LI - AI)));
      return `${II.slice(0,XI.g-LI)}${aI}`
    }
    const BI = [1, 2, 3, 4];
    async function hI(II, LI) {
      const eI = await cI(II, LI);
      if ("taken" !== eI.outcome) return eI;
      for (const AI of BI) {
        const eI = JI(LI, AI),
          XI = await cI(II, eI);
        if ("taken" !== XI.outcome) return XI
      }
      return {
        outcome: "taken"
      }
    }
  },
  9876: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      f: () => XI,
      i: () => aI
    });
    const AI = 50,
      XI = ["gameAndTime", "gameOnly", "hidden"],
      aI = ["shown", "hidden"]
  },
  9736: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);