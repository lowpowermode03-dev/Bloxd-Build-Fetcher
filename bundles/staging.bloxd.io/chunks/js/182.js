export const id = 182;
export const ids = [182];
export const modules = {
  10844: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      g: () => rK
    });
    var pK = iK(5766),
      aK = iK(4844),
      AK = iK(5948),
      XK = iK(1368);

    function VK(KK) {
      let {
        item: wK
      } = KK;
      if ("giftVoucher" === wK.kind) {
        const KK = (0, pK.d)(wK.pack);
        return null === KK ? null : (0, XK.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: KK,
          alt: "",
          draggable: !1
        })
      }
      const iK = function(KK) {
        switch (KK.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: KK.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: KK.currency, amount: KK.amount
            };
          default:
            return null
        }
      }(wK);
      return null === iK ? null : (0, XK.jsx)(AK.b, {
        reward: iK
      })
    }

    function rK(KK, wK) {
      switch (KK.kind) {
        case "giftVoucher":
          return {
            title: (0, aK.k)(KK.pack), detail: wK("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: wK("metaInventory:xpBoostTitle", {
              multiplier: KK.multiplier
            }), detail: wK("metaInventory:xpBoostDetail", {
              minutes: KK.minutes
            })
          };
        case "gameGold":
          return {
            title: wK(`metaInventory:goldTitle_${KK.currency}`, {
              amount: KK.amount
            }), detail: wK(`metaInventory:goldArrives_${KK.currency}`)
          }
      }
    }
  },
  10846: (KK, wK, iK) => {
    function pK(KK) {
      switch (KK.kind) {
        case "giftVoucher":
          return `voucher:${KK.pack}`;
        case "xpBoost":
          return `boost:${KK.multiplier}:${KK.minutes}`;
        case "gameGold":
          return `gold:${KK.currency}:${KK.amount}`
      }
    }

    function aK(KK) {
      const wK = new Map;
      for (const aK of KK) {
        var iK;
        const KK = pK(aK);
        wK.set(KK, [...null !== (iK = wK.get(KK)) && void 0 !== iK ? iK : [], aK])
      }
      return [...wK.entries()].map((KK => {
        let [wK, iK] = KK;
        return {
          key: wK,
          items: [...iK].sort(((KK, wK) => {
            var iK, pK;
            return (null !== (iK = KK.expiresAt) && void 0 !== iK ? iK : 1 / 0) - (null !== (pK = wK.expiresAt) && void 0 !== pK ? pK : 1 / 0) || KK.createdAt - wK.createdAt
          }))
        }
      }))
    }
    iK.d(wK, {
      b: () => aK
    })
  },
  39489: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => sK
    });
    var pK = iK(59),
      aK = iK(1561),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(39492),
      rK = iK(1397),
      QK = iK(1974),
      WK = iK(2337),
      UK = iK(1884),
      vK = iK(1368);

    function sK(KK) {
      var wK;
      let {
        onRenamed: iK,
        passEscape: sK = !1,
        autoFocus: jK = !1
      } = KK;
      const {
        t: tK
      } = (0, AK.C)(), {
        userContext: RK
      } = (0, rK.c)(), [cK, PK] = (0, pK.useState)(null !== (wK = RK.getPlayerName()) && void 0 !== wK ? wK : ""), [uK, YK] = (0, pK.useState)(null), [qK, gK] = (0, pK.useState)(!1), IK = (0, pK.useRef)(null), LK = (0, pK.useRef)(iK);
      LK.current = iK;
      const HK = (0, pK.useRef)(!0);

      function hK(KK) {
        KK !== cK && ((0, aK.l)(KK) ? (KK = (0, aK.p)(KK), YK(tK("homePage:nameCharacters"))) : YK(null), IK.current && (IK.current.value = KK), PK(KK))
      }
      return (0, pK.useEffect)((() => (HK.current = !0, () => {
        HK.current = !1
      })), []), (0, pK.useEffect)((() => {
        var KK;
        PK(null !== (KK = RK.getPlayerName()) && void 0 !== KK ? KK : "")
      }), [RK]), (0, pK.useEffect)((() => {
        const KK = IK.current;
        jK && KK && (KK.focus(), KK.setSelectionRange(KK.value.length, KK.value.length))
      }), []), (0, vK.jsxs)(vK.Fragment, {
        children: [(0, vK.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, vK.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [XK.featureFlags.canChangeName && (0, vK.jsx)(WK.d, {
              className: "EnterName",
              placeholderText: tK("homePage:enterName"),
              maxLength: aK.h,
              defaultValue: cK,
              onValueChange: KK => {
                hK(KK)
              },
              forcedText: qK || !XK.featureFlags.canChangeName ? cK : null,
              blurOnEnter: !0,
              passEscape: sK,
              domRef: IK
            }), (0, vK.jsx)(QK.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                hK((0, aK.d)())
              },
              children: (0, vK.jsx)(UK.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !XK.featureFlags.canChangeName && (0, vK.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, aK.c)(cK, !XK.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, vK.jsx)(QK.f, {
            className: "ChooseNameButton",
            disabled: qK || cK === RK.getPlayerName(),
            onClick: () => {
              cK.length < aK.j ? YK(tK("homePage:changeNameMinLengthError", {
                length: aK.j
              })) : cK.length > aK.h ? YK(tK("homePage:changeNameMaxLengthError", {
                length: aK.h
              })) : (gK(!0), YK(null), (0, VK.g)(RK, cK).then((KK => {
                var wK;
                "changed" === KK.outcome && (null === (wK = LK.current) || void 0 === wK || wK.call(LK, KK.name));
                HK.current && (gK(!1), "taken" === KK.outcome ? YK(tK("homePage:nameTaken")) : "refused" === KK.outcome ? YK(KK.message) : "failed" === KK.outcome && YK(tK((0, VK.f)(KK.failure))))
              })))
            },
            children: tK("general:choose")
          })]
        }), uK && (0, vK.jsx)("div", {
          className: "ChooseAccNameError",
          children: uK
        })]
      })
    }
  },
  39499: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK,
      e: () => WK
    });
    var pK = iK(1496),
      aK = iK(96),
      AK = iK(7917),
      XK = iK(1397),
      VK = iK(1974),
      rK = iK(1884),
      QK = iK(1368);

    function WK(KK) {
      return aK.featureFlags.useLogin && (null !== KK.loggedInInfo || KK.isLoggedIn())
    }

    function UK(KK) {
      let {
        className: wK
      } = KK;
      const {
        t: iK
      } = (0, pK.C)(), {
        userContext: aK
      } = (0, XK.c)();
      return WK(aK) ? (0, QK.jsxs)(VK.R, {
        onClick: () => {
          (0, AK.c)(aK.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: aK.type
        },
        className: wK,
        children: [(0, QK.jsx)(rK.b, {
          name: "right-from-bracket"
        }), iK("auth:signOut")]
      }) : null
    }
  },
  39483: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => qi
    });
    var pK = iK(59),
      aK = iK(2037),
      AK = iK(718),
      XK = iK(2145),
      VK = iK(5269),
      rK = iK(5255),
      QK = iK(1388),
      WK = iK(2143),
      UK = iK(5273),
      vK = iK(8039),
      sK = iK(1397),
      jK = iK(2713),
      tK = iK(710),
      RK = iK(1988),
      cK = iK(3778),
      PK = iK(3822),
      uK = iK(7949),
      YK = iK(8293),
      qK = iK(3423),
      gK = iK(1340),
      IK = iK.n(gK),
      LK = iK(1496),
      HK = iK(1884),
      hK = iK(1974),
      NK = iK(1368);

    function bK(KK) {
      let {
        status: wK,
        shownName: iK,
        onRetry: pK
      } = KK;
      const {
        t: aK
      } = (0, LK.C)();
      return (0, NK.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, NK.jsx)(HK.b, {
          name: "face-dizzy"
        }), (0, NK.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === wK ? aK("socialBar:playerNotFound", {
            playerName: iK
          }) : aK("playerProfile:loadFailed")
        }), "failed" === wK && (0, NK.jsx)(hK.f, {
          onClick: pK,
          children: aK("general:tryAgain")
        })]
      })
    }
    var CK = iK(11062),
      DK = iK(7717),
      JK = iK(2018),
      MK = iK(10942);

    function OK(KK, wK, iK) {
      return JK.e.setProfileVisibility(KK, wK, iK)
    }
    var dK = iK(10938),
      fK = iK(2789),
      eK = iK(7234),
      oK = iK(96),
      FK = iK(7725),
      ZK = iK(39489);

    function xK(KK) {
      let {
        player: wK,
        isEditing: iK,
        onEdit: pK,
        onClose: aK,
        onRenamed: AK
      } = KK;
      const {
        t: XK
      } = (0, LK.C)();
      if (iK) return (0, NK.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, NK.jsx)(ZK.c, {
          onRenamed: AK,
          passEscape: !0,
          autoFocus: !0
        }), (0, NK.jsx)(hK._, {
          className: "PlayerProfileNameEditorCancel",
          onClick: aK,
          children: XK("general:cancel")
        })]
      });
      const VK = (0, NK.jsx)(jK.b, {
          text: (0, tK.s)(wK.ranks, wK.name, wK.nameColour),
          breakNamesAtGaps: !0
        }),
        rK = (0, NK.jsx)(HK.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return pK ? (0, NK.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: XK("playerProfile:changeName"),
        onClick: pK,
        children: [VK, rK]
      }) : (0, NK.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [VK, rK]
      })
    }
    var yK = iK(1342),
      zK = iK(4860),
      SK = iK(39494),
      mK = iK(2219);
    const TK = 3e3;

    function GK(KK) {
      let {
        previewRef: wK,
        isProfileLoading: iK,
        isPageReady: aK,
        onClosed: AK
      } = KK;
      const {
        t: XK
      } = (0, LK.C)(), {
        userContext: VK
      } = (0, sK.c)(), rK = (0, yK.l)(), QK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        var KK;
        const iK = QK.current;
        !rK && iK && (QK.current = null, null !== (KK = wK.current) && void 0 !== KK && KK.isReady() && wK.current.setAllCosmetics(VK.getPlayerCosmetics()), iK.whenSaved().then((KK => {
          "saved" === KK ? AK() : "failed" === KK && mK.i.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [rK]);
      const WK = () => {
          QK.current = (0, SK.f)(), (0, zK.b)("profile")
        },
        UK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => {
        rK && (UK.current = null)
      }), [rK]), (0, pK.useEffect)((() => {
        if (!aK || null === UK.current) return;
        const KK = setTimeout((() => {
          var KK;
          const wK = performance.now() - (null !== (KK = UK.current) && void 0 !== KK ? KK : -1 / 0);
          UK.current = null, wK <= TK && WK()
        }), 0);
        return () => {
          clearTimeout(KK)
        }
      }), [aK]), (0, NK.jsxs)(hK.f, {
        className: IK()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: iK
        }),
        onClick: () => {
          aK ? WK() : UK.current = performance.now()
        },
        children: [(0, NK.jsx)(HK.b, {
          name: "shirt"
        }), XK("general:customize")]
      })
    }
    var EK = iK(2962),
      kK = iK(3113),
      lK = iK(39499),
      nK = iK(1574);

    function BK(KK) {
      let {
        mode: wK
      } = KK;
      const {
        t: iK
      } = (0, LK.C)(), [aK, AK] = (0, pK.useState)(!1);
      return "prominent" === wK ? (0, NK.jsxs)(nK.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, NK.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, NK.jsx)(HK.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), iK("socialBar:logInToSaveProgress")]
        }), (0, NK.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: iK("savePrompt:popupBodyNoMinutes")
        }), (0, NK.jsx)(kK.d, {
          showProgressUpdateMessage: !0
        }), (0, NK.jsx)(lK.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, NK.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, NK.jsxs)(nK.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": aK,
          onClick: () => {
            AK(!aK)
          },
          children: [(0, NK.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, NK.jsx)(HK.b, {
              name: "user"
            })
          }), (0, NK.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, NK.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: iK("homePage:account")
            }), (0, NK.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: iK("quietSignOutOnly" === wK ? "auth:signOut" : oK.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, NK.jsx)(HK.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), aK && (0, NK.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== wK && (0, NK.jsx)(kK.d, {
            showProgressUpdateMessage: !0
          }), (0, NK.jsx)(lK.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var Kw = iK(1146),
      ww = iK(2812);
    const iw = "--profile-name-size",
      pw = "PlayerProfileNameOwnRow";

    function aw() {
      const KK = (0, pK.useRef)(null);
      return (0, pK.useLayoutEffect)((() => {
        const wK = KK.current;
        if (!wK) return;
        const iK = () => {
          ! function(KK) {
            var wK;
            KK.style.removeProperty(iw), KK.classList.remove(pw);
            const iK = KK.querySelector(".PlayerProfileName"),
              pK = null === iK || void 0 === iK ? void 0 : iK.querySelector(".TextFromServerEntityName"),
              aK = KK.querySelector(".PlayerProfileModel");
            if (!iK || !pK || !aK || 0 === aK.offsetWidth || !(0, Kw.d)(QK.f)) return;
            const AK = parseFloat(getComputedStyle(iK).fontSize),
              XK = KK.clientWidth;
            iK.style.width = "max-content", iK.style.maxWidth = "none";
            const VK = Math.max(0, iK.getBoundingClientRect().width - pK.getBoundingClientRect().width);
            iK.style.removeProperty("width"), iK.style.removeProperty("max-width");
            const {
              fontPx: rK,
              ownRow: WK
            } = (0, ww.e)(null !== (wK = pK.textContent) && void 0 !== wK ? wK : "", {
              besidePx: XK - aK.offsetWidth - parseFloat(getComputedStyle(KK).columnGap),
              rowPx: XK,
              extraEm: VK / AK,
              letterSpacingPx: parseFloat(getComputedStyle(pK).letterSpacing) || 0,
              maxFontPx: AK
            });
            rK < AK && KK.style.setProperty(iw, `${rK}px`), KK.classList.toggle(pw, WK)
          }(wK)
        };
        iK(), window.addEventListener("resize", iK);
        const pK = wK.querySelector(".PlayerProfileModel"),
          aK = pK && "undefined" !== typeof ResizeObserver ? new ResizeObserver(iK) : null;
        return pK && (null === aK || void 0 === aK || aK.observe(pK)), () => {
          window.removeEventListener("resize", iK), null === aK || void 0 === aK || aK.disconnect()
        }
      })), KK
    }
    var Aw = iK(407),
      Xw = iK(146);
    const Vw = (0, iK(5217).c)() ? {
      Loader: (0, pK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(321), iK.e(352), iK.e(213)]).then((() => iK(44979))))),
      prefetch: (KK, wK) => {
        iK.e(320).then((() => iK(42552))).then((iK => {
          iK.prefetchPlayerAchievements(KK, wK)
        })).catch((KK => {
          console.warn("Failed to prefetch a profile's achievements", KK)
        }))
      }
    } : null;
    var rw = iK(7628);
    iK(10836);
    var Qw = iK(2029),
      Ww = iK(7349),
      Uw = iK(10844),
      vw = iK(10846),
      sw = iK(8301),
      jw = iK(5360);
    const tw = 6;

    function Rw() {
      const {
        t: KK
      } = (0, LK.C)(), {
        userContext: wK
      } = (0, sK.c)(), iK = (0, jw.A)(wK);
      if (null === iK || 0 === iK.items.length) return null;
      const pK = (0, vw.b)(iK.items),
        aK = function(KK) {
          return KK.items.filter((KK => KK.isNew)).length
        }(iK) > 0;
      return (0, NK.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, NK.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, NK.jsx)(Ww.d, {}), KK("metaInventory:title")]
        }), (0, NK.jsxs)(Qw.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: sw.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, NK.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: pK.slice(0, tw).map((KK => (0, NK.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, NK.jsx)(Uw.c, {
                item: KK.items[0]
              }), KK.items.length > 1 && (0, NK.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", KK.items.length]
              })]
            }, KK.key)))
          }), (0, NK.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [aK && (0, NK.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: KK("metaInventory:new")
            }), KK("metaInventory:seeAll"), (0, NK.jsx)(HK.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function Pw(KK) {
      let {
        icon: wK,
        label: iK,
        value: pK,
        tone: aK
      } = KK;
      return (0, NK.jsxs)(nK.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${aK}`,
        children: [(0, NK.jsx)(HK.b, {
          name: wK,
          className: "PlayerProfileStatIcon"
        }), (0, NK.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, NK.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: iK
          }), (0, NK.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: pK
          })]
        })]
      })
    }
    var uw = iK(5929);

    function Yw(KK) {
      var wK;
      let {
        profile: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, LK.C)();
      let AK = pK("homePage:profileUnknown");
      if (iK.lastOnline) {
        const KK = (0, LK.m)(aK.code, "homePage:profileTimeAgo");
        AK = pK("homePage:profileTimeAgo", {
          time: (0, Xw.T)(KK, iK.lastOnline, Date.now())
        })
      }
      let XK = pK("homePage:profileUnknown");
      iK.accountCreatedAt && (XK = new Date(iK.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const VK = null !== (wK = iK.matchesPlayed) && void 0 !== wK ? wK : 0;
      return (0, NK.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== iK.timePlayedHidden && (0, NK.jsx)(Pw, {
          tone: "indigo",
          icon: "hourglass",
          label: pK("homePage:profileTimePlayed"),
          value: (0, uw.c)(iK.totalPlayMinutes)
        }), (0, NK.jsx)(Pw, {
          tone: "teal",
          icon: "wifi",
          label: pK("homePage:profileLastOnline"),
          value: AK
        }), (0, NK.jsx)(Pw, {
          tone: "pink",
          icon: "calendar",
          label: pK("homePage:profileJoined"),
          value: XK
        }), VK > 0 && (0, NK.jsx)(Pw, {
          tone: "orange",
          icon: "swords",
          label: pK("homePage:profileMatchesPlayed"),
          value: VK.toLocaleString()
        })]
      })
    }
    var qw = iK(7142);

    function gw(KK) {
      let {
        releasedGames: wK
      } = KK;
      const {
        t: iK
      } = (0, LK.C)();
      return (0, NK.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, NK.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: iK("homePage:profileReleasedGames")
        }), 0 === wK.length && (0, NK.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: iK("homePage:profileNoReleasedGames")
        }), wK.length > 0 && (0, NK.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: wK.map((KK => (0, NK.jsx)(qw.i, {
            source: {
              type: "preview",
              preview: KK
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, KK.schematicId)))
        })]
      })
    }
    var Iw = iK(39504),
      Lw = iK(7633);
    var Hw = iK(6021),
      hw = iK(1862),
      Nw = iK(7720),
      bw = iK(7722);

    function Cw(KK, wK, iK) {
      const pK = [];
      for (let aK = iK - (0, Lw.u)(iK); aK + Lw.c > wK; aK -= Lw.c) {
        const AK = [];
        for (let pK = aK; pK < aK + Lw.c; pK++) AK.push(pK < wK || pK > iK ? null : {
          day: pK,
          played: KK.has(pK)
        });
        pK.push({
          start: aK,
          days: AK
        })
      }
      return pK
    }
    const Dw = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Jw(KK) {
      return KK instanceof HTMLElement && void 0 !== KK.dataset.day ? {
        element: KK,
        day: Number(KK.dataset.day)
      } : null
    }
    const Mw = (0, pK.memo)((function(KK) {
        var wK, iK, aK, AK;
        let {
          playDays: XK,
          hidden: VK,
          extraPlayedDay: rK,
          visibility: QK,
          onVisibilityChange: WK,
          userContext: UK,
          ownStreak: vK,
          streakSaveWaitMs: sK,
          lastInGameDays: jK,
          onStreakSaved: tK
        } = KK;
        const {
          t: RK,
          selectedLanguage: cK
        } = (0, LK.C)(), [PK, uK] = (0, pK.useState)("last12Months"), [YK, qK] = (0, pK.useState)(null), [gK, HK] = (0, pK.useState)(null), {
          played: hK,
          lastDay: bK
        } = (0, pK.useMemo)((() => {
          const KK = new Set((0, Lw.t)(XK));
          return null !== rK && KK.add(rK), {
            played: KK,
            lastDay: Math.max((0, Lw.q)(), ...KK)
          }
        }), [XK, rK]), CK = (0, pK.useMemo)((() => new Set(null === vK || void 0 === vK ? void 0 : vK.savedPlayDays)), [null === vK || void 0 === vK ? void 0 : vK.savedPlayDays]), JK = (0, pK.useMemo)((() => new Set(null === vK || void 0 === vK ? void 0 : vK.frozenPlayDays)), [null === vK || void 0 === vK ? void 0 : vK.frozenPlayDays]), MK = null !== (wK = null === vK || void 0 === vK ? void 0 : vK.streakSavePrice) && void 0 !== wK ? wK : null, OK = null !== (iK = null === vK || void 0 === vK ? void 0 : vK.streakFreezePrice) && void 0 !== iK ? iK : null, dK = null !== MK, fK = (0, pK.useMemo)((() => {
          if (!dK) return null;
          const KK = function(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let pK = wK - 1; pK >= wK - iK; pK--)
              if (!KK.has(pK)) return KK.has(pK - 1) ? pK : null;
            return null
          }(new Set((0, Lw.t)(XK)), bK);
          return null !== KK && null !== jK && KK >= jK.first && KK <= jK.last ? null : KK
        }), [dK, XK, bK, jK]), eK = null !== fK || null !== OK, [oK, FK] = (0, pK.useState)(0), ZK = (0, pK.useMemo)((() => {
          var KK;
          const wK = null === jK ? null : null !== (KK = jK.endedAt) && void 0 !== KK ? KK : Date.now(),
            iK = Math.max(Date.now() + sK, null === wK ? 0 : wK + 3e5);
          return iK > Date.now() ? iK : null
        }), [sK, jK, XK, oK]);
        (0, pK.useEffect)((() => {
          if (null === ZK || !eK) return;
          const KK = setTimeout((() => {
            tK().finally((() => {
              FK((KK => KK + 1))
            }))
          }), ZK - Date.now());
          return () => {
            clearTimeout(KK)
          }
        }), [ZK, eK, tK]);
        const xK = (0, pK.useCallback)(((KK, wK) => {
            HK(null === KK ? null : {
              refusal: KK,
              day: wK
            })
          }), []),
          [yK, zK] = (0, pK.useState)(null),
          SK = null === gK || null === fK || gK.day !== fK && "dayChanged" !== gK.refusal || "inGame" === gK.refusal && null === ZK ? null : gK.refusal,
          mK = (0, Lw.w)(bK),
          {
            weeks: TK,
            daysPlayed: GK,
            streak: EK
          } = (0, pK.useMemo)((() => {
            const {
              first: KK,
              last: wK
            } = (0, Lw.o)(PK, bK);
            let iK = 0;
            for (const pK of hK) pK >= KK && pK <= wK && !JK.has(pK) && iK++;
            return {
              weeks: Cw(hK, KK, wK),
              daysPlayed: iK,
              streak: (0, Lw.k)(hK, bK)
            }
          }), [hK, bK, PK, JK]),
          kK = (0, pK.useMemo)((() => {
            const KK = [{
              value: "last12Months",
              label: RK("homePage:profileDaysPlayedLast12Months")
            }];
            for (let wK = mK; wK >= Lw.g; wK--) KK.push({
              value: String(wK),
              label: String(wK)
            });
            return KK
          }), [mK, RK]),
          lK = (0, pK.useMemo)((() => new Intl.DateTimeFormat(cK.code, {
            month: "short",
            timeZone: "UTC"
          })), [cK.code]),
          BK = (0, pK.useMemo)((() => Lw.A.map((KK => ({
            value: KK,
            label: RK(Dw[KK])
          })))), [RK]),
          Kw = (0, pK.useCallback)((KK => {
            if ("mouse" !== KK.pointerType) return;
            const wK = Jw(KK.target),
              iK = KK.target === KK.currentTarget || KK.target instanceof HTMLElement && KK.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === wK && iK || qK(wK)
          }), []),
          ww = (0, pK.useCallback)((KK => {
            "mouse" === KK.pointerType && qK(null)
          }), []),
          iw = (0, pK.useCallback)((KK => {
            qK(Jw(KK.target))
          }), []),
          pw = (0, pK.useCallback)((() => {
            qK(null)
          }), []);
        return (0, NK.jsxs)(nK.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [VK && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: RK("homePage:profileDaysPlayed")
            }), (0, NK.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: RK("homePage:profileDaysPlayedHidden")
            })]
          }), !VK && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, NK.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === GK ? RK("homePage:profileDaysPlayedCountOne") : RK("homePage:profileDaysPlayedCount", {
                  count: GK.toLocaleString(cK.code)
                })
              }), EK > 0 && (0, NK.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: RK("homePage:profileDaysPlayedStreak", {
                  count: EK.toLocaleString(cK.code)
                })
              }), (null !== MK || null !== OK) && (0, NK.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== fK && null !== MK && (0, NK.jsx)(bw.d, {
                  day: fK,
                  today: bK,
                  played: hK,
                  price: MK,
                  disabled: null !== ZK,
                  userContext: UK,
                  onSaved: tK,
                  onError: xK
                }), null !== OK && (0, NK.jsx)(DK.d, {
                  held: null !== (aK = null === vK || void 0 === vK ? void 0 : vK.streakFreezes) && void 0 !== aK ? aK : 0,
                  price: OK,
                  disabled: null !== ZK,
                  userContext: UK,
                  onBought: tK,
                  onError: zK
                })]
              }), (0, NK.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, NK.jsx)(Hw.d, {
                  options: kK,
                  value: null !== (AK = kK.find((KK => KK.value === String(PK)))) && void 0 !== AK ? AK : kK[0],
                  onChange: KK => {
                    qK(null), uK("last12Months" === KK.value ? "last12Months" : Number(KK.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== QK && (0, NK.jsx)(Hw.d, {
                  options: BK,
                  value: QK,
                  label: RK("homePage:profileVisibility"),
                  onChange: KK => {
                    KK.value !== QK && WK(KK.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, NK.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: Kw,
              onPointerLeave: ww,
              onClick: iw,
              children: TK.map((KK => {
                let {
                  start: wK,
                  days: iK
                } = KK;
                const pK = function(KK) {
                  for (const wK of KK)
                    if (null !== wK && 1 === new Date(wK.day * Xw.d).getUTCDate()) return wK.day;
                  return null
                }(iK);
                return (0, NK.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, NK.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === pK ? null : lK.format(pK * Xw.d)
                  }), iK.map(((KK, wK) => (0, NK.jsx)("div", {
                    className: IK()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === KK || void 0 === KK ? void 0 : KK.played,
                      PlayerProfilePlayGraphSaved: null !== KK && CK.has(KK.day),
                      PlayerProfilePlayGraphFrozen: null !== KK && JK.has(KK.day),
                      PlayerProfilePlayGraphOutside: null === KK,
                      PlayerProfilePlayGraphShown: null !== KK && KK.day === (null === YK || void 0 === YK ? void 0 : YK.day)
                    }),
                    "data-day": null === KK ? void 0 : KK.day
                  }, wK)))]
                }, wK)
              }))
            }), null !== YK && (0, NK.jsx)(hw.e, {
              reference: YK.element,
              placement: "top",
              className: "",
              onPressOutside: pw,
              children: JK.has(YK.day) ? RK("streakSave:frozenDay", {
                day: (0, Nw.c)(cK.code, YK.day)
              }) : CK.has(YK.day) ? RK("streakSave:savedDay", {
                day: (0, Nw.c)(cK.code, YK.day)
              }) : (0, Nw.c)(cK.code, YK.day)
            }), null !== SK && (0, NK.jsx)(bw.f, {
              refusal: SK
            }), null === SK && null !== yK && (0, NK.jsx)(bw.f, {
              refusal: yK
            }), null === SK && null === yK && eK && null !== ZK && (0, NK.jsx)(bw.h, {})]
          })]
        })
      })),
      Ow = {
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
      dw = (Object.keys(Ow), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function fw(KK) {
      if ("string" !== typeof KK) return null;
      const wK = KK.indexOf(":"),
        iK = KK.slice(0, wK),
        pK = KK.slice(wK + 1);
      return wK <= 0 || ! function(KK) {
        return "string" === typeof KK && Object.prototype.hasOwnProperty.call(Ow, KK)
      }(iK) || ! function(KK) {
        return "string" === typeof KK && dw.test(KK)
      }(pK) ? null : {
        family: iK,
        month: pK
      }
    }

    function ew(KK) {
      return null !== fw(KK)
    }

    function ow(KK) {
      return Ow[fw(KK).family]
    }

    function Fw(KK) {
      const [wK, iK] = KK.split("-").map(Number);
      return Date.UTC(wK, iK - 1, 1)
    }
    var Zw = iK(1854),
      xw = iK(5755),
      yw = iK(1606);
    const zw = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Sw() {
      const {
        t: KK,
        selectedLanguage: wK
      } = (0, LK.C)(), iK = (0, pK.useMemo)((() => new Intl.DateTimeFormat(wK.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [wK.code]);
      return wK => {
        const {
          month: pK
        } = fw(wK);
        return KK(ow(wK).nameKey, {
          month: iK.format(Fw(pK))
        })
      }
    }

    function mw(KK) {
      var wK;
      let {
        profileTags: iK
      } = KK;
      const {
        t: pK
      } = (0, LK.C)(), aK = Sw(), AK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.tags.filter(ew)) && void 0 !== wK ? wK : [];
      return iK && 0 !== AK.length ? (0, NK.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, NK.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: pK("homePage:profileTagsTitle")
        }), (0, NK.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: AK.map((KK => {
            const wK = aK(KK);
            return (0, NK.jsx)("button", {
              type: "button",
              className: IK()("PlayerProfileTag", zw[ow(KK).rarity]),
              onClick: () => {
                var wK;
                Zw.NotificationProvider.showCustomPopup({
                  body: (0, NK.jsx)(Gw, {
                    tag: KK,
                    holders: iK.holders[KK],
                    detail: null === (wK = iK.details) || void 0 === wK ? void 0 : wK[KK]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: wK
            }, KK)
          }))
        })]
      }) : null
    }
    const Tw = {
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

    function Gw(KK) {
      let {
        tag: wK,
        holders: iK,
        detail: pK
      } = KK;
      const {
        t: aK
      } = (0, LK.C)(), AK = Sw(), {
        rarity: XK,
        descriptionKey: VK
      } = ow(wK), rK = function(KK) {
        const {
          t: wK
        } = (0, LK.C)();
        if (!KK) return null;
        const iK = [];
        void 0 !== KK.place && iK.push(wK("homePage:profileTagDetailPlace", {
          place: KK.place
        }));
        const pK = void 0 !== KK.team ? Tw[KK.team] : void 0;
        return pK && (iK.push(wK(pK.team)), void 0 !== KK.teamWon && iK.push(wK(KK.teamWon ? pK.won : pK.lost))), iK.length > 0 ? iK.join(" \xb7 ") : null
      }(pK);
      let QK = null;
      return 1 === iK ? QK = aK("homePage:profileTagOnlyHolder") : void 0 !== iK && (QK = aK("homePage:profileTagHolders", {
        count: iK
      })), (0, NK.jsxs)("div", {
        className: IK()("PlayerProfileTagDetail", zw[XK]),
        children: [(0, NK.jsxs)(yw.d, {
          children: [(0, NK.jsx)(xw.e, {
            tier: XK,
            className: "PlayerProfileTagDetailRarity"
          }), (0, NK.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: AK(wK)
          })]
        }), (0, NK.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, NK.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: aK(VK)
          }), null !== rK && (0, NK.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: rK
          }), null !== QK && (0, NK.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: QK
          })]
        })]
      })
    }
    var Ew = iK(10951),
      kw = iK(11075);

    function lw(KK) {
      let {
        name: wK,
        isOwnProfile: iK,
        source: pK,
        goTo: aK,
        openFullList: AK,
        openOverlay: XK = Ew.e
      } = KK;
      const {
        t: VK
      } = (0, LK.C)();
      return (0, NK.jsx)(kw.g, {
        className: "PlayerProfileMatchHistory",
        title: VK("matchHistory:title"),
        texts: (0, Ew.c)(VK, wK, iK),
        source: pK,
        onOpen: KK => {
          XK({
            name: wK,
            isOwnProfile: iK,
            source: pK,
            start: {
              kind: "match",
              entry: KK
            },
            goTo: aK
          })
        },
        onSeeMore: AK,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var nw = iK(8021),
      Bw = iK(11095),
      Ki = iK(11111),
      wi = iK(11053),
      ii = iK(10936);
    const ai = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      Ai = Lw.A;
    var Xi = iK(7344),
      Vi = iK(5819);
    const ri = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      Qi = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      Wi = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      Ui = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function vi(KK) {
      let {
        labelKey: wK,
        noteKey: iK,
        values: pK,
        valueLabelKeys: aK,
        value: AK,
        onChange: XK,
        className: VK
      } = KK;
      const {
        t: rK
      } = (0, LK.C)();
      return (0, NK.jsxs)("div", {
        className: void 0 === VK ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${VK}`,
        children: [(0, NK.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: rK(wK)
        }), void 0 !== iK && (0, NK.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: rK(iK)
        }), (0, NK.jsx)(Vi.e, {
          options: pK.map((KK => ({
            value: KK,
            label: rK(aK[KK])
          }))),
          value: AK,
          onChange: XK,
          ariaLabel: rK(wK)
        })]
      })
    }

    function si(KK) {
      let {
        privacy: wK,
        setPrivacy: iK
      } = KK;
      const {
        t: pK
      } = (0, LK.C)();
      return (0, NK.jsxs)(NK.Fragment, {
        children: [(0, NK.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, NK.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: pK("friendsFeed:privacyTitle")
          }), (0, NK.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: pK("friendsFeed:privacySubtitle")
          })]
        }), (0, NK.jsx)(vi, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: ii.f,
          valueLabelKeys: Wi,
          value: wK.ffPlays,
          onChange: KK => {
            iK("ffPlays", KK)
          }
        }), (0, NK.jsx)(vi, {
          labelKey: "friendsFeed:privacyStreaks",
          values: ii.g,
          valueLabelKeys: Ui,
          value: wK.ffStreaks,
          onChange: KK => {
            iK("ffStreaks", KK)
          }
        })]
      })
    }

    function ji(KK) {
      var wK;
      let {
        privacy: iK,
        setVisibility: pK,
        setFeedPrivacy: aK
      } = KK;
      const {
        t: AK
      } = (0, LK.C)(), XK = (0, Xi.e)(iK), VK = null === XK || void 0 === XK ? void 0 : XK.profile, rK = null !== (wK = null === XK || void 0 === XK ? void 0 : XK.feed) && void 0 !== wK ? wK : null;
      return (0, NK.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, NK.jsx)(yw.d, {
          children: AK("homePage:profilePrivacy")
        }), (0, NK.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [ai.map((KK => {
            var wK;
            return (0, NK.jsx)(vi, {
              labelKey: ri[KK],
              noteKey: Qi[KK],
              values: Ai,
              valueLabelKeys: Dw,
              value: null !== (wK = null === VK || void 0 === VK ? void 0 : VK[KK]) && void 0 !== wK ? wK : null,
              onChange: wK => {
                pK(KK, wK)
              }
            }, KK)
          })), rK && (0, NK.jsx)(si, {
            privacy: rK,
            setPrivacy: aK
          })]
        })]
      })
    }

    function ti(KK) {
      let {
        privacy: wK,
        setVisibility: iK,
        feedPrivacy: aK,
        setFeedPrivacy: AK
      } = KK;
      const {
        t: XK
      } = (0, LK.C)(), VK = (0, pK.useMemo)((() => new Xi.b), []);
      (0, pK.useEffect)((() => {
        VK.set({
          profile: wK,
          feed: aK
        })
      }), [VK, wK, aK]);
      const rK = (0, pK.useRef)(iK);
      rK.current = iK;
      const QK = (0, pK.useRef)(AK);
      QK.current = AK;
      const WK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => () => {
        var KK;
        null === (KK = WK.current) || void 0 === KK || KK.tearDownNotification()
      }), []), (0, NK.jsxs)(nK.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var KK;
          null === (KK = WK.current) || void 0 === KK || KK.tearDownNotification(), WK.current = Zw.NotificationProvider.showCustomPopup({
            body: (0, NK.jsx)(ji, {
              privacy: VK,
              setVisibility: (KK, wK) => {
                rK.current(KK, wK)
              },
              setFeedPrivacy: (KK, wK) => {
                QK.current(KK, wK)
              }
            })
          })
        },
        children: [(0, NK.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, NK.jsx)(HK.b, {
            name: "lock"
          })
        }), (0, NK.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, NK.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: XK("homePage:profilePrivacy")
          }), (0, NK.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: XK("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, NK.jsx)(HK.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const Ri = (0, pK.lazy)(dK.c),
      ci = 2e3;

    function Pi(KK) {
      var wK, iK, aK;
      let {
        profile: AK,
        isOwnProfile: XK,
        userContext: VK,
        loginMode: rK,
        ownPrivacy: {
          privacy: QK,
          setVisibility: WK
        },
        friendsFeed: UK,
        ownAchievementsPlayer: vK,
        refetchProfile: sK,
        matchHistorySource: jK
      } = KK;
      const tK = (0, Qw.useNavigatePreserveSearch)(),
        cK = (0, pK.useCallback)((KK => {
          WK("playDays", KK)
        }), [WK]),
        PK = (0, Bw.f)(XK, AK ? (0, wi.T)(AK) : null),
        uK = AK && (null !== (wK = AK.urlId) && void 0 !== wK ? wK : AK.player.name.toLowerCase()),
        [YK, qK] = (0, pK.useState)(null),
        gK = (0, pK.useCallback)((() => {
          qK(uK)
        }), [uK]);
      if ((0, pK.useEffect)((() => {
          if (null === uK) return;
          const KK = setTimeout((() => {
            qK(uK)
          }), ci);
          return () => {
            clearTimeout(KK)
          }
        }), [uK]), !AK) return null !== YK && qK(null), (0, NK.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, NK.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, NK.jsx)(RK.e, {})
        })
      });
      const IK = XK && VK.playerHasRank("youtuber"),
        LK = null === Vw || void 0 === Vw ? void 0 : Vw.Loader,
        HK = !LK || YK === uK,
        hK = PK.clips,
        bK = (0, nw.i)({
          urlId: AK.urlId,
          name: AK.player.name
        });
      return (0, NK.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === rK && (0, NK.jsx)(BK, {
          mode: "prominent"
        }), (0, NK.jsx)(Yw, {
          profile: AK
        }), (0, NK.jsx)(mw, {
          profileTags: AK.profileTags
        }), XK && (0, NK.jsx)(Rw, {}), void 0 !== AK.playDays && (0, NK.jsx)(Mw, {
          playDays: AK.playDays,
          hidden: !0 === AK.playDaysHidden,
          extraPlayedDay: XK && void 0 !== AK.playDaysVisibility ? (0, rw.c)(AK.player.name) : null,
          visibility: null !== (iK = null === QK || void 0 === QK ? void 0 : QK.playDays) && void 0 !== iK ? iK : null,
          onVisibilityChange: cK,
          userContext: VK,
          ownStreak: XK ? AK : null,
          streakSaveWaitMs: XK && null !== (aK = AK.streakSaveWaitMs) && void 0 !== aK ? aK : 0,
          lastInGameDays: XK ? (0, rw.b)(AK.player.name) : null,
          onStreakSaved: sK
        }, AK.player.name), null !== jK && (0, NK.jsx)(lw, {
          name: AK.player.name,
          isOwnProfile: XK,
          source: jK,
          goTo: tK,
          openFullList: () => {
            const KK = (0, nw.b)({
              urlId: AK.urlId,
              name: AK.player.name
            });
            null === KK ? (0, Ew.e)({
              name: AK.player.name,
              isOwnProfile: XK,
              source: jK,
              start: {
                kind: "list"
              },
              goTo: tK
            }) : tK(KK)
          }
        }, `matchHistory:${uK}`), null !== hK && (0, NK.jsx)(Ki.e, {
          clips: hK,
          saver: PK.saver,
          goTo: tK,
          openFullList: null === bK ? null : () => {
            tK(bK)
          }
        }, `savedMatches:${AK.player.name}:${String(PK.sample)}`), LK && (0, NK.jsx)(pK.Suspense, {
          fallback: null,
          children: (0, NK.jsx)(LK, {
            player: XK ? vK : AK.player,
            isOwnProfile: XK,
            onSettled: gK
          }, uK)
        }), HK && (0, NK.jsxs)(NK.Fragment, {
          children: [(AK.socialLinks.length > 0 || IK) && (0, NK.jsx)(Iw.b, {
            socialLinks: AK.socialLinks,
            editable: IK,
            userContext: VK,
            onLinksUpdated: sK
          }), (0, NK.jsx)(gw, {
            releasedGames: AK.releasedGames
          }), UK.feed && (0, NK.jsx)(pK.Suspense, {
            fallback: null,
            children: (0, NK.jsx)(Ri, {
              feed: UK.feed
            })
          }), ("quiet" === rK || "quietSignOutOnly" === rK) && (0, NK.jsx)(BK, {
            mode: rK
          }), XK && void 0 !== AK.privacy && null !== QK && (0, NK.jsx)(ti, {
            privacy: QK,
            setVisibility: WK,
            feedPrivacy: UK.privacy,
            setFeedPrivacy: UK.setPrivacy
          })]
        })]
      })
    }
    var ui = iK(3920),
      Yi = iK(78);

    function qi() {
      var KK, wK, iK, gK;
      const LK = (0, QK.z)(),
        {
          playerName: HK,
          playerUrlName: hK
        } = (0, aK.z)(),
        JK = (0, aK.r)(),
        ZK = (0, AK.h)(JK.pathname),
        yK = ZK && ("urlId" in ZK ? `urlId:${ZK.urlId}` : `name:${ZK.lowerCaseName}`),
        zK = (0, pK.useRef)(yK);
      zK.current = yK;
      const {
        userContext: SK,
        isUserContextUpdating: mK
      } = (0, sK.c)(), TK = (0, pK.useRef)(null), kK = (0, pK.useRef)(null), lK = (0, pK.useRef)(null), nK = (0, pK.useRef)(!1), BK = (0, pK.useRef)(null), [Kw, ww] = (0, pK.useState)((() => {
        const KK = ZK && PK.b.peek(SK, ZK);
        return KK ? {
          status: "loaded",
          profile: KK,
          playerKey: yK
        } : {
          status: "loading"
        }
      })), [iw, pw] = (0, pK.useState)(0);
      (0, pK.useEffect)(cK.h, []), (0, vK.e)();
      const rw = (0, uK.o)(),
        {
          isOwnPath: Ww,
          ownNamePlayer: Uw,
          ownAchievementsPlayer: vw
        } = function(KK, wK, iK) {
          var aK;
          const AK = wK.getPlayerName(),
            XK = !iK && null !== KK && "lowerCaseName" in KK && "" !== AK && KK.lowerCaseName === AK.toLowerCase(),
            VK = (0, pK.useMemo)((() => ({
              name: AK
            })), [AK]);
          (0, pK.useEffect)((() => {
            XK && (null === Vw || void 0 === Vw || Vw.prefetch(wK, VK))
          }), [XK, wK]);
          const rK = null !== (aK = wK.getPlayerCosmetics().nameColour) && void 0 !== aK ? aK : Aw.b,
            QK = (0, pK.useMemo)((() => {
              const KK = wK.getPlayerRanks();
              return {
                name: AK,
                ranks: KK,
                nameColour: (0, Xw.Rb)(KK, rK)
              }
            }), [wK, AK, rK]);
          return {
            isOwnPath: XK,
            ownNamePlayer: QK,
            ownAchievementsPlayer: VK
          }
        }(ZK, SK, mK),
        [sw] = (0, pK.useState)("loading" === Kw.status && !Ww);
      (0, pK.useEffect)((() => {
        var KK, wK;
        if (mK) return;
        if (!ZK) return void ww({
          status: "notFound",
          playerKey: yK
        });
        const iK = "urlId" in ZK && (null === (KK = kK.current) || void 0 === KK ? void 0 : KK.urlId) === ZK.urlId && lK.current === SK;
        if (iK && nK.current) return;
        const pK = iK ? null : PK.b.peek(SK, ZK);
        let aK = !1;
        const AK = KK => "loaded" === KK.status && (KK.playerKey === yK || "urlId" in ZK && KK.profile.urlId === ZK.urlId);
        pK ? (lK.current = SK, nK.current = !1, ww({
          status: "loaded",
          profile: pK,
          playerKey: yK
        }), PK.b.invalidate(ZK)) : ww((KK => AK(KK) ? KK : {
          status: "loading"
        }));
        return (null !== (wK = (0, rK.n)(SK, ZK)) && void 0 !== wK ? wK : (0, VK.f)(SK, ZK)).then((KK => {
          aK || ("loaded" === KK.status && (lK.current = SK, nK.current = !0), ww((wK => "failed" === KK.status && AK(wK) ? wK : {
            ...KK,
            playerKey: yK
          })))
        })), () => {
          aK = !0
        }
      }), [mK, yK, SK, iw]);
      const jw = "loading" === Kw.status || Kw.playerKey === yK || "loaded" === Kw.status && !!ZK && "urlId" in ZK && Kw.profile.urlId === ZK.urlId ? Kw : {
          status: "loading"
        },
        tw = "loaded" === jw.status ? jw.profile : null,
        Rw = "loading" === jw.status ? null : (0, VK.b)(jw),
        Pw = null !== tw && void 0 !== tw && tw.urlId ? (0, AK.i)({
          urlId: tw.urlId,
          name: tw.player.name
        }) : null;
      (0, WK.i)(Pw);
      const uw = null !== tw && void 0 !== tw && tw.player.cosmetics.profileEffect ? qK.g[tw.player.cosmetics.profileEffect] : void 0,
        Yw = null !== tw && !mK && SK.getPlayerName().toLowerCase() === tw.player.name.toLowerCase(),
        qw = (0, fK.e)(null === tw || void 0 === tw ? void 0 : tw.player.name),
        gw = Yw || Ww;
      kK.current = tw;
      const Iw = (0, pK.useCallback)((() => {
          if (!ZK) return Promise.resolve(!1);
          PK.b.invalidate(ZK);
          const KK = PK.b.get(SK, ZK).then((wK => {
            const iK = BK.current;
            return iK && iK !== KK ? iK : zK.current === yK && (nK.current = !0, ww({
              status: "loaded",
              profile: wK,
              playerKey: yK
            }), !0)
          })).catch((wK => {
            console.error("Failed to refresh user profile", wK);
            const iK = BK.current;
            return !(!iK || iK === KK) && iK
          }));
          return BK.current = KK, KK
        }), [yK, SK]),
        Lw = (0, pK.useMemo)((() => function(KK) {
          return null !== KK && void 0 !== KK && KK.privacy ? KK.privacy : void 0 === (null === KK || void 0 === KK ? void 0 : KK.playDaysVisibility) ? null : {
            playDays: KK.playDaysVisibility
          }
        }(tw)), [tw]),
        Hw = (0, dK.h)(SK, gw ? dK.f : qw && null !== (KK = null === tw || void 0 === tw ? void 0 : tw.urlId) && void 0 !== KK ? KK : null),
        hw = Hw.refetch,
        Nw = (0, pK.useCallback)((KK => ("playDays" !== KK && "timePlayed" !== KK || hw(), Iw())), [Iw, hw]),
        bw = function(KK, wK, iK, aK) {
          const {
            picks: AK,
            setPick: XK
          } = (0, MK.e)(KK, wK, OK, aK, "Failed to set profile visibility");
          return {
            privacy: (0, pK.useMemo)((() => null === iK ? null : {
              ...iK,
              ...AK
            }), [iK, AK]),
            setVisibility: XK
          }
        }(SK, null !== (wK = null === tw || void 0 === tw ? void 0 : tw.player.name) && void 0 !== wK ? wK : null, Lw, Nw),
        Cw = function(KK) {
          const {
            userContext: wK,
            isUserContextUpdating: iK
          } = (0, sK.c)(), pK = (0, EK.g)({
            enabled: KK && !iK
          });
          return KK && null !== pK ? wK.isLoggedIn() ? pK.length > 0 ? "quiet" : oK.featureFlags.useLogin ? "quietSignOutOnly" : null : pK.length > 0 ? "prominent" : null : null
        }(gw),
        {
          isEditingName: Dw,
          startEditingName: Jw,
          stopEditingName: Mw,
          onOwnNameChanged: Ow
        } = function(KK, wK, iK, aK) {
          const XK = (0, Qw.useNavigatePreserveSearch)(),
            [VK, rK] = (0, pK.useState)(!1),
            QK = (0, pK.useRef)(null);
          return (0, pK.useEffect)((() => {
            rK(!1)
          }), [KK]), {
            isEditingName: VK,
            startEditingName: (0, pK.useCallback)((KK => {
              QK.current = KK, rK(!0)
            }), []),
            stopEditingName: (0, pK.useCallback)((() => {
              rK(!1)
            }), []),
            onOwnNameChanged: (0, pK.useCallback)((KK => {
              var pK;
              const VK = QK.current;
              QK.current = null;
              const WK = null !== VK && (null === (pK = wK.current) || void 0 === pK ? void 0 : pK.player.name) === VK.player.name && wK.current.urlId === VK.urlId;
              (0, Yi.unstable_batchedUpdates)((() => {
                rK(!1), WK && VK.urlId && iK((wK => "loaded" !== wK.status || wK.profile.urlId !== VK.urlId ? wK : {
                  ...wK,
                  profile: {
                    ...wK.profile,
                    player: {
                      ...wK.profile.player,
                      name: KK
                    }
                  }
                }))
              })), WK && (VK.urlId ? aK() : XK((0, AK.i)({
                name: KK
              }), {
                replace: !0
              }))
            }), [aK, wK, iK])
          }
        }(yK, kK, ww, Iw);
      ! function(KK, wK, iK, aK, XK) {
        const VK = (0, Qw.useNavigatePreserveSearch)(),
          rK = (0, pK.useRef)(null);
        (0, pK.useEffect)((() => {
          if (XK || !KK) return;
          if (wK) return void(rK.current = {
            playerKey: iK,
            userContext: aK
          });
          const pK = rK.current;
          if (rK.current = null, (null === pK || void 0 === pK ? void 0 : pK.playerKey) !== iK || pK.userContext === aK) return;
          const QK = aK.getPlayerName();
          QK ? VK((0, AK.i)({
            name: QK
          }), {
            replace: !0
          }) : (0, Qw.navigateToHomePage)()
        }), [XK, KK, wK, iK, aK])
      }(tw, Yw, yK, SK, mK), (0, FK.c)((() => {
        Dw ? Mw() : (0, YK.l)()
      }));
      const dw = (0, pK.useRef)(!1);
      (0, pK.useEffect)((() => {
        dw.current = (0, UK.g)(JK.state) || dw.current && (0, WK.g)(JK.state)
      }), [JK.key]);
      const fw = !(0, WK.c)(Pw, JK.pathname);
      (0, pK.useEffect)((() => {
        dw.current && tw && Yw && fw && (dw.current = !1, Jw(tw))
      }), [tw, Yw, fw, yK, Jw]), (0, DK.i)(Yw ? tw : null, SK, Iw);
      const ew = (0, CK.l)().version;
      (0, pK.useEffect)((() => {
        ew > 0 && Yw && Iw()
      }), [ew]);
      const ow = "loading" === jw.status && Ww,
        Fw = SK.getPlayerCosmetics(),
        Zw = (0, pK.useRef)(null);
      Zw.current = ow ? Fw : null;
      const xw = tw ? tw.player.cosmetics : Fw,
        yw = function(KK, wK, iK, aK) {
          const AK = (0, pK.useCallback)((() => {
            var KK, pK, AK;
            const XK = null !== (KK = null === (pK = wK.current) || void 0 === pK ? void 0 : pK.player.cosmetics) && void 0 !== KK ? KK : null === aK || void 0 === aK ? void 0 : aK.current;
            return !(!XK || null === (AK = iK.current) || void 0 === AK || !AK.isReady()) && (iK.current.setAllCosmetics(XK), !0)
          }), [wK, iK, aK]);
          return (0, pK.useEffect)((() => {
            if (!KK) return;
            let wK, iK = !1;
            const pK = () => {
              iK || AK() || (wK = setTimeout(pK, 100))
            };
            return pK(), () => {
              iK = !0, clearTimeout(wK)
            }
          }), [KK, AK]), AK
        }(tw, kK, TK, Zw),
        zw = (0, ui.h)("matchHistory"),
        Sw = (0, pK.useMemo)((() => ZK && !mK ? (0, Bw.c)(SK, ZK, Yw, zw) : null), [yK, SK, mK, Yw, zw]),
        mw = aw();
      return (0, NK.jsxs)("div", {
        className: IK()("PlayerProfile", rw, {
          PlayerProfilePortrait: LK,
          PlayerProfileShownAtOnce: !sw
        }),
        children: [Rw && (0, NK.jsx)(XK.c, {
          meta: Rw
        }), (0, NK.jsx)(YK.d, {
          effect: uw && (0, NK.jsx)(uw, {}),
          children: tw && !mK && !Yw && oK.featureFlags.useSocialFeatures && (0, NK.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, NK.jsx)(eK.e, {
              playerName: tw.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === jw.status && !ow && (0, NK.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, NK.jsx)(RK.e, {})
        }), ("notFound" === jw.status || "failed" === jw.status) && (0, NK.jsx)(bK, {
          status: jw.status,
          shownName: null !== hK && void 0 !== hK ? hK : HK,
          onRetry: () => {
            pw((KK => KK + 1))
          }
        }), (tw || ow) && (0, NK.jsxs)("div", {
          className: IK()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Vw
          }),
          children: [(0, NK.jsxs)("div", {
            ref: mw,
            className: "PlayerProfileLeft",
            children: [(Yw || !tw) && (0, NK.jsx)(xK, {
              player: null !== (iK = null === tw || void 0 === tw ? void 0 : tw.player) && void 0 !== iK ? iK : Uw,
              isEditing: null !== tw && Dw,
              onEdit: tw ? () => {
                Jw(tw)
              } : void 0,
              onClose: Mw,
              onRenamed: Ow
            }), tw && !Yw && (0, NK.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, NK.jsx)(jK.b, {
                text: (0, tK.s)(tw.player.ranks, tw.player.name, tw.player.nameColour),
                friendBadgeFor: qw ? tw.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, NK.jsx)("div", {
              className: IK()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (gK = xw.back) && void 0 !== gK ? gK : "back_none")
              }),
              children: (0, NK.jsx)(cK.d, {
                ref: TK,
                loadingOutfit: xw,
                onReady: () => {
                  yw()
                }
              })
            }), (Yw || !tw) && (0, NK.jsx)(GK, {
              previewRef: TK,
              isProfileLoading: !tw,
              isPageReady: null !== tw && fw,
              onClosed: () => {
                Iw()
              }
            })]
          }), (0, NK.jsx)(Pi, {
            profile: tw,
            isOwnProfile: Yw,
            userContext: SK,
            loginMode: Cw,
            ownPrivacy: bw,
            friendsFeed: Hw,
            ownAchievementsPlayer: vw,
            refetchProfile: Iw,
            matchHistorySource: Sw
          })]
        })]
      })
    }
  },
  11111: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => sK,
      f: () => tK,
      j: () => jK
    });
    iK(10956);
    var pK = iK(59),
      aK = iK(11079),
      AK = iK(1496),
      XK = iK(1854),
      VK = iK(2004),
      rK = iK(1974),
      QK = iK(1884),
      WK = iK(11062),
      UK = iK(11053),
      vK = iK(1368);

    function sK(KK) {
      let {
        clips: wK,
        saver: iK,
        goTo: XK,
        openFullList: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)(), [WK, UK] = (0, pK.useState)(!1), sK = jK(wK);
      if (0 === sK.length) return null;
      const RK = sK.length > aK.e && !WK;
      return (0, vK.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, vK.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: QK("matchHistory:savedMatches")
        }), (0, vK.jsx)(tK, {
          clips: RK ? sK.slice(0, aK.e) : sK,
          saver: iK,
          goTo: XK
        }), RK && (0, vK.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === rK ? UK(!0) : rK()
          },
          ...(0, VK.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: QK("matchHistory:seeMore")
        })]
      })
    }

    function jK(KK) {
      const {
        removed: wK
      } = (0, WK.l)();
      return KK.filter((KK => !wK.has(KK.key)))
    }

    function tK(KK) {
      let {
        clips: wK,
        saver: iK,
        goTo: aK
      } = KK;
      const {
        t: sK,
        selectedLanguage: jK
      } = (0, AK.C)(), [tK, RK] = (0, pK.useState)(new Set), [cK] = (0, pK.useState)(Date.now), PK = (0, AK.m)(jK.code, "homePage:profileTimeAgo");
      return (0, vK.jsx)("div", {
        className: "MatchHistoryRows",
        children: wK.map((KK => {
          const wK = (0, UK.w)(KK.game);
          return (0, vK.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, vK.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                aK((0, UK.G)(KK.key, KK.game))
              },
              ...(0, VK.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: KK.game
              }),
              children: [(0, vK.jsx)(QK.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, vK.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, vK.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === wK ? KK.game : sK(wK)
                }), (0, vK.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: sK("homePage:profileTimeAgo", {
                    time: (0, UK.K)(PK, KK.at, cK)
                  })
                })]
              }), (0, vK.jsx)("span", {
                className: "VisuallyHidden",
                children: sK("matchHistory:watch")
              })]
            }), null !== iK && (0, vK.jsx)(rK.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: sK("matchHistory:removeSaved"),
              title: sK("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: tK.has(KK.clipId),
              onClick: () => {
                !async function(KK, wK) {
                  const {
                    clipId: iK
                  } = wK;
                  if (!0 !== await XK.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  RK((KK => new Set([...KK, iK])));
                  const pK = await KK.remove(iK);
                  RK((KK => {
                    const wK = new Set(KK);
                    return wK.delete(iK), wK
                  })), pK ? (0, WK.e)(wK.key) : XK.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(iK, KK)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: KK.game
              },
              children: (0, vK.jsx)(QK.b, {
                name: "trash-can"
              })
            })]
          }, KK.clipId)
        }))
      })
    }
  },
  39504: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7796),
      XK = iK(1496),
      VK = iK(1884),
      rK = iK(1974),
      QK = iK(2018),
      WK = iK(1854),
      UK = iK(5179),
      vK = iK(1574),
      sK = iK(1368);
    const jK = {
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

    function tK(KK) {
      let {
        platform: wK
      } = KK;
      const iK = "youtube" === wK;
      return (0, sK.jsxs)("span", {
        className: aK()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: iK
        }),
        children: [iK && (0, sK.jsx)(UK.c, {
          variant: "white"
        }), !iK && (0, sK.jsx)(VK.b, {
          name: jK[wK].icon,
          kit: "brands"
        })]
      })
    }

    function RK(KK) {
      let {
        platform: wK,
        link: iK,
        editable: pK,
        userContext: aK,
        onLinksUpdated: UK
      } = KK;
      const {
        t: RK
      } = (0, XK.C)(), cK = jK[wK];
      if (!iK && !pK) return null;

      function PK() {
        var KK;
        if (!aK || !UK) return;
        WK.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: cK.name
            }
          },
          prefixText: AK.s[wK],
          placeholderText: "playBloxd",
          initialValue: null !== (KK = null === iK || void 0 === iK ? void 0 : iK.handle) && void 0 !== KK ? KK : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: iK ? "general:remove" : void 0
        }).getResult().then((async KK => {
          if ("notificationTornDown" !== KK && null !== KK) try {
            "submit" === KK.type ? await QK.e.setSocialLink(aK, wK, KK.value) : await QK.e.clearSocialLink(aK, wK), UK()
          } catch (iK) {
            console.error("Failed to update social link", iK), WK.NotificationProvider.showAlertPopup({
              title: iK.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (iK) {
        const KK = `@${iK.handle}`;
        return (0, sK.jsxs)(vK.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": cK.color
          },
          href: iK.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, sK.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, sK.jsx)(tK, {
              platform: wK
            }), (0, sK.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, sK.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: KK
              })
            })]
          }), pK && (0, sK.jsx)(vK.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, rK.kb)({
              stopPropagation: !0
            }),
            onClick: KK => {
              KK.stopPropagation(), KK.preventDefault(), PK()
            },
            children: (0, sK.jsx)(VK.b, {
              name: "pen-to-square"
            })
          }), !pK && (0, sK.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, sK.jsx)(VK.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, sK.jsxs)(vK.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": cK.color
        },
        ...(0, rK.kb)(),
        onClick: () => {
          PK()
        },
        children: [(0, sK.jsx)(tK, {
          platform: wK
        }), (0, sK.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, sK.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: cK.name
          }), (0, sK.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: RK("homePage:profileSocialLinkAdd")
          })]
        }), (0, sK.jsx)(vK.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, sK.jsx)(VK.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function cK(KK) {
      let {
        socialLinks: wK,
        editable: iK = !1,
        userContext: pK,
        onLinksUpdated: aK
      } = KK;
      if (!iK && 0 === wK.length) return null;
      const XK = new Map(wK.map((KK => [KK.platform, KK]))),
        VK = iK ? AK.q : wK.map((KK => KK.platform));
      return (0, sK.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, sK.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: VK.map((KK => (0, sK.jsx)(RK, {
            platform: KK,
            link: XK.get(KK),
            editable: iK,
            userContext: pK,
            onLinksUpdated: aK
          }, KK)))
        })
      })
    }
  },
  10938: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => VK,
      h: () => QK
    });
    var pK = iK(59),
      aK = iK(2018),
      AK = iK(10942);

    function XK() {
      return iK.e(187).then((() => iK(44327)))
    }
    const VK = "own";

    function rK(KK, wK, iK) {
      return aK.e.setFriendsFeedPrivacy(KK, wK, iK)
    }

    function QK(KK, wK) {
      var iK;
      const [QK, WK] = (0, pK.useState)(null), [UK, vK] = (0, pK.useState)(null), sK = (0, pK.useRef)({
        userContext: KK,
        target: wK
      });
      sK.current = {
        userContext: KK,
        target: wK
      };
      const jK = (0, pK.useRef)(0),
        tK = (0, pK.useCallback)(((KK, wK) => {
          const iK = () => sK.current.userContext === KK && sK.current.target === wK;
          if (!iK()) return Promise.resolve(!1);
          const pK = ++jK.current;
          return vK(null), aK.e.getFriendsFeed(KK, wK === VK ? null : wK).then((aK => {
            if (pK !== jK.current || !iK()) return !1;
            const AK = null === aK.ffEntries ? null : {
              entries: aK.ffEntries,
              players: aK.ffPlayers,
              isOwn: wK === VK,
              viewerName: KK.getPlayerName(),
              fetchedAt: Date.now()
            };
            return WK({
              userContext: KK,
              target: wK,
              feed: AK,
              privacy: aK.ffPrivacy
            }), vK(null), !0
          }), (aK => (console.error("Failed to get the friends feed", aK), pK === jK.current && iK() && vK({
            userContext: KK,
            target: wK
          }), !1)))
        }), []),
        RK = (0, pK.useCallback)((() => {
          jK.current++
        }), []),
        cK = (0, pK.useCallback)((() => null === wK ? Promise.resolve(!1) : tK(KK, wK)), [KK, wK, tK]),
        {
          picks: PK,
          setPick: uK
        } = (0, AK.e)(KK, wK, rK, cK, "Failed to set friends feed privacy");
      (0, pK.useEffect)((() => {
        if (null !== wK) return XK(), tK(KK, wK), RK
      }), [KK, wK, tK, RK]);
      const YK = (null === QK || void 0 === QK ? void 0 : QK.target) === wK && QK.userContext === KK ? QK : null,
        qK = (0, pK.useMemo)((() => null !== YK && void 0 !== YK && YK.privacy ? {
          ...YK.privacy,
          ...PK
        } : null), [YK, PK]);
      let gK = "waiting";
      return YK ? gK = "answered" : (null === UK || void 0 === UK ? void 0 : UK.target) === wK && UK.userContext === KK && (gK = "failed"), {
        feed: null !== (iK = null === YK || void 0 === YK ? void 0 : YK.feed) && void 0 !== iK ? iK : null,
        privacy: qK,
        answer: gK,
        setPrivacy: uK,
        refetch: cK
      }
    }
  },
  10942: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(59),
      aK = iK(1854);

    function AK(KK, wK, iK) {
      const pK = {
        ...KK
      };
      return pK[wK] = iK, pK
    }

    function XK(KK, wK, iK, XK, VK) {
      const [rK, QK] = (0, pK.useState)(null), [WK, UK] = (0, pK.useState)(wK);
      WK !== wK && (UK(wK), QK(null));
      const vK = (0, pK.useRef)({}),
        sK = (0, pK.useRef)(0),
        jK = (0, pK.useRef)(null),
        tK = (0, pK.useRef)({}),
        RK = (0, pK.useRef)(!0);
      (0, pK.useEffect)((() => (RK.current = !0, () => {
        RK.current = !1
      })), []);
      const cK = (0, pK.useCallback)(((KK, wK, iK) => {
          QK((pK => {
            const aK = (null === pK || void 0 === pK ? void 0 : pK.userContext) === KK ? pK.bySection : {};
            return {
              userContext: KK,
              bySection: AK(aK, wK, iK)
            }
          }))
        }), []),
        PK = (0, pK.useCallback)(((wK, pK) => {
          var rK;
          const QK = ++sK.current;
          vK.current[wK] = QK, cK(KK, wK, pK);
          const WK = () => vK.current[wK] === QK;
          tK.current[wK] = (null !== (rK = tK.current[wK]) && void 0 !== rK ? rK : Promise.resolve()).then((() => iK(KK, wK, pK))).then((() => {
            var iK;
            const aK = (null === (iK = jK.current) || void 0 === iK ? void 0 : iK.userContext) === KK ? jK.current.bySection : {};
            jK.current = {
              userContext: KK,
              bySection: AK(aK, wK, pK)
            }, WK() && XK(wK)
          }), (iK => {
            if (console.error(VK, wK, iK), WK()) {
              if (RK.current) {
                cK(KK, wK, (() => {
                  var iK;
                  return (null === (iK = jK.current) || void 0 === iK ? void 0 : iK.userContext) === KK ? jK.current.bySection[wK] : void 0
                })());
                const pK = null === iK || void 0 === iK ? void 0 : iK.errorMessageForUser;
                aK.NotificationProvider.showAlertPopup({
                  title: null !== pK && void 0 !== pK ? pK : "general:error",
                  confirmText: "general:ok"
                })
              }
              XK(wK).then((iK => {
                iK && RK.current && WK() && cK(KK, wK, void 0)
              }))
            }
          }))
        }), [KK, iK, XK, VK, cK]);
      return {
        picks: (0, pK.useMemo)((() => {
          const wK = {},
            iK = (null === rK || void 0 === rK ? void 0 : rK.userContext) === KK ? rK.bySection : {};
          for (const KK of Object.keys(iK)) {
            const pK = iK[KK];
            void 0 !== pK && (wK[KK] = pK)
          }
          return wK
        }), [rK, KK]),
        setPick: PK
      }
    }
  },
  39494: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      f: () => XK
    });
    var pK = iK(2742),
      aK = iK(2018);
    const AK = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(KK, wK) {
        KK !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = KK;
        for (const [pK, aK] of wK) this.pending.set(pK, aK);
        if (null !== this.timer) return;
        const iK = this.lastSentAt + 1100 - Date.now();
        iK <= 0 ? this.send(KK) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iK), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(KK) {
        const wK = Array.from(this.pending, (KK => {
          let [wK, iK] = KK;
          return {
            wa: wK,
            ia: iK
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iK = ++this.sends;
        for (const {
            wa: aK
          }
          of wK) this.latestSend.set(aK, iK);
        const pK = KK => {
            for (const {
                wa: pK
              }
              of wK) this.latestSend.get(pK) === iK && (KK ? this.unsaved.delete(pK) : this.unsaved.set(pK, iK))
          },
          AK = this.heldWaiters;
        this.heldWaiters = [];
        const XK = aK.e.updateCosmetics(KK, wK).then((() => (pK(!0), !0)), (KK => (console.error("Failed to update cosmetics", KK), pK(!1), !1))),
          VK = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([VK, XK]).then((KK => {
          let [wK, iK] = KK;
          return this.sendsInFlight--, wK && iK
        })), this.inFlight.then((KK => {
          for (const wK of AK) wK(KK)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(KK) {
        return [...this.unsaved.values()].some((wK => wK > KK))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((KK => {
          this.heldWaiters.push(KK)
        }))
      }
    };

    function XK() {
      const KK = AK.sendCount;
      return {
        whenSaved: async () => {
          const wK = await AK.whenSaved();
          return AK.failedSince(KK) ? "failed" : wK ? "saved" : "unsaved"
        }
      }
    }

    function VK(KK, wK) {
      for (const [iK, pK] of wK) KK.setPlayerCosmetics(iK, pK);
      if (null === pK.gameBridge.latest("connectedGame").websocketUrl) AK.save(KK, wK);
      else
        for (const [iK, aK] of wK) pK.gameBridge.send("updateMyCosmetic", {
          wa: iK,
          ia: aK
        })
    }
  },
  39492: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => PK,
      f: () => QK,
      g: () => tK,
      i: () => jK
    });
    var pK = iK(414),
      aK = iK(1561),
      AK = iK(1505),
      XK = iK(1403),
      VK = iK(2471);
    const rK = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function QK(KK) {
      return rK[KK]
    }

    function WK(KK) {
      return (0, VK.e)(KK) ? "outdated" : KK instanceof pK.b ? 429 === KK.httpCode ? "busy" : "server" : "offline"
    }

    function UK(KK, wK, iK) {
      return (0, XK.postJsonWithMetricsCookiesAndJsonResponse)(`${AK.clientSideServerUrls.indexUrl}${wK}`, iK, {
        retries: 3
      }, KK.getMetricsCookies()).catch((KK => (console.error("Bad response from the server when trying to change name:", wK, KK), {
        outcome: "failed",
        failure: WK(KK)
      })))
    }

    function vK(KK) {
      return "outcome" in KK && "failed" === KK.outcome
    }

    function sK(KK) {
      return console.error("Error when trying to get with new name from DB", KK), {
        outcome: "refused",
        message: KK
      }
    }
    async function jK(KK) {
      const wK = await UK(KK, "/index/name/random", {});
      return vK(wK) ? wK : "err" in wK ? sK(wK.err) : (KK.setPlayerName(wK.name), {
        outcome: "changed",
        name: wK.name
      })
    }
    async function tK(KK, wK) {
      const iK = await UK(KK, "/index/name/update", {
        name: wK
      });
      return vK(iK) ? iK : "err" in iK ? sK(iK.err) : iK.nameExists ? {
        outcome: "taken"
      } : (KK.setPlayerName(wK), {
        outcome: "changed",
        name: wK
      })
    }

    function RK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pK = 1 === wK ? 1 : 10 ** (wK - 1),
        AK = String(pK + Math.floor(iK() * (10 ** wK - pK)));
      return `${KK.slice(0,aK.h-wK)}${AK}`
    }
    const cK = [1, 2, 3, 4];
    async function PK(KK, wK) {
      const iK = await tK(KK, wK);
      if ("taken" !== iK.outcome) return iK;
      for (const pK of cK) {
        const iK = RK(wK, pK),
          aK = await tK(KK, iK);
        if ("taken" !== aK.outcome) return aK
      }
      return {
        outcome: "taken"
      }
    }
  },
  10936: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      f: () => aK,
      g: () => AK
    });
    const pK = 50,
      aK = ["gameAndTime", "gameOnly", "hidden"],
      AK = ["shown", "hidden"]
  },
  10836: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);