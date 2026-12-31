export const id = 183;
export const ids = [183];
export const modules = {
  10854: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => hU
    });
    var EU = aU(5915),
      cU = aU(4937),
      XU = aU(6098),
      dU = aU(1455);

    function HU(UU) {
      switch (UU.kind) {
        case "xpBoost":
          return {
            kind: "xpBoost", multiplier: UU.multiplier
          };
        case "gameGold":
          return {
            kind: "gameCurrency", currency: UU.currency, amount: UU.amount
          };
        default:
          return null
      }
    }

    function sU(UU) {
      let {
        item: pU
      } = UU;
      if ("giftVoucher" === pU.kind) {
        const UU = (0, EU.e)(pU.pack);
        return null === UU ? null : (0, dU.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: UU,
          alt: "",
          draggable: !1
        })
      }
      const aU = HU(pU);
      return null === aU ? null : (0, dU.jsx)(XU.d, {
        reward: aU
      })
    }

    function hU(UU, pU) {
      switch (UU.kind) {
        case "giftVoucher":
          return {
            title: (0, cU.h)(UU.pack), detail: pU("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: pU("metaInventory:xpBoostTitle", {
              multiplier: UU.multiplier
            }), detail: pU("metaInventory:xpBoostDetail", {
              minutes: UU.minutes
            })
          };
        case "gameGold":
          return {
            title: pU(`metaInventory:goldTitle_${UU.currency}`, {
              amount: UU.amount
            }), detail: pU(`metaInventory:goldArrives_${UU.currency}`)
          }
      }
    }
  },
  10857: (UU, pU, aU) => {
    function EU(UU) {
      switch (UU.kind) {
        case "giftVoucher":
          return `voucher:${UU.pack}`;
        case "xpBoost":
          return `boost:${UU.multiplier}:${UU.minutes}`;
        case "gameGold":
          return `gold:${UU.currency}:${UU.amount}`
      }
    }

    function cU(UU) {
      const pU = new Map;
      for (const cU of UU) {
        var aU;
        const UU = EU(cU);
        pU.set(UU, [...null !== (aU = pU.get(UU)) && void 0 !== aU ? aU : [], cU])
      }
      return [...pU.entries()].map((UU => {
        let [pU, aU] = UU;
        return {
          key: pU,
          items: [...aU].sort(((UU, pU) => {
            var aU, EU;
            return (null !== (aU = UU.expiresAt) && void 0 !== aU ? aU : 1 / 0) - (null !== (EU = pU.expiresAt) && void 0 !== EU ? EU : 1 / 0) || UU.createdAt - pU.createdAt
          }))
        }
      }))
    }
    aU.d(pU, {
      c: () => cU
    })
  },
  40010: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => nU
    });
    var EU = aU(76),
      cU = aU(1641),
      XU = aU(1609),
      dU = aU(106),
      HU = aU(40018),
      sU = aU(1482),
      hU = aU(2018),
      DU = aU(2370),
      vU = aU(1932),
      AU = aU(1455);

    function nU(UU) {
      var pU;
      let {
        onRenamed: aU,
        passEscape: nU = !1,
        autoFocus: MU = !1
      } = UU;
      const {
        t: KU
      } = (0, XU.J)(), {
        userContext: VU
      } = (0, sU.d)(), [bU, CU] = (0, EU.useState)(null !== (pU = VU.getPlayerName()) && void 0 !== pU ? pU : ""), [rU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(!1), qU = (0, EU.useRef)(null), lU = (0, EU.useRef)(aU);
      lU.current = aU;
      const RU = (0, EU.useRef)(!0);

      function FU(UU) {
        UU !== bU && ((0, cU.k)(UU) ? (UU = (0, cU.m)(UU), TU(KU("homePage:nameCharacters"))) : TU(null), qU.current && qU.current.value.slice(0, cU.g) !== UU && (qU.current.value = UU), CU(UU))
      }
      return (0, EU.useEffect)((() => (RU.current = !0, () => {
        RU.current = !1
      })), []), (0, EU.useEffect)((() => {
        var UU;
        CU(null !== (UU = VU.getPlayerName()) && void 0 !== UU ? UU : "")
      }), [VU]), (0, EU.useEffect)((() => {
        const UU = qU.current;
        MU && UU && (UU.focus(), UU.setSelectionRange(UU.value.length, UU.value.length))
      }), []), (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, AU.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [dU.featureFlags.canChangeName && (0, AU.jsx)(DU.e, {
              className: "EnterName",
              placeholderText: KU("homePage:enterName"),
              maxLength: cU.g,
              defaultValue: bU,
              onValueChange: UU => {
                FU(UU)
              },
              forcedText: fU || !dU.featureFlags.canChangeName ? bU : null,
              blurOnEnter: !0,
              passEscape: nU,
              domRef: qU
            }), (0, AU.jsx)(hU.c, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                FU((0, cU.d)())
              },
              children: (0, AU.jsx)(vU.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !dU.featureFlags.canChangeName && (0, AU.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, cU.b)(bU, !dU.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, AU.jsx)(hU.c, {
            className: "ChooseNameButton",
            disabled: fU || bU === VU.getPlayerName(),
            onClick: () => {
              bU.length < cU.j ? TU(KU("homePage:changeNameMinLengthError", {
                length: cU.j
              })) : bU.length > cU.g ? TU(KU("homePage:changeNameMaxLengthError", {
                length: cU.g
              })) : (WU(!0), TU(null), (0, HU.f)(VU, bU).then((UU => {
                var pU;
                "changed" === UU.outcome && (null === (pU = lU.current) || void 0 === pU || pU.call(lU, UU.name));
                RU.current && (WU(!1), "taken" === UU.outcome ? TU(KU("homePage:nameTaken")) : "refused" === UU.outcome ? TU(UU.message) : "failed" === UU.outcome && TU(KU((0, HU.d)(UU.failure))))
              })))
            },
            children: KU("general:choose")
          })]
        }), rU && (0, AU.jsx)("div", {
          className: "ChooseAccNameError",
          children: rU
        })]
      })
    }
  },
  40024: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => DU
    });
    var EU = aU(1609),
      cU = aU(106),
      XU = aU(8025),
      dU = aU(1482),
      HU = aU(2018),
      sU = aU(1932),
      hU = aU(1455);

    function DU(UU) {
      return cU.featureFlags.useLogin && (null !== UU.loggedInInfo || UU.isLoggedIn())
    }

    function vU(UU) {
      let {
        className: pU
      } = UU;
      const {
        t: aU
      } = (0, EU.J)(), {
        userContext: cU
      } = (0, dU.d)();
      return DU(cU) ? (0, hU.jsxs)(HU.K, {
        onClick: () => {
          (0, XU.g)(cU.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: cU.type
        },
        className: pU,
        children: [(0, hU.jsx)(sU.d, {
          name: "right-from-bracket"
        }), aU("auth:signOut")]
      }) : null
    }
  },
  40006: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Ya
    });
    var EU = aU(76),
      cU = aU(2082),
      XU = aU(783),
      dU = aU(2195),
      HU = aU(5371),
      sU = aU(5360),
      hU = aU(1473),
      DU = aU(2189),
      vU = aU(5376),
      AU = aU(8123),
      nU = aU(1482),
      MU = aU(2716),
      KU = aU(768),
      VU = aU(2027),
      bU = aU(3817),
      CU = aU(3855),
      rU = aU(8060),
      TU = aU(8392),
      fU = aU(3455),
      WU = aU(1423),
      qU = aU.n(WU),
      lU = aU(1609),
      RU = aU(1932),
      FU = aU(2018),
      PU = aU(1455);

    function IU(UU) {
      let {
        status: pU,
        shownName: aU,
        onRetry: EU
      } = UU;
      const {
        t: cU
      } = (0, lU.J)();
      return (0, PU.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, PU.jsx)(RU.d, {
          name: "face-dizzy"
        }), (0, PU.jsxs)("div", {
          className: "PlayerProfileErrorText",
          children: ["notFound" === pU && cU("socialBar:playerNotFound", {
            playerName: aU
          }), "deleted" === pU && cU("socialBar:playerDeletedAccount"), "failed" === pU && cU("playerProfile:loadFailed")]
        }), "failed" === pU && (0, PU.jsx)(FU.c, {
          onClick: EU,
          children: cU("general:tryAgain")
        })]
      })
    }
    var ZU = aU(11080),
      xU = aU(7827),
      zU = aU(2056),
      BU = aU(10973);

    function uU(UU) {
      return null !== UU && void 0 !== UU && UU.privacy ? UU.privacy : void 0 === (null === UU || void 0 === UU ? void 0 : UU.playDaysVisibility) ? null : {
        playDays: UU.playDaysVisibility
      }
    }

    function YU(UU, pU, aU) {
      return zU.e.setProfileVisibility(UU, pU, aU)
    }

    function NU(UU, pU, aU, cU) {
      const {
        picks: XU,
        setPick: dU
      } = (0, BU.c)(UU, pU, YU, cU, "Failed to set profile visibility");
      return {
        privacy: (0, EU.useMemo)((() => null === aU ? null : {
          ...aU,
          ...XU
        }), [aU, XU]),
        setVisibility: dU
      }
    }
    var LU = aU(10966),
      GU = aU(2815),
      SU = aU(7377),
      iU = aU(106),
      jU = aU(7844),
      eU = aU(40010);

    function QU(UU) {
      let {
        player: pU,
        isEditing: aU,
        onEdit: EU,
        onClose: cU,
        onRenamed: XU
      } = UU;
      const {
        t: dU
      } = (0, lU.J)();
      if (aU) return (0, PU.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, PU.jsx)(eU.b, {
          onRenamed: XU,
          passEscape: !0,
          autoFocus: !0
        }), (0, PU.jsx)(FU.V, {
          className: "PlayerProfileNameEditorCancel",
          onClick: cU,
          children: dU("general:cancel")
        })]
      });
      const HU = (0, PU.jsx)(MU.c, {
          text: (0, KU.o)(pU.ranks, pU.name, pU.nameColour),
          breakNamesAtGaps: !0
        }),
        sU = (0, PU.jsx)(RU.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return EU ? (0, PU.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: dU("playerProfile:changeName"),
        onClick: EU,
        children: [HU, sU]
      }) : (0, PU.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [HU, sU]
      })
    }
    var tU = aU(1428),
      JU = aU(4954),
      yU = aU(40021),
      kU = aU(2265);
    const oU = 3e3;

    function gU(UU) {
      let {
        previewRef: pU,
        isProfileLoading: aU,
        isPageReady: cU,
        onClosed: XU
      } = UU;
      const {
        t: dU
      } = (0, lU.J)(), {
        userContext: HU
      } = (0, nU.d)(), sU = (0, tU.h)(), hU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        var UU;
        const aU = hU.current;
        !sU && aU && (hU.current = null, null !== (UU = pU.current) && void 0 !== UU && UU.isReady() && pU.current.setAllCosmetics(HU.getPlayerCosmetics()), aU.whenSaved().then((UU => {
          "saved" === UU ? XU() : "failed" === UU && kU.k.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [sU]);
      const DU = () => {
          hU.current = (0, yU.c)(), (0, JU.e)("profile")
        },
        vU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        sU && (vU.current = null)
      }), [sU]), (0, EU.useEffect)((() => {
        if (!cU || null === vU.current) return;
        const UU = setTimeout((() => {
          var UU;
          const pU = performance.now() - (null !== (UU = vU.current) && void 0 !== UU ? UU : -1 / 0);
          vU.current = null, pU <= oU && DU()
        }), 0);
        return () => {
          clearTimeout(UU)
        }
      }), [cU]), (0, PU.jsxs)(FU.c, {
        className: qU()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: aU
        }),
        onClick: () => {
          cU ? DU() : vU.current = performance.now()
        },
        children: [(0, PU.jsx)(RU.d, {
          name: "shirt"
        }), dU("general:customize")]
      })
    }
    var mU = aU(2978),
      wU = aU(3149),
      OU = aU(40024),
      Up = aU(1651);

    function pp(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, nU.d)(), EU = (0, mU.j)({
        enabled: UU && !aU
      });
      return UU && null !== EU ? pU.isLoggedIn() ? EU.length > 0 ? "quiet" : iU.featureFlags.useLogin ? "quietSignOutOnly" : null : EU.length > 0 ? "prominent" : null : null
    }

    function ap(UU) {
      let {
        mode: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), [cU, XU] = (0, EU.useState)(!1);
      return "prominent" === pU ? (0, PU.jsxs)(Up.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, PU.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, PU.jsx)(RU.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), aU("socialBar:logInToSaveProgress")]
        }), (0, PU.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: aU("savePrompt:popupBodyNoMinutes")
        }), (0, PU.jsx)(wU.b, {
          showProgressUpdateMessage: !0
        }), (0, PU.jsx)(OU.d, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, PU.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, PU.jsxs)(Up.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": cU,
          onClick: () => {
            XU(!cU)
          },
          children: [(0, PU.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, PU.jsx)(RU.d, {
              name: "user"
            })
          }), (0, PU.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, PU.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: aU("homePage:account")
            }), (0, PU.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: aU("quietSignOutOnly" === pU ? "auth:signOut" : iU.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, PU.jsx)(RU.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), cU && (0, PU.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== pU && (0, PU.jsx)(wU.b, {
            showProgressUpdateMessage: !0
          }), (0, PU.jsx)(OU.d, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var Ep = aU(1207),
      cp = aU(2837);
    const Xp = "--profile-name-size",
      dp = "PlayerProfileNameOwnRow";

    function Hp(UU) {
      var pU;
      UU.style.removeProperty(Xp), UU.classList.remove(dp);
      const aU = UU.querySelector(".PlayerProfileName"),
        EU = null === aU || void 0 === aU ? void 0 : aU.querySelector(".TextFromServerEntityName"),
        cU = UU.querySelector(".PlayerProfileModel");
      if (!aU || !EU || !cU || 0 === cU.offsetWidth || !(0, Ep.e)(hU.d)) return;
      const XU = parseFloat(getComputedStyle(aU).fontSize),
        dU = UU.clientWidth;
      aU.style.width = "max-content", aU.style.maxWidth = "none";
      const HU = Math.max(0, aU.getBoundingClientRect().width - EU.getBoundingClientRect().width);
      aU.style.removeProperty("width"), aU.style.removeProperty("max-width");
      const {
        fontPx: sU,
        ownRow: DU
      } = (0, cp.d)(null !== (pU = EU.textContent) && void 0 !== pU ? pU : "", {
        besidePx: dU - cU.offsetWidth - parseFloat(getComputedStyle(UU).columnGap),
        rowPx: dU,
        extraEm: HU / XU,
        letterSpacingPx: parseFloat(getComputedStyle(EU).letterSpacing) || 0,
        maxFontPx: XU
      });
      sU < XU && UU.style.setProperty(Xp, `${sU}px`), UU.classList.toggle(dp, DU)
    }

    function sp() {
      const UU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const aU = () => {
          Hp(pU)
        };
        aU(), window.addEventListener("resize", aU);
        const EU = pU.querySelector(".PlayerProfileModel"),
          cU = EU && "undefined" !== typeof ResizeObserver ? new ResizeObserver(aU) : null;
        return EU && (null === cU || void 0 === cU || cU.observe(EU)), () => {
          window.removeEventListener("resize", aU), null === cU || void 0 === cU || cU.disconnect()
        }
      })), UU
    }

    function hp(UU, pU, aU, cU) {
      const XU = (0, EU.useCallback)((() => {
        var UU, EU, XU;
        const dU = null !== (UU = null === (EU = pU.current) || void 0 === EU ? void 0 : EU.player.cosmetics) && void 0 !== UU ? UU : null === cU || void 0 === cU ? void 0 : cU.current;
        return !(!dU || null === (XU = aU.current) || void 0 === XU || !XU.isReady()) && (aU.current.setAllCosmetics(dU), !0)
      }), [pU, aU, cU]);
      return (0, EU.useEffect)((() => {
        if (!UU) return;
        let pU, aU = !1;
        const EU = () => {
          aU || XU() || (pU = setTimeout(EU, 100))
        };
        return EU(), () => {
          aU = !0, clearTimeout(pU)
        }
      }), [UU, XU]), XU
    }
    var Dp = aU(428),
      vp = aU(153);
    const Ap = (0, aU(5328).c)() ? {
      Loader: (0, EU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(356), aU.e(216)]).then((() => aU(45486))))),
      prefetch: (UU, pU) => {
        aU.e(323).then((() => aU(43099))).then((aU => {
          aU.prefetchPlayerAchievements(UU, pU)
        })).catch((UU => {
          console.warn("Failed to prefetch a profile's achievements", UU)
        }))
      }
    } : null;

    function np(UU, pU, aU) {
      var cU;
      const XU = pU.getPlayerName(),
        dU = !aU && null !== UU && "lowerCaseName" in UU && "" !== XU && UU.lowerCaseName === XU.toLowerCase(),
        HU = (0, EU.useMemo)((() => ({
          name: XU
        })), [XU]);
      (0, EU.useEffect)((() => {
        dU && (null === Ap || void 0 === Ap || Ap.prefetch(pU, HU))
      }), [dU, pU]);
      const sU = null !== (cU = pU.getPlayerCosmetics().nameColour) && void 0 !== cU ? cU : Dp.b,
        hU = (0, EU.useMemo)((() => {
          const UU = pU.getPlayerRanks();
          return {
            name: XU,
            ranks: UU,
            nameColour: (0, vp.jc)(UU, sU)
          }
        }), [pU, XU, sU]);
      return {
        isOwnPath: dU,
        ownNamePlayer: hU,
        ownAchievementsPlayer: HU
      }
    }
    var Mp = aU(7740);
    aU(10845);

    function Kp(UU) {
      return UU.items.filter((UU => UU.isNew)).length
    }
    var Vp = aU(2071),
      bp = aU(7481),
      Cp = aU(10854),
      rp = aU(10857),
      Tp = aU(8400),
      fp = aU(5467);
    const Wp = 6;

    function qp() {
      const {
        t: UU
      } = (0, lU.J)(), {
        userContext: pU
      } = (0, nU.d)(), aU = (0, fp.z)(pU);
      if (null === aU || 0 === aU.items.length) return null;
      const EU = (0, rp.c)(aU.items),
        cU = Kp(aU) > 0;
      return (0, PU.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, PU.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, PU.jsx)(bp.e, {}), UU("metaInventory:title")]
        }), (0, PU.jsxs)(Vp.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Tp.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, PU.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: EU.slice(0, Wp).map((UU => (0, PU.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, PU.jsx)(Cp.d, {
                item: UU.items[0]
              }), UU.items.length > 1 && (0, PU.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", UU.items.length]
              })]
            }, UU.key)))
          }), (0, PU.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [cU && (0, PU.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: UU("metaInventory:new")
            }), UU("metaInventory:seeAll"), (0, PU.jsx)(RU.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function lp(UU) {
      let {
        icon: pU,
        label: aU,
        value: EU,
        tone: cU
      } = UU;
      return (0, PU.jsxs)(Up.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${cU}`,
        children: [(0, PU.jsx)(RU.d, {
          name: pU,
          className: "PlayerProfileStatIcon"
        }), (0, PU.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, PU.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: aU
          }), (0, PU.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: EU
          })]
        })]
      })
    }
    var Rp = aU(6078);

    function Fp(UU) {
      var pU;
      let {
        profile: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, lU.J)();
      let XU = EU("homePage:profileUnknown");
      if (aU.lastOnline) {
        const UU = (0, lU.s)(cU.code, "homePage:profileTimeAgo");
        XU = EU("homePage:profileTimeAgo", {
          time: (0, vp.T)(UU, aU.lastOnline, Date.now())
        })
      }
      let dU = EU("homePage:profileUnknown");
      aU.accountCreatedAt && (dU = new Date(aU.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const HU = null !== (pU = aU.matchesPlayed) && void 0 !== pU ? pU : 0;
      return (0, PU.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== aU.timePlayedHidden && (0, PU.jsx)(lp, {
          tone: "indigo",
          icon: "hourglass",
          label: EU("homePage:profileTimePlayed"),
          value: (0, Rp.b)(aU.totalPlayMinutes)
        }), (0, PU.jsx)(lp, {
          tone: "teal",
          icon: "wifi",
          label: EU("homePage:profileLastOnline"),
          value: XU
        }), (0, PU.jsx)(lp, {
          tone: "pink",
          icon: "calendar",
          label: EU("homePage:profileJoined"),
          value: dU
        }), HU > 0 && (0, PU.jsx)(lp, {
          tone: "orange",
          icon: "swords",
          label: EU("homePage:profileMatchesPlayed"),
          value: HU.toLocaleString()
        })]
      })
    }
    var Pp = aU(7295);

    function Ip(UU) {
      let {
        releasedGames: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)();
      return (0, PU.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, PU.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: aU("homePage:profileReleasedGames")
        }), 0 === pU.length && (0, PU.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: aU("homePage:profileNoReleasedGames")
        }), pU.length > 0 && (0, PU.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: pU.map((UU => (0, PU.jsx)(Pp.d, {
            source: {
              type: "preview",
              preview: UU
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, UU.schematicId)))
        })]
      })
    }
    var Zp = aU(40027),
      xp = aU(7749);

    function zp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      for (let EU = pU - 1; EU >= pU - aU; EU--)
        if (!UU.has(EU)) return UU.has(EU - 1) ? EU : null;
      return null
    }
    var Bp = aU(6170),
      Yp = aU(1906),
      Np = aU(7834),
      Lp = aU(7837);

    function Gp(UU) {
      for (const pU of UU)
        if (null !== pU && 1 === new Date(pU.day * vp.h).getUTCDate()) return pU.day;
      return null
    }

    function Sp(UU, pU, aU) {
      const EU = [];
      for (let cU = aU - (0, xp.s)(aU); cU + xp.e > pU; cU -= xp.e) {
        const XU = [];
        for (let EU = cU; EU < cU + xp.e; EU++) XU.push(EU < pU || EU > aU ? null : {
          day: EU,
          played: UU.has(EU)
        });
        EU.push({
          start: cU,
          days: XU
        })
      }
      return EU
    }
    const ip = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function jp(UU) {
      return UU instanceof HTMLElement && void 0 !== UU.dataset.day ? {
        element: UU,
        day: Number(UU.dataset.day)
      } : null
    }
    const ep = (0, EU.memo)((function(UU) {
        var pU, aU, cU, XU;
        let {
          playDays: dU,
          hidden: HU,
          extraPlayedDay: sU,
          visibility: hU,
          onVisibilityChange: DU,
          userContext: vU,
          ownStreak: AU,
          streakSaveWaitMs: nU,
          lastInGameDays: MU,
          onStreakSaved: KU
        } = UU;
        const {
          t: VU,
          selectedLanguage: bU
        } = (0, lU.J)(), [CU, rU] = (0, EU.useState)("last12Months"), [TU, fU] = (0, EU.useState)(null), [WU, RU] = (0, EU.useState)(null), {
          played: FU,
          lastDay: IU
        } = (0, EU.useMemo)((() => {
          const UU = new Set((0, xp.r)(dU));
          return null !== sU && UU.add(sU), {
            played: UU,
            lastDay: Math.max((0, xp.n)(), ...UU)
          }
        }), [dU, sU]), ZU = (0, EU.useMemo)((() => new Set(null === AU || void 0 === AU ? void 0 : AU.savedPlayDays)), [null === AU || void 0 === AU ? void 0 : AU.savedPlayDays]), zU = (0, EU.useMemo)((() => new Set(null === AU || void 0 === AU ? void 0 : AU.frozenPlayDays)), [null === AU || void 0 === AU ? void 0 : AU.frozenPlayDays]), BU = null !== (pU = null === AU || void 0 === AU ? void 0 : AU.streakSavePrice) && void 0 !== pU ? pU : null, uU = null !== (aU = null === AU || void 0 === AU ? void 0 : AU.streakFreezePrice) && void 0 !== aU ? aU : null, YU = null !== BU, NU = (0, EU.useMemo)((() => {
          if (!YU) return null;
          const UU = zp(new Set((0, xp.r)(dU)), IU);
          return null !== UU && null !== MU && UU >= MU.first && UU <= MU.last ? null : UU
        }), [YU, dU, IU, MU]), LU = null !== NU || null !== uU, [GU, SU] = (0, EU.useState)(0), iU = (0, EU.useMemo)((() => {
          var UU;
          const pU = null === MU ? null : null !== (UU = MU.endedAt) && void 0 !== UU ? UU : Date.now(),
            aU = Math.max(Date.now() + nU, null === pU ? 0 : pU + 3e5);
          return aU > Date.now() ? aU : null
        }), [nU, MU, dU, GU]);
        (0, EU.useEffect)((() => {
          if (null === iU || !LU) return;
          const UU = setTimeout((() => {
            KU().finally((() => {
              SU((UU => UU + 1))
            }))
          }), iU - Date.now());
          return () => {
            clearTimeout(UU)
          }
        }), [iU, LU, KU]);
        const jU = (0, EU.useCallback)(((UU, pU) => {
            RU(null === UU ? null : {
              refusal: UU,
              day: pU
            })
          }), []),
          [eU, QU] = (0, EU.useState)(null),
          tU = null === WU || null === NU || WU.day !== NU && "dayChanged" !== WU.refusal || "inGame" === WU.refusal && null === iU ? null : WU.refusal,
          JU = (0, xp.u)(IU),
          {
            weeks: yU,
            daysPlayed: kU,
            streak: oU
          } = (0, EU.useMemo)((() => {
            const {
              first: UU,
              last: pU
            } = (0, xp.l)(CU, IU);
            let aU = 0;
            for (const EU of FU) EU >= UU && EU <= pU && !zU.has(EU) && aU++;
            return {
              weeks: Sp(FU, UU, pU),
              daysPlayed: aU,
              streak: (0, xp.j)(FU, IU)
            }
          }), [FU, IU, CU, zU]),
          gU = (0, EU.useMemo)((() => {
            const UU = [{
              value: "last12Months",
              label: VU("homePage:profileDaysPlayedLast12Months")
            }];
            for (let pU = JU; pU >= xp.f; pU--) UU.push({
              value: String(pU),
              label: String(pU)
            });
            return UU
          }), [JU, VU]),
          mU = (0, EU.useMemo)((() => new Intl.DateTimeFormat(bU.code, {
            month: "short",
            timeZone: "UTC"
          })), [bU.code]),
          wU = (0, EU.useMemo)((() => xp.x.map((UU => ({
            value: UU,
            label: VU(ip[UU])
          })))), [VU]),
          OU = (0, EU.useCallback)((UU => {
            if ("mouse" !== UU.pointerType) return;
            const pU = jp(UU.target),
              aU = UU.target === UU.currentTarget || UU.target instanceof HTMLElement && UU.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === pU && aU || fU(pU)
          }), []),
          pp = (0, EU.useCallback)((UU => {
            "mouse" === UU.pointerType && fU(null)
          }), []),
          ap = (0, EU.useCallback)((UU => {
            fU(jp(UU.target))
          }), []),
          Ep = (0, EU.useCallback)((() => {
            fU(null)
          }), []);
        return (0, PU.jsxs)(Up.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [HU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: VU("homePage:profileDaysPlayed")
            }), (0, PU.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: VU("homePage:profileDaysPlayedHidden")
            })]
          }), !HU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, PU.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === kU ? VU("homePage:profileDaysPlayedCountOne") : VU("homePage:profileDaysPlayedCount", {
                  count: kU.toLocaleString(bU.code)
                })
              }), oU > 0 && (0, PU.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: VU("homePage:profileDaysPlayedStreak", {
                  count: oU.toLocaleString(bU.code)
                })
              }), (null !== BU || null !== uU) && (0, PU.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== NU && null !== BU && (0, PU.jsx)(Lp.e, {
                  day: NU,
                  today: IU,
                  played: FU,
                  price: BU,
                  disabled: null !== iU,
                  userContext: vU,
                  onSaved: KU,
                  onError: jU
                }), null !== uU && (0, PU.jsx)(xU.d, {
                  held: null !== (cU = null === AU || void 0 === AU ? void 0 : AU.streakFreezes) && void 0 !== cU ? cU : 0,
                  price: uU,
                  disabled: null !== iU,
                  userContext: vU,
                  onBought: KU,
                  onError: QU
                })]
              }), (0, PU.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, PU.jsx)(Bp.d, {
                  options: gU,
                  value: null !== (XU = gU.find((UU => UU.value === String(CU)))) && void 0 !== XU ? XU : gU[0],
                  onChange: UU => {
                    fU(null), rU("last12Months" === UU.value ? "last12Months" : Number(UU.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== hU && (0, PU.jsx)(Bp.d, {
                  options: wU,
                  value: hU,
                  label: VU("homePage:profileVisibility"),
                  onChange: UU => {
                    UU.value !== hU && DU(UU.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, PU.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: OU,
              onPointerLeave: pp,
              onClick: ap,
              children: yU.map((UU => {
                let {
                  start: pU,
                  days: aU
                } = UU;
                const EU = Gp(aU);
                return (0, PU.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, PU.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === EU ? null : mU.format(EU * vp.h)
                  }), aU.map(((UU, pU) => (0, PU.jsx)("div", {
                    className: qU()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === UU || void 0 === UU ? void 0 : UU.played,
                      PlayerProfilePlayGraphSaved: null !== UU && ZU.has(UU.day),
                      PlayerProfilePlayGraphFrozen: null !== UU && zU.has(UU.day),
                      PlayerProfilePlayGraphOutside: null === UU,
                      PlayerProfilePlayGraphShown: null !== UU && UU.day === (null === TU || void 0 === TU ? void 0 : TU.day)
                    }),
                    "data-day": null === UU ? void 0 : UU.day
                  }, pU)))]
                }, pU)
              }))
            }), null !== TU && (0, PU.jsx)(Yp.h, {
              reference: TU.element,
              placement: "top",
              className: "",
              onPressOutside: Ep,
              children: zU.has(TU.day) ? VU("streakSave:frozenDay", {
                day: (0, Np.b)(bU.code, TU.day)
              }) : ZU.has(TU.day) ? VU("streakSave:savedDay", {
                day: (0, Np.b)(bU.code, TU.day)
              }) : (0, Np.b)(bU.code, TU.day)
            }), null !== tU && (0, PU.jsx)(Lp.g, {
              refusal: tU
            }), null === tU && null !== eU && (0, PU.jsx)(Lp.g, {
              refusal: eU
            }), null === tU && null === eU && LU && null !== iU && (0, PU.jsx)(Lp.k, {})]
          })]
        })
      })),
      Qp = {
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
      tp = (Object.keys(Qp), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function Jp(UU) {
      return "string" === typeof UU && Object.prototype.hasOwnProperty.call(Qp, UU)
    }

    function yp(UU) {
      return "string" === typeof UU && tp.test(UU)
    }

    function kp(UU) {
      if ("string" !== typeof UU) return null;
      const pU = UU.indexOf(":"),
        aU = UU.slice(0, pU),
        EU = UU.slice(pU + 1);
      return pU <= 0 || !Jp(aU) || !yp(EU) ? null : {
        family: aU,
        month: EU
      }
    }

    function op(UU) {
      return null !== kp(UU)
    }

    function gp(UU) {
      return Qp[kp(UU).family]
    }

    function mp(UU) {
      const [pU, aU] = UU.split("-").map(Number);
      return Date.UTC(pU, aU - 1, 1)
    }
    var wp = aU(1897),
      Op = aU(5902),
      Ua = aU(1702);
    const pa = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function aa() {
      const {
        t: UU,
        selectedLanguage: pU
      } = (0, lU.J)(), aU = (0, EU.useMemo)((() => new Intl.DateTimeFormat(pU.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [pU.code]);
      return pU => {
        const {
          month: EU
        } = kp(pU);
        return UU(gp(pU).nameKey, {
          month: aU.format(mp(EU))
        })
      }
    }

    function Ea(UU) {
      var pU;
      let {
        profileTags: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)(), cU = aa(), XU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.tags.filter(op)) && void 0 !== pU ? pU : [];
      return aU && 0 !== XU.length ? (0, PU.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, PU.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: EU("homePage:profileTagsTitle")
        }), (0, PU.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: XU.map((UU => {
            const pU = cU(UU);
            return (0, PU.jsx)("button", {
              type: "button",
              className: qU()("PlayerProfileTag", pa[gp(UU).rarity]),
              onClick: () => {
                var pU;
                wp.NotificationProvider.showCustomPopup({
                  body: (0, PU.jsx)(da, {
                    tag: UU,
                    holders: aU.holders[UU],
                    detail: null === (pU = aU.details) || void 0 === pU ? void 0 : pU[UU]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: pU
            }, UU)
          }))
        })]
      }) : null
    }
    const ca = {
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

    function Xa(UU) {
      const {
        t: pU
      } = (0, lU.J)();
      if (!UU) return null;
      const aU = [];
      void 0 !== UU.place && aU.push(pU("homePage:profileTagDetailPlace", {
        place: UU.place
      }));
      const EU = void 0 !== UU.team ? ca[UU.team] : void 0;
      return EU && (aU.push(pU(EU.team)), void 0 !== UU.teamWon && aU.push(pU(UU.teamWon ? EU.won : EU.lost))), aU.length > 0 ? aU.join(" \xb7 ") : null
    }

    function da(UU) {
      let {
        tag: pU,
        holders: aU,
        detail: EU
      } = UU;
      const {
        t: cU
      } = (0, lU.J)(), XU = aa(), {
        rarity: dU,
        descriptionKey: HU
      } = gp(pU), sU = Xa(EU);
      let hU = null;
      return 1 === aU ? hU = cU("homePage:profileTagOnlyHolder") : void 0 !== aU && (hU = cU("homePage:profileTagHolders", {
        count: aU
      })), (0, PU.jsxs)("div", {
        className: qU()("PlayerProfileTagDetail", pa[dU]),
        children: [(0, PU.jsxs)(Ua.c, {
          children: [(0, PU.jsx)(Op.c, {
            tier: dU,
            className: "PlayerProfileTagDetailRarity"
          }), (0, PU.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: XU(pU)
          })]
        }), (0, PU.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, PU.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: cU(HU)
          }), null !== sU && (0, PU.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: sU
          }), null !== hU && (0, PU.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: hU
          })]
        })]
      })
    }
    var Ha = aU(10985),
      sa = aU(11095);

    function ha(UU) {
      let {
        name: pU,
        isOwnProfile: aU,
        source: EU,
        goTo: cU,
        openFullList: XU,
        openOverlay: dU = Ha.c
      } = UU;
      const {
        t: HU
      } = (0, lU.J)();
      return (0, PU.jsx)(sa.g, {
        className: "PlayerProfileMatchHistory",
        title: HU("matchHistory:title"),
        texts: (0, Ha.b)(HU, pU, aU),
        source: EU,
        onOpen: UU => {
          dU({
            name: pU,
            isOwnProfile: aU,
            source: EU,
            start: {
              kind: "match",
              entry: UU
            },
            goTo: cU
          })
        },
        onSeeMore: XU,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Da = aU(8118),
      va = aU(11108),
      Aa = aU(11119),
      na = aU(11072),
      Ma = aU(10960);
    const Ka = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      Va = xp.x;
    var ba = aU(3955),
      Ca = aU(5980);
    const ra = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      Ta = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      fa = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      Wa = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function qa(UU) {
      let {
        labelKey: pU,
        noteKey: aU,
        values: EU,
        valueLabelKeys: cU,
        value: XU,
        onChange: dU,
        className: HU
      } = UU;
      const {
        t: sU
      } = (0, lU.J)();
      return (0, PU.jsxs)("div", {
        className: void 0 === HU ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${HU}`,
        children: [(0, PU.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: sU(pU)
        }), void 0 !== aU && (0, PU.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: sU(aU)
        }), (0, PU.jsx)(Ca.e, {
          options: EU.map((UU => ({
            value: UU,
            label: sU(cU[UU])
          }))),
          value: XU,
          onChange: dU,
          ariaLabel: sU(pU)
        })]
      })
    }

    function la(UU) {
      let {
        privacy: pU,
        setPrivacy: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)();
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, PU.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: EU("friendsFeed:privacyTitle")
          }), (0, PU.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: EU("friendsFeed:privacySubtitle")
          })]
        }), (0, PU.jsx)(qa, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: Ma.h,
          valueLabelKeys: fa,
          value: pU.ffPlays,
          onChange: UU => {
            aU("ffPlays", UU)
          }
        }), (0, PU.jsx)(qa, {
          labelKey: "friendsFeed:privacyStreaks",
          values: Ma.j,
          valueLabelKeys: Wa,
          value: pU.ffStreaks,
          onChange: UU => {
            aU("ffStreaks", UU)
          }
        })]
      })
    }

    function Ra(UU) {
      var pU;
      let {
        privacy: aU,
        setVisibility: EU,
        setFeedPrivacy: cU
      } = UU;
      const {
        t: XU
      } = (0, lU.J)(), dU = (0, ba.d)(aU), HU = null === dU || void 0 === dU ? void 0 : dU.profile, sU = null !== (pU = null === dU || void 0 === dU ? void 0 : dU.feed) && void 0 !== pU ? pU : null;
      return (0, PU.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, PU.jsx)(Ua.c, {
          children: XU("homePage:profilePrivacy")
        }), (0, PU.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [Ka.map((UU => {
            var pU;
            return (0, PU.jsx)(qa, {
              labelKey: ra[UU],
              noteKey: Ta[UU],
              values: Va,
              valueLabelKeys: ip,
              value: null !== (pU = null === HU || void 0 === HU ? void 0 : HU[UU]) && void 0 !== pU ? pU : null,
              onChange: pU => {
                EU(UU, pU)
              }
            }, UU)
          })), sU && (0, PU.jsx)(la, {
            privacy: sU,
            setPrivacy: cU
          })]
        })]
      })
    }

    function Fa(UU) {
      let {
        privacy: pU,
        setVisibility: aU,
        feedPrivacy: cU,
        setFeedPrivacy: XU
      } = UU;
      const {
        t: dU
      } = (0, lU.J)(), HU = (0, EU.useMemo)((() => new ba.b), []);
      (0, EU.useEffect)((() => {
        HU.set({
          profile: pU,
          feed: cU
        })
      }), [HU, pU, cU]);
      const sU = (0, EU.useRef)(aU);
      sU.current = aU;
      const hU = (0, EU.useRef)(XU);
      hU.current = XU;
      const DU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => () => {
        var UU;
        null === (UU = DU.current) || void 0 === UU || UU.tearDownNotification()
      }), []), (0, PU.jsxs)(Up.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var UU;
          null === (UU = DU.current) || void 0 === UU || UU.tearDownNotification(), DU.current = wp.NotificationProvider.showCustomPopup({
            body: (0, PU.jsx)(Ra, {
              privacy: HU,
              setVisibility: (UU, pU) => {
                sU.current(UU, pU)
              },
              setFeedPrivacy: (UU, pU) => {
                hU.current(UU, pU)
              }
            })
          })
        },
        children: [(0, PU.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, PU.jsx)(RU.d, {
            name: "lock"
          })
        }), (0, PU.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, PU.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: dU("homePage:profilePrivacy")
          }), (0, PU.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: dU("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, PU.jsx)(RU.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const Pa = (0, EU.lazy)(LU.c),
      Ia = 2e3;

    function Za(UU) {
      var pU, aU, cU;
      let {
        profile: XU,
        isOwnProfile: dU,
        userContext: HU,
        loginMode: sU,
        ownPrivacy: {
          privacy: hU,
          setVisibility: DU
        },
        friendsFeed: vU,
        ownAchievementsPlayer: AU,
        refetchProfile: nU,
        matchHistorySource: MU
      } = UU;
      const KU = (0, Vp.useNavigatePreserveSearch)(),
        bU = (0, EU.useCallback)((UU => {
          DU("playDays", UU)
        }), [DU]),
        CU = (0, va.e)(dU, XU ? (0, na.Q)(XU) : null),
        rU = XU && (null !== (pU = XU.urlId) && void 0 !== pU ? pU : XU.player.name.toLowerCase()),
        [TU, fU] = (0, EU.useState)(null),
        WU = (0, EU.useCallback)((() => {
          fU(rU)
        }), [rU]);
      if ((0, EU.useEffect)((() => {
          if (null === rU) return;
          const UU = setTimeout((() => {
            fU(rU)
          }), Ia);
          return () => {
            clearTimeout(UU)
          }
        }), [rU]), !XU) return null !== TU && fU(null), (0, PU.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, PU.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, PU.jsx)(VU.c, {})
        })
      });
      const qU = dU && HU.playerHasRank("youtuber"),
        lU = null === Ap || void 0 === Ap ? void 0 : Ap.Loader,
        RU = !lU || TU === rU,
        FU = CU.clips,
        IU = (0, Da.l)({
          urlId: XU.urlId,
          name: XU.player.name
        });
      return (0, PU.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === sU && (0, PU.jsx)(ap, {
          mode: "prominent"
        }), (0, PU.jsx)(Fp, {
          profile: XU
        }), (0, PU.jsx)(Ea, {
          profileTags: XU.profileTags
        }), dU && (0, PU.jsx)(qp, {}), void 0 !== XU.playDays && (0, PU.jsx)(ep, {
          playDays: XU.playDays,
          hidden: !0 === XU.playDaysHidden,
          extraPlayedDay: dU && void 0 !== XU.playDaysVisibility ? (0, Mp.c)(XU.player.name) : null,
          visibility: null !== (aU = null === hU || void 0 === hU ? void 0 : hU.playDays) && void 0 !== aU ? aU : null,
          onVisibilityChange: bU,
          userContext: HU,
          ownStreak: dU ? XU : null,
          streakSaveWaitMs: dU && null !== (cU = XU.streakSaveWaitMs) && void 0 !== cU ? cU : 0,
          lastInGameDays: dU ? (0, Mp.b)(XU.player.name) : null,
          onStreakSaved: nU
        }, XU.player.name), null !== MU && (0, PU.jsx)(ha, {
          name: XU.player.name,
          isOwnProfile: dU,
          source: MU,
          goTo: KU,
          openFullList: () => {
            const UU = (0, Da.d)({
              urlId: XU.urlId,
              name: XU.player.name
            });
            null === UU ? (0, Ha.c)({
              name: XU.player.name,
              isOwnProfile: dU,
              source: MU,
              start: {
                kind: "list"
              },
              goTo: KU
            }) : KU(UU)
          }
        }, `matchHistory:${rU}`), null !== FU && (0, PU.jsx)(Aa.c, {
          clips: FU,
          saver: CU.saver,
          goTo: KU,
          openFullList: null === IU ? null : () => {
            KU(IU)
          }
        }, `savedMatches:${XU.player.name}:${String(CU.sample)}`), lU && (0, PU.jsx)(EU.Suspense, {
          fallback: null,
          children: (0, PU.jsx)(lU, {
            player: dU ? AU : XU.player,
            isOwnProfile: dU,
            onSettled: WU
          }, rU)
        }), RU && (0, PU.jsxs)(PU.Fragment, {
          children: [(XU.socialLinks.length > 0 || qU) && (0, PU.jsx)(Zp.d, {
            socialLinks: XU.socialLinks,
            editable: qU,
            userContext: HU,
            onLinksUpdated: nU
          }), (0, PU.jsx)(Ip, {
            releasedGames: XU.releasedGames
          }), vU.feed && (0, PU.jsx)(EU.Suspense, {
            fallback: null,
            children: (0, PU.jsx)(Pa, {
              feed: vU.feed
            })
          }), ("quiet" === sU || "quietSignOutOnly" === sU) && (0, PU.jsx)(ap, {
            mode: sU
          }), dU && void 0 !== XU.privacy && null !== hU && (0, PU.jsx)(Fa, {
            privacy: hU,
            setVisibility: DU,
            feedPrivacy: vU.privacy,
            setFeedPrivacy: vU.setPrivacy
          })]
        })]
      })
    }
    var xa = aU(3945),
      za = aU(89);

    function Ba(UU, pU, aU, cU) {
      const dU = (0, Vp.useNavigatePreserveSearch)(),
        [HU, sU] = (0, EU.useState)(!1),
        hU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        sU(!1)
      }), [UU]);
      return {
        isEditingName: HU,
        startEditingName: (0, EU.useCallback)((UU => {
          hU.current = UU, sU(!0)
        }), []),
        stopEditingName: (0, EU.useCallback)((() => {
          sU(!1)
        }), []),
        onOwnNameChanged: (0, EU.useCallback)((UU => {
          var EU;
          const HU = hU.current;
          hU.current = null;
          const DU = null !== HU && (null === (EU = pU.current) || void 0 === EU ? void 0 : EU.player.name) === HU.player.name && pU.current.urlId === HU.urlId;
          (0, za.unstable_batchedUpdates)((() => {
            sU(!1), DU && HU.urlId && aU((pU => "loaded" !== pU.status || pU.profile.urlId !== HU.urlId ? pU : {
              ...pU,
              profile: {
                ...pU.profile,
                player: {
                  ...pU.profile.player,
                  name: UU
                }
              }
            }))
          })), DU && (HU.urlId ? cU() : dU((0, XU.g)({
            name: UU
          }), {
            replace: !0
          }))
        }), [cU, pU, aU])
      }
    }

    function ua(UU, pU, aU, cU, dU) {
      const HU = (0, Vp.useNavigatePreserveSearch)(),
        sU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        if (dU || !UU) return;
        if (pU) return void(sU.current = {
          playerKey: aU,
          userContext: cU
        });
        const EU = sU.current;
        if (sU.current = null, (null === EU || void 0 === EU ? void 0 : EU.playerKey) !== aU || EU.userContext === cU) return;
        const hU = cU.getPlayerName();
        hU ? HU((0, XU.g)({
          name: hU
        }), {
          replace: !0
        }) : (0, Vp.navigateToHomePage)()
      }), [dU, UU, pU, aU, cU])
    }

    function Ya() {
      var UU, pU, aU, WU;
      const lU = (0, hU.B)(),
        {
          playerName: RU,
          playerUrlName: FU
        } = (0, cU.B)(),
        zU = (0, cU.u)(),
        BU = (0, XU.f)(zU.pathname),
        YU = BU && ("urlId" in BU ? `urlId:${BU.urlId}` : `name:${BU.lowerCaseName}`),
        eU = (0, EU.useRef)(YU);
      eU.current = YU;
      const {
        userContext: tU,
        isUserContextUpdating: JU
      } = (0, nU.d)(), yU = (0, EU.useRef)(null), kU = (0, EU.useRef)(null), oU = (0, EU.useRef)(null), mU = (0, EU.useRef)(!1), wU = (0, EU.useRef)(null), [OU, Up] = (0, EU.useState)((() => {
        const UU = BU && CU.e.peek(tU, BU);
        return UU ? {
          status: "loaded",
          profile: UU,
          playerKey: YU
        } : {
          status: "loading"
        }
      })), [ap, Ep] = (0, EU.useState)(0);
      (0, EU.useEffect)(bU.h, []), (0, AU.e)();
      const cp = (0, rU.k)(),
        {
          isOwnPath: Xp,
          ownNamePlayer: dp,
          ownAchievementsPlayer: Hp
        } = np(BU, tU, JU),
        [Dp] = (0, EU.useState)("loading" === OU.status && !Xp);
      (0, EU.useEffect)((() => {
        var UU, pU;
        if (JU) return;
        if (!BU) return void Up({
          status: "notFound",
          playerKey: YU
        });
        const aU = "urlId" in BU && (null === (UU = kU.current) || void 0 === UU ? void 0 : UU.urlId) === BU.urlId && oU.current === tU;
        if (aU && mU.current) return;
        const EU = aU ? null : CU.e.peek(tU, BU);
        let cU = !1;
        const XU = UU => "loaded" === UU.status && (UU.playerKey === YU || "urlId" in BU && UU.profile.urlId === BU.urlId);
        EU ? (oU.current = tU, mU.current = !1, Up({
          status: "loaded",
          profile: EU,
          playerKey: YU
        }), CU.e.invalidate(BU)) : Up((UU => XU(UU) ? UU : {
          status: "loading"
        }));
        return (null !== (pU = (0, sU.i)(tU, BU)) && void 0 !== pU ? pU : (0, HU.c)(tU, BU)).then((UU => {
          cU || ("loaded" === UU.status && (oU.current = tU, mU.current = !0), Up((pU => "failed" === UU.status && XU(pU) ? pU : {
            ...UU,
            playerKey: YU
          })))
        })), () => {
          cU = !0
        }
      }), [JU, YU, tU, ap]);
      const vp = "loading" === OU.status || OU.playerKey === YU || "loaded" === OU.status && !!BU && "urlId" in BU && OU.profile.urlId === BU.urlId ? OU : {
          status: "loading"
        },
        Mp = "loaded" === vp.status ? vp.profile : null,
        Kp = "loading" === vp.status ? null : (0, HU.b)(vp),
        Vp = null !== Mp && void 0 !== Mp && Mp.urlId ? (0, XU.g)({
          urlId: Mp.urlId,
          name: Mp.player.name
        }) : null;
      (0, DU.i)(Vp);
      const bp = null !== Mp && void 0 !== Mp && Mp.player.cosmetics.profileEffect ? fU.e[Mp.player.cosmetics.profileEffect] : void 0,
        Cp = null !== Mp && !JU && tU.getPlayerName().toLowerCase() === Mp.player.name.toLowerCase(),
        rp = (0, GU.b)(null === Mp || void 0 === Mp ? void 0 : Mp.player.name),
        Tp = Cp || Xp;
      kU.current = Mp;
      const fp = (0, EU.useCallback)((() => {
          if (!BU) return Promise.resolve(!1);
          CU.e.invalidate(BU);
          const UU = CU.e.get(tU, BU).then((pU => {
            const aU = wU.current;
            return aU && aU !== UU ? aU : eU.current === YU && (mU.current = !0, Up({
              status: "loaded",
              profile: pU,
              playerKey: YU
            }), !0)
          })).catch((pU => {
            console.error("Failed to refresh user profile", pU);
            const aU = wU.current;
            return !(!aU || aU === UU) && aU
          }));
          return wU.current = UU, UU
        }), [YU, tU]),
        Wp = (0, EU.useMemo)((() => uU(Mp)), [Mp]),
        qp = (0, LU.g)(tU, Tp ? LU.f : rp && null !== (UU = null === Mp || void 0 === Mp ? void 0 : Mp.urlId) && void 0 !== UU ? UU : null),
        lp = qp.refetch,
        Rp = (0, EU.useCallback)((UU => ("playDays" !== UU && "timePlayed" !== UU || lp(), fp())), [fp, lp]),
        Fp = NU(tU, null !== (pU = null === Mp || void 0 === Mp ? void 0 : Mp.player.name) && void 0 !== pU ? pU : null, Wp, Rp),
        Pp = pp(Tp),
        {
          isEditingName: Ip,
          startEditingName: Zp,
          stopEditingName: xp,
          onOwnNameChanged: zp
        } = Ba(YU, kU, Up, fp);
      ua(Mp, Cp, YU, tU, JU), (0, jU.c)((() => {
        Ip ? xp() : (0, TU.j)()
      }));
      const Bp = (0, EU.useRef)(!1);
      (0, EU.useEffect)((() => {
        Bp.current = (0, vU.f)(zU.state) || Bp.current && (0, DU.h)(zU.state)
      }), [zU.key]);
      const Yp = !(0, DU.d)(Vp, zU.pathname);
      (0, EU.useEffect)((() => {
        Bp.current && Mp && Cp && Yp && (Bp.current = !1, Zp(Mp))
      }), [Mp, Cp, Yp, YU, Zp]), (0, xU.k)(Cp ? Mp : null, tU, fp);
      const Np = (0, ZU.m)().version;
      (0, EU.useEffect)((() => {
        Np > 0 && Cp && fp()
      }), [Np]);
      const Lp = "loading" === vp.status && Xp,
        Gp = tU.getPlayerCosmetics(),
        Sp = (0, EU.useRef)(null);
      Sp.current = Lp ? Gp : null;
      const ip = Mp ? Mp.player.cosmetics : Gp,
        jp = hp(Mp, kU, yU, Sp),
        ep = (0, xa.c)("matchHistory"),
        Qp = (0, EU.useMemo)((() => BU && !JU ? (0, va.c)(tU, BU, Cp, ep) : null), [YU, tU, JU, Cp, ep]),
        tp = sp();
      return (0, PU.jsxs)("div", {
        className: qU()("PlayerProfile", cp, {
          PlayerProfilePortrait: lU,
          PlayerProfileShownAtOnce: !Dp
        }),
        children: [Kp && (0, PU.jsx)(dU.d, {
          meta: Kp
        }), (0, PU.jsx)(TU.d, {
          effect: bp && (0, PU.jsx)(bp, {}),
          children: Mp && !JU && !Cp && iU.featureFlags.useSocialFeatures && (0, PU.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, PU.jsx)(SU.b, {
              playerName: Mp.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === vp.status && !Lp && (0, PU.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, PU.jsx)(VU.c, {})
        }), ("notFound" === vp.status || "deleted" === vp.status || "failed" === vp.status) && (0, PU.jsx)(IU, {
          status: vp.status,
          shownName: null !== FU && void 0 !== FU ? FU : RU,
          onRetry: () => {
            Ep((UU => UU + 1))
          }
        }), (Mp || Lp) && (0, PU.jsxs)("div", {
          className: qU()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Ap
          }),
          children: [(0, PU.jsxs)("div", {
            ref: tp,
            className: "PlayerProfileLeft",
            children: [(Cp || !Mp) && (0, PU.jsx)(QU, {
              player: null !== (aU = null === Mp || void 0 === Mp ? void 0 : Mp.player) && void 0 !== aU ? aU : dp,
              isEditing: null !== Mp && Ip,
              onEdit: Mp ? () => {
                Zp(Mp)
              } : void 0,
              onClose: xp,
              onRenamed: zp
            }), Mp && !Cp && (0, PU.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, PU.jsx)(MU.c, {
                text: (0, KU.o)(Mp.player.ranks, Mp.player.name, Mp.player.nameColour),
                friendBadgeFor: rp ? Mp.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, PU.jsx)("div", {
              className: qU()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (WU = ip.back) && void 0 !== WU ? WU : "back_none")
              }),
              children: (0, PU.jsx)(bU.c, {
                ref: yU,
                loadingOutfit: ip,
                onReady: () => {
                  jp()
                }
              })
            }), (Cp || !Mp) && (0, PU.jsx)(gU, {
              previewRef: yU,
              isProfileLoading: !Mp,
              isPageReady: null !== Mp && Yp,
              onClosed: () => {
                fp()
              }
            })]
          }), (0, PU.jsx)(Za, {
            profile: Mp,
            isOwnProfile: Cp,
            userContext: tU,
            loginMode: Pp,
            ownPrivacy: Fp,
            friendsFeed: qp,
            ownAchievementsPlayer: Hp,
            refetchProfile: fp,
            matchHistorySource: Qp
          })]
        })]
      })
    }
  },
  11119: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => nU,
      f: () => KU,
      i: () => MU
    });
    aU(10988);
    var EU = aU(76),
      cU = aU(11103),
      XU = aU(1609),
      dU = aU(1897),
      HU = aU(2038),
      sU = aU(2018),
      hU = aU(1932),
      DU = aU(11080),
      vU = aU(11072),
      AU = aU(1455);

    function nU(UU) {
      let {
        clips: pU,
        saver: aU,
        goTo: dU,
        openFullList: sU
      } = UU;
      const {
        t: hU
      } = (0, XU.J)(), [DU, vU] = (0, EU.useState)(!1), nU = MU(pU);
      if (0 === nU.length) return null;
      const VU = nU.length > cU.d && !DU;
      return (0, AU.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, AU.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: hU("matchHistory:savedMatches")
        }), (0, AU.jsx)(KU, {
          clips: VU ? nU.slice(0, cU.d) : nU,
          saver: aU,
          goTo: dU
        }), VU && (0, AU.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === sU ? vU(!0) : sU()
          },
          ...(0, HU.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: hU("matchHistory:seeMore")
        })]
      })
    }

    function MU(UU) {
      const {
        removed: pU
      } = (0, DU.m)();
      return UU.filter((UU => !pU.has(UU.key)))
    }

    function KU(UU) {
      let {
        clips: pU,
        saver: aU,
        goTo: cU
      } = UU;
      const {
        t: nU,
        selectedLanguage: MU
      } = (0, XU.J)(), [KU, VU] = (0, EU.useState)(new Set), [bU] = (0, EU.useState)(Date.now), CU = (0, XU.s)(MU.code, "homePage:profileTimeAgo");
      async function rU(UU, pU) {
        const {
          clipId: aU
        } = pU;
        if (!0 !== await dU.NotificationProvider.showPromptPopup({
            title: "matchHistory:removeSavedConfirm",
            confirmText: "matchHistory:removeSaved",
            cancelText: "general:cancel",
            tone: "destructive"
          }).getResult()) return;
        VU((UU => new Set([...UU, aU])));
        const EU = await UU.remove(aU);
        VU((UU => {
          const pU = new Set(UU);
          return pU.delete(aU), pU
        })), EU ? (0, DU.e)(pU.key) : dU.NotificationProvider.showAlertPopup({
          title: "matchHistory:removeSavedFailed",
          confirmText: "general:ok"
        })
      }
      return (0, AU.jsx)("div", {
        className: "MatchHistoryRows",
        children: pU.map((UU => {
          const pU = (0, vU.u)(UU.game);
          return (0, AU.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, AU.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                cU((0, vU.G)(UU.key, UU.game))
              },
              ...(0, HU.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: UU.game
              }),
              children: [(0, AU.jsx)(hU.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, AU.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, AU.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === pU ? UU.game : nU(pU)
                }), (0, AU.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: nU("homePage:profileTimeAgo", {
                    time: (0, vU.J)(CU, UU.at, bU)
                  })
                })]
              }), (0, AU.jsx)("span", {
                className: "VisuallyHidden",
                children: nU("matchHistory:watch")
              })]
            }), null !== aU && (0, AU.jsx)(sU.K, {
              className: "SavedMatchRowRemove",
              ariaLabel: nU("matchHistory:removeSaved"),
              title: nU("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: KU.has(UU.clipId),
              onClick: () => {
                rU(aU, UU)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: UU.game
              },
              children: (0, AU.jsx)(hU.d, {
                name: "trash-can"
              })
            })]
          }, UU.clipId)
        }))
      })
    }
  },
  40027: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(7905),
      dU = aU(1609),
      HU = aU(1932),
      sU = aU(2018),
      hU = aU(2056),
      DU = aU(1897),
      vU = aU(5299),
      AU = aU(1651),
      nU = aU(1455);
    const MU = {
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

    function KU(UU) {
      let {
        platform: pU
      } = UU;
      const aU = "youtube" === pU;
      return (0, nU.jsxs)("span", {
        className: cU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: aU
        }),
        children: [aU && (0, nU.jsx)(vU.d, {
          variant: "white"
        }), !aU && (0, nU.jsx)(HU.d, {
          name: MU[pU].icon,
          kit: "brands"
        })]
      })
    }

    function VU(UU) {
      let {
        platform: pU,
        link: aU,
        editable: EU,
        userContext: cU,
        onLinksUpdated: vU
      } = UU;
      const {
        t: VU
      } = (0, dU.J)(), bU = MU[pU];
      if (!aU && !EU) return null;

      function CU() {
        var UU;
        if (!cU || !vU) return;
        DU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: bU.name
            }
          },
          prefixText: XU.A[pU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === aU || void 0 === aU ? void 0 : aU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: aU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await hU.e.setSocialLink(cU, pU, UU.value) : await hU.e.clearSocialLink(cU, pU), vU()
          } catch (aU) {
            console.error("Failed to update social link", aU), DU.NotificationProvider.showAlertPopup({
              title: aU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (aU) {
        const UU = `@${aU.handle}`;
        return (0, nU.jsxs)(AU.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": bU.color
          },
          href: aU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, nU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, nU.jsx)(KU, {
              platform: pU
            }), (0, nU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, nU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), EU && (0, nU.jsx)(AU.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, sU.bb)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), CU()
            },
            children: (0, nU.jsx)(HU.d, {
              name: "pen-to-square"
            })
          }), !EU && (0, nU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, nU.jsx)(HU.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, nU.jsxs)(AU.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": bU.color
        },
        ...(0, sU.bb)(),
        onClick: () => {
          CU()
        },
        children: [(0, nU.jsx)(KU, {
          platform: pU
        }), (0, nU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, nU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: bU.name
          }), (0, nU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: VU("homePage:profileSocialLinkAdd")
          })]
        }), (0, nU.jsx)(AU.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, nU.jsx)(HU.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function bU(UU) {
      let {
        socialLinks: pU,
        editable: aU = !1,
        userContext: EU,
        onLinksUpdated: cU
      } = UU;
      if (!aU && 0 === pU.length) return null;
      const dU = new Map(pU.map((UU => [UU.platform, UU]))),
        HU = aU ? XU.w : pU.map((UU => UU.platform));
      return (0, nU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, nU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: HU.map((UU => (0, nU.jsx)(VU, {
            platform: UU,
            link: dU.get(UU),
            editable: aU,
            userContext: EU,
            onLinksUpdated: cU
          }, UU)))
        })
      })
    }
  },
  10966: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => HU,
      g: () => hU
    });
    var EU = aU(76),
      cU = aU(2056),
      XU = aU(10973);

    function dU() {
      return aU.e(188).then((() => aU(44834)))
    }
    const HU = "own";

    function sU(UU, pU, aU) {
      return cU.e.setFriendsFeedPrivacy(UU, pU, aU)
    }

    function hU(UU, pU) {
      var aU;
      const [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(null), nU = (0, EU.useRef)({
        userContext: UU,
        target: pU
      });
      nU.current = {
        userContext: UU,
        target: pU
      };
      const MU = (0, EU.useRef)(0),
        KU = (0, EU.useCallback)(((UU, pU) => {
          const aU = () => nU.current.userContext === UU && nU.current.target === pU;
          if (!aU()) return Promise.resolve(!1);
          const EU = ++MU.current;
          return AU(null), cU.e.getFriendsFeed(UU, pU === HU ? null : pU).then((cU => {
            if (EU !== MU.current || !aU()) return !1;
            const XU = null === cU.ffEntries ? null : {
              entries: cU.ffEntries,
              players: cU.ffPlayers,
              isOwn: pU === HU,
              viewerName: UU.getPlayerName(),
              fetchedAt: Date.now()
            };
            return DU({
              userContext: UU,
              target: pU,
              feed: XU,
              privacy: cU.ffPrivacy
            }), AU(null), !0
          }), (cU => (console.error("Failed to get the friends feed", cU), EU === MU.current && aU() && AU({
            userContext: UU,
            target: pU
          }), !1)))
        }), []),
        VU = (0, EU.useCallback)((() => {
          MU.current++
        }), []),
        bU = (0, EU.useCallback)((() => null === pU ? Promise.resolve(!1) : KU(UU, pU)), [UU, pU, KU]),
        {
          picks: CU,
          setPick: rU
        } = (0, XU.c)(UU, pU, sU, bU, "Failed to set friends feed privacy");
      (0, EU.useEffect)((() => {
        if (null !== pU) return dU(), KU(UU, pU), VU
      }), [UU, pU, KU, VU]);
      const TU = (null === hU || void 0 === hU ? void 0 : hU.target) === pU && hU.userContext === UU ? hU : null,
        fU = (0, EU.useMemo)((() => null !== TU && void 0 !== TU && TU.privacy ? {
          ...TU.privacy,
          ...CU
        } : null), [TU, CU]);
      let WU = "waiting";
      return TU ? WU = "answered" : (null === vU || void 0 === vU ? void 0 : vU.target) === pU && vU.userContext === UU && (WU = "failed"), {
        feed: null !== (aU = null === TU || void 0 === TU ? void 0 : TU.feed) && void 0 !== aU ? aU : null,
        privacy: fU,
        answer: WU,
        setPrivacy: rU,
        refetch: bU
      }
    }
  },
  10973: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(76),
      cU = aU(1897);

    function XU(UU, pU, aU) {
      const EU = {
        ...UU
      };
      return EU[pU] = aU, EU
    }

    function dU(UU, pU, aU, dU, HU) {
      const [sU, hU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)(pU);
      DU !== pU && (vU(pU), hU(null));
      const AU = (0, EU.useRef)({}),
        nU = (0, EU.useRef)(0),
        MU = (0, EU.useRef)(null),
        KU = (0, EU.useRef)({}),
        VU = (0, EU.useRef)(!0);
      (0, EU.useEffect)((() => (VU.current = !0, () => {
        VU.current = !1
      })), []);
      const bU = (0, EU.useCallback)(((UU, pU, aU) => {
          hU((EU => {
            const cU = (null === EU || void 0 === EU ? void 0 : EU.userContext) === UU ? EU.bySection : {};
            return {
              userContext: UU,
              bySection: XU(cU, pU, aU)
            }
          }))
        }), []),
        CU = (0, EU.useCallback)(((pU, EU) => {
          var sU;
          const hU = ++nU.current;
          AU.current[pU] = hU, bU(UU, pU, EU);
          const DU = () => AU.current[pU] === hU,
            vU = () => {
              var aU;
              return (null === (aU = MU.current) || void 0 === aU ? void 0 : aU.userContext) === UU ? MU.current.bySection[pU] : void 0
            };
          KU.current[pU] = (null !== (sU = KU.current[pU]) && void 0 !== sU ? sU : Promise.resolve()).then((() => aU(UU, pU, EU))).then((() => {
            var aU;
            const cU = (null === (aU = MU.current) || void 0 === aU ? void 0 : aU.userContext) === UU ? MU.current.bySection : {};
            MU.current = {
              userContext: UU,
              bySection: XU(cU, pU, EU)
            }, DU() && dU(pU)
          }), (aU => {
            if (console.error(HU, pU, aU), DU()) {
              if (VU.current) {
                bU(UU, pU, vU());
                const EU = null === aU || void 0 === aU ? void 0 : aU.errorMessageForUser;
                cU.NotificationProvider.showAlertPopup({
                  title: null !== EU && void 0 !== EU ? EU : "general:error",
                  confirmText: "general:ok"
                })
              }
              dU(pU).then((aU => {
                aU && VU.current && DU() && bU(UU, pU, void 0)
              }))
            }
          }))
        }), [UU, aU, dU, HU, bU]);
      return {
        picks: (0, EU.useMemo)((() => {
          const pU = {},
            aU = (null === sU || void 0 === sU ? void 0 : sU.userContext) === UU ? sU.bySection : {};
          for (const UU of Object.keys(aU)) {
            const EU = aU[UU];
            void 0 !== EU && (pU[UU] = EU)
          }
          return pU
        }), [sU, UU]),
        setPick: CU
      }
    }
  },
  40021: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => dU
    });
    var EU = aU(2760),
      cU = aU(2056);
    const XU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(UU, pU) {
        UU !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = UU;
        for (const [EU, cU] of pU) this.pending.set(EU, cU);
        if (null !== this.timer) return;
        const aU = this.lastSentAt + 1100 - Date.now();
        aU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const pU = Array.from(this.pending, (UU => {
          let [pU, aU] = UU;
          return {
            rX: pU,
            TX: aU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aU = ++this.sends;
        for (const {
            rX: cU
          }
          of pU) this.latestSend.set(cU, aU);
        const EU = UU => {
            for (const {
                rX: EU
              }
              of pU) this.latestSend.get(EU) === aU && (UU ? this.unsaved.delete(EU) : this.unsaved.set(EU, aU))
          },
          XU = this.heldWaiters;
        this.heldWaiters = [];
        const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
          HU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HU, dU]).then((UU => {
          let [pU, aU] = UU;
          return this.sendsInFlight--, pU && aU
        })), this.inFlight.then((UU => {
          for (const pU of XU) pU(UU)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(UU) {
        return [...this.unsaved.values()].some((pU => pU > UU))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function dU() {
      const UU = XU.sendCount;
      return {
        whenSaved: async () => {
          const pU = await XU.whenSaved();
          return XU.failedSince(UU) ? "failed" : pU ? "saved" : "unsaved"
        }
      }
    }

    function HU(UU, pU) {
      for (const [aU, EU] of pU) UU.setPlayerCosmetics(aU, EU);
      if (null === EU.gameBridge.latest("connectedGame").websocketUrl) XU.save(UU, pU);
      else
        for (const [aU, cU] of pU) EU.gameBridge.send("updateMyCosmetic", {
          rX: aU,
          TX: cU
        })
    }
  },
  40018: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => CU,
      d: () => hU,
      f: () => KU,
      i: () => MU
    });
    var EU = aU(434),
      cU = aU(1641),
      XU = aU(1577),
      dU = aU(1484),
      HU = aU(2476);
    const sU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function hU(UU) {
      return sU[UU]
    }

    function DU(UU) {
      return (0, HU.b)(UU) ? "outdated" : UU instanceof EU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function vU(UU, pU, aU) {
      return (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${XU.clientSideServerUrls.indexUrl}${pU}`, aU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", pU, UU), {
        outcome: "failed",
        failure: DU(UU)
      })))
    }

    function AU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function nU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function MU(UU) {
      const pU = await vU(UU, "/index/name/random", {});
      return AU(pU) ? pU : "err" in pU ? nU(pU.err) : (UU.setPlayerName(pU.name), {
        outcome: "changed",
        name: pU.name
      })
    }
    async function KU(UU, pU) {
      const aU = await vU(UU, "/index/name/update", {
        name: pU
      });
      return AU(aU) ? aU : "err" in aU ? nU(aU.err) : aU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(pU), {
        outcome: "changed",
        name: pU
      })
    }

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EU = 1 === pU ? 1 : 10 ** (pU - 1),
        XU = String(EU + Math.floor(aU() * (10 ** pU - EU)));
      return `${UU.slice(0,cU.g-pU)}${XU}`
    }
    const bU = [1, 2, 3, 4];
    async function CU(UU, pU) {
      const aU = await KU(UU, pU);
      if ("taken" !== aU.outcome) return aU;
      for (const EU of bU) {
        const aU = VU(pU, EU),
          cU = await KU(UU, aU);
        if ("taken" !== cU.outcome) return cU
      }
      return {
        outcome: "taken"
      }
    }
  },
  10960: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      h: () => cU,
      j: () => XU
    });
    const EU = 50,
      cU = ["gameAndTime", "gameOnly", "hidden"],
      XU = ["shown", "hidden"]
  },
  10845: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);