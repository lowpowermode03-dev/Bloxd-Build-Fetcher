export const id = 180;
export const ids = [180];
export const modules = {
  10047: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => yV
    });
    var kV = FV(5029),
      iV = FV(4052),
      lV = FV(5232),
      fV = FV(1444);

    function KV(VV) {
      let {
        item: GV
      } = VV;
      if ("giftVoucher" === GV.kind) {
        const VV = (0, kV.d)(GV.pack);
        return null === VV ? null : (0, fV.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: VV,
          alt: "",
          draggable: !1
        })
      }
      const FV = function(VV) {
        switch (VV.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: VV.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: VV.currency, amount: VV.amount
            };
          default:
            return null
        }
      }(GV);
      return null === FV ? null : (0, fV.jsx)(lV.e, {
        reward: FV
      })
    }

    function yV(VV, GV) {
      switch (VV.kind) {
        case "giftVoucher":
          return {
            title: (0, iV.d)(VV.pack), detail: GV("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: GV("metaInventory:xpBoostTitle", {
              multiplier: VV.multiplier
            }), detail: GV("metaInventory:xpBoostDetail", {
              minutes: VV.minutes
            })
          };
        case "gameGold":
          return {
            title: GV(`metaInventory:goldTitle_${VV.currency}`, {
              amount: VV.amount
            }), detail: GV(`metaInventory:goldArrives_${VV.currency}`)
          }
      }
    }
  },
  10054: (VV, GV, FV) => {
    function kV(VV) {
      switch (VV.kind) {
        case "giftVoucher":
          return `voucher:${VV.pack}`;
        case "xpBoost":
          return `boost:${VV.multiplier}:${VV.minutes}`;
        case "gameGold":
          return `gold:${VV.currency}:${VV.amount}`
      }
    }

    function iV(VV) {
      const GV = new Map;
      for (const iV of VV) {
        var FV;
        const VV = kV(iV);
        GV.set(VV, [...null !== (FV = GV.get(VV)) && void 0 !== FV ? FV : [], iV])
      }
      return [...GV.entries()].map((VV => {
        let [GV, FV] = VV;
        return {
          key: GV,
          items: [...FV].sort(((VV, GV) => {
            var FV, kV;
            return (null !== (FV = VV.expiresAt) && void 0 !== FV ? FV : 1 / 0) - (null !== (kV = GV.expiresAt) && void 0 !== kV ? kV : 1 / 0) || VV.createdAt - GV.createdAt
          }))
        }
      }))
    }
    FV.d(GV, {
      d: () => iV
    })
  },
  38935: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV
    });
    var kV = FV(76),
      iV = FV(1634),
      lV = FV(1565),
      fV = FV(116),
      KV = FV(38937),
      yV = FV(1472),
      IV = FV(1979),
      dV = FV(2351),
      XV = FV(1897),
      MV = FV(1444);

    function LV(VV) {
      var GV;
      let {
        onRenamed: FV,
        passEscape: LV = !1,
        autoFocus: jV = !1
      } = VV;
      const {
        t: RV
      } = (0, lV.D)(), {
        userContext: eV
      } = (0, yV.e)(), [gV, YV] = (0, kV.useState)(null !== (GV = eV.getPlayerName()) && void 0 !== GV ? GV : ""), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = (0, kV.useRef)(FV);
      AV.current = FV;
      const TV = (0, kV.useRef)(!0);

      function cV(VV) {
        VV !== gV && ((0, iV.s)(VV) ? (VV = (0, iV.u)(VV), oV(RV("homePage:nameCharacters"))) : oV(null), qV.current && (qV.current.value = VV), YV(VV))
      }
      return (0, kV.useEffect)((() => (TV.current = !0, () => {
        TV.current = !1
      })), []), (0, kV.useEffect)((() => {
        var VV;
        YV(null !== (VV = eV.getPlayerName()) && void 0 !== VV ? VV : "")
      }), [eV]), (0, kV.useEffect)((() => {
        const VV = qV.current;
        jV && VV && (VV.focus(), VV.setSelectionRange(VV.value.length, VV.value.length))
      }), []), (0, MV.jsxs)(MV.Fragment, {
        children: [(0, MV.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, MV.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [fV.featureFlags.canChangeName && (0, MV.jsx)(dV.c, {
              className: "EnterName",
              placeholderText: RV("homePage:enterName"),
              maxLength: iV.k,
              defaultValue: gV,
              onValueChange: VV => {
                cV(VV)
              },
              forcedText: OV || !fV.featureFlags.canChangeName ? gV : null,
              blurOnEnter: !0,
              passEscape: LV,
              domRef: qV
            }), (0, MV.jsx)(IV.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                cV((0, iV.g)())
              },
              children: (0, MV.jsx)(XV.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !fV.featureFlags.canChangeName && (0, MV.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, iV.d)(gV, !fV.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, MV.jsx)(IV.d, {
            className: "ChooseNameButton",
            disabled: OV || gV === eV.getPlayerName(),
            onClick: () => {
              gV.length < iV.o ? oV(RV("homePage:changeNameMinLengthError", {
                length: iV.o
              })) : gV.length > iV.k ? oV(RV("homePage:changeNameMaxLengthError", {
                length: iV.k
              })) : (tV(!0), oV(null), (0, KV.g)(eV, gV).then((VV => {
                var GV;
                "changed" === VV.outcome && (null === (GV = AV.current) || void 0 === GV || GV.call(AV, VV.name));
                TV.current && (tV(!1), "taken" === VV.outcome ? oV(RV("homePage:nameTaken")) : "refused" === VV.outcome ? oV(VV.message) : "failed" === VV.outcome && oV(RV((0, KV.e)(VV.failure))))
              })))
            },
            children: RV("general:choose")
          })]
        }), wV && (0, MV.jsx)("div", {
          className: "ChooseAccNameError",
          children: wV
        })]
      })
    }
  },
  38948: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      d: () => dV
    });
    var kV = FV(1565),
      iV = FV(116),
      lV = FV(7270),
      fV = FV(1472),
      KV = FV(1979),
      yV = FV(1897),
      IV = FV(1444);

    function dV(VV) {
      return iV.featureFlags.useLogin && (null !== VV.loggedInInfo || VV.isLoggedIn())
    }

    function XV(VV) {
      let {
        className: GV
      } = VV;
      const {
        t: FV
      } = (0, kV.D)(), {
        userContext: iV
      } = (0, fV.e)();
      return dV(iV) ? (0, IV.jsxs)(KV.N, {
        onClick: () => {
          (0, lV.i)(iV.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: iV.type
        },
        className: GV,
        children: [(0, IV.jsx)(yV.e, {
          name: "right-from-bracket"
        }), FV("auth:signOut")]
      }) : null
    }
  },
  38926: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => dF
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(797),
      fV = FV(2168),
      KV = FV(4603),
      yV = FV(4541),
      IV = FV(1463),
      dV = FV(2159),
      XV = FV(4618),
      MV = FV(10038),
      LV = FV(1472),
      jV = FV(2605),
      RV = FV(786),
      eV = FV(1988),
      gV = FV(4544),
      YV = FV(4987),
      wV = FV(7615),
      oV = FV(4056),
      OV = FV(1414),
      tV = FV.n(OV),
      qV = FV(1565),
      AV = FV(1897),
      TV = FV(1979),
      cV = FV(1444);

    function pV(VV) {
      let {
        status: GV,
        shownName: FV,
        onRetry: kV
      } = VV;
      const {
        t: iV
      } = (0, qV.D)();
      return (0, cV.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, cV.jsx)(AV.e, {
          name: "face-dizzy"
        }), (0, cV.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === GV ? iV("socialBar:playerNotFound", {
            playerName: FV
          }) : iV("playerProfile:loadFailed")
        }), "failed" === GV && (0, cV.jsx)(TV.d, {
          onClick: kV,
          children: iV("general:tryAgain")
        })]
      })
    }
    var aV = FV(10242),
      BV = FV(7036),
      mV = FV(2019),
      DV = FV(10158);

    function CV(VV, GV, FV) {
      return mV.e.setProfileVisibility(VV, GV, FV)
    }
    var UV = FV(10151),
      JV = FV(2694),
      EV = FV(6613),
      uV = FV(116),
      rV = FV(7053),
      ZV = FV(38935);

    function WV(VV) {
      let {
        player: GV,
        isEditing: FV,
        onEdit: kV,
        onClose: iV,
        onRenamed: lV
      } = VV;
      const {
        t: fV
      } = (0, qV.D)();
      if (FV) return (0, cV.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, cV.jsx)(ZV.d, {
          onRenamed: lV,
          passEscape: !0,
          autoFocus: !0
        }), (0, cV.jsx)(TV.W, {
          className: "PlayerProfileNameEditorCancel",
          onClick: iV,
          children: fV("general:cancel")
        })]
      });
      const KV = (0, cV.jsx)(jV.c, {
        text: (0, RV.r)(GV.ranks, GV.name, GV.nameColour)
      });
      return kV ? (0, cV.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: fV("playerProfile:changeName"),
        onClick: kV,
        children: [KV, (0, cV.jsx)(AV.e, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, cV.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: KV
      })
    }
    var vV = FV(1422),
      SV = FV(4170),
      PV = FV(38945),
      HV = FV(2235);

    function nV(VV) {
      let {
        previewRef: GV,
        onClosed: FV
      } = VV;
      const {
        t: iV
      } = (0, qV.D)(), {
        userContext: lV
      } = (0, LV.e)(), fV = (0, vV.h)(), KV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => {
        var VV;
        const kV = KV.current;
        !fV && kV && (KV.current = null, null !== (VV = GV.current) && void 0 !== VV && VV.isReady() && GV.current.setAllCosmetics(lV.getPlayerCosmetics()), kV.whenSaved().then((VV => {
          "saved" === VV ? FV() : "failed" === VV && HV.i.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [fV]), (0, cV.jsxs)(TV.d, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          KV.current = (0, PV.i)(), (0, SV.d)("profile")
        },
        children: [(0, cV.jsx)(AV.e, {
          name: "shirt"
        }), iV("general:customize")]
      })
    }
    var xV = FV(2866),
      sV = FV(2984),
      NV = FV(38948),
      zV = FV(1649);

    function bV(VV) {
      let {
        mode: GV
      } = VV;
      const {
        t: FV
      } = (0, qV.D)(), [iV, lV] = (0, kV.useState)(!1);
      return "prominent" === GV ? (0, cV.jsxs)(zV.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, cV.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, cV.jsx)(AV.e, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), FV("socialBar:logInToSaveProgress")]
        }), (0, cV.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: FV("savePrompt:popupBodyNoMinutes")
        }), (0, cV.jsx)(sV.e, {
          showProgressUpdateMessage: !0
        }), (0, cV.jsx)(NV.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, cV.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, cV.jsxs)(zV.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": iV,
          onClick: () => {
            lV(!iV)
          },
          children: [(0, cV.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, cV.jsx)(AV.e, {
              name: "user"
            })
          }), (0, cV.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, cV.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: FV("homePage:account")
            }), (0, cV.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: FV("quietSignOutOnly" === GV ? "auth:signOut" : uV.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, cV.jsx)(AV.e, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), iV && (0, cV.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== GV && (0, cV.jsx)(sV.e, {
            showProgressUpdateMessage: !0
          }), (0, cV.jsx)(NV.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var hV = FV(448),
      QV = FV(169);
    const VG = (0, FV(4503).d)() ? {
      Loader: (0, kV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(348), FV.e(209)]).then((() => FV(44485))))),
      prefetch: (VV, GV) => {
        FV.e(314).then((() => FV(41979))).then((FV => {
          FV.prefetchPlayerAchievements(VV, GV)
        })).catch((VV => {
          console.warn("Failed to prefetch a profile's achievements", VV)
        }))
      }
    } : null;
    var GG = FV(6950);
    FV(10029);
    var FG = FV(2043),
      kG = FV(6681),
      iG = FV(10047),
      lG = FV(10054),
      fG = FV(7628),
      KG = FV(5385);
    const yG = 6;

    function IG() {
      const {
        t: VV
      } = (0, qV.D)(), {
        userContext: GV
      } = (0, LV.e)(), FV = (0, KG.E)(GV);
      if (null === FV || 0 === FV.items.length) return null;
      const kV = (0, lG.d)(FV.items),
        iV = function(VV) {
          return VV.items.filter((VV => VV.isNew)).length
        }(FV) > 0;
      return (0, cV.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, cV.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, cV.jsx)(kG.c, {}), VV("metaInventory:title")]
        }), (0, cV.jsxs)(FG.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: fG.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, cV.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: kV.slice(0, yG).map((VV => (0, cV.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, cV.jsx)(iG.c, {
                item: VV.items[0]
              }), VV.items.length > 1 && (0, cV.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", VV.items.length]
              })]
            }, VV.key)))
          }), (0, cV.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [iV && (0, cV.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: VV("metaInventory:new")
            }), VV("metaInventory:seeAll"), (0, cV.jsx)(AV.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function dG(VV) {
      let {
        icon: GV,
        label: FV,
        value: kV,
        tone: iV
      } = VV;
      return (0, cV.jsxs)(zV.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${iV}`,
        children: [(0, cV.jsx)(AV.e, {
          name: GV,
          className: "PlayerProfileStatIcon"
        }), (0, cV.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, cV.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: FV
          }), (0, cV.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: kV
          })]
        })]
      })
    }
    var XG = FV(5171);

    function MG(VV) {
      var GV;
      let {
        profile: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, qV.D)();
      let lV = kV("homePage:profileUnknown");
      if (FV.lastOnline) {
        const VV = (0, qV.p)(iV.code, "homePage:profileTimeAgo");
        lV = kV("homePage:profileTimeAgo", {
          time: (0, QV.R)(VV, FV.lastOnline, Date.now())
        })
      }
      let fV = kV("homePage:profileUnknown");
      FV.accountCreatedAt && (fV = new Date(FV.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const KV = null !== (GV = FV.matchesPlayed) && void 0 !== GV ? GV : 0;
      return (0, cV.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== FV.timePlayedHidden && (0, cV.jsx)(dG, {
          tone: "indigo",
          icon: "hourglass",
          label: kV("homePage:profileTimePlayed"),
          value: (0, XG.c)(FV.totalPlayMinutes)
        }), (0, cV.jsx)(dG, {
          tone: "teal",
          icon: "wifi",
          label: kV("homePage:profileLastOnline"),
          value: lV
        }), (0, cV.jsx)(dG, {
          tone: "pink",
          icon: "calendar",
          label: kV("homePage:profileJoined"),
          value: fV
        }), KV > 0 && (0, cV.jsx)(dG, {
          tone: "orange",
          icon: "swords",
          label: kV("homePage:profileMatchesPlayed"),
          value: KV.toLocaleString()
        })]
      })
    }
    var LG = FV(6512);

    function jG(VV) {
      let {
        releasedGames: GV
      } = VV;
      const {
        t: FV
      } = (0, qV.D)();
      return (0, cV.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, cV.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: FV("homePage:profileReleasedGames")
        }), 0 === GV.length && (0, cV.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: FV("homePage:profileNoReleasedGames")
        }), GV.length > 0 && (0, cV.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: GV.map((VV => (0, cV.jsx)(LG.f, {
            source: {
              type: "preview",
              preview: VV
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, VV.schematicId)))
        })]
      })
    }
    var RG = FV(38950),
      eG = FV(6959);
    var gG = FV(5288),
      YG = FV(1878),
      wG = FV(7045),
      oG = FV(7047);

    function OG(VV, GV, FV) {
      const kV = [];
      for (let iV = FV - (0, eG.t)(FV); iV + eG.e > GV; iV -= eG.e) {
        const lV = [];
        for (let kV = iV; kV < iV + eG.e; kV++) lV.push(kV < GV || kV > FV ? null : {
          day: kV,
          played: VV.has(kV)
        });
        kV.push({
          start: iV,
          days: lV
        })
      }
      return kV
    }
    const tG = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function qG(VV) {
      return VV instanceof HTMLElement && void 0 !== VV.dataset.day ? {
        element: VV,
        day: Number(VV.dataset.day)
      } : null
    }
    const AG = (0, kV.memo)((function(VV) {
        var GV, FV, iV, lV;
        let {
          playDays: fV,
          hidden: KV,
          extraPlayedDay: yV,
          visibility: IV,
          onVisibilityChange: dV,
          userContext: XV,
          ownStreak: MV,
          streakSaveWaitMs: LV,
          lastInGameDays: jV,
          onStreakSaved: RV
        } = VV;
        const {
          t: eV,
          selectedLanguage: gV
        } = (0, qV.D)(), [YV, wV] = (0, kV.useState)("last12Months"), [oV, OV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(null), {
          played: pV,
          lastDay: aV
        } = (0, kV.useMemo)((() => {
          const VV = new Set((0, eG.s)(fV));
          return null !== yV && VV.add(yV), {
            played: VV,
            lastDay: Math.max((0, eG.o)(), ...VV)
          }
        }), [fV, yV]), mV = (0, kV.useMemo)((() => new Set(null === MV || void 0 === MV ? void 0 : MV.savedPlayDays)), [null === MV || void 0 === MV ? void 0 : MV.savedPlayDays]), DV = (0, kV.useMemo)((() => new Set(null === MV || void 0 === MV ? void 0 : MV.frozenPlayDays)), [null === MV || void 0 === MV ? void 0 : MV.frozenPlayDays]), CV = null !== (GV = null === MV || void 0 === MV ? void 0 : MV.streakSavePrice) && void 0 !== GV ? GV : null, UV = null !== (FV = null === MV || void 0 === MV ? void 0 : MV.streakFreezePrice) && void 0 !== FV ? FV : null, JV = null !== CV, EV = (0, kV.useMemo)((() => {
          if (!JV) return null;
          const VV = function(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let kV = GV - 1; kV >= GV - FV; kV--)
              if (!VV.has(kV)) return VV.has(kV - 1) ? kV : null;
            return null
          }(new Set((0, eG.s)(fV)), aV);
          return null !== VV && null !== jV && VV >= jV.first && VV <= jV.last ? null : VV
        }), [JV, fV, aV, jV]), uV = null !== EV || null !== UV, [rV, ZV] = (0, kV.useState)(0), WV = (0, kV.useMemo)((() => {
          var VV;
          const GV = null === jV ? null : null !== (VV = jV.endedAt) && void 0 !== VV ? VV : Date.now(),
            FV = Math.max(Date.now() + LV, null === GV ? 0 : GV + 3e5);
          return FV > Date.now() ? FV : null
        }), [LV, jV, fV, rV]);
        (0, kV.useEffect)((() => {
          if (null === WV || !uV) return;
          const VV = setTimeout((() => {
            RV().finally((() => {
              ZV((VV => VV + 1))
            }))
          }), WV - Date.now());
          return () => {
            clearTimeout(VV)
          }
        }), [WV, uV, RV]);
        const vV = (0, kV.useCallback)(((VV, GV) => {
            TV(null === VV ? null : {
              refusal: VV,
              day: GV
            })
          }), []),
          [SV, PV] = (0, kV.useState)(null),
          HV = null === AV || null === EV || AV.day !== EV && "dayChanged" !== AV.refusal || "inGame" === AV.refusal && null === WV ? null : AV.refusal,
          nV = (0, eG.u)(aV),
          {
            weeks: xV,
            daysPlayed: sV,
            streak: NV
          } = (0, kV.useMemo)((() => {
            const {
              first: VV,
              last: GV
            } = (0, eG.k)(YV, aV);
            let FV = 0;
            for (const kV of pV) kV >= VV && kV <= GV && !DV.has(kV) && FV++;
            return {
              weeks: OG(pV, VV, GV),
              daysPlayed: FV,
              streak: (0, eG.j)(pV, aV)
            }
          }), [pV, aV, YV, DV]),
          bV = (0, kV.useMemo)((() => {
            const VV = [{
              value: "last12Months",
              label: eV("homePage:profileDaysPlayedLast12Months")
            }];
            for (let GV = nV; GV >= eG.g; GV--) VV.push({
              value: String(GV),
              label: String(GV)
            });
            return VV
          }), [nV, eV]),
          hV = (0, kV.useMemo)((() => new Intl.DateTimeFormat(gV.code, {
            month: "short",
            timeZone: "UTC"
          })), [gV.code]),
          VG = (0, kV.useMemo)((() => eG.y.map((VV => ({
            value: VV,
            label: eV(tG[VV])
          })))), [eV]),
          GG = (0, kV.useCallback)((VV => {
            if ("mouse" !== VV.pointerType) return;
            const GV = qG(VV.target),
              FV = VV.target === VV.currentTarget || VV.target instanceof HTMLElement && VV.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === GV && FV || OV(GV)
          }), []),
          FG = (0, kV.useCallback)((VV => {
            "mouse" === VV.pointerType && OV(null)
          }), []),
          kG = (0, kV.useCallback)((VV => {
            OV(qG(VV.target))
          }), []),
          iG = (0, kV.useCallback)((() => {
            OV(null)
          }), []);
        return (0, cV.jsxs)(zV.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [KV && (0, cV.jsxs)(cV.Fragment, {
            children: [(0, cV.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: eV("homePage:profileDaysPlayed")
            }), (0, cV.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: eV("homePage:profileDaysPlayedHidden")
            })]
          }), !KV && (0, cV.jsxs)(cV.Fragment, {
            children: [(0, cV.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, cV.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === sV ? eV("homePage:profileDaysPlayedCountOne") : eV("homePage:profileDaysPlayedCount", {
                  count: sV.toLocaleString(gV.code)
                })
              }), NV > 0 && (0, cV.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: eV("homePage:profileDaysPlayedStreak", {
                  count: NV.toLocaleString(gV.code)
                })
              }), (null !== CV || null !== UV) && (0, cV.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== EV && null !== CV && (0, cV.jsx)(oG.d, {
                  day: EV,
                  today: aV,
                  played: pV,
                  price: CV,
                  disabled: null !== WV,
                  userContext: XV,
                  onSaved: RV,
                  onError: vV
                }), null !== UV && (0, cV.jsx)(BV.b, {
                  held: null !== (iV = null === MV || void 0 === MV ? void 0 : MV.streakFreezes) && void 0 !== iV ? iV : 0,
                  price: UV,
                  disabled: null !== WV,
                  userContext: XV,
                  onBought: RV,
                  onError: PV
                })]
              }), (0, cV.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, cV.jsx)(gG.b, {
                  options: bV,
                  value: null !== (lV = bV.find((VV => VV.value === String(YV)))) && void 0 !== lV ? lV : bV[0],
                  onChange: VV => {
                    OV(null), wV("last12Months" === VV.value ? "last12Months" : Number(VV.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== IV && (0, cV.jsx)(gG.b, {
                  options: VG,
                  value: IV,
                  label: eV("homePage:profileVisibility"),
                  onChange: VV => {
                    VV.value !== IV && dV(VV.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, cV.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: GG,
              onPointerLeave: FG,
              onClick: kG,
              children: xV.map((VV => {
                let {
                  start: GV,
                  days: FV
                } = VV;
                const kV = function(VV) {
                  for (const GV of VV)
                    if (null !== GV && 1 === new Date(GV.day * QV.f).getUTCDate()) return GV.day;
                  return null
                }(FV);
                return (0, cV.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, cV.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === kV ? null : hV.format(kV * QV.f)
                  }), FV.map(((VV, GV) => (0, cV.jsx)("div", {
                    className: tV()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === VV || void 0 === VV ? void 0 : VV.played,
                      PlayerProfilePlayGraphSaved: null !== VV && mV.has(VV.day),
                      PlayerProfilePlayGraphFrozen: null !== VV && DV.has(VV.day),
                      PlayerProfilePlayGraphOutside: null === VV,
                      PlayerProfilePlayGraphShown: null !== VV && VV.day === (null === oV || void 0 === oV ? void 0 : oV.day)
                    }),
                    "data-day": null === VV ? void 0 : VV.day
                  }, GV)))]
                }, GV)
              }))
            }), null !== oV && (0, cV.jsx)(YG.j, {
              reference: oV.element,
              placement: "top",
              className: "",
              onPressOutside: iG,
              children: DV.has(oV.day) ? eV("streakSave:frozenDay", {
                day: (0, wG.b)(gV.code, oV.day)
              }) : mV.has(oV.day) ? eV("streakSave:savedDay", {
                day: (0, wG.b)(gV.code, oV.day)
              }) : (0, wG.b)(gV.code, oV.day)
            }), null !== HV && (0, cV.jsx)(oG.f, {
              refusal: HV
            }), null === HV && null !== SV && (0, cV.jsx)(oG.f, {
              refusal: SV
            }), null === HV && null === SV && uV && null !== WV && (0, cV.jsx)(oG.h, {})]
          })]
        })
      })),
      TG = {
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
      cG = (Object.keys(TG), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function pG(VV) {
      if ("string" !== typeof VV) return null;
      const GV = VV.indexOf(":"),
        FV = VV.slice(0, GV),
        kV = VV.slice(GV + 1);
      return GV <= 0 || ! function(VV) {
        return "string" === typeof VV && Object.prototype.hasOwnProperty.call(TG, VV)
      }(FV) || ! function(VV) {
        return "string" === typeof VV && cG.test(VV)
      }(kV) ? null : {
        family: FV,
        month: kV
      }
    }

    function aG(VV) {
      return null !== pG(VV)
    }

    function BG(VV) {
      return TG[pG(VV).family]
    }

    function mG(VV) {
      const [GV, FV] = VV.split("-").map(Number);
      return Date.UTC(GV, FV - 1, 1)
    }
    var DG = FV(1863),
      CG = FV(5020);
    const UG = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function JG() {
      const {
        t: VV,
        selectedLanguage: GV
      } = (0, qV.D)(), FV = (0, kV.useMemo)((() => new Intl.DateTimeFormat(GV.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [GV.code]);
      return GV => {
        const {
          month: kV
        } = pG(GV);
        return VV(BG(GV).nameKey, {
          month: FV.format(mG(kV))
        })
      }
    }

    function EG(VV) {
      var GV;
      let {
        profileTags: FV
      } = VV;
      const {
        t: kV
      } = (0, qV.D)(), iV = JG(), lV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.tags.filter(aG)) && void 0 !== GV ? GV : [];
      return FV && 0 !== lV.length ? (0, cV.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, cV.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: kV("homePage:profileTagsTitle")
        }), (0, cV.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: lV.map((VV => {
            const GV = iV(VV);
            return (0, cV.jsx)("button", {
              type: "button",
              className: tV()("PlayerProfileTag", UG[BG(VV).rarity]),
              onClick: () => {
                var GV;
                DG.NotificationProvider.showCustomPopup({
                  body: (0, cV.jsx)(rG, {
                    tag: VV,
                    holders: FV.holders[VV],
                    detail: null === (GV = FV.details) || void 0 === GV ? void 0 : GV[VV]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: GV
            }, VV)
          }))
        })]
      }) : null
    }
    const uG = {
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

    function rG(VV) {
      let {
        tag: GV,
        holders: FV,
        detail: kV
      } = VV;
      const {
        t: iV
      } = (0, qV.D)(), lV = JG(), {
        rarity: fV,
        descriptionKey: KV
      } = BG(GV), yV = function(VV) {
        const {
          t: GV
        } = (0, qV.D)();
        if (!VV) return null;
        const FV = [];
        void 0 !== VV.place && FV.push(GV("homePage:profileTagDetailPlace", {
          place: VV.place
        }));
        const kV = void 0 !== VV.team ? uG[VV.team] : void 0;
        return kV && (FV.push(GV(kV.team)), void 0 !== VV.teamWon && FV.push(GV(VV.teamWon ? kV.won : kV.lost))), FV.length > 0 ? FV.join(" \xb7 ") : null
      }(kV);
      let IV = null;
      return 1 === FV ? IV = iV("homePage:profileTagOnlyHolder") : void 0 !== FV && (IV = iV("homePage:profileTagHolders", {
        count: FV
      })), (0, cV.jsxs)("div", {
        className: tV()("PlayerProfileTagDetail", UG[fV]),
        children: [(0, cV.jsx)(CG.c, {
          tier: fV,
          className: "PlayerProfileTagDetailRarity"
        }), (0, cV.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: lV(GV)
        }), (0, cV.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: iV(KV)
        }), null !== yV && (0, cV.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: yV
        }), null !== IV && (0, cV.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: IV
        })]
      })
    }
    var ZG = FV(10169),
      WG = FV(10254);

    function vG(VV) {
      let {
        name: GV,
        isOwnProfile: FV,
        source: kV,
        goTo: iV,
        openFullList: lV,
        openOverlay: fV = ZG.h
      } = VV;
      const {
        t: KV
      } = (0, qV.D)();
      return (0, cV.jsx)(WG.d, {
        className: "PlayerProfileMatchHistory",
        title: KV("matchHistory:title"),
        texts: (0, ZG.d)(KV, GV, FV),
        source: kV,
        onOpen: VV => {
          fV({
            name: GV,
            isOwnProfile: FV,
            source: kV,
            start: {
              kind: "match",
              entry: VV
            },
            goTo: iV
          })
        },
        onSeeMore: lV,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var SG = FV(7641),
      PG = FV(10278),
      HG = FV(10290),
      nG = FV(10237),
      xG = FV(10145);
    const sG = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      NG = eG.y;
    var zG = FV(6679),
      bG = FV(5086),
      hG = FV(1683);
    const QG = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      VF = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      GF = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      FF = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function kF(VV) {
      let {
        labelKey: GV,
        noteKey: FV,
        values: kV,
        valueLabelKeys: iV,
        value: lV,
        onChange: fV,
        className: KV
      } = VV;
      const {
        t: yV
      } = (0, qV.D)();
      return (0, cV.jsxs)("div", {
        className: void 0 === KV ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${KV}`,
        children: [(0, cV.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: yV(GV)
        }), void 0 !== FV && (0, cV.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: yV(FV)
        }), (0, cV.jsx)(bG.c, {
          options: kV.map((VV => ({
            value: VV,
            label: yV(iV[VV])
          }))),
          value: lV,
          onChange: fV,
          ariaLabel: yV(GV)
        })]
      })
    }

    function iF(VV) {
      let {
        privacy: GV,
        setPrivacy: FV
      } = VV;
      const {
        t: kV
      } = (0, qV.D)();
      return (0, cV.jsxs)(cV.Fragment, {
        children: [(0, cV.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, cV.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: kV("friendsFeed:privacyTitle")
          }), (0, cV.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: kV("friendsFeed:privacySubtitle")
          })]
        }), (0, cV.jsx)(kF, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: xG.i,
          valueLabelKeys: GF,
          value: GV.ffPlays,
          onChange: VV => {
            FV("ffPlays", VV)
          }
        }), (0, cV.jsx)(kF, {
          labelKey: "friendsFeed:privacyStreaks",
          values: xG.m,
          valueLabelKeys: FF,
          value: GV.ffStreaks,
          onChange: VV => {
            FV("ffStreaks", VV)
          }
        })]
      })
    }

    function lF(VV) {
      var GV;
      let {
        privacy: FV,
        setVisibility: kV,
        setFeedPrivacy: iV
      } = VV;
      const {
        t: lV
      } = (0, qV.D)(), fV = (0, zG.f)(FV), KV = null === fV || void 0 === fV ? void 0 : fV.profile, yV = null !== (GV = null === fV || void 0 === fV ? void 0 : fV.feed) && void 0 !== GV ? GV : null;
      return (0, cV.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, cV.jsx)(hG.d, {
          children: lV("homePage:profilePrivacy")
        }), (0, cV.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [sG.map((VV => {
            var GV;
            return (0, cV.jsx)(kF, {
              labelKey: QG[VV],
              noteKey: VF[VV],
              values: NG,
              valueLabelKeys: tG,
              value: null !== (GV = null === KV || void 0 === KV ? void 0 : KV[VV]) && void 0 !== GV ? GV : null,
              onChange: GV => {
                kV(VV, GV)
              }
            }, VV)
          })), yV && (0, cV.jsx)(iF, {
            privacy: yV,
            setPrivacy: iV
          })]
        })]
      })
    }

    function fF(VV) {
      let {
        privacy: GV,
        setVisibility: FV,
        feedPrivacy: iV,
        setFeedPrivacy: lV
      } = VV;
      const {
        t: fV
      } = (0, qV.D)(), KV = (0, kV.useMemo)((() => new zG.b), []);
      (0, kV.useEffect)((() => {
        KV.set({
          profile: GV,
          feed: iV
        })
      }), [KV, GV, iV]);
      const yV = (0, kV.useRef)(FV);
      yV.current = FV;
      const IV = (0, kV.useRef)(lV);
      IV.current = lV;
      const dV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => () => {
        var VV;
        null === (VV = dV.current) || void 0 === VV || VV.tearDownNotification()
      }), []), (0, cV.jsxs)(zV.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var VV;
          null === (VV = dV.current) || void 0 === VV || VV.tearDownNotification(), dV.current = DG.NotificationProvider.showCustomPopup({
            body: (0, cV.jsx)(lF, {
              privacy: KV,
              setVisibility: (VV, GV) => {
                yV.current(VV, GV)
              },
              setFeedPrivacy: (VV, GV) => {
                IV.current(VV, GV)
              }
            })
          })
        },
        children: [(0, cV.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, cV.jsx)(AV.e, {
            name: "lock"
          })
        }), (0, cV.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, cV.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: fV("homePage:profilePrivacy")
          }), (0, cV.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: fV("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, cV.jsx)(AV.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const KF = (0, kV.lazy)(UV.c);

    function yF(VV) {
      var GV, FV;
      let {
        profile: iV,
        isOwnProfile: lV,
        userContext: fV,
        loginMode: KV,
        ownPrivacy: {
          privacy: yV,
          setVisibility: IV
        },
        friendsFeed: dV,
        ownAchievementsPlayer: XV,
        refetchProfile: MV,
        matchHistorySource: LV
      } = VV;
      const jV = (0, FG.useNavigatePreserveSearch)(),
        RV = (0, kV.useCallback)((VV => {
          IV("playDays", VV)
        }), [IV]);
      if (!iV) return (0, cV.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, cV.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, cV.jsx)(eV.c, {})
        })
      });
      const gV = lV && fV.playerHasRank("youtuber"),
        YV = null === VG || void 0 === VG ? void 0 : VG.Loader,
        wV = (0, nG.Q)(iV),
        oV = (0, SG.m)({
          urlId: iV.urlId,
          name: iV.player.name
        });
      return (0, cV.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === KV && (0, cV.jsx)(bV, {
          mode: "prominent"
        }), (0, cV.jsx)(MG, {
          profile: iV
        }), (0, cV.jsx)(EG, {
          profileTags: iV.profileTags
        }), lV && (0, cV.jsx)(IG, {}), void 0 !== iV.playDays && (0, cV.jsx)(AG, {
          playDays: iV.playDays,
          hidden: !0 === iV.playDaysHidden,
          extraPlayedDay: lV && void 0 !== iV.playDaysVisibility ? (0, GG.i)(iV.player.name) : null,
          visibility: null !== (GV = null === yV || void 0 === yV ? void 0 : yV.playDays) && void 0 !== GV ? GV : null,
          onVisibilityChange: RV,
          userContext: fV,
          ownStreak: lV ? iV : null,
          streakSaveWaitMs: lV && null !== (FV = iV.streakSaveWaitMs) && void 0 !== FV ? FV : 0,
          lastInGameDays: lV ? (0, GG.e)(iV.player.name) : null,
          onStreakSaved: MV
        }, iV.player.name), null !== LV && (0, cV.jsx)(vG, {
          name: iV.player.name,
          isOwnProfile: lV,
          source: LV,
          goTo: jV,
          openFullList: () => {
            const VV = (0, SG.d)({
              urlId: iV.urlId,
              name: iV.player.name
            });
            null === VV ? (0, ZG.h)({
              name: iV.player.name,
              isOwnProfile: lV,
              source: LV,
              start: {
                kind: "list"
              },
              goTo: jV
            }) : jV(VV)
          }
        }, `matchHistory:${iV.player.name}`), null !== wV && (0, cV.jsx)(HG.d, {
          clips: wV,
          saver: lV ? PG.d : null,
          goTo: jV,
          openFullList: null === oV ? null : () => {
            jV(oV)
          }
        }, `savedMatches:${iV.player.name}`), YV && (0, cV.jsx)(kV.Suspense, {
          fallback: null,
          children: (0, cV.jsx)(YV, {
            player: lV ? XV : iV.player,
            isOwnProfile: lV
          })
        }), (iV.socialLinks.length > 0 || gV) && (0, cV.jsx)(RG.d, {
          socialLinks: iV.socialLinks,
          editable: gV,
          userContext: fV,
          onLinksUpdated: MV
        }), (0, cV.jsx)(jG, {
          releasedGames: iV.releasedGames
        }), dV.feed && (0, cV.jsx)(kV.Suspense, {
          fallback: null,
          children: (0, cV.jsx)(KF, {
            feed: dV.feed
          })
        }), ("quiet" === KV || "quietSignOutOnly" === KV) && (0, cV.jsx)(bV, {
          mode: KV
        }), lV && void 0 !== iV.privacy && null !== yV && (0, cV.jsx)(fF, {
          privacy: yV,
          setVisibility: IV,
          feedPrivacy: dV.privacy,
          setFeedPrivacy: dV.setPrivacy
        })]
      })
    }
    var IF = FV(89);

    function dF() {
      var VV, GV, FV, OV;
      const qV = (0, IV.y)(),
        {
          playerName: AV,
          playerUrlName: TV
        } = (0, iV.r)(),
        mV = (0, iV.o)(),
        ZV = (0, lV.f)(mV.pathname),
        vV = ZV && ("urlId" in ZV ? `urlId:${ZV.urlId}` : `name:${ZV.lowerCaseName}`),
        SV = (0, kV.useRef)(vV);
      SV.current = vV;
      const {
        userContext: PV,
        isUserContextUpdating: HV
      } = (0, LV.e)(), sV = (0, kV.useRef)(null), NV = (0, kV.useRef)(null), zV = (0, kV.useRef)(null), bV = (0, kV.useRef)(!1), GG = (0, kV.useRef)(null), [kG, iG] = (0, kV.useState)((() => {
        const VV = ZV && YV.e.peek(PV, ZV);
        return VV ? {
          status: "loaded",
          profile: VV,
          playerKey: vV
        } : {
          status: "loading"
        }
      })), [lG, fG] = (0, kV.useState)(0);
      (0, kV.useEffect)(gV.e, []), (0, MV.d)();
      const [KG] = (0, kV.useState)(wV.m), {
        isOwnPath: yG,
        ownNamePlayer: IG,
        ownAchievementsPlayer: dG
      } = function(VV, GV, FV) {
        var iV;
        const lV = GV.getPlayerName(),
          fV = !FV && null !== VV && "lowerCaseName" in VV && "" !== lV && VV.lowerCaseName === lV.toLowerCase(),
          KV = (0, kV.useMemo)((() => ({
            name: lV
          })), [lV]);
        (0, kV.useEffect)((() => {
          fV && (null === VG || void 0 === VG || VG.prefetch(GV, KV))
        }), [fV, GV]);
        const yV = null !== (iV = GV.getPlayerCosmetics().nameColour) && void 0 !== iV ? iV : hV.e,
          IV = (0, kV.useMemo)((() => {
            const VV = GV.getPlayerRanks();
            return {
              name: lV,
              ranks: VV,
              nameColour: (0, QV.Xb)(VV, yV)
            }
          }), [GV, lV, yV]);
        return {
          isOwnPath: fV,
          ownNamePlayer: IV,
          ownAchievementsPlayer: KV
        }
      }(ZV, PV, HV);
      (0, kV.useEffect)((() => {
        var VV, GV;
        if (HV) return;
        if (!ZV) return void iG({
          status: "notFound",
          playerKey: vV
        });
        const FV = "urlId" in ZV && (null === (VV = NV.current) || void 0 === VV ? void 0 : VV.urlId) === ZV.urlId && zV.current === PV;
        if (FV && bV.current) return;
        const kV = FV ? null : YV.e.peek(PV, ZV);
        let iV = !1;
        const lV = VV => "loaded" === VV.status && (VV.playerKey === vV || "urlId" in ZV && VV.profile.urlId === ZV.urlId);
        kV ? (zV.current = PV, bV.current = !1, iG({
          status: "loaded",
          profile: kV,
          playerKey: vV
        }), YV.e.invalidate(ZV)) : iG((VV => lV(VV) ? VV : {
          status: "loading"
        }));
        return (null !== (GV = (0, yV.k)(PV, ZV)) && void 0 !== GV ? GV : (0, KV.d)(PV, ZV)).then((VV => {
          iV || ("loaded" === VV.status && (zV.current = PV, bV.current = !0), iG((GV => "failed" === VV.status && lV(GV) ? GV : {
            ...VV,
            playerKey: vV
          })))
        })), () => {
          iV = !0
        }
      }), [HV, vV, PV, lG]);
      const XG = "loading" === kG.status || kG.playerKey === vV || "loaded" === kG.status && !!ZV && "urlId" in ZV && kG.profile.urlId === ZV.urlId ? kG : {
          status: "loading"
        },
        MG = "loaded" === XG.status ? XG.profile : null,
        LG = "loading" === XG.status ? null : (0, KV.c)(XG),
        jG = null !== MG && void 0 !== MG && MG.urlId ? (0, lV.h)({
          urlId: MG.urlId,
          name: MG.player.name
        }) : null;
      (0, dV.h)(jG);
      const RG = null !== MG && void 0 !== MG && MG.player.cosmetics.profileEffect ? oV.g[MG.player.cosmetics.profileEffect] : void 0,
        eG = null !== MG && !HV && PV.getPlayerName().toLowerCase() === MG.player.name.toLowerCase(),
        gG = (0, JV.e)(null === MG || void 0 === MG ? void 0 : MG.player.name),
        YG = eG || yG;
      NV.current = MG;
      const wG = (0, kV.useCallback)((() => {
          if (!ZV) return Promise.resolve(!1);
          YV.e.invalidate(ZV);
          const VV = YV.e.get(PV, ZV).then((GV => {
            const FV = GG.current;
            return FV && FV !== VV ? FV : SV.current === vV && (bV.current = !0, iG({
              status: "loaded",
              profile: GV,
              playerKey: vV
            }), !0)
          })).catch((GV => {
            console.error("Failed to refresh user profile", GV);
            const FV = GG.current;
            return !(!FV || FV === VV) && FV
          }));
          return GG.current = VV, VV
        }), [vV, PV]),
        oG = (0, kV.useMemo)((() => function(VV) {
          return null !== VV && void 0 !== VV && VV.privacy ? VV.privacy : void 0 === (null === VV || void 0 === VV ? void 0 : VV.playDaysVisibility) ? null : {
            playDays: VV.playDaysVisibility
          }
        }(MG)), [MG]),
        OG = (0, UV.e)(PV, YG ? UV.d : gG && null !== (VV = null === MG || void 0 === MG ? void 0 : MG.urlId) && void 0 !== VV ? VV : null),
        tG = OG.refetch,
        qG = (0, kV.useCallback)((VV => ("playDays" !== VV && "timePlayed" !== VV || tG(), wG())), [wG, tG]),
        AG = function(VV, GV, FV, iV) {
          const {
            picks: lV,
            setPick: fV
          } = (0, DV.c)(VV, GV, CV, iV, "Failed to set profile visibility");
          return {
            privacy: (0, kV.useMemo)((() => null === FV ? null : {
              ...FV,
              ...lV
            }), [FV, lV]),
            setVisibility: fV
          }
        }(PV, null !== (GV = null === MG || void 0 === MG ? void 0 : MG.player.name) && void 0 !== GV ? GV : null, oG, qG),
        TG = function(VV) {
          const {
            userContext: GV,
            isUserContextUpdating: FV
          } = (0, LV.e)(), kV = (0, xV.i)({
            enabled: VV && !FV
          });
          return VV && null !== kV ? GV.isLoggedIn() ? kV.length > 0 ? "quiet" : uV.featureFlags.useLogin ? "quietSignOutOnly" : null : kV.length > 0 ? "prominent" : null : null
        }(YG),
        {
          isEditingName: cG,
          startEditingName: pG,
          stopEditingName: aG,
          onOwnNameChanged: BG
        } = function(VV, GV, FV, iV) {
          const fV = (0, FG.useNavigatePreserveSearch)(),
            [KV, yV] = (0, kV.useState)(!1),
            IV = (0, kV.useRef)(null);
          return (0, kV.useEffect)((() => {
            yV(!1)
          }), [VV]), {
            isEditingName: KV,
            startEditingName: (0, kV.useCallback)((VV => {
              IV.current = VV, yV(!0)
            }), []),
            stopEditingName: (0, kV.useCallback)((() => {
              yV(!1)
            }), []),
            onOwnNameChanged: (0, kV.useCallback)((VV => {
              var kV;
              const KV = IV.current;
              IV.current = null;
              const dV = null !== KV && (null === (kV = GV.current) || void 0 === kV ? void 0 : kV.player.name) === KV.player.name && GV.current.urlId === KV.urlId;
              (0, IF.unstable_batchedUpdates)((() => {
                yV(!1), dV && KV.urlId && FV((GV => "loaded" !== GV.status || GV.profile.urlId !== KV.urlId ? GV : {
                  ...GV,
                  profile: {
                    ...GV.profile,
                    player: {
                      ...GV.profile.player,
                      name: VV
                    }
                  }
                }))
              })), dV && (KV.urlId ? iV() : fV((0, lV.h)({
                name: VV
              }), {
                replace: !0
              }))
            }), [iV, GV, FV])
          }
        }(vV, NV, iG, wG);
      ! function(VV, GV, FV, iV, fV) {
        const KV = (0, FG.useNavigatePreserveSearch)(),
          yV = (0, kV.useRef)(null);
        (0, kV.useEffect)((() => {
          if (fV || !VV) return;
          if (GV) return void(yV.current = {
            playerKey: FV,
            userContext: iV
          });
          const kV = yV.current;
          if (yV.current = null, (null === kV || void 0 === kV ? void 0 : kV.playerKey) !== FV || kV.userContext === iV) return;
          const IV = iV.getPlayerName();
          IV ? KV((0, lV.h)({
            name: IV
          }), {
            replace: !0
          }) : (0, FG.navigateToHomePage)()
        }), [fV, VV, GV, FV, iV])
      }(MG, eG, vV, PV, HV), (0, rV.e)((() => {
        cG ? aG() : (0, wV.k)()
      }));
      const mG = (0, kV.useRef)(!1);
      (0, kV.useEffect)((() => {
        mG.current = (0, XV.i)(mV.state) || mG.current && (0, dV.e)(mV.state)
      }), [mV.key]);
      const DG = !(0, dV.b)(jG, mV.pathname);
      (0, kV.useEffect)((() => {
        mG.current && MG && eG && DG && (mG.current = !1, pG(MG))
      }), [MG, eG, DG, vV, pG]), (0, BV.f)(eG ? MG : null, PV, wG);
      const CG = (0, aV.n)().version;
      (0, kV.useEffect)((() => {
        CG > 0 && eG && wG()
      }), [CG]);
      const UG = "loading" === XG.status && yG,
        JG = PV.getPlayerCosmetics(),
        EG = (0, kV.useRef)(null);
      EG.current = UG ? JG : null;
      const uG = MG ? MG.player.cosmetics : JG,
        rG = function(VV, GV, FV, iV) {
          const lV = (0, kV.useCallback)((() => {
            var VV, kV, lV;
            const fV = null !== (VV = null === (kV = GV.current) || void 0 === kV ? void 0 : kV.player.cosmetics) && void 0 !== VV ? VV : null === iV || void 0 === iV ? void 0 : iV.current;
            return !(!fV || null === (lV = FV.current) || void 0 === lV || !lV.isReady()) && (FV.current.setAllCosmetics(fV), !0)
          }), [GV, FV, iV]);
          return (0, kV.useEffect)((() => {
            if (!VV) return;
            let GV, FV = !1;
            const kV = () => {
              FV || lV() || (GV = setTimeout(kV, 100))
            };
            return kV(), () => {
              FV = !0, clearTimeout(GV)
            }
          }), [VV, lV]), lV
        }(MG, NV, sV, EG),
        ZG = (0, kV.useMemo)((() => ZV && !HV ? (0, PG.b)(PV, ZV, eG) : null), [vV, PV, HV, eG]);
      return (0, cV.jsxs)("div", {
        className: tV()("PlayerProfile", {
          PlayerProfilePortrait: qV,
          PlayerProfileContinued: KG
        }),
        children: [LG && (0, cV.jsx)(fV.e, {
          meta: LG
        }), (0, cV.jsx)(wV.e, {
          effect: RG && (0, cV.jsx)(RG, {}),
          children: MG && !HV && !eG && uV.featureFlags.useSocialFeatures && (0, cV.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, cV.jsx)(EV.b, {
              playerName: MG.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === XG.status && !UG && (0, cV.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, cV.jsx)(eV.c, {})
        }), ("notFound" === XG.status || "failed" === XG.status) && (0, cV.jsx)(pV, {
          status: XG.status,
          shownName: null !== TV && void 0 !== TV ? TV : AV,
          onRetry: () => {
            fG((VV => VV + 1))
          }
        }), (MG || UG) && (0, cV.jsxs)("div", {
          className: tV()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== VG
          }),
          children: [(0, cV.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(eG || !MG) && (0, cV.jsx)(WV, {
              player: null !== (FV = null === MG || void 0 === MG ? void 0 : MG.player) && void 0 !== FV ? FV : IG,
              isEditing: null !== MG && cG,
              onEdit: MG ? () => {
                pG(MG)
              } : void 0,
              onClose: aG,
              onRenamed: BG
            }), MG && !eG && (0, cV.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, cV.jsx)(jV.c, {
                text: (0, RV.r)(MG.player.ranks, MG.player.name, MG.player.nameColour),
                friendBadgeFor: gG ? MG.player.name : void 0
              })
            }), (0, cV.jsx)("div", {
              className: tV()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (OV = uG.back) && void 0 !== OV ? OV : "back_none")
              }),
              children: (0, cV.jsx)(gV.b, {
                ref: sV,
                loadingOutfit: uG,
                onReady: () => {
                  rG()
                }
              })
            }), eG && (0, cV.jsx)(nV, {
              previewRef: sV,
              onClosed: () => {
                wG()
              }
            })]
          }), (0, cV.jsx)(yF, {
            profile: MG,
            isOwnProfile: eG,
            userContext: PV,
            loginMode: TG,
            ownPrivacy: AG,
            friendsFeed: OG,
            ownAchievementsPlayer: dG,
            refetchProfile: wG,
            matchHistorySource: ZG
          })]
        })]
      })
    }
  },
  10290: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV,
      g: () => RV,
      h: () => jV
    });
    FV(10176);
    var kV = FV(76),
      iV = FV(10263),
      lV = FV(1565),
      fV = FV(1863),
      KV = FV(1996),
      yV = FV(1979),
      IV = FV(1897),
      dV = FV(10242),
      XV = FV(10237),
      MV = FV(1444);

    function LV(VV) {
      let {
        clips: GV,
        saver: FV,
        goTo: fV,
        openFullList: yV
      } = VV;
      const {
        t: IV
      } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
      if (0 === LV.length) return null;
      const eV = LV.length > iV.g && !dV;
      return (0, MV.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, MV.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: IV("matchHistory:savedMatches")
        }), (0, MV.jsx)(RV, {
          clips: eV ? LV.slice(0, iV.g) : LV,
          saver: FV,
          goTo: fV
        }), eV && (0, MV.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === yV ? XV(!0) : yV()
          },
          ...(0, KV.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: IV("matchHistory:seeMore")
        })]
      })
    }

    function jV(VV) {
      const {
        removed: GV
      } = (0, dV.n)();
      return VV.filter((VV => !GV.has(VV.key)))
    }

    function RV(VV) {
      let {
        clips: GV,
        saver: FV,
        goTo: iV
      } = VV;
      const {
        t: LV,
        selectedLanguage: jV
      } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
      return (0, MV.jsx)("div", {
        className: "MatchHistoryRows",
        children: GV.map((VV => {
          const GV = (0, XV.y)(VV.game);
          return (0, MV.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, MV.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                iV((0, XV.F)(VV.key, VV.game))
              },
              ...(0, KV.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: VV.game
              }),
              children: [(0, MV.jsx)(IV.e, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, MV.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, MV.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === GV ? VV.game : LV(GV)
                }), (0, MV.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: LV("homePage:profileTimeAgo", {
                    time: (0, XV.G)(YV, VV.at, gV)
                  })
                })]
              }), (0, MV.jsx)("span", {
                className: "VisuallyHidden",
                children: LV("matchHistory:watch")
              })]
            }), null !== FV && (0, MV.jsx)(yV.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: LV("matchHistory:removeSaved"),
              title: LV("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: RV.has(VV.clipId),
              onClick: () => {
                !async function(VV, GV) {
                  const {
                    clipId: FV
                  } = GV;
                  if (!0 !== await fV.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  eV((VV => new Set([...VV, FV])));
                  const kV = await VV.remove(FV);
                  eV((VV => {
                    const GV = new Set(VV);
                    return GV.delete(FV), GV
                  })), kV ? (0, dV.g)(GV.key) : fV.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(FV, VV)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: VV.game
              },
              children: (0, MV.jsx)(IV.e, {
                name: "trash-can"
              })
            })]
          }, VV.clipId)
        }))
      })
    }
  },
  38950: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(7134),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(1979),
      IV = FV(2019),
      dV = FV(1863),
      XV = FV(4480),
      MV = FV(1649),
      LV = FV(1444);
    const jV = {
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

    function RV(VV) {
      let {
        platform: GV
      } = VV;
      const FV = "youtube" === GV;
      return (0, LV.jsxs)("span", {
        className: iV()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: FV
        }),
        children: [FV && (0, LV.jsx)(XV.c, {
          variant: "white"
        }), !FV && (0, LV.jsx)(KV.e, {
          name: jV[GV].icon,
          kit: "brands"
        })]
      })
    }

    function eV(VV) {
      let {
        platform: GV,
        link: FV,
        editable: kV,
        userContext: iV,
        onLinksUpdated: XV
      } = VV;
      const {
        t: eV
      } = (0, fV.D)(), gV = jV[GV];
      if (!FV && !kV) return null;

      function YV() {
        var VV;
        if (!iV || !XV) return;
        dV.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gV.name
            }
          },
          prefixText: lV.n[GV],
          placeholderText: "playBloxd",
          initialValue: null !== (VV = null === FV || void 0 === FV ? void 0 : FV.handle) && void 0 !== VV ? VV : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: FV ? "general:remove" : void 0
        }).getResult().then((async VV => {
          if ("notificationTornDown" !== VV && null !== VV) try {
            "submit" === VV.type ? await IV.e.setSocialLink(iV, GV, VV.value) : await IV.e.clearSocialLink(iV, GV), XV()
          } catch (FV) {
            console.error("Failed to update social link", FV), dV.NotificationProvider.showAlertPopup({
              title: FV.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (FV) {
        const VV = `@${FV.handle}`;
        return (0, LV.jsxs)(MV.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": gV.color
          },
          href: FV.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, LV.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, LV.jsx)(RV, {
              platform: GV
            }), (0, LV.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, LV.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: VV
              })
            })]
          }), kV && (0, LV.jsx)(MV.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, yV.ib)({
              stopPropagation: !0
            }),
            onClick: VV => {
              VV.stopPropagation(), VV.preventDefault(), YV()
            },
            children: (0, LV.jsx)(KV.e, {
              name: "pen-to-square"
            })
          }), !kV && (0, LV.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, LV.jsx)(KV.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, LV.jsxs)(MV.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": gV.color
        },
        ...(0, yV.ib)(),
        onClick: () => {
          YV()
        },
        children: [(0, LV.jsx)(RV, {
          platform: GV
        }), (0, LV.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, LV.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gV.name
          }), (0, LV.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: eV("homePage:profileSocialLinkAdd")
          })]
        }), (0, LV.jsx)(MV.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, LV.jsx)(KV.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gV(VV) {
      let {
        socialLinks: GV,
        editable: FV = !1,
        userContext: kV,
        onLinksUpdated: iV
      } = VV;
      if (!FV && 0 === GV.length) return null;
      const fV = new Map(GV.map((VV => [VV.platform, VV]))),
        KV = FV ? lV.l : GV.map((VV => VV.platform));
      return (0, LV.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, LV.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KV.map((VV => (0, LV.jsx)(eV, {
            platform: VV,
            link: fV.get(VV),
            editable: FV,
            userContext: kV,
            onLinksUpdated: iV
          }, VV)))
        })
      })
    }
  },
  10151: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => KV,
      e: () => IV
    });
    var kV = FV(76),
      iV = FV(2019),
      lV = FV(10158);

    function fV() {
      return FV.e(185).then((() => FV(43859)))
    }
    const KV = "own";

    function yV(VV, GV, FV) {
      return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
    }

    function IV(VV, GV) {
      var FV;
      const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
        userContext: VV,
        target: GV
      });
      LV.current = {
        userContext: VV,
        target: GV
      };
      const jV = (0, kV.useRef)(0),
        RV = (0, kV.useCallback)(((VV, GV) => {
          const FV = () => LV.current.userContext === VV && LV.current.target === GV;
          if (!FV()) return Promise.resolve(!1);
          const kV = ++jV.current;
          return MV(null), iV.e.getFriendsFeed(VV, GV === KV ? null : GV).then((iV => {
            if (kV !== jV.current || !FV()) return !1;
            const lV = null === iV.ffEntries ? null : {
              entries: iV.ffEntries,
              players: iV.ffPlayers,
              isOwn: GV === KV,
              viewerName: VV.getPlayerName(),
              fetchedAt: Date.now()
            };
            return dV({
              userContext: VV,
              target: GV,
              feed: lV,
              privacy: iV.ffPrivacy
            }), MV(null), !0
          }), (iV => (console.error("Failed to get the friends feed", iV), kV === jV.current && FV() && MV({
            userContext: VV,
            target: GV
          }), !1)))
        }), []),
        eV = (0, kV.useCallback)((() => {
          jV.current++
        }), []),
        gV = (0, kV.useCallback)((() => null === GV ? Promise.resolve(!1) : RV(VV, GV)), [VV, GV, RV]),
        {
          picks: YV,
          setPick: wV
        } = (0, lV.c)(VV, GV, yV, gV, "Failed to set friends feed privacy");
      (0, kV.useEffect)((() => {
        if (null !== GV) return fV(), RV(VV, GV), eV
      }), [VV, GV, RV, eV]);
      const oV = (null === IV || void 0 === IV ? void 0 : IV.target) === GV && IV.userContext === VV ? IV : null,
        OV = (0, kV.useMemo)((() => null !== oV && void 0 !== oV && oV.privacy ? {
          ...oV.privacy,
          ...YV
        } : null), [oV, YV]);
      let tV = "waiting";
      return oV ? tV = "answered" : (null === XV || void 0 === XV ? void 0 : XV.target) === GV && XV.userContext === VV && (tV = "failed"), {
        feed: null !== (FV = null === oV || void 0 === oV ? void 0 : oV.feed) && void 0 !== FV ? FV : null,
        privacy: OV,
        answer: tV,
        setPrivacy: wV,
        refetch: gV
      }
    }
  },
  10158: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(76),
      iV = FV(1863);

    function lV(VV, GV, FV) {
      const kV = {
        ...VV
      };
      return kV[GV] = FV, kV
    }

    function fV(VV, GV, FV, fV, KV) {
      const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
      dV !== GV && (XV(GV), IV(null));
      const MV = (0, kV.useRef)({}),
        LV = (0, kV.useRef)(0),
        jV = (0, kV.useRef)(null),
        RV = (0, kV.useRef)({}),
        eV = (0, kV.useRef)(!0);
      (0, kV.useEffect)((() => (eV.current = !0, () => {
        eV.current = !1
      })), []);
      const gV = (0, kV.useCallback)(((VV, GV, FV) => {
          IV((kV => {
            const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
            return {
              userContext: VV,
              bySection: lV(iV, GV, FV)
            }
          }))
        }), []),
        YV = (0, kV.useCallback)(((GV, kV) => {
          var yV;
          const IV = ++LV.current;
          MV.current[GV] = IV, gV(VV, GV, kV);
          const dV = () => MV.current[GV] === IV;
          RV.current[GV] = (null !== (yV = RV.current[GV]) && void 0 !== yV ? yV : Promise.resolve()).then((() => FV(VV, GV, kV))).then((() => {
            var FV;
            const iV = (null === (FV = jV.current) || void 0 === FV ? void 0 : FV.userContext) === VV ? jV.current.bySection : {};
            jV.current = {
              userContext: VV,
              bySection: lV(iV, GV, kV)
            }, dV() && fV(GV)
          }), (FV => {
            if (console.error(KV, GV, FV), dV()) {
              if (eV.current) {
                gV(VV, GV, (() => {
                  var FV;
                  return (null === (FV = jV.current) || void 0 === FV ? void 0 : FV.userContext) === VV ? jV.current.bySection[GV] : void 0
                })());
                const kV = null === FV || void 0 === FV ? void 0 : FV.errorMessageForUser;
                iV.NotificationProvider.showAlertPopup({
                  title: null !== kV && void 0 !== kV ? kV : "general:error",
                  confirmText: "general:ok"
                })
              }
              fV(GV).then((FV => {
                FV && eV.current && dV() && gV(VV, GV, void 0)
              }))
            }
          }))
        }), [VV, FV, fV, KV, gV]);
      return {
        picks: (0, kV.useMemo)((() => {
          const GV = {},
            FV = (null === yV || void 0 === yV ? void 0 : yV.userContext) === VV ? yV.bySection : {};
          for (const VV of Object.keys(FV)) {
            const kV = FV[VV];
            void 0 !== kV && (GV[VV] = kV)
          }
          return GV
        }), [yV, VV]),
        setPick: YV
      }
    }
  },
  10038: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(2645),
      fV = FV(1422);

    function KV() {
      const VV = (0, iV.o)();
      (0, kV.useEffect)((() => {
        lV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), fV.f.close({
          gameState: "landingPage"
        })
      }), [VV.key])
    }
  },
  38945: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV
    });
    var kV = FV(2645),
      iV = FV(2019);
    const lV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(VV, GV) {
        VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
        for (const [kV, iV] of GV) this.pending.set(kV, iV);
        if (null !== this.timer) return;
        const FV = this.lastSentAt + 1100 - Date.now();
        FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const GV = Array.from(this.pending, (VV => {
          let [GV, FV] = VV;
          return {
            Ii: GV,
            di: FV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FV = ++this.sends;
        for (const {
            Ii: iV
          }
          of GV) this.latestSend.set(iV, FV);
        const kV = VV => {
            for (const {
                Ii: kV
              }
              of GV) this.latestSend.get(kV) === FV && (VV ? this.unsaved.delete(kV) : this.unsaved.set(kV, FV))
          },
          lV = this.heldWaiters;
        this.heldWaiters = [];
        const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
          KV = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([KV, fV]).then((VV => {
          let [GV, FV] = VV;
          return this.sendsInFlight--, GV && FV
        })), this.inFlight.then((VV => {
          for (const GV of lV) GV(VV)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(VV) {
        return [...this.unsaved.values()].some((GV => GV > VV))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((VV => {
          this.heldWaiters.push(VV)
        }))
      }
    };

    function fV() {
      const VV = lV.sendCount;
      return {
        whenSaved: async () => {
          const GV = await lV.whenSaved();
          return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
        }
      }
    }

    function KV(VV, GV) {
      for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
      if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
      else
        for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
          Ii: FV,
          di: iV
        })
    }
  },
  38937: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YV,
      e: () => IV,
      g: () => RV,
      j: () => jV
    });
    var kV = FV(453),
      iV = FV(1634),
      lV = FV(1572),
      fV = FV(1475),
      KV = FV(2421);
    const yV = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function IV(VV) {
      return yV[VV]
    }

    function dV(VV) {
      return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
    }

    function XV(VV, GV, FV) {
      return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
        retries: 3
      }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
        outcome: "failed",
        failure: dV(VV)
      })))
    }

    function MV(VV) {
      return "outcome" in VV && "failed" === VV.outcome
    }

    function LV(VV) {
      return console.error("Error when trying to get with new name from DB", VV), {
        outcome: "refused",
        message: VV
      }
    }
    async function jV(VV) {
      const GV = await XV(VV, "/index/name/random", {});
      return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
        outcome: "changed",
        name: GV.name
      })
    }
    async function RV(VV, GV) {
      const FV = await XV(VV, "/index/name/update", {
        name: GV
      });
      return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
        outcome: "taken"
      } : (VV.setPlayerName(GV), {
        outcome: "changed",
        name: GV
      })
    }

    function eV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kV = 1 === GV ? 1 : 10 ** (GV - 1),
        lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
      return `${VV.slice(0,iV.k-GV)}${lV}`
    }
    const gV = [1, 2, 3, 4];
    async function YV(VV, GV) {
      const FV = await RV(VV, GV);
      if ("taken" !== FV.outcome) return FV;
      for (const kV of gV) {
        const FV = eV(GV, kV),
          iV = await RV(VV, FV);
        if ("taken" !== iV.outcome) return iV
      }
      return {
        outcome: "taken"
      }
    }
  },
  10145: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      i: () => iV,
      m: () => lV
    });
    const kV = 50,
      iV = ["gameAndTime", "gameOnly", "hidden"],
      lV = ["shown", "hidden"]
  },
  10029: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);