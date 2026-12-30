export const id = 182;
export const ids = [182];
export const modules = {
  10623: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => Ww
    });
    var sw = xw(5703),
      Kw = xw(4855),
      ow = xw(5894),
      vw = xw(1446);

    function Ow(ww) {
      let {
        item: dw
      } = ww;
      if ("giftVoucher" === dw.kind) {
        const ww = (0, sw.e)(dw.pack);
        return null === ww ? null : (0, vw.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ww,
          alt: "",
          draggable: !1
        })
      }
      const xw = function(ww) {
        switch (ww.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ww.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ww.currency, amount: ww.amount
            };
          default:
            return null
        }
      }(dw);
      return null === xw ? null : (0, vw.jsx)(ow.e, {
        reward: xw
      })
    }

    function Ww(ww, dw) {
      switch (ww.kind) {
        case "giftVoucher":
          return {
            title: (0, Kw.l)(ww.pack), detail: dw("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: dw("metaInventory:xpBoostTitle", {
              multiplier: ww.multiplier
            }), detail: dw("metaInventory:xpBoostDetail", {
              minutes: ww.minutes
            })
          };
        case "gameGold":
          return {
            title: dw(`metaInventory:goldTitle_${ww.currency}`, {
              amount: ww.amount
            }), detail: dw(`metaInventory:goldArrives_${ww.currency}`)
          }
      }
    }
  },
  10626: (ww, dw, xw) => {
    function sw(ww) {
      switch (ww.kind) {
        case "giftVoucher":
          return `voucher:${ww.pack}`;
        case "xpBoost":
          return `boost:${ww.multiplier}:${ww.minutes}`;
        case "gameGold":
          return `gold:${ww.currency}:${ww.amount}`
      }
    }

    function Kw(ww) {
      const dw = new Map;
      for (const Kw of ww) {
        var xw;
        const ww = sw(Kw);
        dw.set(ww, [...null !== (xw = dw.get(ww)) && void 0 !== xw ? xw : [], Kw])
      }
      return [...dw.entries()].map((ww => {
        let [dw, xw] = ww;
        return {
          key: dw,
          items: [...xw].sort(((ww, dw) => {
            var xw, sw;
            return (null !== (xw = ww.expiresAt) && void 0 !== xw ? xw : 1 / 0) - (null !== (sw = dw.expiresAt) && void 0 !== sw ? sw : 1 / 0) || ww.createdAt - dw.createdAt
          }))
        }
      }))
    }
    xw.d(dw, {
      e: () => Kw
    })
  },
  39575: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw
    });
    var sw = xw(66),
      Kw = xw(1635),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(39584),
      Ww = xw(1473),
      Sw = xw(2053),
      Cw = xw(2456),
      Hw = xw(1943),
      bw = xw(1446);

    function mw(ww) {
      var dw;
      let {
        onRenamed: xw,
        passEscape: mw = !1,
        autoFocus: Dw = !1
      } = ww;
      const {
        t: Yw
      } = (0, ow.I)(), {
        userContext: tw
      } = (0, Ww.b)(), [Mw, nw] = (0, sw.useState)(null !== (dw = tw.getPlayerName()) && void 0 !== dw ? dw : ""), [Vw, Iw] = (0, sw.useState)(null), [Nw, Pw] = (0, sw.useState)(!1), yw = (0, sw.useRef)(null), Ew = (0, sw.useRef)(xw);
      Ew.current = xw;
      const fw = (0, sw.useRef)(!0);

      function Jw(ww) {
        ww !== Mw && ((0, Kw.m)(ww) ? (ww = (0, Kw.o)(ww), Iw(Yw("homePage:nameCharacters"))) : Iw(null), yw.current && (yw.current.value = ww), nw(ww))
      }
      return (0, sw.useEffect)((() => (fw.current = !0, () => {
        fw.current = !1
      })), []), (0, sw.useEffect)((() => {
        var ww;
        nw(null !== (ww = tw.getPlayerName()) && void 0 !== ww ? ww : "")
      }), [tw]), (0, sw.useEffect)((() => {
        const ww = yw.current;
        Dw && ww && (ww.focus(), ww.setSelectionRange(ww.value.length, ww.value.length))
      }), []), (0, bw.jsxs)(bw.Fragment, {
        children: [(0, bw.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, bw.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [vw.featureFlags.canChangeName && (0, bw.jsx)(Cw.b, {
              className: "EnterName",
              placeholderText: Yw("homePage:enterName"),
              maxLength: Kw.j,
              defaultValue: Mw,
              onValueChange: ww => {
                Jw(ww)
              },
              forcedText: Nw || !vw.featureFlags.canChangeName ? Mw : null,
              blurOnEnter: !0,
              passEscape: mw,
              domRef: yw
            }), (0, bw.jsx)(Sw.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Jw((0, Kw.g)())
              },
              children: (0, bw.jsx)(Hw.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !vw.featureFlags.canChangeName && (0, bw.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Kw.d)(Mw, !vw.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, bw.jsx)(Sw.f, {
            className: "ChooseNameButton",
            disabled: Nw || Mw === tw.getPlayerName(),
            onClick: () => {
              Mw.length < Kw.l ? Iw(Yw("homePage:changeNameMinLengthError", {
                length: Kw.l
              })) : Mw.length > Kw.j ? Iw(Yw("homePage:changeNameMaxLengthError", {
                length: Kw.j
              })) : (Pw(!0), Iw(null), (0, Ow.h)(tw, Mw).then((ww => {
                var dw;
                "changed" === ww.outcome && (null === (dw = Ew.current) || void 0 === dw || dw.call(Ew, ww.name));
                fw.current && (Pw(!1), "taken" === ww.outcome ? Iw(Yw("homePage:nameTaken")) : "refused" === ww.outcome ? Iw(ww.message) : "failed" === ww.outcome && Iw(Yw((0, Ow.f)(ww.failure))))
              })))
            },
            children: Yw("general:choose")
          })]
        }), Vw && (0, bw.jsx)("div", {
          className: "ChooseAccNameError",
          children: Vw
        })]
      })
    }
  },
  39588: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      h: () => Cw
    });
    var sw = xw(1567),
      Kw = xw(106),
      ow = xw(7842),
      vw = xw(1473),
      Ow = xw(2053),
      Ww = xw(1943),
      Sw = xw(1446);

    function Cw(ww) {
      return Kw.featureFlags.useLogin && (null !== ww.loggedInInfo || ww.isLoggedIn())
    }

    function Hw(ww) {
      let {
        className: dw
      } = ww;
      const {
        t: xw
      } = (0, sw.I)(), {
        userContext: Kw
      } = (0, vw.b)();
      return Cw(Kw) ? (0, Sw.jsxs)(Ow.P, {
        onClick: () => {
          (0, ow.i)(Kw.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Kw.type
        },
        className: dw,
        children: [(0, Sw.jsx)(Ww.b, {
          name: "right-from-bracket"
        }), xw("auth:signOut")]
      }) : null
    }
  },
  39569: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Nx
    });
    var sw = xw(66),
      Kw = xw(2138),
      ow = xw(816),
      vw = xw(2262),
      Ow = xw(5233),
      Ww = xw(5222),
      Sw = xw(1470),
      Cw = xw(2253),
      Hw = xw(5241),
      bw = xw(7952),
      mw = xw(1473),
      Dw = xw(2797),
      Yw = xw(801),
      tw = xw(2059),
      Mw = xw(3793),
      nw = xw(3835),
      Vw = xw(7883),
      Iw = xw(8215),
      Nw = xw(3450),
      Pw = xw(1412),
      yw = xw.n(Pw),
      Ew = xw(1567),
      fw = xw(1943),
      Jw = xw(2053),
      pw = xw(1446);

    function Tw(ww) {
      let {
        status: dw,
        shownName: xw,
        onRetry: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ew.I)();
      return (0, pw.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, pw.jsx)(fw.b, {
          name: "face-dizzy"
        }), (0, pw.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === dw ? Kw("socialBar:playerNotFound", {
            playerName: xw
          }) : Kw("playerProfile:loadFailed")
        }), "failed" === dw && (0, pw.jsx)(Jw.f, {
          onClick: sw,
          children: Kw("general:tryAgain")
        })]
      })
    }
    var Uw = xw(10853),
      iw = xw(7637),
      aw = xw(2100),
      Aw = xw(10736);

    function jw(ww, dw, xw) {
      return aw.d.setProfileVisibility(ww, dw, xw)
    }
    var hw = xw(10731),
      qw = xw(2875),
      uw = xw(7175),
      rw = xw(106),
      lw = xw(7656),
      kw = xw(39575);

    function Qw(ww) {
      let {
        player: dw,
        isEditing: xw,
        onEdit: sw,
        onClose: Kw,
        onRenamed: ow
      } = ww;
      const {
        t: vw
      } = (0, Ew.I)();
      if (xw) return (0, pw.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, pw.jsx)(kw.b, {
          onRenamed: ow,
          passEscape: !0,
          autoFocus: !0
        }), (0, pw.jsx)(Jw.Y, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Kw,
          children: vw("general:cancel")
        })]
      });
      const Ow = (0, pw.jsx)(Dw.c, {
          text: (0, Yw.s)(dw.ranks, dw.name, dw.nameColour),
          breakNamesAtGaps: !0
        }),
        Ww = (0, pw.jsx)(fw.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return sw ? (0, pw.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: vw("playerProfile:changeName"),
        onClick: sw,
        children: [Ow, Ww]
      }) : (0, pw.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [Ow, Ww]
      })
    }
    var Rw = xw(1417),
      zw = xw(4864),
      ew = xw(39586),
      Gw = xw(2337);
    const Fw = 3e3;

    function Zw(ww) {
      let {
        previewRef: dw,
        isProfileLoading: xw,
        isPageReady: Kw,
        onClosed: ow
      } = ww;
      const {
        t: vw
      } = (0, Ew.I)(), {
        userContext: Ow
      } = (0, mw.b)(), Ww = (0, Rw.j)(), Sw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        var ww;
        const xw = Sw.current;
        !Ww && xw && (Sw.current = null, null !== (ww = dw.current) && void 0 !== ww && ww.isReady() && dw.current.setAllCosmetics(Ow.getPlayerCosmetics()), xw.whenSaved().then((ww => {
          "saved" === ww ? ow() : "failed" === ww && Gw.f.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [Ww]);
      const Cw = () => {
          Sw.current = (0, ew.g)(), (0, zw.e)("profile")
        },
        Hw = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => {
        Ww && (Hw.current = null)
      }), [Ww]), (0, sw.useEffect)((() => {
        if (!Kw || null === Hw.current) return;
        const ww = setTimeout((() => {
          var ww;
          const dw = performance.now() - (null !== (ww = Hw.current) && void 0 !== ww ? ww : -1 / 0);
          Hw.current = null, dw <= Fw && Cw()
        }), 0);
        return () => {
          clearTimeout(ww)
        }
      }), [Kw]), (0, pw.jsxs)(Jw.f, {
        className: yw()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: xw
        }),
        onClick: () => {
          Kw ? Cw() : Hw.current = performance.now()
        },
        children: [(0, pw.jsx)(fw.b, {
          name: "shirt"
        }), vw("general:customize")]
      })
    }
    var Xw = xw(3042),
      Bw = xw(3166),
      Lw = xw(39588),
      gw = xw(1649);

    function wd(ww) {
      let {
        mode: dw
      } = ww;
      const {
        t: xw
      } = (0, Ew.I)(), [Kw, ow] = (0, sw.useState)(!1);
      return "prominent" === dw ? (0, pw.jsxs)(gw.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, pw.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, pw.jsx)(fw.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), xw("socialBar:logInToSaveProgress")]
        }), (0, pw.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: xw("savePrompt:popupBodyNoMinutes")
        }), (0, pw.jsx)(Bw.c, {
          showProgressUpdateMessage: !0
        }), (0, pw.jsx)(Lw.e, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, pw.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, pw.jsxs)(gw.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Kw,
          onClick: () => {
            ow(!Kw)
          },
          children: [(0, pw.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, pw.jsx)(fw.b, {
              name: "user"
            })
          }), (0, pw.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, pw.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: xw("homePage:account")
            }), (0, pw.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: xw("quietSignOutOnly" === dw ? "auth:signOut" : rw.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, pw.jsx)(fw.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Kw && (0, pw.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== dw && (0, pw.jsx)(Bw.c, {
            showProgressUpdateMessage: !0
          }), (0, pw.jsx)(Lw.e, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var dd = xw(1201),
      xd = xw(2891);
    const sd = "--profile-name-size",
      Kd = "PlayerProfileNameOwnRow";

    function od() {
      const ww = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => {
        const dw = ww.current;
        if (!dw) return;
        const xw = () => {
          ! function(ww) {
            var dw;
            ww.style.removeProperty(sd), ww.classList.remove(Kd);
            const xw = ww.querySelector(".PlayerProfileName"),
              sw = null === xw || void 0 === xw ? void 0 : xw.querySelector(".TextFromServerEntityName"),
              Kw = ww.querySelector(".PlayerProfileModel");
            if (!xw || !sw || !Kw || 0 === Kw.offsetWidth || !(0, dd.b)(Sw.c)) return;
            const ow = parseFloat(getComputedStyle(xw).fontSize),
              vw = ww.clientWidth;
            xw.style.width = "max-content", xw.style.maxWidth = "none";
            const Ow = Math.max(0, xw.getBoundingClientRect().width - sw.getBoundingClientRect().width);
            xw.style.removeProperty("width"), xw.style.removeProperty("max-width");
            const {
              fontPx: Ww,
              ownRow: Cw
            } = (0, xd.d)(null !== (dw = sw.textContent) && void 0 !== dw ? dw : "", {
              besidePx: vw - Kw.offsetWidth - parseFloat(getComputedStyle(ww).columnGap),
              rowPx: vw,
              extraEm: Ow / ow,
              letterSpacingPx: parseFloat(getComputedStyle(sw).letterSpacing) || 0,
              maxFontPx: ow
            });
            Ww < ow && ww.style.setProperty(sd, `${Ww}px`), ww.classList.toggle(Kd, Cw)
          }(dw)
        };
        xw(), window.addEventListener("resize", xw);
        const sw = dw.querySelector(".PlayerProfileModel"),
          Kw = sw && "undefined" !== typeof ResizeObserver ? new ResizeObserver(xw) : null;
        return sw && (null === Kw || void 0 === Kw || Kw.observe(sw)), () => {
          window.removeEventListener("resize", xw), null === Kw || void 0 === Kw || Kw.disconnect()
        }
      })), ww
    }
    var vd = xw(448),
      Od = xw(161);
    const Wd = (0, xw(5192).d)() ? {
      Loader: (0, sw.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(321), xw.e(352), xw.e(213)]).then((() => xw(45029))))),
      prefetch: (ww, dw) => {
        xw.e(320).then((() => xw(42638))).then((xw => {
          xw.prefetchPlayerAchievements(ww, dw)
        })).catch((ww => {
          console.warn("Failed to prefetch a profile's achievements", ww)
        }))
      }
    } : null;
    var Sd = xw(7555);
    xw(10616);
    var Cd = xw(2125),
      Hd = xw(7288),
      bd = xw(10623),
      md = xw(10626),
      Dd = xw(8217),
      Yd = xw(5318);
    const td = 6;

    function cd() {
      const {
        t: ww
      } = (0, Ew.I)(), {
        userContext: dw
      } = (0, mw.b)(), xw = (0, Yd.G)(dw);
      if (null === xw || 0 === xw.items.length) return null;
      const sw = (0, md.e)(xw.items),
        Kw = function(ww) {
          return ww.items.filter((ww => ww.isNew)).length
        }(xw) > 0;
      return (0, pw.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, pw.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, pw.jsx)(Hd.e, {}), ww("metaInventory:title")]
        }), (0, pw.jsxs)(Cd.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Dd.e,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, pw.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: sw.slice(0, td).map((ww => (0, pw.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, pw.jsx)(bd.d, {
                item: ww.items[0]
              }), ww.items.length > 1 && (0, pw.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", ww.items.length]
              })]
            }, ww.key)))
          }), (0, pw.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Kw && (0, pw.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: ww("metaInventory:new")
            }), ww("metaInventory:seeAll"), (0, pw.jsx)(fw.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function Md(ww) {
      let {
        icon: dw,
        label: xw,
        value: sw,
        tone: Kw
      } = ww;
      return (0, pw.jsxs)(gw.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Kw}`,
        children: [(0, pw.jsx)(fw.b, {
          name: dw,
          className: "PlayerProfileStatIcon"
        }), (0, pw.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, pw.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: xw
          }), (0, pw.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: sw
          })]
        })]
      })
    }
    var nd = xw(5865);

    function Vd(ww) {
      var dw;
      let {
        profile: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Ew.I)();
      let ow = sw("homePage:profileUnknown");
      if (xw.lastOnline) {
        const ww = (0, Ew.t)(Kw.code, "homePage:profileTimeAgo");
        ow = sw("homePage:profileTimeAgo", {
          time: (0, Od.X)(ww, xw.lastOnline, Date.now())
        })
      }
      let vw = sw("homePage:profileUnknown");
      xw.accountCreatedAt && (vw = new Date(xw.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Ow = null !== (dw = xw.matchesPlayed) && void 0 !== dw ? dw : 0;
      return (0, pw.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== xw.timePlayedHidden && (0, pw.jsx)(Md, {
          tone: "indigo",
          icon: "hourglass",
          label: sw("homePage:profileTimePlayed"),
          value: (0, nd.c)(xw.totalPlayMinutes)
        }), (0, pw.jsx)(Md, {
          tone: "teal",
          icon: "wifi",
          label: sw("homePage:profileLastOnline"),
          value: ow
        }), (0, pw.jsx)(Md, {
          tone: "pink",
          icon: "calendar",
          label: sw("homePage:profileJoined"),
          value: vw
        }), Ow > 0 && (0, pw.jsx)(Md, {
          tone: "orange",
          icon: "swords",
          label: sw("homePage:profileMatchesPlayed"),
          value: Ow.toLocaleString()
        })]
      })
    }
    var Id = xw(7081);

    function Nd(ww) {
      let {
        releasedGames: dw
      } = ww;
      const {
        t: xw
      } = (0, Ew.I)();
      return (0, pw.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, pw.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: xw("homePage:profileReleasedGames")
        }), 0 === dw.length && (0, pw.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: xw("homePage:profileNoReleasedGames")
        }), dw.length > 0 && (0, pw.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: dw.map((ww => (0, pw.jsx)(Id.i, {
            source: {
              type: "preview",
              preview: ww
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, ww.schematicId)))
        })]
      })
    }
    var Pd = xw(39594),
      yd = xw(7560);
    var Ed = xw(5981),
      fd = xw(1912),
      Jd = xw(7645),
      pd = xw(7654);

    function Td(ww, dw, xw) {
      const sw = [];
      for (let Kw = xw - (0, yd.v)(xw); Kw + yd.d > dw; Kw -= yd.d) {
        const ow = [];
        for (let sw = Kw; sw < Kw + yd.d; sw++) ow.push(sw < dw || sw > xw ? null : {
          day: sw,
          played: ww.has(sw)
        });
        sw.push({
          start: Kw,
          days: ow
        })
      }
      return sw
    }
    const Ud = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Ad(ww) {
      return ww instanceof HTMLElement && void 0 !== ww.dataset.day ? {
        element: ww,
        day: Number(ww.dataset.day)
      } : null
    }
    const jd = (0, sw.memo)((function(ww) {
        var dw, xw, Kw, ow;
        let {
          playDays: vw,
          hidden: Ow,
          extraPlayedDay: Ww,
          visibility: Sw,
          onVisibilityChange: Cw,
          userContext: Hw,
          ownStreak: bw,
          streakSaveWaitMs: mw,
          lastInGameDays: Dw,
          onStreakSaved: Yw
        } = ww;
        const {
          t: tw,
          selectedLanguage: Mw
        } = (0, Ew.I)(), [nw, Vw] = (0, sw.useState)("last12Months"), [Iw, Nw] = (0, sw.useState)(null), [Pw, fw] = (0, sw.useState)(null), {
          played: Jw,
          lastDay: Tw
        } = (0, sw.useMemo)((() => {
          const ww = new Set((0, yd.u)(vw));
          return null !== Ww && ww.add(Ww), {
            played: ww,
            lastDay: Math.max((0, yd.s)(), ...ww)
          }
        }), [vw, Ww]), Uw = (0, sw.useMemo)((() => new Set(null === bw || void 0 === bw ? void 0 : bw.savedPlayDays)), [null === bw || void 0 === bw ? void 0 : bw.savedPlayDays]), aw = (0, sw.useMemo)((() => new Set(null === bw || void 0 === bw ? void 0 : bw.frozenPlayDays)), [null === bw || void 0 === bw ? void 0 : bw.frozenPlayDays]), Aw = null !== (dw = null === bw || void 0 === bw ? void 0 : bw.streakSavePrice) && void 0 !== dw ? dw : null, jw = null !== (xw = null === bw || void 0 === bw ? void 0 : bw.streakFreezePrice) && void 0 !== xw ? xw : null, hw = null !== Aw, qw = (0, sw.useMemo)((() => {
          if (!hw) return null;
          const ww = function(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let sw = dw - 1; sw >= dw - xw; sw--)
              if (!ww.has(sw)) return ww.has(sw - 1) ? sw : null;
            return null
          }(new Set((0, yd.u)(vw)), Tw);
          return null !== ww && null !== Dw && ww >= Dw.first && ww <= Dw.last ? null : ww
        }), [hw, vw, Tw, Dw]), uw = null !== qw || null !== jw, [rw, lw] = (0, sw.useState)(0), kw = (0, sw.useMemo)((() => {
          var ww;
          const dw = null === Dw ? null : null !== (ww = Dw.endedAt) && void 0 !== ww ? ww : Date.now(),
            xw = Math.max(Date.now() + mw, null === dw ? 0 : dw + 3e5);
          return xw > Date.now() ? xw : null
        }), [mw, Dw, vw, rw]);
        (0, sw.useEffect)((() => {
          if (null === kw || !uw) return;
          const ww = setTimeout((() => {
            Yw().finally((() => {
              lw((ww => ww + 1))
            }))
          }), kw - Date.now());
          return () => {
            clearTimeout(ww)
          }
        }), [kw, uw, Yw]);
        const Qw = (0, sw.useCallback)(((ww, dw) => {
            fw(null === ww ? null : {
              refusal: ww,
              day: dw
            })
          }), []),
          [Rw, zw] = (0, sw.useState)(null),
          ew = null === Pw || null === qw || Pw.day !== qw && "dayChanged" !== Pw.refusal || "inGame" === Pw.refusal && null === kw ? null : Pw.refusal,
          Gw = (0, yd.y)(Tw),
          {
            weeks: Fw,
            daysPlayed: Zw,
            streak: Xw
          } = (0, sw.useMemo)((() => {
            const {
              first: ww,
              last: dw
            } = (0, yd.o)(nw, Tw);
            let xw = 0;
            for (const sw of Jw) sw >= ww && sw <= dw && !aw.has(sw) && xw++;
            return {
              weeks: Td(Jw, ww, dw),
              daysPlayed: xw,
              streak: (0, yd.k)(Jw, Tw)
            }
          }), [Jw, Tw, nw, aw]),
          Bw = (0, sw.useMemo)((() => {
            const ww = [{
              value: "last12Months",
              label: tw("homePage:profileDaysPlayedLast12Months")
            }];
            for (let dw = Gw; dw >= yd.h; dw--) ww.push({
              value: String(dw),
              label: String(dw)
            });
            return ww
          }), [Gw, tw]),
          Lw = (0, sw.useMemo)((() => new Intl.DateTimeFormat(Mw.code, {
            month: "short",
            timeZone: "UTC"
          })), [Mw.code]),
          wd = (0, sw.useMemo)((() => yd.A.map((ww => ({
            value: ww,
            label: tw(Ud[ww])
          })))), [tw]),
          dd = (0, sw.useCallback)((ww => {
            if ("mouse" !== ww.pointerType) return;
            const dw = Ad(ww.target),
              xw = ww.target === ww.currentTarget || ww.target instanceof HTMLElement && ww.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === dw && xw || Nw(dw)
          }), []),
          xd = (0, sw.useCallback)((ww => {
            "mouse" === ww.pointerType && Nw(null)
          }), []),
          sd = (0, sw.useCallback)((ww => {
            Nw(Ad(ww.target))
          }), []),
          Kd = (0, sw.useCallback)((() => {
            Nw(null)
          }), []);
        return (0, pw.jsxs)(gw.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [Ow && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: tw("homePage:profileDaysPlayed")
            }), (0, pw.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: tw("homePage:profileDaysPlayedHidden")
            })]
          }), !Ow && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, pw.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Zw ? tw("homePage:profileDaysPlayedCountOne") : tw("homePage:profileDaysPlayedCount", {
                  count: Zw.toLocaleString(Mw.code)
                })
              }), Xw > 0 && (0, pw.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: tw("homePage:profileDaysPlayedStreak", {
                  count: Xw.toLocaleString(Mw.code)
                })
              }), (null !== Aw || null !== jw) && (0, pw.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== qw && null !== Aw && (0, pw.jsx)(pd.d, {
                  day: qw,
                  today: Tw,
                  played: Jw,
                  price: Aw,
                  disabled: null !== kw,
                  userContext: Hw,
                  onSaved: Yw,
                  onError: Qw
                }), null !== jw && (0, pw.jsx)(iw.e, {
                  held: null !== (Kw = null === bw || void 0 === bw ? void 0 : bw.streakFreezes) && void 0 !== Kw ? Kw : 0,
                  price: jw,
                  disabled: null !== kw,
                  userContext: Hw,
                  onBought: Yw,
                  onError: zw
                })]
              }), (0, pw.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, pw.jsx)(Ed.c, {
                  options: Bw,
                  value: null !== (ow = Bw.find((ww => ww.value === String(nw)))) && void 0 !== ow ? ow : Bw[0],
                  onChange: ww => {
                    Nw(null), Vw("last12Months" === ww.value ? "last12Months" : Number(ww.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Sw && (0, pw.jsx)(Ed.c, {
                  options: wd,
                  value: Sw,
                  label: tw("homePage:profileVisibility"),
                  onChange: ww => {
                    ww.value !== Sw && Cw(ww.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, pw.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: dd,
              onPointerLeave: xd,
              onClick: sd,
              children: Fw.map((ww => {
                let {
                  start: dw,
                  days: xw
                } = ww;
                const sw = function(ww) {
                  for (const dw of ww)
                    if (null !== dw && 1 === new Date(dw.day * Od.h).getUTCDate()) return dw.day;
                  return null
                }(xw);
                return (0, pw.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, pw.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === sw ? null : Lw.format(sw * Od.h)
                  }), xw.map(((ww, dw) => (0, pw.jsx)("div", {
                    className: yw()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ww || void 0 === ww ? void 0 : ww.played,
                      PlayerProfilePlayGraphSaved: null !== ww && Uw.has(ww.day),
                      PlayerProfilePlayGraphFrozen: null !== ww && aw.has(ww.day),
                      PlayerProfilePlayGraphOutside: null === ww,
                      PlayerProfilePlayGraphShown: null !== ww && ww.day === (null === Iw || void 0 === Iw ? void 0 : Iw.day)
                    }),
                    "data-day": null === ww ? void 0 : ww.day
                  }, dw)))]
                }, dw)
              }))
            }), null !== Iw && (0, pw.jsx)(fd.k, {
              reference: Iw.element,
              placement: "top",
              className: "",
              onPressOutside: Kd,
              children: aw.has(Iw.day) ? tw("streakSave:frozenDay", {
                day: (0, Jd.b)(Mw.code, Iw.day)
              }) : Uw.has(Iw.day) ? tw("streakSave:savedDay", {
                day: (0, Jd.b)(Mw.code, Iw.day)
              }) : (0, Jd.b)(Mw.code, Iw.day)
            }), null !== ew && (0, pw.jsx)(pd.h, {
              refusal: ew
            }), null === ew && null !== Rw && (0, pw.jsx)(pd.h, {
              refusal: Rw
            }), null === ew && null === Rw && uw && null !== kw && (0, pw.jsx)(pd.l, {})]
          })]
        })
      })),
      hd = {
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
      qd = (Object.keys(hd), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function ud(ww) {
      if ("string" !== typeof ww) return null;
      const dw = ww.indexOf(":"),
        xw = ww.slice(0, dw),
        sw = ww.slice(dw + 1);
      return dw <= 0 || ! function(ww) {
        return "string" === typeof ww && Object.prototype.hasOwnProperty.call(hd, ww)
      }(xw) || ! function(ww) {
        return "string" === typeof ww && qd.test(ww)
      }(sw) ? null : {
        family: xw,
        month: sw
      }
    }

    function rd(ww) {
      return null !== ud(ww)
    }

    function ld(ww) {
      return hd[ud(ww).family]
    }

    function kd(ww) {
      const [dw, xw] = ww.split("-").map(Number);
      return Date.UTC(dw, xw - 1, 1)
    }
    var Qd = xw(1897),
      Rd = xw(5681),
      zd = xw(1685);
    const ed = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Gd() {
      const {
        t: ww,
        selectedLanguage: dw
      } = (0, Ew.I)(), xw = (0, sw.useMemo)((() => new Intl.DateTimeFormat(dw.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [dw.code]);
      return dw => {
        const {
          month: sw
        } = ud(dw);
        return ww(ld(dw).nameKey, {
          month: xw.format(kd(sw))
        })
      }
    }

    function Fd(ww) {
      var dw;
      let {
        profileTags: xw
      } = ww;
      const {
        t: sw
      } = (0, Ew.I)(), Kw = Gd(), ow = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.tags.filter(rd)) && void 0 !== dw ? dw : [];
      return xw && 0 !== ow.length ? (0, pw.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, pw.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: sw("homePage:profileTagsTitle")
        }), (0, pw.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: ow.map((ww => {
            const dw = Kw(ww);
            return (0, pw.jsx)("button", {
              type: "button",
              className: yw()("PlayerProfileTag", ed[ld(ww).rarity]),
              onClick: () => {
                var dw;
                Qd.NotificationProvider.showCustomPopup({
                  body: (0, pw.jsx)(Xd, {
                    tag: ww,
                    holders: xw.holders[ww],
                    detail: null === (dw = xw.details) || void 0 === dw ? void 0 : dw[ww]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: dw
            }, ww)
          }))
        })]
      }) : null
    }
    const Zd = {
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

    function Xd(ww) {
      let {
        tag: dw,
        holders: xw,
        detail: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ew.I)(), ow = Gd(), {
        rarity: vw,
        descriptionKey: Ow
      } = ld(dw), Ww = function(ww) {
        const {
          t: dw
        } = (0, Ew.I)();
        if (!ww) return null;
        const xw = [];
        void 0 !== ww.place && xw.push(dw("homePage:profileTagDetailPlace", {
          place: ww.place
        }));
        const sw = void 0 !== ww.team ? Zd[ww.team] : void 0;
        return sw && (xw.push(dw(sw.team)), void 0 !== ww.teamWon && xw.push(dw(ww.teamWon ? sw.won : sw.lost))), xw.length > 0 ? xw.join(" \xb7 ") : null
      }(sw);
      let Sw = null;
      return 1 === xw ? Sw = Kw("homePage:profileTagOnlyHolder") : void 0 !== xw && (Sw = Kw("homePage:profileTagHolders", {
        count: xw
      })), (0, pw.jsxs)("div", {
        className: yw()("PlayerProfileTagDetail", ed[vw]),
        children: [(0, pw.jsxs)(zd.d, {
          children: [(0, pw.jsx)(Rd.d, {
            tier: vw,
            className: "PlayerProfileTagDetailRarity"
          }), (0, pw.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: ow(dw)
          })]
        }), (0, pw.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, pw.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: Kw(Ow)
          }), null !== Ww && (0, pw.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: Ww
          }), null !== Sw && (0, pw.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: Sw
          })]
        })]
      })
    }
    var Bd = xw(10742),
      Ld = xw(10861);

    function gd(ww) {
      let {
        name: dw,
        isOwnProfile: xw,
        source: sw,
        goTo: Kw,
        openFullList: ow,
        openOverlay: vw = Bd.g
      } = ww;
      const {
        t: Ow
      } = (0, Ew.I)();
      return (0, pw.jsx)(Ld.f, {
        className: "PlayerProfileMatchHistory",
        title: Ow("matchHistory:title"),
        texts: (0, Bd.d)(Ow, dw, xw),
        source: sw,
        onOpen: ww => {
          vw({
            name: dw,
            isOwnProfile: xw,
            source: sw,
            start: {
              kind: "match",
              entry: ww
            },
            goTo: Kw
          })
        },
        onSeeMore: ow,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var wx = xw(7943),
      dx = xw(10877),
      xx = xw(10891),
      sx = xw(10845),
      Kx = xw(10723);
    const ox = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      vx = yd.A;
    var Ox = xw(7286),
      Wx = xw(5756);
    const Sx = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      Cx = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      Hx = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      bx = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function mx(ww) {
      let {
        labelKey: dw,
        noteKey: xw,
        values: sw,
        valueLabelKeys: Kw,
        value: ow,
        onChange: vw,
        className: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Ew.I)();
      return (0, pw.jsxs)("div", {
        className: void 0 === Ow ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${Ow}`,
        children: [(0, pw.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Ww(dw)
        }), void 0 !== xw && (0, pw.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Ww(xw)
        }), (0, pw.jsx)(Wx.b, {
          options: sw.map((ww => ({
            value: ww,
            label: Ww(Kw[ww])
          }))),
          value: ow,
          onChange: vw,
          ariaLabel: Ww(dw)
        })]
      })
    }

    function Dx(ww) {
      let {
        privacy: dw,
        setPrivacy: xw
      } = ww;
      const {
        t: sw
      } = (0, Ew.I)();
      return (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, pw.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: sw("friendsFeed:privacyTitle")
          }), (0, pw.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: sw("friendsFeed:privacySubtitle")
          })]
        }), (0, pw.jsx)(mx, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: Kx.e,
          valueLabelKeys: Hx,
          value: dw.ffPlays,
          onChange: ww => {
            xw("ffPlays", ww)
          }
        }), (0, pw.jsx)(mx, {
          labelKey: "friendsFeed:privacyStreaks",
          values: Kx.g,
          valueLabelKeys: bx,
          value: dw.ffStreaks,
          onChange: ww => {
            xw("ffStreaks", ww)
          }
        })]
      })
    }

    function Yx(ww) {
      var dw;
      let {
        privacy: xw,
        setVisibility: sw,
        setFeedPrivacy: Kw
      } = ww;
      const {
        t: ow
      } = (0, Ew.I)(), vw = (0, Ox.f)(xw), Ow = null === vw || void 0 === vw ? void 0 : vw.profile, Ww = null !== (dw = null === vw || void 0 === vw ? void 0 : vw.feed) && void 0 !== dw ? dw : null;
      return (0, pw.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, pw.jsx)(zd.d, {
          children: ow("homePage:profilePrivacy")
        }), (0, pw.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [ox.map((ww => {
            var dw;
            return (0, pw.jsx)(mx, {
              labelKey: Sx[ww],
              noteKey: Cx[ww],
              values: vx,
              valueLabelKeys: Ud,
              value: null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow[ww]) && void 0 !== dw ? dw : null,
              onChange: dw => {
                sw(ww, dw)
              }
            }, ww)
          })), Ww && (0, pw.jsx)(Dx, {
            privacy: Ww,
            setPrivacy: Kw
          })]
        })]
      })
    }

    function tx(ww) {
      let {
        privacy: dw,
        setVisibility: xw,
        feedPrivacy: Kw,
        setFeedPrivacy: ow
      } = ww;
      const {
        t: vw
      } = (0, Ew.I)(), Ow = (0, sw.useMemo)((() => new Ox.e), []);
      (0, sw.useEffect)((() => {
        Ow.set({
          profile: dw,
          feed: Kw
        })
      }), [Ow, dw, Kw]);
      const Ww = (0, sw.useRef)(xw);
      Ww.current = xw;
      const Sw = (0, sw.useRef)(ow);
      Sw.current = ow;
      const Cw = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => () => {
        var ww;
        null === (ww = Cw.current) || void 0 === ww || ww.tearDownNotification()
      }), []), (0, pw.jsxs)(gw.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ww;
          null === (ww = Cw.current) || void 0 === ww || ww.tearDownNotification(), Cw.current = Qd.NotificationProvider.showCustomPopup({
            body: (0, pw.jsx)(Yx, {
              privacy: Ow,
              setVisibility: (ww, dw) => {
                Ww.current(ww, dw)
              },
              setFeedPrivacy: (ww, dw) => {
                Sw.current(ww, dw)
              }
            })
          })
        },
        children: [(0, pw.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, pw.jsx)(fw.b, {
            name: "lock"
          })
        }), (0, pw.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, pw.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: vw("homePage:profilePrivacy")
          }), (0, pw.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: vw("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, pw.jsx)(fw.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const cx = (0, sw.lazy)(hw.e),
      Mx = 2e3;

    function nx(ww) {
      var dw, xw, Kw;
      let {
        profile: ow,
        isOwnProfile: vw,
        userContext: Ow,
        loginMode: Ww,
        ownPrivacy: {
          privacy: Sw,
          setVisibility: Cw
        },
        friendsFeed: Hw,
        ownAchievementsPlayer: bw,
        refetchProfile: mw,
        matchHistorySource: Dw
      } = ww;
      const Yw = (0, Cd.useNavigatePreserveSearch)(),
        Mw = (0, sw.useCallback)((ww => {
          Cw("playDays", ww)
        }), [Cw]),
        nw = (0, dx.g)(vw, ow ? (0, sx.X)(ow) : null),
        Vw = ow && (null !== (dw = ow.urlId) && void 0 !== dw ? dw : ow.player.name.toLowerCase()),
        [Iw, Nw] = (0, sw.useState)(null),
        Pw = (0, sw.useCallback)((() => {
          Nw(Vw)
        }), [Vw]);
      if ((0, sw.useEffect)((() => {
          if (null === Vw) return;
          const ww = setTimeout((() => {
            Nw(Vw)
          }), Mx);
          return () => {
            clearTimeout(ww)
          }
        }), [Vw]), !ow) return null !== Iw && Nw(null), (0, pw.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, pw.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, pw.jsx)(tw.b, {})
        })
      });
      const yw = vw && Ow.playerHasRank("youtuber"),
        Ew = null === Wd || void 0 === Wd ? void 0 : Wd.Loader,
        fw = !Ew || Iw === Vw,
        Jw = nw.clips,
        Tw = (0, wx.i)({
          urlId: ow.urlId,
          name: ow.player.name
        });
      return (0, pw.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Ww && (0, pw.jsx)(wd, {
          mode: "prominent"
        }), (0, pw.jsx)(Vd, {
          profile: ow
        }), (0, pw.jsx)(Fd, {
          profileTags: ow.profileTags
        }), vw && (0, pw.jsx)(cd, {}), void 0 !== ow.playDays && (0, pw.jsx)(jd, {
          playDays: ow.playDays,
          hidden: !0 === ow.playDaysHidden,
          extraPlayedDay: vw && void 0 !== ow.playDaysVisibility ? (0, Sd.e)(ow.player.name) : null,
          visibility: null !== (xw = null === Sw || void 0 === Sw ? void 0 : Sw.playDays) && void 0 !== xw ? xw : null,
          onVisibilityChange: Mw,
          userContext: Ow,
          ownStreak: vw ? ow : null,
          streakSaveWaitMs: vw && null !== (Kw = ow.streakSaveWaitMs) && void 0 !== Kw ? Kw : 0,
          lastInGameDays: vw ? (0, Sd.d)(ow.player.name) : null,
          onStreakSaved: mw
        }, ow.player.name), null !== Dw && (0, pw.jsx)(gd, {
          name: ow.player.name,
          isOwnProfile: vw,
          source: Dw,
          goTo: Yw,
          openFullList: () => {
            const ww = (0, wx.c)({
              urlId: ow.urlId,
              name: ow.player.name
            });
            null === ww ? (0, Bd.g)({
              name: ow.player.name,
              isOwnProfile: vw,
              source: Dw,
              start: {
                kind: "list"
              },
              goTo: Yw
            }) : Yw(ww)
          }
        }, `matchHistory:${Vw}`), null !== Jw && (0, pw.jsx)(xx.e, {
          clips: Jw,
          saver: nw.saver,
          goTo: Yw,
          openFullList: null === Tw ? null : () => {
            Yw(Tw)
          }
        }, `savedMatches:${ow.player.name}:${String(nw.sample)}`), Ew && (0, pw.jsx)(sw.Suspense, {
          fallback: null,
          children: (0, pw.jsx)(Ew, {
            player: vw ? bw : ow.player,
            isOwnProfile: vw,
            onSettled: Pw
          }, Vw)
        }), fw && (0, pw.jsxs)(pw.Fragment, {
          children: [(ow.socialLinks.length > 0 || yw) && (0, pw.jsx)(Pd.b, {
            socialLinks: ow.socialLinks,
            editable: yw,
            userContext: Ow,
            onLinksUpdated: mw
          }), (0, pw.jsx)(Nd, {
            releasedGames: ow.releasedGames
          }), Hw.feed && (0, pw.jsx)(sw.Suspense, {
            fallback: null,
            children: (0, pw.jsx)(cx, {
              feed: Hw.feed
            })
          }), ("quiet" === Ww || "quietSignOutOnly" === Ww) && (0, pw.jsx)(wd, {
            mode: Ww
          }), vw && void 0 !== ow.privacy && null !== Sw && (0, pw.jsx)(tx, {
            privacy: Sw,
            setVisibility: Cw,
            feedPrivacy: Hw.privacy,
            setFeedPrivacy: Hw.setPrivacy
          })]
        })]
      })
    }
    var Vx = xw(3943),
      Ix = xw(77);

    function Nx() {
      var ww, dw, xw, Pw;
      const Ew = (0, Sw.r)(),
        {
          playerName: fw,
          playerUrlName: Jw
        } = (0, Kw.C)(),
        aw = (0, Kw.s)(),
        kw = (0, ow.e)(aw.pathname),
        Rw = kw && ("urlId" in kw ? `urlId:${kw.urlId}` : `name:${kw.lowerCaseName}`),
        zw = (0, sw.useRef)(Rw);
      zw.current = Rw;
      const {
        userContext: ew,
        isUserContextUpdating: Gw
      } = (0, mw.b)(), Fw = (0, sw.useRef)(null), Bw = (0, sw.useRef)(null), Lw = (0, sw.useRef)(null), gw = (0, sw.useRef)(!1), wd = (0, sw.useRef)(null), [dd, xd] = (0, sw.useState)((() => {
        const ww = kw && nw.b.peek(ew, kw);
        return ww ? {
          status: "loaded",
          profile: ww,
          playerKey: Rw
        } : {
          status: "loading"
        }
      })), [sd, Kd] = (0, sw.useState)(0);
      (0, sw.useEffect)(Mw.j, []), (0, bw.c)();
      const Sd = (0, Vw.j)(),
        {
          isOwnPath: Hd,
          ownNamePlayer: bd,
          ownAchievementsPlayer: md
        } = function(ww, dw, xw) {
          var Kw;
          const ow = dw.getPlayerName(),
            vw = !xw && null !== ww && "lowerCaseName" in ww && "" !== ow && ww.lowerCaseName === ow.toLowerCase(),
            Ow = (0, sw.useMemo)((() => ({
              name: ow
            })), [ow]);
          (0, sw.useEffect)((() => {
            vw && (null === Wd || void 0 === Wd || Wd.prefetch(dw, Ow))
          }), [vw, dw]);
          const Ww = null !== (Kw = dw.getPlayerCosmetics().nameColour) && void 0 !== Kw ? Kw : vd.b,
            Sw = (0, sw.useMemo)((() => {
              const ww = dw.getPlayerRanks();
              return {
                name: ow,
                ranks: ww,
                nameColour: (0, Od.Tb)(ww, Ww)
              }
            }), [dw, ow, Ww]);
          return {
            isOwnPath: vw,
            ownNamePlayer: Sw,
            ownAchievementsPlayer: Ow
          }
        }(kw, ew, Gw),
        [Dd] = (0, sw.useState)("loading" === dd.status && !Hd);
      (0, sw.useEffect)((() => {
        var ww, dw;
        if (Gw) return;
        if (!kw) return void xd({
          status: "notFound",
          playerKey: Rw
        });
        const xw = "urlId" in kw && (null === (ww = Bw.current) || void 0 === ww ? void 0 : ww.urlId) === kw.urlId && Lw.current === ew;
        if (xw && gw.current) return;
        const sw = xw ? null : nw.b.peek(ew, kw);
        let Kw = !1;
        const ow = ww => "loaded" === ww.status && (ww.playerKey === Rw || "urlId" in kw && ww.profile.urlId === kw.urlId);
        sw ? (Lw.current = ew, gw.current = !1, xd({
          status: "loaded",
          profile: sw,
          playerKey: Rw
        }), nw.b.invalidate(kw)) : xd((ww => ow(ww) ? ww : {
          status: "loading"
        }));
        return (null !== (dw = (0, Ww.i)(ew, kw)) && void 0 !== dw ? dw : (0, Ow.h)(ew, kw)).then((ww => {
          Kw || ("loaded" === ww.status && (Lw.current = ew, gw.current = !0), xd((dw => "failed" === ww.status && ow(dw) ? dw : {
            ...ww,
            playerKey: Rw
          })))
        })), () => {
          Kw = !0
        }
      }), [Gw, Rw, ew, sd]);
      const Yd = "loading" === dd.status || dd.playerKey === Rw || "loaded" === dd.status && !!kw && "urlId" in kw && dd.profile.urlId === kw.urlId ? dd : {
          status: "loading"
        },
        td = "loaded" === Yd.status ? Yd.profile : null,
        cd = "loading" === Yd.status ? null : (0, Ow.e)(Yd),
        Md = null !== td && void 0 !== td && td.urlId ? (0, ow.i)({
          urlId: td.urlId,
          name: td.player.name
        }) : null;
      (0, Cw.h)(Md);
      const nd = null !== td && void 0 !== td && td.player.cosmetics.profileEffect ? Nw.e[td.player.cosmetics.profileEffect] : void 0,
        Vd = null !== td && !Gw && ew.getPlayerName().toLowerCase() === td.player.name.toLowerCase(),
        Id = (0, qw.e)(null === td || void 0 === td ? void 0 : td.player.name),
        Nd = Vd || Hd;
      Bw.current = td;
      const Pd = (0, sw.useCallback)((() => {
          if (!kw) return Promise.resolve(!1);
          nw.b.invalidate(kw);
          const ww = nw.b.get(ew, kw).then((dw => {
            const xw = wd.current;
            return xw && xw !== ww ? xw : zw.current === Rw && (gw.current = !0, xd({
              status: "loaded",
              profile: dw,
              playerKey: Rw
            }), !0)
          })).catch((dw => {
            console.error("Failed to refresh user profile", dw);
            const xw = wd.current;
            return !(!xw || xw === ww) && xw
          }));
          return wd.current = ww, ww
        }), [Rw, ew]),
        yd = (0, sw.useMemo)((() => function(ww) {
          return null !== ww && void 0 !== ww && ww.privacy ? ww.privacy : void 0 === (null === ww || void 0 === ww ? void 0 : ww.playDaysVisibility) ? null : {
            playDays: ww.playDaysVisibility
          }
        }(td)), [td]),
        Ed = (0, hw.j)(ew, Nd ? hw.g : Id && null !== (ww = null === td || void 0 === td ? void 0 : td.urlId) && void 0 !== ww ? ww : null),
        fd = Ed.refetch,
        Jd = (0, sw.useCallback)((ww => ("playDays" !== ww && "timePlayed" !== ww || fd(), Pd())), [Pd, fd]),
        pd = function(ww, dw, xw, Kw) {
          const {
            picks: ow,
            setPick: vw
          } = (0, Aw.b)(ww, dw, jw, Kw, "Failed to set profile visibility");
          return {
            privacy: (0, sw.useMemo)((() => null === xw ? null : {
              ...xw,
              ...ow
            }), [xw, ow]),
            setVisibility: vw
          }
        }(ew, null !== (dw = null === td || void 0 === td ? void 0 : td.player.name) && void 0 !== dw ? dw : null, yd, Jd),
        Td = function(ww) {
          const {
            userContext: dw,
            isUserContextUpdating: xw
          } = (0, mw.b)(), sw = (0, Xw.k)({
            enabled: ww && !xw
          });
          return ww && null !== sw ? dw.isLoggedIn() ? sw.length > 0 ? "quiet" : rw.featureFlags.useLogin ? "quietSignOutOnly" : null : sw.length > 0 ? "prominent" : null : null
        }(Nd),
        {
          isEditingName: Ud,
          startEditingName: Ad,
          stopEditingName: jd,
          onOwnNameChanged: hd
        } = function(ww, dw, xw, Kw) {
          const vw = (0, Cd.useNavigatePreserveSearch)(),
            [Ow, Ww] = (0, sw.useState)(!1),
            Sw = (0, sw.useRef)(null);
          return (0, sw.useEffect)((() => {
            Ww(!1)
          }), [ww]), {
            isEditingName: Ow,
            startEditingName: (0, sw.useCallback)((ww => {
              Sw.current = ww, Ww(!0)
            }), []),
            stopEditingName: (0, sw.useCallback)((() => {
              Ww(!1)
            }), []),
            onOwnNameChanged: (0, sw.useCallback)((ww => {
              var sw;
              const Ow = Sw.current;
              Sw.current = null;
              const Cw = null !== Ow && (null === (sw = dw.current) || void 0 === sw ? void 0 : sw.player.name) === Ow.player.name && dw.current.urlId === Ow.urlId;
              (0, Ix.unstable_batchedUpdates)((() => {
                Ww(!1), Cw && Ow.urlId && xw((dw => "loaded" !== dw.status || dw.profile.urlId !== Ow.urlId ? dw : {
                  ...dw,
                  profile: {
                    ...dw.profile,
                    player: {
                      ...dw.profile.player,
                      name: ww
                    }
                  }
                }))
              })), Cw && (Ow.urlId ? Kw() : vw((0, ow.i)({
                name: ww
              }), {
                replace: !0
              }))
            }), [Kw, dw, xw])
          }
        }(Rw, Bw, xd, Pd);
      ! function(ww, dw, xw, Kw, vw) {
        const Ow = (0, Cd.useNavigatePreserveSearch)(),
          Ww = (0, sw.useRef)(null);
        (0, sw.useEffect)((() => {
          if (vw || !ww) return;
          if (dw) return void(Ww.current = {
            playerKey: xw,
            userContext: Kw
          });
          const sw = Ww.current;
          if (Ww.current = null, (null === sw || void 0 === sw ? void 0 : sw.playerKey) !== xw || sw.userContext === Kw) return;
          const Sw = Kw.getPlayerName();
          Sw ? Ow((0, ow.i)({
            name: Sw
          }), {
            replace: !0
          }) : (0, Cd.navigateToHomePage)()
        }), [vw, ww, dw, xw, Kw])
      }(td, Vd, Rw, ew, Gw), (0, lw.e)((() => {
        Ud ? jd() : (0, Iw.e)()
      }));
      const qd = (0, sw.useRef)(!1);
      (0, sw.useEffect)((() => {
        qd.current = (0, Hw.h)(aw.state) || qd.current && (0, Cw.f)(aw.state)
      }), [aw.key]);
      const ud = !(0, Cw.e)(Md, aw.pathname);
      (0, sw.useEffect)((() => {
        qd.current && td && Vd && ud && (qd.current = !1, Ad(td))
      }), [td, Vd, ud, Rw, Ad]), (0, iw.j)(Vd ? td : null, ew, Pd);
      const rd = (0, Uw.o)().version;
      (0, sw.useEffect)((() => {
        rd > 0 && Vd && Pd()
      }), [rd]);
      const ld = "loading" === Yd.status && Hd,
        kd = ew.getPlayerCosmetics(),
        Qd = (0, sw.useRef)(null);
      Qd.current = ld ? kd : null;
      const Rd = td ? td.player.cosmetics : kd,
        zd = function(ww, dw, xw, Kw) {
          const ow = (0, sw.useCallback)((() => {
            var ww, sw, ow;
            const vw = null !== (ww = null === (sw = dw.current) || void 0 === sw ? void 0 : sw.player.cosmetics) && void 0 !== ww ? ww : null === Kw || void 0 === Kw ? void 0 : Kw.current;
            return !(!vw || null === (ow = xw.current) || void 0 === ow || !ow.isReady()) && (xw.current.setAllCosmetics(vw), !0)
          }), [dw, xw, Kw]);
          return (0, sw.useEffect)((() => {
            if (!ww) return;
            let dw, xw = !1;
            const sw = () => {
              xw || ow() || (dw = setTimeout(sw, 100))
            };
            return sw(), () => {
              xw = !0, clearTimeout(dw)
            }
          }), [ww, ow]), ow
        }(td, Bw, Fw, Qd),
        ed = (0, Vx.d)("matchHistory"),
        Gd = (0, sw.useMemo)((() => kw && !Gw ? (0, dx.d)(ew, kw, Vd, ed) : null), [Rw, ew, Gw, Vd, ed]),
        Fd = od();
      return (0, pw.jsxs)("div", {
        className: yw()("PlayerProfile", Sd, {
          PlayerProfilePortrait: Ew,
          PlayerProfileShownAtOnce: !Dd
        }),
        children: [cd && (0, pw.jsx)(vw.d, {
          meta: cd
        }), (0, pw.jsx)(Iw.c, {
          effect: nd && (0, pw.jsx)(nd, {}),
          children: td && !Gw && !Vd && rw.featureFlags.useSocialFeatures && (0, pw.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, pw.jsx)(uw.b, {
              playerName: td.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === Yd.status && !ld && (0, pw.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, pw.jsx)(tw.b, {})
        }), ("notFound" === Yd.status || "failed" === Yd.status) && (0, pw.jsx)(Tw, {
          status: Yd.status,
          shownName: null !== Jw && void 0 !== Jw ? Jw : fw,
          onRetry: () => {
            Kd((ww => ww + 1))
          }
        }), (td || ld) && (0, pw.jsxs)("div", {
          className: yw()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Wd
          }),
          children: [(0, pw.jsxs)("div", {
            ref: Fd,
            className: "PlayerProfileLeft",
            children: [(Vd || !td) && (0, pw.jsx)(Qw, {
              player: null !== (xw = null === td || void 0 === td ? void 0 : td.player) && void 0 !== xw ? xw : bd,
              isEditing: null !== td && Ud,
              onEdit: td ? () => {
                Ad(td)
              } : void 0,
              onClose: jd,
              onRenamed: hd
            }), td && !Vd && (0, pw.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, pw.jsx)(Dw.c, {
                text: (0, Yw.s)(td.player.ranks, td.player.name, td.player.nameColour),
                friendBadgeFor: Id ? td.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, pw.jsx)("div", {
              className: yw()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Pw = Rd.back) && void 0 !== Pw ? Pw : "back_none")
              }),
              children: (0, pw.jsx)(Mw.e, {
                ref: Fw,
                loadingOutfit: Rd,
                onReady: () => {
                  zd()
                }
              })
            }), (Vd || !td) && (0, pw.jsx)(Zw, {
              previewRef: Fw,
              isProfileLoading: !td,
              isPageReady: null !== td && ud,
              onClosed: () => {
                Pd()
              }
            })]
          }), (0, pw.jsx)(nx, {
            profile: td,
            isOwnProfile: Vd,
            userContext: ew,
            loginMode: Td,
            ownPrivacy: pd,
            friendsFeed: Ed,
            ownAchievementsPlayer: md,
            refetchProfile: Pd,
            matchHistorySource: Gd
          })]
        })]
      })
    }
  },
  10891: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => mw,
      i: () => Yw,
      k: () => Dw
    });
    xw(10751);
    var sw = xw(66),
      Kw = xw(10865),
      ow = xw(1567),
      vw = xw(1897),
      Ow = xw(2073),
      Ww = xw(2053),
      Sw = xw(1943),
      Cw = xw(10853),
      Hw = xw(10845),
      bw = xw(1446);

    function mw(ww) {
      let {
        clips: dw,
        saver: xw,
        goTo: vw,
        openFullList: Ww
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)(), [Cw, Hw] = (0, sw.useState)(!1), mw = Dw(dw);
      if (0 === mw.length) return null;
      const tw = mw.length > Kw.h && !Cw;
      return (0, bw.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, bw.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Sw("matchHistory:savedMatches")
        }), (0, bw.jsx)(Yw, {
          clips: tw ? mw.slice(0, Kw.h) : mw,
          saver: xw,
          goTo: vw
        }), tw && (0, bw.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Ww ? Hw(!0) : Ww()
          },
          ...(0, Ow.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Sw("matchHistory:seeMore")
        })]
      })
    }

    function Dw(ww) {
      const {
        removed: dw
      } = (0, Cw.o)();
      return ww.filter((ww => !dw.has(ww.key)))
    }

    function Yw(ww) {
      let {
        clips: dw,
        saver: xw,
        goTo: Kw
      } = ww;
      const {
        t: mw,
        selectedLanguage: Dw
      } = (0, ow.I)(), [Yw, tw] = (0, sw.useState)(new Set), [Mw] = (0, sw.useState)(Date.now), nw = (0, ow.t)(Dw.code, "homePage:profileTimeAgo");
      return (0, bw.jsx)("div", {
        className: "MatchHistoryRows",
        children: dw.map((ww => {
          const dw = (0, Hw.u)(ww.game);
          return (0, bw.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, bw.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Kw((0, Hw.H)(ww.key, ww.game))
              },
              ...(0, Ow.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: ww.game
              }),
              children: [(0, bw.jsx)(Sw.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, bw.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, bw.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === dw ? ww.game : mw(dw)
                }), (0, bw.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: mw("homePage:profileTimeAgo", {
                    time: (0, Hw.L)(nw, ww.at, Mw)
                  })
                })]
              }), (0, bw.jsx)("span", {
                className: "VisuallyHidden",
                children: mw("matchHistory:watch")
              })]
            }), null !== xw && (0, bw.jsx)(Ww.P, {
              className: "SavedMatchRowRemove",
              ariaLabel: mw("matchHistory:removeSaved"),
              title: mw("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Yw.has(ww.clipId),
              onClick: () => {
                !async function(ww, dw) {
                  const {
                    clipId: xw
                  } = dw;
                  if (!0 !== await vw.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  tw((ww => new Set([...ww, xw])));
                  const sw = await ww.remove(xw);
                  tw((ww => {
                    const dw = new Set(ww);
                    return dw.delete(xw), dw
                  })), sw ? (0, Cw.e)(dw.key) : vw.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(xw, ww)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: ww.game
              },
              children: (0, bw.jsx)(Sw.b, {
                name: "trash-can"
              })
            })]
          }, ww.clipId)
        }))
      })
    }
  },
  39594: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7714),
      vw = xw(1567),
      Ow = xw(1943),
      Ww = xw(2053),
      Sw = xw(2100),
      Cw = xw(1897),
      Hw = xw(5156),
      bw = xw(1649),
      mw = xw(1446);
    const Dw = {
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

    function Yw(ww) {
      let {
        platform: dw
      } = ww;
      const xw = "youtube" === dw;
      return (0, mw.jsxs)("span", {
        className: Kw()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: xw
        }),
        children: [xw && (0, mw.jsx)(Hw.b, {
          variant: "white"
        }), !xw && (0, mw.jsx)(Ow.b, {
          name: Dw[dw].icon,
          kit: "brands"
        })]
      })
    }

    function tw(ww) {
      let {
        platform: dw,
        link: xw,
        editable: sw,
        userContext: Kw,
        onLinksUpdated: Hw
      } = ww;
      const {
        t: tw
      } = (0, vw.I)(), Mw = Dw[dw];
      if (!xw && !sw) return null;

      function nw() {
        var ww;
        if (!Kw || !Hw) return;
        Cw.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Mw.name
            }
          },
          prefixText: ow.o[dw],
          placeholderText: "playBloxd",
          initialValue: null !== (ww = null === xw || void 0 === xw ? void 0 : xw.handle) && void 0 !== ww ? ww : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: xw ? "general:remove" : void 0
        }).getResult().then((async ww => {
          if ("notificationTornDown" !== ww && null !== ww) try {
            "submit" === ww.type ? await Sw.d.setSocialLink(Kw, dw, ww.value) : await Sw.d.clearSocialLink(Kw, dw), Hw()
          } catch (xw) {
            console.error("Failed to update social link", xw), Cw.NotificationProvider.showAlertPopup({
              title: xw.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (xw) {
        const ww = `@${xw.handle}`;
        return (0, mw.jsxs)(bw.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Mw.color
          },
          href: xw.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, mw.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, mw.jsx)(Yw, {
              platform: dw
            }), (0, mw.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, mw.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ww
              })
            })]
          }), sw && (0, mw.jsx)(bw.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Ww.hb)({
              stopPropagation: !0
            }),
            onClick: ww => {
              ww.stopPropagation(), ww.preventDefault(), nw()
            },
            children: (0, mw.jsx)(Ow.b, {
              name: "pen-to-square"
            })
          }), !sw && (0, mw.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, mw.jsx)(Ow.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, mw.jsxs)(bw.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Mw.color
        },
        ...(0, Ww.hb)(),
        onClick: () => {
          nw()
        },
        children: [(0, mw.jsx)(Yw, {
          platform: dw
        }), (0, mw.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, mw.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Mw.name
          }), (0, mw.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: tw("homePage:profileSocialLinkAdd")
          })]
        }), (0, mw.jsx)(bw.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, mw.jsx)(Ow.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Mw(ww) {
      let {
        socialLinks: dw,
        editable: xw = !1,
        userContext: sw,
        onLinksUpdated: Kw
      } = ww;
      if (!xw && 0 === dw.length) return null;
      const vw = new Map(dw.map((ww => [ww.platform, ww]))),
        Ow = xw ? ow.m : dw.map((ww => ww.platform));
      return (0, mw.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, mw.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ow.map((ww => (0, mw.jsx)(tw, {
            platform: ww,
            link: vw.get(ww),
            editable: xw,
            userContext: sw,
            onLinksUpdated: Kw
          }, ww)))
        })
      })
    }
  },
  10731: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      g: () => Ow,
      j: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2100),
      ow = xw(10736);

    function vw() {
      return xw.e(187).then((() => xw(44364)))
    }
    const Ow = "own";

    function Ww(ww, dw, xw) {
      return Kw.d.setFriendsFeedPrivacy(ww, dw, xw)
    }

    function Sw(ww, dw) {
      var xw;
      const [Sw, Cw] = (0, sw.useState)(null), [Hw, bw] = (0, sw.useState)(null), mw = (0, sw.useRef)({
        userContext: ww,
        target: dw
      });
      mw.current = {
        userContext: ww,
        target: dw
      };
      const Dw = (0, sw.useRef)(0),
        Yw = (0, sw.useCallback)(((ww, dw) => {
          const xw = () => mw.current.userContext === ww && mw.current.target === dw;
          if (!xw()) return Promise.resolve(!1);
          const sw = ++Dw.current;
          return bw(null), Kw.d.getFriendsFeed(ww, dw === Ow ? null : dw).then((Kw => {
            if (sw !== Dw.current || !xw()) return !1;
            const ow = null === Kw.ffEntries ? null : {
              entries: Kw.ffEntries,
              players: Kw.ffPlayers,
              isOwn: dw === Ow,
              viewerName: ww.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Cw({
              userContext: ww,
              target: dw,
              feed: ow,
              privacy: Kw.ffPrivacy
            }), bw(null), !0
          }), (Kw => (console.error("Failed to get the friends feed", Kw), sw === Dw.current && xw() && bw({
            userContext: ww,
            target: dw
          }), !1)))
        }), []),
        tw = (0, sw.useCallback)((() => {
          Dw.current++
        }), []),
        Mw = (0, sw.useCallback)((() => null === dw ? Promise.resolve(!1) : Yw(ww, dw)), [ww, dw, Yw]),
        {
          picks: nw,
          setPick: Vw
        } = (0, ow.b)(ww, dw, Ww, Mw, "Failed to set friends feed privacy");
      (0, sw.useEffect)((() => {
        if (null !== dw) return vw(), Yw(ww, dw), tw
      }), [ww, dw, Yw, tw]);
      const Iw = (null === Sw || void 0 === Sw ? void 0 : Sw.target) === dw && Sw.userContext === ww ? Sw : null,
        Nw = (0, sw.useMemo)((() => null !== Iw && void 0 !== Iw && Iw.privacy ? {
          ...Iw.privacy,
          ...nw
        } : null), [Iw, nw]);
      let Pw = "waiting";
      return Iw ? Pw = "answered" : (null === Hw || void 0 === Hw ? void 0 : Hw.target) === dw && Hw.userContext === ww && (Pw = "failed"), {
        feed: null !== (xw = null === Iw || void 0 === Iw ? void 0 : Iw.feed) && void 0 !== xw ? xw : null,
        privacy: Nw,
        answer: Pw,
        setPrivacy: Vw,
        refetch: Mw
      }
    }
  },
  10736: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(66),
      Kw = xw(1897);

    function ow(ww, dw, xw) {
      const sw = {
        ...ww
      };
      return sw[dw] = xw, sw
    }

    function vw(ww, dw, xw, vw, Ow) {
      const [Ww, Sw] = (0, sw.useState)(null), [Cw, Hw] = (0, sw.useState)(dw);
      Cw !== dw && (Hw(dw), Sw(null));
      const bw = (0, sw.useRef)({}),
        mw = (0, sw.useRef)(0),
        Dw = (0, sw.useRef)(null),
        Yw = (0, sw.useRef)({}),
        tw = (0, sw.useRef)(!0);
      (0, sw.useEffect)((() => (tw.current = !0, () => {
        tw.current = !1
      })), []);
      const Mw = (0, sw.useCallback)(((ww, dw, xw) => {
          Sw((sw => {
            const Kw = (null === sw || void 0 === sw ? void 0 : sw.userContext) === ww ? sw.bySection : {};
            return {
              userContext: ww,
              bySection: ow(Kw, dw, xw)
            }
          }))
        }), []),
        nw = (0, sw.useCallback)(((dw, sw) => {
          var Ww;
          const Sw = ++mw.current;
          bw.current[dw] = Sw, Mw(ww, dw, sw);
          const Cw = () => bw.current[dw] === Sw;
          Yw.current[dw] = (null !== (Ww = Yw.current[dw]) && void 0 !== Ww ? Ww : Promise.resolve()).then((() => xw(ww, dw, sw))).then((() => {
            var xw;
            const Kw = (null === (xw = Dw.current) || void 0 === xw ? void 0 : xw.userContext) === ww ? Dw.current.bySection : {};
            Dw.current = {
              userContext: ww,
              bySection: ow(Kw, dw, sw)
            }, Cw() && vw(dw)
          }), (xw => {
            if (console.error(Ow, dw, xw), Cw()) {
              if (tw.current) {
                Mw(ww, dw, (() => {
                  var xw;
                  return (null === (xw = Dw.current) || void 0 === xw ? void 0 : xw.userContext) === ww ? Dw.current.bySection[dw] : void 0
                })());
                const sw = null === xw || void 0 === xw ? void 0 : xw.errorMessageForUser;
                Kw.NotificationProvider.showAlertPopup({
                  title: null !== sw && void 0 !== sw ? sw : "general:error",
                  confirmText: "general:ok"
                })
              }
              vw(dw).then((xw => {
                xw && tw.current && Cw() && Mw(ww, dw, void 0)
              }))
            }
          }))
        }), [ww, xw, vw, Ow, Mw]);
      return {
        picks: (0, sw.useMemo)((() => {
          const dw = {},
            xw = (null === Ww || void 0 === Ww ? void 0 : Ww.userContext) === ww ? Ww.bySection : {};
          for (const ww of Object.keys(xw)) {
            const sw = xw[ww];
            void 0 !== sw && (dw[ww] = sw)
          }
          return dw
        }), [Ww, ww]),
        setPick: nw
      }
    }
  },
  39586: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw
    });
    var sw = xw(2826),
      Kw = xw(2100);
    const ow = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ww, dw) {
        ww !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ww;
        for (const [sw, Kw] of dw) this.pending.set(sw, Kw);
        if (null !== this.timer) return;
        const xw = this.lastSentAt + 1100 - Date.now();
        xw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const dw = Array.from(this.pending, (ww => {
          let [dw, xw] = ww;
          return {
            nK: dw,
            VK: xw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const xw = ++this.sends;
        for (const {
            nK: Kw
          }
          of dw) this.latestSend.set(Kw, xw);
        const sw = ww => {
            for (const {
                nK: sw
              }
              of dw) this.latestSend.get(sw) === xw && (ww ? this.unsaved.delete(sw) : this.unsaved.set(sw, xw))
          },
          ow = this.heldWaiters;
        this.heldWaiters = [];
        const vw = Kw.d.updateCosmetics(ww, dw).then((() => (sw(!0), !0)), (ww => (console.error("Failed to update cosmetics", ww), sw(!1), !1))),
          Ow = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Ow, vw]).then((ww => {
          let [dw, xw] = ww;
          return this.sendsInFlight--, dw && xw
        })), this.inFlight.then((ww => {
          for (const dw of ow) dw(ww)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ww) {
        return [...this.unsaved.values()].some((dw => dw > ww))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function vw() {
      const ww = ow.sendCount;
      return {
        whenSaved: async () => {
          const dw = await ow.whenSaved();
          return ow.failedSince(ww) ? "failed" : dw ? "saved" : "unsaved"
        }
      }
    }

    function Ow(ww, dw) {
      for (const [xw, sw] of dw) ww.setPlayerCosmetics(xw, sw);
      if (null === sw.gameBridge.latest("connectedGame").websocketUrl) ow.save(ww, dw);
      else
        for (const [xw, Kw] of dw) sw.gameBridge.send("updateMyCosmetic", {
          nK: xw,
          VK: Kw
        })
    }
  },
  39584: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => nw,
      f: () => Sw,
      h: () => Yw,
      k: () => Dw
    });
    var sw = xw(456),
      Kw = xw(1635),
      ow = xw(1584),
      vw = xw(1481),
      Ow = xw(2572);
    const Ww = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sw(ww) {
      return Ww[ww]
    }

    function Cw(ww) {
      return (0, Ow.b)(ww) ? "outdated" : ww instanceof sw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
    }

    function Hw(ww, dw, xw) {
      return (0, vw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}${dw}`, xw, {
        retries: 3
      }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", dw, ww), {
        outcome: "failed",
        failure: Cw(ww)
      })))
    }

    function bw(ww) {
      return "outcome" in ww && "failed" === ww.outcome
    }

    function mw(ww) {
      return console.error("Error when trying to get with new name from DB", ww), {
        outcome: "refused",
        message: ww
      }
    }
    async function Dw(ww) {
      const dw = await Hw(ww, "/index/name/random", {});
      return bw(dw) ? dw : "err" in dw ? mw(dw.err) : (ww.setPlayerName(dw.name), {
        outcome: "changed",
        name: dw.name
      })
    }
    async function Yw(ww, dw) {
      const xw = await Hw(ww, "/index/name/update", {
        name: dw
      });
      return bw(xw) ? xw : "err" in xw ? mw(xw.err) : xw.nameExists ? {
        outcome: "taken"
      } : (ww.setPlayerName(dw), {
        outcome: "changed",
        name: dw
      })
    }

    function tw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const sw = 1 === dw ? 1 : 10 ** (dw - 1),
        ow = String(sw + Math.floor(xw() * (10 ** dw - sw)));
      return `${ww.slice(0,Kw.j-dw)}${ow}`
    }
    const Mw = [1, 2, 3, 4];
    async function nw(ww, dw) {
      const xw = await Yw(ww, dw);
      if ("taken" !== xw.outcome) return xw;
      for (const sw of Mw) {
        const xw = tw(dw, sw),
          Kw = await Yw(ww, xw);
        if ("taken" !== Kw.outcome) return Kw
      }
      return {
        outcome: "taken"
      }
    }
  },
  10723: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 50,
      Kw = ["gameAndTime", "gameOnly", "hidden"],
      ow = ["shown", "hidden"]
  },
  10616: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);