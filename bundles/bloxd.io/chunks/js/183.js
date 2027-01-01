export const id = 183;
export const ids = [183];
export const modules = {
  10941: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      d: () => GC
    });
    var IC = zC(5884),
      wC = zC(4947),
      cC = zC(6091),
      gC = zC(1449);

    function yC(CC) {
      switch (CC.kind) {
        case "xpBoost":
          return {
            kind: "xpBoost", multiplier: CC.multiplier
          };
        case "gameGold":
          return {
            kind: "gameCurrency", currency: CC.currency, amount: CC.amount
          };
        default:
          return null
      }
    }

    function kC(CC) {
      let {
        item: FC
      } = CC;
      if ("giftVoucher" === FC.kind) {
        const CC = (0, IC.e)(FC.pack);
        return null === CC ? null : (0, gC.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: CC,
          alt: "",
          draggable: !1
        })
      }
      const zC = yC(FC);
      return null === zC ? null : (0, gC.jsx)(cC.e, {
        reward: zC
      })
    }

    function GC(CC, FC) {
      switch (CC.kind) {
        case "giftVoucher":
          return {
            title: (0, wC.j)(CC.pack), detail: FC("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: FC("metaInventory:xpBoostTitle", {
              multiplier: CC.multiplier
            }), detail: FC("metaInventory:xpBoostDetail", {
              minutes: CC.minutes
            })
          };
        case "gameGold":
          return {
            title: FC(`metaInventory:goldTitle_${CC.currency}`, {
              amount: CC.amount
            }), detail: FC(`metaInventory:goldArrives_${CC.currency}`)
          }
      }
    }
  },
  10947: (CC, FC, zC) => {
    function IC(CC) {
      switch (CC.kind) {
        case "giftVoucher":
          return `voucher:${CC.pack}`;
        case "xpBoost":
          return `boost:${CC.multiplier}:${CC.minutes}`;
        case "gameGold":
          return `gold:${CC.currency}:${CC.amount}`
      }
    }

    function wC(CC) {
      const FC = new Map;
      for (const wC of CC) {
        var zC;
        const CC = IC(wC);
        FC.set(CC, [...null !== (zC = FC.get(CC)) && void 0 !== zC ? zC : [], wC])
      }
      return [...FC.entries()].map((CC => {
        let [FC, zC] = CC;
        return {
          key: FC,
          items: [...zC].sort(((CC, FC) => {
            var zC, IC;
            return (null !== (zC = CC.expiresAt) && void 0 !== zC ? zC : 1 / 0) - (null !== (IC = FC.expiresAt) && void 0 !== IC ? IC : 1 / 0) || CC.createdAt - FC.createdAt
          }))
        }
      }))
    }
    zC.d(FC, {
      e: () => wC
    })
  },
  39699: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => MC
    });
    var IC = zC(81),
      wC = zC(1631),
      cC = zC(1598),
      gC = zC(119),
      yC = zC(39701),
      kC = zC(1473),
      GC = zC(1992),
      vC = zC(2346),
      pC = zC(1918),
      nC = zC(1449);

    function MC(CC) {
      var FC;
      let {
        onRenamed: zC,
        passEscape: MC = !1,
        autoFocus: NC = !1
      } = CC;
      const {
        t: iC
      } = (0, cC.D)(), {
        userContext: tC
      } = (0, kC.d)(), [JC, fC] = (0, IC.useState)(null !== (FC = tC.getPlayerName()) && void 0 !== FC ? FC : ""), [UC, SC] = (0, IC.useState)(null), [PC, WC] = (0, IC.useState)(!1), VC = (0, IC.useRef)(null), aC = (0, IC.useRef)(zC);
      aC.current = zC;
      const HC = (0, IC.useRef)(!0);

      function RC(CC) {
        CC !== JC && ((0, wC.i)(CC) ? (CC = (0, wC.l)(CC), SC(iC("homePage:nameCharacters"))) : SC(null), VC.current && VC.current.value.slice(0, wC.g) !== CC && (VC.current.value = CC), fC(CC))
      }
      return (0, IC.useEffect)((() => (HC.current = !0, () => {
        HC.current = !1
      })), []), (0, IC.useEffect)((() => {
        var CC;
        fC(null !== (CC = tC.getPlayerName()) && void 0 !== CC ? CC : "")
      }), [tC]), (0, IC.useEffect)((() => {
        const CC = VC.current;
        NC && CC && (CC.focus(), CC.setSelectionRange(CC.value.length, CC.value.length))
      }), []), (0, nC.jsxs)(nC.Fragment, {
        children: [(0, nC.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, nC.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [gC.featureFlags.canChangeName && (0, nC.jsx)(vC.e, {
              className: "EnterName",
              placeholderText: iC("homePage:enterName"),
              maxLength: wC.g,
              defaultValue: JC,
              onValueChange: CC => {
                RC(CC)
              },
              forcedText: PC || !gC.featureFlags.canChangeName ? JC : null,
              blurOnEnter: !0,
              passEscape: MC,
              domRef: VC
            }), (0, nC.jsx)(GC.h, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                RC((0, wC.e)())
              },
              children: (0, nC.jsx)(pC.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !gC.featureFlags.canChangeName && (0, nC.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, wC.d)(JC, !gC.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, nC.jsx)(GC.h, {
            className: "ChooseNameButton",
            disabled: PC || JC === tC.getPlayerName(),
            onClick: () => {
              JC.length < wC.h ? SC(iC("homePage:changeNameMinLengthError", {
                length: wC.h
              })) : JC.length > wC.g ? SC(iC("homePage:changeNameMaxLengthError", {
                length: wC.g
              })) : (WC(!0), SC(null), (0, yC.i)(tC, JC).then((CC => {
                var FC;
                "changed" === CC.outcome && (null === (FC = aC.current) || void 0 === FC || FC.call(aC, CC.name));
                HC.current && (WC(!1), "taken" === CC.outcome ? SC(iC("homePage:nameTaken")) : "refused" === CC.outcome ? SC(CC.message) : "failed" === CC.outcome && SC(iC((0, yC.e)(CC.failure))))
              })))
            },
            children: iC("general:choose")
          })]
        }), UC && (0, nC.jsx)("div", {
          className: "ChooseAccNameError",
          children: UC
        })]
      })
    }
  },
  39711: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      h: () => vC
    });
    var IC = zC(1598),
      wC = zC(119),
      cC = zC(8020),
      gC = zC(1473),
      yC = zC(1992),
      kC = zC(1918),
      GC = zC(1449);

    function vC(CC) {
      return wC.featureFlags.useLogin && (null !== CC.loggedInInfo || CC.isLoggedIn())
    }

    function pC(CC) {
      let {
        className: FC
      } = CC;
      const {
        t: zC
      } = (0, IC.D)(), {
        userContext: wC
      } = (0, gC.d)();
      return vC(wC) ? (0, GC.jsxs)(yC.V, {
        onClick: () => {
          (0, cC.e)(wC.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: wC.type
        },
        className: FC,
        children: [(0, GC.jsx)(kC.d, {
          name: "right-from-bracket"
        }), zC("auth:signOut")]
      }) : null
    }
  },
  39690: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => Dz
    });
    var IC = zC(81),
      wC = zC(2081),
      cC = zC(822),
      gC = zC(2200),
      yC = zC(5365),
      kC = zC(5351),
      GC = zC(1470),
      vC = zC(2191),
      pC = zC(5369),
      nC = zC(8146),
      MC = zC(1473),
      NC = zC(2715),
      iC = zC(810),
      tC = zC(2009),
      JC = zC(3846),
      fC = zC(3882),
      UC = zC(8065),
      SC = zC(8417),
      PC = zC(3499),
      WC = zC(1420),
      VC = zC.n(WC),
      aC = zC(1598),
      HC = zC(1918),
      RC = zC(1992),
      OC = zC(1449);

    function bC(CC) {
      let {
        status: FC,
        shownName: zC,
        onRetry: IC
      } = CC;
      const {
        t: wC
      } = (0, aC.D)();
      return (0, OC.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, OC.jsx)(HC.d, {
          name: "face-dizzy"
        }), (0, OC.jsxs)("div", {
          className: "PlayerProfileErrorText",
          children: ["notFound" === FC && wC("socialBar:playerNotFound", {
            playerName: zC
          }), "deleted" === FC && wC("socialBar:playerDeletedAccount"), "failed" === FC && wC("playerProfile:loadFailed")]
        }), "failed" === FC && (0, OC.jsx)(RC.h, {
          onClick: IC,
          children: wC("general:tryAgain")
        })]
      })
    }
    var xC = zC(11184),
      ZC = zC(7850),
      EC = zC(2052),
      QC = zC(11072);

    function DC(CC) {
      return null !== CC && void 0 !== CC && CC.privacy ? CC.privacy : void 0 === (null === CC || void 0 === CC ? void 0 : CC.playDaysVisibility) ? null : {
        playDays: CC.playDaysVisibility
      }
    }

    function uC(CC, FC, zC) {
      return EC.d.setProfileVisibility(CC, FC, zC)
    }

    function qC(CC, FC, zC, wC) {
      const {
        picks: cC,
        setPick: gC
      } = (0, QC.e)(CC, FC, uC, wC, "Failed to set profile visibility");
      return {
        privacy: (0, IC.useMemo)((() => null === zC ? null : {
          ...zC,
          ...cC
        }), [zC, cC]),
        setVisibility: gC
      }
    }
    var dC = zC(11063),
      hC = zC(2803),
      TC = zC(7387),
      BC = zC(119),
      XC = zC(7872),
      mC = zC(39699);

    function LC(CC) {
      let {
        player: FC,
        isEditing: zC,
        onEdit: IC,
        onClose: wC,
        onRenamed: cC
      } = CC;
      const {
        t: gC
      } = (0, aC.D)();
      if (zC) return (0, OC.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, OC.jsx)(mC.b, {
          onRenamed: cC,
          passEscape: !0,
          autoFocus: !0
        }), (0, OC.jsx)(RC.bb, {
          className: "PlayerProfileNameEditorCancel",
          onClick: wC,
          children: gC("general:cancel")
        })]
      });
      const yC = (0, OC.jsx)(NC.d, {
          text: (0, iC.r)(FC.ranks, FC.name, FC.nameColour),
          breakNamesAtGaps: !0
        }),
        kC = (0, OC.jsx)(HC.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return IC ? (0, OC.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: gC("playerProfile:changeName"),
        onClick: IC,
        children: [yC, kC]
      }) : (0, OC.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [yC, kC]
      })
    }
    var lC = zC(1426),
      eC = zC(4956),
      sC = zC(39703),
      jC = zC(2251);
    const KC = 3e3;

    function YC(CC) {
      let {
        previewRef: FC,
        isProfileLoading: zC,
        isPageReady: wC,
        onClosed: cC
      } = CC;
      const {
        t: gC
      } = (0, aC.D)(), {
        userContext: yC
      } = (0, MC.d)(), kC = (0, lC.h)(), GC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        var CC;
        const zC = GC.current;
        !kC && zC && (GC.current = null, null !== (CC = FC.current) && void 0 !== CC && CC.isReady() && FC.current.setAllCosmetics(yC.getPlayerCosmetics()), zC.whenSaved().then((CC => {
          "saved" === CC ? cC() : "failed" === CC && jC.f.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [kC]);
      const vC = () => {
          GC.current = (0, sC.f)(), (0, eC.c)("profile")
        },
        pC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        kC && (pC.current = null)
      }), [kC]), (0, IC.useEffect)((() => {
        if (!wC || null === pC.current) return;
        const CC = setTimeout((() => {
          var CC;
          const FC = performance.now() - (null !== (CC = pC.current) && void 0 !== CC ? CC : -1 / 0);
          pC.current = null, FC <= KC && vC()
        }), 0);
        return () => {
          clearTimeout(CC)
        }
      }), [wC]), (0, OC.jsxs)(RC.h, {
        className: VC()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: zC
        }),
        onClick: () => {
          wC ? vC() : pC.current = performance.now()
        },
        children: [(0, OC.jsx)(HC.d, {
          name: "shirt"
        }), gC("general:customize")]
      })
    }
    var rC = zC(2980),
      AC = zC(3150),
      oC = zC(39711),
      CF = zC(1644);

    function FF(CC) {
      const {
        userContext: FC,
        isUserContextUpdating: zC
      } = (0, MC.d)(), IC = (0, rC.l)({
        enabled: CC && !zC
      });
      return CC && null !== IC ? FC.isLoggedIn() ? IC.length > 0 ? "quiet" : BC.featureFlags.useLogin ? "quietSignOutOnly" : null : IC.length > 0 ? "prominent" : null : null
    }

    function zF(CC) {
      let {
        mode: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), [wC, cC] = (0, IC.useState)(!1);
      return "prominent" === FC ? (0, OC.jsxs)(CF.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, OC.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, OC.jsx)(HC.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), zC("socialBar:logInToSaveProgress")]
        }), (0, OC.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: zC("savePrompt:popupBodyNoMinutes")
        }), (0, OC.jsx)(AC.d, {
          showProgressUpdateMessage: !0
        }), (0, OC.jsx)(oC.d, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, OC.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, OC.jsxs)(CF.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": wC,
          onClick: () => {
            cC(!wC)
          },
          children: [(0, OC.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, OC.jsx)(HC.d, {
              name: "user"
            })
          }), (0, OC.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, OC.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: zC("homePage:account")
            }), (0, OC.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: zC("quietSignOutOnly" === FC ? "auth:signOut" : BC.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, OC.jsx)(HC.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), wC && (0, OC.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== FC && (0, OC.jsx)(AC.d, {
            showProgressUpdateMessage: !0
          }), (0, OC.jsx)(oC.d, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var IF = zC(1258),
      wF = zC(2825);
    const cF = "--profile-name-size",
      gF = "PlayerProfileNameOwnRow";

    function yF(CC) {
      var FC;
      CC.style.removeProperty(cF), CC.classList.remove(gF);
      const zC = CC.querySelector(".PlayerProfileName"),
        IC = null === zC || void 0 === zC ? void 0 : zC.querySelector(".TextFromServerEntityName"),
        wC = CC.querySelector(".PlayerProfileModel");
      if (!zC || !IC || !wC || 0 === wC.offsetWidth || !(0, IF.b)(GC.f)) return;
      const cC = parseFloat(getComputedStyle(zC).fontSize),
        gC = CC.clientWidth;
      zC.style.width = "max-content", zC.style.maxWidth = "none";
      const yC = Math.max(0, zC.getBoundingClientRect().width - IC.getBoundingClientRect().width);
      zC.style.removeProperty("width"), zC.style.removeProperty("max-width");
      const {
        fontPx: kC,
        ownRow: vC
      } = (0, wF.d)(null !== (FC = IC.textContent) && void 0 !== FC ? FC : "", {
        besidePx: gC - wC.offsetWidth - parseFloat(getComputedStyle(CC).columnGap),
        rowPx: gC,
        extraEm: yC / cC,
        letterSpacingPx: parseFloat(getComputedStyle(IC).letterSpacing) || 0,
        maxFontPx: cC
      });
      kC < cC && CC.style.setProperty(cF, `${kC}px`), CC.classList.toggle(gF, vC)
    }

    function kF() {
      const CC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const zC = () => {
          yF(FC)
        };
        zC(), window.addEventListener("resize", zC);
        const IC = FC.querySelector(".PlayerProfileModel"),
          wC = IC && "undefined" !== typeof ResizeObserver ? new ResizeObserver(zC) : null;
        return IC && (null === wC || void 0 === wC || wC.observe(IC)), () => {
          window.removeEventListener("resize", zC), null === wC || void 0 === wC || wC.disconnect()
        }
      })), CC
    }

    function GF(CC, FC, zC, wC) {
      const cC = (0, IC.useCallback)((() => {
        var CC, IC, cC;
        const gC = null !== (CC = null === (IC = FC.current) || void 0 === IC ? void 0 : IC.player.cosmetics) && void 0 !== CC ? CC : null === wC || void 0 === wC ? void 0 : wC.current;
        return !(!gC || null === (cC = zC.current) || void 0 === cC || !cC.isReady()) && (zC.current.setAllCosmetics(gC), !0)
      }), [FC, zC, wC]);
      return (0, IC.useEffect)((() => {
        if (!CC) return;
        let FC, zC = !1;
        const IC = () => {
          zC || cC() || (FC = setTimeout(IC, 100))
        };
        return IC(), () => {
          zC = !0, clearTimeout(FC)
        }
      }), [CC, cC]), cC
    }
    var vF = zC(450),
      pF = zC(169);
    const nF = (0, zC(5311).e)() ? {
      Loader: (0, IC.lazy)((() => Promise.all([zC.e(322), zC.e(317), zC.e(320), zC.e(324), zC.e(356), zC.e(216)]).then((() => zC(45259))))),
      prefetch: (CC, FC) => {
        zC.e(323).then((() => zC(42835))).then((zC => {
          zC.prefetchPlayerAchievements(CC, FC)
        })).catch((CC => {
          console.warn("Failed to prefetch a profile's achievements", CC)
        }))
      }
    } : null;

    function MF(CC, FC, zC) {
      var wC;
      const cC = FC.getPlayerName(),
        gC = !zC && null !== CC && "lowerCaseName" in CC && "" !== cC && CC.lowerCaseName === cC.toLowerCase(),
        yC = (0, IC.useMemo)((() => ({
          name: cC
        })), [cC]);
      (0, IC.useEffect)((() => {
        gC && (null === nF || void 0 === nF || nF.prefetch(FC, yC))
      }), [gC, FC]);
      const kC = null !== (wC = FC.getPlayerCosmetics().nameColour) && void 0 !== wC ? wC : vF.c,
        GC = (0, IC.useMemo)((() => {
          const CC = FC.getPlayerRanks();
          return {
            name: cC,
            ranks: CC,
            nameColour: (0, pF.Tb)(CC, kC)
          }
        }), [FC, cC, kC]);
      return {
        isOwnPath: gC,
        ownNamePlayer: GC,
        ownAchievementsPlayer: yC
      }
    }
    var NF = zC(7771);
    zC(10936);

    function iF(CC) {
      return CC.items.filter((CC => CC.isNew)).length
    }
    var tF = zC(2068),
      JF = zC(7492),
      fF = zC(10941),
      UF = zC(10947),
      SF = zC(8421),
      PF = zC(5459);
    const WF = 6;

    function VF() {
      const {
        t: CC
      } = (0, aC.D)(), {
        userContext: FC
      } = (0, MC.d)(), zC = (0, PF.B)(FC);
      if (null === zC || 0 === zC.items.length) return null;
      const IC = (0, UF.e)(zC.items),
        wC = iF(zC) > 0;
      return (0, OC.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, OC.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, OC.jsx)(JF.c, {}), CC("metaInventory:title")]
        }), (0, OC.jsxs)(tF.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: SF.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, OC.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: IC.slice(0, WF).map((CC => (0, OC.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, OC.jsx)(fF.b, {
                item: CC.items[0]
              }), CC.items.length > 1 && (0, OC.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", CC.items.length]
              })]
            }, CC.key)))
          }), (0, OC.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [wC && (0, OC.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: CC("metaInventory:new")
            }), CC("metaInventory:seeAll"), (0, OC.jsx)(HC.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function aF(CC) {
      let {
        icon: FC,
        label: zC,
        value: IC,
        tone: wC
      } = CC;
      return (0, OC.jsxs)(CF.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${wC}`,
        children: [(0, OC.jsx)(HC.d, {
          name: FC,
          className: "PlayerProfileStatIcon"
        }), (0, OC.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, OC.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: zC
          }), (0, OC.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: IC
          })]
        })]
      })
    }
    var HF = zC(6068);

    function RF(CC) {
      var FC;
      let {
        profile: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, aC.D)();
      let cC = IC("homePage:profileUnknown");
      if (zC.lastOnline) {
        const CC = (0, aC.q)(wC.code, "homePage:profileTimeAgo");
        cC = IC("homePage:profileTimeAgo", {
          time: (0, pF.Y)(CC, zC.lastOnline, Date.now())
        })
      }
      let gC = IC("homePage:profileUnknown");
      zC.accountCreatedAt && (gC = new Date(zC.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const yC = null !== (FC = zC.matchesPlayed) && void 0 !== FC ? FC : 0;
      return (0, OC.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== zC.timePlayedHidden && (0, OC.jsx)(aF, {
          tone: "indigo",
          icon: "hourglass",
          label: IC("homePage:profileTimePlayed"),
          value: (0, HF.e)(zC.totalPlayMinutes)
        }), (0, OC.jsx)(aF, {
          tone: "teal",
          icon: "wifi",
          label: IC("homePage:profileLastOnline"),
          value: cC
        }), (0, OC.jsx)(aF, {
          tone: "pink",
          icon: "calendar",
          label: IC("homePage:profileJoined"),
          value: gC
        }), yC > 0 && (0, OC.jsx)(aF, {
          tone: "orange",
          icon: "swords",
          label: IC("homePage:profileMatchesPlayed"),
          value: yC.toLocaleString()
        })]
      })
    }
    var OF = zC(7304);

    function bF(CC) {
      let {
        releasedGames: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)();
      return (0, OC.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, OC.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: zC("homePage:profileReleasedGames")
        }), 0 === FC.length && (0, OC.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: zC("homePage:profileNoReleasedGames")
        }), FC.length > 0 && (0, OC.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: FC.map((CC => (0, OC.jsx)(OF.g, {
            source: {
              type: "preview",
              preview: CC
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, CC.schematicId)))
        })]
      })
    }
    var xF = zC(39720),
      ZF = zC(7779);

    function EF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      for (let IC = FC - 1; IC >= FC - zC; IC--)
        if (!CC.has(IC)) return CC.has(IC - 1) ? IC : null;
      return null
    }
    var QF = zC(6171),
      DF = zC(1889),
      uF = zC(7852),
      qF = zC(7861);

    function dF(CC) {
      for (const FC of CC)
        if (null !== FC && 1 === new Date(FC.day * pF.h).getUTCDate()) return FC.day;
      return null
    }

    function hF(CC, FC, zC) {
      const IC = [];
      for (let wC = zC - (0, ZF.p)(zC); wC + ZF.d > FC; wC -= ZF.d) {
        const cC = [];
        for (let IC = wC; IC < wC + ZF.d; IC++) cC.push(IC < FC || IC > zC ? null : {
          day: IC,
          played: CC.has(IC)
        });
        IC.push({
          start: wC,
          days: cC
        })
      }
      return IC
    }
    const TF = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function BF(CC) {
      return CC instanceof HTMLElement && void 0 !== CC.dataset.day ? {
        element: CC,
        day: Number(CC.dataset.day)
      } : null
    }
    const XF = (0, IC.memo)((function(CC) {
        var FC, zC, wC, cC;
        let {
          playDays: gC,
          hidden: yC,
          extraPlayedDay: kC,
          visibility: GC,
          onVisibilityChange: vC,
          userContext: pC,
          ownStreak: nC,
          streakSaveWaitMs: MC,
          lastInGameDays: NC,
          onStreakSaved: iC
        } = CC;
        const {
          t: tC,
          selectedLanguage: JC
        } = (0, aC.D)(), [fC, UC] = (0, IC.useState)("last12Months"), [SC, PC] = (0, IC.useState)(null), [WC, HC] = (0, IC.useState)(null), {
          played: RC,
          lastDay: bC
        } = (0, IC.useMemo)((() => {
          const CC = new Set((0, ZF.o)(gC));
          return null !== kC && CC.add(kC), {
            played: CC,
            lastDay: Math.max((0, ZF.k)(), ...CC)
          }
        }), [gC, kC]), xC = (0, IC.useMemo)((() => new Set(null === nC || void 0 === nC ? void 0 : nC.savedPlayDays)), [null === nC || void 0 === nC ? void 0 : nC.savedPlayDays]), EC = (0, IC.useMemo)((() => new Set(null === nC || void 0 === nC ? void 0 : nC.frozenPlayDays)), [null === nC || void 0 === nC ? void 0 : nC.frozenPlayDays]), QC = null !== (FC = null === nC || void 0 === nC ? void 0 : nC.streakSavePrice) && void 0 !== FC ? FC : null, DC = null !== (zC = null === nC || void 0 === nC ? void 0 : nC.streakFreezePrice) && void 0 !== zC ? zC : null, uC = null !== QC, qC = (0, IC.useMemo)((() => {
          if (!uC) return null;
          const CC = EF(new Set((0, ZF.o)(gC)), bC);
          return null !== CC && null !== NC && CC >= NC.first && CC <= NC.last ? null : CC
        }), [uC, gC, bC, NC]), dC = null !== qC || null !== DC, [hC, TC] = (0, IC.useState)(0), BC = (0, IC.useMemo)((() => {
          var CC;
          const FC = null === NC ? null : null !== (CC = NC.endedAt) && void 0 !== CC ? CC : Date.now(),
            zC = Math.max(Date.now() + MC, null === FC ? 0 : FC + 3e5);
          return zC > Date.now() ? zC : null
        }), [MC, NC, gC, hC]);
        (0, IC.useEffect)((() => {
          if (null === BC || !dC) return;
          const CC = setTimeout((() => {
            iC().finally((() => {
              TC((CC => CC + 1))
            }))
          }), BC - Date.now());
          return () => {
            clearTimeout(CC)
          }
        }), [BC, dC, iC]);
        const XC = (0, IC.useCallback)(((CC, FC) => {
            HC(null === CC ? null : {
              refusal: CC,
              day: FC
            })
          }), []),
          [mC, LC] = (0, IC.useState)(null),
          lC = null === WC || null === qC || WC.day !== qC && "dayChanged" !== WC.refusal || "inGame" === WC.refusal && null === BC ? null : WC.refusal,
          eC = (0, ZF.s)(bC),
          {
            weeks: sC,
            daysPlayed: jC,
            streak: KC
          } = (0, IC.useMemo)((() => {
            const {
              first: CC,
              last: FC
            } = (0, ZF.j)(fC, bC);
            let zC = 0;
            for (const IC of RC) IC >= CC && IC <= FC && !EC.has(IC) && zC++;
            return {
              weeks: hF(RC, CC, FC),
              daysPlayed: zC,
              streak: (0, ZF.g)(RC, bC)
            }
          }), [RC, bC, fC, EC]),
          YC = (0, IC.useMemo)((() => {
            const CC = [{
              value: "last12Months",
              label: tC("homePage:profileDaysPlayedLast12Months")
            }];
            for (let FC = eC; FC >= ZF.e; FC--) CC.push({
              value: String(FC),
              label: String(FC)
            });
            return CC
          }), [eC, tC]),
          rC = (0, IC.useMemo)((() => new Intl.DateTimeFormat(JC.code, {
            month: "short",
            timeZone: "UTC"
          })), [JC.code]),
          AC = (0, IC.useMemo)((() => ZF.v.map((CC => ({
            value: CC,
            label: tC(TF[CC])
          })))), [tC]),
          oC = (0, IC.useCallback)((CC => {
            if ("mouse" !== CC.pointerType) return;
            const FC = BF(CC.target),
              zC = CC.target === CC.currentTarget || CC.target instanceof HTMLElement && CC.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === FC && zC || PC(FC)
          }), []),
          FF = (0, IC.useCallback)((CC => {
            "mouse" === CC.pointerType && PC(null)
          }), []),
          zF = (0, IC.useCallback)((CC => {
            PC(BF(CC.target))
          }), []),
          IF = (0, IC.useCallback)((() => {
            PC(null)
          }), []);
        return (0, OC.jsxs)(CF.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [yC && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: tC("homePage:profileDaysPlayed")
            }), (0, OC.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: tC("homePage:profileDaysPlayedHidden")
            })]
          }), !yC && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, OC.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === jC ? tC("homePage:profileDaysPlayedCountOne") : tC("homePage:profileDaysPlayedCount", {
                  count: jC.toLocaleString(JC.code)
                })
              }), KC > 0 && (0, OC.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: tC("homePage:profileDaysPlayedStreak", {
                  count: KC.toLocaleString(JC.code)
                })
              }), (null !== QC || null !== DC) && (0, OC.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== qC && null !== QC && (0, OC.jsx)(qF.e, {
                  day: qC,
                  today: bC,
                  played: RC,
                  price: QC,
                  disabled: null !== BC,
                  userContext: pC,
                  onSaved: iC,
                  onError: XC
                }), null !== DC && (0, OC.jsx)(ZC.b, {
                  held: null !== (wC = null === nC || void 0 === nC ? void 0 : nC.streakFreezes) && void 0 !== wC ? wC : 0,
                  price: DC,
                  disabled: null !== BC,
                  userContext: pC,
                  onBought: iC,
                  onError: LC
                })]
              }), (0, OC.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, OC.jsx)(QF.d, {
                  options: YC,
                  value: null !== (cC = YC.find((CC => CC.value === String(fC)))) && void 0 !== cC ? cC : YC[0],
                  onChange: CC => {
                    PC(null), UC("last12Months" === CC.value ? "last12Months" : Number(CC.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== GC && (0, OC.jsx)(QF.d, {
                  options: AC,
                  value: GC,
                  label: tC("homePage:profileVisibility"),
                  onChange: CC => {
                    CC.value !== GC && vC(CC.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, OC.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: oC,
              onPointerLeave: FF,
              onClick: zF,
              children: sC.map((CC => {
                let {
                  start: FC,
                  days: zC
                } = CC;
                const IC = dF(zC);
                return (0, OC.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, OC.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === IC ? null : rC.format(IC * pF.h)
                  }), zC.map(((CC, FC) => (0, OC.jsx)("div", {
                    className: VC()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === CC || void 0 === CC ? void 0 : CC.played,
                      PlayerProfilePlayGraphSaved: null !== CC && xC.has(CC.day),
                      PlayerProfilePlayGraphFrozen: null !== CC && EC.has(CC.day),
                      PlayerProfilePlayGraphOutside: null === CC,
                      PlayerProfilePlayGraphShown: null !== CC && CC.day === (null === SC || void 0 === SC ? void 0 : SC.day)
                    }),
                    "data-day": null === CC ? void 0 : CC.day
                  }, FC)))]
                }, FC)
              }))
            }), null !== SC && (0, OC.jsx)(DF.i, {
              reference: SC.element,
              placement: "top",
              className: "",
              onPressOutside: IF,
              children: EC.has(SC.day) ? tC("streakSave:frozenDay", {
                day: (0, uF.c)(JC.code, SC.day)
              }) : xC.has(SC.day) ? tC("streakSave:savedDay", {
                day: (0, uF.c)(JC.code, SC.day)
              }) : (0, uF.c)(JC.code, SC.day)
            }), null !== lC && (0, OC.jsx)(qF.h, {
              refusal: lC
            }), null === lC && null !== mC && (0, OC.jsx)(qF.h, {
              refusal: mC
            }), null === lC && null === mC && dC && null !== BC && (0, OC.jsx)(qF.k, {})]
          })]
        })
      })),
      mF = {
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
      LF = (Object.keys(mF), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function lF(CC) {
      return "string" === typeof CC && Object.prototype.hasOwnProperty.call(mF, CC)
    }

    function eF(CC) {
      return "string" === typeof CC && LF.test(CC)
    }

    function sF(CC) {
      if ("string" !== typeof CC) return null;
      const FC = CC.indexOf(":"),
        zC = CC.slice(0, FC),
        IC = CC.slice(FC + 1);
      return FC <= 0 || !lF(zC) || !eF(IC) ? null : {
        family: zC,
        month: IC
      }
    }

    function jF(CC) {
      return null !== sF(CC)
    }

    function KF(CC) {
      return mF[sF(CC).family]
    }

    function YF(CC) {
      const [FC, zC] = CC.split("-").map(Number);
      return Date.UTC(FC, zC - 1, 1)
    }
    var rF = zC(1874),
      AF = zC(5872),
      oF = zC(1692);
    const Cz = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Fz() {
      const {
        t: CC,
        selectedLanguage: FC
      } = (0, aC.D)(), zC = (0, IC.useMemo)((() => new Intl.DateTimeFormat(FC.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [FC.code]);
      return FC => {
        const {
          month: IC
        } = sF(FC);
        return CC(KF(FC).nameKey, {
          month: zC.format(YF(IC))
        })
      }
    }

    function zz(CC) {
      var FC;
      let {
        profileTags: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)(), wC = Fz(), cC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.tags.filter(jF)) && void 0 !== FC ? FC : [];
      return zC && 0 !== cC.length ? (0, OC.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, OC.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: IC("homePage:profileTagsTitle")
        }), (0, OC.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: cC.map((CC => {
            const FC = wC(CC);
            return (0, OC.jsx)("button", {
              type: "button",
              className: VC()("PlayerProfileTag", Cz[KF(CC).rarity]),
              onClick: () => {
                var FC;
                rF.NotificationProvider.showCustomPopup({
                  body: (0, OC.jsx)(cz, {
                    tag: CC,
                    holders: zC.holders[CC],
                    detail: null === (FC = zC.details) || void 0 === FC ? void 0 : FC[CC]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: FC
            }, CC)
          }))
        })]
      }) : null
    }
    const Iz = {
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

    function wz(CC) {
      const {
        t: FC
      } = (0, aC.D)();
      if (!CC) return null;
      const zC = [];
      void 0 !== CC.place && zC.push(FC("homePage:profileTagDetailPlace", {
        place: CC.place
      }));
      const IC = void 0 !== CC.team ? Iz[CC.team] : void 0;
      return IC && (zC.push(FC(IC.team)), void 0 !== CC.teamWon && zC.push(FC(CC.teamWon ? IC.won : IC.lost))), zC.length > 0 ? zC.join(" \xb7 ") : null
    }

    function cz(CC) {
      let {
        tag: FC,
        holders: zC,
        detail: IC
      } = CC;
      const {
        t: wC
      } = (0, aC.D)(), cC = Fz(), {
        rarity: gC,
        descriptionKey: yC
      } = KF(FC), kC = wz(IC);
      let GC = null;
      return 1 === zC ? GC = wC("homePage:profileTagOnlyHolder") : void 0 !== zC && (GC = wC("homePage:profileTagHolders", {
        count: zC
      })), (0, OC.jsxs)("div", {
        className: VC()("PlayerProfileTagDetail", Cz[gC]),
        children: [(0, OC.jsxs)(oF.c, {
          children: [(0, OC.jsx)(AF.b, {
            tier: gC,
            className: "PlayerProfileTagDetailRarity"
          }), (0, OC.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: cC(FC)
          })]
        }), (0, OC.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, OC.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: wC(yC)
          }), null !== kC && (0, OC.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: kC
          }), null !== GC && (0, OC.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: GC
          })]
        })]
      })
    }
    var gz = zC(11079),
      yz = zC(11201);

    function kz(CC) {
      let {
        name: FC,
        isOwnProfile: zC,
        source: IC,
        goTo: wC,
        openFullList: cC,
        openOverlay: gC = gz.g
      } = CC;
      const {
        t: yC
      } = (0, aC.D)();
      return (0, OC.jsx)(yz.d, {
        className: "PlayerProfileMatchHistory",
        title: yC("matchHistory:title"),
        texts: (0, gz.c)(yC, FC, zC),
        source: IC,
        onOpen: CC => {
          gC({
            name: FC,
            isOwnProfile: zC,
            source: IC,
            start: {
              kind: "match",
              entry: CC
            },
            goTo: wC
          })
        },
        onSeeMore: cC,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Gz = zC(8131),
      vz = zC(11218),
      pz = zC(11230),
      nz = zC(11175),
      Mz = zC(11054);
    const Nz = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      iz = ZF.v;
    var tz = zC(3981),
      Jz = zC(5950);
    const fz = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      Uz = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      Sz = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      Pz = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function Wz(CC) {
      let {
        labelKey: FC,
        noteKey: zC,
        values: IC,
        valueLabelKeys: wC,
        value: cC,
        onChange: gC,
        className: yC
      } = CC;
      const {
        t: kC
      } = (0, aC.D)();
      return (0, OC.jsxs)("div", {
        className: void 0 === yC ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${yC}`,
        children: [(0, OC.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: kC(FC)
        }), void 0 !== zC && (0, OC.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: kC(zC)
        }), (0, OC.jsx)(Jz.d, {
          options: IC.map((CC => ({
            value: CC,
            label: kC(wC[CC])
          }))),
          value: cC,
          onChange: gC,
          ariaLabel: kC(FC)
        })]
      })
    }

    function Vz(CC) {
      let {
        privacy: FC,
        setPrivacy: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)();
      return (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, OC.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: IC("friendsFeed:privacyTitle")
          }), (0, OC.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: IC("friendsFeed:privacySubtitle")
          })]
        }), (0, OC.jsx)(Wz, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: Mz.i,
          valueLabelKeys: Sz,
          value: FC.ffPlays,
          onChange: CC => {
            zC("ffPlays", CC)
          }
        }), (0, OC.jsx)(Wz, {
          labelKey: "friendsFeed:privacyStreaks",
          values: Mz.j,
          valueLabelKeys: Pz,
          value: FC.ffStreaks,
          onChange: CC => {
            zC("ffStreaks", CC)
          }
        })]
      })
    }

    function az(CC) {
      var FC;
      let {
        privacy: zC,
        setVisibility: IC,
        setFeedPrivacy: wC
      } = CC;
      const {
        t: cC
      } = (0, aC.D)(), gC = (0, tz.f)(zC), yC = null === gC || void 0 === gC ? void 0 : gC.profile, kC = null !== (FC = null === gC || void 0 === gC ? void 0 : gC.feed) && void 0 !== FC ? FC : null;
      return (0, OC.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, OC.jsx)(oF.c, {
          children: cC("homePage:profilePrivacy")
        }), (0, OC.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [Nz.map((CC => {
            var FC;
            return (0, OC.jsx)(Wz, {
              labelKey: fz[CC],
              noteKey: Uz[CC],
              values: iz,
              valueLabelKeys: TF,
              value: null !== (FC = null === yC || void 0 === yC ? void 0 : yC[CC]) && void 0 !== FC ? FC : null,
              onChange: FC => {
                IC(CC, FC)
              }
            }, CC)
          })), kC && (0, OC.jsx)(Vz, {
            privacy: kC,
            setPrivacy: wC
          })]
        })]
      })
    }

    function Hz(CC) {
      let {
        privacy: FC,
        setVisibility: zC,
        feedPrivacy: wC,
        setFeedPrivacy: cC
      } = CC;
      const {
        t: gC
      } = (0, aC.D)(), yC = (0, IC.useMemo)((() => new tz.e), []);
      (0, IC.useEffect)((() => {
        yC.set({
          profile: FC,
          feed: wC
        })
      }), [yC, FC, wC]);
      const kC = (0, IC.useRef)(zC);
      kC.current = zC;
      const GC = (0, IC.useRef)(cC);
      GC.current = cC;
      const vC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => () => {
        var CC;
        null === (CC = vC.current) || void 0 === CC || CC.tearDownNotification()
      }), []), (0, OC.jsxs)(CF.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var CC;
          null === (CC = vC.current) || void 0 === CC || CC.tearDownNotification(), vC.current = rF.NotificationProvider.showCustomPopup({
            body: (0, OC.jsx)(az, {
              privacy: yC,
              setVisibility: (CC, FC) => {
                kC.current(CC, FC)
              },
              setFeedPrivacy: (CC, FC) => {
                GC.current(CC, FC)
              }
            })
          })
        },
        children: [(0, OC.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, OC.jsx)(HC.d, {
            name: "lock"
          })
        }), (0, OC.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, OC.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: gC("homePage:profilePrivacy")
          }), (0, OC.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: gC("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, OC.jsx)(HC.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const Rz = (0, IC.lazy)(dC.e),
      Oz = 2e3;

    function bz(CC) {
      var FC, zC, wC;
      let {
        profile: cC,
        isOwnProfile: gC,
        userContext: yC,
        loginMode: kC,
        ownPrivacy: {
          privacy: GC,
          setVisibility: vC
        },
        friendsFeed: pC,
        ownAchievementsPlayer: nC,
        refetchProfile: MC,
        matchHistorySource: NC
      } = CC;
      const iC = (0, tF.useNavigatePreserveSearch)(),
        JC = (0, IC.useCallback)((CC => {
          vC("playDays", CC)
        }), [vC]),
        fC = (0, vz.e)(gC, cC ? (0, nz.W)(cC) : null),
        UC = cC && (null !== (FC = cC.urlId) && void 0 !== FC ? FC : cC.player.name.toLowerCase()),
        [SC, PC] = (0, IC.useState)(null),
        WC = (0, IC.useCallback)((() => {
          PC(UC)
        }), [UC]);
      if ((0, IC.useEffect)((() => {
          if (null === UC) return;
          const CC = setTimeout((() => {
            PC(UC)
          }), Oz);
          return () => {
            clearTimeout(CC)
          }
        }), [UC]), !cC) return null !== SC && PC(null), (0, OC.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, OC.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, OC.jsx)(tC.b, {})
        })
      });
      const VC = gC && yC.playerHasRank("youtuber"),
        aC = null === nF || void 0 === nF ? void 0 : nF.Loader,
        HC = !aC || SC === UC,
        RC = fC.clips,
        bC = (0, Gz.l)({
          urlId: cC.urlId,
          name: cC.player.name
        });
      return (0, OC.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === kC && (0, OC.jsx)(zF, {
          mode: "prominent"
        }), (0, OC.jsx)(RF, {
          profile: cC
        }), (0, OC.jsx)(zz, {
          profileTags: cC.profileTags
        }), gC && (0, OC.jsx)(VF, {}), void 0 !== cC.playDays && (0, OC.jsx)(XF, {
          playDays: cC.playDays,
          hidden: !0 === cC.playDaysHidden,
          extraPlayedDay: gC && void 0 !== cC.playDaysVisibility ? (0, NF.f)(cC.player.name) : null,
          visibility: null !== (zC = null === GC || void 0 === GC ? void 0 : GC.playDays) && void 0 !== zC ? zC : null,
          onVisibilityChange: JC,
          userContext: yC,
          ownStreak: gC ? cC : null,
          streakSaveWaitMs: gC && null !== (wC = cC.streakSaveWaitMs) && void 0 !== wC ? wC : 0,
          lastInGameDays: gC ? (0, NF.e)(cC.player.name) : null,
          onStreakSaved: MC
        }, cC.player.name), null !== NC && (0, OC.jsx)(kz, {
          name: cC.player.name,
          isOwnProfile: gC,
          source: NC,
          goTo: iC,
          openFullList: () => {
            const CC = (0, Gz.e)({
              urlId: cC.urlId,
              name: cC.player.name
            });
            null === CC ? (0, gz.g)({
              name: cC.player.name,
              isOwnProfile: gC,
              source: NC,
              start: {
                kind: "list"
              },
              goTo: iC
            }) : iC(CC)
          }
        }, `matchHistory:${UC}`), null !== RC && (0, OC.jsx)(pz.c, {
          clips: RC,
          saver: fC.saver,
          goTo: iC,
          openFullList: null === bC ? null : () => {
            iC(bC)
          }
        }, `savedMatches:${cC.player.name}:${String(fC.sample)}`), aC && (0, OC.jsx)(IC.Suspense, {
          fallback: null,
          children: (0, OC.jsx)(aC, {
            player: gC ? nC : cC.player,
            isOwnProfile: gC,
            onSettled: WC
          }, UC)
        }), HC && (0, OC.jsxs)(OC.Fragment, {
          children: [(cC.socialLinks.length > 0 || VC) && (0, OC.jsx)(xF.d, {
            socialLinks: cC.socialLinks,
            editable: VC,
            userContext: yC,
            onLinksUpdated: MC
          }), (0, OC.jsx)(bF, {
            releasedGames: cC.releasedGames
          }), pC.feed && (0, OC.jsx)(IC.Suspense, {
            fallback: null,
            children: (0, OC.jsx)(Rz, {
              feed: pC.feed
            })
          }), ("quiet" === kC || "quietSignOutOnly" === kC) && (0, OC.jsx)(zF, {
            mode: kC
          }), gC && void 0 !== cC.privacy && null !== GC && (0, OC.jsx)(Hz, {
            privacy: GC,
            setVisibility: vC,
            feedPrivacy: pC.privacy,
            setFeedPrivacy: pC.setPrivacy
          })]
        })]
      })
    }
    var xz = zC(3969),
      Zz = zC(98);

    function Ez(CC, FC, zC, wC) {
      const gC = (0, tF.useNavigatePreserveSearch)(),
        [yC, kC] = (0, IC.useState)(!1),
        GC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        kC(!1)
      }), [CC]);
      return {
        isEditingName: yC,
        startEditingName: (0, IC.useCallback)((CC => {
          GC.current = CC, kC(!0)
        }), []),
        stopEditingName: (0, IC.useCallback)((() => {
          kC(!1)
        }), []),
        onOwnNameChanged: (0, IC.useCallback)((CC => {
          var IC;
          const yC = GC.current;
          GC.current = null;
          const vC = null !== yC && (null === (IC = FC.current) || void 0 === IC ? void 0 : IC.player.name) === yC.player.name && FC.current.urlId === yC.urlId;
          (0, Zz.unstable_batchedUpdates)((() => {
            kC(!1), vC && yC.urlId && zC((FC => "loaded" !== FC.status || FC.profile.urlId !== yC.urlId ? FC : {
              ...FC,
              profile: {
                ...FC.profile,
                player: {
                  ...FC.profile.player,
                  name: CC
                }
              }
            }))
          })), vC && (yC.urlId ? wC() : gC((0, cC.f)({
            name: CC
          }), {
            replace: !0
          }))
        }), [wC, FC, zC])
      }
    }

    function Qz(CC, FC, zC, wC, gC) {
      const yC = (0, tF.useNavigatePreserveSearch)(),
        kC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        if (gC || !CC) return;
        if (FC) return void(kC.current = {
          playerKey: zC,
          userContext: wC
        });
        const IC = kC.current;
        if (kC.current = null, (null === IC || void 0 === IC ? void 0 : IC.playerKey) !== zC || IC.userContext === wC) return;
        const GC = wC.getPlayerName();
        GC ? yC((0, cC.f)({
          name: GC
        }), {
          replace: !0
        }) : (0, tF.navigateToHomePage)()
      }), [gC, CC, FC, zC, wC])
    }

    function Dz() {
      var CC, FC, zC, WC;
      const aC = (0, GC.B)(),
        {
          playerName: HC,
          playerUrlName: RC
        } = (0, wC.C)(),
        EC = (0, wC.t)(),
        QC = (0, cC.e)(EC.pathname),
        uC = QC && ("urlId" in QC ? `urlId:${QC.urlId}` : `name:${QC.lowerCaseName}`),
        mC = (0, IC.useRef)(uC);
      mC.current = uC;
      const {
        userContext: lC,
        isUserContextUpdating: eC
      } = (0, MC.d)(), sC = (0, IC.useRef)(null), jC = (0, IC.useRef)(null), KC = (0, IC.useRef)(null), rC = (0, IC.useRef)(!1), AC = (0, IC.useRef)(null), [oC, CF] = (0, IC.useState)((() => {
        const CC = QC && fC.g.peek(lC, QC);
        return CC ? {
          status: "loaded",
          profile: CC,
          playerKey: uC
        } : {
          status: "loading"
        }
      })), [zF, IF] = (0, IC.useState)(0);
      (0, IC.useEffect)(JC.i, []), (0, nC.c)();
      const wF = (0, UC.l)(),
        {
          isOwnPath: cF,
          ownNamePlayer: gF,
          ownAchievementsPlayer: yF
        } = MF(QC, lC, eC),
        [vF] = (0, IC.useState)("loading" === oC.status && !cF);
      (0, IC.useEffect)((() => {
        var CC, FC;
        if (eC) return;
        if (!QC) return void CF({
          status: "notFound",
          playerKey: uC
        });
        const zC = "urlId" in QC && (null === (CC = jC.current) || void 0 === CC ? void 0 : CC.urlId) === QC.urlId && KC.current === lC;
        if (zC && rC.current) return;
        const IC = zC ? null : fC.g.peek(lC, QC);
        let wC = !1;
        const cC = CC => "loaded" === CC.status && (CC.playerKey === uC || "urlId" in QC && CC.profile.urlId === QC.urlId);
        IC ? (KC.current = lC, rC.current = !1, CF({
          status: "loaded",
          profile: IC,
          playerKey: uC
        }), fC.g.invalidate(QC)) : CF((CC => cC(CC) ? CC : {
          status: "loading"
        }));
        return (null !== (FC = (0, kC.l)(lC, QC)) && void 0 !== FC ? FC : (0, yC.h)(lC, QC)).then((CC => {
          wC || ("loaded" === CC.status && (KC.current = lC, rC.current = !0), CF((FC => "failed" === CC.status && cC(FC) ? FC : {
            ...CC,
            playerKey: uC
          })))
        })), () => {
          wC = !0
        }
      }), [eC, uC, lC, zF]);
      const pF = "loading" === oC.status || oC.playerKey === uC || "loaded" === oC.status && !!QC && "urlId" in QC && oC.profile.urlId === QC.urlId ? oC : {
          status: "loading"
        },
        NF = "loaded" === pF.status ? pF.profile : null,
        iF = "loading" === pF.status ? null : (0, yC.d)(pF),
        tF = null !== NF && void 0 !== NF && NF.urlId ? (0, cC.f)({
          urlId: NF.urlId,
          name: NF.player.name
        }) : null;
      (0, vC.j)(tF);
      const JF = null !== NF && void 0 !== NF && NF.player.cosmetics.profileEffect ? PC.f[NF.player.cosmetics.profileEffect] : void 0,
        fF = null !== NF && !eC && lC.getPlayerName().toLowerCase() === NF.player.name.toLowerCase(),
        UF = (0, hC.c)(null === NF || void 0 === NF ? void 0 : NF.player.name),
        SF = fF || cF;
      jC.current = NF;
      const PF = (0, IC.useCallback)((() => {
          if (!QC) return Promise.resolve(!1);
          fC.g.invalidate(QC);
          const CC = fC.g.get(lC, QC).then((FC => {
            const zC = AC.current;
            return zC && zC !== CC ? zC : mC.current === uC && (rC.current = !0, CF({
              status: "loaded",
              profile: FC,
              playerKey: uC
            }), !0)
          })).catch((FC => {
            console.error("Failed to refresh user profile", FC);
            const zC = AC.current;
            return !(!zC || zC === CC) && zC
          }));
          return AC.current = CC, CC
        }), [uC, lC]),
        WF = (0, IC.useMemo)((() => DC(NF)), [NF]),
        VF = (0, dC.j)(lC, SF ? dC.i : UF && null !== (CC = null === NF || void 0 === NF ? void 0 : NF.urlId) && void 0 !== CC ? CC : null),
        aF = VF.refetch,
        HF = (0, IC.useCallback)((CC => ("playDays" !== CC && "timePlayed" !== CC || aF(), PF())), [PF, aF]),
        RF = qC(lC, null !== (FC = null === NF || void 0 === NF ? void 0 : NF.player.name) && void 0 !== FC ? FC : null, WF, HF),
        OF = FF(SF),
        {
          isEditingName: bF,
          startEditingName: xF,
          stopEditingName: ZF,
          onOwnNameChanged: EF
        } = Ez(uC, jC, CF, PF);
      Qz(NF, fF, uC, lC, eC), (0, XC.d)((() => {
        bF ? ZF() : (0, SC.g)()
      }));
      const QF = (0, IC.useRef)(!1);
      (0, IC.useEffect)((() => {
        QF.current = (0, pC.h)(EC.state) || QF.current && (0, vC.i)(EC.state)
      }), [EC.key]);
      const DF = !(0, vC.e)(tF, EC.pathname);
      (0, IC.useEffect)((() => {
        QF.current && NF && fF && DF && (QF.current = !1, xF(NF))
      }), [NF, fF, DF, uC, xF]), (0, ZC.j)(fF ? NF : null, lC, PF);
      const uF = (0, xC.m)().version;
      (0, IC.useEffect)((() => {
        uF > 0 && fF && PF()
      }), [uF]);
      const qF = "loading" === pF.status && cF,
        dF = lC.getPlayerCosmetics(),
        hF = (0, IC.useRef)(null);
      hF.current = qF ? dF : null;
      const TF = NF ? NF.player.cosmetics : dF,
        BF = GF(NF, jC, sC, hF),
        XF = (0, xz.d)("matchHistory"),
        mF = (0, IC.useMemo)((() => QC && !eC ? (0, vz.b)(lC, QC, fF, XF) : null), [uC, lC, eC, fF, XF]),
        LF = kF();
      return (0, OC.jsxs)("div", {
        className: VC()("PlayerProfile", wF, {
          PlayerProfilePortrait: aC,
          PlayerProfileShownAtOnce: !vF
        }),
        children: [iF && (0, OC.jsx)(gC.d, {
          meta: iF
        }), (0, OC.jsx)(SC.d, {
          effect: JF && (0, OC.jsx)(JF, {}),
          children: NF && !eC && !fF && BC.featureFlags.useSocialFeatures && (0, OC.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, OC.jsx)(TC.d, {
              playerName: NF.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === pF.status && !qF && (0, OC.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, OC.jsx)(tC.b, {})
        }), ("notFound" === pF.status || "deleted" === pF.status || "failed" === pF.status) && (0, OC.jsx)(bC, {
          status: pF.status,
          shownName: null !== RC && void 0 !== RC ? RC : HC,
          onRetry: () => {
            IF((CC => CC + 1))
          }
        }), (NF || qF) && (0, OC.jsxs)("div", {
          className: VC()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== nF
          }),
          children: [(0, OC.jsxs)("div", {
            ref: LF,
            className: "PlayerProfileLeft",
            children: [(fF || !NF) && (0, OC.jsx)(LC, {
              player: null !== (zC = null === NF || void 0 === NF ? void 0 : NF.player) && void 0 !== zC ? zC : gF,
              isEditing: null !== NF && bF,
              onEdit: NF ? () => {
                xF(NF)
              } : void 0,
              onClose: ZF,
              onRenamed: EF
            }), NF && !fF && (0, OC.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, OC.jsx)(NC.d, {
                text: (0, iC.r)(NF.player.ranks, NF.player.name, NF.player.nameColour),
                friendBadgeFor: UF ? NF.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, OC.jsx)("div", {
              className: VC()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (WC = TF.back) && void 0 !== WC ? WC : "back_none")
              }),
              children: (0, OC.jsx)(JC.e, {
                ref: sC,
                loadingOutfit: TF,
                onReady: () => {
                  BF()
                }
              })
            }), (fF || !NF) && (0, OC.jsx)(YC, {
              previewRef: sC,
              isProfileLoading: !NF,
              isPageReady: null !== NF && DF,
              onClosed: () => {
                PF()
              }
            })]
          }), (0, OC.jsx)(bz, {
            profile: NF,
            isOwnProfile: fF,
            userContext: lC,
            loginMode: OF,
            ownPrivacy: RF,
            friendsFeed: VF,
            ownAchievementsPlayer: yF,
            refetchProfile: PF,
            matchHistorySource: mF
          })]
        })]
      })
    }
  },
  11230: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => MC,
      e: () => iC,
      f: () => NC
    });
    zC(11083);
    var IC = zC(81),
      wC = zC(11209),
      cC = zC(1598),
      gC = zC(1874),
      yC = zC(2028),
      kC = zC(1992),
      GC = zC(1918),
      vC = zC(11184),
      pC = zC(11175),
      nC = zC(1449);

    function MC(CC) {
      let {
        clips: FC,
        saver: zC,
        goTo: gC,
        openFullList: kC
      } = CC;
      const {
        t: GC
      } = (0, cC.D)(), [vC, pC] = (0, IC.useState)(!1), MC = NC(FC);
      if (0 === MC.length) return null;
      const tC = MC.length > wC.c && !vC;
      return (0, nC.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, nC.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: GC("matchHistory:savedMatches")
        }), (0, nC.jsx)(iC, {
          clips: tC ? MC.slice(0, wC.c) : MC,
          saver: zC,
          goTo: gC
        }), tC && (0, nC.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === kC ? pC(!0) : kC()
          },
          ...(0, yC.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: GC("matchHistory:seeMore")
        })]
      })
    }

    function NC(CC) {
      const {
        removed: FC
      } = (0, vC.m)();
      return CC.filter((CC => !FC.has(CC.key)))
    }

    function iC(CC) {
      let {
        clips: FC,
        saver: zC,
        goTo: wC
      } = CC;
      const {
        t: MC,
        selectedLanguage: NC
      } = (0, cC.D)(), [iC, tC] = (0, IC.useState)(new Set), [JC] = (0, IC.useState)(Date.now), fC = (0, cC.q)(NC.code, "homePage:profileTimeAgo");
      async function UC(CC, FC) {
        const {
          clipId: zC
        } = FC;
        if (!0 !== await gC.NotificationProvider.showPromptPopup({
            title: "matchHistory:removeSavedConfirm",
            confirmText: "matchHistory:removeSaved",
            cancelText: "general:cancel",
            tone: "destructive"
          }).getResult()) return;
        tC((CC => new Set([...CC, zC])));
        const IC = await CC.remove(zC);
        tC((CC => {
          const FC = new Set(CC);
          return FC.delete(zC), FC
        })), IC ? (0, vC.f)(FC.key) : gC.NotificationProvider.showAlertPopup({
          title: "matchHistory:removeSavedFailed",
          confirmText: "general:ok"
        })
      }
      return (0, nC.jsx)("div", {
        className: "MatchHistoryRows",
        children: FC.map((CC => {
          const FC = (0, pC.y)(CC.game);
          return (0, nC.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, nC.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                wC((0, pC.K)(CC.key, CC.game))
              },
              ...(0, yC.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: CC.game
              }),
              children: [(0, nC.jsx)(GC.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, nC.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, nC.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === FC ? CC.game : MC(FC)
                }), (0, nC.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: MC("homePage:profileTimeAgo", {
                    time: (0, pC.O)(fC, CC.at, JC)
                  })
                })]
              }), (0, nC.jsx)("span", {
                className: "VisuallyHidden",
                children: MC("matchHistory:watch")
              })]
            }), null !== zC && (0, nC.jsx)(kC.V, {
              className: "SavedMatchRowRemove",
              ariaLabel: MC("matchHistory:removeSaved"),
              title: MC("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: iC.has(CC.clipId),
              onClick: () => {
                UC(zC, CC)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: CC.game
              },
              children: (0, nC.jsx)(GC.d, {
                name: "trash-can"
              })
            })]
          }, CC.clipId)
        }))
      })
    }
  },
  39720: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(7934),
      gC = zC(1598),
      yC = zC(1918),
      kC = zC(1992),
      GC = zC(2052),
      vC = zC(1874),
      pC = zC(5280),
      nC = zC(1644),
      MC = zC(1449);
    const NC = {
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

    function iC(CC) {
      let {
        platform: FC
      } = CC;
      const zC = "youtube" === FC;
      return (0, MC.jsxs)("span", {
        className: wC()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: zC
        }),
        children: [zC && (0, MC.jsx)(pC.e, {
          variant: "white"
        }), !zC && (0, MC.jsx)(yC.d, {
          name: NC[FC].icon,
          kit: "brands"
        })]
      })
    }

    function tC(CC) {
      let {
        platform: FC,
        link: zC,
        editable: IC,
        userContext: wC,
        onLinksUpdated: pC
      } = CC;
      const {
        t: tC
      } = (0, gC.D)(), JC = NC[FC];
      if (!zC && !IC) return null;

      function fC() {
        var CC;
        if (!wC || !pC) return;
        vC.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: JC.name
            }
          },
          prefixText: cC.u[FC],
          placeholderText: "playBloxd",
          initialValue: null !== (CC = null === zC || void 0 === zC ? void 0 : zC.handle) && void 0 !== CC ? CC : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: zC ? "general:remove" : void 0
        }).getResult().then((async CC => {
          if ("notificationTornDown" !== CC && null !== CC) try {
            "submit" === CC.type ? await GC.d.setSocialLink(wC, FC, CC.value) : await GC.d.clearSocialLink(wC, FC), pC()
          } catch (zC) {
            console.error("Failed to update social link", zC), vC.NotificationProvider.showAlertPopup({
              title: zC.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (zC) {
        const CC = `@${zC.handle}`;
        return (0, MC.jsxs)(nC.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": JC.color
          },
          href: zC.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, MC.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, MC.jsx)(iC, {
              platform: FC
            }), (0, MC.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, MC.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: CC
              })
            })]
          }), IC && (0, MC.jsx)(nC.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, kC.mb)({
              stopPropagation: !0
            }),
            onClick: CC => {
              CC.stopPropagation(), CC.preventDefault(), fC()
            },
            children: (0, MC.jsx)(yC.d, {
              name: "pen-to-square"
            })
          }), !IC && (0, MC.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, MC.jsx)(yC.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, MC.jsxs)(nC.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": JC.color
        },
        ...(0, kC.mb)(),
        onClick: () => {
          fC()
        },
        children: [(0, MC.jsx)(iC, {
          platform: FC
        }), (0, MC.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, MC.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: JC.name
          }), (0, MC.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: tC("homePage:profileSocialLinkAdd")
          })]
        }), (0, MC.jsx)(nC.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, MC.jsx)(yC.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function JC(CC) {
      let {
        socialLinks: FC,
        editable: zC = !1,
        userContext: IC,
        onLinksUpdated: wC
      } = CC;
      if (!zC && 0 === FC.length) return null;
      const gC = new Map(FC.map((CC => [CC.platform, CC]))),
        yC = zC ? cC.t : FC.map((CC => CC.platform));
      return (0, MC.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, MC.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: yC.map((CC => (0, MC.jsx)(tC, {
            platform: CC,
            link: gC.get(CC),
            editable: zC,
            userContext: IC,
            onLinksUpdated: wC
          }, CC)))
        })
      })
    }
  },
  11063: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => yC,
      j: () => GC
    });
    var IC = zC(81),
      wC = zC(2052),
      cC = zC(11072);

    function gC() {
      return zC.e(188).then((() => zC(44626)))
    }
    const yC = "own";

    function kC(CC, FC, zC) {
      return wC.d.setFriendsFeedPrivacy(CC, FC, zC)
    }

    function GC(CC, FC) {
      var zC;
      const [GC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(null), MC = (0, IC.useRef)({
        userContext: CC,
        target: FC
      });
      MC.current = {
        userContext: CC,
        target: FC
      };
      const NC = (0, IC.useRef)(0),
        iC = (0, IC.useCallback)(((CC, FC) => {
          const zC = () => MC.current.userContext === CC && MC.current.target === FC;
          if (!zC()) return Promise.resolve(!1);
          const IC = ++NC.current;
          return nC(null), wC.d.getFriendsFeed(CC, FC === yC ? null : FC).then((wC => {
            if (IC !== NC.current || !zC()) return !1;
            const cC = null === wC.ffEntries ? null : {
              entries: wC.ffEntries,
              players: wC.ffPlayers,
              isOwn: FC === yC,
              viewerName: CC.getPlayerName(),
              fetchedAt: Date.now()
            };
            return vC({
              userContext: CC,
              target: FC,
              feed: cC,
              privacy: wC.ffPrivacy
            }), nC(null), !0
          }), (wC => (console.error("Failed to get the friends feed", wC), IC === NC.current && zC() && nC({
            userContext: CC,
            target: FC
          }), !1)))
        }), []),
        tC = (0, IC.useCallback)((() => {
          NC.current++
        }), []),
        JC = (0, IC.useCallback)((() => null === FC ? Promise.resolve(!1) : iC(CC, FC)), [CC, FC, iC]),
        {
          picks: fC,
          setPick: UC
        } = (0, cC.e)(CC, FC, kC, JC, "Failed to set friends feed privacy");
      (0, IC.useEffect)((() => {
        if (null !== FC) return gC(), iC(CC, FC), tC
      }), [CC, FC, iC, tC]);
      const SC = (null === GC || void 0 === GC ? void 0 : GC.target) === FC && GC.userContext === CC ? GC : null,
        PC = (0, IC.useMemo)((() => null !== SC && void 0 !== SC && SC.privacy ? {
          ...SC.privacy,
          ...fC
        } : null), [SC, fC]);
      let WC = "waiting";
      return SC ? WC = "answered" : (null === pC || void 0 === pC ? void 0 : pC.target) === FC && pC.userContext === CC && (WC = "failed"), {
        feed: null !== (zC = null === SC || void 0 === SC ? void 0 : SC.feed) && void 0 !== zC ? zC : null,
        privacy: PC,
        answer: WC,
        setPrivacy: UC,
        refetch: JC
      }
    }
  },
  11072: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(81),
      wC = zC(1874);

    function cC(CC, FC, zC) {
      const IC = {
        ...CC
      };
      return IC[FC] = zC, IC
    }

    function gC(CC, FC, zC, gC, yC) {
      const [kC, GC] = (0, IC.useState)(null), [vC, pC] = (0, IC.useState)(FC);
      vC !== FC && (pC(FC), GC(null));
      const nC = (0, IC.useRef)({}),
        MC = (0, IC.useRef)(0),
        NC = (0, IC.useRef)(null),
        iC = (0, IC.useRef)({}),
        tC = (0, IC.useRef)(!0);
      (0, IC.useEffect)((() => (tC.current = !0, () => {
        tC.current = !1
      })), []);
      const JC = (0, IC.useCallback)(((CC, FC, zC) => {
          GC((IC => {
            const wC = (null === IC || void 0 === IC ? void 0 : IC.userContext) === CC ? IC.bySection : {};
            return {
              userContext: CC,
              bySection: cC(wC, FC, zC)
            }
          }))
        }), []),
        fC = (0, IC.useCallback)(((FC, IC) => {
          var kC;
          const GC = ++MC.current;
          nC.current[FC] = GC, JC(CC, FC, IC);
          const vC = () => nC.current[FC] === GC,
            pC = () => {
              var zC;
              return (null === (zC = NC.current) || void 0 === zC ? void 0 : zC.userContext) === CC ? NC.current.bySection[FC] : void 0
            };
          iC.current[FC] = (null !== (kC = iC.current[FC]) && void 0 !== kC ? kC : Promise.resolve()).then((() => zC(CC, FC, IC))).then((() => {
            var zC;
            const wC = (null === (zC = NC.current) || void 0 === zC ? void 0 : zC.userContext) === CC ? NC.current.bySection : {};
            NC.current = {
              userContext: CC,
              bySection: cC(wC, FC, IC)
            }, vC() && gC(FC)
          }), (zC => {
            if (console.error(yC, FC, zC), vC()) {
              if (tC.current) {
                JC(CC, FC, pC());
                const IC = null === zC || void 0 === zC ? void 0 : zC.errorMessageForUser;
                wC.NotificationProvider.showAlertPopup({
                  title: null !== IC && void 0 !== IC ? IC : "general:error",
                  confirmText: "general:ok"
                })
              }
              gC(FC).then((zC => {
                zC && tC.current && vC() && JC(CC, FC, void 0)
              }))
            }
          }))
        }), [CC, zC, gC, yC, JC]);
      return {
        picks: (0, IC.useMemo)((() => {
          const FC = {},
            zC = (null === kC || void 0 === kC ? void 0 : kC.userContext) === CC ? kC.bySection : {};
          for (const CC of Object.keys(zC)) {
            const IC = zC[CC];
            void 0 !== IC && (FC[CC] = IC)
          }
          return FC
        }), [kC, CC]),
        setPick: fC
      }
    }
  },
  39703: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      f: () => gC
    });
    var IC = zC(2744),
      wC = zC(2052);
    const cC = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(CC, FC) {
        CC !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = CC;
        for (const [IC, wC] of FC) this.pending.set(IC, wC);
        if (null !== this.timer) return;
        const zC = this.lastSentAt + 1100 - Date.now();
        zC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), zC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(CC) {
        const FC = Array.from(this.pending, (CC => {
          let [FC, zC] = CC;
          return {
            Pc: FC,
            Wc: zC
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const zC = ++this.sends;
        for (const {
            Pc: wC
          }
          of FC) this.latestSend.set(wC, zC);
        const IC = CC => {
            for (const {
                Pc: IC
              }
              of FC) this.latestSend.get(IC) === zC && (CC ? this.unsaved.delete(IC) : this.unsaved.set(IC, zC))
          },
          cC = this.heldWaiters;
        this.heldWaiters = [];
        const gC = wC.d.updateCosmetics(CC, FC).then((() => (IC(!0), !0)), (CC => (console.error("Failed to update cosmetics", CC), IC(!1), !1))),
          yC = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yC, gC]).then((CC => {
          let [FC, zC] = CC;
          return this.sendsInFlight--, FC && zC
        })), this.inFlight.then((CC => {
          for (const FC of cC) FC(CC)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(CC) {
        return [...this.unsaved.values()].some((FC => FC > CC))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((CC => {
          this.heldWaiters.push(CC)
        }))
      }
    };

    function gC() {
      const CC = cC.sendCount;
      return {
        whenSaved: async () => {
          const FC = await cC.whenSaved();
          return cC.failedSince(CC) ? "failed" : FC ? "saved" : "unsaved"
        }
      }
    }

    function yC(CC, FC) {
      for (const [zC, IC] of FC) CC.setPlayerCosmetics(zC, IC);
      if (null === IC.gameBridge.latest("connectedGame").websocketUrl) cC.save(CC, FC);
      else
        for (const [zC, wC] of FC) IC.gameBridge.send("updateMyCosmetic", {
          Pc: zC,
          Wc: wC
        })
    }
  },
  39701: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => fC,
      e: () => GC,
      i: () => iC,
      k: () => NC
    });
    var IC = zC(453),
      wC = zC(1631),
      cC = zC(1558),
      gC = zC(1479),
      yC = zC(2467);
    const kC = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function GC(CC) {
      return kC[CC]
    }

    function vC(CC) {
      return (0, yC.b)(CC) ? "outdated" : CC instanceof IC.b ? 429 === CC.httpCode ? "busy" : "server" : "offline"
    }

    function pC(CC, FC, zC) {
      return (0, gC.postJsonWithMetricsCookiesAndJsonResponse)(`${cC.clientSideServerUrls.indexUrl}${FC}`, zC, {
        retries: 3
      }, CC.getMetricsCookies()).catch((CC => (console.error("Bad response from the server when trying to change name:", FC, CC), {
        outcome: "failed",
        failure: vC(CC)
      })))
    }

    function nC(CC) {
      return "outcome" in CC && "failed" === CC.outcome
    }

    function MC(CC) {
      return console.error("Error when trying to get with new name from DB", CC), {
        outcome: "refused",
        message: CC
      }
    }
    async function NC(CC) {
      const FC = await pC(CC, "/index/name/random", {});
      return nC(FC) ? FC : "err" in FC ? MC(FC.err) : (CC.setPlayerName(FC.name), {
        outcome: "changed",
        name: FC.name
      })
    }
    async function iC(CC, FC) {
      const zC = await pC(CC, "/index/name/update", {
        name: FC
      });
      return nC(zC) ? zC : "err" in zC ? MC(zC.err) : zC.nameExists ? {
        outcome: "taken"
      } : (CC.setPlayerName(FC), {
        outcome: "changed",
        name: FC
      })
    }

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const IC = 1 === FC ? 1 : 10 ** (FC - 1),
        cC = String(IC + Math.floor(zC() * (10 ** FC - IC)));
      return `${CC.slice(0,wC.g-FC)}${cC}`
    }
    const JC = [1, 2, 3, 4];
    async function fC(CC, FC) {
      const zC = await iC(CC, FC);
      if ("taken" !== zC.outcome) return zC;
      for (const IC of JC) {
        const zC = tC(FC, IC),
          wC = await iC(CC, zC);
        if ("taken" !== wC.outcome) return wC
      }
      return {
        outcome: "taken"
      }
    }
  },
  11054: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC,
      j: () => cC
    });
    const IC = 50,
      wC = ["gameAndTime", "gameOnly", "hidden"],
      cC = ["shown", "hidden"]
  },
  10936: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);