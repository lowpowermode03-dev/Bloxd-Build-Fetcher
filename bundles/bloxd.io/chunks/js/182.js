export const id = 182;
export const ids = [182];
export const modules = {
  10713: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Pm
    });
    var dm = Um(5682),
      xm = Um(4815),
      Am = Um(5878),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        item: Hm
      } = mm;
      if ("giftVoucher" === Hm.kind) {
        const mm = (0, dm.c)(Hm.pack);
        return null === mm ? null : (0, Dm.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: mm,
          alt: "",
          draggable: !1
        })
      }
      const Um = function(mm) {
        switch (mm.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: mm.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: mm.currency, amount: mm.amount
            };
          default:
            return null
        }
      }(Hm);
      return null === Um ? null : (0, Dm.jsx)(Am.c, {
        reward: Um
      })
    }

    function Pm(mm, Hm) {
      switch (mm.kind) {
        case "giftVoucher":
          return {
            title: (0, xm.i)(mm.pack), detail: Hm("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Hm("metaInventory:xpBoostTitle", {
              multiplier: mm.multiplier
            }), detail: Hm("metaInventory:xpBoostDetail", {
              minutes: mm.minutes
            })
          };
        case "gameGold":
          return {
            title: Hm(`metaInventory:goldTitle_${mm.currency}`, {
              amount: mm.amount
            }), detail: Hm(`metaInventory:goldArrives_${mm.currency}`)
          }
      }
    }
  },
  10716: (mm, Hm, Um) => {
    function dm(mm) {
      switch (mm.kind) {
        case "giftVoucher":
          return `voucher:${mm.pack}`;
        case "xpBoost":
          return `boost:${mm.multiplier}:${mm.minutes}`;
        case "gameGold":
          return `gold:${mm.currency}:${mm.amount}`
      }
    }

    function xm(mm) {
      const Hm = new Map;
      for (const xm of mm) {
        var Um;
        const mm = dm(xm);
        Hm.set(mm, [...null !== (Um = Hm.get(mm)) && void 0 !== Um ? Um : [], xm])
      }
      return [...Hm.entries()].map((mm => {
        let [Hm, Um] = mm;
        return {
          key: Hm,
          items: [...Um].sort(((mm, Hm) => {
            var Um, dm;
            return (null !== (Um = mm.expiresAt) && void 0 !== Um ? Um : 1 / 0) - (null !== (dm = Hm.expiresAt) && void 0 !== dm ? dm : 1 / 0) || mm.createdAt - Hm.createdAt
          }))
        }
      }))
    }
    Um.d(Hm, {
      e: () => xm
    })
  },
  39730: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => am
    });
    var dm = Um(50),
      xm = Um(1533),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(39733),
      Pm = Um(1376),
      Lm = Um(1946),
      Fm = Um(2317),
      hm = Um(1844),
      bm = Um(1361);

    function am(mm) {
      var Hm;
      let {
        onRenamed: Um,
        passEscape: am = !1,
        autoFocus: km = !1
      } = mm;
      const {
        t: Rm
      } = (0, Am.I)(), {
        userContext: lm
      } = (0, Pm.e)(), [Im, Nm] = (0, dm.useState)(null !== (Hm = lm.getPlayerName()) && void 0 !== Hm ? Hm : ""), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(!1), Qm = (0, dm.useRef)(null), qm = (0, dm.useRef)(Um);
      qm.current = Um;
      const cm = (0, dm.useRef)(!0);

      function Xm(mm) {
        mm !== Im && ((0, xm.m)(mm) ? (mm = (0, xm.p)(mm), pm(Rm("homePage:nameCharacters"))) : pm(null), Qm.current && (Qm.current.value = mm), Nm(mm))
      }
      return (0, dm.useEffect)((() => (cm.current = !0, () => {
        cm.current = !1
      })), []), (0, dm.useEffect)((() => {
        var mm;
        Nm(null !== (mm = lm.getPlayerName()) && void 0 !== mm ? mm : "")
      }), [lm]), (0, dm.useEffect)((() => {
        const mm = Qm.current;
        km && mm && (mm.focus(), mm.setSelectionRange(mm.value.length, mm.value.length))
      }), []), (0, bm.jsxs)(bm.Fragment, {
        children: [(0, bm.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, bm.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [Dm.featureFlags.canChangeName && (0, bm.jsx)(Fm.b, {
              className: "EnterName",
              placeholderText: Rm("homePage:enterName"),
              maxLength: xm.h,
              defaultValue: Im,
              onValueChange: mm => {
                Xm(mm)
              },
              forcedText: Mm || !Dm.featureFlags.canChangeName ? Im : null,
              blurOnEnter: !0,
              passEscape: am,
              domRef: Qm
            }), (0, bm.jsx)(Lm.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Xm((0, xm.f)())
              },
              children: (0, bm.jsx)(hm.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !Dm.featureFlags.canChangeName && (0, bm.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, xm.c)(Im, !Dm.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, bm.jsx)(Lm.d, {
            className: "ChooseNameButton",
            disabled: Mm || Im === lm.getPlayerName(),
            onClick: () => {
              Im.length < xm.i ? pm(Rm("homePage:changeNameMinLengthError", {
                length: xm.i
              })) : Im.length > xm.h ? pm(Rm("homePage:changeNameMaxLengthError", {
                length: xm.h
              })) : (Km(!0), pm(null), (0, Bm.j)(lm, Im).then((mm => {
                var Hm;
                "changed" === mm.outcome && (null === (Hm = qm.current) || void 0 === Hm || Hm.call(qm, mm.name));
                cm.current && (Km(!1), "taken" === mm.outcome ? pm(Rm("homePage:nameTaken")) : "refused" === mm.outcome ? pm(mm.message) : "failed" === mm.outcome && pm(Rm((0, Bm.h)(mm.failure))))
              })))
            },
            children: Rm("general:choose")
          })]
        }), sm && (0, bm.jsx)("div", {
          className: "ChooseAccNameError",
          children: sm
        })]
      })
    }
  },
  39741: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      f: () => Fm
    });
    var dm = Um(1471),
      xm = Um(92),
      Am = Um(7861),
      Dm = Um(1376),
      Bm = Um(1946),
      Pm = Um(1844),
      Lm = Um(1361);

    function Fm(mm) {
      return xm.featureFlags.useLogin && (null !== mm.loggedInInfo || mm.isLoggedIn())
    }

    function hm(mm) {
      let {
        className: Hm
      } = mm;
      const {
        t: Um
      } = (0, dm.I)(), {
        userContext: xm
      } = (0, Dm.e)();
      return Fm(xm) ? (0, Lm.jsxs)(Bm.N, {
        onClick: () => {
          (0, Am.f)(xm.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: xm.type
        },
        className: Hm,
        children: [(0, Lm.jsx)(Pm.d, {
          name: "right-from-bracket"
        }), Um("auth:signOut")]
      }) : null
    }
  },
  39728: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => pU
    });
    var dm = Um(50),
      xm = Um(2008),
      Am = Um(785),
      Dm = Um(2142),
      Bm = Um(5187),
      Pm = Um(5179),
      Lm = Um(1373),
      Fm = Um(2136),
      hm = Um(5190),
      bm = Um(7961),
      am = Um(1376),
      km = Um(2660),
      Rm = Um(780),
      lm = Um(1957),
      Im = Um(3772),
      Nm = Um(3815),
      sm = Um(7897),
      pm = Um(8241),
      Mm = Um(3431),
      Km = Um(1319),
      Qm = Um.n(Km),
      qm = Um(1471),
      cm = Um(1844),
      Xm = Um(1946),
      tm = Um(1361);

    function jm(mm) {
      let {
        status: Hm,
        shownName: Um,
        onRetry: dm
      } = mm;
      const {
        t: xm
      } = (0, qm.I)();
      return (0, tm.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, tm.jsx)(cm.d, {
          name: "face-dizzy"
        }), (0, tm.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === Hm ? xm("socialBar:playerNotFound", {
            playerName: Um
          }) : xm("playerProfile:loadFailed")
        }), "failed" === Hm && (0, tm.jsx)(Xm.d, {
          onClick: dm,
          children: xm("general:tryAgain")
        })]
      })
    }
    var Zm = Um(10938),
      Cm = Um(7657),
      nm = Um(1988),
      om = Um(10817);

    function zm(mm, Hm, Um) {
      return nm.d.setProfileVisibility(mm, Hm, Um)
    }
    var Jm = Um(10812),
      um = Um(2746),
      Tm = Um(7189),
      em = Um(92),
      Sm = Um(7679),
      rm = Um(39730);

    function gm(mm) {
      let {
        player: Hm,
        isEditing: Um,
        onEdit: dm,
        onClose: xm,
        onRenamed: Am
      } = mm;
      const {
        t: Dm
      } = (0, qm.I)();
      if (Um) return (0, tm.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, tm.jsx)(rm.e, {
          onRenamed: Am,
          passEscape: !0,
          autoFocus: !0
        }), (0, tm.jsx)(Xm.X, {
          className: "PlayerProfileNameEditorCancel",
          onClick: xm,
          children: Dm("general:cancel")
        })]
      });
      const Bm = (0, tm.jsx)(km.d, {
          text: (0, Rm.s)(Hm.ranks, Hm.name, Hm.nameColour),
          breakNamesAtGaps: !0
        }),
        Pm = (0, tm.jsx)(cm.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return dm ? (0, tm.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: Dm("playerProfile:changeName"),
        onClick: dm,
        children: [Bm, Pm]
      }) : (0, tm.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [Bm, Pm]
      })
    }
    var ym = Um(1321),
      Em = Um(4824),
      Vm = Um(39739),
      Wm = Um(2202);
    const Om = 3e3;

    function fm(mm) {
      let {
        previewRef: Hm,
        isProfileLoading: Um,
        isPageReady: xm,
        onClosed: Am
      } = mm;
      const {
        t: Dm
      } = (0, qm.I)(), {
        userContext: Bm
      } = (0, am.e)(), Pm = (0, ym.h)(), Lm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        var mm;
        const Um = Lm.current;
        !Pm && Um && (Lm.current = null, null !== (mm = Hm.current) && void 0 !== mm && mm.isReady() && Hm.current.setAllCosmetics(Bm.getPlayerCosmetics()), Um.whenSaved().then((mm => {
          "saved" === mm ? Am() : "failed" === mm && Wm.h.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [Pm]);
      const Fm = () => {
          Lm.current = (0, Vm.e)(), (0, Em.d)("profile")
        },
        hm = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => {
        Pm && (hm.current = null)
      }), [Pm]), (0, dm.useEffect)((() => {
        if (!xm || null === hm.current) return;
        const mm = setTimeout((() => {
          var mm;
          const Hm = performance.now() - (null !== (mm = hm.current) && void 0 !== mm ? mm : -1 / 0);
          hm.current = null, Hm <= Om && Fm()
        }), 0);
        return () => {
          clearTimeout(mm)
        }
      }), [xm]), (0, tm.jsxs)(Xm.d, {
        className: Qm()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: Um
        }),
        onClick: () => {
          xm ? Fm() : hm.current = performance.now()
        },
        children: [(0, tm.jsx)(cm.d, {
          name: "shirt"
        }), Dm("general:customize")]
      })
    }
    var Gm = Um(2951),
      wm = Um(3076),
      Ym = Um(39741),
      im = Um(1544);

    function mH(mm) {
      let {
        mode: Hm
      } = mm;
      const {
        t: Um
      } = (0, qm.I)(), [xm, Am] = (0, dm.useState)(!1);
      return "prominent" === Hm ? (0, tm.jsxs)(im.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, tm.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, tm.jsx)(cm.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Um("socialBar:logInToSaveProgress")]
        }), (0, tm.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Um("savePrompt:popupBodyNoMinutes")
        }), (0, tm.jsx)(wm.d, {
          showProgressUpdateMessage: !0
        }), (0, tm.jsx)(Ym.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, tm.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, tm.jsxs)(im.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": xm,
          onClick: () => {
            Am(!xm)
          },
          children: [(0, tm.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, tm.jsx)(cm.d, {
              name: "user"
            })
          }), (0, tm.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, tm.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Um("homePage:account")
            }), (0, tm.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Um("quietSignOutOnly" === Hm ? "auth:signOut" : em.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, tm.jsx)(cm.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), xm && (0, tm.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== Hm && (0, tm.jsx)(wm.d, {
            showProgressUpdateMessage: !0
          }), (0, tm.jsx)(Ym.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var HH = Um(1149),
      UH = Um(2775);
    const dH = "--profile-name-size",
      xH = "PlayerProfileNameOwnRow";

    function AH() {
      const mm = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => {
        const Hm = mm.current;
        if (!Hm) return;
        const Um = () => {
          ! function(mm) {
            var Hm;
            mm.style.removeProperty(dH), mm.classList.remove(xH);
            const Um = mm.querySelector(".PlayerProfileName"),
              dm = null === Um || void 0 === Um ? void 0 : Um.querySelector(".TextFromServerEntityName"),
              xm = mm.querySelector(".PlayerProfileModel");
            if (!Um || !dm || !xm || 0 === xm.offsetWidth || !(0, HH.d)(Lm.g)) return;
            const Am = parseFloat(getComputedStyle(Um).fontSize),
              Dm = mm.clientWidth;
            Um.style.width = "max-content", Um.style.maxWidth = "none";
            const Bm = Math.max(0, Um.getBoundingClientRect().width - dm.getBoundingClientRect().width);
            Um.style.removeProperty("width"), Um.style.removeProperty("max-width");
            const {
              fontPx: Pm,
              ownRow: Fm
            } = (0, UH.b)(null !== (Hm = dm.textContent) && void 0 !== Hm ? Hm : "", {
              besidePx: Dm - xm.offsetWidth - parseFloat(getComputedStyle(mm).columnGap),
              rowPx: Dm,
              extraEm: Bm / Am,
              letterSpacingPx: parseFloat(getComputedStyle(dm).letterSpacing) || 0,
              maxFontPx: Am
            });
            Pm < Am && mm.style.setProperty(dH, `${Pm}px`), mm.classList.toggle(xH, Fm)
          }(Hm)
        };
        Um(), window.addEventListener("resize", Um);
        const dm = Hm.querySelector(".PlayerProfileModel"),
          xm = dm && "undefined" !== typeof ResizeObserver ? new ResizeObserver(Um) : null;
        return dm && (null === xm || void 0 === xm || xm.observe(dm)), () => {
          window.removeEventListener("resize", Um), null === xm || void 0 === xm || xm.disconnect()
        }
      })), mm
    }
    var DH = Um(451),
      BH = Um(151);
    const PH = (0, Um(5138).d)() ? {
      Loader: (0, dm.lazy)((() => Promise.all([Um.e(319), Um.e(314), Um.e(317), Um.e(321), Um.e(352), Um.e(213)]).then((() => Um(45312))))),
      prefetch: (mm, Hm) => {
        Um.e(320).then((() => Um(42899))).then((Um => {
          Um.prefetchPlayerAchievements(mm, Hm)
        })).catch((mm => {
          console.warn("Failed to prefetch a profile's achievements", mm)
        }))
      }
    } : null;
    var LH = Um(7571);
    Um(10705);
    var FH = Um(1997),
      hH = Um(7291),
      bH = Um(10713),
      aH = Um(10716),
      kH = Um(8245),
      RH = Um(5265);
    const lH = 6;

    function IH() {
      const {
        t: mm
      } = (0, qm.I)(), {
        userContext: Hm
      } = (0, am.e)(), Um = (0, RH.B)(Hm);
      if (null === Um || 0 === Um.items.length) return null;
      const dm = (0, aH.e)(Um.items),
        xm = function(mm) {
          return mm.items.filter((mm => mm.isNew)).length
        }(Um) > 0;
      return (0, tm.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, tm.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, tm.jsx)(hH.d, {}), mm("metaInventory:title")]
        }), (0, tm.jsxs)(FH.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: kH.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, tm.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: dm.slice(0, lH).map((mm => (0, tm.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, tm.jsx)(bH.d, {
                item: mm.items[0]
              }), mm.items.length > 1 && (0, tm.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", mm.items.length]
              })]
            }, mm.key)))
          }), (0, tm.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [xm && (0, tm.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: mm("metaInventory:new")
            }), mm("metaInventory:seeAll"), (0, tm.jsx)(cm.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function NH(mm) {
      let {
        icon: Hm,
        label: Um,
        value: dm,
        tone: xm
      } = mm;
      return (0, tm.jsxs)(im.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${xm}`,
        children: [(0, tm.jsx)(cm.d, {
          name: Hm,
          className: "PlayerProfileStatIcon"
        }), (0, tm.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, tm.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Um
          }), (0, tm.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: dm
          })]
        })]
      })
    }
    var sH = Um(5853);

    function pH(mm) {
      var Hm;
      let {
        profile: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, qm.I)();
      let Am = dm("homePage:profileUnknown");
      if (Um.lastOnline) {
        const mm = (0, qm.s)(xm.code, "homePage:profileTimeAgo");
        Am = dm("homePage:profileTimeAgo", {
          time: (0, BH.O)(mm, Um.lastOnline, Date.now())
        })
      }
      let Dm = dm("homePage:profileUnknown");
      Um.accountCreatedAt && (Dm = new Date(Um.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Bm = null !== (Hm = Um.matchesPlayed) && void 0 !== Hm ? Hm : 0;
      return (0, tm.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Um.timePlayedHidden && (0, tm.jsx)(NH, {
          tone: "indigo",
          icon: "hourglass",
          label: dm("homePage:profileTimePlayed"),
          value: (0, sH.c)(Um.totalPlayMinutes)
        }), (0, tm.jsx)(NH, {
          tone: "teal",
          icon: "wifi",
          label: dm("homePage:profileLastOnline"),
          value: Am
        }), (0, tm.jsx)(NH, {
          tone: "pink",
          icon: "calendar",
          label: dm("homePage:profileJoined"),
          value: Dm
        }), Bm > 0 && (0, tm.jsx)(NH, {
          tone: "orange",
          icon: "swords",
          label: dm("homePage:profileMatchesPlayed"),
          value: Bm.toLocaleString()
        })]
      })
    }
    var MH = Um(7108);

    function KH(mm) {
      let {
        releasedGames: Hm
      } = mm;
      const {
        t: Um
      } = (0, qm.I)();
      return (0, tm.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, tm.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Um("homePage:profileReleasedGames")
        }), 0 === Hm.length && (0, tm.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Um("homePage:profileNoReleasedGames")
        }), Hm.length > 0 && (0, tm.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: Hm.map((mm => (0, tm.jsx)(MH.e, {
            source: {
              type: "preview",
              preview: mm
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, mm.schematicId)))
        })]
      })
    }
    var QH = Um(39750),
      qH = Um(7580);
    var cH = Um(5958),
      vH = Um(1822),
      XH = Um(7666),
      tH = Um(7674);

    function jH(mm, Hm, Um) {
      const dm = [];
      for (let xm = Um - (0, qH.s)(Um); xm + qH.c > Hm; xm -= qH.c) {
        const Am = [];
        for (let dm = xm; dm < xm + qH.c; dm++) Am.push(dm < Hm || dm > Um ? null : {
          day: dm,
          played: mm.has(dm)
        });
        dm.push({
          start: xm,
          days: Am
        })
      }
      return dm
    }
    const ZH = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function CH(mm) {
      return mm instanceof HTMLElement && void 0 !== mm.dataset.day ? {
        element: mm,
        day: Number(mm.dataset.day)
      } : null
    }
    const nH = (0, dm.memo)((function(mm) {
        var Hm, Um, xm, Am;
        let {
          playDays: Dm,
          hidden: Bm,
          extraPlayedDay: Pm,
          visibility: Lm,
          onVisibilityChange: Fm,
          userContext: hm,
          ownStreak: bm,
          streakSaveWaitMs: am,
          lastInGameDays: km,
          onStreakSaved: Rm
        } = mm;
        const {
          t: lm,
          selectedLanguage: Im
        } = (0, qm.I)(), [Nm, sm] = (0, dm.useState)("last12Months"), [pm, Mm] = (0, dm.useState)(null), [Km, cm] = (0, dm.useState)(null), {
          played: Xm,
          lastDay: jm
        } = (0, dm.useMemo)((() => {
          const mm = new Set((0, qH.r)(Dm));
          return null !== Pm && mm.add(Pm), {
            played: mm,
            lastDay: Math.max((0, qH.n)(), ...mm)
          }
        }), [Dm, Pm]), Zm = (0, dm.useMemo)((() => new Set(null === bm || void 0 === bm ? void 0 : bm.savedPlayDays)), [null === bm || void 0 === bm ? void 0 : bm.savedPlayDays]), nm = (0, dm.useMemo)((() => new Set(null === bm || void 0 === bm ? void 0 : bm.frozenPlayDays)), [null === bm || void 0 === bm ? void 0 : bm.frozenPlayDays]), om = null !== (Hm = null === bm || void 0 === bm ? void 0 : bm.streakSavePrice) && void 0 !== Hm ? Hm : null, zm = null !== (Um = null === bm || void 0 === bm ? void 0 : bm.streakFreezePrice) && void 0 !== Um ? Um : null, Jm = null !== om, um = (0, dm.useMemo)((() => {
          if (!Jm) return null;
          const mm = function(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let dm = Hm - 1; dm >= Hm - Um; dm--)
              if (!mm.has(dm)) return mm.has(dm - 1) ? dm : null;
            return null
          }(new Set((0, qH.r)(Dm)), jm);
          return null !== mm && null !== km && mm >= km.first && mm <= km.last ? null : mm
        }), [Jm, Dm, jm, km]), Tm = null !== um || null !== zm, [em, Sm] = (0, dm.useState)(0), rm = (0, dm.useMemo)((() => {
          var mm;
          const Hm = null === km ? null : null !== (mm = km.endedAt) && void 0 !== mm ? mm : Date.now(),
            Um = Math.max(Date.now() + am, null === Hm ? 0 : Hm + 3e5);
          return Um > Date.now() ? Um : null
        }), [am, km, Dm, em]);
        (0, dm.useEffect)((() => {
          if (null === rm || !Tm) return;
          const mm = setTimeout((() => {
            Rm().finally((() => {
              Sm((mm => mm + 1))
            }))
          }), rm - Date.now());
          return () => {
            clearTimeout(mm)
          }
        }), [rm, Tm, Rm]);
        const gm = (0, dm.useCallback)(((mm, Hm) => {
            cm(null === mm ? null : {
              refusal: mm,
              day: Hm
            })
          }), []),
          [ym, Em] = (0, dm.useState)(null),
          Vm = null === Km || null === um || Km.day !== um && "dayChanged" !== Km.refusal || "inGame" === Km.refusal && null === rm ? null : Km.refusal,
          Wm = (0, qH.u)(jm),
          {
            weeks: Om,
            daysPlayed: fm,
            streak: Gm
          } = (0, dm.useMemo)((() => {
            const {
              first: mm,
              last: Hm
            } = (0, qH.m)(Nm, jm);
            let Um = 0;
            for (const dm of Xm) dm >= mm && dm <= Hm && !nm.has(dm) && Um++;
            return {
              weeks: jH(Xm, mm, Hm),
              daysPlayed: Um,
              streak: (0, qH.j)(Xm, jm)
            }
          }), [Xm, jm, Nm, nm]),
          wm = (0, dm.useMemo)((() => {
            const mm = [{
              value: "last12Months",
              label: lm("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Hm = Wm; Hm >= qH.g; Hm--) mm.push({
              value: String(Hm),
              label: String(Hm)
            });
            return mm
          }), [Wm, lm]),
          Ym = (0, dm.useMemo)((() => new Intl.DateTimeFormat(Im.code, {
            month: "short",
            timeZone: "UTC"
          })), [Im.code]),
          mH = (0, dm.useMemo)((() => qH.x.map((mm => ({
            value: mm,
            label: lm(ZH[mm])
          })))), [lm]),
          HH = (0, dm.useCallback)((mm => {
            if ("mouse" !== mm.pointerType) return;
            const Hm = CH(mm.target),
              Um = mm.target === mm.currentTarget || mm.target instanceof HTMLElement && mm.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Hm && Um || Mm(Hm)
          }), []),
          UH = (0, dm.useCallback)((mm => {
            "mouse" === mm.pointerType && Mm(null)
          }), []),
          dH = (0, dm.useCallback)((mm => {
            Mm(CH(mm.target))
          }), []),
          xH = (0, dm.useCallback)((() => {
            Mm(null)
          }), []);
        return (0, tm.jsxs)(im.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [Bm && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: lm("homePage:profileDaysPlayed")
            }), (0, tm.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: lm("homePage:profileDaysPlayedHidden")
            })]
          }), !Bm && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, tm.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === fm ? lm("homePage:profileDaysPlayedCountOne") : lm("homePage:profileDaysPlayedCount", {
                  count: fm.toLocaleString(Im.code)
                })
              }), Gm > 0 && (0, tm.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: lm("homePage:profileDaysPlayedStreak", {
                  count: Gm.toLocaleString(Im.code)
                })
              }), (null !== om || null !== zm) && (0, tm.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== um && null !== om && (0, tm.jsx)(tH.b, {
                  day: um,
                  today: jm,
                  played: Xm,
                  price: om,
                  disabled: null !== rm,
                  userContext: hm,
                  onSaved: Rm,
                  onError: gm
                }), null !== zm && (0, tm.jsx)(Cm.c, {
                  held: null !== (xm = null === bm || void 0 === bm ? void 0 : bm.streakFreezes) && void 0 !== xm ? xm : 0,
                  price: zm,
                  disabled: null !== rm,
                  userContext: hm,
                  onBought: Rm,
                  onError: Em
                })]
              }), (0, tm.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, tm.jsx)(cH.d, {
                  options: wm,
                  value: null !== (Am = wm.find((mm => mm.value === String(Nm)))) && void 0 !== Am ? Am : wm[0],
                  onChange: mm => {
                    Mm(null), sm("last12Months" === mm.value ? "last12Months" : Number(mm.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Lm && (0, tm.jsx)(cH.d, {
                  options: mH,
                  value: Lm,
                  label: lm("homePage:profileVisibility"),
                  onChange: mm => {
                    mm.value !== Lm && Fm(mm.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, tm.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: HH,
              onPointerLeave: UH,
              onClick: dH,
              children: Om.map((mm => {
                let {
                  start: Hm,
                  days: Um
                } = mm;
                const dm = function(mm) {
                  for (const Hm of mm)
                    if (null !== Hm && 1 === new Date(Hm.day * BH.g).getUTCDate()) return Hm.day;
                  return null
                }(Um);
                return (0, tm.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, tm.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === dm ? null : Ym.format(dm * BH.g)
                  }), Um.map(((mm, Hm) => (0, tm.jsx)("div", {
                    className: Qm()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === mm || void 0 === mm ? void 0 : mm.played,
                      PlayerProfilePlayGraphSaved: null !== mm && Zm.has(mm.day),
                      PlayerProfilePlayGraphFrozen: null !== mm && nm.has(mm.day),
                      PlayerProfilePlayGraphOutside: null === mm,
                      PlayerProfilePlayGraphShown: null !== mm && mm.day === (null === pm || void 0 === pm ? void 0 : pm.day)
                    }),
                    "data-day": null === mm ? void 0 : mm.day
                  }, Hm)))]
                }, Hm)
              }))
            }), null !== pm && (0, tm.jsx)(vH.e, {
              reference: pm.element,
              placement: "top",
              className: "",
              onPressOutside: xH,
              children: nm.has(pm.day) ? lm("streakSave:frozenDay", {
                day: (0, XH.d)(Im.code, pm.day)
              }) : Zm.has(pm.day) ? lm("streakSave:savedDay", {
                day: (0, XH.d)(Im.code, pm.day)
              }) : (0, XH.d)(Im.code, pm.day)
            }), null !== Vm && (0, tm.jsx)(tH.f, {
              refusal: Vm
            }), null === Vm && null !== ym && (0, tm.jsx)(tH.f, {
              refusal: ym
            }), null === Vm && null === ym && Tm && null !== rm && (0, tm.jsx)(tH.g, {})]
          })]
        })
      })),
      oH = {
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
      zH = (Object.keys(oH), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function JH(mm) {
      if ("string" !== typeof mm) return null;
      const Hm = mm.indexOf(":"),
        Um = mm.slice(0, Hm),
        dm = mm.slice(Hm + 1);
      return Hm <= 0 || ! function(mm) {
        return "string" === typeof mm && Object.prototype.hasOwnProperty.call(oH, mm)
      }(Um) || ! function(mm) {
        return "string" === typeof mm && zH.test(mm)
      }(dm) ? null : {
        family: Um,
        month: dm
      }
    }

    function uH(mm) {
      return null !== JH(mm)
    }

    function TH(mm) {
      return oH[JH(mm).family]
    }

    function eH(mm) {
      const [Hm, Um] = mm.split("-").map(Number);
      return Date.UTC(Hm, Um - 1, 1)
    }
    var SH = Um(1814),
      rH = Um(5667),
      gH = Um(1585);
    const yH = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function EH() {
      const {
        t: mm,
        selectedLanguage: Hm
      } = (0, qm.I)(), Um = (0, dm.useMemo)((() => new Intl.DateTimeFormat(Hm.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [Hm.code]);
      return Hm => {
        const {
          month: dm
        } = JH(Hm);
        return mm(TH(Hm).nameKey, {
          month: Um.format(eH(dm))
        })
      }
    }

    function VH(mm) {
      var Hm;
      let {
        profileTags: Um
      } = mm;
      const {
        t: dm
      } = (0, qm.I)(), xm = EH(), Am = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.tags.filter(uH)) && void 0 !== Hm ? Hm : [];
      return Um && 0 !== Am.length ? (0, tm.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, tm.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: dm("homePage:profileTagsTitle")
        }), (0, tm.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: Am.map((mm => {
            const Hm = xm(mm);
            return (0, tm.jsx)("button", {
              type: "button",
              className: Qm()("PlayerProfileTag", yH[TH(mm).rarity]),
              onClick: () => {
                var Hm;
                SH.NotificationProvider.showCustomPopup({
                  body: (0, tm.jsx)(OH, {
                    tag: mm,
                    holders: Um.holders[mm],
                    detail: null === (Hm = Um.details) || void 0 === Hm ? void 0 : Hm[mm]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: Hm
            }, mm)
          }))
        })]
      }) : null
    }
    const WH = {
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

    function OH(mm) {
      let {
        tag: Hm,
        holders: Um,
        detail: dm
      } = mm;
      const {
        t: xm
      } = (0, qm.I)(), Am = EH(), {
        rarity: Dm,
        descriptionKey: Bm
      } = TH(Hm), Pm = function(mm) {
        const {
          t: Hm
        } = (0, qm.I)();
        if (!mm) return null;
        const Um = [];
        void 0 !== mm.place && Um.push(Hm("homePage:profileTagDetailPlace", {
          place: mm.place
        }));
        const dm = void 0 !== mm.team ? WH[mm.team] : void 0;
        return dm && (Um.push(Hm(dm.team)), void 0 !== mm.teamWon && Um.push(Hm(mm.teamWon ? dm.won : dm.lost))), Um.length > 0 ? Um.join(" \xb7 ") : null
      }(dm);
      let Lm = null;
      return 1 === Um ? Lm = xm("homePage:profileTagOnlyHolder") : void 0 !== Um && (Lm = xm("homePage:profileTagHolders", {
        count: Um
      })), (0, tm.jsxs)("div", {
        className: Qm()("PlayerProfileTagDetail", yH[Dm]),
        children: [(0, tm.jsxs)(gH.b, {
          children: [(0, tm.jsx)(rH.e, {
            tier: Dm,
            className: "PlayerProfileTagDetailRarity"
          }), (0, tm.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: Am(Hm)
          })]
        }), (0, tm.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, tm.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: xm(Bm)
          }), null !== Pm && (0, tm.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: Pm
          }), null !== Lm && (0, tm.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: Lm
          })]
        })]
      })
    }
    var fH = Um(10831),
      GH = Um(10953);

    function wH(mm) {
      let {
        name: Hm,
        isOwnProfile: Um,
        source: dm,
        goTo: xm,
        openFullList: Am,
        openOverlay: Dm = fH.f
      } = mm;
      const {
        t: Bm
      } = (0, qm.I)();
      return (0, tm.jsx)(GH.d, {
        className: "PlayerProfileMatchHistory",
        title: Bm("matchHistory:title"),
        texts: (0, fH.e)(Bm, Hm, Um),
        source: dm,
        onOpen: mm => {
          Dm({
            name: Hm,
            isOwnProfile: Um,
            source: dm,
            start: {
              kind: "match",
              entry: mm
            },
            goTo: xm
          })
        },
        onSeeMore: Am,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var YH = Um(7953),
      iH = Um(10972),
      mU = Um(10981),
      HU = Um(10934),
      UU = Um(10809);
    const dU = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      xU = qH.x;
    var AU = Um(7287),
      DU = Um(5755);
    const BU = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      PU = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      LU = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      FU = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function hU(mm) {
      let {
        labelKey: Hm,
        noteKey: Um,
        values: dm,
        valueLabelKeys: xm,
        value: Am,
        onChange: Dm,
        className: Bm
      } = mm;
      const {
        t: Pm
      } = (0, qm.I)();
      return (0, tm.jsxs)("div", {
        className: void 0 === Bm ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${Bm}`,
        children: [(0, tm.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Pm(Hm)
        }), void 0 !== Um && (0, tm.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Pm(Um)
        }), (0, tm.jsx)(DU.e, {
          options: dm.map((mm => ({
            value: mm,
            label: Pm(xm[mm])
          }))),
          value: Am,
          onChange: Dm,
          ariaLabel: Pm(Hm)
        })]
      })
    }

    function bU(mm) {
      let {
        privacy: Hm,
        setPrivacy: Um
      } = mm;
      const {
        t: dm
      } = (0, qm.I)();
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, tm.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: dm("friendsFeed:privacyTitle")
          }), (0, tm.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: dm("friendsFeed:privacySubtitle")
          })]
        }), (0, tm.jsx)(hU, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: UU.f,
          valueLabelKeys: LU,
          value: Hm.ffPlays,
          onChange: mm => {
            Um("ffPlays", mm)
          }
        }), (0, tm.jsx)(hU, {
          labelKey: "friendsFeed:privacyStreaks",
          values: UU.i,
          valueLabelKeys: FU,
          value: Hm.ffStreaks,
          onChange: mm => {
            Um("ffStreaks", mm)
          }
        })]
      })
    }

    function aU(mm) {
      var Hm;
      let {
        privacy: Um,
        setVisibility: dm,
        setFeedPrivacy: xm
      } = mm;
      const {
        t: Am
      } = (0, qm.I)(), Dm = (0, AU.d)(Um), Bm = null === Dm || void 0 === Dm ? void 0 : Dm.profile, Pm = null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.feed) && void 0 !== Hm ? Hm : null;
      return (0, tm.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, tm.jsx)(gH.b, {
          children: Am("homePage:profilePrivacy")
        }), (0, tm.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [dU.map((mm => {
            var Hm;
            return (0, tm.jsx)(hU, {
              labelKey: BU[mm],
              noteKey: PU[mm],
              values: xU,
              valueLabelKeys: ZH,
              value: null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm[mm]) && void 0 !== Hm ? Hm : null,
              onChange: Hm => {
                dm(mm, Hm)
              }
            }, mm)
          })), Pm && (0, tm.jsx)(bU, {
            privacy: Pm,
            setPrivacy: xm
          })]
        })]
      })
    }

    function kU(mm) {
      let {
        privacy: Hm,
        setVisibility: Um,
        feedPrivacy: xm,
        setFeedPrivacy: Am
      } = mm;
      const {
        t: Dm
      } = (0, qm.I)(), Bm = (0, dm.useMemo)((() => new AU.c), []);
      (0, dm.useEffect)((() => {
        Bm.set({
          profile: Hm,
          feed: xm
        })
      }), [Bm, Hm, xm]);
      const Pm = (0, dm.useRef)(Um);
      Pm.current = Um;
      const Lm = (0, dm.useRef)(Am);
      Lm.current = Am;
      const Fm = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => () => {
        var mm;
        null === (mm = Fm.current) || void 0 === mm || mm.tearDownNotification()
      }), []), (0, tm.jsxs)(im.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var mm;
          null === (mm = Fm.current) || void 0 === mm || mm.tearDownNotification(), Fm.current = SH.NotificationProvider.showCustomPopup({
            body: (0, tm.jsx)(aU, {
              privacy: Bm,
              setVisibility: (mm, Hm) => {
                Pm.current(mm, Hm)
              },
              setFeedPrivacy: (mm, Hm) => {
                Lm.current(mm, Hm)
              }
            })
          })
        },
        children: [(0, tm.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, tm.jsx)(cm.d, {
            name: "lock"
          })
        }), (0, tm.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, tm.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Dm("homePage:profilePrivacy")
          }), (0, tm.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Dm("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, tm.jsx)(cm.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const RU = (0, dm.lazy)(Jm.c),
      lU = 2e3;

    function IU(mm) {
      var Hm, Um, xm;
      let {
        profile: Am,
        isOwnProfile: Dm,
        userContext: Bm,
        loginMode: Pm,
        ownPrivacy: {
          privacy: Lm,
          setVisibility: Fm
        },
        friendsFeed: hm,
        ownAchievementsPlayer: bm,
        refetchProfile: am,
        matchHistorySource: km
      } = mm;
      const Rm = (0, FH.useNavigatePreserveSearch)(),
        Im = (0, dm.useCallback)((mm => {
          Fm("playDays", mm)
        }), [Fm]),
        Nm = (0, iH.g)(Dm, Am ? (0, HU.K)(Am) : null),
        sm = Am && (null !== (Hm = Am.urlId) && void 0 !== Hm ? Hm : Am.player.name.toLowerCase()),
        [pm, Mm] = (0, dm.useState)(null),
        Km = (0, dm.useCallback)((() => {
          Mm(sm)
        }), [sm]);
      if ((0, dm.useEffect)((() => {
          if (null === sm) return;
          const mm = setTimeout((() => {
            Mm(sm)
          }), lU);
          return () => {
            clearTimeout(mm)
          }
        }), [sm]), !Am) return null !== pm && Mm(null), (0, tm.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, tm.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, tm.jsx)(lm.e, {})
        })
      });
      const Qm = Dm && Bm.playerHasRank("youtuber"),
        qm = null === PH || void 0 === PH ? void 0 : PH.Loader,
        cm = !qm || pm === sm,
        Xm = Nm.clips,
        jm = (0, YH.n)({
          urlId: Am.urlId,
          name: Am.player.name
        });
      return (0, tm.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Pm && (0, tm.jsx)(mH, {
          mode: "prominent"
        }), (0, tm.jsx)(pH, {
          profile: Am
        }), (0, tm.jsx)(VH, {
          profileTags: Am.profileTags
        }), Dm && (0, tm.jsx)(IH, {}), void 0 !== Am.playDays && (0, tm.jsx)(nH, {
          playDays: Am.playDays,
          hidden: !0 === Am.playDaysHidden,
          extraPlayedDay: Dm && void 0 !== Am.playDaysVisibility ? (0, LH.c)(Am.player.name) : null,
          visibility: null !== (Um = null === Lm || void 0 === Lm ? void 0 : Lm.playDays) && void 0 !== Um ? Um : null,
          onVisibilityChange: Im,
          userContext: Bm,
          ownStreak: Dm ? Am : null,
          streakSaveWaitMs: Dm && null !== (xm = Am.streakSaveWaitMs) && void 0 !== xm ? xm : 0,
          lastInGameDays: Dm ? (0, LH.b)(Am.player.name) : null,
          onStreakSaved: am
        }, Am.player.name), null !== km && (0, tm.jsx)(wH, {
          name: Am.player.name,
          isOwnProfile: Dm,
          source: km,
          goTo: Rm,
          openFullList: () => {
            const mm = (0, YH.e)({
              urlId: Am.urlId,
              name: Am.player.name
            });
            null === mm ? (0, fH.f)({
              name: Am.player.name,
              isOwnProfile: Dm,
              source: km,
              start: {
                kind: "list"
              },
              goTo: Rm
            }) : Rm(mm)
          }
        }, `matchHistory:${sm}`), null !== Xm && (0, tm.jsx)(mU.b, {
          clips: Xm,
          saver: Nm.saver,
          goTo: Rm,
          openFullList: null === jm ? null : () => {
            Rm(jm)
          }
        }, `savedMatches:${Am.player.name}:${String(Nm.sample)}`), qm && (0, tm.jsx)(dm.Suspense, {
          fallback: null,
          children: (0, tm.jsx)(qm, {
            player: Dm ? bm : Am.player,
            isOwnProfile: Dm,
            onSettled: Km
          }, sm)
        }), cm && (0, tm.jsxs)(tm.Fragment, {
          children: [(Am.socialLinks.length > 0 || Qm) && (0, tm.jsx)(QH.d, {
            socialLinks: Am.socialLinks,
            editable: Qm,
            userContext: Bm,
            onLinksUpdated: am
          }), (0, tm.jsx)(KH, {
            releasedGames: Am.releasedGames
          }), hm.feed && (0, tm.jsx)(dm.Suspense, {
            fallback: null,
            children: (0, tm.jsx)(RU, {
              feed: hm.feed
            })
          }), ("quiet" === Pm || "quietSignOutOnly" === Pm) && (0, tm.jsx)(mH, {
            mode: Pm
          }), Dm && void 0 !== Am.privacy && null !== Lm && (0, tm.jsx)(kU, {
            privacy: Lm,
            setVisibility: Fm,
            feedPrivacy: hm.privacy,
            setFeedPrivacy: hm.setPrivacy
          })]
        })]
      })
    }
    var NU = Um(3926),
      sU = Um(65);

    function pU() {
      var mm, Hm, Um, Km;
      const qm = (0, Lm.x)(),
        {
          playerName: cm,
          playerUrlName: Xm
        } = (0, xm.A)(),
        nm = (0, xm.q)(),
        rm = (0, Am.e)(nm.pathname),
        ym = rm && ("urlId" in rm ? `urlId:${rm.urlId}` : `name:${rm.lowerCaseName}`),
        Em = (0, dm.useRef)(ym);
      Em.current = ym;
      const {
        userContext: Vm,
        isUserContextUpdating: Wm
      } = (0, am.e)(), Om = (0, dm.useRef)(null), wm = (0, dm.useRef)(null), Ym = (0, dm.useRef)(null), im = (0, dm.useRef)(!1), mH = (0, dm.useRef)(null), [HH, UH] = (0, dm.useState)((() => {
        const mm = rm && Nm.e.peek(Vm, rm);
        return mm ? {
          status: "loaded",
          profile: mm,
          playerKey: ym
        } : {
          status: "loading"
        }
      })), [dH, xH] = (0, dm.useState)(0);
      (0, dm.useEffect)(Im.l, []), (0, bm.b)();
      const LH = (0, sm.k)(),
        {
          isOwnPath: hH,
          ownNamePlayer: bH,
          ownAchievementsPlayer: aH
        } = function(mm, Hm, Um) {
          var xm;
          const Am = Hm.getPlayerName(),
            Dm = !Um && null !== mm && "lowerCaseName" in mm && "" !== Am && mm.lowerCaseName === Am.toLowerCase(),
            Bm = (0, dm.useMemo)((() => ({
              name: Am
            })), [Am]);
          (0, dm.useEffect)((() => {
            Dm && (null === PH || void 0 === PH || PH.prefetch(Hm, Bm))
          }), [Dm, Hm]);
          const Pm = null !== (xm = Hm.getPlayerCosmetics().nameColour) && void 0 !== xm ? xm : DH.e,
            Lm = (0, dm.useMemo)((() => {
              const mm = Hm.getPlayerRanks();
              return {
                name: Am,
                ranks: mm,
                nameColour: (0, BH.Yb)(mm, Pm)
              }
            }), [Hm, Am, Pm]);
          return {
            isOwnPath: Dm,
            ownNamePlayer: Lm,
            ownAchievementsPlayer: Bm
          }
        }(rm, Vm, Wm),
        [kH] = (0, dm.useState)("loading" === HH.status && !hH);
      (0, dm.useEffect)((() => {
        var mm, Hm;
        if (Wm) return;
        if (!rm) return void UH({
          status: "notFound",
          playerKey: ym
        });
        const Um = "urlId" in rm && (null === (mm = wm.current) || void 0 === mm ? void 0 : mm.urlId) === rm.urlId && Ym.current === Vm;
        if (Um && im.current) return;
        const dm = Um ? null : Nm.e.peek(Vm, rm);
        let xm = !1;
        const Am = mm => "loaded" === mm.status && (mm.playerKey === ym || "urlId" in rm && mm.profile.urlId === rm.urlId);
        dm ? (Ym.current = Vm, im.current = !1, UH({
          status: "loaded",
          profile: dm,
          playerKey: ym
        }), Nm.e.invalidate(rm)) : UH((mm => Am(mm) ? mm : {
          status: "loading"
        }));
        return (null !== (Hm = (0, Pm.k)(Vm, rm)) && void 0 !== Hm ? Hm : (0, Bm.h)(Vm, rm)).then((mm => {
          xm || ("loaded" === mm.status && (Ym.current = Vm, im.current = !0), UH((Hm => "failed" === mm.status && Am(Hm) ? Hm : {
            ...mm,
            playerKey: ym
          })))
        })), () => {
          xm = !0
        }
      }), [Wm, ym, Vm, dH]);
      const RH = "loading" === HH.status || HH.playerKey === ym || "loaded" === HH.status && !!rm && "urlId" in rm && HH.profile.urlId === rm.urlId ? HH : {
          status: "loading"
        },
        lH = "loaded" === RH.status ? RH.profile : null,
        IH = "loading" === RH.status ? null : (0, Bm.d)(RH),
        NH = null !== lH && void 0 !== lH && lH.urlId ? (0, Am.h)({
          urlId: lH.urlId,
          name: lH.player.name
        }) : null;
      (0, Fm.k)(NH);
      const sH = null !== lH && void 0 !== lH && lH.player.cosmetics.profileEffect ? Mm.f[lH.player.cosmetics.profileEffect] : void 0,
        pH = null !== lH && !Wm && Vm.getPlayerName().toLowerCase() === lH.player.name.toLowerCase(),
        MH = (0, um.e)(null === lH || void 0 === lH ? void 0 : lH.player.name),
        KH = pH || hH;
      wm.current = lH;
      const QH = (0, dm.useCallback)((() => {
          if (!rm) return Promise.resolve(!1);
          Nm.e.invalidate(rm);
          const mm = Nm.e.get(Vm, rm).then((Hm => {
            const Um = mH.current;
            return Um && Um !== mm ? Um : Em.current === ym && (im.current = !0, UH({
              status: "loaded",
              profile: Hm,
              playerKey: ym
            }), !0)
          })).catch((Hm => {
            console.error("Failed to refresh user profile", Hm);
            const Um = mH.current;
            return !(!Um || Um === mm) && Um
          }));
          return mH.current = mm, mm
        }), [ym, Vm]),
        qH = (0, dm.useMemo)((() => function(mm) {
          return null !== mm && void 0 !== mm && mm.privacy ? mm.privacy : void 0 === (null === mm || void 0 === mm ? void 0 : mm.playDaysVisibility) ? null : {
            playDays: mm.playDaysVisibility
          }
        }(lH)), [lH]),
        cH = (0, Jm.h)(Vm, KH ? Jm.g : MH && null !== (mm = null === lH || void 0 === lH ? void 0 : lH.urlId) && void 0 !== mm ? mm : null),
        vH = cH.refetch,
        XH = (0, dm.useCallback)((mm => ("playDays" !== mm && "timePlayed" !== mm || vH(), QH())), [QH, vH]),
        tH = function(mm, Hm, Um, xm) {
          const {
            picks: Am,
            setPick: Dm
          } = (0, om.e)(mm, Hm, zm, xm, "Failed to set profile visibility");
          return {
            privacy: (0, dm.useMemo)((() => null === Um ? null : {
              ...Um,
              ...Am
            }), [Um, Am]),
            setVisibility: Dm
          }
        }(Vm, null !== (Hm = null === lH || void 0 === lH ? void 0 : lH.player.name) && void 0 !== Hm ? Hm : null, qH, XH),
        jH = function(mm) {
          const {
            userContext: Hm,
            isUserContextUpdating: Um
          } = (0, am.e)(), dm = (0, Gm.m)({
            enabled: mm && !Um
          });
          return mm && null !== dm ? Hm.isLoggedIn() ? dm.length > 0 ? "quiet" : em.featureFlags.useLogin ? "quietSignOutOnly" : null : dm.length > 0 ? "prominent" : null : null
        }(KH),
        {
          isEditingName: ZH,
          startEditingName: CH,
          stopEditingName: nH,
          onOwnNameChanged: oH
        } = function(mm, Hm, Um, xm) {
          const Dm = (0, FH.useNavigatePreserveSearch)(),
            [Bm, Pm] = (0, dm.useState)(!1),
            Lm = (0, dm.useRef)(null);
          return (0, dm.useEffect)((() => {
            Pm(!1)
          }), [mm]), {
            isEditingName: Bm,
            startEditingName: (0, dm.useCallback)((mm => {
              Lm.current = mm, Pm(!0)
            }), []),
            stopEditingName: (0, dm.useCallback)((() => {
              Pm(!1)
            }), []),
            onOwnNameChanged: (0, dm.useCallback)((mm => {
              var dm;
              const Bm = Lm.current;
              Lm.current = null;
              const Fm = null !== Bm && (null === (dm = Hm.current) || void 0 === dm ? void 0 : dm.player.name) === Bm.player.name && Hm.current.urlId === Bm.urlId;
              (0, sU.unstable_batchedUpdates)((() => {
                Pm(!1), Fm && Bm.urlId && Um((Hm => "loaded" !== Hm.status || Hm.profile.urlId !== Bm.urlId ? Hm : {
                  ...Hm,
                  profile: {
                    ...Hm.profile,
                    player: {
                      ...Hm.profile.player,
                      name: mm
                    }
                  }
                }))
              })), Fm && (Bm.urlId ? xm() : Dm((0, Am.h)({
                name: mm
              }), {
                replace: !0
              }))
            }), [xm, Hm, Um])
          }
        }(ym, wm, UH, QH);
      ! function(mm, Hm, Um, xm, Dm) {
        const Bm = (0, FH.useNavigatePreserveSearch)(),
          Pm = (0, dm.useRef)(null);
        (0, dm.useEffect)((() => {
          if (Dm || !mm) return;
          if (Hm) return void(Pm.current = {
            playerKey: Um,
            userContext: xm
          });
          const dm = Pm.current;
          if (Pm.current = null, (null === dm || void 0 === dm ? void 0 : dm.playerKey) !== Um || dm.userContext === xm) return;
          const Lm = xm.getPlayerName();
          Lm ? Bm((0, Am.h)({
            name: Lm
          }), {
            replace: !0
          }) : (0, FH.navigateToHomePage)()
        }), [Dm, mm, Hm, Um, xm])
      }(lH, pH, ym, Vm, Wm), (0, Sm.c)((() => {
        ZH ? nH() : (0, pm.h)()
      }));
      const zH = (0, dm.useRef)(!1);
      (0, dm.useEffect)((() => {
        zH.current = (0, hm.g)(nm.state) || zH.current && (0, Fm.g)(nm.state)
      }), [nm.key]);
      const JH = !(0, Fm.c)(NH, nm.pathname);
      (0, dm.useEffect)((() => {
        zH.current && lH && pH && JH && (zH.current = !1, CH(lH))
      }), [lH, pH, JH, ym, CH]), (0, Cm.k)(pH ? lH : null, Vm, QH);
      const uH = (0, Zm.p)().version;
      (0, dm.useEffect)((() => {
        uH > 0 && pH && QH()
      }), [uH]);
      const TH = "loading" === RH.status && hH,
        eH = Vm.getPlayerCosmetics(),
        SH = (0, dm.useRef)(null);
      SH.current = TH ? eH : null;
      const rH = lH ? lH.player.cosmetics : eH,
        gH = function(mm, Hm, Um, xm) {
          const Am = (0, dm.useCallback)((() => {
            var mm, dm, Am;
            const Dm = null !== (mm = null === (dm = Hm.current) || void 0 === dm ? void 0 : dm.player.cosmetics) && void 0 !== mm ? mm : null === xm || void 0 === xm ? void 0 : xm.current;
            return !(!Dm || null === (Am = Um.current) || void 0 === Am || !Am.isReady()) && (Um.current.setAllCosmetics(Dm), !0)
          }), [Hm, Um, xm]);
          return (0, dm.useEffect)((() => {
            if (!mm) return;
            let Hm, Um = !1;
            const dm = () => {
              Um || Am() || (Hm = setTimeout(dm, 100))
            };
            return dm(), () => {
              Um = !0, clearTimeout(Hm)
            }
          }), [mm, Am]), Am
        }(lH, wm, Om, SH),
        yH = (0, NU.f)("matchHistory"),
        EH = (0, dm.useMemo)((() => rm && !Wm ? (0, iH.d)(Vm, rm, pH, yH) : null), [ym, Vm, Wm, pH, yH]),
        VH = AH();
      return (0, tm.jsxs)("div", {
        className: Qm()("PlayerProfile", LH, {
          PlayerProfilePortrait: qm,
          PlayerProfileShownAtOnce: !kH
        }),
        children: [IH && (0, tm.jsx)(Dm.e, {
          meta: IH
        }), (0, tm.jsx)(pm.d, {
          effect: sH && (0, tm.jsx)(sH, {}),
          children: lH && !Wm && !pH && em.featureFlags.useSocialFeatures && (0, tm.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, tm.jsx)(Tm.c, {
              playerName: lH.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === RH.status && !TH && (0, tm.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, tm.jsx)(lm.e, {})
        }), ("notFound" === RH.status || "failed" === RH.status) && (0, tm.jsx)(jm, {
          status: RH.status,
          shownName: null !== Xm && void 0 !== Xm ? Xm : cm,
          onRetry: () => {
            xH((mm => mm + 1))
          }
        }), (lH || TH) && (0, tm.jsxs)("div", {
          className: Qm()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== PH
          }),
          children: [(0, tm.jsxs)("div", {
            ref: VH,
            className: "PlayerProfileLeft",
            children: [(pH || !lH) && (0, tm.jsx)(gm, {
              player: null !== (Um = null === lH || void 0 === lH ? void 0 : lH.player) && void 0 !== Um ? Um : bH,
              isEditing: null !== lH && ZH,
              onEdit: lH ? () => {
                CH(lH)
              } : void 0,
              onClose: nH,
              onRenamed: oH
            }), lH && !pH && (0, tm.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, tm.jsx)(km.d, {
                text: (0, Rm.s)(lH.player.ranks, lH.player.name, lH.player.nameColour),
                friendBadgeFor: MH ? lH.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, tm.jsx)("div", {
              className: Qm()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Km = rH.back) && void 0 !== Km ? Km : "back_none")
              }),
              children: (0, tm.jsx)(Im.e, {
                ref: Om,
                loadingOutfit: rH,
                onReady: () => {
                  gH()
                }
              })
            }), (pH || !lH) && (0, tm.jsx)(fm, {
              previewRef: Om,
              isProfileLoading: !lH,
              isPageReady: null !== lH && JH,
              onClosed: () => {
                QH()
              }
            })]
          }), (0, tm.jsx)(IU, {
            profile: lH,
            isOwnProfile: pH,
            userContext: Vm,
            loginMode: jH,
            ownPrivacy: tH,
            friendsFeed: cH,
            ownAchievementsPlayer: aH,
            refetchProfile: QH,
            matchHistorySource: EH
          })]
        })]
      })
    }
  },
  10981: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => am,
      c: () => Rm,
      d: () => km
    });
    Um(10838);
    var dm = Um(50),
      xm = Um(10961),
      Am = Um(1471),
      Dm = Um(1814),
      Bm = Um(1972),
      Pm = Um(1946),
      Lm = Um(1844),
      Fm = Um(10938),
      hm = Um(10934),
      bm = Um(1361);

    function am(mm) {
      let {
        clips: Hm,
        saver: Um,
        goTo: Dm,
        openFullList: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)(), [Fm, hm] = (0, dm.useState)(!1), am = km(Hm);
      if (0 === am.length) return null;
      const lm = am.length > xm.f && !Fm;
      return (0, bm.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, bm.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Lm("matchHistory:savedMatches")
        }), (0, bm.jsx)(Rm, {
          clips: lm ? am.slice(0, xm.f) : am,
          saver: Um,
          goTo: Dm
        }), lm && (0, bm.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Pm ? hm(!0) : Pm()
          },
          ...(0, Bm.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Lm("matchHistory:seeMore")
        })]
      })
    }

    function km(mm) {
      const {
        removed: Hm
      } = (0, Fm.p)();
      return mm.filter((mm => !Hm.has(mm.key)))
    }

    function Rm(mm) {
      let {
        clips: Hm,
        saver: Um,
        goTo: xm
      } = mm;
      const {
        t: am,
        selectedLanguage: km
      } = (0, Am.I)(), [Rm, lm] = (0, dm.useState)(new Set), [Im] = (0, dm.useState)(Date.now), Nm = (0, Am.s)(km.code, "homePage:profileTimeAgo");
      return (0, bm.jsx)("div", {
        className: "MatchHistoryRows",
        children: Hm.map((mm => {
          const Hm = (0, hm.s)(mm.game);
          return (0, bm.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, bm.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                xm((0, hm.z)(mm.key, mm.game))
              },
              ...(0, Bm.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: mm.game
              }),
              children: [(0, bm.jsx)(Lm.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, bm.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, bm.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === Hm ? mm.game : am(Hm)
                }), (0, bm.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: am("homePage:profileTimeAgo", {
                    time: (0, hm.A)(Nm, mm.at, Im)
                  })
                })]
              }), (0, bm.jsx)("span", {
                className: "VisuallyHidden",
                children: am("matchHistory:watch")
              })]
            }), null !== Um && (0, bm.jsx)(Pm.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: am("matchHistory:removeSaved"),
              title: am("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Rm.has(mm.clipId),
              onClick: () => {
                !async function(mm, Hm) {
                  const {
                    clipId: Um
                  } = Hm;
                  if (!0 !== await Dm.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  lm((mm => new Set([...mm, Um])));
                  const dm = await mm.remove(Um);
                  lm((mm => {
                    const Hm = new Set(mm);
                    return Hm.delete(Um), Hm
                  })), dm ? (0, Fm.h)(Hm.key) : Dm.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Um, mm)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: mm.game
              },
              children: (0, bm.jsx)(Lm.d, {
                name: "trash-can"
              })
            })]
          }, mm.clipId)
        }))
      })
    }
  },
  39750: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7745),
      Dm = Um(1471),
      Bm = Um(1844),
      Pm = Um(1946),
      Lm = Um(1988),
      Fm = Um(1814),
      hm = Um(5111),
      bm = Um(1544),
      am = Um(1361);
    const km = {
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

    function Rm(mm) {
      let {
        platform: Hm
      } = mm;
      const Um = "youtube" === Hm;
      return (0, am.jsxs)("span", {
        className: xm()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Um
        }),
        children: [Um && (0, am.jsx)(hm.d, {
          variant: "white"
        }), !Um && (0, am.jsx)(Bm.d, {
          name: km[Hm].icon,
          kit: "brands"
        })]
      })
    }

    function lm(mm) {
      let {
        platform: Hm,
        link: Um,
        editable: dm,
        userContext: xm,
        onLinksUpdated: hm
      } = mm;
      const {
        t: lm
      } = (0, Dm.I)(), Im = km[Hm];
      if (!Um && !dm) return null;

      function Nm() {
        var mm;
        if (!xm || !hm) return;
        Fm.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Im.name
            }
          },
          prefixText: Am.w[Hm],
          placeholderText: "playBloxd",
          initialValue: null !== (mm = null === Um || void 0 === Um ? void 0 : Um.handle) && void 0 !== mm ? mm : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Um ? "general:remove" : void 0
        }).getResult().then((async mm => {
          if ("notificationTornDown" !== mm && null !== mm) try {
            "submit" === mm.type ? await Lm.d.setSocialLink(xm, Hm, mm.value) : await Lm.d.clearSocialLink(xm, Hm), hm()
          } catch (Um) {
            console.error("Failed to update social link", Um), Fm.NotificationProvider.showAlertPopup({
              title: Um.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Um) {
        const mm = `@${Um.handle}`;
        return (0, am.jsxs)(bm.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Im.color
          },
          href: Um.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, am.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, am.jsx)(Rm, {
              platform: Hm
            }), (0, am.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, am.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: mm
              })
            })]
          }), dm && (0, am.jsx)(bm.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Pm.gb)({
              stopPropagation: !0
            }),
            onClick: mm => {
              mm.stopPropagation(), mm.preventDefault(), Nm()
            },
            children: (0, am.jsx)(Bm.d, {
              name: "pen-to-square"
            })
          }), !dm && (0, am.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, am.jsx)(Bm.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, am.jsxs)(bm.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Im.color
        },
        ...(0, Pm.gb)(),
        onClick: () => {
          Nm()
        },
        children: [(0, am.jsx)(Rm, {
          platform: Hm
        }), (0, am.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, am.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Im.name
          }), (0, am.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: lm("homePage:profileSocialLinkAdd")
          })]
        }), (0, am.jsx)(bm.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, am.jsx)(Bm.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Im(mm) {
      let {
        socialLinks: Hm,
        editable: Um = !1,
        userContext: dm,
        onLinksUpdated: xm
      } = mm;
      if (!Um && 0 === Hm.length) return null;
      const Dm = new Map(Hm.map((mm => [mm.platform, mm]))),
        Bm = Um ? Am.u : Hm.map((mm => mm.platform));
      return (0, am.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, am.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Bm.map((mm => (0, am.jsx)(lm, {
            platform: mm,
            link: Dm.get(mm),
            editable: Um,
            userContext: dm,
            onLinksUpdated: xm
          }, mm)))
        })
      })
    }
  },
  10812: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Bm,
      h: () => Lm
    });
    var dm = Um(50),
      xm = Um(1988),
      Am = Um(10817);

    function Dm() {
      return Um.e(187).then((() => Um(44651)))
    }
    const Bm = "own";

    function Pm(mm, Hm, Um) {
      return xm.d.setFriendsFeedPrivacy(mm, Hm, Um)
    }

    function Lm(mm, Hm) {
      var Um;
      const [Lm, Fm] = (0, dm.useState)(null), [hm, bm] = (0, dm.useState)(null), am = (0, dm.useRef)({
        userContext: mm,
        target: Hm
      });
      am.current = {
        userContext: mm,
        target: Hm
      };
      const km = (0, dm.useRef)(0),
        Rm = (0, dm.useCallback)(((mm, Hm) => {
          const Um = () => am.current.userContext === mm && am.current.target === Hm;
          if (!Um()) return Promise.resolve(!1);
          const dm = ++km.current;
          return bm(null), xm.d.getFriendsFeed(mm, Hm === Bm ? null : Hm).then((xm => {
            if (dm !== km.current || !Um()) return !1;
            const Am = null === xm.ffEntries ? null : {
              entries: xm.ffEntries,
              players: xm.ffPlayers,
              isOwn: Hm === Bm,
              viewerName: mm.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Fm({
              userContext: mm,
              target: Hm,
              feed: Am,
              privacy: xm.ffPrivacy
            }), bm(null), !0
          }), (xm => (console.error("Failed to get the friends feed", xm), dm === km.current && Um() && bm({
            userContext: mm,
            target: Hm
          }), !1)))
        }), []),
        lm = (0, dm.useCallback)((() => {
          km.current++
        }), []),
        Im = (0, dm.useCallback)((() => null === Hm ? Promise.resolve(!1) : Rm(mm, Hm)), [mm, Hm, Rm]),
        {
          picks: Nm,
          setPick: sm
        } = (0, Am.e)(mm, Hm, Pm, Im, "Failed to set friends feed privacy");
      (0, dm.useEffect)((() => {
        if (null !== Hm) return Dm(), Rm(mm, Hm), lm
      }), [mm, Hm, Rm, lm]);
      const pm = (null === Lm || void 0 === Lm ? void 0 : Lm.target) === Hm && Lm.userContext === mm ? Lm : null,
        Mm = (0, dm.useMemo)((() => null !== pm && void 0 !== pm && pm.privacy ? {
          ...pm.privacy,
          ...Nm
        } : null), [pm, Nm]);
      let Km = "waiting";
      return pm ? Km = "answered" : (null === hm || void 0 === hm ? void 0 : hm.target) === Hm && hm.userContext === mm && (Km = "failed"), {
        feed: null !== (Um = null === pm || void 0 === pm ? void 0 : pm.feed) && void 0 !== Um ? Um : null,
        privacy: Mm,
        answer: Km,
        setPrivacy: sm,
        refetch: Im
      }
    }
  },
  10817: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(50),
      xm = Um(1814);

    function Am(mm, Hm, Um) {
      const dm = {
        ...mm
      };
      return dm[Hm] = Um, dm
    }

    function Dm(mm, Hm, Um, Dm, Bm) {
      const [Pm, Lm] = (0, dm.useState)(null), [Fm, hm] = (0, dm.useState)(Hm);
      Fm !== Hm && (hm(Hm), Lm(null));
      const bm = (0, dm.useRef)({}),
        am = (0, dm.useRef)(0),
        km = (0, dm.useRef)(null),
        Rm = (0, dm.useRef)({}),
        lm = (0, dm.useRef)(!0);
      (0, dm.useEffect)((() => (lm.current = !0, () => {
        lm.current = !1
      })), []);
      const Im = (0, dm.useCallback)(((mm, Hm, Um) => {
          Lm((dm => {
            const xm = (null === dm || void 0 === dm ? void 0 : dm.userContext) === mm ? dm.bySection : {};
            return {
              userContext: mm,
              bySection: Am(xm, Hm, Um)
            }
          }))
        }), []),
        Nm = (0, dm.useCallback)(((Hm, dm) => {
          var Pm;
          const Lm = ++am.current;
          bm.current[Hm] = Lm, Im(mm, Hm, dm);
          const Fm = () => bm.current[Hm] === Lm;
          Rm.current[Hm] = (null !== (Pm = Rm.current[Hm]) && void 0 !== Pm ? Pm : Promise.resolve()).then((() => Um(mm, Hm, dm))).then((() => {
            var Um;
            const xm = (null === (Um = km.current) || void 0 === Um ? void 0 : Um.userContext) === mm ? km.current.bySection : {};
            km.current = {
              userContext: mm,
              bySection: Am(xm, Hm, dm)
            }, Fm() && Dm(Hm)
          }), (Um => {
            if (console.error(Bm, Hm, Um), Fm()) {
              if (lm.current) {
                Im(mm, Hm, (() => {
                  var Um;
                  return (null === (Um = km.current) || void 0 === Um ? void 0 : Um.userContext) === mm ? km.current.bySection[Hm] : void 0
                })());
                const dm = null === Um || void 0 === Um ? void 0 : Um.errorMessageForUser;
                xm.NotificationProvider.showAlertPopup({
                  title: null !== dm && void 0 !== dm ? dm : "general:error",
                  confirmText: "general:ok"
                })
              }
              Dm(Hm).then((Um => {
                Um && lm.current && Fm() && Im(mm, Hm, void 0)
              }))
            }
          }))
        }), [mm, Um, Dm, Bm, Im]);
      return {
        picks: (0, dm.useMemo)((() => {
          const Hm = {},
            Um = (null === Pm || void 0 === Pm ? void 0 : Pm.userContext) === mm ? Pm.bySection : {};
          for (const mm of Object.keys(Um)) {
            const dm = Um[mm];
            void 0 !== dm && (Hm[mm] = dm)
          }
          return Hm
        }), [Pm, mm]),
        setPick: Nm
      }
    }
  },
  39739: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Dm
    });
    var dm = Um(2704),
      xm = Um(1988);
    const Am = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, Hm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [dm, xm] of Hm) this.pending.set(dm, xm);
        if (null !== this.timer) return;
        const Um = this.lastSentAt + 1100 - Date.now();
        Um <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Um), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const Hm = Array.from(this.pending, (mm => {
          let [Hm, Um] = mm;
          return {
            Hx: Hm,
            Ux: Um
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Um = ++this.sends;
        for (const {
            Hx: xm
          }
          of Hm) this.latestSend.set(xm, Um);
        const dm = mm => {
            for (const {
                Hx: dm
              }
              of Hm) this.latestSend.get(dm) === Um && (mm ? this.unsaved.delete(dm) : this.unsaved.set(dm, Um))
          },
          Am = this.heldWaiters;
        this.heldWaiters = [];
        const Dm = xm.d.updateCosmetics(mm, Hm).then((() => (dm(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), dm(!1), !1))),
          Bm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Bm, Dm]).then((mm => {
          let [Hm, Um] = mm;
          return this.sendsInFlight--, Hm && Um
        })), this.inFlight.then((mm => {
          for (const Hm of Am) Hm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((Hm => Hm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function Dm() {
      const mm = Am.sendCount;
      return {
        whenSaved: async () => {
          const Hm = await Am.whenSaved();
          return Am.failedSince(mm) ? "failed" : Hm ? "saved" : "unsaved"
        }
      }
    }

    function Bm(mm, Hm) {
      for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
      if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
      else
        for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
          Hx: Um,
          Ux: xm
        })
    }
  },
  39733: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Nm,
      h: () => Lm,
      j: () => Rm,
      m: () => km
    });
    var dm = Um(454),
      xm = Um(1533),
      Am = Um(1478),
      Dm = Um(1385),
      Bm = Um(2431);
    const Pm = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Lm(mm) {
      return Pm[mm]
    }

    function Fm(mm) {
      return (0, Bm.b)(mm) ? "outdated" : mm instanceof dm.b ? 429 === mm.httpCode ? "busy" : "server" : "offline"
    }

    function hm(mm, Hm, Um) {
      return (0, Dm.postJsonWithMetricsCookiesAndJsonResponse)(`${Am.clientSideServerUrls.indexUrl}${Hm}`, Um, {
        retries: 3
      }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", Hm, mm), {
        outcome: "failed",
        failure: Fm(mm)
      })))
    }

    function bm(mm) {
      return "outcome" in mm && "failed" === mm.outcome
    }

    function am(mm) {
      return console.error("Error when trying to get with new name from DB", mm), {
        outcome: "refused",
        message: mm
      }
    }
    async function km(mm) {
      const Hm = await hm(mm, "/index/name/random", {});
      return bm(Hm) ? Hm : "err" in Hm ? am(Hm.err) : (mm.setPlayerName(Hm.name), {
        outcome: "changed",
        name: Hm.name
      })
    }
    async function Rm(mm, Hm) {
      const Um = await hm(mm, "/index/name/update", {
        name: Hm
      });
      return bm(Um) ? Um : "err" in Um ? am(Um.err) : Um.nameExists ? {
        outcome: "taken"
      } : (mm.setPlayerName(Hm), {
        outcome: "changed",
        name: Hm
      })
    }

    function lm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dm = 1 === Hm ? 1 : 10 ** (Hm - 1),
        Am = String(dm + Math.floor(Um() * (10 ** Hm - dm)));
      return `${mm.slice(0,xm.h-Hm)}${Am}`
    }
    const Im = [1, 2, 3, 4];
    async function Nm(mm, Hm) {
      const Um = await Rm(mm, Hm);
      if ("taken" !== Um.outcome) return Um;
      for (const dm of Im) {
        const Um = lm(Hm, dm),
          xm = await Rm(mm, Um);
        if ("taken" !== xm.outcome) return xm
      }
      return {
        outcome: "taken"
      }
    }
  },
  10809: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      f: () => xm,
      i: () => Am
    });
    const dm = 50,
      xm = ["gameAndTime", "gameOnly", "hidden"],
      Am = ["shown", "hidden"]
  },
  10705: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);