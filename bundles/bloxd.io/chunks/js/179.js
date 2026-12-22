export const id = 179;
export const ids = [179];
export const modules = {
  9936: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      g: () => uF
    });
    var EF = yF(4963),
      VF = yF(3960),
      UF = yF(5170),
      ZF = yF(1343);

    function pF(FF) {
      let {
        item: LF
      } = FF;
      if ("giftVoucher" === LF.kind) {
        const FF = (0, EF.c)(LF.pack);
        return null === FF ? null : (0, ZF.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: FF,
          alt: "",
          draggable: !1
        })
      }
      const yF = function(FF) {
        switch (FF.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: FF.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: FF.currency, amount: FF.amount
            };
          default:
            return null
        }
      }(LF);
      return null === yF ? null : (0, ZF.jsx)(UF.c, {
        reward: yF
      })
    }

    function uF(FF, LF) {
      switch (FF.kind) {
        case "giftVoucher":
          return {
            title: (0, VF.i)(FF.pack), detail: LF("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: LF("metaInventory:xpBoostTitle", {
              multiplier: FF.multiplier
            }), detail: LF("metaInventory:xpBoostDetail", {
              minutes: FF.minutes
            })
          };
        case "gameGold":
          return {
            title: LF(`metaInventory:goldTitle_${FF.currency}`, {
              amount: FF.amount
            }), detail: LF(`metaInventory:goldArrives_${FF.currency}`)
          }
      }
    }
  },
  9939: (FF, LF, yF) => {
    function EF(FF) {
      switch (FF.kind) {
        case "giftVoucher":
          return `voucher:${FF.pack}`;
        case "xpBoost":
          return `boost:${FF.multiplier}:${FF.minutes}`;
        case "gameGold":
          return `gold:${FF.currency}:${FF.amount}`
      }
    }

    function VF(FF) {
      const LF = new Map;
      for (const VF of FF) {
        var yF;
        const FF = EF(VF);
        LF.set(FF, [...null !== (yF = LF.get(FF)) && void 0 !== yF ? yF : [], VF])
      }
      return [...LF.entries()].map((FF => {
        let [LF, yF] = FF;
        return {
          key: LF,
          items: [...yF].sort(((FF, LF) => {
            var yF, EF;
            return (null !== (yF = FF.expiresAt) && void 0 !== yF ? yF : 1 / 0) - (null !== (EF = LF.expiresAt) && void 0 !== EF ? EF : 1 / 0) || FF.createdAt - LF.createdAt
          }))
        }
      }))
    }
    yF.d(LF, {
      c: () => VF
    })
  },
  38934: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => CF
    });
    var EF = yF(70),
      VF = yF(1533),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(38940),
      uF = yF(1374),
      HF = yF(1936),
      NF = yF(2289),
      rF = yF(1824),
      AF = yF(1343);

    function CF(FF) {
      var LF;
      let {
        onRenamed: yF,
        passEscape: CF = !1,
        autoFocus: JF = !1
      } = FF;
      const {
        t: GF
      } = (0, UF.H)(), {
        userContext: eF
      } = (0, uF.e)(), [bF, vF] = (0, EF.useState)(null !== (LF = eF.getPlayerName()) && void 0 !== LF ? LF : ""), [QF, MF] = (0, EF.useState)(null), [wF, aF] = (0, EF.useState)(!1), RF = (0, EF.useRef)(null), qF = (0, EF.useRef)(yF);
      qF.current = yF;
      const gF = (0, EF.useRef)(!0);

      function fF(FF) {
        FF !== bF && ((0, VF.r)(FF) ? (FF = (0, VF.v)(FF), MF(GF("homePage:nameCharacters"))) : MF(null), RF.current && (RF.current.value = FF), vF(FF))
      }
      return (0, EF.useEffect)((() => (gF.current = !0, () => {
        gF.current = !1
      })), []), (0, EF.useEffect)((() => {
        var FF;
        vF(null !== (FF = eF.getPlayerName()) && void 0 !== FF ? FF : "")
      }), [eF]), (0, EF.useEffect)((() => {
        const FF = RF.current;
        JF && FF && (FF.focus(), FF.setSelectionRange(FF.value.length, FF.value.length))
      }), []), (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, AF.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [ZF.featureFlags.canChangeName && (0, AF.jsx)(NF.e, {
              className: "EnterName",
              placeholderText: GF("homePage:enterName"),
              maxLength: VF.j,
              defaultValue: bF,
              onValueChange: FF => {
                fF(FF)
              },
              forcedText: wF || !ZF.featureFlags.canChangeName ? bF : null,
              blurOnEnter: !0,
              passEscape: CF,
              domRef: RF
            }), (0, AF.jsx)(HF.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                fF((0, VF.i)())
              },
              children: (0, AF.jsx)(rF.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !ZF.featureFlags.canChangeName && (0, AF.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, VF.e)(bF, !ZF.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, AF.jsx)(HF.d, {
            className: "ChooseNameButton",
            disabled: wF || bF === eF.getPlayerName(),
            onClick: () => {
              bF.length < VF.n ? MF(GF("homePage:changeNameMinLengthError", {
                length: VF.n
              })) : bF.length > VF.j ? MF(GF("homePage:changeNameMaxLengthError", {
                length: VF.j
              })) : (aF(!0), MF(null), (0, pF.i)(eF, bF).then((FF => {
                var LF;
                "changed" === FF.outcome && (null === (LF = qF.current) || void 0 === LF || LF.call(qF, FF.name));
                gF.current && (aF(!1), "taken" === FF.outcome ? MF(GF("homePage:nameTaken")) : "refused" === FF.outcome ? MF(FF.message) : "failed" === FF.outcome && MF(GF((0, pF.f)(FF.failure))))
              })))
            },
            children: GF("general:choose")
          })]
        }), QF && (0, AF.jsx)("div", {
          className: "ChooseAccNameError",
          children: QF
        })]
      })
    }
  },
  38956: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => rF,
      f: () => NF
    });
    var EF = yF(1469),
      VF = yF(104),
      UF = yF(7210),
      ZF = yF(1374),
      pF = yF(1936),
      uF = yF(1824),
      HF = yF(1343);

    function NF(FF) {
      return VF.featureFlags.useLogin && (null !== FF.loggedInInfo || FF.isLoggedIn())
    }

    function rF(FF) {
      let {
        className: LF
      } = FF;
      const {
        t: yF
      } = (0, EF.H)(), {
        userContext: VF
      } = (0, ZF.e)();
      return NF(VF) ? (0, HF.jsxs)(pF.I, {
        onClick: () => {
          (0, UF.h)(VF.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: VF.type
        },
        className: LF,
        children: [(0, HF.jsx)(uF.b, {
          name: "right-from-bracket"
        }), yF("auth:signOut")]
      }) : null
    }
  },
  38925: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => Ny
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(725),
      ZF = yF(2134),
      pF = yF(4520),
      uF = yF(4466),
      HF = yF(1368),
      NF = yF(2129),
      rF = yF(4535),
      AF = yF(9932),
      CF = yF(1374),
      JF = yF(2597),
      GF = yF(419),
      eF = yF(1945),
      bF = yF(4469),
      vF = yF(4903),
      QF = yF(7531),
      MF = yF(3966),
      wF = yF(1302),
      aF = yF.n(wF),
      RF = yF(1469),
      qF = yF(1824),
      gF = yF(1936),
      fF = yF(1343);

    function tF(FF) {
      let {
        status: LF,
        shownName: yF,
        onRetry: EF
      } = FF;
      const {
        t: VF
      } = (0, RF.H)();
      return (0, fF.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, fF.jsx)(qF.b, {
          name: "face-dizzy"
        }), (0, fF.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === LF ? VF("socialBar:playerNotFound", {
            playerName: yF
          }) : VF("playerProfile:loadFailed")
        }), "failed" === LF && (0, fF.jsx)(gF.d, {
          onClick: EF,
          children: VF("general:tryAgain")
        })]
      })
    }
    var XF = yF(10172),
      kF = yF(7002),
      PF = yF(1984),
      nF = yF(10063);

    function IF(FF, LF, yF) {
      return PF.b.setProfileVisibility(FF, LF, yF)
    }
    var DF = yF(10058),
      WF = yF(2683),
      KF = yF(6543),
      cF = yF(104),
      mF = yF(7023),
      hF = yF(38934);

    function zF(FF) {
      let {
        player: LF,
        isEditing: yF,
        onEdit: EF,
        onClose: VF,
        onRenamed: UF
      } = FF;
      const {
        t: ZF
      } = (0, RF.H)();
      if (yF) return (0, fF.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, fF.jsx)(hF.b, {
          onRenamed: UF,
          passEscape: !0,
          autoFocus: !0
        }), (0, fF.jsx)(gF.R, {
          className: "PlayerProfileNameEditorCancel",
          onClick: VF,
          children: ZF("general:cancel")
        })]
      });
      const pF = (0, fF.jsx)(JF.b, {
        text: (0, GF.l)(LF.ranks, LF.name, LF.nameColour)
      });
      return EF ? (0, fF.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: ZF("playerProfile:changeName"),
        onClick: EF,
        children: [pF, (0, fF.jsx)(qF.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, fF.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: pF
      })
    }
    var BF = yF(1309),
      oF = yF(4070),
      sF = yF(38949),
      SF = yF(2194);

    function lF(FF) {
      let {
        previewRef: LF,
        onClosed: yF
      } = FF;
      const {
        t: VF
      } = (0, RF.H)(), {
        userContext: UF
      } = (0, CF.e)(), ZF = (0, BF.i)(), pF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => {
        var FF;
        const EF = pF.current;
        !ZF && EF && (pF.current = null, null !== (FF = LF.current) && void 0 !== FF && FF.isReady() && LF.current.setAllCosmetics(UF.getPlayerCosmetics()), EF.whenSaved().then((FF => {
          "saved" === FF ? yF() : "failed" === FF && SF.g.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [ZF]), (0, fF.jsxs)(gF.d, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          pF.current = (0, sF.d)(), (0, oF.c)("profile")
        },
        children: [(0, fF.jsx)(qF.b, {
          name: "shirt"
        }), VF("general:customize")]
      })
    }
    var OF = yF(2832),
      jF = yF(2946),
      YF = yF(38956),
      xF = yF(1546);

    function TF(FF) {
      let {
        mode: LF
      } = FF;
      const {
        t: yF
      } = (0, RF.H)(), [VF, UF] = (0, EF.useState)(!1);
      return "prominent" === LF ? (0, fF.jsxs)(xF.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, fF.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, fF.jsx)(qF.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), yF("socialBar:logInToSaveProgress")]
        }), (0, fF.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: yF("savePrompt:popupBodyNoMinutes")
        }), (0, fF.jsx)(jF.e, {
          showProgressUpdateMessage: !0
        }), (0, fF.jsx)(YF.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, fF.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, fF.jsxs)(xF.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": VF,
          onClick: () => {
            UF(!VF)
          },
          children: [(0, fF.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, fF.jsx)(qF.b, {
              name: "user"
            })
          }), (0, fF.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, fF.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: yF("homePage:account")
            }), (0, fF.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: yF("quietSignOutOnly" === LF ? "auth:signOut" : cF.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, fF.jsx)(qF.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), VF && (0, fF.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== LF && (0, fF.jsx)(jF.e, {
            showProgressUpdateMessage: !0
          }), (0, fF.jsx)(YF.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var iF = yF(681),
      dF = yF(439);
    const FL = (0, yF(4430).b)() ? {
      Loader: (0, EF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(316), yF.e(349), yF.e(208)]).then((() => yF(44571))))),
      prefetch: (FF, LF) => {
        yF.e(315).then((() => yF(42083))).then((yF => {
          yF.prefetchPlayerAchievements(FF, LF)
        })).catch((FF => {
          console.warn("Failed to prefetch a profile's achievements", FF)
        }))
      }
    } : null;
    var LL = yF(6891);
    yF(9915);
    var yL = yF(2001),
      EL = yF(6622),
      VL = yF(9936),
      UL = yF(9939),
      ZL = yF(7545),
      pL = yF(5350);
    const uL = 6;

    function HL() {
      const {
        t: FF
      } = (0, RF.H)(), {
        userContext: LF
      } = (0, CF.e)(), yF = (0, pL.D)(LF);
      if (null === yF || 0 === yF.items.length) return null;
      const EF = (0, UL.c)(yF.items),
        VF = function(FF) {
          return FF.items.filter((FF => FF.isNew)).length
        }(yF) > 0;
      return (0, fF.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, fF.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, fF.jsx)(EL.e, {}), FF("metaInventory:title")]
        }), (0, fF.jsxs)(yL.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: ZL.e,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, fF.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: EF.slice(0, uL).map((FF => (0, fF.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, fF.jsx)(VL.d, {
                item: FF.items[0]
              }), FF.items.length > 1 && (0, fF.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", FF.items.length]
              })]
            }, FF.key)))
          }), (0, fF.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [VF && (0, fF.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: FF("metaInventory:new")
            }), FF("metaInventory:seeAll"), (0, fF.jsx)(qF.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function NL(FF) {
      let {
        icon: LF,
        label: yF,
        value: EF,
        tone: VF
      } = FF;
      return (0, fF.jsxs)(xF.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${VF}`,
        children: [(0, fF.jsx)(qF.b, {
          name: LF,
          className: "PlayerProfileStatIcon"
        }), (0, fF.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, fF.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: yF
          }), (0, fF.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: EF
          })]
        })]
      })
    }
    var rL = yF(5124);

    function AL(FF) {
      var LF;
      let {
        profile: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, RF.H)();
      let UF = EF("homePage:profileUnknown");
      if (yF.lastOnline) {
        const FF = (0, RF.q)(VF.code, "homePage:profileTimeAgo");
        UF = EF("homePage:profileTimeAgo", {
          time: (0, dF.T)(FF, yF.lastOnline, Date.now())
        })
      }
      let ZF = EF("homePage:profileUnknown");
      yF.accountCreatedAt && (ZF = new Date(yF.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const pF = null !== (LF = yF.matchesPlayed) && void 0 !== LF ? LF : 0;
      return (0, fF.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== yF.timePlayedHidden && (0, fF.jsx)(NL, {
          tone: "indigo",
          icon: "hourglass",
          label: EF("homePage:profileTimePlayed"),
          value: (0, rL.d)(yF.totalPlayMinutes)
        }), (0, fF.jsx)(NL, {
          tone: "teal",
          icon: "wifi",
          label: EF("homePage:profileLastOnline"),
          value: UF
        }), (0, fF.jsx)(NL, {
          tone: "pink",
          icon: "calendar",
          label: EF("homePage:profileJoined"),
          value: ZF
        }), pF > 0 && (0, fF.jsx)(NL, {
          tone: "orange",
          icon: "swords",
          label: EF("homePage:profileMatchesPlayed"),
          value: pF.toLocaleString()
        })]
      })
    }
    var CL = yF(6469);

    function JL(FF) {
      let {
        releasedGames: LF
      } = FF;
      const {
        t: yF
      } = (0, RF.H)();
      return (0, fF.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, fF.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: yF("homePage:profileReleasedGames")
        }), 0 === LF.length && (0, fF.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: yF("homePage:profileNoReleasedGames")
        }), LF.length > 0 && (0, fF.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: LF.map((FF => (0, fF.jsx)(CL.g, {
            source: {
              type: "preview",
              preview: FF
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, FF.schematicId)))
        })]
      })
    }
    var GL = yF(38960),
      eL = yF(6899);
    var bL = yF(5245),
      vL = yF(1803),
      QL = yF(7009),
      ML = yF(7015);

    function wL(FF, LF, yF) {
      const EF = [];
      for (let VF = yF - (0, eL.r)(yF); VF + eL.e > LF; VF -= eL.e) {
        const UF = [];
        for (let EF = VF; EF < VF + eL.e; EF++) UF.push(EF < LF || EF > yF ? null : {
          day: EF,
          played: FF.has(EF)
        });
        EF.push({
          start: VF,
          days: UF
        })
      }
      return EF
    }
    const aL = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function RL(FF) {
      return FF instanceof HTMLElement && void 0 !== FF.dataset.day ? {
        element: FF,
        day: Number(FF.dataset.day)
      } : null
    }
    const qL = (0, EF.memo)((function(FF) {
        var LF, yF, VF, UF;
        let {
          playDays: ZF,
          hidden: pF,
          extraPlayedDay: uF,
          visibility: HF,
          onVisibilityChange: NF,
          userContext: rF,
          ownStreak: AF,
          streakSaveWaitMs: CF,
          lastInGameDays: JF,
          onStreakSaved: GF
        } = FF;
        const {
          t: eF,
          selectedLanguage: bF
        } = (0, RF.H)(), [vF, QF] = (0, EF.useState)("last12Months"), [MF, wF] = (0, EF.useState)(null), [qF, gF] = (0, EF.useState)(null), {
          played: tF,
          lastDay: XF
        } = (0, EF.useMemo)((() => {
          const FF = new Set((0, eL.q)(ZF));
          return null !== uF && FF.add(uF), {
            played: FF,
            lastDay: Math.max((0, eL.o)(), ...FF)
          }
        }), [ZF, uF]), PF = (0, EF.useMemo)((() => new Set(null === AF || void 0 === AF ? void 0 : AF.savedPlayDays)), [null === AF || void 0 === AF ? void 0 : AF.savedPlayDays]), nF = (0, EF.useMemo)((() => new Set(null === AF || void 0 === AF ? void 0 : AF.frozenPlayDays)), [null === AF || void 0 === AF ? void 0 : AF.frozenPlayDays]), IF = null !== (LF = null === AF || void 0 === AF ? void 0 : AF.streakSavePrice) && void 0 !== LF ? LF : null, DF = null !== (yF = null === AF || void 0 === AF ? void 0 : AF.streakFreezePrice) && void 0 !== yF ? yF : null, WF = null !== IF, KF = (0, EF.useMemo)((() => {
          if (!WF) return null;
          const FF = function(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let EF = LF - 1; EF >= LF - yF; EF--)
              if (!FF.has(EF)) return FF.has(EF - 1) ? EF : null;
            return null
          }(new Set((0, eL.q)(ZF)), XF);
          return null !== FF && null !== JF && FF >= JF.first && FF <= JF.last ? null : FF
        }), [WF, ZF, XF, JF]), cF = null !== KF || null !== DF, [mF, hF] = (0, EF.useState)(0), zF = (0, EF.useMemo)((() => {
          var FF;
          const LF = null === JF ? null : null !== (FF = JF.endedAt) && void 0 !== FF ? FF : Date.now(),
            yF = Math.max(Date.now() + CF, null === LF ? 0 : LF + 3e5);
          return yF > Date.now() ? yF : null
        }), [CF, JF, ZF, mF]);
        (0, EF.useEffect)((() => {
          if (null === zF || !cF) return;
          const FF = setTimeout((() => {
            GF().finally((() => {
              hF((FF => FF + 1))
            }))
          }), zF - Date.now());
          return () => {
            clearTimeout(FF)
          }
        }), [zF, cF, GF]);
        const BF = (0, EF.useCallback)(((FF, LF) => {
            gF(null === FF ? null : {
              refusal: FF,
              day: LF
            })
          }), []),
          [oF, sF] = (0, EF.useState)(null),
          SF = null === qF || null === KF || qF.day !== KF && "dayChanged" !== qF.refusal || "inGame" === qF.refusal && null === zF ? null : qF.refusal,
          lF = (0, eL.v)(XF),
          {
            weeks: OF,
            daysPlayed: jF,
            streak: YF
          } = (0, EF.useMemo)((() => {
            const {
              first: FF,
              last: LF
            } = (0, eL.m)(vF, XF);
            let yF = 0;
            for (const EF of tF) EF >= FF && EF <= LF && !nF.has(EF) && yF++;
            return {
              weeks: wL(tF, FF, LF),
              daysPlayed: yF,
              streak: (0, eL.i)(tF, XF)
            }
          }), [tF, XF, vF, nF]),
          TF = (0, EF.useMemo)((() => {
            const FF = [{
              value: "last12Months",
              label: eF("homePage:profileDaysPlayedLast12Months")
            }];
            for (let LF = lF; LF >= eL.g; LF--) FF.push({
              value: String(LF),
              label: String(LF)
            });
            return FF
          }), [lF, eF]),
          iF = (0, EF.useMemo)((() => new Intl.DateTimeFormat(bF.code, {
            month: "short",
            timeZone: "UTC"
          })), [bF.code]),
          FL = (0, EF.useMemo)((() => eL.x.map((FF => ({
            value: FF,
            label: eF(aL[FF])
          })))), [eF]),
          LL = (0, EF.useCallback)((FF => {
            if ("mouse" !== FF.pointerType) return;
            const LF = RL(FF.target),
              yF = FF.target === FF.currentTarget || FF.target instanceof HTMLElement && FF.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === LF && yF || wF(LF)
          }), []),
          yL = (0, EF.useCallback)((FF => {
            "mouse" === FF.pointerType && wF(null)
          }), []),
          EL = (0, EF.useCallback)((FF => {
            wF(RL(FF.target))
          }), []),
          VL = (0, EF.useCallback)((() => {
            wF(null)
          }), []);
        return (0, fF.jsxs)(xF.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [pF && (0, fF.jsxs)(fF.Fragment, {
            children: [(0, fF.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: eF("homePage:profileDaysPlayed")
            }), (0, fF.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: eF("homePage:profileDaysPlayedHidden")
            })]
          }), !pF && (0, fF.jsxs)(fF.Fragment, {
            children: [(0, fF.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, fF.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === jF ? eF("homePage:profileDaysPlayedCountOne") : eF("homePage:profileDaysPlayedCount", {
                  count: jF.toLocaleString(bF.code)
                })
              }), YF > 0 && (0, fF.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: eF("homePage:profileDaysPlayedStreak", {
                  count: YF.toLocaleString(bF.code)
                })
              }), (null !== IF || null !== DF) && (0, fF.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== KF && null !== IF && (0, fF.jsx)(ML.b, {
                  day: KF,
                  today: XF,
                  played: tF,
                  price: IF,
                  disabled: null !== zF,
                  userContext: rF,
                  onSaved: GF,
                  onError: BF
                }), null !== DF && (0, fF.jsx)(kF.c, {
                  held: null !== (VF = null === AF || void 0 === AF ? void 0 : AF.streakFreezes) && void 0 !== VF ? VF : 0,
                  price: DF,
                  disabled: null !== zF,
                  userContext: rF,
                  onBought: GF,
                  onError: sF
                })]
              }), (0, fF.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, fF.jsx)(bL.b, {
                  options: TF,
                  value: null !== (UF = TF.find((FF => FF.value === String(vF)))) && void 0 !== UF ? UF : TF[0],
                  onChange: FF => {
                    wF(null), QF("last12Months" === FF.value ? "last12Months" : Number(FF.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== HF && (0, fF.jsx)(bL.b, {
                  options: FL,
                  value: HF,
                  label: eF("homePage:profileVisibility"),
                  onChange: FF => {
                    FF.value !== HF && NF(FF.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, fF.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: LL,
              onPointerLeave: yL,
              onClick: EL,
              children: OF.map((FF => {
                let {
                  start: LF,
                  days: yF
                } = FF;
                const EF = function(FF) {
                  for (const LF of FF)
                    if (null !== LF && 1 === new Date(LF.day * dF.e).getUTCDate()) return LF.day;
                  return null
                }(yF);
                return (0, fF.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, fF.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === EF ? null : iF.format(EF * dF.e)
                  }), yF.map(((FF, LF) => (0, fF.jsx)("div", {
                    className: aF()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === FF || void 0 === FF ? void 0 : FF.played,
                      PlayerProfilePlayGraphSaved: null !== FF && PF.has(FF.day),
                      PlayerProfilePlayGraphFrozen: null !== FF && nF.has(FF.day),
                      PlayerProfilePlayGraphOutside: null === FF,
                      PlayerProfilePlayGraphShown: null !== FF && FF.day === (null === MF || void 0 === MF ? void 0 : MF.day)
                    }),
                    "data-day": null === FF ? void 0 : FF.day
                  }, LF)))]
                }, LF)
              }))
            }), null !== MF && (0, fF.jsx)(vL.i, {
              reference: MF.element,
              placement: "top",
              className: "",
              onPressOutside: VL,
              children: nF.has(MF.day) ? eF("streakSave:frozenDay", {
                day: (0, QL.c)(bF.code, MF.day)
              }) : PF.has(MF.day) ? eF("streakSave:savedDay", {
                day: (0, QL.c)(bF.code, MF.day)
              }) : (0, QL.c)(bF.code, MF.day)
            }), null !== SF && (0, fF.jsx)(ML.d, {
              refusal: SF
            }), null === SF && null !== oF && (0, fF.jsx)(ML.d, {
              refusal: oF
            }), null === SF && null === oF && cF && null !== zF && (0, fF.jsx)(ML.h, {})]
          })]
        })
      })),
      gL = {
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
      fL = (Object.keys(gL), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function tL(FF) {
      if ("string" !== typeof FF) return null;
      const LF = FF.indexOf(":"),
        yF = FF.slice(0, LF),
        EF = FF.slice(LF + 1);
      return LF <= 0 || ! function(FF) {
        return "string" === typeof FF && Object.prototype.hasOwnProperty.call(gL, FF)
      }(yF) || ! function(FF) {
        return "string" === typeof FF && fL.test(FF)
      }(EF) ? null : {
        family: yF,
        month: EF
      }
    }

    function XL(FF) {
      return null !== tL(FF)
    }

    function kL(FF) {
      return gL[tL(FF).family]
    }

    function PL(FF) {
      const [LF, yF] = FF.split("-").map(Number);
      return Date.UTC(LF, yF - 1, 1)
    }
    var nL = yF(1789),
      IL = yF(4942);
    const DL = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function WL() {
      const {
        t: FF,
        selectedLanguage: LF
      } = (0, RF.H)(), yF = (0, EF.useMemo)((() => new Intl.DateTimeFormat(LF.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [LF.code]);
      return LF => {
        const {
          month: EF
        } = tL(LF);
        return FF(kL(LF).nameKey, {
          month: yF.format(PL(EF))
        })
      }
    }

    function KL(FF) {
      var LF;
      let {
        profileTags: yF
      } = FF;
      const {
        t: EF
      } = (0, RF.H)(), VF = WL(), UF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.tags.filter(XL)) && void 0 !== LF ? LF : [];
      return yF && 0 !== UF.length ? (0, fF.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, fF.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: EF("homePage:profileTagsTitle")
        }), (0, fF.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: UF.map((FF => {
            const LF = VF(FF);
            return (0, fF.jsx)("button", {
              type: "button",
              className: aF()("PlayerProfileTag", DL[kL(FF).rarity]),
              onClick: () => {
                var LF;
                nL.NotificationProvider.showCustomPopup({
                  body: (0, fF.jsx)(mL, {
                    tag: FF,
                    holders: yF.holders[FF],
                    detail: null === (LF = yF.details) || void 0 === LF ? void 0 : LF[FF]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: LF
            }, FF)
          }))
        })]
      }) : null
    }
    const cL = {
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

    function mL(FF) {
      let {
        tag: LF,
        holders: yF,
        detail: EF
      } = FF;
      const {
        t: VF
      } = (0, RF.H)(), UF = WL(), {
        rarity: ZF,
        descriptionKey: pF
      } = kL(LF), uF = function(FF) {
        const {
          t: LF
        } = (0, RF.H)();
        if (!FF) return null;
        const yF = [];
        void 0 !== FF.place && yF.push(LF("homePage:profileTagDetailPlace", {
          place: FF.place
        }));
        const EF = void 0 !== FF.team ? cL[FF.team] : void 0;
        return EF && (yF.push(LF(EF.team)), void 0 !== FF.teamWon && yF.push(LF(FF.teamWon ? EF.won : EF.lost))), yF.length > 0 ? yF.join(" \xb7 ") : null
      }(EF);
      let HF = null;
      return 1 === yF ? HF = VF("homePage:profileTagOnlyHolder") : void 0 !== yF && (HF = VF("homePage:profileTagHolders", {
        count: yF
      })), (0, fF.jsxs)("div", {
        className: aF()("PlayerProfileTagDetail", DL[ZF]),
        children: [(0, fF.jsx)(IL.b, {
          tier: ZF,
          className: "PlayerProfileTagDetailRarity"
        }), (0, fF.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: UF(LF)
        }), (0, fF.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: VF(pF)
        }), null !== uF && (0, fF.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: uF
        }), null !== HF && (0, fF.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: HF
        })]
      })
    }
    var hL = yF(10077),
      zL = yF(10180);

    function BL(FF) {
      let {
        name: LF,
        isOwnProfile: yF,
        source: EF,
        goTo: VF,
        openFullList: UF,
        openOverlay: ZF = hL.h
      } = FF;
      const {
        t: pF
      } = (0, RF.H)();
      return (0, fF.jsx)(zL.f, {
        className: "PlayerProfileMatchHistory",
        title: pF("matchHistory:title"),
        texts: (0, hL.d)(pF, LF, yF),
        source: EF,
        onOpen: FF => {
          ZF({
            name: LF,
            isOwnProfile: yF,
            source: EF,
            start: {
              kind: "match",
              entry: FF
            },
            goTo: VF
          })
        },
        onSeeMore: UF,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var oL = yF(7556),
      sL = yF(10194),
      SL = yF(10205),
      lL = yF(10166),
      OL = yF(10051);
    const jL = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      YL = eL.x;
    var xL = yF(6615),
      TL = yF(5022),
      iL = yF(1583);
    const dL = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      Fy = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      Ly = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      yy = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function Ey(FF) {
      let {
        labelKey: LF,
        noteKey: yF,
        values: EF,
        valueLabelKeys: VF,
        value: UF,
        onChange: ZF,
        className: pF
      } = FF;
      const {
        t: uF
      } = (0, RF.H)();
      return (0, fF.jsxs)("div", {
        className: void 0 === pF ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${pF}`,
        children: [(0, fF.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: uF(LF)
        }), void 0 !== yF && (0, fF.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: uF(yF)
        }), (0, fF.jsx)(TL.b, {
          options: EF.map((FF => ({
            value: FF,
            label: uF(VF[FF])
          }))),
          value: UF,
          onChange: ZF,
          ariaLabel: uF(LF)
        })]
      })
    }

    function Vy(FF) {
      let {
        privacy: LF,
        setPrivacy: yF
      } = FF;
      const {
        t: EF
      } = (0, RF.H)();
      return (0, fF.jsxs)(fF.Fragment, {
        children: [(0, fF.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, fF.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: EF("friendsFeed:privacyTitle")
          }), (0, fF.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: EF("friendsFeed:privacySubtitle")
          })]
        }), (0, fF.jsx)(Ey, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: OL.e,
          valueLabelKeys: Ly,
          value: LF.ffPlays,
          onChange: FF => {
            yF("ffPlays", FF)
          }
        }), (0, fF.jsx)(Ey, {
          labelKey: "friendsFeed:privacyStreaks",
          values: OL.h,
          valueLabelKeys: yy,
          value: LF.ffStreaks,
          onChange: FF => {
            yF("ffStreaks", FF)
          }
        })]
      })
    }

    function Uy(FF) {
      var LF;
      let {
        privacy: yF,
        setVisibility: EF,
        setFeedPrivacy: VF
      } = FF;
      const {
        t: UF
      } = (0, RF.H)(), ZF = (0, xL.e)(yF), pF = null === ZF || void 0 === ZF ? void 0 : ZF.profile, uF = null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.feed) && void 0 !== LF ? LF : null;
      return (0, fF.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, fF.jsx)(iL.e, {
          children: UF("homePage:profilePrivacy")
        }), (0, fF.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [jL.map((FF => {
            var LF;
            return (0, fF.jsx)(Ey, {
              labelKey: dL[FF],
              noteKey: Fy[FF],
              values: YL,
              valueLabelKeys: aL,
              value: null !== (LF = null === pF || void 0 === pF ? void 0 : pF[FF]) && void 0 !== LF ? LF : null,
              onChange: LF => {
                EF(FF, LF)
              }
            }, FF)
          })), uF && (0, fF.jsx)(Vy, {
            privacy: uF,
            setPrivacy: VF
          })]
        })]
      })
    }

    function Zy(FF) {
      let {
        privacy: LF,
        setVisibility: yF,
        feedPrivacy: VF,
        setFeedPrivacy: UF
      } = FF;
      const {
        t: ZF
      } = (0, RF.H)(), pF = (0, EF.useMemo)((() => new xL.c), []);
      (0, EF.useEffect)((() => {
        pF.set({
          profile: LF,
          feed: VF
        })
      }), [pF, LF, VF]);
      const uF = (0, EF.useRef)(yF);
      uF.current = yF;
      const HF = (0, EF.useRef)(UF);
      HF.current = UF;
      const NF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => () => {
        var FF;
        null === (FF = NF.current) || void 0 === FF || FF.tearDownNotification()
      }), []), (0, fF.jsxs)(xF.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var FF;
          null === (FF = NF.current) || void 0 === FF || FF.tearDownNotification(), NF.current = nL.NotificationProvider.showCustomPopup({
            body: (0, fF.jsx)(Uy, {
              privacy: pF,
              setVisibility: (FF, LF) => {
                uF.current(FF, LF)
              },
              setFeedPrivacy: (FF, LF) => {
                HF.current(FF, LF)
              }
            })
          })
        },
        children: [(0, fF.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, fF.jsx)(qF.b, {
            name: "lock"
          })
        }), (0, fF.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, fF.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: ZF("homePage:profilePrivacy")
          }), (0, fF.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: ZF("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, fF.jsx)(qF.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const py = (0, EF.lazy)(DF.e);

    function uy(FF) {
      var LF, yF;
      let {
        profile: VF,
        isOwnProfile: UF,
        userContext: ZF,
        loginMode: pF,
        ownPrivacy: {
          privacy: uF,
          setVisibility: HF
        },
        friendsFeed: NF,
        ownAchievementsPlayer: rF,
        refetchProfile: AF,
        matchHistorySource: CF
      } = FF;
      const JF = (0, yL.useNavigatePreserveSearch)(),
        GF = (0, EF.useCallback)((FF => {
          HF("playDays", FF)
        }), [HF]);
      if (!VF) return (0, fF.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, fF.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, fF.jsx)(eF.c, {})
        })
      });
      const bF = UF && ZF.playerHasRank("youtuber"),
        vF = null === FL || void 0 === FL ? void 0 : FL.Loader,
        QF = (0, lL.N)(VF),
        MF = (0, oL.k)({
          urlId: VF.urlId,
          name: VF.player.name
        });
      return (0, fF.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === pF && (0, fF.jsx)(TF, {
          mode: "prominent"
        }), (0, fF.jsx)(AL, {
          profile: VF
        }), (0, fF.jsx)(KL, {
          profileTags: VF.profileTags
        }), UF && (0, fF.jsx)(HL, {}), void 0 !== VF.playDays && (0, fF.jsx)(qL, {
          playDays: VF.playDays,
          hidden: !0 === VF.playDaysHidden,
          extraPlayedDay: UF && void 0 !== VF.playDaysVisibility ? (0, LL.e)(VF.player.name) : null,
          visibility: null !== (LF = null === uF || void 0 === uF ? void 0 : uF.playDays) && void 0 !== LF ? LF : null,
          onVisibilityChange: GF,
          userContext: ZF,
          ownStreak: UF ? VF : null,
          streakSaveWaitMs: UF && null !== (yF = VF.streakSaveWaitMs) && void 0 !== yF ? yF : 0,
          lastInGameDays: UF ? (0, LL.c)(VF.player.name) : null,
          onStreakSaved: AF
        }, VF.player.name), null !== CF && (0, fF.jsx)(BL, {
          name: VF.player.name,
          isOwnProfile: UF,
          source: CF,
          goTo: JF,
          openFullList: () => {
            const FF = (0, oL.c)({
              urlId: VF.urlId,
              name: VF.player.name
            });
            null === FF ? (0, hL.h)({
              name: VF.player.name,
              isOwnProfile: UF,
              source: CF,
              start: {
                kind: "list"
              },
              goTo: JF
            }) : JF(FF)
          }
        }, `matchHistory:${VF.player.name}`), null !== QF && (0, fF.jsx)(SL.d, {
          clips: QF,
          saver: UF ? sL.d : null,
          goTo: JF,
          openFullList: null === MF ? null : () => {
            JF(MF)
          }
        }, `savedMatches:${VF.player.name}`), vF && (0, fF.jsx)(EF.Suspense, {
          fallback: null,
          children: (0, fF.jsx)(vF, {
            player: UF ? rF : VF.player,
            isOwnProfile: UF
          })
        }), (VF.socialLinks.length > 0 || bF) && (0, fF.jsx)(GL.b, {
          socialLinks: VF.socialLinks,
          editable: bF,
          userContext: ZF,
          onLinksUpdated: AF
        }), (0, fF.jsx)(JL, {
          releasedGames: VF.releasedGames
        }), NF.feed && (0, fF.jsx)(EF.Suspense, {
          fallback: null,
          children: (0, fF.jsx)(py, {
            feed: NF.feed
          })
        }), ("quiet" === pF || "quietSignOutOnly" === pF) && (0, fF.jsx)(TF, {
          mode: pF
        }), UF && void 0 !== VF.privacy && null !== uF && (0, fF.jsx)(Zy, {
          privacy: uF,
          setVisibility: HF,
          feedPrivacy: NF.privacy,
          setFeedPrivacy: NF.setPrivacy
        })]
      })
    }
    var Hy = yF(87);

    function Ny() {
      var FF, LF, yF, wF;
      const RF = (0, HF.w)(),
        {
          playerName: qF,
          playerUrlName: gF
        } = (0, VF.s)(),
        PF = (0, VF.l)(),
        hF = (0, UF.e)(PF.pathname),
        BF = hF && ("urlId" in hF ? `urlId:${hF.urlId}` : `name:${hF.lowerCaseName}`),
        oF = (0, EF.useRef)(BF);
      oF.current = BF;
      const {
        userContext: sF,
        isUserContextUpdating: SF
      } = (0, CF.e)(), jF = (0, EF.useRef)(null), YF = (0, EF.useRef)(null), xF = (0, EF.useRef)(null), TF = (0, EF.useRef)(!1), LL = (0, EF.useRef)(null), [EL, VL] = (0, EF.useState)((() => {
        const FF = hF && vF.b.peek(sF, hF);
        return FF ? {
          status: "loaded",
          profile: FF,
          playerKey: BF
        } : {
          status: "loading"
        }
      })), [UL, ZL] = (0, EF.useState)(0);
      (0, EF.useEffect)(bF.d, []), (0, AF.d)();
      const [pL] = (0, EF.useState)(QF.i), {
        isOwnPath: uL,
        ownNamePlayer: HL,
        ownAchievementsPlayer: NL
      } = function(FF, LF, yF) {
        var VF;
        const UF = LF.getPlayerName(),
          ZF = !yF && null !== FF && "lowerCaseName" in FF && "" !== UF && FF.lowerCaseName === UF.toLowerCase(),
          pF = (0, EF.useMemo)((() => ({
            name: UF
          })), [UF]);
        (0, EF.useEffect)((() => {
          ZF && (null === FL || void 0 === FL || FL.prefetch(LF, pF))
        }), [ZF, LF]);
        const uF = null !== (VF = LF.getPlayerCosmetics().nameColour) && void 0 !== VF ? VF : iF.b,
          HF = (0, EF.useMemo)((() => {
            const FF = LF.getPlayerRanks();
            return {
              name: UF,
              ranks: FF,
              nameColour: (0, dF.Yb)(FF, uF)
            }
          }), [LF, UF, uF]);
        return {
          isOwnPath: ZF,
          ownNamePlayer: HF,
          ownAchievementsPlayer: pF
        }
      }(hF, sF, SF);
      (0, EF.useEffect)((() => {
        var FF, LF;
        if (SF) return;
        if (!hF) return void VL({
          status: "notFound",
          playerKey: BF
        });
        const yF = "urlId" in hF && (null === (FF = YF.current) || void 0 === FF ? void 0 : FF.urlId) === hF.urlId && xF.current === sF;
        if (yF && TF.current) return;
        const EF = yF ? null : vF.b.peek(sF, hF);
        let VF = !1;
        const UF = FF => "loaded" === FF.status && (FF.playerKey === BF || "urlId" in hF && FF.profile.urlId === hF.urlId);
        EF ? (xF.current = sF, TF.current = !1, VL({
          status: "loaded",
          profile: EF,
          playerKey: BF
        }), vF.b.invalidate(hF)) : VL((FF => UF(FF) ? FF : {
          status: "loading"
        }));
        return (null !== (LF = (0, uF.d)(sF, hF)) && void 0 !== LF ? LF : (0, pF.d)(sF, hF)).then((FF => {
          VF || ("loaded" === FF.status && (xF.current = sF, TF.current = !0), VL((LF => "failed" === FF.status && UF(LF) ? LF : {
            ...FF,
            playerKey: BF
          })))
        })), () => {
          VF = !0
        }
      }), [SF, BF, sF, UL]);
      const rL = "loading" === EL.status || EL.playerKey === BF || "loaded" === EL.status && !!hF && "urlId" in hF && EL.profile.urlId === hF.urlId ? EL : {
          status: "loading"
        },
        AL = "loaded" === rL.status ? rL.profile : null,
        CL = "loading" === rL.status ? null : (0, pF.c)(rL),
        JL = null !== AL && void 0 !== AL && AL.urlId ? (0, UF.g)({
          urlId: AL.urlId,
          name: AL.player.name
        }) : null;
      (0, NF.h)(JL);
      const GL = null !== AL && void 0 !== AL && AL.player.cosmetics.profileEffect ? MF.g[AL.player.cosmetics.profileEffect] : void 0,
        eL = null !== AL && !SF && sF.getPlayerName().toLowerCase() === AL.player.name.toLowerCase(),
        bL = (0, WF.e)(null === AL || void 0 === AL ? void 0 : AL.player.name),
        vL = eL || uL;
      YF.current = AL;
      const QL = (0, EF.useCallback)((() => {
          if (!hF) return Promise.resolve(!1);
          vF.b.invalidate(hF);
          const FF = vF.b.get(sF, hF).then((LF => {
            const yF = LL.current;
            return yF && yF !== FF ? yF : oF.current === BF && (TF.current = !0, VL({
              status: "loaded",
              profile: LF,
              playerKey: BF
            }), !0)
          })).catch((LF => {
            console.error("Failed to refresh user profile", LF);
            const yF = LL.current;
            return !(!yF || yF === FF) && yF
          }));
          return LL.current = FF, FF
        }), [BF, sF]),
        ML = (0, EF.useMemo)((() => function(FF) {
          return null !== FF && void 0 !== FF && FF.privacy ? FF.privacy : void 0 === (null === FF || void 0 === FF ? void 0 : FF.playDaysVisibility) ? null : {
            playDays: FF.playDaysVisibility
          }
        }(AL)), [AL]),
        wL = (0, DF.k)(sF, vL ? DF.i : bL && null !== (FF = null === AL || void 0 === AL ? void 0 : AL.urlId) && void 0 !== FF ? FF : null),
        aL = wL.refetch,
        RL = (0, EF.useCallback)((FF => ("playDays" !== FF && "timePlayed" !== FF || aL(), QL())), [QL, aL]),
        qL = function(FF, LF, yF, VF) {
          const {
            picks: UF,
            setPick: ZF
          } = (0, nF.c)(FF, LF, IF, VF, "Failed to set profile visibility");
          return {
            privacy: (0, EF.useMemo)((() => null === yF ? null : {
              ...yF,
              ...UF
            }), [yF, UF]),
            setVisibility: ZF
          }
        }(sF, null !== (LF = null === AL || void 0 === AL ? void 0 : AL.player.name) && void 0 !== LF ? LF : null, ML, RL),
        gL = function(FF) {
          const {
            userContext: LF,
            isUserContextUpdating: yF
          } = (0, CF.e)(), EF = (0, OF.g)({
            enabled: FF && !yF
          });
          return FF && null !== EF ? LF.isLoggedIn() ? EF.length > 0 ? "quiet" : cF.featureFlags.useLogin ? "quietSignOutOnly" : null : EF.length > 0 ? "prominent" : null : null
        }(vL),
        {
          isEditingName: fL,
          startEditingName: tL,
          stopEditingName: XL,
          onOwnNameChanged: kL
        } = function(FF, LF, yF, VF) {
          const ZF = (0, yL.useNavigatePreserveSearch)(),
            [pF, uF] = (0, EF.useState)(!1),
            HF = (0, EF.useRef)(null);
          return (0, EF.useEffect)((() => {
            uF(!1)
          }), [FF]), {
            isEditingName: pF,
            startEditingName: (0, EF.useCallback)((FF => {
              HF.current = FF, uF(!0)
            }), []),
            stopEditingName: (0, EF.useCallback)((() => {
              uF(!1)
            }), []),
            onOwnNameChanged: (0, EF.useCallback)((FF => {
              var EF;
              const pF = HF.current;
              HF.current = null;
              const NF = null !== pF && (null === (EF = LF.current) || void 0 === EF ? void 0 : EF.player.name) === pF.player.name && LF.current.urlId === pF.urlId;
              (0, Hy.unstable_batchedUpdates)((() => {
                uF(!1), NF && pF.urlId && yF((LF => "loaded" !== LF.status || LF.profile.urlId !== pF.urlId ? LF : {
                  ...LF,
                  profile: {
                    ...LF.profile,
                    player: {
                      ...LF.profile.player,
                      name: FF
                    }
                  }
                }))
              })), NF && (pF.urlId ? VF() : ZF((0, UF.g)({
                name: FF
              }), {
                replace: !0
              }))
            }), [VF, LF, yF])
          }
        }(BF, YF, VL, QL);
      ! function(FF, LF, yF, VF, ZF) {
        const pF = (0, yL.useNavigatePreserveSearch)(),
          uF = (0, EF.useRef)(null);
        (0, EF.useEffect)((() => {
          if (ZF || !FF) return;
          if (LF) return void(uF.current = {
            playerKey: yF,
            userContext: VF
          });
          const EF = uF.current;
          if (uF.current = null, (null === EF || void 0 === EF ? void 0 : EF.playerKey) !== yF || EF.userContext === VF) return;
          const HF = VF.getPlayerName();
          HF ? pF((0, UF.g)({
            name: HF
          }), {
            replace: !0
          }) : (0, yL.navigateToHomePage)()
        }), [ZF, FF, LF, yF, VF])
      }(AL, eL, BF, sF, SF), (0, mF.b)((() => {
        fL ? XL() : (0, QF.h)()
      }));
      const PL = (0, EF.useRef)(!1);
      (0, EF.useEffect)((() => {
        PL.current = (0, rF.g)(PF.state) || PL.current && (0, NF.d)(PF.state)
      }), [PF.key]);
      const nL = !(0, NF.c)(JL, PF.pathname);
      (0, EF.useEffect)((() => {
        PL.current && AL && eL && nL && (PL.current = !1, tL(AL))
      }), [AL, eL, nL, BF, tL]), (0, kF.g)(eL ? AL : null, sF, QL);
      const IL = (0, XF.i)().version;
      (0, EF.useEffect)((() => {
        IL > 0 && eL && QL()
      }), [IL]);
      const DL = "loading" === rL.status && uL,
        WL = sF.getPlayerCosmetics(),
        KL = (0, EF.useRef)(null);
      KL.current = DL ? WL : null;
      const cL = AL ? AL.player.cosmetics : WL,
        mL = function(FF, LF, yF, VF) {
          const UF = (0, EF.useCallback)((() => {
            var FF, EF, UF;
            const ZF = null !== (FF = null === (EF = LF.current) || void 0 === EF ? void 0 : EF.player.cosmetics) && void 0 !== FF ? FF : null === VF || void 0 === VF ? void 0 : VF.current;
            return !(!ZF || null === (UF = yF.current) || void 0 === UF || !UF.isReady()) && (yF.current.setAllCosmetics(ZF), !0)
          }), [LF, yF, VF]);
          return (0, EF.useEffect)((() => {
            if (!FF) return;
            let LF, yF = !1;
            const EF = () => {
              yF || UF() || (LF = setTimeout(EF, 100))
            };
            return EF(), () => {
              yF = !0, clearTimeout(LF)
            }
          }), [FF, UF]), UF
        }(AL, YF, jF, KL),
        hL = (0, EF.useMemo)((() => hF && !SF ? (0, sL.c)(sF, hF, eL) : null), [BF, sF, SF, eL]);
      return (0, fF.jsxs)("div", {
        className: aF()("PlayerProfile", {
          PlayerProfilePortrait: RF,
          PlayerProfileContinued: pL
        }),
        children: [CL && (0, fF.jsx)(ZF.c, {
          meta: CL
        }), (0, fF.jsx)(QF.c, {
          effect: GL && (0, fF.jsx)(GL, {}),
          children: AL && !SF && !eL && cF.featureFlags.useSocialFeatures && (0, fF.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, fF.jsx)(KF.d, {
              playerName: AL.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === rL.status && !DL && (0, fF.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, fF.jsx)(eF.c, {})
        }), ("notFound" === rL.status || "failed" === rL.status) && (0, fF.jsx)(tF, {
          status: rL.status,
          shownName: null !== gF && void 0 !== gF ? gF : qF,
          onRetry: () => {
            ZL((FF => FF + 1))
          }
        }), (AL || DL) && (0, fF.jsxs)("div", {
          className: aF()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== FL
          }),
          children: [(0, fF.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(eL || !AL) && (0, fF.jsx)(zF, {
              player: null !== (yF = null === AL || void 0 === AL ? void 0 : AL.player) && void 0 !== yF ? yF : HL,
              isEditing: null !== AL && fL,
              onEdit: AL ? () => {
                tL(AL)
              } : void 0,
              onClose: XL,
              onRenamed: kL
            }), AL && !eL && (0, fF.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, fF.jsx)(JF.b, {
                text: (0, GF.l)(AL.player.ranks, AL.player.name, AL.player.nameColour),
                friendBadgeFor: bL ? AL.player.name : void 0
              })
            }), (0, fF.jsx)("div", {
              className: aF()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (wF = cL.back) && void 0 !== wF ? wF : "back_none")
              }),
              children: (0, fF.jsx)(bF.b, {
                ref: jF,
                loadingOutfit: cL,
                onReady: () => {
                  mL()
                }
              })
            }), eL && (0, fF.jsx)(lF, {
              previewRef: jF,
              onClosed: () => {
                QL()
              }
            })]
          }), (0, fF.jsx)(uy, {
            profile: AL,
            isOwnProfile: eL,
            userContext: sF,
            loginMode: gL,
            ownPrivacy: qL,
            friendsFeed: wL,
            ownAchievementsPlayer: NL,
            refetchProfile: QL,
            matchHistorySource: hL
          })]
        })]
      })
    }
  },
  10205: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => CF,
      h: () => GF,
      l: () => JF
    });
    yF(10084);
    var EF = yF(70),
      VF = yF(10183),
      UF = yF(1469),
      ZF = yF(1789),
      pF = yF(1965),
      uF = yF(1936),
      HF = yF(1824),
      NF = yF(10172),
      rF = yF(10166),
      AF = yF(1343);

    function CF(FF) {
      let {
        clips: LF,
        saver: yF,
        goTo: ZF,
        openFullList: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)(), [NF, rF] = (0, EF.useState)(!1), CF = JF(LF);
      if (0 === CF.length) return null;
      const eF = CF.length > VF.f && !NF;
      return (0, AF.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, AF.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: HF("matchHistory:savedMatches")
        }), (0, AF.jsx)(GF, {
          clips: eF ? CF.slice(0, VF.f) : CF,
          saver: yF,
          goTo: ZF
        }), eF && (0, AF.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === uF ? rF(!0) : uF()
          },
          ...(0, pF.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: HF("matchHistory:seeMore")
        })]
      })
    }

    function JF(FF) {
      const {
        removed: LF
      } = (0, NF.i)();
      return FF.filter((FF => !LF.has(FF.key)))
    }

    function GF(FF) {
      let {
        clips: LF,
        saver: yF,
        goTo: VF
      } = FF;
      const {
        t: CF,
        selectedLanguage: JF
      } = (0, UF.H)(), [GF, eF] = (0, EF.useState)(new Set), [bF] = (0, EF.useState)(Date.now), vF = (0, UF.q)(JF.code, "homePage:profileTimeAgo");
      return (0, AF.jsx)("div", {
        className: "MatchHistoryRows",
        children: LF.map((FF => {
          const LF = (0, rF.t)(FF.game);
          return (0, AF.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, AF.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                VF((0, rF.B)(FF.key, FF.game))
              },
              ...(0, pF.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: FF.game
              }),
              children: [(0, AF.jsx)(HF.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, AF.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, AF.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === LF ? FF.game : CF(LF)
                }), (0, AF.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: CF("homePage:profileTimeAgo", {
                    time: (0, rF.E)(vF, FF.at, bF)
                  })
                })]
              }), (0, AF.jsx)("span", {
                className: "VisuallyHidden",
                children: CF("matchHistory:watch")
              })]
            }), null !== yF && (0, AF.jsx)(uF.I, {
              className: "SavedMatchRowRemove",
              ariaLabel: CF("matchHistory:removeSaved"),
              title: CF("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: GF.has(FF.clipId),
              onClick: () => {
                !async function(FF, LF) {
                  const {
                    clipId: yF
                  } = LF;
                  if (!0 !== await ZF.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  eF((FF => new Set([...FF, yF])));
                  const EF = await FF.remove(yF);
                  eF((FF => {
                    const LF = new Set(FF);
                    return LF.delete(yF), LF
                  })), EF ? (0, NF.d)(LF.key) : ZF.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(yF, FF)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: FF.game
              },
              children: (0, AF.jsx)(HF.b, {
                name: "trash-can"
              })
            })]
          }, FF.clipId)
        }))
      })
    }
  },
  38960: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(7082),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(1936),
      HF = yF(1984),
      NF = yF(1789),
      rF = yF(4400),
      AF = yF(1546),
      CF = yF(1343);
    const JF = {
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

    function GF(FF) {
      let {
        platform: LF
      } = FF;
      const yF = "youtube" === LF;
      return (0, CF.jsxs)("span", {
        className: VF()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: yF
        }),
        children: [yF && (0, CF.jsx)(rF.e, {
          variant: "white"
        }), !yF && (0, CF.jsx)(pF.b, {
          name: JF[LF].icon,
          kit: "brands"
        })]
      })
    }

    function eF(FF) {
      let {
        platform: LF,
        link: yF,
        editable: EF,
        userContext: VF,
        onLinksUpdated: rF
      } = FF;
      const {
        t: eF
      } = (0, ZF.H)(), bF = JF[LF];
      if (!yF && !EF) return null;

      function vF() {
        var FF;
        if (!VF || !rF) return;
        NF.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: bF.name
            }
          },
          prefixText: UF.w[LF],
          placeholderText: "playBloxd",
          initialValue: null !== (FF = null === yF || void 0 === yF ? void 0 : yF.handle) && void 0 !== FF ? FF : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: yF ? "general:remove" : void 0
        }).getResult().then((async FF => {
          if ("notificationTornDown" !== FF && null !== FF) try {
            "submit" === FF.type ? await HF.b.setSocialLink(VF, LF, FF.value) : await HF.b.clearSocialLink(VF, LF), rF()
          } catch (yF) {
            console.error("Failed to update social link", yF), NF.NotificationProvider.showAlertPopup({
              title: yF.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (yF) {
        const FF = `@${yF.handle}`;
        return (0, CF.jsxs)(AF.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": bF.color
          },
          href: yF.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, CF.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, CF.jsx)(GF, {
              platform: LF
            }), (0, CF.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, CF.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: FF
              })
            })]
          }), EF && (0, CF.jsx)(AF.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, uF.cb)({
              stopPropagation: !0
            }),
            onClick: FF => {
              FF.stopPropagation(), FF.preventDefault(), vF()
            },
            children: (0, CF.jsx)(pF.b, {
              name: "pen-to-square"
            })
          }), !EF && (0, CF.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, CF.jsx)(pF.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, CF.jsxs)(AF.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": bF.color
        },
        ...(0, uF.cb)(),
        onClick: () => {
          vF()
        },
        children: [(0, CF.jsx)(GF, {
          platform: LF
        }), (0, CF.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, CF.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: bF.name
          }), (0, CF.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: eF("homePage:profileSocialLinkAdd")
          })]
        }), (0, CF.jsx)(AF.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, CF.jsx)(pF.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function bF(FF) {
      let {
        socialLinks: LF,
        editable: yF = !1,
        userContext: EF,
        onLinksUpdated: VF
      } = FF;
      if (!yF && 0 === LF.length) return null;
      const ZF = new Map(LF.map((FF => [FF.platform, FF]))),
        pF = yF ? UF.t : LF.map((FF => FF.platform));
      return (0, CF.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, CF.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: pF.map((FF => (0, CF.jsx)(eF, {
            platform: FF,
            link: ZF.get(FF),
            editable: yF,
            userContext: EF,
            onLinksUpdated: VF
          }, FF)))
        })
      })
    }
  },
  10058: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      i: () => pF,
      k: () => HF
    });
    var EF = yF(70),
      VF = yF(1984),
      UF = yF(10063);

    function ZF() {
      return yF.e(184).then((() => yF(43979)))
    }
    const pF = "own";

    function uF(FF, LF, yF) {
      return VF.b.setFriendsFeedPrivacy(FF, LF, yF)
    }

    function HF(FF, LF) {
      var yF;
      const [HF, NF] = (0, EF.useState)(null), [rF, AF] = (0, EF.useState)(null), CF = (0, EF.useRef)({
        userContext: FF,
        target: LF
      });
      CF.current = {
        userContext: FF,
        target: LF
      };
      const JF = (0, EF.useRef)(0),
        GF = (0, EF.useCallback)(((FF, LF) => {
          const yF = () => CF.current.userContext === FF && CF.current.target === LF;
          if (!yF()) return Promise.resolve(!1);
          const EF = ++JF.current;
          return AF(null), VF.b.getFriendsFeed(FF, LF === pF ? null : LF).then((VF => {
            if (EF !== JF.current || !yF()) return !1;
            const UF = null === VF.ffEntries ? null : {
              entries: VF.ffEntries,
              players: VF.ffPlayers,
              isOwn: LF === pF,
              viewerName: FF.getPlayerName(),
              fetchedAt: Date.now()
            };
            return NF({
              userContext: FF,
              target: LF,
              feed: UF,
              privacy: VF.ffPrivacy
            }), AF(null), !0
          }), (VF => (console.error("Failed to get the friends feed", VF), EF === JF.current && yF() && AF({
            userContext: FF,
            target: LF
          }), !1)))
        }), []),
        eF = (0, EF.useCallback)((() => {
          JF.current++
        }), []),
        bF = (0, EF.useCallback)((() => null === LF ? Promise.resolve(!1) : GF(FF, LF)), [FF, LF, GF]),
        {
          picks: vF,
          setPick: QF
        } = (0, UF.c)(FF, LF, uF, bF, "Failed to set friends feed privacy");
      (0, EF.useEffect)((() => {
        if (null !== LF) return ZF(), GF(FF, LF), eF
      }), [FF, LF, GF, eF]);
      const MF = (null === HF || void 0 === HF ? void 0 : HF.target) === LF && HF.userContext === FF ? HF : null,
        wF = (0, EF.useMemo)((() => null !== MF && void 0 !== MF && MF.privacy ? {
          ...MF.privacy,
          ...vF
        } : null), [MF, vF]);
      let aF = "waiting";
      return MF ? aF = "answered" : (null === rF || void 0 === rF ? void 0 : rF.target) === LF && rF.userContext === FF && (aF = "failed"), {
        feed: null !== (yF = null === MF || void 0 === MF ? void 0 : MF.feed) && void 0 !== yF ? yF : null,
        privacy: wF,
        answer: aF,
        setPrivacy: QF,
        refetch: bF
      }
    }
  },
  10063: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(70),
      VF = yF(1789);

    function UF(FF, LF, yF) {
      const EF = {
        ...FF
      };
      return EF[LF] = yF, EF
    }

    function ZF(FF, LF, yF, ZF, pF) {
      const [uF, HF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)(LF);
      NF !== LF && (rF(LF), HF(null));
      const AF = (0, EF.useRef)({}),
        CF = (0, EF.useRef)(0),
        JF = (0, EF.useRef)(null),
        GF = (0, EF.useRef)({}),
        eF = (0, EF.useRef)(!0);
      (0, EF.useEffect)((() => (eF.current = !0, () => {
        eF.current = !1
      })), []);
      const bF = (0, EF.useCallback)(((FF, LF, yF) => {
          HF((EF => {
            const VF = (null === EF || void 0 === EF ? void 0 : EF.userContext) === FF ? EF.bySection : {};
            return {
              userContext: FF,
              bySection: UF(VF, LF, yF)
            }
          }))
        }), []),
        vF = (0, EF.useCallback)(((LF, EF) => {
          var uF;
          const HF = ++CF.current;
          AF.current[LF] = HF, bF(FF, LF, EF);
          const NF = () => AF.current[LF] === HF;
          GF.current[LF] = (null !== (uF = GF.current[LF]) && void 0 !== uF ? uF : Promise.resolve()).then((() => yF(FF, LF, EF))).then((() => {
            var yF;
            const VF = (null === (yF = JF.current) || void 0 === yF ? void 0 : yF.userContext) === FF ? JF.current.bySection : {};
            JF.current = {
              userContext: FF,
              bySection: UF(VF, LF, EF)
            }, NF() && ZF(LF)
          }), (yF => {
            if (console.error(pF, LF, yF), NF()) {
              if (eF.current) {
                bF(FF, LF, (() => {
                  var yF;
                  return (null === (yF = JF.current) || void 0 === yF ? void 0 : yF.userContext) === FF ? JF.current.bySection[LF] : void 0
                })());
                const EF = null === yF || void 0 === yF ? void 0 : yF.errorMessageForUser;
                VF.NotificationProvider.showAlertPopup({
                  title: null !== EF && void 0 !== EF ? EF : "general:error",
                  confirmText: "general:ok"
                })
              }
              ZF(LF).then((yF => {
                yF && eF.current && NF() && bF(FF, LF, void 0)
              }))
            }
          }))
        }), [FF, yF, ZF, pF, bF]);
      return {
        picks: (0, EF.useMemo)((() => {
          const LF = {},
            yF = (null === uF || void 0 === uF ? void 0 : uF.userContext) === FF ? uF.bySection : {};
          for (const FF of Object.keys(yF)) {
            const EF = yF[FF];
            void 0 !== EF && (LF[FF] = EF)
          }
          return LF
        }), [uF, FF]),
        setPick: vF
      }
    }
  },
  9932: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(2639),
      ZF = yF(1309);

    function pF() {
      const FF = (0, VF.l)();
      (0, EF.useEffect)((() => {
        UF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ZF.e.close({
          gameState: "landingPage"
        })
      }), [FF.key])
    }
  },
  38949: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => ZF
    });
    var EF = yF(2639),
      VF = yF(1984);
    const UF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(FF, LF) {
        FF !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = FF;
        for (const [EF, VF] of LF) this.pending.set(EF, VF);
        if (null !== this.timer) return;
        const yF = this.lastSentAt + 1100 - Date.now();
        yF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), yF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const LF = Array.from(this.pending, (FF => {
          let [LF, yF] = FF;
          return {
            SF: LF,
            lF: yF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const yF = ++this.sends;
        for (const {
            SF: VF
          }
          of LF) this.latestSend.set(VF, yF);
        const EF = FF => {
            for (const {
                SF: EF
              }
              of LF) this.latestSend.get(EF) === yF && (FF ? this.unsaved.delete(EF) : this.unsaved.set(EF, yF))
          },
          UF = this.heldWaiters;
        this.heldWaiters = [];
        const ZF = VF.b.updateCosmetics(FF, LF).then((() => (EF(!0), !0)), (FF => (console.error("Failed to update cosmetics", FF), EF(!1), !1))),
          pF = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([pF, ZF]).then((FF => {
          let [LF, yF] = FF;
          return this.sendsInFlight--, LF && yF
        })), this.inFlight.then((FF => {
          for (const LF of UF) LF(FF)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(FF) {
        return [...this.unsaved.values()].some((LF => LF > FF))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((FF => {
          this.heldWaiters.push(FF)
        }))
      }
    };

    function ZF() {
      const FF = UF.sendCount;
      return {
        whenSaved: async () => {
          const LF = await UF.whenSaved();
          return UF.failedSince(FF) ? "failed" : LF ? "saved" : "unsaved"
        }
      }
    }

    function pF(FF, LF) {
      for (const [yF, EF] of LF) FF.setPlayerCosmetics(yF, EF);
      if (null === EF.gameBridge.latest("connectedGame").websocketUrl) UF.save(FF, LF);
      else
        for (const [yF, VF] of LF) EF.gameBridge.send("updateMyCosmetic", {
          SF: yF,
          lF: VF
        })
    }
  },
  38940: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => vF,
      f: () => HF,
      i: () => GF,
      k: () => JF
    });
    var EF = yF(683),
      VF = yF(1533),
      UF = yF(1484),
      ZF = yF(1379),
      pF = yF(2376);
    const uF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function HF(FF) {
      return uF[FF]
    }

    function NF(FF) {
      return (0, pF.b)(FF) ? "outdated" : FF instanceof EF.d ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function rF(FF, LF, yF) {
      return (0, ZF.postJsonWithMetricsCookiesAndJsonResponse)(`${UF.clientSideServerUrls.indexUrl}${LF}`, yF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", LF, FF), {
        outcome: "failed",
        failure: NF(FF)
      })))
    }

    function AF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function CF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function JF(FF) {
      const LF = await rF(FF, "/index/name/random", {});
      return AF(LF) ? LF : "err" in LF ? CF(LF.err) : (FF.setPlayerName(LF.name), {
        outcome: "changed",
        name: LF.name
      })
    }
    async function GF(FF, LF) {
      const yF = await rF(FF, "/index/name/update", {
        name: LF
      });
      return AF(yF) ? yF : "err" in yF ? CF(yF.err) : yF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(LF), {
        outcome: "changed",
        name: LF
      })
    }

    function eF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EF = 1 === LF ? 1 : 10 ** (LF - 1),
        UF = String(EF + Math.floor(yF() * (10 ** LF - EF)));
      return `${FF.slice(0,VF.j-LF)}${UF}`
    }
    const bF = [1, 2, 3, 4];
    async function vF(FF, LF) {
      const yF = await GF(FF, LF);
      if ("taken" !== yF.outcome) return yF;
      for (const EF of bF) {
        const yF = eF(LF, EF),
          VF = await GF(FF, yF);
        if ("taken" !== VF.outcome) return VF
      }
      return {
        outcome: "taken"
      }
    }
  },
  10051: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF,
      h: () => UF
    });
    const EF = 50,
      VF = ["gameAndTime", "gameOnly", "hidden"],
      UF = ["shown", "hidden"]
  },
  9915: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);