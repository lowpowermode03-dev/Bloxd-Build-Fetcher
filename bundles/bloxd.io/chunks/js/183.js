export const id = 183;
export const ids = [183];
export const modules = {
  10738: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => nD
    });
    var cD = aD(5801),
      mD = aD(4800),
      kD = aD(6001),
      TD = aD(1435);

    function vD(DD) {
      let {
        item: ED
      } = DD;
      if ("giftVoucher" === ED.kind) {
        const DD = (0, cD.e)(ED.pack);
        return null === DD ? null : (0, TD.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: DD,
          alt: "",
          draggable: !1
        })
      }
      const aD = function(DD) {
        switch (DD.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: DD.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: DD.currency, amount: DD.amount
            };
          default:
            return null
        }
      }(ED);
      return null === aD ? null : (0, TD.jsx)(kD.c, {
        reward: aD
      })
    }

    function nD(DD, ED) {
      switch (DD.kind) {
        case "giftVoucher":
          return {
            title: (0, mD.k)(DD.pack), detail: ED("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: ED("metaInventory:xpBoostTitle", {
              multiplier: DD.multiplier
            }), detail: ED("metaInventory:xpBoostDetail", {
              minutes: DD.minutes
            })
          };
        case "gameGold":
          return {
            title: ED(`metaInventory:goldTitle_${DD.currency}`, {
              amount: DD.amount
            }), detail: ED(`metaInventory:goldArrives_${DD.currency}`)
          }
      }
    }
  },
  10746: (DD, ED, aD) => {
    function cD(DD) {
      switch (DD.kind) {
        case "giftVoucher":
          return `voucher:${DD.pack}`;
        case "xpBoost":
          return `boost:${DD.multiplier}:${DD.minutes}`;
        case "gameGold":
          return `gold:${DD.currency}:${DD.amount}`
      }
    }

    function mD(DD) {
      const ED = new Map;
      for (const mD of DD) {
        var aD;
        const DD = cD(mD);
        ED.set(DD, [...null !== (aD = ED.get(DD)) && void 0 !== aD ? aD : [], mD])
      }
      return [...ED.entries()].map((DD => {
        let [ED, aD] = DD;
        return {
          key: ED,
          items: [...aD].sort(((DD, ED) => {
            var aD, cD;
            return (null !== (aD = DD.expiresAt) && void 0 !== aD ? aD : 1 / 0) - (null !== (cD = ED.expiresAt) && void 0 !== cD ? cD : 1 / 0) || DD.createdAt - ED.createdAt
          }))
        }
      }))
    }
    aD.d(ED, {
      e: () => mD
    })
  },
  39741: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => SD
    });
    var cD = aD(70),
      mD = aD(1574),
      kD = aD(1522),
      TD = aD(104),
      vD = aD(39746),
      nD = aD(1454),
      sD = aD(2012),
      ID = aD(2361),
      uD = aD(1911),
      yD = aD(1435);

    function SD(DD) {
      var ED;
      let {
        onRenamed: aD,
        passEscape: SD = !1,
        autoFocus: CD = !1
      } = DD;
      const {
        t: FD
      } = (0, kD.H)(), {
        userContext: jD
      } = (0, nD.d)(), [VD, eD] = (0, cD.useState)(null !== (ED = jD.getPlayerName()) && void 0 !== ED ? ED : ""), [bD, WD] = (0, cD.useState)(null), [wD, MD] = (0, cD.useState)(!1), AD = (0, cD.useRef)(null), PD = (0, cD.useRef)(aD);
      PD.current = aD;
      const ND = (0, cD.useRef)(!0);

      function GD(DD) {
        DD !== VD && ((0, mD.o)(DD) ? (DD = (0, mD.p)(DD), WD(FD("homePage:nameCharacters"))) : WD(null), AD.current && AD.current.value.slice(0, mD.j) !== DD && (AD.current.value = DD), eD(DD))
      }
      return (0, cD.useEffect)((() => (ND.current = !0, () => {
        ND.current = !1
      })), []), (0, cD.useEffect)((() => {
        var DD;
        eD(null !== (DD = jD.getPlayerName()) && void 0 !== DD ? DD : "")
      }), [jD]), (0, cD.useEffect)((() => {
        const DD = AD.current;
        CD && DD && (DD.focus(), DD.setSelectionRange(DD.value.length, DD.value.length))
      }), []), (0, yD.jsxs)(yD.Fragment, {
        children: [(0, yD.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, yD.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [TD.featureFlags.canChangeName && (0, yD.jsx)(ID.c, {
              className: "EnterName",
              placeholderText: FD("homePage:enterName"),
              maxLength: mD.j,
              defaultValue: VD,
              onValueChange: DD => {
                GD(DD)
              },
              forcedText: wD || !TD.featureFlags.canChangeName ? VD : null,
              blurOnEnter: !0,
              passEscape: SD,
              domRef: AD
            }), (0, yD.jsx)(sD.h, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                GD((0, mD.f)())
              },
              children: (0, yD.jsx)(uD.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !TD.featureFlags.canChangeName && (0, yD.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, mD.e)(VD, !TD.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, yD.jsx)(sD.h, {
            className: "ChooseNameButton",
            disabled: wD || VD === jD.getPlayerName(),
            onClick: () => {
              VD.length < mD.n ? WD(FD("homePage:changeNameMinLengthError", {
                length: mD.n
              })) : VD.length > mD.j ? WD(FD("homePage:changeNameMaxLengthError", {
                length: mD.j
              })) : (MD(!0), WD(null), (0, vD.i)(jD, VD).then((DD => {
                var ED;
                "changed" === DD.outcome && (null === (ED = PD.current) || void 0 === ED || ED.call(PD, DD.name));
                ND.current && (MD(!1), "taken" === DD.outcome ? WD(FD("homePage:nameTaken")) : "refused" === DD.outcome ? WD(DD.message) : "failed" === DD.outcome && WD(FD((0, vD.g)(DD.failure))))
              })))
            },
            children: FD("general:choose")
          })]
        }), bD && (0, yD.jsx)("div", {
          className: "ChooseAccNameError",
          children: bD
        })]
      })
    }
  },
  39758: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD,
      f: () => ID
    });
    var cD = aD(1522),
      mD = aD(104),
      kD = aD(7898),
      TD = aD(1454),
      vD = aD(2012),
      nD = aD(1911),
      sD = aD(1435);

    function ID(DD) {
      return mD.featureFlags.useLogin && (null !== DD.loggedInInfo || DD.isLoggedIn())
    }

    function uD(DD) {
      let {
        className: ED
      } = DD;
      const {
        t: aD
      } = (0, cD.H)(), {
        userContext: mD
      } = (0, TD.d)();
      return ID(mD) ? (0, sD.jsxs)(vD.R, {
        onClick: () => {
          (0, kD.c)(mD.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: mD.type
        },
        className: ED,
        children: [(0, sD.jsx)(nD.e, {
          name: "right-from-bracket"
        }), aD("auth:signOut")]
      }) : null
    }
  },
  39738: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => ba
    });
    var cD = aD(70),
      mD = aD(2092),
      kD = aD(724),
      TD = aD(2203),
      vD = aD(5237),
      nD = aD(5223),
      sD = aD(1450),
      ID = aD(2201),
      uD = aD(5245),
      yD = aD(7993),
      SD = aD(1454),
      CD = aD(2729),
      FD = aD(715),
      jD = aD(2025),
      VD = aD(3798),
      eD = aD(3852),
      bD = aD(7929),
      WD = aD(8243),
      wD = aD(3407),
      MD = aD(1399),
      AD = aD.n(MD),
      PD = aD(1522),
      ND = aD(1911),
      GD = aD(2012),
      tD = aD(1435);

    function KD(DD) {
      let {
        status: ED,
        shownName: aD,
        onRetry: cD
      } = DD;
      const {
        t: mD
      } = (0, PD.H)();
      return (0, tD.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, tD.jsx)(ND.e, {
          name: "face-dizzy"
        }), (0, tD.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === ED ? mD("socialBar:playerNotFound", {
            playerName: aD
          }) : mD("playerProfile:loadFailed")
        }), "failed" === ED && (0, tD.jsx)(GD.h, {
          onClick: cD,
          children: mD("general:tryAgain")
        })]
      })
    }
    var HD = aD(10946),
      QD = aD(7715),
      rD = aD(2062),
      qD = aD(10851);

    function BD(DD, ED, aD) {
      return rD.b.setProfileVisibility(DD, ED, aD)
    }
    var JD = aD(10844),
      RD = aD(2816),
      XD = aD(7288),
      oD = aD(104),
      LD = aD(7739),
      xD = aD(39741);

    function iD(DD) {
      let {
        player: ED,
        isEditing: aD,
        onEdit: cD,
        onClose: mD,
        onRenamed: kD
      } = DD;
      const {
        t: TD
      } = (0, PD.H)();
      if (aD) return (0, tD.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, tD.jsx)(xD.d, {
          onRenamed: kD,
          passEscape: !0,
          autoFocus: !0
        }), (0, tD.jsx)(GD.Y, {
          className: "PlayerProfileNameEditorCancel",
          onClick: mD,
          children: TD("general:cancel")
        })]
      });
      const vD = (0, tD.jsx)(CD.c, {
          text: (0, FD.p)(ED.ranks, ED.name, ED.nameColour),
          breakNamesAtGaps: !0
        }),
        nD = (0, tD.jsx)(ND.e, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return cD ? (0, tD.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: TD("playerProfile:changeName"),
        onClick: cD,
        children: [vD, nD]
      }) : (0, tD.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [vD, nD]
      })
    }
    var zD = aD(1407),
      fD = aD(4813),
      lD = aD(39753),
      hD = aD(2255);
    const YD = 3e3;

    function UD(DD) {
      let {
        previewRef: ED,
        isProfileLoading: aD,
        isPageReady: mD,
        onClosed: kD
      } = DD;
      const {
        t: TD
      } = (0, PD.H)(), {
        userContext: vD
      } = (0, SD.d)(), nD = (0, zD.j)(), sD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        var DD;
        const aD = sD.current;
        !nD && aD && (sD.current = null, null !== (DD = ED.current) && void 0 !== DD && DD.isReady() && ED.current.setAllCosmetics(vD.getPlayerCosmetics()), aD.whenSaved().then((DD => {
          "saved" === DD ? kD() : "failed" === DD && hD.h.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [nD]);
      const ID = () => {
          sD.current = (0, lD.f)(), (0, fD.b)("profile")
        },
        uD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => {
        nD && (uD.current = null)
      }), [nD]), (0, cD.useEffect)((() => {
        if (!mD || null === uD.current) return;
        const DD = setTimeout((() => {
          var DD;
          const ED = performance.now() - (null !== (DD = uD.current) && void 0 !== DD ? DD : -1 / 0);
          uD.current = null, ED <= YD && ID()
        }), 0);
        return () => {
          clearTimeout(DD)
        }
      }), [mD]), (0, tD.jsxs)(GD.h, {
        className: AD()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: aD
        }),
        onClick: () => {
          mD ? ID() : uD.current = performance.now()
        },
        children: [(0, tD.jsx)(ND.e, {
          name: "shirt"
        }), TD("general:customize")]
      })
    }
    var pD = aD(2964),
      gD = aD(3118),
      ZD = aD(39758),
      OD = aD(1583);

    function dD(DD) {
      let {
        mode: ED
      } = DD;
      const {
        t: aD
      } = (0, PD.H)(), [mD, kD] = (0, cD.useState)(!1);
      return "prominent" === ED ? (0, tD.jsxs)(OD.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, tD.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, tD.jsx)(ND.e, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), aD("socialBar:logInToSaveProgress")]
        }), (0, tD.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: aD("savePrompt:popupBodyNoMinutes")
        }), (0, tD.jsx)(gD.e, {
          showProgressUpdateMessage: !0
        }), (0, tD.jsx)(ZD.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, tD.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, tD.jsxs)(OD.c, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": mD,
          onClick: () => {
            kD(!mD)
          },
          children: [(0, tD.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, tD.jsx)(ND.e, {
              name: "user"
            })
          }), (0, tD.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, tD.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: aD("homePage:account")
            }), (0, tD.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: aD("quietSignOutOnly" === ED ? "auth:signOut" : oD.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, tD.jsx)(ND.e, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), mD && (0, tD.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== ED && (0, tD.jsx)(gD.e, {
            showProgressUpdateMessage: !0
          }), (0, tD.jsx)(ZD.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var DE = aD(1187),
      EE = aD(2838);
    const aE = "--profile-name-size",
      cE = "PlayerProfileNameOwnRow";

    function mE() {
      const DD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => {
        const ED = DD.current;
        if (!ED) return;
        const aD = () => {
          ! function(DD) {
            var ED;
            DD.style.removeProperty(aE), DD.classList.remove(cE);
            const aD = DD.querySelector(".PlayerProfileName"),
              cD = null === aD || void 0 === aD ? void 0 : aD.querySelector(".TextFromServerEntityName"),
              mD = DD.querySelector(".PlayerProfileModel");
            if (!aD || !cD || !mD || 0 === mD.offsetWidth || !(0, DE.c)(sD.e)) return;
            const kD = parseFloat(getComputedStyle(aD).fontSize),
              TD = DD.clientWidth;
            aD.style.width = "max-content", aD.style.maxWidth = "none";
            const vD = Math.max(0, aD.getBoundingClientRect().width - cD.getBoundingClientRect().width);
            aD.style.removeProperty("width"), aD.style.removeProperty("max-width");
            const {
              fontPx: nD,
              ownRow: ID
            } = (0, EE.d)(null !== (ED = cD.textContent) && void 0 !== ED ? ED : "", {
              besidePx: TD - mD.offsetWidth - parseFloat(getComputedStyle(DD).columnGap),
              rowPx: TD,
              extraEm: vD / kD,
              letterSpacingPx: parseFloat(getComputedStyle(cD).letterSpacing) || 0,
              maxFontPx: kD
            });
            nD < kD && DD.style.setProperty(aE, `${nD}px`), DD.classList.toggle(cE, ID)
          }(ED)
        };
        aD(), window.addEventListener("resize", aD);
        const cD = ED.querySelector(".PlayerProfileModel"),
          mD = cD && "undefined" !== typeof ResizeObserver ? new ResizeObserver(aD) : null;
        return cD && (null === mD || void 0 === mD || mD.observe(cD)), () => {
          window.removeEventListener("resize", aD), null === mD || void 0 === mD || mD.disconnect()
        }
      })), DD
    }
    var kE = aD(409),
      TE = aD(148);
    const vE = (0, aD(5191).d)() ? {
      Loader: (0, cD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(354), aD.e(214)]).then((() => aD(45330))))),
      prefetch: (DD, ED) => {
        aD.e(322).then((() => aD(42866))).then((aD => {
          aD.prefetchPlayerAchievements(DD, ED)
        })).catch((DD => {
          console.warn("Failed to prefetch a profile's achievements", DD)
        }))
      }
    } : null;
    var nE = aD(7643);
    aD(10734);
    var sE = aD(2079),
      IE = aD(7418),
      uE = aD(10738),
      yE = aD(10746),
      SE = aD(8251),
      CE = aD(5351);
    const FE = 6;

    function jE() {
      const {
        t: DD
      } = (0, PD.H)(), {
        userContext: ED
      } = (0, SD.d)(), aD = (0, CE.E)(ED);
      if (null === aD || 0 === aD.items.length) return null;
      const cD = (0, yE.e)(aD.items),
        mD = function(DD) {
          return DD.items.filter((DD => DD.isNew)).length
        }(aD) > 0;
      return (0, tD.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, tD.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, tD.jsx)(IE.b, {}), DD("metaInventory:title")]
        }), (0, tD.jsxs)(sE.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: SE.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, tD.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: cD.slice(0, FE).map((DD => (0, tD.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, tD.jsx)(uE.b, {
                item: DD.items[0]
              }), DD.items.length > 1 && (0, tD.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", DD.items.length]
              })]
            }, DD.key)))
          }), (0, tD.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [mD && (0, tD.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: DD("metaInventory:new")
            }), DD("metaInventory:seeAll"), (0, tD.jsx)(ND.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function VE(DD) {
      let {
        icon: ED,
        label: aD,
        value: cD,
        tone: mD
      } = DD;
      return (0, tD.jsxs)(OD.c, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${mD}`,
        children: [(0, tD.jsx)(ND.e, {
          name: ED,
          className: "PlayerProfileStatIcon"
        }), (0, tD.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, tD.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: aD
          }), (0, tD.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: cD
          })]
        })]
      })
    }
    var eE = aD(5980);

    function bE(DD) {
      var ED;
      let {
        profile: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, PD.H)();
      let kD = cD("homePage:profileUnknown");
      if (aD.lastOnline) {
        const DD = (0, PD.p)(mD.code, "homePage:profileTimeAgo");
        kD = cD("homePage:profileTimeAgo", {
          time: (0, TE.U)(DD, aD.lastOnline, Date.now())
        })
      }
      let TD = cD("homePage:profileUnknown");
      aD.accountCreatedAt && (TD = new Date(aD.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const vD = null !== (ED = aD.matchesPlayed) && void 0 !== ED ? ED : 0;
      return (0, tD.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== aD.timePlayedHidden && (0, tD.jsx)(VE, {
          tone: "indigo",
          icon: "hourglass",
          label: cD("homePage:profileTimePlayed"),
          value: (0, eE.d)(aD.totalPlayMinutes)
        }), (0, tD.jsx)(VE, {
          tone: "teal",
          icon: "wifi",
          label: cD("homePage:profileLastOnline"),
          value: kD
        }), (0, tD.jsx)(VE, {
          tone: "pink",
          icon: "calendar",
          label: cD("homePage:profileJoined"),
          value: TD
        }), vD > 0 && (0, tD.jsx)(VE, {
          tone: "orange",
          icon: "swords",
          label: cD("homePage:profileMatchesPlayed"),
          value: vD.toLocaleString()
        })]
      })
    }
    var WE = aD(7207);

    function wE(DD) {
      let {
        releasedGames: ED
      } = DD;
      const {
        t: aD
      } = (0, PD.H)();
      return (0, tD.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, tD.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: aD("homePage:profileReleasedGames")
        }), 0 === ED.length && (0, tD.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: aD("homePage:profileNoReleasedGames")
        }), ED.length > 0 && (0, tD.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: ED.map((DD => (0, tD.jsx)(WE.e, {
            source: {
              type: "preview",
              preview: DD
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, DD.schematicId)))
        })]
      })
    }
    var ME = aD(39765),
      AE = aD(2506);
    var PE = aD(6082),
      NE = aD(1883),
      GE = aD(7724),
      tE = aD(7726);

    function KE(DD, ED, aD) {
      const cD = [];
      for (let mD = aD - (0, AE.r)(aD); mD + AE.e > ED; mD -= AE.e) {
        const kD = [];
        for (let cD = mD; cD < mD + AE.e; cD++) kD.push(cD < ED || cD > aD ? null : {
          day: cD,
          played: DD.has(cD)
        });
        cD.push({
          start: mD,
          days: kD
        })
      }
      return cD
    }
    const HE = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function QE(DD) {
      return DD instanceof HTMLElement && void 0 !== DD.dataset.day ? {
        element: DD,
        day: Number(DD.dataset.day)
      } : null
    }
    const rE = (0, cD.memo)((function(DD) {
        var ED, aD, mD, kD;
        let {
          playDays: TD,
          hidden: vD,
          extraPlayedDay: nD,
          visibility: sD,
          onVisibilityChange: ID,
          userContext: uD,
          ownStreak: yD,
          streakSaveWaitMs: SD,
          lastInGameDays: CD,
          onStreakSaved: FD
        } = DD;
        const {
          t: jD,
          selectedLanguage: VD
        } = (0, PD.H)(), [eD, bD] = (0, cD.useState)("last12Months"), [WD, wD] = (0, cD.useState)(null), [MD, ND] = (0, cD.useState)(null), {
          played: GD,
          lastDay: KD
        } = (0, cD.useMemo)((() => {
          const DD = new Set((0, AE.q)(TD));
          return null !== nD && DD.add(nD), {
            played: DD,
            lastDay: Math.max((0, AE.p)(), ...DD)
          }
        }), [TD, nD]), HD = (0, cD.useMemo)((() => new Set(null === yD || void 0 === yD ? void 0 : yD.savedPlayDays)), [null === yD || void 0 === yD ? void 0 : yD.savedPlayDays]), rD = (0, cD.useMemo)((() => new Set(null === yD || void 0 === yD ? void 0 : yD.frozenPlayDays)), [null === yD || void 0 === yD ? void 0 : yD.frozenPlayDays]), qD = null !== (ED = null === yD || void 0 === yD ? void 0 : yD.streakSavePrice) && void 0 !== ED ? ED : null, BD = null !== (aD = null === yD || void 0 === yD ? void 0 : yD.streakFreezePrice) && void 0 !== aD ? aD : null, JD = null !== qD, RD = (0, cD.useMemo)((() => {
          if (!JD) return null;
          const DD = function(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let cD = ED - 1; cD >= ED - aD; cD--)
              if (!DD.has(cD)) return DD.has(cD - 1) ? cD : null;
            return null
          }(new Set((0, AE.q)(TD)), KD);
          return null !== DD && null !== CD && DD >= CD.first && DD <= CD.last ? null : DD
        }), [JD, TD, KD, CD]), XD = null !== RD || null !== BD, [oD, LD] = (0, cD.useState)(0), xD = (0, cD.useMemo)((() => {
          var DD;
          const ED = null === CD ? null : null !== (DD = CD.endedAt) && void 0 !== DD ? DD : Date.now(),
            aD = Math.max(Date.now() + SD, null === ED ? 0 : ED + 3e5);
          return aD > Date.now() ? aD : null
        }), [SD, CD, TD, oD]);
        (0, cD.useEffect)((() => {
          if (null === xD || !XD) return;
          const DD = setTimeout((() => {
            FD().finally((() => {
              LD((DD => DD + 1))
            }))
          }), xD - Date.now());
          return () => {
            clearTimeout(DD)
          }
        }), [xD, XD, FD]);
        const iD = (0, cD.useCallback)(((DD, ED) => {
            ND(null === DD ? null : {
              refusal: DD,
              day: ED
            })
          }), []),
          [zD, fD] = (0, cD.useState)(null),
          lD = null === MD || null === RD || MD.day !== RD && "dayChanged" !== MD.refusal || "inGame" === MD.refusal && null === xD ? null : MD.refusal,
          hD = (0, AE.t)(KD),
          {
            weeks: YD,
            daysPlayed: UD,
            streak: pD
          } = (0, cD.useMemo)((() => {
            const {
              first: DD,
              last: ED
            } = (0, AE.l)(eD, KD);
            let aD = 0;
            for (const cD of GD) cD >= DD && cD <= ED && !rD.has(cD) && aD++;
            return {
              weeks: KE(GD, DD, ED),
              daysPlayed: aD,
              streak: (0, AE.j)(GD, KD)
            }
          }), [GD, KD, eD, rD]),
          gD = (0, cD.useMemo)((() => {
            const DD = [{
              value: "last12Months",
              label: jD("homePage:profileDaysPlayedLast12Months")
            }];
            for (let ED = hD; ED >= AE.f; ED--) DD.push({
              value: String(ED),
              label: String(ED)
            });
            return DD
          }), [hD, jD]),
          ZD = (0, cD.useMemo)((() => new Intl.DateTimeFormat(VD.code, {
            month: "short",
            timeZone: "UTC"
          })), [VD.code]),
          dD = (0, cD.useMemo)((() => AE.u.map((DD => ({
            value: DD,
            label: jD(HE[DD])
          })))), [jD]),
          DE = (0, cD.useCallback)((DD => {
            if ("mouse" !== DD.pointerType) return;
            const ED = QE(DD.target),
              aD = DD.target === DD.currentTarget || DD.target instanceof HTMLElement && DD.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === ED && aD || wD(ED)
          }), []),
          EE = (0, cD.useCallback)((DD => {
            "mouse" === DD.pointerType && wD(null)
          }), []),
          aE = (0, cD.useCallback)((DD => {
            wD(QE(DD.target))
          }), []),
          cE = (0, cD.useCallback)((() => {
            wD(null)
          }), []);
        return (0, tD.jsxs)(OD.c, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [vD && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: jD("homePage:profileDaysPlayed")
            }), (0, tD.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: jD("homePage:profileDaysPlayedHidden")
            })]
          }), !vD && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, tD.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === UD ? jD("homePage:profileDaysPlayedCountOne") : jD("homePage:profileDaysPlayedCount", {
                  count: UD.toLocaleString(VD.code)
                })
              }), pD > 0 && (0, tD.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: jD("homePage:profileDaysPlayedStreak", {
                  count: pD.toLocaleString(VD.code)
                })
              }), (null !== qD || null !== BD) && (0, tD.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== RD && null !== qD && (0, tD.jsx)(tE.d, {
                  day: RD,
                  today: KD,
                  played: GD,
                  price: qD,
                  disabled: null !== xD,
                  userContext: uD,
                  onSaved: FD,
                  onError: iD
                }), null !== BD && (0, tD.jsx)(QD.d, {
                  held: null !== (mD = null === yD || void 0 === yD ? void 0 : yD.streakFreezes) && void 0 !== mD ? mD : 0,
                  price: BD,
                  disabled: null !== xD,
                  userContext: uD,
                  onBought: FD,
                  onError: fD
                })]
              }), (0, tD.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, tD.jsx)(PE.c, {
                  options: gD,
                  value: null !== (kD = gD.find((DD => DD.value === String(eD)))) && void 0 !== kD ? kD : gD[0],
                  onChange: DD => {
                    wD(null), bD("last12Months" === DD.value ? "last12Months" : Number(DD.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== sD && (0, tD.jsx)(PE.c, {
                  options: dD,
                  value: sD,
                  label: jD("homePage:profileVisibility"),
                  onChange: DD => {
                    DD.value !== sD && ID(DD.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, tD.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: DE,
              onPointerLeave: EE,
              onClick: aE,
              children: YD.map((DD => {
                let {
                  start: ED,
                  days: aD
                } = DD;
                const cD = function(DD) {
                  for (const ED of DD)
                    if (null !== ED && 1 === new Date(ED.day * TE.g).getUTCDate()) return ED.day;
                  return null
                }(aD);
                return (0, tD.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, tD.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === cD ? null : ZD.format(cD * TE.g)
                  }), aD.map(((DD, ED) => (0, tD.jsx)("div", {
                    className: AD()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === DD || void 0 === DD ? void 0 : DD.played,
                      PlayerProfilePlayGraphSaved: null !== DD && HD.has(DD.day),
                      PlayerProfilePlayGraphFrozen: null !== DD && rD.has(DD.day),
                      PlayerProfilePlayGraphOutside: null === DD,
                      PlayerProfilePlayGraphShown: null !== DD && DD.day === (null === WD || void 0 === WD ? void 0 : WD.day)
                    }),
                    "data-day": null === DD ? void 0 : DD.day
                  }, ED)))]
                }, ED)
              }))
            }), null !== WD && (0, tD.jsx)(NE.h, {
              reference: WD.element,
              placement: "top",
              className: "",
              onPressOutside: cE,
              children: rD.has(WD.day) ? jD("streakSave:frozenDay", {
                day: (0, GE.d)(VD.code, WD.day)
              }) : HD.has(WD.day) ? jD("streakSave:savedDay", {
                day: (0, GE.d)(VD.code, WD.day)
              }) : (0, GE.d)(VD.code, WD.day)
            }), null !== lD && (0, tD.jsx)(tE.f, {
              refusal: lD
            }), null === lD && null !== zD && (0, tD.jsx)(tE.f, {
              refusal: zD
            }), null === lD && null === zD && XD && null !== xD && (0, tD.jsx)(tE.i, {})]
          })]
        })
      })),
      qE = {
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
      BE = (Object.keys(qE), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function JE(DD) {
      if ("string" !== typeof DD) return null;
      const ED = DD.indexOf(":"),
        aD = DD.slice(0, ED),
        cD = DD.slice(ED + 1);
      return ED <= 0 || ! function(DD) {
        return "string" === typeof DD && Object.prototype.hasOwnProperty.call(qE, DD)
      }(aD) || ! function(DD) {
        return "string" === typeof DD && BE.test(DD)
      }(cD) ? null : {
        family: aD,
        month: cD
      }
    }

    function RE(DD) {
      return null !== JE(DD)
    }

    function XE(DD) {
      return qE[JE(DD).family]
    }

    function oE(DD) {
      const [ED, aD] = DD.split("-").map(Number);
      return Date.UTC(ED, aD - 1, 1)
    }
    var LE = aD(1870),
      xE = aD(5785),
      iE = aD(1642);
    const zE = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function fE() {
      const {
        t: DD,
        selectedLanguage: ED
      } = (0, PD.H)(), aD = (0, cD.useMemo)((() => new Intl.DateTimeFormat(ED.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [ED.code]);
      return ED => {
        const {
          month: cD
        } = JE(ED);
        return DD(XE(ED).nameKey, {
          month: aD.format(oE(cD))
        })
      }
    }

    function lE(DD) {
      var ED;
      let {
        profileTags: aD
      } = DD;
      const {
        t: cD
      } = (0, PD.H)(), mD = fE(), kD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.tags.filter(RE)) && void 0 !== ED ? ED : [];
      return aD && 0 !== kD.length ? (0, tD.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, tD.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: cD("homePage:profileTagsTitle")
        }), (0, tD.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: kD.map((DD => {
            const ED = mD(DD);
            return (0, tD.jsx)("button", {
              type: "button",
              className: AD()("PlayerProfileTag", zE[XE(DD).rarity]),
              onClick: () => {
                var ED;
                LE.NotificationProvider.showCustomPopup({
                  body: (0, tD.jsx)(YE, {
                    tag: DD,
                    holders: aD.holders[DD],
                    detail: null === (ED = aD.details) || void 0 === ED ? void 0 : ED[DD]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: ED
            }, DD)
          }))
        })]
      }) : null
    }
    const hE = {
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

    function YE(DD) {
      let {
        tag: ED,
        holders: aD,
        detail: cD
      } = DD;
      const {
        t: mD
      } = (0, PD.H)(), kD = fE(), {
        rarity: TD,
        descriptionKey: vD
      } = XE(ED), nD = function(DD) {
        const {
          t: ED
        } = (0, PD.H)();
        if (!DD) return null;
        const aD = [];
        void 0 !== DD.place && aD.push(ED("homePage:profileTagDetailPlace", {
          place: DD.place
        }));
        const cD = void 0 !== DD.team ? hE[DD.team] : void 0;
        return cD && (aD.push(ED(cD.team)), void 0 !== DD.teamWon && aD.push(ED(DD.teamWon ? cD.won : cD.lost))), aD.length > 0 ? aD.join(" \xb7 ") : null
      }(cD);
      let sD = null;
      return 1 === aD ? sD = mD("homePage:profileTagOnlyHolder") : void 0 !== aD && (sD = mD("homePage:profileTagHolders", {
        count: aD
      })), (0, tD.jsxs)("div", {
        className: AD()("PlayerProfileTagDetail", zE[TD]),
        children: [(0, tD.jsxs)(iE.e, {
          children: [(0, tD.jsx)(xE.e, {
            tier: TD,
            className: "PlayerProfileTagDetailRarity"
          }), (0, tD.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: kD(ED)
          })]
        }), (0, tD.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, tD.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: mD(vD)
          }), null !== nD && (0, tD.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: nD
          }), null !== sD && (0, tD.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: sD
          })]
        })]
      })
    }
    var UE = aD(10858),
      pE = aD(10960);

    function gE(DD) {
      let {
        name: ED,
        isOwnProfile: aD,
        source: cD,
        goTo: mD,
        openFullList: kD,
        openOverlay: TD = UE.e
      } = DD;
      const {
        t: vD
      } = (0, PD.H)();
      return (0, tD.jsx)(pE.h, {
        className: "PlayerProfileMatchHistory",
        title: vD("matchHistory:title"),
        texts: (0, UE.d)(vD, ED, aD),
        source: cD,
        onOpen: DD => {
          TD({
            name: ED,
            isOwnProfile: aD,
            source: cD,
            start: {
              kind: "match",
              entry: DD
            },
            goTo: mD
          })
        },
        onSeeMore: kD,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var ZE = aD(7984),
      OE = aD(10974),
      dE = aD(10987),
      Da = aD(10943),
      Ea = aD(10837);
    const aa = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      ca = AE.u;
    var ma = aD(7410),
      ka = aD(5867);
    const Ta = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      va = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      na = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      sa = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function Ia(DD) {
      let {
        labelKey: ED,
        noteKey: aD,
        values: cD,
        valueLabelKeys: mD,
        value: kD,
        onChange: TD,
        className: vD
      } = DD;
      const {
        t: nD
      } = (0, PD.H)();
      return (0, tD.jsxs)("div", {
        className: void 0 === vD ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${vD}`,
        children: [(0, tD.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: nD(ED)
        }), void 0 !== aD && (0, tD.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: nD(aD)
        }), (0, tD.jsx)(ka.c, {
          options: cD.map((DD => ({
            value: DD,
            label: nD(mD[DD])
          }))),
          value: kD,
          onChange: TD,
          ariaLabel: nD(ED)
        })]
      })
    }

    function ua(DD) {
      let {
        privacy: ED,
        setPrivacy: aD
      } = DD;
      const {
        t: cD
      } = (0, PD.H)();
      return (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, tD.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: cD("friendsFeed:privacyTitle")
          }), (0, tD.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: cD("friendsFeed:privacySubtitle")
          })]
        }), (0, tD.jsx)(Ia, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: Ea.h,
          valueLabelKeys: na,
          value: ED.ffPlays,
          onChange: DD => {
            aD("ffPlays", DD)
          }
        }), (0, tD.jsx)(Ia, {
          labelKey: "friendsFeed:privacyStreaks",
          values: Ea.k,
          valueLabelKeys: sa,
          value: ED.ffStreaks,
          onChange: DD => {
            aD("ffStreaks", DD)
          }
        })]
      })
    }

    function ya(DD) {
      var ED;
      let {
        privacy: aD,
        setVisibility: cD,
        setFeedPrivacy: mD
      } = DD;
      const {
        t: kD
      } = (0, PD.H)(), TD = (0, ma.h)(aD), vD = null === TD || void 0 === TD ? void 0 : TD.profile, nD = null !== (ED = null === TD || void 0 === TD ? void 0 : TD.feed) && void 0 !== ED ? ED : null;
      return (0, tD.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, tD.jsx)(iE.e, {
          children: kD("homePage:profilePrivacy")
        }), (0, tD.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [aa.map((DD => {
            var ED;
            return (0, tD.jsx)(Ia, {
              labelKey: Ta[DD],
              noteKey: va[DD],
              values: ca,
              valueLabelKeys: HE,
              value: null !== (ED = null === vD || void 0 === vD ? void 0 : vD[DD]) && void 0 !== ED ? ED : null,
              onChange: ED => {
                cD(DD, ED)
              }
            }, DD)
          })), nD && (0, tD.jsx)(ua, {
            privacy: nD,
            setPrivacy: mD
          })]
        })]
      })
    }

    function Sa(DD) {
      let {
        privacy: ED,
        setVisibility: aD,
        feedPrivacy: mD,
        setFeedPrivacy: kD
      } = DD;
      const {
        t: TD
      } = (0, PD.H)(), vD = (0, cD.useMemo)((() => new ma.d), []);
      (0, cD.useEffect)((() => {
        vD.set({
          profile: ED,
          feed: mD
        })
      }), [vD, ED, mD]);
      const nD = (0, cD.useRef)(aD);
      nD.current = aD;
      const sD = (0, cD.useRef)(kD);
      sD.current = kD;
      const ID = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => () => {
        var DD;
        null === (DD = ID.current) || void 0 === DD || DD.tearDownNotification()
      }), []), (0, tD.jsxs)(OD.c, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var DD;
          null === (DD = ID.current) || void 0 === DD || DD.tearDownNotification(), ID.current = LE.NotificationProvider.showCustomPopup({
            body: (0, tD.jsx)(ya, {
              privacy: vD,
              setVisibility: (DD, ED) => {
                nD.current(DD, ED)
              },
              setFeedPrivacy: (DD, ED) => {
                sD.current(DD, ED)
              }
            })
          })
        },
        children: [(0, tD.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, tD.jsx)(ND.e, {
            name: "lock"
          })
        }), (0, tD.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, tD.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: TD("homePage:profilePrivacy")
          }), (0, tD.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: TD("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, tD.jsx)(ND.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const Ca = (0, cD.lazy)(JD.e),
      Fa = 2e3;

    function ja(DD) {
      var ED, aD, mD;
      let {
        profile: kD,
        isOwnProfile: TD,
        userContext: vD,
        loginMode: nD,
        ownPrivacy: {
          privacy: sD,
          setVisibility: ID
        },
        friendsFeed: uD,
        ownAchievementsPlayer: yD,
        refetchProfile: SD,
        matchHistorySource: CD
      } = DD;
      const FD = (0, sE.useNavigatePreserveSearch)(),
        VD = (0, cD.useCallback)((DD => {
          ID("playDays", DD)
        }), [ID]),
        eD = (0, OE.f)(TD, kD ? (0, Da.N)(kD) : null),
        bD = kD && (null !== (ED = kD.urlId) && void 0 !== ED ? ED : kD.player.name.toLowerCase()),
        [WD, wD] = (0, cD.useState)(null),
        MD = (0, cD.useCallback)((() => {
          wD(bD)
        }), [bD]);
      if ((0, cD.useEffect)((() => {
          if (null === bD) return;
          const DD = setTimeout((() => {
            wD(bD)
          }), Fa);
          return () => {
            clearTimeout(DD)
          }
        }), [bD]), !kD) return null !== WD && wD(null), (0, tD.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, tD.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, tD.jsx)(jD.c, {})
        })
      });
      const AD = TD && vD.playerHasRank("youtuber"),
        PD = null === vE || void 0 === vE ? void 0 : vE.Loader,
        ND = !PD || WD === bD,
        GD = eD.clips,
        KD = (0, ZE.h)({
          urlId: kD.urlId,
          name: kD.player.name
        });
      return (0, tD.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === nD && (0, tD.jsx)(dD, {
          mode: "prominent"
        }), (0, tD.jsx)(bE, {
          profile: kD
        }), (0, tD.jsx)(lE, {
          profileTags: kD.profileTags
        }), TD && (0, tD.jsx)(jE, {}), void 0 !== kD.playDays && (0, tD.jsx)(rE, {
          playDays: kD.playDays,
          hidden: !0 === kD.playDaysHidden,
          extraPlayedDay: TD && void 0 !== kD.playDaysVisibility ? (0, nE.i)(kD.player.name) : null,
          visibility: null !== (aD = null === sD || void 0 === sD ? void 0 : sD.playDays) && void 0 !== aD ? aD : null,
          onVisibilityChange: VD,
          userContext: vD,
          ownStreak: TD ? kD : null,
          streakSaveWaitMs: TD && null !== (mD = kD.streakSaveWaitMs) && void 0 !== mD ? mD : 0,
          lastInGameDays: TD ? (0, nE.e)(kD.player.name) : null,
          onStreakSaved: SD
        }, kD.player.name), null !== CD && (0, tD.jsx)(gE, {
          name: kD.player.name,
          isOwnProfile: TD,
          source: CD,
          goTo: FD,
          openFullList: () => {
            const DD = (0, ZE.c)({
              urlId: kD.urlId,
              name: kD.player.name
            });
            null === DD ? (0, UE.e)({
              name: kD.player.name,
              isOwnProfile: TD,
              source: CD,
              start: {
                kind: "list"
              },
              goTo: FD
            }) : FD(DD)
          }
        }, `matchHistory:${bD}`), null !== GD && (0, tD.jsx)(dE.b, {
          clips: GD,
          saver: eD.saver,
          goTo: FD,
          openFullList: null === KD ? null : () => {
            FD(KD)
          }
        }, `savedMatches:${kD.player.name}:${String(eD.sample)}`), PD && (0, tD.jsx)(cD.Suspense, {
          fallback: null,
          children: (0, tD.jsx)(PD, {
            player: TD ? yD : kD.player,
            isOwnProfile: TD,
            onSettled: MD
          }, bD)
        }), ND && (0, tD.jsxs)(tD.Fragment, {
          children: [(kD.socialLinks.length > 0 || AD) && (0, tD.jsx)(ME.e, {
            socialLinks: kD.socialLinks,
            editable: AD,
            userContext: vD,
            onLinksUpdated: SD
          }), (0, tD.jsx)(wE, {
            releasedGames: kD.releasedGames
          }), uD.feed && (0, tD.jsx)(cD.Suspense, {
            fallback: null,
            children: (0, tD.jsx)(Ca, {
              feed: uD.feed
            })
          }), ("quiet" === nD || "quietSignOutOnly" === nD) && (0, tD.jsx)(dD, {
            mode: nD
          }), TD && void 0 !== kD.privacy && null !== sD && (0, tD.jsx)(Sa, {
            privacy: sD,
            setVisibility: ID,
            feedPrivacy: uD.privacy,
            setFeedPrivacy: uD.setPrivacy
          })]
        })]
      })
    }
    var Va = aD(3966),
      ea = aD(85);

    function ba() {
      var DD, ED, aD, MD;
      const PD = (0, sD.r)(),
        {
          playerName: ND,
          playerUrlName: GD
        } = (0, mD.z)(),
        rD = (0, mD.o)(),
        xD = (0, kD.c)(rD.pathname),
        zD = xD && ("urlId" in xD ? `urlId:${xD.urlId}` : `name:${xD.lowerCaseName}`),
        fD = (0, cD.useRef)(zD);
      fD.current = zD;
      const {
        userContext: lD,
        isUserContextUpdating: hD
      } = (0, SD.d)(), YD = (0, cD.useRef)(null), gD = (0, cD.useRef)(null), ZD = (0, cD.useRef)(null), OD = (0, cD.useRef)(!1), dD = (0, cD.useRef)(null), [DE, EE] = (0, cD.useState)((() => {
        const DD = xD && eD.b.peek(lD, xD);
        return DD ? {
          status: "loaded",
          profile: DD,
          playerKey: zD
        } : {
          status: "loading"
        }
      })), [aE, cE] = (0, cD.useState)(0);
      (0, cD.useEffect)(VD.i, []), (0, yD.d)();
      const nE = (0, bD.p)(),
        {
          isOwnPath: IE,
          ownNamePlayer: uE,
          ownAchievementsPlayer: yE
        } = function(DD, ED, aD) {
          var mD;
          const kD = ED.getPlayerName(),
            TD = !aD && null !== DD && "lowerCaseName" in DD && "" !== kD && DD.lowerCaseName === kD.toLowerCase(),
            vD = (0, cD.useMemo)((() => ({
              name: kD
            })), [kD]);
          (0, cD.useEffect)((() => {
            TD && (null === vE || void 0 === vE || vE.prefetch(ED, vD))
          }), [TD, ED]);
          const nD = null !== (mD = ED.getPlayerCosmetics().nameColour) && void 0 !== mD ? mD : kE.d,
            sD = (0, cD.useMemo)((() => {
              const DD = ED.getPlayerRanks();
              return {
                name: kD,
                ranks: DD,
                nameColour: (0, TE.Yb)(DD, nD)
              }
            }), [ED, kD, nD]);
          return {
            isOwnPath: TD,
            ownNamePlayer: sD,
            ownAchievementsPlayer: vD
          }
        }(xD, lD, hD),
        [SE] = (0, cD.useState)("loading" === DE.status && !IE);
      (0, cD.useEffect)((() => {
        var DD, ED;
        if (hD) return;
        if (!xD) return void EE({
          status: "notFound",
          playerKey: zD
        });
        const aD = "urlId" in xD && (null === (DD = gD.current) || void 0 === DD ? void 0 : DD.urlId) === xD.urlId && ZD.current === lD;
        if (aD && OD.current) return;
        const cD = aD ? null : eD.b.peek(lD, xD);
        let mD = !1;
        const kD = DD => "loaded" === DD.status && (DD.playerKey === zD || "urlId" in xD && DD.profile.urlId === xD.urlId);
        cD ? (ZD.current = lD, OD.current = !1, EE({
          status: "loaded",
          profile: cD,
          playerKey: zD
        }), eD.b.invalidate(xD)) : EE((DD => kD(DD) ? DD : {
          status: "loading"
        }));
        return (null !== (ED = (0, nD.e)(lD, xD)) && void 0 !== ED ? ED : (0, vD.e)(lD, xD)).then((DD => {
          mD || ("loaded" === DD.status && (ZD.current = lD, OD.current = !0), EE((ED => "failed" === DD.status && kD(ED) ? ED : {
            ...DD,
            playerKey: zD
          })))
        })), () => {
          mD = !0
        }
      }), [hD, zD, lD, aE]);
      const CE = "loading" === DE.status || DE.playerKey === zD || "loaded" === DE.status && !!xD && "urlId" in xD && DE.profile.urlId === xD.urlId ? DE : {
          status: "loading"
        },
        FE = "loaded" === CE.status ? CE.profile : null,
        jE = "loading" === CE.status ? null : (0, vD.b)(CE),
        VE = null !== FE && void 0 !== FE && FE.urlId ? (0, kD.g)({
          urlId: FE.urlId,
          name: FE.player.name
        }) : null;
      (0, ID.h)(VE);
      const eE = null !== FE && void 0 !== FE && FE.player.cosmetics.profileEffect ? wD.h[FE.player.cosmetics.profileEffect] : void 0,
        bE = null !== FE && !hD && lD.getPlayerName().toLowerCase() === FE.player.name.toLowerCase(),
        WE = (0, RD.e)(null === FE || void 0 === FE ? void 0 : FE.player.name),
        wE = bE || IE;
      gD.current = FE;
      const ME = (0, cD.useCallback)((() => {
          if (!xD) return Promise.resolve(!1);
          eD.b.invalidate(xD);
          const DD = eD.b.get(lD, xD).then((ED => {
            const aD = dD.current;
            return aD && aD !== DD ? aD : fD.current === zD && (OD.current = !0, EE({
              status: "loaded",
              profile: ED,
              playerKey: zD
            }), !0)
          })).catch((ED => {
            console.error("Failed to refresh user profile", ED);
            const aD = dD.current;
            return !(!aD || aD === DD) && aD
          }));
          return dD.current = DD, DD
        }), [zD, lD]),
        AE = (0, cD.useMemo)((() => function(DD) {
          return null !== DD && void 0 !== DD && DD.privacy ? DD.privacy : void 0 === (null === DD || void 0 === DD ? void 0 : DD.playDaysVisibility) ? null : {
            playDays: DD.playDaysVisibility
          }
        }(FE)), [FE]),
        PE = (0, JD.i)(lD, wE ? JD.f : WE && null !== (DD = null === FE || void 0 === FE ? void 0 : FE.urlId) && void 0 !== DD ? DD : null),
        NE = PE.refetch,
        GE = (0, cD.useCallback)((DD => ("playDays" !== DD && "timePlayed" !== DD || NE(), ME())), [ME, NE]),
        tE = function(DD, ED, aD, mD) {
          const {
            picks: kD,
            setPick: TD
          } = (0, qD.b)(DD, ED, BD, mD, "Failed to set profile visibility");
          return {
            privacy: (0, cD.useMemo)((() => null === aD ? null : {
              ...aD,
              ...kD
            }), [aD, kD]),
            setVisibility: TD
          }
        }(lD, null !== (ED = null === FE || void 0 === FE ? void 0 : FE.player.name) && void 0 !== ED ? ED : null, AE, GE),
        KE = function(DD) {
          const {
            userContext: ED,
            isUserContextUpdating: aD
          } = (0, SD.d)(), cD = (0, pD.j)({
            enabled: DD && !aD
          });
          return DD && null !== cD ? ED.isLoggedIn() ? cD.length > 0 ? "quiet" : oD.featureFlags.useLogin ? "quietSignOutOnly" : null : cD.length > 0 ? "prominent" : null : null
        }(wE),
        {
          isEditingName: HE,
          startEditingName: QE,
          stopEditingName: rE,
          onOwnNameChanged: qE
        } = function(DD, ED, aD, mD) {
          const TD = (0, sE.useNavigatePreserveSearch)(),
            [vD, nD] = (0, cD.useState)(!1),
            sD = (0, cD.useRef)(null);
          return (0, cD.useEffect)((() => {
            nD(!1)
          }), [DD]), {
            isEditingName: vD,
            startEditingName: (0, cD.useCallback)((DD => {
              sD.current = DD, nD(!0)
            }), []),
            stopEditingName: (0, cD.useCallback)((() => {
              nD(!1)
            }), []),
            onOwnNameChanged: (0, cD.useCallback)((DD => {
              var cD;
              const vD = sD.current;
              sD.current = null;
              const ID = null !== vD && (null === (cD = ED.current) || void 0 === cD ? void 0 : cD.player.name) === vD.player.name && ED.current.urlId === vD.urlId;
              (0, ea.unstable_batchedUpdates)((() => {
                nD(!1), ID && vD.urlId && aD((ED => "loaded" !== ED.status || ED.profile.urlId !== vD.urlId ? ED : {
                  ...ED,
                  profile: {
                    ...ED.profile,
                    player: {
                      ...ED.profile.player,
                      name: DD
                    }
                  }
                }))
              })), ID && (vD.urlId ? mD() : TD((0, kD.g)({
                name: DD
              }), {
                replace: !0
              }))
            }), [mD, ED, aD])
          }
        }(zD, gD, EE, ME);
      ! function(DD, ED, aD, mD, TD) {
        const vD = (0, sE.useNavigatePreserveSearch)(),
          nD = (0, cD.useRef)(null);
        (0, cD.useEffect)((() => {
          if (TD || !DD) return;
          if (ED) return void(nD.current = {
            playerKey: aD,
            userContext: mD
          });
          const cD = nD.current;
          if (nD.current = null, (null === cD || void 0 === cD ? void 0 : cD.playerKey) !== aD || cD.userContext === mD) return;
          const sD = mD.getPlayerName();
          sD ? vD((0, kD.g)({
            name: sD
          }), {
            replace: !0
          }) : (0, sE.navigateToHomePage)()
        }), [TD, DD, ED, aD, mD])
      }(FE, bE, zD, lD, hD), (0, LD.b)((() => {
        HE ? rE() : (0, WD.j)()
      }));
      const BE = (0, cD.useRef)(!1);
      (0, cD.useEffect)((() => {
        BE.current = (0, uD.f)(rD.state) || BE.current && (0, ID.f)(rD.state)
      }), [rD.key]);
      const JE = !(0, ID.e)(VE, rD.pathname);
      (0, cD.useEffect)((() => {
        BE.current && FE && bE && JE && (BE.current = !1, QE(FE))
      }), [FE, bE, JE, zD, QE]), (0, QD.k)(bE ? FE : null, lD, ME);
      const RE = (0, HD.o)().version;
      (0, cD.useEffect)((() => {
        RE > 0 && bE && ME()
      }), [RE]);
      const XE = "loading" === CE.status && IE,
        oE = lD.getPlayerCosmetics(),
        LE = (0, cD.useRef)(null);
      LE.current = XE ? oE : null;
      const xE = FE ? FE.player.cosmetics : oE,
        iE = function(DD, ED, aD, mD) {
          const kD = (0, cD.useCallback)((() => {
            var DD, cD, kD;
            const TD = null !== (DD = null === (cD = ED.current) || void 0 === cD ? void 0 : cD.player.cosmetics) && void 0 !== DD ? DD : null === mD || void 0 === mD ? void 0 : mD.current;
            return !(!TD || null === (kD = aD.current) || void 0 === kD || !kD.isReady()) && (aD.current.setAllCosmetics(TD), !0)
          }), [ED, aD, mD]);
          return (0, cD.useEffect)((() => {
            if (!DD) return;
            let ED, aD = !1;
            const cD = () => {
              aD || kD() || (ED = setTimeout(cD, 100))
            };
            return cD(), () => {
              aD = !0, clearTimeout(ED)
            }
          }), [DD, kD]), kD
        }(FE, gD, YD, LE),
        zE = (0, Va.g)("matchHistory"),
        fE = (0, cD.useMemo)((() => xD && !hD ? (0, OE.b)(lD, xD, bE, zE) : null), [zD, lD, hD, bE, zE]),
        lE = mE();
      return (0, tD.jsxs)("div", {
        className: AD()("PlayerProfile", nE, {
          PlayerProfilePortrait: PD,
          PlayerProfileShownAtOnce: !SE
        }),
        children: [jE && (0, tD.jsx)(TD.b, {
          meta: jE
        }), (0, tD.jsx)(WD.e, {
          effect: eE && (0, tD.jsx)(eE, {}),
          children: FE && !hD && !bE && oD.featureFlags.useSocialFeatures && (0, tD.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, tD.jsx)(XD.d, {
              playerName: FE.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === CE.status && !XE && (0, tD.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, tD.jsx)(jD.c, {})
        }), ("notFound" === CE.status || "failed" === CE.status) && (0, tD.jsx)(KD, {
          status: CE.status,
          shownName: null !== GD && void 0 !== GD ? GD : ND,
          onRetry: () => {
            cE((DD => DD + 1))
          }
        }), (FE || XE) && (0, tD.jsxs)("div", {
          className: AD()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== vE
          }),
          children: [(0, tD.jsxs)("div", {
            ref: lE,
            className: "PlayerProfileLeft",
            children: [(bE || !FE) && (0, tD.jsx)(iD, {
              player: null !== (aD = null === FE || void 0 === FE ? void 0 : FE.player) && void 0 !== aD ? aD : uE,
              isEditing: null !== FE && HE,
              onEdit: FE ? () => {
                QE(FE)
              } : void 0,
              onClose: rE,
              onRenamed: qE
            }), FE && !bE && (0, tD.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, tD.jsx)(CD.c, {
                text: (0, FD.p)(FE.player.ranks, FE.player.name, FE.player.nameColour),
                friendBadgeFor: WE ? FE.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, tD.jsx)("div", {
              className: AD()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (MD = xE.back) && void 0 !== MD ? MD : "back_none")
              }),
              children: (0, tD.jsx)(VD.d, {
                ref: YD,
                loadingOutfit: xE,
                onReady: () => {
                  iE()
                }
              })
            }), (bE || !FE) && (0, tD.jsx)(UD, {
              previewRef: YD,
              isProfileLoading: !FE,
              isPageReady: null !== FE && JE,
              onClosed: () => {
                ME()
              }
            })]
          }), (0, tD.jsx)(ja, {
            profile: FE,
            isOwnProfile: bE,
            userContext: lD,
            loginMode: KE,
            ownPrivacy: tE,
            friendsFeed: PE,
            ownAchievementsPlayer: yE,
            refetchProfile: ME,
            matchHistorySource: fE
          })]
        })]
      })
    }
  },
  10987: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => SD,
      c: () => FD,
      f: () => CD
    });
    aD(10867);
    var cD = aD(70),
      mD = aD(10964),
      kD = aD(1522),
      TD = aD(1870),
      vD = aD(2040),
      nD = aD(2012),
      sD = aD(1911),
      ID = aD(10946),
      uD = aD(10943),
      yD = aD(1435);

    function SD(DD) {
      let {
        clips: ED,
        saver: aD,
        goTo: TD,
        openFullList: nD
      } = DD;
      const {
        t: sD
      } = (0, kD.H)(), [ID, uD] = (0, cD.useState)(!1), SD = CD(ED);
      if (0 === SD.length) return null;
      const jD = SD.length > mD.g && !ID;
      return (0, yD.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, yD.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: sD("matchHistory:savedMatches")
        }), (0, yD.jsx)(FD, {
          clips: jD ? SD.slice(0, mD.g) : SD,
          saver: aD,
          goTo: TD
        }), jD && (0, yD.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === nD ? uD(!0) : nD()
          },
          ...(0, vD.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: sD("matchHistory:seeMore")
        })]
      })
    }

    function CD(DD) {
      const {
        removed: ED
      } = (0, ID.o)();
      return DD.filter((DD => !ED.has(DD.key)))
    }

    function FD(DD) {
      let {
        clips: ED,
        saver: aD,
        goTo: mD
      } = DD;
      const {
        t: SD,
        selectedLanguage: CD
      } = (0, kD.H)(), [FD, jD] = (0, cD.useState)(new Set), [VD] = (0, cD.useState)(Date.now), eD = (0, kD.p)(CD.code, "homePage:profileTimeAgo");
      return (0, yD.jsx)("div", {
        className: "MatchHistoryRows",
        children: ED.map((DD => {
          const ED = (0, uD.u)(DD.game);
          return (0, yD.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, yD.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                mD((0, uD.G)(DD.key, DD.game))
              },
              ...(0, vD.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: DD.game
              }),
              children: [(0, yD.jsx)(sD.e, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, yD.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, yD.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === ED ? DD.game : SD(ED)
                }), (0, yD.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: SD("homePage:profileTimeAgo", {
                    time: (0, uD.H)(eD, DD.at, VD)
                  })
                })]
              }), (0, yD.jsx)("span", {
                className: "VisuallyHidden",
                children: SD("matchHistory:watch")
              })]
            }), null !== aD && (0, yD.jsx)(nD.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: SD("matchHistory:removeSaved"),
              title: SD("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: FD.has(DD.clipId),
              onClick: () => {
                !async function(DD, ED) {
                  const {
                    clipId: aD
                  } = ED;
                  if (!0 !== await TD.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  jD((DD => new Set([...DD, aD])));
                  const cD = await DD.remove(aD);
                  jD((DD => {
                    const ED = new Set(DD);
                    return ED.delete(aD), ED
                  })), cD ? (0, ID.g)(ED.key) : TD.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(aD, DD)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: DD.game
              },
              children: (0, yD.jsx)(sD.e, {
                name: "trash-can"
              })
            })]
          }, DD.clipId)
        }))
      })
    }
  },
  39765: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7789),
      TD = aD(1522),
      vD = aD(1911),
      nD = aD(2012),
      sD = aD(2062),
      ID = aD(1870),
      uD = aD(5155),
      yD = aD(1583),
      SD = aD(1435);
    const CD = {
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

    function FD(DD) {
      let {
        platform: ED
      } = DD;
      const aD = "youtube" === ED;
      return (0, SD.jsxs)("span", {
        className: mD()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: aD
        }),
        children: [aD && (0, SD.jsx)(uD.d, {
          variant: "white"
        }), !aD && (0, SD.jsx)(vD.e, {
          name: CD[ED].icon,
          kit: "brands"
        })]
      })
    }

    function jD(DD) {
      let {
        platform: ED,
        link: aD,
        editable: cD,
        userContext: mD,
        onLinksUpdated: uD
      } = DD;
      const {
        t: jD
      } = (0, TD.H)(), VD = CD[ED];
      if (!aD && !cD) return null;

      function eD() {
        var DD;
        if (!mD || !uD) return;
        ID.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: VD.name
            }
          },
          prefixText: kD.r[ED],
          placeholderText: "playBloxd",
          initialValue: null !== (DD = null === aD || void 0 === aD ? void 0 : aD.handle) && void 0 !== DD ? DD : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: aD ? "general:remove" : void 0
        }).getResult().then((async DD => {
          if ("notificationTornDown" !== DD && null !== DD) try {
            "submit" === DD.type ? await sD.b.setSocialLink(mD, ED, DD.value) : await sD.b.clearSocialLink(mD, ED), uD()
          } catch (aD) {
            console.error("Failed to update social link", aD), ID.NotificationProvider.showAlertPopup({
              title: aD.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (aD) {
        const DD = `@${aD.handle}`;
        return (0, SD.jsxs)(yD.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": VD.color
          },
          href: aD.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, SD.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, SD.jsx)(FD, {
              platform: ED
            }), (0, SD.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, SD.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: DD
              })
            })]
          }), cD && (0, SD.jsx)(yD.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, nD.cb)({
              stopPropagation: !0
            }),
            onClick: DD => {
              DD.stopPropagation(), DD.preventDefault(), eD()
            },
            children: (0, SD.jsx)(vD.e, {
              name: "pen-to-square"
            })
          }), !cD && (0, SD.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, SD.jsx)(vD.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, SD.jsxs)(yD.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": VD.color
        },
        ...(0, nD.cb)(),
        onClick: () => {
          eD()
        },
        children: [(0, SD.jsx)(FD, {
          platform: ED
        }), (0, SD.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, SD.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: VD.name
          }), (0, SD.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: jD("homePage:profileSocialLinkAdd")
          })]
        }), (0, SD.jsx)(yD.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, SD.jsx)(vD.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function VD(DD) {
      let {
        socialLinks: ED,
        editable: aD = !1,
        userContext: cD,
        onLinksUpdated: mD
      } = DD;
      if (!aD && 0 === ED.length) return null;
      const TD = new Map(ED.map((DD => [DD.platform, DD]))),
        vD = aD ? kD.o : ED.map((DD => DD.platform));
      return (0, SD.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, SD.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: vD.map((DD => (0, SD.jsx)(jD, {
            platform: DD,
            link: TD.get(DD),
            editable: aD,
            userContext: cD,
            onLinksUpdated: mD
          }, DD)))
        })
      })
    }
  },
  10844: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      f: () => vD,
      i: () => sD
    });
    var cD = aD(70),
      mD = aD(2062),
      kD = aD(10851);

    function TD() {
      return aD.e(188).then((() => aD(44665)))
    }
    const vD = "own";

    function nD(DD, ED, aD) {
      return mD.b.setFriendsFeedPrivacy(DD, ED, aD)
    }

    function sD(DD, ED) {
      var aD;
      const [sD, ID] = (0, cD.useState)(null), [uD, yD] = (0, cD.useState)(null), SD = (0, cD.useRef)({
        userContext: DD,
        target: ED
      });
      SD.current = {
        userContext: DD,
        target: ED
      };
      const CD = (0, cD.useRef)(0),
        FD = (0, cD.useCallback)(((DD, ED) => {
          const aD = () => SD.current.userContext === DD && SD.current.target === ED;
          if (!aD()) return Promise.resolve(!1);
          const cD = ++CD.current;
          return yD(null), mD.b.getFriendsFeed(DD, ED === vD ? null : ED).then((mD => {
            if (cD !== CD.current || !aD()) return !1;
            const kD = null === mD.ffEntries ? null : {
              entries: mD.ffEntries,
              players: mD.ffPlayers,
              isOwn: ED === vD,
              viewerName: DD.getPlayerName(),
              fetchedAt: Date.now()
            };
            return ID({
              userContext: DD,
              target: ED,
              feed: kD,
              privacy: mD.ffPrivacy
            }), yD(null), !0
          }), (mD => (console.error("Failed to get the friends feed", mD), cD === CD.current && aD() && yD({
            userContext: DD,
            target: ED
          }), !1)))
        }), []),
        jD = (0, cD.useCallback)((() => {
          CD.current++
        }), []),
        VD = (0, cD.useCallback)((() => null === ED ? Promise.resolve(!1) : FD(DD, ED)), [DD, ED, FD]),
        {
          picks: eD,
          setPick: bD
        } = (0, kD.b)(DD, ED, nD, VD, "Failed to set friends feed privacy");
      (0, cD.useEffect)((() => {
        if (null !== ED) return TD(), FD(DD, ED), jD
      }), [DD, ED, FD, jD]);
      const WD = (null === sD || void 0 === sD ? void 0 : sD.target) === ED && sD.userContext === DD ? sD : null,
        wD = (0, cD.useMemo)((() => null !== WD && void 0 !== WD && WD.privacy ? {
          ...WD.privacy,
          ...eD
        } : null), [WD, eD]);
      let MD = "waiting";
      return WD ? MD = "answered" : (null === uD || void 0 === uD ? void 0 : uD.target) === ED && uD.userContext === DD && (MD = "failed"), {
        feed: null !== (aD = null === WD || void 0 === WD ? void 0 : WD.feed) && void 0 !== aD ? aD : null,
        privacy: wD,
        answer: MD,
        setPrivacy: bD,
        refetch: VD
      }
    }
  },
  10851: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(70),
      mD = aD(1870);

    function kD(DD, ED, aD) {
      const cD = {
        ...DD
      };
      return cD[ED] = aD, cD
    }

    function TD(DD, ED, aD, TD, vD) {
      const [nD, sD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)(ED);
      ID !== ED && (uD(ED), sD(null));
      const yD = (0, cD.useRef)({}),
        SD = (0, cD.useRef)(0),
        CD = (0, cD.useRef)(null),
        FD = (0, cD.useRef)({}),
        jD = (0, cD.useRef)(!0);
      (0, cD.useEffect)((() => (jD.current = !0, () => {
        jD.current = !1
      })), []);
      const VD = (0, cD.useCallback)(((DD, ED, aD) => {
          sD((cD => {
            const mD = (null === cD || void 0 === cD ? void 0 : cD.userContext) === DD ? cD.bySection : {};
            return {
              userContext: DD,
              bySection: kD(mD, ED, aD)
            }
          }))
        }), []),
        eD = (0, cD.useCallback)(((ED, cD) => {
          var nD;
          const sD = ++SD.current;
          yD.current[ED] = sD, VD(DD, ED, cD);
          const ID = () => yD.current[ED] === sD;
          FD.current[ED] = (null !== (nD = FD.current[ED]) && void 0 !== nD ? nD : Promise.resolve()).then((() => aD(DD, ED, cD))).then((() => {
            var aD;
            const mD = (null === (aD = CD.current) || void 0 === aD ? void 0 : aD.userContext) === DD ? CD.current.bySection : {};
            CD.current = {
              userContext: DD,
              bySection: kD(mD, ED, cD)
            }, ID() && TD(ED)
          }), (aD => {
            if (console.error(vD, ED, aD), ID()) {
              if (jD.current) {
                VD(DD, ED, (() => {
                  var aD;
                  return (null === (aD = CD.current) || void 0 === aD ? void 0 : aD.userContext) === DD ? CD.current.bySection[ED] : void 0
                })());
                const cD = null === aD || void 0 === aD ? void 0 : aD.errorMessageForUser;
                mD.NotificationProvider.showAlertPopup({
                  title: null !== cD && void 0 !== cD ? cD : "general:error",
                  confirmText: "general:ok"
                })
              }
              TD(ED).then((aD => {
                aD && jD.current && ID() && VD(DD, ED, void 0)
              }))
            }
          }))
        }), [DD, aD, TD, vD, VD]);
      return {
        picks: (0, cD.useMemo)((() => {
          const ED = {},
            aD = (null === nD || void 0 === nD ? void 0 : nD.userContext) === DD ? nD.bySection : {};
          for (const DD of Object.keys(aD)) {
            const cD = aD[DD];
            void 0 !== cD && (ED[DD] = cD)
          }
          return ED
        }), [nD, DD]),
        setPick: eD
      }
    }
  },
  39753: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      f: () => TD
    });
    var cD = aD(2772),
      mD = aD(2062);
    const kD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(DD, ED) {
        DD !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = DD;
        for (const [cD, mD] of ED) this.pending.set(cD, mD);
        if (null !== this.timer) return;
        const aD = this.lastSentAt + 1100 - Date.now();
        aD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const ED = Array.from(this.pending, (DD => {
          let [ED, aD] = DD;
          return {
            La: ED,
            xa: aD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aD = ++this.sends;
        for (const {
            La: mD
          }
          of ED) this.latestSend.set(mD, aD);
        const cD = DD => {
            for (const {
                La: cD
              }
              of ED) this.latestSend.get(cD) === aD && (DD ? this.unsaved.delete(cD) : this.unsaved.set(cD, aD))
          },
          kD = this.heldWaiters;
        this.heldWaiters = [];
        const TD = mD.b.updateCosmetics(DD, ED).then((() => (cD(!0), !0)), (DD => (console.error("Failed to update cosmetics", DD), cD(!1), !1))),
          vD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vD, TD]).then((DD => {
          let [ED, aD] = DD;
          return this.sendsInFlight--, ED && aD
        })), this.inFlight.then((DD => {
          for (const ED of kD) ED(DD)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(DD) {
        return [...this.unsaved.values()].some((ED => ED > DD))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function TD() {
      const DD = kD.sendCount;
      return {
        whenSaved: async () => {
          const ED = await kD.whenSaved();
          return kD.failedSince(DD) ? "failed" : ED ? "saved" : "unsaved"
        }
      }
    }

    function vD(DD, ED) {
      for (const [aD, cD] of ED) DD.setPlayerCosmetics(aD, cD);
      if (null === cD.gameBridge.latest("connectedGame").websocketUrl) kD.save(DD, ED);
      else
        for (const [aD, mD] of ED) cD.gameBridge.send("updateMyCosmetic", {
          La: aD,
          xa: mD
        })
    }
  },
  39746: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD,
      g: () => sD,
      i: () => FD,
      m: () => CD
    });
    var cD = aD(412),
      mD = aD(1574),
      kD = aD(1530),
      TD = aD(1456),
      vD = aD(2475);
    const nD = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function sD(DD) {
      return nD[DD]
    }

    function ID(DD) {
      return (0, vD.b)(DD) ? "outdated" : DD instanceof cD.e ? 429 === DD.httpCode ? "busy" : "server" : "offline"
    }

    function uD(DD, ED, aD) {
      return (0, TD.postJsonWithMetricsCookiesAndJsonResponse)(`${kD.clientSideServerUrls.indexUrl}${ED}`, aD, {
        retries: 3
      }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", ED, DD), {
        outcome: "failed",
        failure: ID(DD)
      })))
    }

    function yD(DD) {
      return "outcome" in DD && "failed" === DD.outcome
    }

    function SD(DD) {
      return console.error("Error when trying to get with new name from DB", DD), {
        outcome: "refused",
        message: DD
      }
    }
    async function CD(DD) {
      const ED = await uD(DD, "/index/name/random", {});
      return yD(ED) ? ED : "err" in ED ? SD(ED.err) : (DD.setPlayerName(ED.name), {
        outcome: "changed",
        name: ED.name
      })
    }
    async function FD(DD, ED) {
      const aD = await uD(DD, "/index/name/update", {
        name: ED
      });
      return yD(aD) ? aD : "err" in aD ? SD(aD.err) : aD.nameExists ? {
        outcome: "taken"
      } : (DD.setPlayerName(ED), {
        outcome: "changed",
        name: ED
      })
    }

    function jD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const cD = 1 === ED ? 1 : 10 ** (ED - 1),
        kD = String(cD + Math.floor(aD() * (10 ** ED - cD)));
      return `${DD.slice(0,mD.j-ED)}${kD}`
    }
    const VD = [1, 2, 3, 4];
    async function eD(DD, ED) {
      const aD = await FD(DD, ED);
      if ("taken" !== aD.outcome) return aD;
      for (const cD of VD) {
        const aD = jD(ED, cD),
          mD = await FD(DD, aD);
        if ("taken" !== mD.outcome) return mD
      }
      return {
        outcome: "taken"
      }
    }
  },
  10837: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => mD,
      k: () => kD
    });
    const cD = 50,
      mD = ["gameAndTime", "gameOnly", "hidden"],
      kD = ["shown", "hidden"]
  },
  10734: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);