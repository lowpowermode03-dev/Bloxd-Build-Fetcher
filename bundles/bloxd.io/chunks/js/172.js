export const id = 172;
export const ids = [172];
export const modules = {
  9924: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      e: () => DE
    });
    var uE = XE(4976),
      OE = XE(4016),
      pE = XE(5193),
      lE = XE(1412);

    function UE(EE) {
      let {
        item: mE
      } = EE;
      if ("giftVoucher" === mE.kind) {
        const EE = (0, uE.c)(mE.pack);
        return null === EE ? null : (0, lE.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: EE,
          alt: "",
          draggable: !1
        })
      }
      const XE = function(EE) {
        switch (EE.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: EE.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: EE.currency, amount: EE.amount
            };
          default:
            return null
        }
      }(mE);
      return null === XE ? null : (0, lE.jsx)(pE.d, {
        reward: XE
      })
    }

    function DE(EE, mE) {
      switch (EE.kind) {
        case "giftVoucher":
          return {
            title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: mE("metaInventory:xpBoostTitle", {
              multiplier: EE.multiplier
            }), detail: mE("metaInventory:xpBoostDetail", {
              minutes: EE.minutes
            })
          };
        case "gameGold":
          return {
            title: mE(`metaInventory:goldTitle_${EE.currency}`, {
              amount: EE.amount
            }), detail: mE(`metaInventory:goldArrives_${EE.currency}`)
          }
      }
    }
  },
  9931: (EE, mE, XE) => {
    function uE(EE) {
      switch (EE.kind) {
        case "giftVoucher":
          return `voucher:${EE.pack}`;
        case "xpBoost":
          return `boost:${EE.multiplier}:${EE.minutes}`;
        case "gameGold":
          return `gold:${EE.currency}:${EE.amount}`
      }
    }

    function OE(EE) {
      const mE = new Map;
      for (const OE of EE) {
        var XE;
        const EE = uE(OE);
        mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
      }
      return [...mE.entries()].map((EE => {
        let [mE, XE] = EE;
        return {
          key: mE,
          items: [...XE].sort(((EE, mE) => {
            var XE, uE;
            return (null !== (XE = EE.expiresAt) && void 0 !== XE ? XE : 1 / 0) - (null !== (uE = mE.expiresAt) && void 0 !== uE ? uE : 1 / 0) || EE.createdAt - mE.createdAt
          }))
        }
      }))
    }
    XE.d(mE, {
      d: () => OE
    })
  },
  38364: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => LE
    });
    var uE = XE(86),
      OE = XE(1595),
      pE = XE(1530),
      lE = XE(129),
      UE = XE(38366),
      DE = XE(1441),
      qE = XE(1991),
      CE = XE(2306),
      IE = XE(1897),
      cE = XE(1412);

    function LE(EE) {
      var mE;
      let {
        onRenamed: XE,
        passEscape: LE = !1,
        autoFocus: ME = !1
      } = EE;
      const {
        t: eE
      } = (0, pE.F)(), {
        userContext: AE
      } = (0, DE.d)(), [PE, oE] = (0, uE.useState)(null !== (mE = AE.getPlayerName()) && void 0 !== mE ? mE : ""), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(!1), HE = (0, uE.useRef)(null), hE = (0, uE.useRef)(XE);
      hE.current = XE;
      const jE = (0, uE.useRef)(!0);

      function zE(EE) {
        EE !== PE && ((0, OE.l)(EE) ? (EE = (0, OE.p)(EE), TE(eE("homePage:nameCharacters"))) : TE(null), HE.current && (HE.current.value = EE), oE(EE))
      }
      return (0, uE.useEffect)((() => (jE.current = !0, () => {
        jE.current = !1
      })), []), (0, uE.useEffect)((() => {
        var EE;
        oE(null !== (EE = AE.getPlayerName()) && void 0 !== EE ? EE : "")
      }), [AE]), (0, uE.useEffect)((() => {
        const EE = HE.current;
        ME && EE && (EE.focus(), EE.setSelectionRange(EE.value.length, EE.value.length))
      }), []), (0, cE.jsxs)(cE.Fragment, {
        children: [(0, cE.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, cE.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [lE.featureFlags.canChangeName && (0, cE.jsx)(CE.e, {
              className: "EnterName",
              placeholderText: eE("homePage:enterName"),
              maxLength: OE.j,
              defaultValue: PE,
              onValueChange: EE => {
                zE(EE)
              },
              forcedText: yE || !lE.featureFlags.canChangeName ? PE : null,
              blurOnEnter: !0,
              passEscape: LE,
              domRef: HE
            }), (0, cE.jsx)(qE.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                zE((0, OE.f)())
              },
              children: (0, cE.jsx)(IE.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !lE.featureFlags.canChangeName && (0, cE.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, OE.e)(PE, !lE.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, cE.jsx)(qE.f, {
            className: "ChooseNameButton",
            disabled: yE || PE === AE.getPlayerName(),
            onClick: () => {
              PE.length < OE.k ? TE(eE("homePage:changeNameMinLengthError", {
                length: OE.k
              })) : PE.length > OE.j ? TE(eE("homePage:changeNameMaxLengthError", {
                length: OE.j
              })) : (bE(!0), TE(null), (0, UE.e)(AE, PE).then((EE => {
                var mE;
                "changed" === EE.outcome && (null === (mE = hE.current) || void 0 === mE || mE.call(hE, EE.name));
                jE.current && (bE(!1), "taken" === EE.outcome ? TE(eE("homePage:nameTaken")) : "refused" === EE.outcome ? TE(EE.message) : "failed" === EE.outcome && TE(eE((0, UE.c)(EE.failure))))
              })))
            },
            children: eE("general:choose")
          })]
        }), JE && (0, cE.jsx)("div", {
          className: "ChooseAccNameError",
          children: JE
        })]
      })
    }
  },
  38382: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      e: () => CE
    });
    var uE = XE(1530),
      OE = XE(129),
      pE = XE(7252),
      lE = XE(1441),
      UE = XE(1991),
      DE = XE(1897),
      qE = XE(1412);

    function CE(EE) {
      return OE.featureFlags.useLogin && (null !== EE.loggedInInfo || EE.isLoggedIn())
    }

    function IE(EE) {
      let {
        className: mE
      } = EE;
      const {
        t: XE
      } = (0, uE.F)(), {
        userContext: OE
      } = (0, lE.d)();
      return CE(OE) ? (0, qE.jsxs)(UE.P, {
        onClick: () => {
          (0, pE.d)(OE.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: OE.type
        },
        className: mE,
        children: [(0, qE.jsx)(DE.d, {
          name: "right-from-bracket"
        }), XE("auth:signOut")]
      }) : null
    }
  },
  38347: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => XX
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(780),
      lE = XE(2164),
      UE = XE(4531),
      DE = XE(4485),
      qE = XE(1433),
      CE = XE(2158),
      IE = XE(38355),
      cE = XE(9916),
      LE = XE(1441),
      ME = XE(2599),
      eE = XE(441),
      AE = XE(2001),
      PE = XE(4487),
      oE = XE(4930),
      JE = XE(7585),
      TE = XE(4019),
      yE = XE(1392),
      bE = XE.n(yE),
      HE = XE(1530),
      hE = XE(1897),
      jE = XE(1991),
      zE = XE(1412);

    function QE(EE) {
      let {
        status: mE,
        shownName: XE,
        onRetry: uE
      } = EE;
      const {
        t: OE
      } = (0, HE.F)();
      return (0, zE.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, zE.jsx)(hE.d, {
          name: "face-dizzy"
        }), (0, zE.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === mE ? OE("socialBar:playerNotFound", {
            playerName: XE
          }) : OE("playerProfile:loadFailed")
        }), "failed" === mE && (0, zE.jsx)(jE.f, {
          onClick: uE,
          children: OE("general:tryAgain")
        })]
      })
    }
    var SE = XE(7031),
      iE = XE(2032),
      sE = XE(10015);

    function RE(EE, mE, XE) {
      return iE.b.setProfileVisibility(EE, mE, XE)
    }
    var BE = XE(10007),
      fE = XE(2680),
      KE = XE(6601),
      gE = XE(129),
      WE = XE(7050),
      xE = XE(38364);

    function NE(EE) {
      let {
        player: mE,
        isEditing: XE,
        onEdit: uE,
        onClose: OE,
        onRenamed: pE
      } = EE;
      const {
        t: lE
      } = (0, HE.F)();
      if (XE) return (0, zE.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, zE.jsx)(xE.d, {
          onRenamed: pE,
          passEscape: !0,
          autoFocus: !0
        }), (0, zE.jsx)(jE.V, {
          className: "PlayerProfileNameEditorCancel",
          onClick: OE,
          children: lE("general:cancel")
        })]
      });
      const UE = (0, zE.jsx)(ME.c, {
        text: (0, eE.q)(mE.ranks, mE.name, mE.nameColour)
      });
      return uE ? (0, zE.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: lE("playerProfile:changeName"),
        onClick: uE,
        children: [UE, (0, zE.jsx)(hE.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, zE.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: UE
      })
    }
    var FE = XE(1394),
      wE = XE(4124),
      GE = XE(38375),
      vE = XE(2219);

    function nE(EE) {
      let {
        previewRef: mE,
        onClosed: XE
      } = EE;
      const {
        t: OE
      } = (0, HE.F)(), {
        userContext: pE
      } = (0, LE.d)(), lE = (0, FE.i)(), UE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => {
        var EE;
        const uE = UE.current;
        !lE && uE && (UE.current = null, null !== (EE = mE.current) && void 0 !== EE && EE.isReady() && mE.current.setAllCosmetics(pE.getPlayerCosmetics()), uE.whenSaved().then((EE => {
          "saved" === EE ? XE() : "failed" === EE && vE.g.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [lE]), (0, zE.jsxs)(jE.f, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          UE.current = (0, GE.g)(), (0, wE.d)("profile")
        },
        children: [(0, zE.jsx)(hE.d, {
          name: "shirt"
        }), OE("general:customize")]
      })
    }
    var VE = XE(2823),
      YE = XE(2930),
      kE = XE(38382),
      rE = XE(1607);

    function ZE(EE) {
      let {
        mode: mE
      } = EE;
      const {
        t: XE
      } = (0, HE.F)(), [OE, pE] = (0, uE.useState)(!1);
      return "prominent" === mE ? (0, zE.jsxs)(rE.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, zE.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, zE.jsx)(hE.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), XE("socialBar:logInToSaveProgress")]
        }), (0, zE.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: XE("savePrompt:popupBodyNoMinutes")
        }), (0, zE.jsx)(YE.e, {
          showProgressUpdateMessage: !0
        }), (0, zE.jsx)(kE.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, zE.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, zE.jsxs)(rE.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": OE,
          onClick: () => {
            pE(!OE)
          },
          children: [(0, zE.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, zE.jsx)(hE.d, {
              name: "user"
            })
          }), (0, zE.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, zE.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: XE("homePage:account")
            }), (0, zE.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: XE("quietSignOutOnly" === mE ? "auth:signOut" : gE.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, zE.jsx)(hE.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), OE && (0, zE.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== mE && (0, zE.jsx)(YE.e, {
            showProgressUpdateMessage: !0
          }), (0, zE.jsx)(kE.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var dE = XE(735),
      aE = XE(460);
    const tE = (0, XE(4449).b)() ? {
      Loader: (0, uE.lazy)((() => Promise.all([XE.e(307), XE.e(301), XE.e(305), XE.e(309), XE.e(344), XE.e(195)]).then((() => XE(44036))))),
      prefetch: (EE, mE) => {
        XE.e(308).then((() => XE(41578))).then((XE => {
          XE.prefetchPlayerAchievements(EE, mE)
        })).catch((EE => {
          console.warn("Failed to prefetch a profile's achievements", EE)
        }))
      }
    } : null;
    var Em = XE(6938);
    XE(9902);
    var mm = XE(2050),
      Xm = XE(6682),
      um = XE(9924),
      Om = XE(9931),
      pm = XE(7598),
      lm = XE(5339);
    const Um = 6;

    function Dm() {
      const {
        t: EE
      } = (0, HE.F)(), {
        userContext: mE
      } = (0, LE.d)(), XE = (0, lm.I)(mE);
      if (null === XE || 0 === XE.items.length) return null;
      const uE = (0, Om.d)(XE.items),
        OE = function(EE) {
          return EE.items.filter((EE => EE.isNew)).length
        }(XE) > 0;
      return (0, zE.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, zE.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, zE.jsx)(Xm.d, {}), EE("metaInventory:title")]
        }), (0, zE.jsxs)(mm.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: pm.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, zE.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: uE.slice(0, Um).map((EE => (0, zE.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, zE.jsx)(um.b, {
                item: EE.items[0]
              }), EE.items.length > 1 && (0, zE.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", EE.items.length]
              })]
            }, EE.key)))
          }), (0, zE.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [OE && (0, zE.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: EE("metaInventory:new")
            }), EE("metaInventory:seeAll"), (0, zE.jsx)(hE.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function qm(EE) {
      let {
        icon: mE,
        label: XE,
        value: uE,
        tone: OE
      } = EE;
      return (0, zE.jsxs)(rE.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${OE}`,
        children: [(0, zE.jsx)(hE.d, {
          name: mE,
          className: "PlayerProfileStatIcon"
        }), (0, zE.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, zE.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: XE
          }), (0, zE.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: uE
          })]
        })]
      })
    }
    var Cm = XE(5145);

    function Im(EE) {
      var mE;
      let {
        profile: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, HE.F)();
      let pE = uE("homePage:profileUnknown");
      if (XE.lastOnline) {
        const EE = (0, HE.q)(OE.code, "homePage:profileTimeAgo");
        pE = uE("homePage:profileTimeAgo", {
          time: (0, aE.O)(EE, XE.lastOnline, Date.now())
        })
      }
      let lE = uE("homePage:profileUnknown");
      XE.accountCreatedAt && (lE = new Date(XE.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const UE = null !== (mE = XE.matchesPlayed) && void 0 !== mE ? mE : 0;
      return (0, zE.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== XE.timePlayedHidden && (0, zE.jsx)(qm, {
          tone: "indigo",
          icon: "hourglass",
          label: uE("homePage:profileTimePlayed"),
          value: (0, Cm.e)(XE.totalPlayMinutes)
        }), (0, zE.jsx)(qm, {
          tone: "teal",
          icon: "wifi",
          label: uE("homePage:profileLastOnline"),
          value: pE
        }), (0, zE.jsx)(qm, {
          tone: "pink",
          icon: "calendar",
          label: uE("homePage:profileJoined"),
          value: lE
        }), UE > 0 && (0, zE.jsx)(qm, {
          tone: "orange",
          icon: "swords",
          label: uE("homePage:profileMatchesPlayed"),
          value: UE.toLocaleString()
        })]
      })
    }
    var cm = XE(6525);

    function Lm(EE) {
      let {
        releasedGames: mE
      } = EE;
      const {
        t: XE
      } = (0, HE.F)();
      return (0, zE.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, zE.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: XE("homePage:profileReleasedGames")
        }), 0 === mE.length && (0, zE.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: XE("homePage:profileNoReleasedGames")
        }), mE.length > 0 && (0, zE.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: mE.map((EE => (0, zE.jsx)(cm.f, {
            source: {
              type: "preview",
              preview: EE
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, EE.schematicId)))
        })]
      })
    }
    var Mm = XE(38386),
      em = XE(6944);
    var Am = XE(5262),
      Pm = XE(1865),
      om = XE(7039),
      Jm = XE(7044);

    function Tm(EE, mE, XE) {
      const uE = [];
      for (let OE = XE - (0, em.q)(XE); OE + em.d > mE; OE -= em.d) {
        const pE = [];
        for (let uE = OE; uE < OE + em.d; uE++) pE.push(uE < mE || uE > XE ? null : {
          day: uE,
          played: EE.has(uE)
        });
        uE.push({
          start: OE,
          days: pE
        })
      }
      return uE
    }
    const ym = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function bm(EE) {
      return EE instanceof HTMLElement && void 0 !== EE.dataset.day ? {
        element: EE,
        day: Number(EE.dataset.day)
      } : null
    }
    const Hm = (0, uE.memo)((function(EE) {
        var mE, XE, OE, pE;
        let {
          playDays: lE,
          hidden: UE,
          extraPlayedDay: DE,
          visibility: qE,
          onVisibilityChange: CE,
          userContext: IE,
          ownStreak: cE,
          streakSaveWaitMs: LE,
          lastInGameDays: ME,
          onStreakSaved: eE
        } = EE;
        const {
          t: AE,
          selectedLanguage: PE
        } = (0, HE.F)(), [oE, JE] = (0, uE.useState)("last12Months"), [TE, yE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), {
          played: QE,
          lastDay: iE
        } = (0, uE.useMemo)((() => {
          const EE = new Set((0, em.n)(lE));
          return null !== DE && EE.add(DE), {
            played: EE,
            lastDay: Math.max((0, em.l)(), ...EE)
          }
        }), [lE, DE]), sE = (0, uE.useMemo)((() => new Set(null === cE || void 0 === cE ? void 0 : cE.savedPlayDays)), [null === cE || void 0 === cE ? void 0 : cE.savedPlayDays]), RE = (0, uE.useMemo)((() => new Set(null === cE || void 0 === cE ? void 0 : cE.frozenPlayDays)), [null === cE || void 0 === cE ? void 0 : cE.frozenPlayDays]), BE = null !== (mE = null === cE || void 0 === cE ? void 0 : cE.streakSavePrice) && void 0 !== mE ? mE : null, fE = null !== (XE = null === cE || void 0 === cE ? void 0 : cE.streakFreezePrice) && void 0 !== XE ? XE : null, KE = null !== BE, gE = (0, uE.useMemo)((() => {
          if (!KE) return null;
          const EE = function(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let uE = mE - 1; uE >= mE - XE; uE--)
              if (!EE.has(uE)) return EE.has(uE - 1) ? uE : null;
            return null
          }(new Set((0, em.n)(lE)), iE);
          return null !== EE && null !== ME && EE >= ME.first && EE <= ME.last ? null : EE
        }), [KE, lE, iE, ME]), WE = null !== gE || null !== fE, [xE, NE] = (0, uE.useState)(0), FE = (0, uE.useMemo)((() => {
          var EE;
          const mE = null === ME ? null : null !== (EE = ME.endedAt) && void 0 !== EE ? EE : Date.now(),
            XE = Math.max(Date.now() + LE, null === mE ? 0 : mE + 3e5);
          return XE > Date.now() ? XE : null
        }), [LE, ME, lE, xE]);
        (0, uE.useEffect)((() => {
          if (null === FE || !WE) return;
          const EE = setTimeout((() => {
            eE().finally((() => {
              NE((EE => EE + 1))
            }))
          }), FE - Date.now());
          return () => {
            clearTimeout(EE)
          }
        }), [FE, WE, eE]);
        const wE = (0, uE.useCallback)(((EE, mE) => {
            jE(null === EE ? null : {
              refusal: EE,
              day: mE
            })
          }), []),
          [GE, vE] = (0, uE.useState)(null),
          nE = null === hE || null === gE || hE.day !== gE && "dayChanged" !== hE.refusal || "inGame" === hE.refusal && null === FE ? null : hE.refusal,
          VE = (0, em.t)(iE),
          {
            weeks: YE,
            daysPlayed: kE,
            streak: ZE
          } = (0, uE.useMemo)((() => {
            const {
              first: EE,
              last: mE
            } = (0, em.j)(oE, iE);
            let XE = 0;
            for (const uE of QE) uE >= EE && uE <= mE && !RE.has(uE) && XE++;
            return {
              weeks: Tm(QE, EE, mE),
              daysPlayed: XE,
              streak: (0, em.i)(QE, iE)
            }
          }), [QE, iE, oE, RE]),
          dE = (0, uE.useMemo)((() => {
            const EE = [{
              value: "last12Months",
              label: AE("homePage:profileDaysPlayedLast12Months")
            }];
            for (let mE = VE; mE >= em.h; mE--) EE.push({
              value: String(mE),
              label: String(mE)
            });
            return EE
          }), [VE, AE]),
          tE = (0, uE.useMemo)((() => new Intl.DateTimeFormat(PE.code, {
            month: "short",
            timeZone: "UTC"
          })), [PE.code]),
          Em = (0, uE.useMemo)((() => em.x.map((EE => ({
            value: EE,
            label: AE(ym[EE])
          })))), [AE]),
          mm = (0, uE.useCallback)((EE => {
            if ("mouse" !== EE.pointerType) return;
            const mE = bm(EE.target),
              XE = EE.target === EE.currentTarget || EE.target instanceof HTMLElement && EE.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === mE && XE || yE(mE)
          }), []),
          Xm = (0, uE.useCallback)((EE => {
            "mouse" === EE.pointerType && yE(null)
          }), []),
          um = (0, uE.useCallback)((EE => {
            yE(bm(EE.target))
          }), []),
          Om = (0, uE.useCallback)((() => {
            yE(null)
          }), []);
        return (0, zE.jsxs)(rE.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [UE && (0, zE.jsxs)(zE.Fragment, {
            children: [(0, zE.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: AE("homePage:profileDaysPlayed")
            }), (0, zE.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: AE("homePage:profileDaysPlayedHidden")
            })]
          }), !UE && (0, zE.jsxs)(zE.Fragment, {
            children: [(0, zE.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, zE.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === kE ? AE("homePage:profileDaysPlayedCountOne") : AE("homePage:profileDaysPlayedCount", {
                  count: kE.toLocaleString(PE.code)
                })
              }), ZE > 0 && (0, zE.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: AE("homePage:profileDaysPlayedStreak", {
                  count: ZE.toLocaleString(PE.code)
                })
              }), (null !== BE || null !== fE) && (0, zE.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== gE && null !== BE && (0, zE.jsx)(Jm.c, {
                  day: gE,
                  today: iE,
                  played: QE,
                  price: BE,
                  disabled: null !== FE,
                  userContext: IE,
                  onSaved: eE,
                  onError: wE
                }), null !== fE && (0, zE.jsx)(SE.e, {
                  held: null !== (OE = null === cE || void 0 === cE ? void 0 : cE.streakFreezes) && void 0 !== OE ? OE : 0,
                  price: fE,
                  disabled: null !== FE,
                  userContext: IE,
                  onBought: eE,
                  onError: vE
                })]
              }), (0, zE.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, zE.jsx)(Am.e, {
                  options: dE,
                  value: null !== (pE = dE.find((EE => EE.value === String(oE)))) && void 0 !== pE ? pE : dE[0],
                  onChange: EE => {
                    yE(null), JE("last12Months" === EE.value ? "last12Months" : Number(EE.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== qE && (0, zE.jsx)(Am.e, {
                  options: Em,
                  value: qE,
                  label: AE("homePage:profileVisibility"),
                  onChange: EE => {
                    EE.value !== qE && CE(EE.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, zE.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: mm,
              onPointerLeave: Xm,
              onClick: um,
              children: YE.map((EE => {
                let {
                  start: mE,
                  days: XE
                } = EE;
                const uE = function(EE) {
                  for (const mE of EE)
                    if (null !== mE && 1 === new Date(mE.day * aE.f).getUTCDate()) return mE.day;
                  return null
                }(XE);
                return (0, zE.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, zE.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === uE ? null : tE.format(uE * aE.f)
                  }), XE.map(((EE, mE) => (0, zE.jsx)("div", {
                    className: bE()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === EE || void 0 === EE ? void 0 : EE.played,
                      PlayerProfilePlayGraphSaved: null !== EE && sE.has(EE.day),
                      PlayerProfilePlayGraphFrozen: null !== EE && RE.has(EE.day),
                      PlayerProfilePlayGraphOutside: null === EE,
                      PlayerProfilePlayGraphShown: null !== EE && EE.day === (null === TE || void 0 === TE ? void 0 : TE.day)
                    }),
                    "data-day": null === EE ? void 0 : EE.day
                  }, mE)))]
                }, mE)
              }))
            }), null !== TE && (0, zE.jsx)(Pm.i, {
              reference: TE.element,
              placement: "top",
              className: "",
              onPressOutside: Om,
              children: RE.has(TE.day) ? AE("streakSave:frozenDay", {
                day: (0, om.d)(PE.code, TE.day)
              }) : sE.has(TE.day) ? AE("streakSave:savedDay", {
                day: (0, om.d)(PE.code, TE.day)
              }) : (0, om.d)(PE.code, TE.day)
            }), null !== nE && (0, zE.jsx)(Jm.d, {
              refusal: nE
            }), null === nE && null !== GE && (0, zE.jsx)(Jm.d, {
              refusal: GE
            }), null === nE && null === GE && WE && null !== FE && (0, zE.jsx)(Jm.g, {})]
          })]
        })
      })),
      hm = {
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
      jm = (Object.keys(hm), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function zm(EE) {
      if ("string" !== typeof EE) return null;
      const mE = EE.indexOf(":"),
        XE = EE.slice(0, mE),
        uE = EE.slice(mE + 1);
      return mE <= 0 || ! function(EE) {
        return "string" === typeof EE && Object.prototype.hasOwnProperty.call(hm, EE)
      }(XE) || ! function(EE) {
        return "string" === typeof EE && jm.test(EE)
      }(uE) ? null : {
        family: XE,
        month: uE
      }
    }

    function Qm(EE) {
      return null !== zm(EE)
    }

    function Sm(EE) {
      return hm[zm(EE).family]
    }

    function im(EE) {
      const [mE, XE] = EE.split("-").map(Number);
      return Date.UTC(mE, XE - 1, 1)
    }
    var sm = XE(1850),
      Rm = XE(4960);
    const Bm = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function fm() {
      const {
        t: EE,
        selectedLanguage: mE
      } = (0, HE.F)(), XE = (0, uE.useMemo)((() => new Intl.DateTimeFormat(mE.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [mE.code]);
      return mE => {
        const {
          month: uE
        } = zm(mE);
        return EE(Sm(mE).nameKey, {
          month: XE.format(im(uE))
        })
      }
    }

    function Km(EE) {
      var mE;
      let {
        profileTags: XE
      } = EE;
      const {
        t: uE
      } = (0, HE.F)(), OE = fm(), pE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.tags.filter(Qm)) && void 0 !== mE ? mE : [];
      return XE && 0 !== pE.length ? (0, zE.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, zE.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: uE("homePage:profileTagsTitle")
        }), (0, zE.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: pE.map((EE => {
            const mE = OE(EE);
            return (0, zE.jsx)("button", {
              type: "button",
              className: bE()("PlayerProfileTag", Bm[Sm(EE).rarity]),
              onClick: () => {
                var mE;
                sm.NotificationProvider.showCustomPopup({
                  body: (0, zE.jsx)(Wm, {
                    tag: EE,
                    holders: XE.holders[EE],
                    detail: null === (mE = XE.details) || void 0 === mE ? void 0 : mE[EE]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: mE
            }, EE)
          }))
        })]
      }) : null
    }
    const gm = {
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

    function Wm(EE) {
      let {
        tag: mE,
        holders: XE,
        detail: uE
      } = EE;
      const {
        t: OE
      } = (0, HE.F)(), pE = fm(), {
        rarity: lE,
        descriptionKey: UE
      } = Sm(mE), DE = function(EE) {
        const {
          t: mE
        } = (0, HE.F)();
        if (!EE) return null;
        const XE = [];
        void 0 !== EE.place && XE.push(mE("homePage:profileTagDetailPlace", {
          place: EE.place
        }));
        const uE = void 0 !== EE.team ? gm[EE.team] : void 0;
        return uE && (XE.push(mE(uE.team)), void 0 !== EE.teamWon && XE.push(mE(EE.teamWon ? uE.won : uE.lost))), XE.length > 0 ? XE.join(" \xb7 ") : null
      }(uE);
      let qE = null;
      return 1 === XE ? qE = OE("homePage:profileTagOnlyHolder") : void 0 !== XE && (qE = OE("homePage:profileTagHolders", {
        count: XE
      })), (0, zE.jsxs)("div", {
        className: bE()("PlayerProfileTagDetail", Bm[lE]),
        children: [(0, zE.jsx)(Rm.b, {
          tier: lE,
          className: "PlayerProfileTagDetailRarity"
        }), (0, zE.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: pE(mE)
        }), (0, zE.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: OE(UE)
        }), null !== DE && (0, zE.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: DE
        }), null !== qE && (0, zE.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: qE
        })]
      })
    }
    var xm = XE(9999);
    const Nm = ["playDays", "timePlayed", "matchesPlayed"],
      Fm = em.x;
    var wm = XE(6676),
      Gm = XE(5044),
      nm = XE(1640);
    const Vm = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      Ym = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      km = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function rm(EE) {
      let {
        labelKey: mE,
        values: XE,
        valueLabelKeys: uE,
        value: OE,
        onChange: pE,
        className: lE
      } = EE;
      const {
        t: UE
      } = (0, HE.F)();
      return (0, zE.jsxs)("div", {
        className: void 0 === lE ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${lE}`,
        children: [(0, zE.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: UE(mE)
        }), (0, zE.jsx)(Gm.c, {
          options: XE.map((EE => ({
            value: EE,
            label: UE(uE[EE])
          }))),
          value: OE,
          onChange: pE,
          ariaLabel: UE(mE)
        })]
      })
    }

    function Zm(EE) {
      let {
        privacy: mE,
        setPrivacy: XE
      } = EE;
      const {
        t: uE
      } = (0, HE.F)();
      return (0, zE.jsxs)(zE.Fragment, {
        children: [(0, zE.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, zE.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: uE("friendsFeed:privacyTitle")
          }), (0, zE.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: uE("friendsFeed:privacySubtitle")
          })]
        }), (0, zE.jsx)(rm, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: xm.d,
          valueLabelKeys: Ym,
          value: mE.ffPlays,
          onChange: EE => {
            XE("ffPlays", EE)
          }
        }), (0, zE.jsx)(rm, {
          labelKey: "friendsFeed:privacyStreaks",
          values: xm.e,
          valueLabelKeys: km,
          value: mE.ffStreaks,
          onChange: EE => {
            XE("ffStreaks", EE)
          }
        })]
      })
    }

    function dm(EE) {
      var mE;
      let {
        privacy: XE,
        setVisibility: uE,
        setFeedPrivacy: OE
      } = EE;
      const {
        t: pE
      } = (0, HE.F)(), lE = (0, wm.d)(XE), UE = null === lE || void 0 === lE ? void 0 : lE.profile, DE = null !== (mE = null === lE || void 0 === lE ? void 0 : lE.feed) && void 0 !== mE ? mE : null;
      return (0, zE.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, zE.jsx)(nm.b, {
          children: pE("homePage:profilePrivacy")
        }), (0, zE.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [Nm.map((EE => {
            var mE;
            return (0, zE.jsx)(rm, {
              labelKey: Vm[EE],
              values: Fm,
              valueLabelKeys: ym,
              value: null !== (mE = null === UE || void 0 === UE ? void 0 : UE[EE]) && void 0 !== mE ? mE : null,
              onChange: mE => {
                uE(EE, mE)
              }
            }, EE)
          })), DE && (0, zE.jsx)(Zm, {
            privacy: DE,
            setPrivacy: OE
          })]
        })]
      })
    }

    function am(EE) {
      let {
        privacy: mE,
        setVisibility: XE,
        feedPrivacy: OE,
        setFeedPrivacy: pE
      } = EE;
      const {
        t: lE
      } = (0, HE.F)(), UE = (0, uE.useMemo)((() => new wm.b), []);
      (0, uE.useEffect)((() => {
        UE.set({
          profile: mE,
          feed: OE
        })
      }), [UE, mE, OE]);
      const DE = (0, uE.useRef)(XE);
      DE.current = XE;
      const qE = (0, uE.useRef)(pE);
      qE.current = pE;
      const CE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => () => {
        var EE;
        null === (EE = CE.current) || void 0 === EE || EE.tearDownNotification()
      }), []), (0, zE.jsxs)(rE.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var EE;
          null === (EE = CE.current) || void 0 === EE || EE.tearDownNotification(), CE.current = sm.NotificationProvider.showCustomPopup({
            body: (0, zE.jsx)(dm, {
              privacy: UE,
              setVisibility: (EE, mE) => {
                DE.current(EE, mE)
              },
              setFeedPrivacy: (EE, mE) => {
                qE.current(EE, mE)
              }
            })
          })
        },
        children: [(0, zE.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, zE.jsx)(hE.d, {
            name: "lock"
          })
        }), (0, zE.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, zE.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: lE("homePage:profilePrivacy")
          }), (0, zE.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: lE("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, zE.jsx)(hE.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const tm = (0, uE.lazy)(BE.e);

    function EX(EE) {
      var mE, XE;
      let {
        profile: OE,
        isOwnProfile: pE,
        userContext: lE,
        loginMode: UE,
        ownPrivacy: {
          privacy: DE,
          setVisibility: qE
        },
        friendsFeed: CE,
        ownAchievementsPlayer: IE,
        refetchProfile: cE
      } = EE;
      const LE = (0, uE.useCallback)((EE => {
        qE("playDays", EE)
      }), [qE]);
      if (!OE) return (0, zE.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, zE.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, zE.jsx)(AE.b, {})
        })
      });
      const ME = pE && lE.playerHasRank("youtuber"),
        eE = null === tE || void 0 === tE ? void 0 : tE.Loader;
      return (0, zE.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === UE && (0, zE.jsx)(ZE, {
          mode: "prominent"
        }), (0, zE.jsx)(Im, {
          profile: OE
        }), (0, zE.jsx)(Km, {
          profileTags: OE.profileTags
        }), pE && (0, zE.jsx)(Dm, {}), void 0 !== OE.playDays && (0, zE.jsx)(Hm, {
          playDays: OE.playDays,
          hidden: !0 === OE.playDaysHidden,
          extraPlayedDay: pE && void 0 !== OE.playDaysVisibility ? (0, Em.h)(OE.player.name) : null,
          visibility: null !== (mE = null === DE || void 0 === DE ? void 0 : DE.playDays) && void 0 !== mE ? mE : null,
          onVisibilityChange: LE,
          userContext: lE,
          ownStreak: pE ? OE : null,
          streakSaveWaitMs: pE && null !== (XE = OE.streakSaveWaitMs) && void 0 !== XE ? XE : 0,
          lastInGameDays: pE ? (0, Em.d)(OE.player.name) : null,
          onStreakSaved: cE
        }, OE.player.name), eE && (0, zE.jsx)(uE.Suspense, {
          fallback: null,
          children: (0, zE.jsx)(eE, {
            player: pE ? IE : OE.player,
            isOwnProfile: pE
          })
        }), (OE.socialLinks.length > 0 || ME) && (0, zE.jsx)(Mm.e, {
          socialLinks: OE.socialLinks,
          editable: ME,
          userContext: lE,
          onLinksUpdated: cE
        }), (0, zE.jsx)(Lm, {
          releasedGames: OE.releasedGames
        }), CE.feed && (0, zE.jsx)(uE.Suspense, {
          fallback: null,
          children: (0, zE.jsx)(tm, {
            feed: CE.feed
          })
        }), ("quiet" === UE || "quietSignOutOnly" === UE) && (0, zE.jsx)(ZE, {
          mode: UE
        }), pE && void 0 !== OE.privacy && null !== DE && (0, zE.jsx)(am, {
          privacy: DE,
          setVisibility: qE,
          feedPrivacy: CE.privacy,
          setFeedPrivacy: CE.setPrivacy
        })]
      })
    }
    var mX = XE(105);

    function XX() {
      var EE, mE, XE, yE;
      const HE = (0, qE.s)(),
        {
          playerName: hE,
          playerUrlName: jE
        } = (0, OE.E)(),
        iE = (0, OE.w)(),
        xE = (0, pE.f)(iE.pathname),
        FE = xE && ("urlId" in xE ? `urlId:${xE.urlId}` : `name:${xE.lowerCaseName}`),
        wE = (0, uE.useRef)(FE);
      wE.current = FE;
      const {
        userContext: GE,
        isUserContextUpdating: vE
      } = (0, LE.d)(), YE = (0, uE.useRef)(null), kE = (0, uE.useRef)(null), rE = (0, uE.useRef)(null), ZE = (0, uE.useRef)(!1), Em = (0, uE.useRef)(null), [Xm, um] = (0, uE.useState)((() => {
        const EE = xE && oE.d.peek(GE, xE);
        return EE ? {
          status: "loaded",
          profile: EE,
          playerKey: FE
        } : {
          status: "loading"
        }
      })), [Om, pm] = (0, uE.useState)(0);
      (0, uE.useEffect)(PE.f, []), (0, cE.d)();
      const [lm] = (0, uE.useState)(JE.j), {
        isOwnPath: Um,
        ownNamePlayer: Dm,
        ownAchievementsPlayer: qm
      } = function(EE, mE, XE) {
        var OE;
        const pE = mE.getPlayerName(),
          lE = !XE && null !== EE && "lowerCaseName" in EE && "" !== pE && EE.lowerCaseName === pE.toLowerCase(),
          UE = (0, uE.useMemo)((() => ({
            name: pE
          })), [pE]);
        (0, uE.useEffect)((() => {
          lE && (null === tE || void 0 === tE || tE.prefetch(mE, UE))
        }), [lE, mE]);
        const DE = null !== (OE = mE.getPlayerCosmetics().nameColour) && void 0 !== OE ? OE : dE.e,
          qE = (0, uE.useMemo)((() => {
            const EE = mE.getPlayerRanks();
            return {
              name: pE,
              ranks: EE,
              nameColour: (0, aE.Sb)(EE, DE)
            }
          }), [mE, pE, DE]);
        return {
          isOwnPath: lE,
          ownNamePlayer: qE,
          ownAchievementsPlayer: UE
        }
      }(xE, GE, vE);
      (0, uE.useEffect)((() => {
        var EE, mE;
        if (vE) return;
        if (!xE) return void um({
          status: "notFound",
          playerKey: FE
        });
        const XE = "urlId" in xE && (null === (EE = kE.current) || void 0 === EE ? void 0 : EE.urlId) === xE.urlId && rE.current === GE;
        if (XE && ZE.current) return;
        const uE = XE ? null : oE.d.peek(GE, xE);
        let OE = !1;
        const pE = EE => "loaded" === EE.status && (EE.playerKey === FE || "urlId" in xE && EE.profile.urlId === xE.urlId);
        uE ? (rE.current = GE, ZE.current = !1, um({
          status: "loaded",
          profile: uE,
          playerKey: FE
        }), oE.d.invalidate(xE)) : um((EE => pE(EE) ? EE : {
          status: "loading"
        }));
        return (null !== (mE = (0, DE.g)(GE, xE)) && void 0 !== mE ? mE : (0, UE.g)(GE, xE)).then((EE => {
          OE || ("loaded" === EE.status && (rE.current = GE, ZE.current = !0), um((mE => "failed" === EE.status && pE(mE) ? mE : {
            ...EE,
            playerKey: FE
          })))
        })), () => {
          OE = !0
        }
      }), [vE, FE, GE, Om]);
      const Cm = "loading" === Xm.status || Xm.playerKey === FE || "loaded" === Xm.status && !!xE && "urlId" in xE && Xm.profile.urlId === xE.urlId ? Xm : {
          status: "loading"
        },
        Im = "loaded" === Cm.status ? Cm.profile : null,
        cm = "loading" === Cm.status ? null : (0, UE.e)(Cm),
        Lm = null !== Im && void 0 !== Im && Im.urlId ? (0, pE.i)({
          urlId: Im.urlId,
          name: Im.player.name
        }) : null;
      (0, CE.j)(Lm);
      const Mm = null !== Im && void 0 !== Im && Im.player.cosmetics.profileEffect ? TE.h[Im.player.cosmetics.profileEffect] : void 0,
        em = null !== Im && !vE && GE.getPlayerName().toLowerCase() === Im.player.name.toLowerCase(),
        Am = (0, fE.b)(null === Im || void 0 === Im ? void 0 : Im.player.name),
        Pm = em || Um;
      kE.current = Im;
      const om = (0, uE.useCallback)((() => {
          if (!xE) return Promise.resolve(!1);
          oE.d.invalidate(xE);
          const EE = oE.d.get(GE, xE).then((mE => {
            const XE = Em.current;
            return XE && XE !== EE ? XE : wE.current === FE && (ZE.current = !0, um({
              status: "loaded",
              profile: mE,
              playerKey: FE
            }), !0)
          })).catch((mE => {
            console.error("Failed to refresh user profile", mE);
            const XE = Em.current;
            return !(!XE || XE === EE) && XE
          }));
          return Em.current = EE, EE
        }), [FE, GE]),
        Jm = (0, uE.useMemo)((() => function(EE) {
          return null !== EE && void 0 !== EE && EE.privacy ? EE.privacy : void 0 === (null === EE || void 0 === EE ? void 0 : EE.playDaysVisibility) ? null : {
            playDays: EE.playDaysVisibility
          }
        }(Im)), [Im]),
        Tm = (0, BE.m)(GE, Pm ? BE.i : Am && null !== (EE = null === Im || void 0 === Im ? void 0 : Im.urlId) && void 0 !== EE ? EE : null),
        ym = Tm.refetch,
        bm = (0, uE.useCallback)((EE => ("playDays" !== EE && "timePlayed" !== EE || ym(), om())), [om, ym]),
        Hm = function(EE, mE, XE, OE) {
          const {
            picks: pE,
            setPick: lE
          } = (0, sE.e)(EE, mE, RE, OE, "Failed to set profile visibility");
          return {
            privacy: (0, uE.useMemo)((() => null === XE ? null : {
              ...XE,
              ...pE
            }), [XE, pE]),
            setVisibility: lE
          }
        }(GE, null !== (mE = null === Im || void 0 === Im ? void 0 : Im.player.name) && void 0 !== mE ? mE : null, Jm, bm),
        hm = function(EE) {
          const {
            userContext: mE,
            isUserContextUpdating: XE
          } = (0, LE.d)(), uE = (0, VE.i)({
            enabled: EE && !XE
          });
          return EE && null !== uE ? mE.isLoggedIn() ? uE.length > 0 ? "quiet" : gE.featureFlags.useLogin ? "quietSignOutOnly" : null : uE.length > 0 ? "prominent" : null : null
        }(Pm),
        {
          isEditingName: jm,
          startEditingName: zm,
          stopEditingName: Qm,
          onOwnNameChanged: Sm
        } = function(EE, mE, XE, OE) {
          const lE = (0, mm.useNavigatePreserveSearch)(),
            [UE, DE] = (0, uE.useState)(!1),
            qE = (0, uE.useRef)(null);
          return (0, uE.useEffect)((() => {
            DE(!1)
          }), [EE]), {
            isEditingName: UE,
            startEditingName: (0, uE.useCallback)((EE => {
              qE.current = EE, DE(!0)
            }), []),
            stopEditingName: (0, uE.useCallback)((() => {
              DE(!1)
            }), []),
            onOwnNameChanged: (0, uE.useCallback)((EE => {
              var uE;
              const UE = qE.current;
              qE.current = null;
              const CE = null !== UE && (null === (uE = mE.current) || void 0 === uE ? void 0 : uE.player.name) === UE.player.name && mE.current.urlId === UE.urlId;
              (0, mX.unstable_batchedUpdates)((() => {
                DE(!1), CE && UE.urlId && XE((mE => "loaded" !== mE.status || mE.profile.urlId !== UE.urlId ? mE : {
                  ...mE,
                  profile: {
                    ...mE.profile,
                    player: {
                      ...mE.profile.player,
                      name: EE
                    }
                  }
                }))
              })), CE && (UE.urlId ? OE() : lE((0, pE.i)({
                name: EE
              }), {
                replace: !0
              }))
            }), [OE, mE, XE])
          }
        }(FE, kE, um, om);
      ! function(EE, mE, XE, OE, lE) {
        const UE = (0, mm.useNavigatePreserveSearch)(),
          DE = (0, uE.useRef)(null);
        (0, uE.useEffect)((() => {
          if (lE || !EE) return;
          if (mE) return void(DE.current = {
            playerKey: XE,
            userContext: OE
          });
          const uE = DE.current;
          if (DE.current = null, (null === uE || void 0 === uE ? void 0 : uE.playerKey) !== XE || uE.userContext === OE) return;
          const qE = OE.getPlayerName();
          qE ? UE((0, pE.i)({
            name: qE
          }), {
            replace: !0
          }) : (0, mm.navigateToHomePage)()
        }), [lE, EE, mE, XE, OE])
      }(Im, em, FE, GE, vE), (0, WE.d)((() => {
        jm ? Qm() : (0, JE.f)()
      }));
      const im = (0, uE.useRef)(!1);
      (0, uE.useEffect)((() => {
        im.current = (0, IE.f)(iE.state) || im.current && (0, CE.f)(iE.state)
      }), [iE.key]);
      const sm = !(0, CE.c)(Lm, iE.pathname);
      (0, uE.useEffect)((() => {
        im.current && Im && em && sm && (im.current = !1, zm(Im))
      }), [Im, em, sm, FE, zm]), (0, SE.i)(em ? Im : null, GE, om);
      const Rm = "loading" === Cm.status && Um,
        Bm = GE.getPlayerCosmetics(),
        fm = (0, uE.useRef)(null);
      fm.current = Rm ? Bm : null;
      const Km = Im ? Im.player.cosmetics : Bm,
        gm = function(EE, mE, XE, OE) {
          const pE = (0, uE.useCallback)((() => {
            var EE, uE, pE;
            const lE = null !== (EE = null === (uE = mE.current) || void 0 === uE ? void 0 : uE.player.cosmetics) && void 0 !== EE ? EE : null === OE || void 0 === OE ? void 0 : OE.current;
            return !(!lE || null === (pE = XE.current) || void 0 === pE || !pE.isReady()) && (XE.current.setAllCosmetics(lE), !0)
          }), [mE, XE, OE]);
          return (0, uE.useEffect)((() => {
            if (!EE) return;
            let mE, XE = !1;
            const uE = () => {
              XE || pE() || (mE = setTimeout(uE, 100))
            };
            return uE(), () => {
              XE = !0, clearTimeout(mE)
            }
          }), [EE, pE]), pE
        }(Im, kE, YE, fm);
      return (0, zE.jsxs)("div", {
        className: bE()("PlayerProfile", {
          PlayerProfilePortrait: HE,
          PlayerProfileContinued: lm
        }),
        children: [cm && (0, zE.jsx)(lE.d, {
          meta: cm
        }), (0, zE.jsx)(JE.c, {
          effect: Mm && (0, zE.jsx)(Mm, {}),
          children: Im && !vE && !em && gE.featureFlags.useSocialFeatures && (0, zE.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, zE.jsx)(KE.b, {
              playerName: Im.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === Cm.status && !Rm && (0, zE.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, zE.jsx)(AE.b, {})
        }), ("notFound" === Cm.status || "failed" === Cm.status) && (0, zE.jsx)(QE, {
          status: Cm.status,
          shownName: null !== jE && void 0 !== jE ? jE : hE,
          onRetry: () => {
            pm((EE => EE + 1))
          }
        }), (Im || Rm) && (0, zE.jsxs)("div", {
          className: bE()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== tE
          }),
          children: [(0, zE.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(em || !Im) && (0, zE.jsx)(NE, {
              player: null !== (XE = null === Im || void 0 === Im ? void 0 : Im.player) && void 0 !== XE ? XE : Dm,
              isEditing: null !== Im && jm,
              onEdit: Im ? () => {
                zm(Im)
              } : void 0,
              onClose: Qm,
              onRenamed: Sm
            }), Im && !em && (0, zE.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, zE.jsx)(ME.c, {
                text: (0, eE.q)(Im.player.ranks, Im.player.name, Im.player.nameColour),
                friendBadgeFor: Am ? Im.player.name : void 0
              })
            }), (0, zE.jsx)("div", {
              className: bE()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (yE = Km.back) && void 0 !== yE ? yE : "back_none")
              }),
              children: (0, zE.jsx)(PE.b, {
                ref: YE,
                loadingOutfit: Km,
                onReady: () => {
                  gm()
                }
              })
            }), em && (0, zE.jsx)(nE, {
              previewRef: YE,
              onClosed: () => {
                om()
              }
            })]
          }), (0, zE.jsx)(EX, {
            profile: Im,
            isOwnProfile: em,
            userContext: GE,
            loginMode: hm,
            ownPrivacy: Hm,
            friendsFeed: Tm,
            ownAchievementsPlayer: qm,
            refetchProfile: om
          })]
        })]
      })
    }
  },
  38386: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(7103),
      lE = XE(1530),
      UE = XE(1897),
      DE = XE(1991),
      qE = XE(2032),
      CE = XE(1850),
      IE = XE(4416),
      cE = XE(1607),
      LE = XE(1412);
    const ME = {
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

    function eE(EE) {
      let {
        platform: mE
      } = EE;
      const XE = "youtube" === mE;
      return (0, LE.jsxs)("span", {
        className: OE()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: XE
        }),
        children: [XE && (0, LE.jsx)(IE.d, {
          variant: "white"
        }), !XE && (0, LE.jsx)(UE.d, {
          name: ME[mE].icon,
          kit: "brands"
        })]
      })
    }

    function AE(EE) {
      let {
        platform: mE,
        link: XE,
        editable: uE,
        userContext: OE,
        onLinksUpdated: IE
      } = EE;
      const {
        t: AE
      } = (0, lE.F)(), PE = ME[mE];
      if (!XE && !uE) return null;

      function oE() {
        var EE;
        if (!OE || !IE) return;
        CE.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: PE.name
            }
          },
          prefixText: pE.r[mE],
          placeholderText: "playBloxd",
          initialValue: null !== (EE = null === XE || void 0 === XE ? void 0 : XE.handle) && void 0 !== EE ? EE : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: XE ? "general:remove" : void 0
        }).getResult().then((async EE => {
          if ("notificationTornDown" !== EE && null !== EE) try {
            "submit" === EE.type ? await qE.b.setSocialLink(OE, mE, EE.value) : await qE.b.clearSocialLink(OE, mE), IE()
          } catch (XE) {
            console.error("Failed to update social link", XE), CE.NotificationProvider.showAlertPopup({
              title: XE.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (XE) {
        const EE = `@${XE.handle}`;
        return (0, LE.jsxs)(cE.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": PE.color
          },
          href: XE.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, LE.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, LE.jsx)(eE, {
              platform: mE
            }), (0, LE.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, LE.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: EE
              })
            })]
          }), uE && (0, LE.jsx)(cE.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, DE.db)({
              stopPropagation: !0
            }),
            onClick: EE => {
              EE.stopPropagation(), EE.preventDefault(), oE()
            },
            children: (0, LE.jsx)(UE.d, {
              name: "pen-to-square"
            })
          }), !uE && (0, LE.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, LE.jsx)(UE.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, LE.jsxs)(cE.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": PE.color
        },
        ...(0, DE.db)(),
        onClick: () => {
          oE()
        },
        children: [(0, LE.jsx)(eE, {
          platform: mE
        }), (0, LE.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, LE.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: PE.name
          }), (0, LE.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: AE("homePage:profileSocialLinkAdd")
          })]
        }), (0, LE.jsx)(cE.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, LE.jsx)(UE.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function PE(EE) {
      let {
        socialLinks: mE,
        editable: XE = !1,
        userContext: uE,
        onLinksUpdated: OE
      } = EE;
      if (!XE && 0 === mE.length) return null;
      const lE = new Map(mE.map((EE => [EE.platform, EE]))),
        UE = XE ? pE.q : mE.map((EE => EE.platform));
      return (0, LE.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, LE.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: UE.map((EE => (0, LE.jsx)(AE, {
            platform: EE,
            link: lE.get(EE),
            editable: XE,
            userContext: uE,
            onLinksUpdated: OE
          }, EE)))
        })
      })
    }
  },
  38355: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE
    });
    const uE = {
      editOwnName: !0
    };

    function OE(EE) {
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.editOwnName)
    }
  },
  10007: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      i: () => UE,
      m: () => qE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(10015);

    function lE() {
      return XE.e(177).then((() => XE(43475)))
    }
    const UE = "own";

    function DE(EE, mE, XE) {
      return OE.b.setFriendsFeedPrivacy(EE, mE, XE)
    }

    function qE(EE, mE) {
      var XE;
      const [qE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), LE = (0, uE.useRef)({
        userContext: EE,
        target: mE
      });
      LE.current = {
        userContext: EE,
        target: mE
      };
      const ME = (0, uE.useRef)(0),
        eE = (0, uE.useCallback)(((EE, mE) => {
          const XE = () => LE.current.userContext === EE && LE.current.target === mE;
          if (!XE()) return Promise.resolve(!1);
          const uE = ++ME.current;
          return cE(null), OE.b.getFriendsFeed(EE, mE === UE ? null : mE).then((OE => {
            if (uE !== ME.current || !XE()) return !1;
            const pE = null === OE.ffEntries ? null : {
              entries: OE.ffEntries,
              players: OE.ffPlayers,
              isOwn: mE === UE,
              viewerName: EE.getPlayerName(),
              fetchedAt: Date.now()
            };
            return CE({
              userContext: EE,
              target: mE,
              feed: pE,
              privacy: OE.ffPrivacy
            }), cE(null), !0
          }), (OE => (console.error("Failed to get the friends feed", OE), uE === ME.current && XE() && cE({
            userContext: EE,
            target: mE
          }), !1)))
        }), []),
        AE = (0, uE.useCallback)((() => {
          ME.current++
        }), []),
        PE = (0, uE.useCallback)((() => null === mE ? Promise.resolve(!1) : eE(EE, mE)), [EE, mE, eE]),
        {
          picks: oE,
          setPick: JE
        } = (0, pE.e)(EE, mE, DE, PE, "Failed to set friends feed privacy");
      (0, uE.useEffect)((() => {
        if (null !== mE) return lE(), eE(EE, mE), AE
      }), [EE, mE, eE, AE]);
      const TE = (null === qE || void 0 === qE ? void 0 : qE.target) === mE && qE.userContext === EE ? qE : null,
        yE = (0, uE.useMemo)((() => null !== TE && void 0 !== TE && TE.privacy ? {
          ...TE.privacy,
          ...oE
        } : null), [TE, oE]);
      let bE = "waiting";
      return TE ? bE = "answered" : (null === IE || void 0 === IE ? void 0 : IE.target) === mE && IE.userContext === EE && (bE = "failed"), {
        feed: null !== (XE = null === TE || void 0 === TE ? void 0 : TE.feed) && void 0 !== XE ? XE : null,
        privacy: yE,
        answer: bE,
        setPrivacy: JE,
        refetch: PE
      }
    }
  },
  10015: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(86),
      OE = XE(1850);

    function pE(EE, mE, XE) {
      const uE = {
        ...EE
      };
      return uE[mE] = XE, uE
    }

    function lE(EE, mE, XE, lE, UE) {
      const [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(mE);
      CE !== mE && (IE(mE), qE(null));
      const cE = (0, uE.useRef)({}),
        LE = (0, uE.useRef)(0),
        ME = (0, uE.useRef)(null),
        eE = (0, uE.useRef)({}),
        AE = (0, uE.useRef)(!0);
      (0, uE.useEffect)((() => (AE.current = !0, () => {
        AE.current = !1
      })), []);
      const PE = (0, uE.useCallback)(((EE, mE, XE) => {
          qE((uE => {
            const OE = (null === uE || void 0 === uE ? void 0 : uE.userContext) === EE ? uE.bySection : {};
            return {
              userContext: EE,
              bySection: pE(OE, mE, XE)
            }
          }))
        }), []),
        oE = (0, uE.useCallback)(((mE, uE) => {
          var DE;
          const qE = ++LE.current;
          cE.current[mE] = qE, PE(EE, mE, uE);
          const CE = () => cE.current[mE] === qE;
          eE.current[mE] = (null !== (DE = eE.current[mE]) && void 0 !== DE ? DE : Promise.resolve()).then((() => XE(EE, mE, uE))).then((() => {
            var XE;
            const OE = (null === (XE = ME.current) || void 0 === XE ? void 0 : XE.userContext) === EE ? ME.current.bySection : {};
            ME.current = {
              userContext: EE,
              bySection: pE(OE, mE, uE)
            }, CE() && lE(mE)
          }), (XE => {
            if (console.error(UE, mE, XE), CE()) {
              if (AE.current) {
                PE(EE, mE, (() => {
                  var XE;
                  return (null === (XE = ME.current) || void 0 === XE ? void 0 : XE.userContext) === EE ? ME.current.bySection[mE] : void 0
                })());
                const uE = null === XE || void 0 === XE ? void 0 : XE.errorMessageForUser;
                OE.NotificationProvider.showAlertPopup({
                  title: null !== uE && void 0 !== uE ? uE : "general:error",
                  confirmText: "general:ok"
                })
              }
              lE(mE).then((XE => {
                XE && AE.current && CE() && PE(EE, mE, void 0)
              }))
            }
          }))
        }), [EE, XE, lE, UE, PE]);
      return {
        picks: (0, uE.useMemo)((() => {
          const mE = {},
            XE = (null === DE || void 0 === DE ? void 0 : DE.userContext) === EE ? DE.bySection : {};
          for (const EE of Object.keys(XE)) {
            const uE = XE[EE];
            void 0 !== uE && (mE[EE] = uE)
          }
          return mE
        }), [DE, EE]),
        setPick: oE
      }
    }
  },
  9916: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(2630),
      lE = XE(1394);

    function UE() {
      const EE = (0, OE.w)();
      (0, uE.useEffect)((() => {
        pE.gameBridge.send("leaveGame", {
          reloadPath: null
        }), lE.f.close({
          gameState: "landingPage"
        })
      }), [EE.key])
    }
  },
  38375: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      g: () => lE
    });
    var uE = XE(2630),
      OE = XE(2032);
    const pE = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(EE, mE) {
        EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
        for (const [uE, OE] of mE) this.pending.set(uE, OE);
        if (null !== this.timer) return;
        const XE = this.lastSentAt + 1100 - Date.now();
        XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(EE) {
        const mE = Array.from(this.pending, (EE => {
          let [mE, XE] = EE;
          return {
            Vm: mE,
            Ym: XE
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const XE = ++this.sends;
        for (const {
            Vm: OE
          }
          of mE) this.latestSend.set(OE, XE);
        const uE = EE => {
            for (const {
                Vm: uE
              }
              of mE) this.latestSend.get(uE) === XE && (EE ? this.unsaved.delete(uE) : this.unsaved.set(uE, XE))
          },
          pE = this.heldWaiters;
        this.heldWaiters = [];
        const lE = OE.b.updateCosmetics(EE, mE).then((() => (uE(!0), !0)), (EE => (console.error("Failed to update cosmetics", EE), uE(!1), !1))),
          UE = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UE, lE]).then((EE => {
          let [mE, XE] = EE;
          return this.sendsInFlight--, mE && XE
        })), this.inFlight.then((EE => {
          for (const mE of pE) mE(EE)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(EE) {
        return [...this.unsaved.values()].some((mE => mE > EE))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((EE => {
          this.heldWaiters.push(EE)
        }))
      }
    };

    function lE() {
      const EE = pE.sendCount;
      return {
        whenSaved: async () => {
          const mE = await pE.whenSaved();
          return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
        }
      }
    }

    function UE(EE, mE) {
      for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
      if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
      else
        for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
          Vm: XE,
          Ym: OE
        })
    }
  },
  38366: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => oE,
      c: () => qE,
      e: () => eE,
      h: () => ME
    });
    var uE = XE(739),
      OE = XE(1595),
      pE = XE(1547),
      lE = XE(1448),
      UE = XE(2387);
    const DE = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function qE(EE) {
      return DE[EE]
    }

    function CE(EE) {
      return (0, UE.b)(EE) ? "outdated" : EE instanceof uE.d ? 429 === EE.httpCode ? "busy" : "server" : "offline"
    }

    function IE(EE, mE, XE) {
      return (0, lE.postJsonWithMetricsCookiesAndJsonResponse)(`${pE.clientSideServerUrls.indexUrl}${mE}`, XE, {
        retries: 3
      }, EE.getMetricsCookies()).catch((EE => (console.error("Bad response from the server when trying to change name:", mE, EE), {
        outcome: "failed",
        failure: CE(EE)
      })))
    }

    function cE(EE) {
      return "outcome" in EE && "failed" === EE.outcome
    }

    function LE(EE) {
      return console.error("Error when trying to get with new name from DB", EE), {
        outcome: "refused",
        message: EE
      }
    }
    async function ME(EE) {
      const mE = await IE(EE, "/index/name/random", {});
      return cE(mE) ? mE : "err" in mE ? LE(mE.err) : (EE.setPlayerName(mE.name), {
        outcome: "changed",
        name: mE.name
      })
    }
    async function eE(EE, mE) {
      const XE = await IE(EE, "/index/name/update", {
        name: mE
      });
      return cE(XE) ? XE : "err" in XE ? LE(XE.err) : XE.nameExists ? {
        outcome: "taken"
      } : (EE.setPlayerName(mE), {
        outcome: "changed",
        name: mE
      })
    }

    function AE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const uE = 1 === mE ? 1 : 10 ** (mE - 1),
        pE = String(uE + Math.floor(XE() * (10 ** mE - uE)));
      return `${EE.slice(0,OE.j-mE)}${pE}`
    }
    const PE = [1, 2, 3, 4];
    async function oE(EE, mE) {
      const XE = await eE(EE, mE);
      if ("taken" !== XE.outcome) return XE;
      for (const uE of PE) {
        const XE = AE(mE, uE),
          OE = await eE(EE, XE);
        if ("taken" !== OE.outcome) return OE
      }
      return {
        outcome: "taken"
      }
    }
  },
  9999: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => OE,
      e: () => pE
    });
    const uE = 50,
      OE = ["gameAndTime", "gameOnly", "hidden"],
      pE = ["shown", "hidden"]
  },
  9902: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);