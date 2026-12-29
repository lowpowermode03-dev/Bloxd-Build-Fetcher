export const id = 182;
export const ids = [182];
export const modules = {
  10516: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      h: () => Zh
    });
    var xh = Bh(5596),
      Vh = Bh(4715),
      kh = Bh(5781),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        item: bh
      } = hh;
      if ("giftVoucher" === bh.kind) {
        const hh = (0, xh.c)(bh.pack);
        return null === hh ? null : (0, Oh.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: hh,
          alt: "",
          draggable: !1
        })
      }
      const Bh = function(hh) {
        switch (hh.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: hh.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: hh.currency, amount: hh.amount
            };
          default:
            return null
        }
      }(bh);
      return null === Bh ? null : (0, Oh.jsx)(kh.b, {
        reward: Bh
      })
    }

    function Zh(hh, bh) {
      switch (hh.kind) {
        case "giftVoucher":
          return {
            title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: bh("metaInventory:xpBoostTitle", {
              multiplier: hh.multiplier
            }), detail: bh("metaInventory:xpBoostDetail", {
              minutes: hh.minutes
            })
          };
        case "gameGold":
          return {
            title: bh(`metaInventory:goldTitle_${hh.currency}`, {
              amount: hh.amount
            }), detail: bh(`metaInventory:goldArrives_${hh.currency}`)
          }
      }
    }
  },
  10518: (hh, bh, Bh) => {
    function xh(hh) {
      switch (hh.kind) {
        case "giftVoucher":
          return `voucher:${hh.pack}`;
        case "xpBoost":
          return `boost:${hh.multiplier}:${hh.minutes}`;
        case "gameGold":
          return `gold:${hh.currency}:${hh.amount}`
      }
    }

    function Vh(hh) {
      const bh = new Map;
      for (const Vh of hh) {
        var Bh;
        const hh = xh(Vh);
        bh.set(hh, [...null !== (Bh = bh.get(hh)) && void 0 !== Bh ? Bh : [], Vh])
      }
      return [...bh.entries()].map((hh => {
        let [bh, Bh] = hh;
        return {
          key: bh,
          items: [...Bh].sort(((hh, bh) => {
            var Bh, xh;
            return (null !== (Bh = hh.expiresAt) && void 0 !== Bh ? Bh : 1 / 0) - (null !== (xh = bh.expiresAt) && void 0 !== xh ? xh : 1 / 0) || hh.createdAt - bh.createdAt
          }))
        }
      }))
    }
    Bh.d(bh, {
      b: () => Vh
    })
  },
  39449: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(1535),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(39456),
      Zh = Bh(1388),
      Rh = Bh(1924),
      nh = Bh(2240),
      oh = Bh(1835),
      Wh = Bh(1364);

    function Th(hh) {
      var bh;
      let {
        onRenamed: Bh,
        passEscape: Th = !1,
        autoFocus: Hh = !1
      } = hh;
      const {
        t: th
      } = (0, kh.D)(), {
        userContext: fh
      } = (0, Zh.e)(), [Xh, Kh] = (0, xh.useState)(null !== (bh = fh.getPlayerName()) && void 0 !== bh ? bh : ""), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), ih = (0, xh.useRef)(null), Yh = (0, xh.useRef)(Bh);
      Yh.current = Bh;
      const Qh = (0, xh.useRef)(!0);

      function Lh(hh) {
        hh !== Xh && ((0, Vh.p)(hh) ? (hh = (0, Vh.t)(hh), wh(th("homePage:nameCharacters"))) : wh(null), ih.current && (ih.current.value = hh), Kh(hh))
      }
      return (0, xh.useEffect)((() => (Qh.current = !0, () => {
        Qh.current = !1
      })), []), (0, xh.useEffect)((() => {
        var hh;
        Kh(null !== (hh = fh.getPlayerName()) && void 0 !== hh ? hh : "")
      }), [fh]), (0, xh.useEffect)((() => {
        const hh = ih.current;
        Hh && hh && (hh.focus(), hh.setSelectionRange(hh.value.length, hh.value.length))
      }), []), (0, Wh.jsxs)(Wh.Fragment, {
        children: [(0, Wh.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Wh.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [Oh.featureFlags.canChangeName && (0, Wh.jsx)(nh.b, {
              className: "EnterName",
              placeholderText: th("homePage:enterName"),
              maxLength: Vh.h,
              defaultValue: Xh,
              onValueChange: hh => {
                Lh(hh)
              },
              forcedText: lh || !Oh.featureFlags.canChangeName ? Xh : null,
              blurOnEnter: !0,
              passEscape: Th,
              domRef: ih
            }), (0, Wh.jsx)(Rh.c, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Lh((0, Vh.e)())
              },
              children: (0, Wh.jsx)(oh.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !Oh.featureFlags.canChangeName && (0, Wh.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Vh.c)(Xh, !Oh.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Wh.jsx)(Rh.c, {
            className: "ChooseNameButton",
            disabled: lh || Xh === fh.getPlayerName(),
            onClick: () => {
              Xh.length < Vh.l ? wh(th("homePage:changeNameMinLengthError", {
                length: Vh.l
              })) : Xh.length > Vh.h ? wh(th("homePage:changeNameMaxLengthError", {
                length: Vh.h
              })) : (Ch(!0), wh(null), (0, vh.e)(fh, Xh).then((hh => {
                var bh;
                "changed" === hh.outcome && (null === (bh = Yh.current) || void 0 === bh || bh.call(Yh, hh.name));
                Qh.current && (Ch(!1), "taken" === hh.outcome ? wh(th("homePage:nameTaken")) : "refused" === hh.outcome ? wh(hh.message) : "failed" === hh.outcome && wh(th((0, vh.d)(hh.failure))))
              })))
            },
            children: th("general:choose")
          })]
        }), mh && (0, Wh.jsx)("div", {
          className: "ChooseAccNameError",
          children: mh
        })]
      })
    }
  },
  39468: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => oh,
      f: () => nh
    });
    var xh = Bh(1467),
      Vh = Bh(87),
      kh = Bh(7686),
      Oh = Bh(1388),
      vh = Bh(1924),
      Zh = Bh(1835),
      Rh = Bh(1364);

    function nh(hh) {
      return Vh.featureFlags.useLogin && (null !== hh.loggedInInfo || hh.isLoggedIn())
    }

    function oh(hh) {
      let {
        className: bh
      } = hh;
      const {
        t: Bh
      } = (0, xh.D)(), {
        userContext: Vh
      } = (0, Oh.e)();
      return nh(Vh) ? (0, Rh.jsxs)(vh.R, {
        onClick: () => {
          (0, kh.g)(Vh.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Vh.type
        },
        className: bh,
        children: [(0, Rh.jsx)(Zh.b, {
          name: "right-from-bracket"
        }), Bh("auth:signOut")]
      }) : null
    }
  },
  39442: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => mB
    });
    var xh = Bh(52),
      Vh = Bh(1986),
      kh = Bh(745),
      Oh = Bh(2086),
      vh = Bh(5121),
      Zh = Bh(5107),
      Rh = Bh(1384),
      nh = Bh(2080),
      oh = Bh(5125),
      Wh = Bh(7799),
      Th = Bh(1388),
      Hh = Bh(2601),
      th = Bh(734),
      fh = Bh(1937),
      Xh = Bh(3662),
      Kh = Bh(3701),
      mh = Bh(7724),
      wh = Bh(8082),
      lh = Bh(3319),
      Ch = Bh(1326),
      ih = Bh.n(Ch),
      Yh = Bh(1467),
      Qh = Bh(1835),
      Lh = Bh(1924),
      ph = Bh(1364);

    function dh(hh) {
      let {
        status: bh,
        shownName: Bh,
        onRetry: xh
      } = hh;
      const {
        t: Vh
      } = (0, Yh.D)();
      return (0, ph.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, ph.jsx)(Qh.b, {
          name: "face-dizzy"
        }), (0, ph.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === bh ? Vh("socialBar:playerNotFound", {
            playerName: Bh
          }) : Vh("playerProfile:loadFailed")
        }), "failed" === bh && (0, ph.jsx)(Lh.c, {
          onClick: xh,
          children: Vh("general:tryAgain")
        })]
      })
    }
    var Ih = Bh(10744),
      Jh = Bh(7512),
      Sh = Bh(1965),
      ah = Bh(10637);

    function Nh(hh, bh, Bh) {
      return Sh.c.setProfileVisibility(hh, bh, Bh)
    }
    var gh = Bh(10628),
      Fh = Bh(2699),
      sh = Bh(7058),
      qh = Bh(87),
      zh = Bh(7526),
      ch = Bh(39449);

    function Dh(hh) {
      let {
        player: bh,
        isEditing: Bh,
        onEdit: xh,
        onClose: Vh,
        onRenamed: kh
      } = hh;
      const {
        t: Oh
      } = (0, Yh.D)();
      if (Bh) return (0, ph.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, ph.jsx)(ch.c, {
          onRenamed: kh,
          passEscape: !0,
          autoFocus: !0
        }), (0, ph.jsx)(Lh._, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Vh,
          children: Oh("general:cancel")
        })]
      });
      const vh = (0, ph.jsx)(Hh.c, {
          text: (0, th.m)(bh.ranks, bh.name, bh.nameColour),
          breakNamesAtGaps: !0
        }),
        Zh = (0, ph.jsx)(Qh.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return xh ? (0, ph.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: Oh("playerProfile:changeName"),
        onClick: xh,
        children: [vh, Zh]
      }) : (0, ph.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [vh, Zh]
      })
    }
    var jh = Bh(1334),
      eh = Bh(4732),
      Gh = Bh(39464),
      yh = Bh(2150);
    const Ph = 3e3;

    function rh(hh) {
      let {
        previewRef: bh,
        isProfileLoading: Bh,
        isPageReady: Vh,
        onClosed: kh
      } = hh;
      const {
        t: Oh
      } = (0, Yh.D)(), {
        userContext: vh
      } = (0, Th.e)(), Zh = (0, jh.i)(), Rh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        var hh;
        const Bh = Rh.current;
        !Zh && Bh && (Rh.current = null, null !== (hh = bh.current) && void 0 !== hh && hh.isReady() && bh.current.setAllCosmetics(vh.getPlayerCosmetics()), Bh.whenSaved().then((hh => {
          "saved" === hh ? kh() : "failed" === hh && yh.f.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [Zh]);
      const nh = () => {
          Rh.current = (0, Gh.h)(), (0, eh.d)("profile")
        },
        oh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => {
        Zh && (oh.current = null)
      }), [Zh]), (0, xh.useEffect)((() => {
        if (!Vh || null === oh.current) return;
        const hh = setTimeout((() => {
          var hh;
          const bh = performance.now() - (null !== (hh = oh.current) && void 0 !== hh ? hh : -1 / 0);
          oh.current = null, bh <= Ph && nh()
        }), 0);
        return () => {
          clearTimeout(hh)
        }
      }), [Vh]), (0, ph.jsxs)(Lh.c, {
        className: ih()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: Bh
        }),
        onClick: () => {
          Vh ? nh() : oh.current = performance.now()
        },
        children: [(0, ph.jsx)(Qh.b, {
          name: "shirt"
        }), Oh("general:customize")]
      })
    }
    var Uh = Bh(2861),
      Ah = Bh(2981),
      Mh = Bh(39468),
      Eh = Bh(1546);

    function uh(hh) {
      let {
        mode: bh
      } = hh;
      const {
        t: Bh
      } = (0, Yh.D)(), [Vh, kh] = (0, xh.useState)(!1);
      return "prominent" === bh ? (0, ph.jsxs)(Eh.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, ph.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, ph.jsx)(Qh.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Bh("socialBar:logInToSaveProgress")]
        }), (0, ph.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Bh("savePrompt:popupBodyNoMinutes")
        }), (0, ph.jsx)(Ah.e, {
          showProgressUpdateMessage: !0
        }), (0, ph.jsx)(Mh.d, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, ph.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, ph.jsxs)(Eh.c, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Vh,
          onClick: () => {
            kh(!Vh)
          },
          children: [(0, ph.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, ph.jsx)(Qh.b, {
              name: "user"
            })
          }), (0, ph.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, ph.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Bh("homePage:account")
            }), (0, ph.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Bh("quietSignOutOnly" === bh ? "auth:signOut" : qh.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, ph.jsx)(Qh.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Vh && (0, ph.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== bh && (0, ph.jsx)(Ah.e, {
            showProgressUpdateMessage: !0
          }), (0, ph.jsx)(Mh.d, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var hb = Bh(1132),
      bb = Bh(2727);
    const Bb = "--profile-name-size",
      xb = "PlayerProfileNameOwnRow";

    function Vb() {
      const hh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => {
        const bh = hh.current;
        if (!bh) return;
        const Bh = () => {
          ! function(hh) {
            var bh;
            hh.style.removeProperty(Bb), hh.classList.remove(xb);
            const Bh = hh.querySelector(".PlayerProfileName"),
              xh = null === Bh || void 0 === Bh ? void 0 : Bh.querySelector(".TextFromServerEntityName"),
              Vh = hh.querySelector(".PlayerProfileModel");
            if (!Bh || !xh || !Vh || 0 === Vh.offsetWidth || !(0, hb.b)(Rh.g)) return;
            const kh = parseFloat(getComputedStyle(Bh).fontSize),
              Oh = hh.clientWidth;
            Bh.style.width = "max-content", Bh.style.maxWidth = "none";
            const vh = Math.max(0, Bh.getBoundingClientRect().width - xh.getBoundingClientRect().width);
            Bh.style.removeProperty("width"), Bh.style.removeProperty("max-width");
            const {
              fontPx: Zh,
              ownRow: nh
            } = (0, bb.c)(null !== (bh = xh.textContent) && void 0 !== bh ? bh : "", {
              besidePx: Oh - Vh.offsetWidth - parseFloat(getComputedStyle(hh).columnGap),
              rowPx: Oh,
              extraEm: vh / kh,
              letterSpacingPx: parseFloat(getComputedStyle(xh).letterSpacing) || 0,
              maxFontPx: kh
            });
            Zh < kh && hh.style.setProperty(Bb, `${Zh}px`), hh.classList.toggle(xb, nh)
          }(bh)
        };
        Bh(), window.addEventListener("resize", Bh);
        const xh = bh.querySelector(".PlayerProfileModel"),
          Vh = xh && "undefined" !== typeof ResizeObserver ? new ResizeObserver(Bh) : null;
        return xh && (null === Vh || void 0 === Vh || Vh.observe(xh)), () => {
          window.removeEventListener("resize", Bh), null === Vh || void 0 === Vh || Vh.disconnect()
        }
      })), hh
    }
    var kb = Bh(391),
      Ob = Bh(133);
    const vb = (0, Bh(5060).c)() ? {
      Loader: (0, xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(352), Bh.e(213)]).then((() => Bh(44942))))),
      prefetch: (hh, bh) => {
        Bh.e(320).then((() => Bh(42568))).then((Bh => {
          Bh.prefetchPlayerAchievements(hh, bh)
        })).catch((hh => {
          console.warn("Failed to prefetch a profile's achievements", hh)
        }))
      }
    } : null;
    var Zb = Bh(7434);
    Bh(10514);
    var Rb = Bh(1974),
      nb = Bh(7174),
      ob = Bh(10516),
      Wb = Bh(10518),
      Tb = Bh(8090),
      Hb = Bh(5208);
    const tb = 6;

    function fb() {
      const {
        t: hh
      } = (0, Yh.D)(), {
        userContext: bh
      } = (0, Th.e)(), Bh = (0, Hb.u)(bh);
      if (null === Bh || 0 === Bh.items.length) return null;
      const xh = (0, Wb.b)(Bh.items),
        Vh = function(hh) {
          return hh.items.filter((hh => hh.isNew)).length
        }(Bh) > 0;
      return (0, ph.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, ph.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, ph.jsx)(nb.e, {}), hh("metaInventory:title")]
        }), (0, ph.jsxs)(Rb.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Tb.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, ph.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: xh.slice(0, tb).map((hh => (0, ph.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, ph.jsx)(ob.e, {
                item: hh.items[0]
              }), hh.items.length > 1 && (0, ph.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", hh.items.length]
              })]
            }, hh.key)))
          }), (0, ph.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Vh && (0, ph.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: hh("metaInventory:new")
            }), hh("metaInventory:seeAll"), (0, ph.jsx)(Qh.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function Xb(hh) {
      let {
        icon: bh,
        label: Bh,
        value: xh,
        tone: Vh
      } = hh;
      return (0, ph.jsxs)(Eh.c, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Vh}`,
        children: [(0, ph.jsx)(Qh.b, {
          name: bh,
          className: "PlayerProfileStatIcon"
        }), (0, ph.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, ph.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Bh
          }), (0, ph.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: xh
          })]
        })]
      })
    }
    var Kb = Bh(5764);

    function mb(hh) {
      var bh;
      let {
        profile: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, Yh.D)();
      let kh = xh("homePage:profileUnknown");
      if (Bh.lastOnline) {
        const hh = (0, Yh.p)(Vh.code, "homePage:profileTimeAgo");
        kh = xh("homePage:profileTimeAgo", {
          time: (0, Ob.R)(hh, Bh.lastOnline, Date.now())
        })
      }
      let Oh = xh("homePage:profileUnknown");
      Bh.accountCreatedAt && (Oh = new Date(Bh.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const vh = null !== (bh = Bh.matchesPlayed) && void 0 !== bh ? bh : 0;
      return (0, ph.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Bh.timePlayedHidden && (0, ph.jsx)(Xb, {
          tone: "indigo",
          icon: "hourglass",
          label: xh("homePage:profileTimePlayed"),
          value: (0, Kb.e)(Bh.totalPlayMinutes)
        }), (0, ph.jsx)(Xb, {
          tone: "teal",
          icon: "wifi",
          label: xh("homePage:profileLastOnline"),
          value: kh
        }), (0, ph.jsx)(Xb, {
          tone: "pink",
          icon: "calendar",
          label: xh("homePage:profileJoined"),
          value: Oh
        }), vh > 0 && (0, ph.jsx)(Xb, {
          tone: "orange",
          icon: "swords",
          label: xh("homePage:profileMatchesPlayed"),
          value: vh.toLocaleString()
        })]
      })
    }
    var wb = Bh(6975);

    function lb(hh) {
      let {
        releasedGames: bh
      } = hh;
      const {
        t: Bh
      } = (0, Yh.D)();
      return (0, ph.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, ph.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Bh("homePage:profileReleasedGames")
        }), 0 === bh.length && (0, ph.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Bh("homePage:profileNoReleasedGames")
        }), bh.length > 0 && (0, ph.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: bh.map((hh => (0, ph.jsx)(wb.g, {
            source: {
              type: "preview",
              preview: hh
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, hh.schematicId)))
        })]
      })
    }
    var Cb = Bh(39477),
      ib = Bh(7443);
    var Yb = Bh(5858),
      Qb = Bh(1815),
      Lb = Bh(7518),
      pb = Bh(7521);

    function db(hh, bh, Bh) {
      const xh = [];
      for (let Vh = Bh - (0, ib.q)(Bh); Vh + ib.b > bh; Vh -= ib.b) {
        const kh = [];
        for (let xh = Vh; xh < Vh + ib.b; xh++) kh.push(xh < bh || xh > Bh ? null : {
          day: xh,
          played: hh.has(xh)
        });
        xh.push({
          start: Vh,
          days: kh
        })
      }
      return xh
    }
    const Ib = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Jb(hh) {
      return hh instanceof HTMLElement && void 0 !== hh.dataset.day ? {
        element: hh,
        day: Number(hh.dataset.day)
      } : null
    }
    const Sb = (0, xh.memo)((function(hh) {
        var bh, Bh, Vh, kh;
        let {
          playDays: Oh,
          hidden: vh,
          extraPlayedDay: Zh,
          visibility: Rh,
          onVisibilityChange: nh,
          userContext: oh,
          ownStreak: Wh,
          streakSaveWaitMs: Th,
          lastInGameDays: Hh,
          onStreakSaved: th
        } = hh;
        const {
          t: fh,
          selectedLanguage: Xh
        } = (0, Yh.D)(), [Kh, mh] = (0, xh.useState)("last12Months"), [wh, lh] = (0, xh.useState)(null), [Ch, Qh] = (0, xh.useState)(null), {
          played: Lh,
          lastDay: dh
        } = (0, xh.useMemo)((() => {
          const hh = new Set((0, ib.o)(Oh));
          return null !== Zh && hh.add(Zh), {
            played: hh,
            lastDay: Math.max((0, ib.n)(), ...hh)
          }
        }), [Oh, Zh]), Ih = (0, xh.useMemo)((() => new Set(null === Wh || void 0 === Wh ? void 0 : Wh.savedPlayDays)), [null === Wh || void 0 === Wh ? void 0 : Wh.savedPlayDays]), Sh = (0, xh.useMemo)((() => new Set(null === Wh || void 0 === Wh ? void 0 : Wh.frozenPlayDays)), [null === Wh || void 0 === Wh ? void 0 : Wh.frozenPlayDays]), ah = null !== (bh = null === Wh || void 0 === Wh ? void 0 : Wh.streakSavePrice) && void 0 !== bh ? bh : null, Nh = null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.streakFreezePrice) && void 0 !== Bh ? Bh : null, gh = null !== ah, Fh = (0, xh.useMemo)((() => {
          if (!gh) return null;
          const hh = function(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let xh = bh - 1; xh >= bh - Bh; xh--)
              if (!hh.has(xh)) return hh.has(xh - 1) ? xh : null;
            return null
          }(new Set((0, ib.o)(Oh)), dh);
          return null !== hh && null !== Hh && hh >= Hh.first && hh <= Hh.last ? null : hh
        }), [gh, Oh, dh, Hh]), sh = null !== Fh || null !== Nh, [qh, zh] = (0, xh.useState)(0), ch = (0, xh.useMemo)((() => {
          var hh;
          const bh = null === Hh ? null : null !== (hh = Hh.endedAt) && void 0 !== hh ? hh : Date.now(),
            Bh = Math.max(Date.now() + Th, null === bh ? 0 : bh + 3e5);
          return Bh > Date.now() ? Bh : null
        }), [Th, Hh, Oh, qh]);
        (0, xh.useEffect)((() => {
          if (null === ch || !sh) return;
          const hh = setTimeout((() => {
            th().finally((() => {
              zh((hh => hh + 1))
            }))
          }), ch - Date.now());
          return () => {
            clearTimeout(hh)
          }
        }), [ch, sh, th]);
        const Dh = (0, xh.useCallback)(((hh, bh) => {
            Qh(null === hh ? null : {
              refusal: hh,
              day: bh
            })
          }), []),
          [jh, eh] = (0, xh.useState)(null),
          Gh = null === Ch || null === Fh || Ch.day !== Fh && "dayChanged" !== Ch.refusal || "inGame" === Ch.refusal && null === ch ? null : Ch.refusal,
          yh = (0, ib.s)(dh),
          {
            weeks: Ph,
            daysPlayed: rh,
            streak: Uh
          } = (0, xh.useMemo)((() => {
            const {
              first: hh,
              last: bh
            } = (0, ib.j)(Kh, dh);
            let Bh = 0;
            for (const xh of Lh) xh >= hh && xh <= bh && !Sh.has(xh) && Bh++;
            return {
              weeks: db(Lh, hh, bh),
              daysPlayed: Bh,
              streak: (0, ib.h)(Lh, dh)
            }
          }), [Lh, dh, Kh, Sh]),
          Ah = (0, xh.useMemo)((() => {
            const hh = [{
              value: "last12Months",
              label: fh("homePage:profileDaysPlayedLast12Months")
            }];
            for (let bh = yh; bh >= ib.d; bh--) hh.push({
              value: String(bh),
              label: String(bh)
            });
            return hh
          }), [yh, fh]),
          Mh = (0, xh.useMemo)((() => new Intl.DateTimeFormat(Xh.code, {
            month: "short",
            timeZone: "UTC"
          })), [Xh.code]),
          uh = (0, xh.useMemo)((() => ib.t.map((hh => ({
            value: hh,
            label: fh(Ib[hh])
          })))), [fh]),
          hb = (0, xh.useCallback)((hh => {
            if ("mouse" !== hh.pointerType) return;
            const bh = Jb(hh.target),
              Bh = hh.target === hh.currentTarget || hh.target instanceof HTMLElement && hh.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === bh && Bh || lh(bh)
          }), []),
          bb = (0, xh.useCallback)((hh => {
            "mouse" === hh.pointerType && lh(null)
          }), []),
          Bb = (0, xh.useCallback)((hh => {
            lh(Jb(hh.target))
          }), []),
          xb = (0, xh.useCallback)((() => {
            lh(null)
          }), []);
        return (0, ph.jsxs)(Eh.c, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [vh && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: fh("homePage:profileDaysPlayed")
            }), (0, ph.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: fh("homePage:profileDaysPlayedHidden")
            })]
          }), !vh && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, ph.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === rh ? fh("homePage:profileDaysPlayedCountOne") : fh("homePage:profileDaysPlayedCount", {
                  count: rh.toLocaleString(Xh.code)
                })
              }), Uh > 0 && (0, ph.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: fh("homePage:profileDaysPlayedStreak", {
                  count: Uh.toLocaleString(Xh.code)
                })
              }), (null !== ah || null !== Nh) && (0, ph.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Fh && null !== ah && (0, ph.jsx)(pb.b, {
                  day: Fh,
                  today: dh,
                  played: Lh,
                  price: ah,
                  disabled: null !== ch,
                  userContext: oh,
                  onSaved: th,
                  onError: Dh
                }), null !== Nh && (0, ph.jsx)(Jh.b, {
                  held: null !== (Vh = null === Wh || void 0 === Wh ? void 0 : Wh.streakFreezes) && void 0 !== Vh ? Vh : 0,
                  price: Nh,
                  disabled: null !== ch,
                  userContext: oh,
                  onBought: th,
                  onError: eh
                })]
              }), (0, ph.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, ph.jsx)(Yb.e, {
                  options: Ah,
                  value: null !== (kh = Ah.find((hh => hh.value === String(Kh)))) && void 0 !== kh ? kh : Ah[0],
                  onChange: hh => {
                    lh(null), mh("last12Months" === hh.value ? "last12Months" : Number(hh.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Rh && (0, ph.jsx)(Yb.e, {
                  options: uh,
                  value: Rh,
                  label: fh("homePage:profileVisibility"),
                  onChange: hh => {
                    hh.value !== Rh && nh(hh.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, ph.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: hb,
              onPointerLeave: bb,
              onClick: Bb,
              children: Ph.map((hh => {
                let {
                  start: bh,
                  days: Bh
                } = hh;
                const xh = function(hh) {
                  for (const bh of hh)
                    if (null !== bh && 1 === new Date(bh.day * Ob.g).getUTCDate()) return bh.day;
                  return null
                }(Bh);
                return (0, ph.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, ph.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === xh ? null : Mh.format(xh * Ob.g)
                  }), Bh.map(((hh, bh) => (0, ph.jsx)("div", {
                    className: ih()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === hh || void 0 === hh ? void 0 : hh.played,
                      PlayerProfilePlayGraphSaved: null !== hh && Ih.has(hh.day),
                      PlayerProfilePlayGraphFrozen: null !== hh && Sh.has(hh.day),
                      PlayerProfilePlayGraphOutside: null === hh,
                      PlayerProfilePlayGraphShown: null !== hh && hh.day === (null === wh || void 0 === wh ? void 0 : wh.day)
                    }),
                    "data-day": null === hh ? void 0 : hh.day
                  }, bh)))]
                }, bh)
              }))
            }), null !== wh && (0, ph.jsx)(Qb.i, {
              reference: wh.element,
              placement: "top",
              className: "",
              onPressOutside: xb,
              children: Sh.has(wh.day) ? fh("streakSave:frozenDay", {
                day: (0, Lb.b)(Xh.code, wh.day)
              }) : Ih.has(wh.day) ? fh("streakSave:savedDay", {
                day: (0, Lb.b)(Xh.code, wh.day)
              }) : (0, Lb.b)(Xh.code, wh.day)
            }), null !== Gh && (0, ph.jsx)(pb.d, {
              refusal: Gh
            }), null === Gh && null !== jh && (0, ph.jsx)(pb.d, {
              refusal: jh
            }), null === Gh && null === jh && sh && null !== ch && (0, ph.jsx)(pb.g, {})]
          })]
        })
      })),
      ab = {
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
      Nb = (Object.keys(ab), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function gb(hh) {
      if ("string" !== typeof hh) return null;
      const bh = hh.indexOf(":"),
        Bh = hh.slice(0, bh),
        xh = hh.slice(bh + 1);
      return bh <= 0 || ! function(hh) {
        return "string" === typeof hh && Object.prototype.hasOwnProperty.call(ab, hh)
      }(Bh) || ! function(hh) {
        return "string" === typeof hh && Nb.test(hh)
      }(xh) ? null : {
        family: Bh,
        month: xh
      }
    }

    function Fb(hh) {
      return null !== gb(hh)
    }

    function sb(hh) {
      return ab[gb(hh).family]
    }

    function qb(hh) {
      const [bh, Bh] = hh.split("-").map(Number);
      return Date.UTC(bh, Bh - 1, 1)
    }
    var zb = Bh(1804),
      cb = Bh(5575),
      Db = Bh(1569);
    const jb = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function eb() {
      const {
        t: hh,
        selectedLanguage: bh
      } = (0, Yh.D)(), Bh = (0, xh.useMemo)((() => new Intl.DateTimeFormat(bh.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [bh.code]);
      return bh => {
        const {
          month: xh
        } = gb(bh);
        return hh(sb(bh).nameKey, {
          month: Bh.format(qb(xh))
        })
      }
    }

    function Gb(hh) {
      var bh;
      let {
        profileTags: Bh
      } = hh;
      const {
        t: xh
      } = (0, Yh.D)(), Vh = eb(), kh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.tags.filter(Fb)) && void 0 !== bh ? bh : [];
      return Bh && 0 !== kh.length ? (0, ph.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, ph.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: xh("homePage:profileTagsTitle")
        }), (0, ph.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: kh.map((hh => {
            const bh = Vh(hh);
            return (0, ph.jsx)("button", {
              type: "button",
              className: ih()("PlayerProfileTag", jb[sb(hh).rarity]),
              onClick: () => {
                var bh;
                zb.NotificationProvider.showCustomPopup({
                  body: (0, ph.jsx)(Pb, {
                    tag: hh,
                    holders: Bh.holders[hh],
                    detail: null === (bh = Bh.details) || void 0 === bh ? void 0 : bh[hh]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: bh
            }, hh)
          }))
        })]
      }) : null
    }
    const yb = {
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

    function Pb(hh) {
      let {
        tag: bh,
        holders: Bh,
        detail: xh
      } = hh;
      const {
        t: Vh
      } = (0, Yh.D)(), kh = eb(), {
        rarity: Oh,
        descriptionKey: vh
      } = sb(bh), Zh = function(hh) {
        const {
          t: bh
        } = (0, Yh.D)();
        if (!hh) return null;
        const Bh = [];
        void 0 !== hh.place && Bh.push(bh("homePage:profileTagDetailPlace", {
          place: hh.place
        }));
        const xh = void 0 !== hh.team ? yb[hh.team] : void 0;
        return xh && (Bh.push(bh(xh.team)), void 0 !== hh.teamWon && Bh.push(bh(hh.teamWon ? xh.won : xh.lost))), Bh.length > 0 ? Bh.join(" \xb7 ") : null
      }(xh);
      let Rh = null;
      return 1 === Bh ? Rh = Vh("homePage:profileTagOnlyHolder") : void 0 !== Bh && (Rh = Vh("homePage:profileTagHolders", {
        count: Bh
      })), (0, ph.jsxs)("div", {
        className: ih()("PlayerProfileTagDetail", jb[Oh]),
        children: [(0, ph.jsxs)(Db.e, {
          children: [(0, ph.jsx)(cb.b, {
            tier: Oh,
            className: "PlayerProfileTagDetailRarity"
          }), (0, ph.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: kh(bh)
          })]
        }), (0, ph.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, ph.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: Vh(vh)
          }), null !== Zh && (0, ph.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: Zh
          }), null !== Rh && (0, ph.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: Rh
          })]
        })]
      })
    }
    var rb = Bh(10642),
      Ub = Bh(10755);

    function Ab(hh) {
      let {
        name: bh,
        isOwnProfile: Bh,
        source: xh,
        goTo: Vh,
        openFullList: kh,
        openOverlay: Oh = rb.g
      } = hh;
      const {
        t: vh
      } = (0, Yh.D)();
      return (0, ph.jsx)(Ub.h, {
        className: "PlayerProfileMatchHistory",
        title: vh("matchHistory:title"),
        texts: (0, rb.e)(vh, bh, Bh),
        source: xh,
        onOpen: hh => {
          Oh({
            name: bh,
            isOwnProfile: Bh,
            source: xh,
            start: {
              kind: "match",
              entry: hh
            },
            goTo: Vh
          })
        },
        onSeeMore: kh,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Mb = Bh(7789),
      Eb = Bh(10773),
      ub = Bh(10782),
      hB = Bh(10738),
      bB = Bh(10622);
    const BB = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      xB = ib.t;
    var VB = Bh(7166),
      kB = Bh(5662);
    const OB = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      vB = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      ZB = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      RB = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function nB(hh) {
      let {
        labelKey: bh,
        noteKey: Bh,
        values: xh,
        valueLabelKeys: Vh,
        value: kh,
        onChange: Oh,
        className: vh
      } = hh;
      const {
        t: Zh
      } = (0, Yh.D)();
      return (0, ph.jsxs)("div", {
        className: void 0 === vh ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${vh}`,
        children: [(0, ph.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Zh(bh)
        }), void 0 !== Bh && (0, ph.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Zh(Bh)
        }), (0, ph.jsx)(kB.d, {
          options: xh.map((hh => ({
            value: hh,
            label: Zh(Vh[hh])
          }))),
          value: kh,
          onChange: Oh,
          ariaLabel: Zh(bh)
        })]
      })
    }

    function oB(hh) {
      let {
        privacy: bh,
        setPrivacy: Bh
      } = hh;
      const {
        t: xh
      } = (0, Yh.D)();
      return (0, ph.jsxs)(ph.Fragment, {
        children: [(0, ph.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, ph.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: xh("friendsFeed:privacyTitle")
          }), (0, ph.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: xh("friendsFeed:privacySubtitle")
          })]
        }), (0, ph.jsx)(nB, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: bB.f,
          valueLabelKeys: ZB,
          value: bh.ffPlays,
          onChange: hh => {
            Bh("ffPlays", hh)
          }
        }), (0, ph.jsx)(nB, {
          labelKey: "friendsFeed:privacyStreaks",
          values: bB.j,
          valueLabelKeys: RB,
          value: bh.ffStreaks,
          onChange: hh => {
            Bh("ffStreaks", hh)
          }
        })]
      })
    }

    function WB(hh) {
      var bh;
      let {
        privacy: Bh,
        setVisibility: xh,
        setFeedPrivacy: Vh
      } = hh;
      const {
        t: kh
      } = (0, Yh.D)(), Oh = (0, VB.g)(Bh), vh = null === Oh || void 0 === Oh ? void 0 : Oh.profile, Zh = null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.feed) && void 0 !== bh ? bh : null;
      return (0, ph.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, ph.jsx)(Db.e, {
          children: kh("homePage:profilePrivacy")
        }), (0, ph.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [BB.map((hh => {
            var bh;
            return (0, ph.jsx)(nB, {
              labelKey: OB[hh],
              noteKey: vB[hh],
              values: xB,
              valueLabelKeys: Ib,
              value: null !== (bh = null === vh || void 0 === vh ? void 0 : vh[hh]) && void 0 !== bh ? bh : null,
              onChange: bh => {
                xh(hh, bh)
              }
            }, hh)
          })), Zh && (0, ph.jsx)(oB, {
            privacy: Zh,
            setPrivacy: Vh
          })]
        })]
      })
    }

    function TB(hh) {
      let {
        privacy: bh,
        setVisibility: Bh,
        feedPrivacy: Vh,
        setFeedPrivacy: kh
      } = hh;
      const {
        t: Oh
      } = (0, Yh.D)(), vh = (0, xh.useMemo)((() => new VB.c), []);
      (0, xh.useEffect)((() => {
        vh.set({
          profile: bh,
          feed: Vh
        })
      }), [vh, bh, Vh]);
      const Zh = (0, xh.useRef)(Bh);
      Zh.current = Bh;
      const Rh = (0, xh.useRef)(kh);
      Rh.current = kh;
      const nh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => () => {
        var hh;
        null === (hh = nh.current) || void 0 === hh || hh.tearDownNotification()
      }), []), (0, ph.jsxs)(Eh.c, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var hh;
          null === (hh = nh.current) || void 0 === hh || hh.tearDownNotification(), nh.current = zb.NotificationProvider.showCustomPopup({
            body: (0, ph.jsx)(WB, {
              privacy: vh,
              setVisibility: (hh, bh) => {
                Zh.current(hh, bh)
              },
              setFeedPrivacy: (hh, bh) => {
                Rh.current(hh, bh)
              }
            })
          })
        },
        children: [(0, ph.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, ph.jsx)(Qh.b, {
            name: "lock"
          })
        }), (0, ph.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, ph.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Oh("homePage:profilePrivacy")
          }), (0, ph.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Oh("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, ph.jsx)(Qh.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const HB = (0, xh.lazy)(gh.b),
      tB = 2e3;

    function fB(hh) {
      var bh, Bh, Vh;
      let {
        profile: kh,
        isOwnProfile: Oh,
        userContext: vh,
        loginMode: Zh,
        ownPrivacy: {
          privacy: Rh,
          setVisibility: nh
        },
        friendsFeed: oh,
        ownAchievementsPlayer: Wh,
        refetchProfile: Th,
        matchHistorySource: Hh
      } = hh;
      const th = (0, Rb.useNavigatePreserveSearch)(),
        Xh = (0, xh.useCallback)((hh => {
          nh("playDays", hh)
        }), [nh]),
        Kh = (0, Eb.e)(Oh, kh ? (0, hB.L)(kh) : null),
        mh = kh && (null !== (bh = kh.urlId) && void 0 !== bh ? bh : kh.player.name.toLowerCase()),
        [wh, lh] = (0, xh.useState)(null),
        Ch = (0, xh.useCallback)((() => {
          lh(mh)
        }), [mh]);
      if ((0, xh.useEffect)((() => {
          if (null === mh) return;
          const hh = setTimeout((() => {
            lh(mh)
          }), tB);
          return () => {
            clearTimeout(hh)
          }
        }), [mh]), !kh) return null !== wh && lh(null), (0, ph.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, ph.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, ph.jsx)(fh.c, {})
        })
      });
      const ih = Oh && vh.playerHasRank("youtuber"),
        Yh = null === vb || void 0 === vb ? void 0 : vb.Loader,
        Qh = !Yh || wh === mh,
        Lh = Kh.clips,
        dh = (0, Mb.j)({
          urlId: kh.urlId,
          name: kh.player.name
        });
      return (0, ph.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Zh && (0, ph.jsx)(uh, {
          mode: "prominent"
        }), (0, ph.jsx)(mb, {
          profile: kh
        }), (0, ph.jsx)(Gb, {
          profileTags: kh.profileTags
        }), Oh && (0, ph.jsx)(fb, {}), void 0 !== kh.playDays && (0, ph.jsx)(Sb, {
          playDays: kh.playDays,
          hidden: !0 === kh.playDaysHidden,
          extraPlayedDay: Oh && void 0 !== kh.playDaysVisibility ? (0, Zb.d)(kh.player.name) : null,
          visibility: null !== (Bh = null === Rh || void 0 === Rh ? void 0 : Rh.playDays) && void 0 !== Bh ? Bh : null,
          onVisibilityChange: Xh,
          userContext: vh,
          ownStreak: Oh ? kh : null,
          streakSaveWaitMs: Oh && null !== (Vh = kh.streakSaveWaitMs) && void 0 !== Vh ? Vh : 0,
          lastInGameDays: Oh ? (0, Zb.c)(kh.player.name) : null,
          onStreakSaved: Th
        }, kh.player.name), null !== Hh && (0, ph.jsx)(Ab, {
          name: kh.player.name,
          isOwnProfile: Oh,
          source: Hh,
          goTo: th,
          openFullList: () => {
            const hh = (0, Mb.e)({
              urlId: kh.urlId,
              name: kh.player.name
            });
            null === hh ? (0, rb.g)({
              name: kh.player.name,
              isOwnProfile: Oh,
              source: Hh,
              start: {
                kind: "list"
              },
              goTo: th
            }) : th(hh)
          }
        }, `matchHistory:${mh}`), null !== Lh && (0, ph.jsx)(ub.d, {
          clips: Lh,
          saver: Kh.saver,
          goTo: th,
          openFullList: null === dh ? null : () => {
            th(dh)
          }
        }, `savedMatches:${kh.player.name}:${String(Kh.sample)}`), Yh && (0, ph.jsx)(xh.Suspense, {
          fallback: null,
          children: (0, ph.jsx)(Yh, {
            player: Oh ? Wh : kh.player,
            isOwnProfile: Oh,
            onSettled: Ch
          }, mh)
        }), Qh && (0, ph.jsxs)(ph.Fragment, {
          children: [(kh.socialLinks.length > 0 || ih) && (0, ph.jsx)(Cb.c, {
            socialLinks: kh.socialLinks,
            editable: ih,
            userContext: vh,
            onLinksUpdated: Th
          }), (0, ph.jsx)(lb, {
            releasedGames: kh.releasedGames
          }), oh.feed && (0, ph.jsx)(xh.Suspense, {
            fallback: null,
            children: (0, ph.jsx)(HB, {
              feed: oh.feed
            })
          }), ("quiet" === Zh || "quietSignOutOnly" === Zh) && (0, ph.jsx)(uh, {
            mode: Zh
          }), Oh && void 0 !== kh.privacy && null !== Rh && (0, ph.jsx)(TB, {
            privacy: Rh,
            setVisibility: nh,
            feedPrivacy: oh.privacy,
            setFeedPrivacy: oh.setPrivacy
          })]
        })]
      })
    }
    var XB = Bh(3800),
      KB = Bh(66);

    function mB() {
      var hh, bh, Bh, Ch;
      const Yh = (0, Rh.v)(),
        {
          playerName: Qh,
          playerUrlName: Lh
        } = (0, Vh.t)(),
        Sh = (0, Vh.q)(),
        ch = (0, kh.d)(Sh.pathname),
        jh = ch && ("urlId" in ch ? `urlId:${ch.urlId}` : `name:${ch.lowerCaseName}`),
        eh = (0, xh.useRef)(jh);
      eh.current = jh;
      const {
        userContext: Gh,
        isUserContextUpdating: yh
      } = (0, Th.e)(), Ph = (0, xh.useRef)(null), Ah = (0, xh.useRef)(null), Mh = (0, xh.useRef)(null), Eh = (0, xh.useRef)(!1), uh = (0, xh.useRef)(null), [hb, bb] = (0, xh.useState)((() => {
        const hh = ch && Kh.d.peek(Gh, ch);
        return hh ? {
          status: "loaded",
          profile: hh,
          playerKey: jh
        } : {
          status: "loading"
        }
      })), [Bb, xb] = (0, xh.useState)(0);
      (0, xh.useEffect)(Xh.f, []), (0, Wh.e)();
      const Zb = (0, mh.o)(),
        {
          isOwnPath: nb,
          ownNamePlayer: ob,
          ownAchievementsPlayer: Wb
        } = function(hh, bh, Bh) {
          var Vh;
          const kh = bh.getPlayerName(),
            Oh = !Bh && null !== hh && "lowerCaseName" in hh && "" !== kh && hh.lowerCaseName === kh.toLowerCase(),
            vh = (0, xh.useMemo)((() => ({
              name: kh
            })), [kh]);
          (0, xh.useEffect)((() => {
            Oh && (null === vb || void 0 === vb || vb.prefetch(bh, vh))
          }), [Oh, bh]);
          const Zh = null !== (Vh = bh.getPlayerCosmetics().nameColour) && void 0 !== Vh ? Vh : kb.b,
            Rh = (0, xh.useMemo)((() => {
              const hh = bh.getPlayerRanks();
              return {
                name: kh,
                ranks: hh,
                nameColour: (0, Ob.Mb)(hh, Zh)
              }
            }), [bh, kh, Zh]);
          return {
            isOwnPath: Oh,
            ownNamePlayer: Rh,
            ownAchievementsPlayer: vh
          }
        }(ch, Gh, yh),
        [Tb] = (0, xh.useState)("loading" === hb.status && !nb);
      (0, xh.useEffect)((() => {
        var hh, bh;
        if (yh) return;
        if (!ch) return void bb({
          status: "notFound",
          playerKey: jh
        });
        const Bh = "urlId" in ch && (null === (hh = Ah.current) || void 0 === hh ? void 0 : hh.urlId) === ch.urlId && Mh.current === Gh;
        if (Bh && Eh.current) return;
        const xh = Bh ? null : Kh.d.peek(Gh, ch);
        let Vh = !1;
        const kh = hh => "loaded" === hh.status && (hh.playerKey === jh || "urlId" in ch && hh.profile.urlId === ch.urlId);
        xh ? (Mh.current = Gh, Eh.current = !1, bb({
          status: "loaded",
          profile: xh,
          playerKey: jh
        }), Kh.d.invalidate(ch)) : bb((hh => kh(hh) ? hh : {
          status: "loading"
        }));
        return (null !== (bh = (0, Zh.m)(Gh, ch)) && void 0 !== bh ? bh : (0, vh.e)(Gh, ch)).then((hh => {
          Vh || ("loaded" === hh.status && (Mh.current = Gh, Eh.current = !0), bb((bh => "failed" === hh.status && kh(bh) ? bh : {
            ...hh,
            playerKey: jh
          })))
        })), () => {
          Vh = !0
        }
      }), [yh, jh, Gh, Bb]);
      const Hb = "loading" === hb.status || hb.playerKey === jh || "loaded" === hb.status && !!ch && "urlId" in ch && hb.profile.urlId === ch.urlId ? hb : {
          status: "loading"
        },
        tb = "loaded" === Hb.status ? Hb.profile : null,
        fb = "loading" === Hb.status ? null : (0, vh.c)(Hb),
        Xb = null !== tb && void 0 !== tb && tb.urlId ? (0, kh.e)({
          urlId: tb.urlId,
          name: tb.player.name
        }) : null;
      (0, nh.e)(Xb);
      const Kb = null !== tb && void 0 !== tb && tb.player.cosmetics.profileEffect ? lh.d[tb.player.cosmetics.profileEffect] : void 0,
        mb = null !== tb && !yh && Gh.getPlayerName().toLowerCase() === tb.player.name.toLowerCase(),
        wb = (0, Fh.b)(null === tb || void 0 === tb ? void 0 : tb.player.name),
        lb = mb || nb;
      Ah.current = tb;
      const Cb = (0, xh.useCallback)((() => {
          if (!ch) return Promise.resolve(!1);
          Kh.d.invalidate(ch);
          const hh = Kh.d.get(Gh, ch).then((bh => {
            const Bh = uh.current;
            return Bh && Bh !== hh ? Bh : eh.current === jh && (Eh.current = !0, bb({
              status: "loaded",
              profile: bh,
              playerKey: jh
            }), !0)
          })).catch((bh => {
            console.error("Failed to refresh user profile", bh);
            const Bh = uh.current;
            return !(!Bh || Bh === hh) && Bh
          }));
          return uh.current = hh, hh
        }), [jh, Gh]),
        ib = (0, xh.useMemo)((() => function(hh) {
          return null !== hh && void 0 !== hh && hh.privacy ? hh.privacy : void 0 === (null === hh || void 0 === hh ? void 0 : hh.playDaysVisibility) ? null : {
            playDays: hh.playDaysVisibility
          }
        }(tb)), [tb]),
        Yb = (0, gh.g)(Gh, lb ? gh.e : wb && null !== (hh = null === tb || void 0 === tb ? void 0 : tb.urlId) && void 0 !== hh ? hh : null),
        Qb = Yb.refetch,
        Lb = (0, xh.useCallback)((hh => ("playDays" !== hh && "timePlayed" !== hh || Qb(), Cb())), [Cb, Qb]),
        pb = function(hh, bh, Bh, Vh) {
          const {
            picks: kh,
            setPick: Oh
          } = (0, ah.b)(hh, bh, Nh, Vh, "Failed to set profile visibility");
          return {
            privacy: (0, xh.useMemo)((() => null === Bh ? null : {
              ...Bh,
              ...kh
            }), [Bh, kh]),
            setVisibility: Oh
          }
        }(Gh, null !== (bh = null === tb || void 0 === tb ? void 0 : tb.player.name) && void 0 !== bh ? bh : null, ib, Lb),
        db = function(hh) {
          const {
            userContext: bh,
            isUserContextUpdating: Bh
          } = (0, Th.e)(), xh = (0, Uh.j)({
            enabled: hh && !Bh
          });
          return hh && null !== xh ? bh.isLoggedIn() ? xh.length > 0 ? "quiet" : qh.featureFlags.useLogin ? "quietSignOutOnly" : null : xh.length > 0 ? "prominent" : null : null
        }(lb),
        {
          isEditingName: Ib,
          startEditingName: Jb,
          stopEditingName: Sb,
          onOwnNameChanged: ab
        } = function(hh, bh, Bh, Vh) {
          const Oh = (0, Rb.useNavigatePreserveSearch)(),
            [vh, Zh] = (0, xh.useState)(!1),
            Rh = (0, xh.useRef)(null);
          return (0, xh.useEffect)((() => {
            Zh(!1)
          }), [hh]), {
            isEditingName: vh,
            startEditingName: (0, xh.useCallback)((hh => {
              Rh.current = hh, Zh(!0)
            }), []),
            stopEditingName: (0, xh.useCallback)((() => {
              Zh(!1)
            }), []),
            onOwnNameChanged: (0, xh.useCallback)((hh => {
              var xh;
              const vh = Rh.current;
              Rh.current = null;
              const nh = null !== vh && (null === (xh = bh.current) || void 0 === xh ? void 0 : xh.player.name) === vh.player.name && bh.current.urlId === vh.urlId;
              (0, KB.unstable_batchedUpdates)((() => {
                Zh(!1), nh && vh.urlId && Bh((bh => "loaded" !== bh.status || bh.profile.urlId !== vh.urlId ? bh : {
                  ...bh,
                  profile: {
                    ...bh.profile,
                    player: {
                      ...bh.profile.player,
                      name: hh
                    }
                  }
                }))
              })), nh && (vh.urlId ? Vh() : Oh((0, kh.e)({
                name: hh
              }), {
                replace: !0
              }))
            }), [Vh, bh, Bh])
          }
        }(jh, Ah, bb, Cb);
      ! function(hh, bh, Bh, Vh, Oh) {
        const vh = (0, Rb.useNavigatePreserveSearch)(),
          Zh = (0, xh.useRef)(null);
        (0, xh.useEffect)((() => {
          if (Oh || !hh) return;
          if (bh) return void(Zh.current = {
            playerKey: Bh,
            userContext: Vh
          });
          const xh = Zh.current;
          if (Zh.current = null, (null === xh || void 0 === xh ? void 0 : xh.playerKey) !== Bh || xh.userContext === Vh) return;
          const Rh = Vh.getPlayerName();
          Rh ? vh((0, kh.e)({
            name: Rh
          }), {
            replace: !0
          }) : (0, Rb.navigateToHomePage)()
        }), [Oh, hh, bh, Bh, Vh])
      }(tb, mb, jh, Gh, yh), (0, zh.c)((() => {
        Ib ? Sb() : (0, wh.i)()
      }));
      const Nb = (0, xh.useRef)(!1);
      (0, xh.useEffect)((() => {
        Nb.current = (0, oh.f)(Sh.state) || Nb.current && (0, nh.d)(Sh.state)
      }), [Sh.key]);
      const gb = !(0, nh.b)(Xb, Sh.pathname);
      (0, xh.useEffect)((() => {
        Nb.current && tb && mb && gb && (Nb.current = !1, Jb(tb))
      }), [tb, mb, gb, jh, Jb]), (0, Jh.i)(mb ? tb : null, Gh, Cb);
      const Fb = (0, Ih.n)().version;
      (0, xh.useEffect)((() => {
        Fb > 0 && mb && Cb()
      }), [Fb]);
      const sb = "loading" === Hb.status && nb,
        qb = Gh.getPlayerCosmetics(),
        zb = (0, xh.useRef)(null);
      zb.current = sb ? qb : null;
      const cb = tb ? tb.player.cosmetics : qb,
        Db = function(hh, bh, Bh, Vh) {
          const kh = (0, xh.useCallback)((() => {
            var hh, xh, kh;
            const Oh = null !== (hh = null === (xh = bh.current) || void 0 === xh ? void 0 : xh.player.cosmetics) && void 0 !== hh ? hh : null === Vh || void 0 === Vh ? void 0 : Vh.current;
            return !(!Oh || null === (kh = Bh.current) || void 0 === kh || !kh.isReady()) && (Bh.current.setAllCosmetics(Oh), !0)
          }), [bh, Bh, Vh]);
          return (0, xh.useEffect)((() => {
            if (!hh) return;
            let bh, Bh = !1;
            const xh = () => {
              Bh || kh() || (bh = setTimeout(xh, 100))
            };
            return xh(), () => {
              Bh = !0, clearTimeout(bh)
            }
          }), [hh, kh]), kh
        }(tb, Ah, Ph, zb),
        jb = (0, XB.d)("matchHistory"),
        eb = (0, xh.useMemo)((() => ch && !yh ? (0, Eb.b)(Gh, ch, mb, jb) : null), [jh, Gh, yh, mb, jb]),
        Gb = Vb();
      return (0, ph.jsxs)("div", {
        className: ih()("PlayerProfile", Zb, {
          PlayerProfilePortrait: Yh,
          PlayerProfileShownAtOnce: !Tb
        }),
        children: [fb && (0, ph.jsx)(Oh.b, {
          meta: fb
        }), (0, ph.jsx)(wh.c, {
          effect: Kb && (0, ph.jsx)(Kb, {}),
          children: tb && !yh && !mb && qh.featureFlags.useSocialFeatures && (0, ph.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, ph.jsx)(sh.d, {
              playerName: tb.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === Hb.status && !sb && (0, ph.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, ph.jsx)(fh.c, {})
        }), ("notFound" === Hb.status || "failed" === Hb.status) && (0, ph.jsx)(dh, {
          status: Hb.status,
          shownName: null !== Lh && void 0 !== Lh ? Lh : Qh,
          onRetry: () => {
            xb((hh => hh + 1))
          }
        }), (tb || sb) && (0, ph.jsxs)("div", {
          className: ih()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== vb
          }),
          children: [(0, ph.jsxs)("div", {
            ref: Gb,
            className: "PlayerProfileLeft",
            children: [(mb || !tb) && (0, ph.jsx)(Dh, {
              player: null !== (Bh = null === tb || void 0 === tb ? void 0 : tb.player) && void 0 !== Bh ? Bh : ob,
              isEditing: null !== tb && Ib,
              onEdit: tb ? () => {
                Jb(tb)
              } : void 0,
              onClose: Sb,
              onRenamed: ab
            }), tb && !mb && (0, ph.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, ph.jsx)(Hh.c, {
                text: (0, th.m)(tb.player.ranks, tb.player.name, tb.player.nameColour),
                friendBadgeFor: wb ? tb.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, ph.jsx)("div", {
              className: ih()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Ch = cb.back) && void 0 !== Ch ? Ch : "back_none")
              }),
              children: (0, ph.jsx)(Xh.d, {
                ref: Ph,
                loadingOutfit: cb,
                onReady: () => {
                  Db()
                }
              })
            }), (mb || !tb) && (0, ph.jsx)(rh, {
              previewRef: Ph,
              isProfileLoading: !tb,
              isPageReady: null !== tb && gb,
              onClosed: () => {
                Cb()
              }
            })]
          }), (0, ph.jsx)(fB, {
            profile: tb,
            isOwnProfile: mb,
            userContext: Gh,
            loginMode: db,
            ownPrivacy: pb,
            friendsFeed: Yb,
            ownAchievementsPlayer: Wb,
            refetchProfile: Cb,
            matchHistorySource: eb
          })]
        })]
      })
    }
  },
  10782: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Th,
      h: () => th,
      l: () => Hh
    });
    Bh(10645);
    var xh = Bh(52),
      Vh = Bh(10764),
      kh = Bh(1467),
      Oh = Bh(1804),
      vh = Bh(1950),
      Zh = Bh(1924),
      Rh = Bh(1835),
      nh = Bh(10744),
      oh = Bh(10738),
      Wh = Bh(1364);

    function Th(hh) {
      let {
        clips: bh,
        saver: Bh,
        goTo: Oh,
        openFullList: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)(), [nh, oh] = (0, xh.useState)(!1), Th = Hh(bh);
      if (0 === Th.length) return null;
      const fh = Th.length > Vh.e && !nh;
      return (0, Wh.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, Wh.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Rh("matchHistory:savedMatches")
        }), (0, Wh.jsx)(th, {
          clips: fh ? Th.slice(0, Vh.e) : Th,
          saver: Bh,
          goTo: Oh
        }), fh && (0, Wh.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Zh ? oh(!0) : Zh()
          },
          ...(0, vh.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Rh("matchHistory:seeMore")
        })]
      })
    }

    function Hh(hh) {
      const {
        removed: bh
      } = (0, nh.n)();
      return hh.filter((hh => !bh.has(hh.key)))
    }

    function th(hh) {
      let {
        clips: bh,
        saver: Bh,
        goTo: Vh
      } = hh;
      const {
        t: Th,
        selectedLanguage: Hh
      } = (0, kh.D)(), [th, fh] = (0, xh.useState)(new Set), [Xh] = (0, xh.useState)(Date.now), Kh = (0, kh.p)(Hh.code, "homePage:profileTimeAgo");
      return (0, Wh.jsx)("div", {
        className: "MatchHistoryRows",
        children: bh.map((hh => {
          const bh = (0, oh.u)(hh.game);
          return (0, Wh.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, Wh.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Vh((0, oh.D)(hh.key, hh.game))
              },
              ...(0, vh.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: hh.game
              }),
              children: [(0, Wh.jsx)(Rh.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, Wh.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, Wh.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === bh ? hh.game : Th(bh)
                }), (0, Wh.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Th("homePage:profileTimeAgo", {
                    time: (0, oh.F)(Kh, hh.at, Xh)
                  })
                })]
              }), (0, Wh.jsx)("span", {
                className: "VisuallyHidden",
                children: Th("matchHistory:watch")
              })]
            }), null !== Bh && (0, Wh.jsx)(Zh.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: Th("matchHistory:removeSaved"),
              title: Th("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: th.has(hh.clipId),
              onClick: () => {
                !async function(hh, bh) {
                  const {
                    clipId: Bh
                  } = bh;
                  if (!0 !== await Oh.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  fh((hh => new Set([...hh, Bh])));
                  const xh = await hh.remove(Bh);
                  fh((hh => {
                    const bh = new Set(hh);
                    return bh.delete(Bh), bh
                  })), xh ? (0, nh.e)(bh.key) : Oh.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Bh, hh)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: hh.game
              },
              children: (0, Wh.jsx)(Rh.b, {
                name: "trash-can"
              })
            })]
          }, hh.clipId)
        }))
      })
    }
  },
  39477: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7587),
      Oh = Bh(1467),
      vh = Bh(1835),
      Zh = Bh(1924),
      Rh = Bh(1965),
      nh = Bh(1804),
      oh = Bh(5022),
      Wh = Bh(1546),
      Th = Bh(1364);
    const Hh = {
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

    function th(hh) {
      let {
        platform: bh
      } = hh;
      const Bh = "youtube" === bh;
      return (0, Th.jsxs)("span", {
        className: Vh()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Bh
        }),
        children: [Bh && (0, Th.jsx)(oh.c, {
          variant: "white"
        }), !Bh && (0, Th.jsx)(vh.b, {
          name: Hh[bh].icon,
          kit: "brands"
        })]
      })
    }

    function fh(hh) {
      let {
        platform: bh,
        link: Bh,
        editable: xh,
        userContext: Vh,
        onLinksUpdated: oh
      } = hh;
      const {
        t: fh
      } = (0, Oh.D)(), Xh = Hh[bh];
      if (!Bh && !xh) return null;

      function Kh() {
        var hh;
        if (!Vh || !oh) return;
        nh.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Xh.name
            }
          },
          prefixText: kh.s[bh],
          placeholderText: "playBloxd",
          initialValue: null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.handle) && void 0 !== hh ? hh : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Bh ? "general:remove" : void 0
        }).getResult().then((async hh => {
          if ("notificationTornDown" !== hh && null !== hh) try {
            "submit" === hh.type ? await Rh.c.setSocialLink(Vh, bh, hh.value) : await Rh.c.clearSocialLink(Vh, bh), oh()
          } catch (Bh) {
            console.error("Failed to update social link", Bh), nh.NotificationProvider.showAlertPopup({
              title: Bh.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Bh) {
        const hh = `@${Bh.handle}`;
        return (0, Th.jsxs)(Wh.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Xh.color
          },
          href: Bh.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Th.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Th.jsx)(th, {
              platform: bh
            }), (0, Th.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Th.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: hh
              })
            })]
          }), xh && (0, Th.jsx)(Wh.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Zh.ib)({
              stopPropagation: !0
            }),
            onClick: hh => {
              hh.stopPropagation(), hh.preventDefault(), Kh()
            },
            children: (0, Th.jsx)(vh.b, {
              name: "pen-to-square"
            })
          }), !xh && (0, Th.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Th.jsx)(vh.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Th.jsxs)(Wh.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Xh.color
        },
        ...(0, Zh.ib)(),
        onClick: () => {
          Kh()
        },
        children: [(0, Th.jsx)(th, {
          platform: bh
        }), (0, Th.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Th.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Xh.name
          }), (0, Th.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: fh("homePage:profileSocialLinkAdd")
          })]
        }), (0, Th.jsx)(Wh.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Th.jsx)(vh.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Xh(hh) {
      let {
        socialLinks: bh,
        editable: Bh = !1,
        userContext: xh,
        onLinksUpdated: Vh
      } = hh;
      if (!Bh && 0 === bh.length) return null;
      const Oh = new Map(bh.map((hh => [hh.platform, hh]))),
        vh = Bh ? kh.r : bh.map((hh => hh.platform));
      return (0, Th.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Th.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: vh.map((hh => (0, Th.jsx)(fh, {
            platform: hh,
            link: Oh.get(hh),
            editable: Bh,
            userContext: xh,
            onLinksUpdated: Vh
          }, hh)))
        })
      })
    }
  },
  10628: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => vh,
      g: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1965),
      kh = Bh(10637);

    function Oh() {
      return Bh.e(187).then((() => Bh(44313)))
    }
    const vh = "own";

    function Zh(hh, bh, Bh) {
      return Vh.c.setFriendsFeedPrivacy(hh, bh, Bh)
    }

    function Rh(hh, bh) {
      var Bh;
      const [Rh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(null), Th = (0, xh.useRef)({
        userContext: hh,
        target: bh
      });
      Th.current = {
        userContext: hh,
        target: bh
      };
      const Hh = (0, xh.useRef)(0),
        th = (0, xh.useCallback)(((hh, bh) => {
          const Bh = () => Th.current.userContext === hh && Th.current.target === bh;
          if (!Bh()) return Promise.resolve(!1);
          const xh = ++Hh.current;
          return Wh(null), Vh.c.getFriendsFeed(hh, bh === vh ? null : bh).then((Vh => {
            if (xh !== Hh.current || !Bh()) return !1;
            const kh = null === Vh.ffEntries ? null : {
              entries: Vh.ffEntries,
              players: Vh.ffPlayers,
              isOwn: bh === vh,
              viewerName: hh.getPlayerName(),
              fetchedAt: Date.now()
            };
            return nh({
              userContext: hh,
              target: bh,
              feed: kh,
              privacy: Vh.ffPrivacy
            }), Wh(null), !0
          }), (Vh => (console.error("Failed to get the friends feed", Vh), xh === Hh.current && Bh() && Wh({
            userContext: hh,
            target: bh
          }), !1)))
        }), []),
        fh = (0, xh.useCallback)((() => {
          Hh.current++
        }), []),
        Xh = (0, xh.useCallback)((() => null === bh ? Promise.resolve(!1) : th(hh, bh)), [hh, bh, th]),
        {
          picks: Kh,
          setPick: mh
        } = (0, kh.b)(hh, bh, Zh, Xh, "Failed to set friends feed privacy");
      (0, xh.useEffect)((() => {
        if (null !== bh) return Oh(), th(hh, bh), fh
      }), [hh, bh, th, fh]);
      const wh = (null === Rh || void 0 === Rh ? void 0 : Rh.target) === bh && Rh.userContext === hh ? Rh : null,
        lh = (0, xh.useMemo)((() => null !== wh && void 0 !== wh && wh.privacy ? {
          ...wh.privacy,
          ...Kh
        } : null), [wh, Kh]);
      let Ch = "waiting";
      return wh ? Ch = "answered" : (null === oh || void 0 === oh ? void 0 : oh.target) === bh && oh.userContext === hh && (Ch = "failed"), {
        feed: null !== (Bh = null === wh || void 0 === wh ? void 0 : wh.feed) && void 0 !== Bh ? Bh : null,
        privacy: lh,
        answer: Ch,
        setPrivacy: mh,
        refetch: Xh
      }
    }
  },
  10637: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(1804);

    function kh(hh, bh, Bh) {
      const xh = {
        ...hh
      };
      return xh[bh] = Bh, xh
    }

    function Oh(hh, bh, Bh, Oh, vh) {
      const [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(bh);
      nh !== bh && (oh(bh), Rh(null));
      const Wh = (0, xh.useRef)({}),
        Th = (0, xh.useRef)(0),
        Hh = (0, xh.useRef)(null),
        th = (0, xh.useRef)({}),
        fh = (0, xh.useRef)(!0);
      (0, xh.useEffect)((() => (fh.current = !0, () => {
        fh.current = !1
      })), []);
      const Xh = (0, xh.useCallback)(((hh, bh, Bh) => {
          Rh((xh => {
            const Vh = (null === xh || void 0 === xh ? void 0 : xh.userContext) === hh ? xh.bySection : {};
            return {
              userContext: hh,
              bySection: kh(Vh, bh, Bh)
            }
          }))
        }), []),
        Kh = (0, xh.useCallback)(((bh, xh) => {
          var Zh;
          const Rh = ++Th.current;
          Wh.current[bh] = Rh, Xh(hh, bh, xh);
          const nh = () => Wh.current[bh] === Rh;
          th.current[bh] = (null !== (Zh = th.current[bh]) && void 0 !== Zh ? Zh : Promise.resolve()).then((() => Bh(hh, bh, xh))).then((() => {
            var Bh;
            const Vh = (null === (Bh = Hh.current) || void 0 === Bh ? void 0 : Bh.userContext) === hh ? Hh.current.bySection : {};
            Hh.current = {
              userContext: hh,
              bySection: kh(Vh, bh, xh)
            }, nh() && Oh(bh)
          }), (Bh => {
            if (console.error(vh, bh, Bh), nh()) {
              if (fh.current) {
                Xh(hh, bh, (() => {
                  var Bh;
                  return (null === (Bh = Hh.current) || void 0 === Bh ? void 0 : Bh.userContext) === hh ? Hh.current.bySection[bh] : void 0
                })());
                const xh = null === Bh || void 0 === Bh ? void 0 : Bh.errorMessageForUser;
                Vh.NotificationProvider.showAlertPopup({
                  title: null !== xh && void 0 !== xh ? xh : "general:error",
                  confirmText: "general:ok"
                })
              }
              Oh(bh).then((Bh => {
                Bh && fh.current && nh() && Xh(hh, bh, void 0)
              }))
            }
          }))
        }), [hh, Bh, Oh, vh, Xh]);
      return {
        picks: (0, xh.useMemo)((() => {
          const bh = {},
            Bh = (null === Zh || void 0 === Zh ? void 0 : Zh.userContext) === hh ? Zh.bySection : {};
          for (const hh of Object.keys(Bh)) {
            const xh = Bh[hh];
            void 0 !== xh && (bh[hh] = xh)
          }
          return bh
        }), [Zh, hh]),
        setPick: Kh
      }
    }
  },
  39464: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => Oh
    });
    var xh = Bh(2639),
      Vh = Bh(1965);
    const kh = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(hh, bh) {
        hh !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = hh;
        for (const [xh, Vh] of bh) this.pending.set(xh, Vh);
        if (null !== this.timer) return;
        const Bh = this.lastSentAt + 1100 - Date.now();
        Bh <= 0 ? this.send(hh) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bh), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(hh) {
        const bh = Array.from(this.pending, (hh => {
          let [bh, Bh] = hh;
          return {
            RV: bh,
            nV: Bh
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bh = ++this.sends;
        for (const {
            RV: Vh
          }
          of bh) this.latestSend.set(Vh, Bh);
        const xh = hh => {
            for (const {
                RV: xh
              }
              of bh) this.latestSend.get(xh) === Bh && (hh ? this.unsaved.delete(xh) : this.unsaved.set(xh, Bh))
          },
          kh = this.heldWaiters;
        this.heldWaiters = [];
        const Oh = Vh.c.updateCosmetics(hh, bh).then((() => (xh(!0), !0)), (hh => (console.error("Failed to update cosmetics", hh), xh(!1), !1))),
          vh = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vh, Oh]).then((hh => {
          let [bh, Bh] = hh;
          return this.sendsInFlight--, bh && Bh
        })), this.inFlight.then((hh => {
          for (const bh of kh) bh(hh)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(hh) {
        return [...this.unsaved.values()].some((bh => bh > hh))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((hh => {
          this.heldWaiters.push(hh)
        }))
      }
    };

    function Oh() {
      const hh = kh.sendCount;
      return {
        whenSaved: async () => {
          const bh = await kh.whenSaved();
          return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
        }
      }
    }

    function vh(hh, bh) {
      for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
      if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
      else
        for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
          RV: Bh,
          nV: Vh
        })
    }
  },
  39456: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Kh,
      d: () => Rh,
      e: () => th,
      h: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(1535),
      kh = Bh(1473),
      Oh = Bh(1391),
      vh = Bh(2372);
    const Zh = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Rh(hh) {
      return Zh[hh]
    }

    function nh(hh) {
      return (0, vh.b)(hh) ? "outdated" : hh instanceof xh.d ? 429 === hh.httpCode ? "busy" : "server" : "offline"
    }

    function oh(hh, bh, Bh) {
      return (0, Oh.postJsonWithMetricsCookiesAndJsonResponse)(`${kh.clientSideServerUrls.indexUrl}${bh}`, Bh, {
        retries: 3
      }, hh.getMetricsCookies()).catch((hh => (console.error("Bad response from the server when trying to change name:", bh, hh), {
        outcome: "failed",
        failure: nh(hh)
      })))
    }

    function Wh(hh) {
      return "outcome" in hh && "failed" === hh.outcome
    }

    function Th(hh) {
      return console.error("Error when trying to get with new name from DB", hh), {
        outcome: "refused",
        message: hh
      }
    }
    async function Hh(hh) {
      const bh = await oh(hh, "/index/name/random", {});
      return Wh(bh) ? bh : "err" in bh ? Th(bh.err) : (hh.setPlayerName(bh.name), {
        outcome: "changed",
        name: bh.name
      })
    }
    async function th(hh, bh) {
      const Bh = await oh(hh, "/index/name/update", {
        name: bh
      });
      return Wh(Bh) ? Bh : "err" in Bh ? Th(Bh.err) : Bh.nameExists ? {
        outcome: "taken"
      } : (hh.setPlayerName(bh), {
        outcome: "changed",
        name: bh
      })
    }

    function fh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const xh = 1 === bh ? 1 : 10 ** (bh - 1),
        kh = String(xh + Math.floor(Bh() * (10 ** bh - xh)));
      return `${hh.slice(0,Vh.h-bh)}${kh}`
    }
    const Xh = [1, 2, 3, 4];
    async function Kh(hh, bh) {
      const Bh = await th(hh, bh);
      if ("taken" !== Bh.outcome) return Bh;
      for (const xh of Xh) {
        const Bh = fh(bh, xh),
          Vh = await th(hh, Bh);
        if ("taken" !== Vh.outcome) return Vh
      }
      return {
        outcome: "taken"
      }
    }
  },
  10622: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      f: () => Vh,
      j: () => kh
    });
    const xh = 50,
      Vh = ["gameAndTime", "gameOnly", "hidden"],
      kh = ["shown", "hidden"]
  },
  10514: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);