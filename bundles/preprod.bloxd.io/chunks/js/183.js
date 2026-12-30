export const id = 183;
export const ids = [183];
export const modules = {
  10691: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      e: () => Ym
    });
    var am = Qm(5862),
      Xm = Qm(4893),
      Om = Qm(6041),
      nm = Qm(1375);

    function gm(mm) {
      let {
        item: xm
      } = mm;
      if ("giftVoucher" === xm.kind) {
        const mm = (0, am.b)(xm.pack);
        return null === mm ? null : (0, nm.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: mm,
          alt: "",
          draggable: !1
        })
      }
      const Qm = function(mm) {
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
      }(xm);
      return null === Qm ? null : (0, nm.jsx)(Om.d, {
        reward: Qm
      })
    }

    function Ym(mm, xm) {
      switch (mm.kind) {
        case "giftVoucher":
          return {
            title: (0, Xm.k)(mm.pack), detail: xm("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: xm("metaInventory:xpBoostTitle", {
              multiplier: mm.multiplier
            }), detail: xm("metaInventory:xpBoostDetail", {
              minutes: mm.minutes
            })
          };
        case "gameGold":
          return {
            title: xm(`metaInventory:goldTitle_${mm.currency}`, {
              amount: mm.amount
            }), detail: xm(`metaInventory:goldArrives_${mm.currency}`)
          }
      }
    }
  },
  10693: (mm, xm, Qm) => {
    function am(mm) {
      switch (mm.kind) {
        case "giftVoucher":
          return `voucher:${mm.pack}`;
        case "xpBoost":
          return `boost:${mm.multiplier}:${mm.minutes}`;
        case "gameGold":
          return `gold:${mm.currency}:${mm.amount}`
      }
    }

    function Xm(mm) {
      const xm = new Map;
      for (const Xm of mm) {
        var Qm;
        const mm = am(Xm);
        xm.set(mm, [...null !== (Qm = xm.get(mm)) && void 0 !== Qm ? Qm : [], Xm])
      }
      return [...xm.entries()].map((mm => {
        let [xm, Qm] = mm;
        return {
          key: xm,
          items: [...Qm].sort(((mm, xm) => {
            var Qm, am;
            return (null !== (Qm = mm.expiresAt) && void 0 !== Qm ? Qm : 1 / 0) - (null !== (am = xm.expiresAt) && void 0 !== am ? am : 1 / 0) || mm.createdAt - xm.createdAt
          }))
        }
      }))
    }
    Qm.d(xm, {
      e: () => Xm
    })
  },
  39430: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(1518),
      Om = Qm(1469),
      nm = Qm(89),
      gm = Qm(39436),
      Ym = Qm(1394),
      cm = Qm(1934),
      Km = Qm(2307),
      ym = Qm(1835),
      em = Qm(1375);

    function Fm(mm) {
      var xm;
      let {
        onRenamed: Qm,
        passEscape: Fm = !1,
        autoFocus: bm = !1
      } = mm;
      const {
        t: Vm
      } = (0, Om.A)(), {
        userContext: Dm
      } = (0, Ym.d)(), [um, Pm] = (0, am.useState)(null !== (xm = Dm.getPlayerName()) && void 0 !== xm ? xm : ""), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(!1), km = (0, am.useRef)(null), om = (0, am.useRef)(Qm);
      om.current = Qm;
      const Sm = (0, am.useRef)(!0);

      function Tm(mm) {
        mm !== um && ((0, Xm.n)(mm) ? (mm = (0, Xm.o)(mm), Jm(Vm("homePage:nameCharacters"))) : Jm(null), km.current && km.current.value.slice(0, Xm.g) !== mm && (km.current.value = mm), Pm(mm))
      }
      return (0, am.useEffect)((() => (Sm.current = !0, () => {
        Sm.current = !1
      })), []), (0, am.useEffect)((() => {
        var mm;
        Pm(null !== (mm = Dm.getPlayerName()) && void 0 !== mm ? mm : "")
      }), [Dm]), (0, am.useEffect)((() => {
        const mm = km.current;
        bm && mm && (mm.focus(), mm.setSelectionRange(mm.value.length, mm.value.length))
      }), []), (0, em.jsxs)(em.Fragment, {
        children: [(0, em.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, em.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [nm.featureFlags.canChangeName && (0, em.jsx)(Km.b, {
              className: "EnterName",
              placeholderText: Vm("homePage:enterName"),
              maxLength: Xm.g,
              defaultValue: um,
              onValueChange: mm => {
                Tm(mm)
              },
              forcedText: Am || !nm.featureFlags.canChangeName ? um : null,
              blurOnEnter: !0,
              passEscape: Fm,
              domRef: km
            }), (0, em.jsx)(cm.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Tm((0, Xm.f)())
              },
              children: (0, em.jsx)(ym.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !nm.featureFlags.canChangeName && (0, em.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Xm.b)(um, !nm.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, em.jsx)(cm.f, {
            className: "ChooseNameButton",
            disabled: Am || um === Dm.getPlayerName(),
            onClick: () => {
              um.length < Xm.j ? Jm(Vm("homePage:changeNameMinLengthError", {
                length: Xm.j
              })) : um.length > Xm.g ? Jm(Vm("homePage:changeNameMaxLengthError", {
                length: Xm.g
              })) : (Zm(!0), Jm(null), (0, gm.h)(Dm, um).then((mm => {
                var xm;
                "changed" === mm.outcome && (null === (xm = om.current) || void 0 === xm || xm.call(om, mm.name));
                Sm.current && (Zm(!1), "taken" === mm.outcome ? Jm(Vm("homePage:nameTaken")) : "refused" === mm.outcome ? Jm(mm.message) : "failed" === mm.outcome && Jm(Vm((0, gm.e)(mm.failure))))
              })))
            },
            children: Vm("general:choose")
          })]
        }), tm && (0, em.jsx)("div", {
          className: "ChooseAccNameError",
          children: tm
        })]
      })
    }
  },
  39449: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      f: () => Km
    });
    var am = Qm(1469),
      Xm = Qm(89),
      Om = Qm(7863),
      nm = Qm(1394),
      gm = Qm(1934),
      Ym = Qm(1835),
      cm = Qm(1375);

    function Km(mm) {
      return Xm.featureFlags.useLogin && (null !== mm.loggedInInfo || mm.isLoggedIn())
    }

    function ym(mm) {
      let {
        className: xm
      } = mm;
      const {
        t: Qm
      } = (0, am.A)(), {
        userContext: Xm
      } = (0, nm.d)();
      return Km(Xm) ? (0, cm.jsxs)(gm.T, {
        onClick: () => {
          (0, Om.f)(Xm.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Xm.type
        },
        className: xm,
        children: [(0, cm.jsx)(Ym.d, {
          name: "right-from-bracket"
        }), Qm("auth:signOut")]
      }) : null
    }
  },
  39428: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => tQ
    });
    var am = Qm(54),
      Xm = Qm(2014),
      Om = Qm(727),
      nm = Qm(2127),
      gm = Qm(5322),
      Ym = Qm(5308),
      cm = Qm(1391),
      Km = Qm(2120),
      ym = Qm(5326),
      em = Qm(7980),
      Fm = Qm(1394),
      bm = Qm(2653),
      Vm = Qm(715),
      Dm = Qm(1949),
      um = Qm(3791),
      Pm = Qm(3834),
      tm = Qm(7907),
      Jm = Qm(8229),
      Am = Qm(3400),
      Zm = Qm(1349),
      km = Qm.n(Zm),
      om = Qm(1469),
      Sm = Qm(1835),
      Tm = Qm(1934),
      rm = Qm(1375);

    function dm(mm) {
      let {
        status: xm,
        shownName: Qm,
        onRetry: am
      } = mm;
      const {
        t: Xm
      } = (0, om.A)();
      return (0, rm.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, rm.jsx)(Sm.d, {
          name: "face-dizzy"
        }), (0, rm.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === xm ? Xm("socialBar:playerNotFound", {
            playerName: Qm
          }) : Xm("playerProfile:loadFailed")
        }), "failed" === xm && (0, rm.jsx)(Tm.f, {
          onClick: am,
          children: Xm("general:tryAgain")
        })]
      })
    }
    var sm = Qm(10926),
      Gm = Qm(7675),
      fm = Qm(1994),
      hm = Qm(10803);

    function Um(mm, xm, Qm) {
      return fm.b.setProfileVisibility(mm, xm, Qm)
    }
    var Nm = Qm(10801),
      wm = Qm(2759),
      Im = Qm(7210),
      Em = Qm(89),
      Bm = Qm(7705),
      pm = Qm(39430);

    function lm(mm) {
      let {
        player: xm,
        isEditing: Qm,
        onEdit: am,
        onClose: Xm,
        onRenamed: Om
      } = mm;
      const {
        t: nm
      } = (0, om.A)();
      if (Qm) return (0, rm.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, rm.jsx)(pm.d, {
          onRenamed: Om,
          passEscape: !0,
          autoFocus: !0
        }), (0, rm.jsx)(Tm._, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Xm,
          children: nm("general:cancel")
        })]
      });
      const gm = (0, rm.jsx)(bm.b, {
          text: (0, Vm.k)(xm.ranks, xm.name, xm.nameColour),
          breakNamesAtGaps: !0
        }),
        Ym = (0, rm.jsx)(Sm.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return am ? (0, rm.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: nm("playerProfile:changeName"),
        onClick: am,
        children: [gm, Ym]
      }) : (0, rm.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [gm, Ym]
      })
    }
    var Mm = Qm(1351),
      im = Qm(4907),
      Wm = Qm(39441),
      jm = Qm(2196);
    const qm = 3e3;

    function zm(mm) {
      let {
        previewRef: xm,
        isProfileLoading: Qm,
        isPageReady: Xm,
        onClosed: Om
      } = mm;
      const {
        t: nm
      } = (0, om.A)(), {
        userContext: gm
      } = (0, Fm.d)(), Ym = (0, Mm.g)(), cm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        var mm;
        const Qm = cm.current;
        !Ym && Qm && (cm.current = null, null !== (mm = xm.current) && void 0 !== mm && mm.isReady() && xm.current.setAllCosmetics(gm.getPlayerCosmetics()), Qm.whenSaved().then((mm => {
          "saved" === mm ? Om() : "failed" === mm && jm.i.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [Ym]);
      const Km = () => {
          cm.current = (0, Wm.f)(), (0, im.d)("profile")
        },
        ym = (0, am.useRef)(null);
      return (0, am.useEffect)((() => {
        Ym && (ym.current = null)
      }), [Ym]), (0, am.useEffect)((() => {
        if (!Xm || null === ym.current) return;
        const mm = setTimeout((() => {
          var mm;
          const xm = performance.now() - (null !== (mm = ym.current) && void 0 !== mm ? mm : -1 / 0);
          ym.current = null, xm <= qm && Km()
        }), 0);
        return () => {
          clearTimeout(mm)
        }
      }), [Xm]), (0, rm.jsxs)(Tm.f, {
        className: km()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: Qm
        }),
        onClick: () => {
          Xm ? Km() : ym.current = performance.now()
        },
        children: [(0, rm.jsx)(Sm.d, {
          name: "shirt"
        }), nm("general:customize")]
      })
    }
    var Lm = Qm(2920),
      Cm = Qm(3041),
      Rm = Qm(39449),
      Hm = Qm(1523);

    function mx(mm) {
      let {
        mode: xm
      } = mm;
      const {
        t: Qm
      } = (0, om.A)(), [Xm, Om] = (0, am.useState)(!1);
      return "prominent" === xm ? (0, rm.jsxs)(Hm.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, rm.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, rm.jsx)(Sm.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Qm("socialBar:logInToSaveProgress")]
        }), (0, rm.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Qm("savePrompt:popupBodyNoMinutes")
        }), (0, rm.jsx)(Cm.b, {
          showProgressUpdateMessage: !0
        }), (0, rm.jsx)(Rm.e, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, rm.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, rm.jsxs)(Hm.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Xm,
          onClick: () => {
            Om(!Xm)
          },
          children: [(0, rm.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, rm.jsx)(Sm.d, {
              name: "user"
            })
          }), (0, rm.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, rm.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Qm("homePage:account")
            }), (0, rm.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Qm("quietSignOutOnly" === xm ? "auth:signOut" : Em.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, rm.jsx)(Sm.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Xm && (0, rm.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== xm && (0, rm.jsx)(Cm.b, {
            showProgressUpdateMessage: !0
          }), (0, rm.jsx)(Rm.e, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var xx = Qm(1142),
      Qx = Qm(2776);
    const ax = "--profile-name-size",
      Xx = "PlayerProfileNameOwnRow";

    function Ox() {
      const mm = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => {
        const xm = mm.current;
        if (!xm) return;
        const Qm = () => {
          ! function(mm) {
            var xm;
            mm.style.removeProperty(ax), mm.classList.remove(Xx);
            const Qm = mm.querySelector(".PlayerProfileName"),
              am = null === Qm || void 0 === Qm ? void 0 : Qm.querySelector(".TextFromServerEntityName"),
              Xm = mm.querySelector(".PlayerProfileModel");
            if (!Qm || !am || !Xm || 0 === Xm.offsetWidth || !(0, xx.b)(cm.g)) return;
            const Om = parseFloat(getComputedStyle(Qm).fontSize),
              nm = mm.clientWidth;
            Qm.style.width = "max-content", Qm.style.maxWidth = "none";
            const gm = Math.max(0, Qm.getBoundingClientRect().width - am.getBoundingClientRect().width);
            Qm.style.removeProperty("width"), Qm.style.removeProperty("max-width");
            const {
              fontPx: Ym,
              ownRow: Km
            } = (0, Qx.d)(null !== (xm = am.textContent) && void 0 !== xm ? xm : "", {
              besidePx: nm - Xm.offsetWidth - parseFloat(getComputedStyle(mm).columnGap),
              rowPx: nm,
              extraEm: gm / Om,
              letterSpacingPx: parseFloat(getComputedStyle(am).letterSpacing) || 0,
              maxFontPx: Om
            });
            Ym < Om && mm.style.setProperty(ax, `${Ym}px`), mm.classList.toggle(Xx, Km)
          }(xm)
        };
        Qm(), window.addEventListener("resize", Qm);
        const am = xm.querySelector(".PlayerProfileModel"),
          Xm = am && "undefined" !== typeof ResizeObserver ? new ResizeObserver(Qm) : null;
        return am && (null === Xm || void 0 === Xm || Xm.observe(am)), () => {
          window.removeEventListener("resize", Qm), null === Xm || void 0 === Xm || Xm.disconnect()
        }
      })), mm
    }
    var nx = Qm(428),
      gx = Qm(135);
    const Yx = (0, Qm(5275).d)() ? {
      Loader: (0, am.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(354), Qm.e(214)]).then((() => Qm(44911))))),
      prefetch: (mm, xm) => {
        Qm.e(322).then((() => Qm(42472))).then((Qm => {
          Qm.prefetchPlayerAchievements(mm, xm)
        })).catch((mm => {
          console.warn("Failed to prefetch a profile's achievements", mm)
        }))
      }
    } : null;
    var vx = Qm(7587);
    Qm(10682);
    var cx = Qm(2007),
      Kx = Qm(7333),
      yx = Qm(10691),
      ex = Qm(10693),
      Fx = Qm(8233),
      bx = Qm(5425);
    const Vx = 6;

    function Dx() {
      const {
        t: mm
      } = (0, om.A)(), {
        userContext: xm
      } = (0, Fm.d)(), Qm = (0, bx.x)(xm);
      if (null === Qm || 0 === Qm.items.length) return null;
      const am = (0, ex.e)(Qm.items),
        Xm = function(mm) {
          return mm.items.filter((mm => mm.isNew)).length
        }(Qm) > 0;
      return (0, rm.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, rm.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, rm.jsx)(Kx.d, {}), mm("metaInventory:title")]
        }), (0, rm.jsxs)(cx.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Fx.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, rm.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: am.slice(0, Vx).map((mm => (0, rm.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, rm.jsx)(yx.d, {
                item: mm.items[0]
              }), mm.items.length > 1 && (0, rm.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", mm.items.length]
              })]
            }, mm.key)))
          }), (0, rm.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Xm && (0, rm.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: mm("metaInventory:new")
            }), mm("metaInventory:seeAll"), (0, rm.jsx)(Sm.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function ux(mm) {
      let {
        icon: xm,
        label: Qm,
        value: am,
        tone: Xm
      } = mm;
      return (0, rm.jsxs)(Hm.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Xm}`,
        children: [(0, rm.jsx)(Sm.d, {
          name: xm,
          className: "PlayerProfileStatIcon"
        }), (0, rm.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, rm.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Qm
          }), (0, rm.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: am
          })]
        })]
      })
    }
    var Px = Qm(6017);

    function tx(mm) {
      var xm;
      let {
        profile: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, om.A)();
      let Om = am("homePage:profileUnknown");
      if (Qm.lastOnline) {
        const mm = (0, om.n)(Xm.code, "homePage:profileTimeAgo");
        Om = am("homePage:profileTimeAgo", {
          time: (0, gx.K)(mm, Qm.lastOnline, Date.now())
        })
      }
      let nm = am("homePage:profileUnknown");
      Qm.accountCreatedAt && (nm = new Date(Qm.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const gm = null !== (xm = Qm.matchesPlayed) && void 0 !== xm ? xm : 0;
      return (0, rm.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Qm.timePlayedHidden && (0, rm.jsx)(ux, {
          tone: "indigo",
          icon: "hourglass",
          label: am("homePage:profileTimePlayed"),
          value: (0, Px.c)(Qm.totalPlayMinutes)
        }), (0, rm.jsx)(ux, {
          tone: "teal",
          icon: "wifi",
          label: am("homePage:profileLastOnline"),
          value: Om
        }), (0, rm.jsx)(ux, {
          tone: "pink",
          icon: "calendar",
          label: am("homePage:profileJoined"),
          value: nm
        }), gm > 0 && (0, rm.jsx)(ux, {
          tone: "orange",
          icon: "swords",
          label: am("homePage:profileMatchesPlayed"),
          value: gm.toLocaleString()
        })]
      })
    }
    var Jx = Qm(7145);

    function Ax(mm) {
      let {
        releasedGames: xm
      } = mm;
      const {
        t: Qm
      } = (0, om.A)();
      return (0, rm.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, rm.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Qm("homePage:profileReleasedGames")
        }), 0 === xm.length && (0, rm.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Qm("homePage:profileNoReleasedGames")
        }), xm.length > 0 && (0, rm.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: xm.map((mm => (0, rm.jsx)(Jx.f, {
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
    var Zx = Qm(39457),
      kx = Qm(2435);
    var ox = Qm(6111),
      Sx = Qm(1809),
      Tx = Qm(7684),
      rx = Qm(7692);

    function dx(mm, xm, Qm) {
      const am = [];
      for (let Xm = Qm - (0, kx.r)(Qm); Xm + kx.c > xm; Xm -= kx.c) {
        const Om = [];
        for (let am = Xm; am < Xm + kx.c; am++) Om.push(am < xm || am > Qm ? null : {
          day: am,
          played: mm.has(am)
        });
        am.push({
          start: Xm,
          days: Om
        })
      }
      return am
    }
    const sx = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Gx(mm) {
      return mm instanceof HTMLElement && void 0 !== mm.dataset.day ? {
        element: mm,
        day: Number(mm.dataset.day)
      } : null
    }
    const fx = (0, am.memo)((function(mm) {
        var xm, Qm, Xm, Om;
        let {
          playDays: nm,
          hidden: gm,
          extraPlayedDay: Ym,
          visibility: cm,
          onVisibilityChange: Km,
          userContext: ym,
          ownStreak: em,
          streakSaveWaitMs: Fm,
          lastInGameDays: bm,
          onStreakSaved: Vm
        } = mm;
        const {
          t: Dm,
          selectedLanguage: um
        } = (0, om.A)(), [Pm, tm] = (0, am.useState)("last12Months"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(null), {
          played: Tm,
          lastDay: dm
        } = (0, am.useMemo)((() => {
          const mm = new Set((0, kx.n)(nm));
          return null !== Ym && mm.add(Ym), {
            played: mm,
            lastDay: Math.max((0, kx.m)(), ...mm)
          }
        }), [nm, Ym]), sm = (0, am.useMemo)((() => new Set(null === em || void 0 === em ? void 0 : em.savedPlayDays)), [null === em || void 0 === em ? void 0 : em.savedPlayDays]), fm = (0, am.useMemo)((() => new Set(null === em || void 0 === em ? void 0 : em.frozenPlayDays)), [null === em || void 0 === em ? void 0 : em.frozenPlayDays]), hm = null !== (xm = null === em || void 0 === em ? void 0 : em.streakSavePrice) && void 0 !== xm ? xm : null, Um = null !== (Qm = null === em || void 0 === em ? void 0 : em.streakFreezePrice) && void 0 !== Qm ? Qm : null, Nm = null !== hm, wm = (0, am.useMemo)((() => {
          if (!Nm) return null;
          const mm = function(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let am = xm - 1; am >= xm - Qm; am--)
              if (!mm.has(am)) return mm.has(am - 1) ? am : null;
            return null
          }(new Set((0, kx.n)(nm)), dm);
          return null !== mm && null !== bm && mm >= bm.first && mm <= bm.last ? null : mm
        }), [Nm, nm, dm, bm]), Im = null !== wm || null !== Um, [Em, Bm] = (0, am.useState)(0), pm = (0, am.useMemo)((() => {
          var mm;
          const xm = null === bm ? null : null !== (mm = bm.endedAt) && void 0 !== mm ? mm : Date.now(),
            Qm = Math.max(Date.now() + Fm, null === xm ? 0 : xm + 3e5);
          return Qm > Date.now() ? Qm : null
        }), [Fm, bm, nm, Em]);
        (0, am.useEffect)((() => {
          if (null === pm || !Im) return;
          const mm = setTimeout((() => {
            Vm().finally((() => {
              Bm((mm => mm + 1))
            }))
          }), pm - Date.now());
          return () => {
            clearTimeout(mm)
          }
        }), [pm, Im, Vm]);
        const lm = (0, am.useCallback)(((mm, xm) => {
            Sm(null === mm ? null : {
              refusal: mm,
              day: xm
            })
          }), []),
          [Mm, im] = (0, am.useState)(null),
          Wm = null === Zm || null === wm || Zm.day !== wm && "dayChanged" !== Zm.refusal || "inGame" === Zm.refusal && null === pm ? null : Zm.refusal,
          jm = (0, kx.t)(dm),
          {
            weeks: qm,
            daysPlayed: zm,
            streak: Lm
          } = (0, am.useMemo)((() => {
            const {
              first: mm,
              last: xm
            } = (0, kx.j)(Pm, dm);
            let Qm = 0;
            for (const am of Tm) am >= mm && am <= xm && !fm.has(am) && Qm++;
            return {
              weeks: dx(Tm, mm, xm),
              daysPlayed: Qm,
              streak: (0, kx.f)(Tm, dm)
            }
          }), [Tm, dm, Pm, fm]),
          Cm = (0, am.useMemo)((() => {
            const mm = [{
              value: "last12Months",
              label: Dm("homePage:profileDaysPlayedLast12Months")
            }];
            for (let xm = jm; xm >= kx.d; xm--) mm.push({
              value: String(xm),
              label: String(xm)
            });
            return mm
          }), [jm, Dm]),
          Rm = (0, am.useMemo)((() => new Intl.DateTimeFormat(um.code, {
            month: "short",
            timeZone: "UTC"
          })), [um.code]),
          mx = (0, am.useMemo)((() => kx.u.map((mm => ({
            value: mm,
            label: Dm(sx[mm])
          })))), [Dm]),
          xx = (0, am.useCallback)((mm => {
            if ("mouse" !== mm.pointerType) return;
            const xm = Gx(mm.target),
              Qm = mm.target === mm.currentTarget || mm.target instanceof HTMLElement && mm.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === xm && Qm || Am(xm)
          }), []),
          Qx = (0, am.useCallback)((mm => {
            "mouse" === mm.pointerType && Am(null)
          }), []),
          ax = (0, am.useCallback)((mm => {
            Am(Gx(mm.target))
          }), []),
          Xx = (0, am.useCallback)((() => {
            Am(null)
          }), []);
        return (0, rm.jsxs)(Hm.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [gm && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Dm("homePage:profileDaysPlayed")
            }), (0, rm.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Dm("homePage:profileDaysPlayedHidden")
            })]
          }), !gm && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, rm.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === zm ? Dm("homePage:profileDaysPlayedCountOne") : Dm("homePage:profileDaysPlayedCount", {
                  count: zm.toLocaleString(um.code)
                })
              }), Lm > 0 && (0, rm.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Dm("homePage:profileDaysPlayedStreak", {
                  count: Lm.toLocaleString(um.code)
                })
              }), (null !== hm || null !== Um) && (0, rm.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== wm && null !== hm && (0, rm.jsx)(rx.b, {
                  day: wm,
                  today: dm,
                  played: Tm,
                  price: hm,
                  disabled: null !== pm,
                  userContext: ym,
                  onSaved: Vm,
                  onError: lm
                }), null !== Um && (0, rm.jsx)(Gm.e, {
                  held: null !== (Xm = null === em || void 0 === em ? void 0 : em.streakFreezes) && void 0 !== Xm ? Xm : 0,
                  price: Um,
                  disabled: null !== pm,
                  userContext: ym,
                  onBought: Vm,
                  onError: im
                })]
              }), (0, rm.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, rm.jsx)(ox.c, {
                  options: Cm,
                  value: null !== (Om = Cm.find((mm => mm.value === String(Pm)))) && void 0 !== Om ? Om : Cm[0],
                  onChange: mm => {
                    Am(null), tm("last12Months" === mm.value ? "last12Months" : Number(mm.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== cm && (0, rm.jsx)(ox.c, {
                  options: mx,
                  value: cm,
                  label: Dm("homePage:profileVisibility"),
                  onChange: mm => {
                    mm.value !== cm && Km(mm.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, rm.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: xx,
              onPointerLeave: Qx,
              onClick: ax,
              children: qm.map((mm => {
                let {
                  start: xm,
                  days: Qm
                } = mm;
                const am = function(mm) {
                  for (const xm of mm)
                    if (null !== xm && 1 === new Date(xm.day * gx.e).getUTCDate()) return xm.day;
                  return null
                }(Qm);
                return (0, rm.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, rm.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === am ? null : Rm.format(am * gx.e)
                  }), Qm.map(((mm, xm) => (0, rm.jsx)("div", {
                    className: km()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === mm || void 0 === mm ? void 0 : mm.played,
                      PlayerProfilePlayGraphSaved: null !== mm && sm.has(mm.day),
                      PlayerProfilePlayGraphFrozen: null !== mm && fm.has(mm.day),
                      PlayerProfilePlayGraphOutside: null === mm,
                      PlayerProfilePlayGraphShown: null !== mm && mm.day === (null === Jm || void 0 === Jm ? void 0 : Jm.day)
                    }),
                    "data-day": null === mm ? void 0 : mm.day
                  }, xm)))]
                }, xm)
              }))
            }), null !== Jm && (0, rm.jsx)(Sx.k, {
              reference: Jm.element,
              placement: "top",
              className: "",
              onPressOutside: Xx,
              children: fm.has(Jm.day) ? Dm("streakSave:frozenDay", {
                day: (0, Tx.c)(um.code, Jm.day)
              }) : sm.has(Jm.day) ? Dm("streakSave:savedDay", {
                day: (0, Tx.c)(um.code, Jm.day)
              }) : (0, Tx.c)(um.code, Jm.day)
            }), null !== Wm && (0, rm.jsx)(rx.c, {
              refusal: Wm
            }), null === Wm && null !== Mm && (0, rm.jsx)(rx.c, {
              refusal: Mm
            }), null === Wm && null === Mm && Im && null !== pm && (0, rm.jsx)(rx.g, {})]
          })]
        })
      })),
      hx = {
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
      Ux = (Object.keys(hx), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function Nx(mm) {
      if ("string" !== typeof mm) return null;
      const xm = mm.indexOf(":"),
        Qm = mm.slice(0, xm),
        am = mm.slice(xm + 1);
      return xm <= 0 || ! function(mm) {
        return "string" === typeof mm && Object.prototype.hasOwnProperty.call(hx, mm)
      }(Qm) || ! function(mm) {
        return "string" === typeof mm && Ux.test(mm)
      }(am) ? null : {
        family: Qm,
        month: am
      }
    }

    function wx(mm) {
      return null !== Nx(mm)
    }

    function Ix(mm) {
      return hx[Nx(mm).family]
    }

    function Ex(mm) {
      const [xm, Qm] = mm.split("-").map(Number);
      return Date.UTC(xm, Qm - 1, 1)
    }
    var Bx = Qm(1805),
      px = Qm(5842),
      lx = Qm(1577);
    const Mx = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function ix() {
      const {
        t: mm,
        selectedLanguage: xm
      } = (0, om.A)(), Qm = (0, am.useMemo)((() => new Intl.DateTimeFormat(xm.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [xm.code]);
      return xm => {
        const {
          month: am
        } = Nx(xm);
        return mm(Ix(xm).nameKey, {
          month: Qm.format(Ex(am))
        })
      }
    }

    function Wx(mm) {
      var xm;
      let {
        profileTags: Qm
      } = mm;
      const {
        t: am
      } = (0, om.A)(), Xm = ix(), Om = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.tags.filter(wx)) && void 0 !== xm ? xm : [];
      return Qm && 0 !== Om.length ? (0, rm.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, rm.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: am("homePage:profileTagsTitle")
        }), (0, rm.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: Om.map((mm => {
            const xm = Xm(mm);
            return (0, rm.jsx)("button", {
              type: "button",
              className: km()("PlayerProfileTag", Mx[Ix(mm).rarity]),
              onClick: () => {
                var xm;
                Bx.NotificationProvider.showCustomPopup({
                  body: (0, rm.jsx)(qx, {
                    tag: mm,
                    holders: Qm.holders[mm],
                    detail: null === (xm = Qm.details) || void 0 === xm ? void 0 : xm[mm]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: xm
            }, mm)
          }))
        })]
      }) : null
    }
    const jx = {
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

    function qx(mm) {
      let {
        tag: xm,
        holders: Qm,
        detail: am
      } = mm;
      const {
        t: Xm
      } = (0, om.A)(), Om = ix(), {
        rarity: nm,
        descriptionKey: gm
      } = Ix(xm), Ym = function(mm) {
        const {
          t: xm
        } = (0, om.A)();
        if (!mm) return null;
        const Qm = [];
        void 0 !== mm.place && Qm.push(xm("homePage:profileTagDetailPlace", {
          place: mm.place
        }));
        const am = void 0 !== mm.team ? jx[mm.team] : void 0;
        return am && (Qm.push(xm(am.team)), void 0 !== mm.teamWon && Qm.push(xm(mm.teamWon ? am.won : am.lost))), Qm.length > 0 ? Qm.join(" \xb7 ") : null
      }(am);
      let cm = null;
      return 1 === Qm ? cm = Xm("homePage:profileTagOnlyHolder") : void 0 !== Qm && (cm = Xm("homePage:profileTagHolders", {
        count: Qm
      })), (0, rm.jsxs)("div", {
        className: km()("PlayerProfileTagDetail", Mx[nm]),
        children: [(0, rm.jsxs)(lx.c, {
          children: [(0, rm.jsx)(px.c, {
            tier: nm,
            className: "PlayerProfileTagDetailRarity"
          }), (0, rm.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: Om(xm)
          })]
        }), (0, rm.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, rm.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: Xm(gm)
          }), null !== Ym && (0, rm.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: Ym
          }), null !== cm && (0, rm.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: cm
          })]
        })]
      })
    }
    var zx = Qm(10819),
      Lx = Qm(10935);

    function Cx(mm) {
      let {
        name: xm,
        isOwnProfile: Qm,
        source: am,
        goTo: Xm,
        openFullList: Om,
        openOverlay: nm = zx.g
      } = mm;
      const {
        t: gm
      } = (0, om.A)();
      return (0, rm.jsx)(Lx.i, {
        className: "PlayerProfileMatchHistory",
        title: gm("matchHistory:title"),
        texts: (0, zx.c)(gm, xm, Qm),
        source: am,
        onOpen: mm => {
          nm({
            name: xm,
            isOwnProfile: Qm,
            source: am,
            start: {
              kind: "match",
              entry: mm
            },
            goTo: Xm
          })
        },
        onSeeMore: Om,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Rx = Qm(7975),
      Hx = Qm(10953),
      mQ = Qm(10961),
      xQ = Qm(10923),
      QQ = Qm(10793);
    const aQ = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      XQ = kx.u;
    var OQ = Qm(7331),
      nQ = Qm(5911);
    const gQ = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      YQ = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      vQ = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      cQ = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function KQ(mm) {
      let {
        labelKey: xm,
        noteKey: Qm,
        values: am,
        valueLabelKeys: Xm,
        value: Om,
        onChange: nm,
        className: gm
      } = mm;
      const {
        t: Ym
      } = (0, om.A)();
      return (0, rm.jsxs)("div", {
        className: void 0 === gm ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${gm}`,
        children: [(0, rm.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Ym(xm)
        }), void 0 !== Qm && (0, rm.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Ym(Qm)
        }), (0, rm.jsx)(nQ.d, {
          options: am.map((mm => ({
            value: mm,
            label: Ym(Xm[mm])
          }))),
          value: Om,
          onChange: nm,
          ariaLabel: Ym(xm)
        })]
      })
    }

    function yQ(mm) {
      let {
        privacy: xm,
        setPrivacy: Qm
      } = mm;
      const {
        t: am
      } = (0, om.A)();
      return (0, rm.jsxs)(rm.Fragment, {
        children: [(0, rm.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, rm.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: am("friendsFeed:privacyTitle")
          }), (0, rm.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: am("friendsFeed:privacySubtitle")
          })]
        }), (0, rm.jsx)(KQ, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: QQ.e,
          valueLabelKeys: vQ,
          value: xm.ffPlays,
          onChange: mm => {
            Qm("ffPlays", mm)
          }
        }), (0, rm.jsx)(KQ, {
          labelKey: "friendsFeed:privacyStreaks",
          values: QQ.h,
          valueLabelKeys: cQ,
          value: xm.ffStreaks,
          onChange: mm => {
            Qm("ffStreaks", mm)
          }
        })]
      })
    }

    function eQ(mm) {
      var xm;
      let {
        privacy: Qm,
        setVisibility: am,
        setFeedPrivacy: Xm
      } = mm;
      const {
        t: Om
      } = (0, om.A)(), nm = (0, OQ.d)(Qm), gm = null === nm || void 0 === nm ? void 0 : nm.profile, Ym = null !== (xm = null === nm || void 0 === nm ? void 0 : nm.feed) && void 0 !== xm ? xm : null;
      return (0, rm.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, rm.jsx)(lx.c, {
          children: Om("homePage:profilePrivacy")
        }), (0, rm.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [aQ.map((mm => {
            var xm;
            return (0, rm.jsx)(KQ, {
              labelKey: gQ[mm],
              noteKey: YQ[mm],
              values: XQ,
              valueLabelKeys: sx,
              value: null !== (xm = null === gm || void 0 === gm ? void 0 : gm[mm]) && void 0 !== xm ? xm : null,
              onChange: xm => {
                am(mm, xm)
              }
            }, mm)
          })), Ym && (0, rm.jsx)(yQ, {
            privacy: Ym,
            setPrivacy: Xm
          })]
        })]
      })
    }

    function FQ(mm) {
      let {
        privacy: xm,
        setVisibility: Qm,
        feedPrivacy: Xm,
        setFeedPrivacy: Om
      } = mm;
      const {
        t: nm
      } = (0, om.A)(), gm = (0, am.useMemo)((() => new OQ.b), []);
      (0, am.useEffect)((() => {
        gm.set({
          profile: xm,
          feed: Xm
        })
      }), [gm, xm, Xm]);
      const Ym = (0, am.useRef)(Qm);
      Ym.current = Qm;
      const cm = (0, am.useRef)(Om);
      cm.current = Om;
      const Km = (0, am.useRef)(null);
      return (0, am.useEffect)((() => () => {
        var mm;
        null === (mm = Km.current) || void 0 === mm || mm.tearDownNotification()
      }), []), (0, rm.jsxs)(Hm.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var mm;
          null === (mm = Km.current) || void 0 === mm || mm.tearDownNotification(), Km.current = Bx.NotificationProvider.showCustomPopup({
            body: (0, rm.jsx)(eQ, {
              privacy: gm,
              setVisibility: (mm, xm) => {
                Ym.current(mm, xm)
              },
              setFeedPrivacy: (mm, xm) => {
                cm.current(mm, xm)
              }
            })
          })
        },
        children: [(0, rm.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, rm.jsx)(Sm.d, {
            name: "lock"
          })
        }), (0, rm.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, rm.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: nm("homePage:profilePrivacy")
          }), (0, rm.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: nm("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, rm.jsx)(Sm.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const bQ = (0, am.lazy)(Nm.b),
      VQ = 2e3;

    function DQ(mm) {
      var xm, Qm, Xm;
      let {
        profile: Om,
        isOwnProfile: nm,
        userContext: gm,
        loginMode: Ym,
        ownPrivacy: {
          privacy: cm,
          setVisibility: Km
        },
        friendsFeed: ym,
        ownAchievementsPlayer: em,
        refetchProfile: Fm,
        matchHistorySource: bm
      } = mm;
      const Vm = (0, cx.useNavigatePreserveSearch)(),
        um = (0, am.useCallback)((mm => {
          Km("playDays", mm)
        }), [Km]),
        Pm = (0, Hx.f)(nm, Om ? (0, xQ.S)(Om) : null),
        tm = Om && (null !== (xm = Om.urlId) && void 0 !== xm ? xm : Om.player.name.toLowerCase()),
        [Jm, Am] = (0, am.useState)(null),
        Zm = (0, am.useCallback)((() => {
          Am(tm)
        }), [tm]);
      if ((0, am.useEffect)((() => {
          if (null === tm) return;
          const mm = setTimeout((() => {
            Am(tm)
          }), VQ);
          return () => {
            clearTimeout(mm)
          }
        }), [tm]), !Om) return null !== Jm && Am(null), (0, rm.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, rm.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, rm.jsx)(Dm.c, {})
        })
      });
      const km = nm && gm.playerHasRank("youtuber"),
        om = null === Yx || void 0 === Yx ? void 0 : Yx.Loader,
        Sm = !om || Jm === tm,
        Tm = Pm.clips,
        dm = (0, Rx.j)({
          urlId: Om.urlId,
          name: Om.player.name
        });
      return (0, rm.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Ym && (0, rm.jsx)(mx, {
          mode: "prominent"
        }), (0, rm.jsx)(tx, {
          profile: Om
        }), (0, rm.jsx)(Wx, {
          profileTags: Om.profileTags
        }), nm && (0, rm.jsx)(Dx, {}), void 0 !== Om.playDays && (0, rm.jsx)(fx, {
          playDays: Om.playDays,
          hidden: !0 === Om.playDaysHidden,
          extraPlayedDay: nm && void 0 !== Om.playDaysVisibility ? (0, vx.h)(Om.player.name) : null,
          visibility: null !== (Qm = null === cm || void 0 === cm ? void 0 : cm.playDays) && void 0 !== Qm ? Qm : null,
          onVisibilityChange: um,
          userContext: gm,
          ownStreak: nm ? Om : null,
          streakSaveWaitMs: nm && null !== (Xm = Om.streakSaveWaitMs) && void 0 !== Xm ? Xm : 0,
          lastInGameDays: nm ? (0, vx.e)(Om.player.name) : null,
          onStreakSaved: Fm
        }, Om.player.name), null !== bm && (0, rm.jsx)(Cx, {
          name: Om.player.name,
          isOwnProfile: nm,
          source: bm,
          goTo: Vm,
          openFullList: () => {
            const mm = (0, Rx.d)({
              urlId: Om.urlId,
              name: Om.player.name
            });
            null === mm ? (0, zx.g)({
              name: Om.player.name,
              isOwnProfile: nm,
              source: bm,
              start: {
                kind: "list"
              },
              goTo: Vm
            }) : Vm(mm)
          }
        }, `matchHistory:${tm}`), null !== Tm && (0, rm.jsx)(mQ.e, {
          clips: Tm,
          saver: Pm.saver,
          goTo: Vm,
          openFullList: null === dm ? null : () => {
            Vm(dm)
          }
        }, `savedMatches:${Om.player.name}:${String(Pm.sample)}`), om && (0, rm.jsx)(am.Suspense, {
          fallback: null,
          children: (0, rm.jsx)(om, {
            player: nm ? em : Om.player,
            isOwnProfile: nm,
            onSettled: Zm
          }, tm)
        }), Sm && (0, rm.jsxs)(rm.Fragment, {
          children: [(Om.socialLinks.length > 0 || km) && (0, rm.jsx)(Zx.d, {
            socialLinks: Om.socialLinks,
            editable: km,
            userContext: gm,
            onLinksUpdated: Fm
          }), (0, rm.jsx)(Ax, {
            releasedGames: Om.releasedGames
          }), ym.feed && (0, rm.jsx)(am.Suspense, {
            fallback: null,
            children: (0, rm.jsx)(bQ, {
              feed: ym.feed
            })
          }), ("quiet" === Ym || "quietSignOutOnly" === Ym) && (0, rm.jsx)(mx, {
            mode: Ym
          }), nm && void 0 !== Om.privacy && null !== cm && (0, rm.jsx)(FQ, {
            privacy: cm,
            setVisibility: Km,
            feedPrivacy: ym.privacy,
            setFeedPrivacy: ym.setPrivacy
          })]
        })]
      })
    }
    var uQ = Qm(3937),
      PQ = Qm(63);

    function tQ() {
      var mm, xm, Qm, Zm;
      const om = (0, cm.A)(),
        {
          playerName: Sm,
          playerUrlName: Tm
        } = (0, Xm.C)(),
        fm = (0, Xm.s)(),
        pm = (0, Om.f)(fm.pathname),
        Mm = pm && ("urlId" in pm ? `urlId:${pm.urlId}` : `name:${pm.lowerCaseName}`),
        im = (0, am.useRef)(Mm);
      im.current = Mm;
      const {
        userContext: Wm,
        isUserContextUpdating: jm
      } = (0, Fm.d)(), qm = (0, am.useRef)(null), Cm = (0, am.useRef)(null), Rm = (0, am.useRef)(null), Hm = (0, am.useRef)(!1), mx = (0, am.useRef)(null), [xx, Qx] = (0, am.useState)((() => {
        const mm = pm && Pm.e.peek(Wm, pm);
        return mm ? {
          status: "loaded",
          profile: mm,
          playerKey: Mm
        } : {
          status: "loading"
        }
      })), [ax, Xx] = (0, am.useState)(0);
      (0, am.useEffect)(um.g, []), (0, em.b)();
      const vx = (0, tm.o)(),
        {
          isOwnPath: Kx,
          ownNamePlayer: yx,
          ownAchievementsPlayer: ex
        } = function(mm, xm, Qm) {
          var Xm;
          const Om = xm.getPlayerName(),
            nm = !Qm && null !== mm && "lowerCaseName" in mm && "" !== Om && mm.lowerCaseName === Om.toLowerCase(),
            gm = (0, am.useMemo)((() => ({
              name: Om
            })), [Om]);
          (0, am.useEffect)((() => {
            nm && (null === Yx || void 0 === Yx || Yx.prefetch(xm, gm))
          }), [nm, xm]);
          const Ym = null !== (Xm = xm.getPlayerCosmetics().nameColour) && void 0 !== Xm ? Xm : nx.b,
            cm = (0, am.useMemo)((() => {
              const mm = xm.getPlayerRanks();
              return {
                name: Om,
                ranks: mm,
                nameColour: (0, gx.Nb)(mm, Ym)
              }
            }), [xm, Om, Ym]);
          return {
            isOwnPath: nm,
            ownNamePlayer: cm,
            ownAchievementsPlayer: gm
          }
        }(pm, Wm, jm),
        [Fx] = (0, am.useState)("loading" === xx.status && !Kx);
      (0, am.useEffect)((() => {
        var mm, xm;
        if (jm) return;
        if (!pm) return void Qx({
          status: "notFound",
          playerKey: Mm
        });
        const Qm = "urlId" in pm && (null === (mm = Cm.current) || void 0 === mm ? void 0 : mm.urlId) === pm.urlId && Rm.current === Wm;
        if (Qm && Hm.current) return;
        const am = Qm ? null : Pm.e.peek(Wm, pm);
        let Xm = !1;
        const Om = mm => "loaded" === mm.status && (mm.playerKey === Mm || "urlId" in pm && mm.profile.urlId === pm.urlId);
        am ? (Rm.current = Wm, Hm.current = !1, Qx({
          status: "loaded",
          profile: am,
          playerKey: Mm
        }), Pm.e.invalidate(pm)) : Qx((mm => Om(mm) ? mm : {
          status: "loading"
        }));
        return (null !== (xm = (0, Ym.l)(Wm, pm)) && void 0 !== xm ? xm : (0, gm.d)(Wm, pm)).then((mm => {
          Xm || ("loaded" === mm.status && (Rm.current = Wm, Hm.current = !0), Qx((xm => "failed" === mm.status && Om(xm) ? xm : {
            ...mm,
            playerKey: Mm
          })))
        })), () => {
          Xm = !0
        }
      }), [jm, Mm, Wm, ax]);
      const bx = "loading" === xx.status || xx.playerKey === Mm || "loaded" === xx.status && !!pm && "urlId" in pm && xx.profile.urlId === pm.urlId ? xx : {
          status: "loading"
        },
        Vx = "loaded" === bx.status ? bx.profile : null,
        Dx = "loading" === bx.status ? null : (0, gm.b)(bx),
        ux = null !== Vx && void 0 !== Vx && Vx.urlId ? (0, Om.h)({
          urlId: Vx.urlId,
          name: Vx.player.name
        }) : null;
      (0, Km.h)(ux);
      const Px = null !== Vx && void 0 !== Vx && Vx.player.cosmetics.profileEffect ? Am.c[Vx.player.cosmetics.profileEffect] : void 0,
        tx = null !== Vx && !jm && Wm.getPlayerName().toLowerCase() === Vx.player.name.toLowerCase(),
        Jx = (0, wm.e)(null === Vx || void 0 === Vx ? void 0 : Vx.player.name),
        Ax = tx || Kx;
      Cm.current = Vx;
      const Zx = (0, am.useCallback)((() => {
          if (!pm) return Promise.resolve(!1);
          Pm.e.invalidate(pm);
          const mm = Pm.e.get(Wm, pm).then((xm => {
            const Qm = mx.current;
            return Qm && Qm !== mm ? Qm : im.current === Mm && (Hm.current = !0, Qx({
              status: "loaded",
              profile: xm,
              playerKey: Mm
            }), !0)
          })).catch((xm => {
            console.error("Failed to refresh user profile", xm);
            const Qm = mx.current;
            return !(!Qm || Qm === mm) && Qm
          }));
          return mx.current = mm, mm
        }), [Mm, Wm]),
        kx = (0, am.useMemo)((() => function(mm) {
          return null !== mm && void 0 !== mm && mm.privacy ? mm.privacy : void 0 === (null === mm || void 0 === mm ? void 0 : mm.playDaysVisibility) ? null : {
            playDays: mm.playDaysVisibility
          }
        }(Vx)), [Vx]),
        ox = (0, Nm.f)(Wm, Ax ? Nm.c : Jx && null !== (mm = null === Vx || void 0 === Vx ? void 0 : Vx.urlId) && void 0 !== mm ? mm : null),
        Sx = ox.refetch,
        Tx = (0, am.useCallback)((mm => ("playDays" !== mm && "timePlayed" !== mm || Sx(), Zx())), [Zx, Sx]),
        rx = function(mm, xm, Qm, Xm) {
          const {
            picks: Om,
            setPick: nm
          } = (0, hm.d)(mm, xm, Um, Xm, "Failed to set profile visibility");
          return {
            privacy: (0, am.useMemo)((() => null === Qm ? null : {
              ...Qm,
              ...Om
            }), [Qm, Om]),
            setVisibility: nm
          }
        }(Wm, null !== (xm = null === Vx || void 0 === Vx ? void 0 : Vx.player.name) && void 0 !== xm ? xm : null, kx, Tx),
        dx = function(mm) {
          const {
            userContext: xm,
            isUserContextUpdating: Qm
          } = (0, Fm.d)(), am = (0, Lm.i)({
            enabled: mm && !Qm
          });
          return mm && null !== am ? xm.isLoggedIn() ? am.length > 0 ? "quiet" : Em.featureFlags.useLogin ? "quietSignOutOnly" : null : am.length > 0 ? "prominent" : null : null
        }(Ax),
        {
          isEditingName: sx,
          startEditingName: Gx,
          stopEditingName: fx,
          onOwnNameChanged: hx
        } = function(mm, xm, Qm, Xm) {
          const nm = (0, cx.useNavigatePreserveSearch)(),
            [gm, Ym] = (0, am.useState)(!1),
            cm = (0, am.useRef)(null);
          return (0, am.useEffect)((() => {
            Ym(!1)
          }), [mm]), {
            isEditingName: gm,
            startEditingName: (0, am.useCallback)((mm => {
              cm.current = mm, Ym(!0)
            }), []),
            stopEditingName: (0, am.useCallback)((() => {
              Ym(!1)
            }), []),
            onOwnNameChanged: (0, am.useCallback)((mm => {
              var am;
              const gm = cm.current;
              cm.current = null;
              const Km = null !== gm && (null === (am = xm.current) || void 0 === am ? void 0 : am.player.name) === gm.player.name && xm.current.urlId === gm.urlId;
              (0, PQ.unstable_batchedUpdates)((() => {
                Ym(!1), Km && gm.urlId && Qm((xm => "loaded" !== xm.status || xm.profile.urlId !== gm.urlId ? xm : {
                  ...xm,
                  profile: {
                    ...xm.profile,
                    player: {
                      ...xm.profile.player,
                      name: mm
                    }
                  }
                }))
              })), Km && (gm.urlId ? Xm() : nm((0, Om.h)({
                name: mm
              }), {
                replace: !0
              }))
            }), [Xm, xm, Qm])
          }
        }(Mm, Cm, Qx, Zx);
      ! function(mm, xm, Qm, Xm, nm) {
        const gm = (0, cx.useNavigatePreserveSearch)(),
          Ym = (0, am.useRef)(null);
        (0, am.useEffect)((() => {
          if (nm || !mm) return;
          if (xm) return void(Ym.current = {
            playerKey: Qm,
            userContext: Xm
          });
          const am = Ym.current;
          if (Ym.current = null, (null === am || void 0 === am ? void 0 : am.playerKey) !== Qm || am.userContext === Xm) return;
          const cm = Xm.getPlayerName();
          cm ? gm((0, Om.h)({
            name: cm
          }), {
            replace: !0
          }) : (0, cx.navigateToHomePage)()
        }), [nm, mm, xm, Qm, Xm])
      }(Vx, tx, Mm, Wm, jm), (0, Bm.c)((() => {
        sx ? fx() : (0, Jm.j)()
      }));
      const Ux = (0, am.useRef)(!1);
      (0, am.useEffect)((() => {
        Ux.current = (0, ym.h)(fm.state) || Ux.current && (0, Km.f)(fm.state)
      }), [fm.key]);
      const Nx = !(0, Km.e)(ux, fm.pathname);
      (0, am.useEffect)((() => {
        Ux.current && Vx && tx && Nx && (Ux.current = !1, Gx(Vx))
      }), [Vx, tx, Nx, Mm, Gx]), (0, Gm.k)(tx ? Vx : null, Wm, Zx);
      const wx = (0, sm.o)().version;
      (0, am.useEffect)((() => {
        wx > 0 && tx && Zx()
      }), [wx]);
      const Ix = "loading" === bx.status && Kx,
        Ex = Wm.getPlayerCosmetics(),
        Bx = (0, am.useRef)(null);
      Bx.current = Ix ? Ex : null;
      const px = Vx ? Vx.player.cosmetics : Ex,
        lx = function(mm, xm, Qm, Xm) {
          const Om = (0, am.useCallback)((() => {
            var mm, am, Om;
            const nm = null !== (mm = null === (am = xm.current) || void 0 === am ? void 0 : am.player.cosmetics) && void 0 !== mm ? mm : null === Xm || void 0 === Xm ? void 0 : Xm.current;
            return !(!nm || null === (Om = Qm.current) || void 0 === Om || !Om.isReady()) && (Qm.current.setAllCosmetics(nm), !0)
          }), [xm, Qm, Xm]);
          return (0, am.useEffect)((() => {
            if (!mm) return;
            let xm, Qm = !1;
            const am = () => {
              Qm || Om() || (xm = setTimeout(am, 100))
            };
            return am(), () => {
              Qm = !0, clearTimeout(xm)
            }
          }), [mm, Om]), Om
        }(Vx, Cm, qm, Bx),
        Mx = (0, uQ.g)("matchHistory"),
        ix = (0, am.useMemo)((() => pm && !jm ? (0, Hx.c)(Wm, pm, tx, Mx) : null), [Mm, Wm, jm, tx, Mx]),
        Wx = Ox();
      return (0, rm.jsxs)("div", {
        className: km()("PlayerProfile", vx, {
          PlayerProfilePortrait: om,
          PlayerProfileShownAtOnce: !Fx
        }),
        children: [Dx && (0, rm.jsx)(nm.b, {
          meta: Dx
        }), (0, rm.jsx)(Jm.d, {
          effect: Px && (0, rm.jsx)(Px, {}),
          children: Vx && !jm && !tx && Em.featureFlags.useSocialFeatures && (0, rm.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, rm.jsx)(Im.e, {
              playerName: Vx.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === bx.status && !Ix && (0, rm.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, rm.jsx)(Dm.c, {})
        }), ("notFound" === bx.status || "failed" === bx.status) && (0, rm.jsx)(dm, {
          status: bx.status,
          shownName: null !== Tm && void 0 !== Tm ? Tm : Sm,
          onRetry: () => {
            Xx((mm => mm + 1))
          }
        }), (Vx || Ix) && (0, rm.jsxs)("div", {
          className: km()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Yx
          }),
          children: [(0, rm.jsxs)("div", {
            ref: Wx,
            className: "PlayerProfileLeft",
            children: [(tx || !Vx) && (0, rm.jsx)(lm, {
              player: null !== (Qm = null === Vx || void 0 === Vx ? void 0 : Vx.player) && void 0 !== Qm ? Qm : yx,
              isEditing: null !== Vx && sx,
              onEdit: Vx ? () => {
                Gx(Vx)
              } : void 0,
              onClose: fx,
              onRenamed: hx
            }), Vx && !tx && (0, rm.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, rm.jsx)(bm.b, {
                text: (0, Vm.k)(Vx.player.ranks, Vx.player.name, Vx.player.nameColour),
                friendBadgeFor: Jx ? Vx.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, rm.jsx)("div", {
              className: km()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Zm = px.back) && void 0 !== Zm ? Zm : "back_none")
              }),
              children: (0, rm.jsx)(um.b, {
                ref: qm,
                loadingOutfit: px,
                onReady: () => {
                  lx()
                }
              })
            }), (tx || !Vx) && (0, rm.jsx)(zm, {
              previewRef: qm,
              isProfileLoading: !Vx,
              isPageReady: null !== Vx && Nx,
              onClosed: () => {
                Zx()
              }
            })]
          }), (0, rm.jsx)(DQ, {
            profile: Vx,
            isOwnProfile: tx,
            userContext: Wm,
            loginMode: dx,
            ownPrivacy: rx,
            friendsFeed: ox,
            ownAchievementsPlayer: ex,
            refetchProfile: Zx,
            matchHistorySource: ix
          })]
        })]
      })
    }
  },
  10961: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Fm,
      g: () => Vm,
      j: () => bm
    });
    Qm(10823);
    var am = Qm(54),
      Xm = Qm(10940),
      Om = Qm(1469),
      nm = Qm(1805),
      gm = Qm(1969),
      Ym = Qm(1934),
      cm = Qm(1835),
      Km = Qm(10926),
      ym = Qm(10923),
      em = Qm(1375);

    function Fm(mm) {
      let {
        clips: xm,
        saver: Qm,
        goTo: nm,
        openFullList: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
      if (0 === Fm.length) return null;
      const Dm = Fm.length > Xm.d && !Km;
      return (0, em.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, em.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: cm("matchHistory:savedMatches")
        }), (0, em.jsx)(Vm, {
          clips: Dm ? Fm.slice(0, Xm.d) : Fm,
          saver: Qm,
          goTo: nm
        }), Dm && (0, em.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Ym ? ym(!0) : Ym()
          },
          ...(0, gm.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: cm("matchHistory:seeMore")
        })]
      })
    }

    function bm(mm) {
      const {
        removed: xm
      } = (0, Km.o)();
      return mm.filter((mm => !xm.has(mm.key)))
    }

    function Vm(mm) {
      let {
        clips: xm,
        saver: Qm,
        goTo: Xm
      } = mm;
      const {
        t: Fm,
        selectedLanguage: bm
      } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
      return (0, em.jsx)("div", {
        className: "MatchHistoryRows",
        children: xm.map((mm => {
          const xm = (0, ym.u)(mm.game);
          return (0, em.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, em.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Xm((0, ym.E)(mm.key, mm.game))
              },
              ...(0, gm.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: mm.game
              }),
              children: [(0, em.jsx)(cm.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, em.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, em.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === xm ? mm.game : Fm(xm)
                }), (0, em.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Fm("homePage:profileTimeAgo", {
                    time: (0, ym.H)(Pm, mm.at, um)
                  })
                })]
              }), (0, em.jsx)("span", {
                className: "VisuallyHidden",
                children: Fm("matchHistory:watch")
              })]
            }), null !== Qm && (0, em.jsx)(Ym.T, {
              className: "SavedMatchRowRemove",
              ariaLabel: Fm("matchHistory:removeSaved"),
              title: Fm("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Vm.has(mm.clipId),
              onClick: () => {
                !async function(mm, xm) {
                  const {
                    clipId: Qm
                  } = xm;
                  if (!0 !== await nm.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Dm((mm => new Set([...mm, Qm])));
                  const am = await mm.remove(Qm);
                  Dm((mm => {
                    const xm = new Set(mm);
                    return xm.delete(Qm), xm
                  })), am ? (0, Km.h)(xm.key) : nm.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Qm, mm)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: mm.game
              },
              children: (0, em.jsx)(cm.d, {
                name: "trash-can"
              })
            })]
          }, mm.clipId)
        }))
      })
    }
  },
  39457: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7764),
      nm = Qm(1469),
      gm = Qm(1835),
      Ym = Qm(1934),
      cm = Qm(1994),
      Km = Qm(1805),
      ym = Qm(5247),
      em = Qm(1523),
      Fm = Qm(1375);
    const bm = {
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

    function Vm(mm) {
      let {
        platform: xm
      } = mm;
      const Qm = "youtube" === xm;
      return (0, Fm.jsxs)("span", {
        className: Xm()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Qm
        }),
        children: [Qm && (0, Fm.jsx)(ym.d, {
          variant: "white"
        }), !Qm && (0, Fm.jsx)(gm.d, {
          name: bm[xm].icon,
          kit: "brands"
        })]
      })
    }

    function Dm(mm) {
      let {
        platform: xm,
        link: Qm,
        editable: am,
        userContext: Xm,
        onLinksUpdated: ym
      } = mm;
      const {
        t: Dm
      } = (0, nm.A)(), um = bm[xm];
      if (!Qm && !am) return null;

      function Pm() {
        var mm;
        if (!Xm || !ym) return;
        Km.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: um.name
            }
          },
          prefixText: Om.s[xm],
          placeholderText: "playBloxd",
          initialValue: null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.handle) && void 0 !== mm ? mm : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Qm ? "general:remove" : void 0
        }).getResult().then((async mm => {
          if ("notificationTornDown" !== mm && null !== mm) try {
            "submit" === mm.type ? await cm.b.setSocialLink(Xm, xm, mm.value) : await cm.b.clearSocialLink(Xm, xm), ym()
          } catch (Qm) {
            console.error("Failed to update social link", Qm), Km.NotificationProvider.showAlertPopup({
              title: Qm.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Qm) {
        const mm = `@${Qm.handle}`;
        return (0, Fm.jsxs)(em.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": um.color
          },
          href: Qm.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Fm.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Fm.jsx)(Vm, {
              platform: xm
            }), (0, Fm.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Fm.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: mm
              })
            })]
          }), am && (0, Fm.jsx)(em.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Ym.ib)({
              stopPropagation: !0
            }),
            onClick: mm => {
              mm.stopPropagation(), mm.preventDefault(), Pm()
            },
            children: (0, Fm.jsx)(gm.d, {
              name: "pen-to-square"
            })
          }), !am && (0, Fm.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Fm.jsx)(gm.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Fm.jsxs)(em.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": um.color
        },
        ...(0, Ym.ib)(),
        onClick: () => {
          Pm()
        },
        children: [(0, Fm.jsx)(Vm, {
          platform: xm
        }), (0, Fm.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Fm.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: um.name
          }), (0, Fm.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Dm("homePage:profileSocialLinkAdd")
          })]
        }), (0, Fm.jsx)(em.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Fm.jsx)(gm.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function um(mm) {
      let {
        socialLinks: xm,
        editable: Qm = !1,
        userContext: am,
        onLinksUpdated: Xm
      } = mm;
      if (!Qm && 0 === xm.length) return null;
      const nm = new Map(xm.map((mm => [mm.platform, mm]))),
        gm = Qm ? Om.r : xm.map((mm => mm.platform));
      return (0, Fm.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Fm.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gm.map((mm => (0, Fm.jsx)(Dm, {
            platform: mm,
            link: nm.get(mm),
            editable: Qm,
            userContext: am,
            onLinksUpdated: Xm
          }, mm)))
        })
      })
    }
  },
  10801: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => gm,
      f: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1994),
      Om = Qm(10803);

    function nm() {
      return Qm.e(188).then((() => Qm(44290)))
    }
    const gm = "own";

    function Ym(mm, xm, Qm) {
      return Xm.b.setFriendsFeedPrivacy(mm, xm, Qm)
    }

    function cm(mm, xm) {
      var Qm;
      const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), Fm = (0, am.useRef)({
        userContext: mm,
        target: xm
      });
      Fm.current = {
        userContext: mm,
        target: xm
      };
      const bm = (0, am.useRef)(0),
        Vm = (0, am.useCallback)(((mm, xm) => {
          const Qm = () => Fm.current.userContext === mm && Fm.current.target === xm;
          if (!Qm()) return Promise.resolve(!1);
          const am = ++bm.current;
          return em(null), Xm.b.getFriendsFeed(mm, xm === gm ? null : xm).then((Xm => {
            if (am !== bm.current || !Qm()) return !1;
            const Om = null === Xm.ffEntries ? null : {
              entries: Xm.ffEntries,
              players: Xm.ffPlayers,
              isOwn: xm === gm,
              viewerName: mm.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Km({
              userContext: mm,
              target: xm,
              feed: Om,
              privacy: Xm.ffPrivacy
            }), em(null), !0
          }), (Xm => (console.error("Failed to get the friends feed", Xm), am === bm.current && Qm() && em({
            userContext: mm,
            target: xm
          }), !1)))
        }), []),
        Dm = (0, am.useCallback)((() => {
          bm.current++
        }), []),
        um = (0, am.useCallback)((() => null === xm ? Promise.resolve(!1) : Vm(mm, xm)), [mm, xm, Vm]),
        {
          picks: Pm,
          setPick: tm
        } = (0, Om.d)(mm, xm, Ym, um, "Failed to set friends feed privacy");
      (0, am.useEffect)((() => {
        if (null !== xm) return nm(), Vm(mm, xm), Dm
      }), [mm, xm, Vm, Dm]);
      const Jm = (null === cm || void 0 === cm ? void 0 : cm.target) === xm && cm.userContext === mm ? cm : null,
        Am = (0, am.useMemo)((() => null !== Jm && void 0 !== Jm && Jm.privacy ? {
          ...Jm.privacy,
          ...Pm
        } : null), [Jm, Pm]);
      let Zm = "waiting";
      return Jm ? Zm = "answered" : (null === ym || void 0 === ym ? void 0 : ym.target) === xm && ym.userContext === mm && (Zm = "failed"), {
        feed: null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.feed) && void 0 !== Qm ? Qm : null,
        privacy: Am,
        answer: Zm,
        setPrivacy: tm,
        refetch: um
      }
    }
  },
  10803: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(54),
      Xm = Qm(1805);

    function Om(mm, xm, Qm) {
      const am = {
        ...mm
      };
      return am[xm] = Qm, am
    }

    function nm(mm, xm, Qm, nm, gm) {
      const [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(xm);
      Km !== xm && (ym(xm), cm(null));
      const em = (0, am.useRef)({}),
        Fm = (0, am.useRef)(0),
        bm = (0, am.useRef)(null),
        Vm = (0, am.useRef)({}),
        Dm = (0, am.useRef)(!0);
      (0, am.useEffect)((() => (Dm.current = !0, () => {
        Dm.current = !1
      })), []);
      const um = (0, am.useCallback)(((mm, xm, Qm) => {
          cm((am => {
            const Xm = (null === am || void 0 === am ? void 0 : am.userContext) === mm ? am.bySection : {};
            return {
              userContext: mm,
              bySection: Om(Xm, xm, Qm)
            }
          }))
        }), []),
        Pm = (0, am.useCallback)(((xm, am) => {
          var Ym;
          const cm = ++Fm.current;
          em.current[xm] = cm, um(mm, xm, am);
          const Km = () => em.current[xm] === cm;
          Vm.current[xm] = (null !== (Ym = Vm.current[xm]) && void 0 !== Ym ? Ym : Promise.resolve()).then((() => Qm(mm, xm, am))).then((() => {
            var Qm;
            const Xm = (null === (Qm = bm.current) || void 0 === Qm ? void 0 : Qm.userContext) === mm ? bm.current.bySection : {};
            bm.current = {
              userContext: mm,
              bySection: Om(Xm, xm, am)
            }, Km() && nm(xm)
          }), (Qm => {
            if (console.error(gm, xm, Qm), Km()) {
              if (Dm.current) {
                um(mm, xm, (() => {
                  var Qm;
                  return (null === (Qm = bm.current) || void 0 === Qm ? void 0 : Qm.userContext) === mm ? bm.current.bySection[xm] : void 0
                })());
                const am = null === Qm || void 0 === Qm ? void 0 : Qm.errorMessageForUser;
                Xm.NotificationProvider.showAlertPopup({
                  title: null !== am && void 0 !== am ? am : "general:error",
                  confirmText: "general:ok"
                })
              }
              nm(xm).then((Qm => {
                Qm && Dm.current && Km() && um(mm, xm, void 0)
              }))
            }
          }))
        }), [mm, Qm, nm, gm, um]);
      return {
        picks: (0, am.useMemo)((() => {
          const xm = {},
            Qm = (null === Ym || void 0 === Ym ? void 0 : Ym.userContext) === mm ? Ym.bySection : {};
          for (const mm of Object.keys(Qm)) {
            const am = Qm[mm];
            void 0 !== am && (xm[mm] = am)
          }
          return xm
        }), [Ym, mm]),
        setPick: Pm
      }
    }
  },
  39441: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      f: () => nm
    });
    var am = Qm(2695),
      Xm = Qm(1994);
    const Om = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, xm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [am, Xm] of xm) this.pending.set(am, Xm);
        if (null !== this.timer) return;
        const Qm = this.lastSentAt + 1100 - Date.now();
        Qm <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qm), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const xm = Array.from(this.pending, (mm => {
          let [xm, Qm] = mm;
          return {
            CQ: xm,
            RQ: Qm
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Qm = ++this.sends;
        for (const {
            CQ: Xm
          }
          of xm) this.latestSend.set(Xm, Qm);
        const am = mm => {
            for (const {
                CQ: am
              }
              of xm) this.latestSend.get(am) === Qm && (mm ? this.unsaved.delete(am) : this.unsaved.set(am, Qm))
          },
          Om = this.heldWaiters;
        this.heldWaiters = [];
        const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
          gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
          let [xm, Qm] = mm;
          return this.sendsInFlight--, xm && Qm
        })), this.inFlight.then((mm => {
          for (const xm of Om) xm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((xm => xm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function nm() {
      const mm = Om.sendCount;
      return {
        whenSaved: async () => {
          const xm = await Om.whenSaved();
          return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
        }
      }
    }

    function gm(mm, xm) {
      for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
      if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
      else
        for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
          CQ: Qm,
          RQ: Xm
        })
    }
  },
  39436: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Pm,
      e: () => cm,
      h: () => Vm,
      j: () => bm
    });
    var am = Qm(433),
      Xm = Qm(1518),
      Om = Qm(1485),
      nm = Qm(1397),
      gm = Qm(2397);
    const Ym = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function cm(mm) {
      return Ym[mm]
    }

    function Km(mm) {
      return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
    }

    function ym(mm, xm, Qm) {
      return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
        retries: 3
      }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
        outcome: "failed",
        failure: Km(mm)
      })))
    }

    function em(mm) {
      return "outcome" in mm && "failed" === mm.outcome
    }

    function Fm(mm) {
      return console.error("Error when trying to get with new name from DB", mm), {
        outcome: "refused",
        message: mm
      }
    }
    async function bm(mm) {
      const xm = await ym(mm, "/index/name/random", {});
      return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
        outcome: "changed",
        name: xm.name
      })
    }
    async function Vm(mm, xm) {
      const Qm = await ym(mm, "/index/name/update", {
        name: xm
      });
      return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
        outcome: "taken"
      } : (mm.setPlayerName(xm), {
        outcome: "changed",
        name: xm
      })
    }

    function Dm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const am = 1 === xm ? 1 : 10 ** (xm - 1),
        Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
      return `${mm.slice(0,Xm.g-xm)}${Om}`
    }
    const um = [1, 2, 3, 4];
    async function Pm(mm, xm) {
      const Qm = await Vm(mm, xm);
      if ("taken" !== Qm.outcome) return Qm;
      for (const am of um) {
        const Qm = Dm(xm, am),
          Xm = await Vm(mm, Qm);
        if ("taken" !== Xm.outcome) return Xm
      }
      return {
        outcome: "taken"
      }
    }
  },
  10793: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      e: () => Xm,
      h: () => Om
    });
    const am = 50,
      Xm = ["gameAndTime", "gameOnly", "hidden"],
      Om = ["shown", "hidden"]
  },
  10682: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);