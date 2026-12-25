export const id = 182;
export const ids = [182];
export const modules = {
  10241: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => Yt
    });
    var kt = Bt(5139),
      St = Bt(3929),
      Nt = Bt(5393),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        item: rt
      } = tt;
      if ("giftVoucher" === rt.kind) {
        const tt = (0, kt.b)(rt.pack);
        return null === tt ? null : (0, gt.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: tt,
          alt: "",
          draggable: !1
        })
      }
      const Bt = function(tt) {
        switch (tt.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: tt.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: tt.currency, amount: tt.amount
            };
          default:
            return null
        }
      }(rt);
      return null === Bt ? null : (0, gt.jsx)(Nt.b, {
        reward: Bt
      })
    }

    function Yt(tt, rt) {
      switch (tt.kind) {
        case "giftVoucher":
          return {
            title: (0, St.h)(tt.pack), detail: rt("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: rt("metaInventory:xpBoostTitle", {
              multiplier: tt.multiplier
            }), detail: rt("metaInventory:xpBoostDetail", {
              minutes: tt.minutes
            })
          };
        case "gameGold":
          return {
            title: rt(`metaInventory:goldTitle_${tt.currency}`, {
              amount: tt.amount
            }), detail: rt(`metaInventory:goldArrives_${tt.currency}`)
          }
      }
    }
  },
  10248: (tt, rt, Bt) => {
    function kt(tt) {
      switch (tt.kind) {
        case "giftVoucher":
          return `voucher:${tt.pack}`;
        case "xpBoost":
          return `boost:${tt.multiplier}:${tt.minutes}`;
        case "gameGold":
          return `gold:${tt.currency}:${tt.amount}`
      }
    }

    function St(tt) {
      const rt = new Map;
      for (const St of tt) {
        var Bt;
        const tt = kt(St);
        rt.set(tt, [...null !== (Bt = rt.get(tt)) && void 0 !== Bt ? Bt : [], St])
      }
      return [...rt.entries()].map((tt => {
        let [rt, Bt] = tt;
        return {
          key: rt,
          items: [...Bt].sort(((tt, rt) => {
            var Bt, kt;
            return (null !== (Bt = tt.expiresAt) && void 0 !== Bt ? Bt : 1 / 0) - (null !== (kt = rt.expiresAt) && void 0 !== kt ? kt : 1 / 0) || tt.createdAt - rt.createdAt
          }))
        }
      }))
    }
    Bt.d(rt, {
      e: () => St
    })
  },
  39019: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ut
    });
    var kt = Bt(69),
      St = Bt(1525),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(39025),
      Yt = Bt(1366),
      Dt = Bt(1902),
      dt = Bt(2241),
      xt = Bt(1815),
      nt = Bt(1338);

    function Ut(tt) {
      var rt;
      let {
        onRenamed: Bt,
        passEscape: Ut = !1,
        autoFocus: Mt = !1
      } = tt;
      const {
        t: it
      } = (0, Nt.B)(), {
        userContext: Wt
      } = (0, Yt.e)(), [ft, Kt] = (0, kt.useState)(null !== (rt = Wt.getPlayerName()) && void 0 !== rt ? rt : ""), [Zt, Xt] = (0, kt.useState)(null), [Qt, wt] = (0, kt.useState)(!1), ht = (0, kt.useRef)(null), Ot = (0, kt.useRef)(Bt);
      Ot.current = Bt;
      const jt = (0, kt.useRef)(!0);

      function Pt(tt) {
        tt !== ft && ((0, St.o)(tt) ? (tt = (0, St.q)(tt), Xt(it("homePage:nameCharacters"))) : Xt(null), ht.current && (ht.current.value = tt), Kt(tt))
      }
      return (0, kt.useEffect)((() => (jt.current = !0, () => {
        jt.current = !1
      })), []), (0, kt.useEffect)((() => {
        var tt;
        Kt(null !== (tt = Wt.getPlayerName()) && void 0 !== tt ? tt : "")
      }), [Wt]), (0, kt.useEffect)((() => {
        const tt = ht.current;
        Mt && tt && (tt.focus(), tt.setSelectionRange(tt.value.length, tt.value.length))
      }), []), (0, nt.jsxs)(nt.Fragment, {
        children: [(0, nt.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, nt.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [gt.featureFlags.canChangeName && (0, nt.jsx)(dt.e, {
              className: "EnterName",
              placeholderText: it("homePage:enterName"),
              maxLength: St.h,
              defaultValue: ft,
              onValueChange: tt => {
                Pt(tt)
              },
              forcedText: Qt || !gt.featureFlags.canChangeName ? ft : null,
              blurOnEnter: !0,
              passEscape: Ut,
              domRef: ht
            }), (0, nt.jsx)(Dt.g, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Pt((0, St.d)())
              },
              children: (0, nt.jsx)(xt.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !gt.featureFlags.canChangeName && (0, nt.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, St.c)(ft, !gt.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, nt.jsx)(Dt.g, {
            className: "ChooseNameButton",
            disabled: Qt || ft === Wt.getPlayerName(),
            onClick: () => {
              ft.length < St.k ? Xt(it("homePage:changeNameMinLengthError", {
                length: St.k
              })) : ft.length > St.h ? Xt(it("homePage:changeNameMaxLengthError", {
                length: St.h
              })) : (wt(!0), Xt(null), (0, Lt.i)(Wt, ft).then((tt => {
                var rt;
                "changed" === tt.outcome && (null === (rt = Ot.current) || void 0 === rt || rt.call(Ot, tt.name));
                jt.current && (wt(!1), "taken" === tt.outcome ? Xt(it("homePage:nameTaken")) : "refused" === tt.outcome ? Xt(tt.message) : "failed" === tt.outcome && Xt(it((0, Lt.f)(tt.failure))))
              })))
            },
            children: it("general:choose")
          })]
        }), Zt && (0, nt.jsx)("div", {
          className: "ChooseAccNameError",
          children: Zt
        })]
      })
    }
  },
  39040: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      f: () => dt
    });
    var kt = Bt(1452),
      St = Bt(112),
      Nt = Bt(7387),
      gt = Bt(1366),
      Lt = Bt(1902),
      Yt = Bt(1815),
      Dt = Bt(1338);

    function dt(tt) {
      return St.featureFlags.useLogin && (null !== tt.loggedInInfo || tt.isLoggedIn())
    }

    function xt(tt) {
      let {
        className: rt
      } = tt;
      const {
        t: Bt
      } = (0, kt.B)(), {
        userContext: St
      } = (0, gt.e)();
      return dt(St) ? (0, Dt.jsxs)(Lt.R, {
        onClick: () => {
          (0, Nt.f)(St.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: St.type
        },
        className: rt,
        children: [(0, Dt.jsx)(Yt.b, {
          name: "right-from-bracket"
        }), Bt("auth:signOut")]
      }) : null
    }
  },
  39017: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => xB
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(790),
      gt = Bt(2088),
      Lt = Bt(4708),
      Yt = Bt(4662),
      Dt = Bt(1357),
      dt = Bt(2082),
      xt = Bt(4726),
      nt = Bt(10237),
      Ut = Bt(1366),
      Mt = Bt(2532),
      it = Bt(778),
      Wt = Bt(1912),
      ft = Bt(4670),
      Kt = Bt(5086),
      Zt = Bt(7756),
      Xt = Bt(3932),
      Qt = Bt(1313),
      wt = Bt.n(Qt),
      ht = Bt(1452),
      Ot = Bt(1815),
      jt = Bt(1902),
      Pt = Bt(1338);

    function ct(tt) {
      let {
        status: rt,
        shownName: Bt,
        onRetry: kt
      } = tt;
      const {
        t: St
      } = (0, ht.B)();
      return (0, Pt.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, Pt.jsx)(Ot.b, {
          name: "face-dizzy"
        }), (0, Pt.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === rt ? St("socialBar:playerNotFound", {
            playerName: Bt
          }) : St("playerProfile:loadFailed")
        }), "failed" === rt && (0, Pt.jsx)(jt.g, {
          onClick: kt,
          children: St("general:tryAgain")
        })]
      })
    }
    var bt = Bt(10480),
      mt = Bt(7161),
      yt = Bt(1960),
      Ft = Bt(10376);

    function pt(tt, rt, Bt) {
      return yt.e.setProfileVisibility(tt, rt, Bt)
    }
    var st = Bt(10370),
      Ct = Bt(2622),
      Vt = Bt(6684),
      Tt = Bt(112),
      ut = Bt(7174),
      Jt = Bt(39019);

    function At(tt) {
      let {
        player: rt,
        isEditing: Bt,
        onEdit: kt,
        onClose: St,
        onRenamed: Nt
      } = tt;
      const {
        t: gt
      } = (0, ht.B)();
      if (Bt) return (0, Pt.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, Pt.jsx)(Jt.b, {
          onRenamed: Nt,
          passEscape: !0,
          autoFocus: !0
        }), (0, Pt.jsx)(jt.X, {
          className: "PlayerProfileNameEditorCancel",
          onClick: St,
          children: gt("general:cancel")
        })]
      });
      const Lt = (0, Pt.jsx)(Mt.c, {
        text: (0, it.p)(rt.ranks, rt.name, rt.nameColour)
      });
      return kt ? (0, Pt.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: gt("playerProfile:changeName"),
        onClick: kt,
        children: [Lt, (0, Pt.jsx)(Ot.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, Pt.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: Lt
      })
    }
    var qt = Bt(1316),
      zt = Bt(4254),
      lt = Bt(39033),
      ot = Bt(2153);

    function et(tt) {
      let {
        previewRef: rt,
        onClosed: Bt
      } = tt;
      const {
        t: St
      } = (0, ht.B)(), {
        userContext: Nt
      } = (0, Ut.e)(), gt = (0, qt.j)(), Lt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => {
        var tt;
        const kt = Lt.current;
        !gt && kt && (Lt.current = null, null !== (tt = rt.current) && void 0 !== tt && tt.isReady() && rt.current.setAllCosmetics(Nt.getPlayerCosmetics()), kt.whenSaved().then((tt => {
          "saved" === tt ? Bt() : "failed" === tt && ot.m.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [gt]), (0, Pt.jsxs)(jt.g, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          Lt.current = (0, lt.h)(), (0, zt.e)("profile")
        },
        children: [(0, Pt.jsx)(Ot.b, {
          name: "shirt"
        }), St("general:customize")]
      })
    }
    var Ht = Bt(2802),
      vt = Bt(2923),
      It = Bt(39040),
      Gt = Bt(1540);

    function Rt(tt) {
      let {
        mode: rt
      } = tt;
      const {
        t: Bt
      } = (0, ht.B)(), [St, Nt] = (0, kt.useState)(!1);
      return "prominent" === rt ? (0, Pt.jsxs)(Gt.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, Pt.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, Pt.jsx)(Ot.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Bt("socialBar:logInToSaveProgress")]
        }), (0, Pt.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Bt("savePrompt:popupBodyNoMinutes")
        }), (0, Pt.jsx)(vt.e, {
          showProgressUpdateMessage: !0
        }), (0, Pt.jsx)(It.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, Pt.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, Pt.jsxs)(Gt.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": St,
          onClick: () => {
            Nt(!St)
          },
          children: [(0, Pt.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, Pt.jsx)(Ot.b, {
              name: "user"
            })
          }), (0, Pt.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, Pt.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Bt("homePage:account")
            }), (0, Pt.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Bt("quietSignOutOnly" === rt ? "auth:signOut" : Tt.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, Pt.jsx)(Ot.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), St && (0, Pt.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== rt && (0, Pt.jsx)(vt.e, {
            showProgressUpdateMessage: !0
          }), (0, Pt.jsx)(It.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var Et = Bt(455),
      tr = Bt(155);
    const rr = (0, Bt(4617).b)() ? {
      Loader: (0, kt.lazy)((() => Promise.all([Bt.e(315), Bt.e(309), Bt.e(313), Bt.e(317), Bt.e(350), Bt.e(211)]).then((() => Bt(44491))))),
      prefetch: (tt, rt) => {
        Bt.e(316).then((() => Bt(42152))).then((Bt => {
          Bt.prefetchPlayerAchievements(tt, rt)
        })).catch((tt => {
          console.warn("Failed to prefetch a profile's achievements", tt)
        }))
      }
    } : null;
    var Br = Bt(7046);
    Bt(10227);
    var kr = Bt(1977),
      Sr = Bt(6787),
      Nr = Bt(10241),
      gr = Bt(10248),
      Lr = Bt(7769),
      Yr = Bt(5387);
    const Dr = 6;

    function dr() {
      const {
        t: tt
      } = (0, ht.B)(), {
        userContext: rt
      } = (0, Ut.e)(), Bt = (0, Yr.y)(rt);
      if (null === Bt || 0 === Bt.items.length) return null;
      const kt = (0, gr.e)(Bt.items),
        St = function(tt) {
          return tt.items.filter((tt => tt.isNew)).length
        }(Bt) > 0;
      return (0, Pt.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, Pt.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, Pt.jsx)(Sr.b, {}), tt("metaInventory:title")]
        }), (0, Pt.jsxs)(kr.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Lr.e,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, Pt.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: kt.slice(0, Dr).map((tt => (0, Pt.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, Pt.jsx)(Nr.d, {
                item: tt.items[0]
              }), tt.items.length > 1 && (0, Pt.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", tt.items.length]
              })]
            }, tt.key)))
          }), (0, Pt.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [St && (0, Pt.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: tt("metaInventory:new")
            }), tt("metaInventory:seeAll"), (0, Pt.jsx)(Ot.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function xr(tt) {
      let {
        icon: rt,
        label: Bt,
        value: kt,
        tone: St
      } = tt;
      return (0, Pt.jsxs)(Gt.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${St}`,
        children: [(0, Pt.jsx)(Ot.b, {
          name: rt,
          className: "PlayerProfileStatIcon"
        }), (0, Pt.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Pt.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Bt
          }), (0, Pt.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: kt
          })]
        })]
      })
    }
    var nr = Bt(5311);

    function Ur(tt) {
      var rt;
      let {
        profile: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, ht.B)();
      let Nt = kt("homePage:profileUnknown");
      if (Bt.lastOnline) {
        const tt = (0, ht.m)(St.code, "homePage:profileTimeAgo");
        Nt = kt("homePage:profileTimeAgo", {
          time: (0, tr.O)(tt, Bt.lastOnline, Date.now())
        })
      }
      let gt = kt("homePage:profileUnknown");
      Bt.accountCreatedAt && (gt = new Date(Bt.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Lt = null !== (rt = Bt.matchesPlayed) && void 0 !== rt ? rt : 0;
      return (0, Pt.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Bt.timePlayedHidden && (0, Pt.jsx)(xr, {
          tone: "indigo",
          icon: "hourglass",
          label: kt("homePage:profileTimePlayed"),
          value: (0, nr.c)(Bt.totalPlayMinutes)
        }), (0, Pt.jsx)(xr, {
          tone: "teal",
          icon: "wifi",
          label: kt("homePage:profileLastOnline"),
          value: Nt
        }), (0, Pt.jsx)(xr, {
          tone: "pink",
          icon: "calendar",
          label: kt("homePage:profileJoined"),
          value: gt
        }), Lt > 0 && (0, Pt.jsx)(xr, {
          tone: "orange",
          icon: "swords",
          label: kt("homePage:profileMatchesPlayed"),
          value: Lt.toLocaleString()
        })]
      })
    }
    var Mr = Bt(6609);

    function ir(tt) {
      let {
        releasedGames: rt
      } = tt;
      const {
        t: Bt
      } = (0, ht.B)();
      return (0, Pt.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, Pt.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Bt("homePage:profileReleasedGames")
        }), 0 === rt.length && (0, Pt.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Bt("homePage:profileNoReleasedGames")
        }), rt.length > 0 && (0, Pt.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: rt.map((tt => (0, Pt.jsx)(Mr.i, {
            source: {
              type: "preview",
              preview: tt
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, tt.schematicId)))
        })]
      })
    }
    var Wr = Bt(39045),
      fr = Bt(7055);
    var Kr = Bt(5453),
      Zr = Bt(1787),
      Xr = Bt(7165),
      Qr = Bt(7167);

    function wr(tt, rt, Bt) {
      const kt = [];
      for (let St = Bt - (0, fr.r)(Bt); St + fr.c > rt; St -= fr.c) {
        const Nt = [];
        for (let kt = St; kt < St + fr.c; kt++) Nt.push(kt < rt || kt > Bt ? null : {
          day: kt,
          played: tt.has(kt)
        });
        kt.push({
          start: St,
          days: Nt
        })
      }
      return kt
    }
    const hr = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Or(tt) {
      return tt instanceof HTMLElement && void 0 !== tt.dataset.day ? {
        element: tt,
        day: Number(tt.dataset.day)
      } : null
    }
    const jr = (0, kt.memo)((function(tt) {
        var rt, Bt, St, Nt;
        let {
          playDays: gt,
          hidden: Lt,
          extraPlayedDay: Yt,
          visibility: Dt,
          onVisibilityChange: dt,
          userContext: xt,
          ownStreak: nt,
          streakSaveWaitMs: Ut,
          lastInGameDays: Mt,
          onStreakSaved: it
        } = tt;
        const {
          t: Wt,
          selectedLanguage: ft
        } = (0, ht.B)(), [Kt, Zt] = (0, kt.useState)("last12Months"), [Xt, Qt] = (0, kt.useState)(null), [Ot, jt] = (0, kt.useState)(null), {
          played: ct,
          lastDay: bt
        } = (0, kt.useMemo)((() => {
          const tt = new Set((0, fr.p)(gt));
          return null !== Yt && tt.add(Yt), {
            played: tt,
            lastDay: Math.max((0, fr.l)(), ...tt)
          }
        }), [gt, Yt]), yt = (0, kt.useMemo)((() => new Set(null === nt || void 0 === nt ? void 0 : nt.savedPlayDays)), [null === nt || void 0 === nt ? void 0 : nt.savedPlayDays]), Ft = (0, kt.useMemo)((() => new Set(null === nt || void 0 === nt ? void 0 : nt.frozenPlayDays)), [null === nt || void 0 === nt ? void 0 : nt.frozenPlayDays]), pt = null !== (rt = null === nt || void 0 === nt ? void 0 : nt.streakSavePrice) && void 0 !== rt ? rt : null, st = null !== (Bt = null === nt || void 0 === nt ? void 0 : nt.streakFreezePrice) && void 0 !== Bt ? Bt : null, Ct = null !== pt, Vt = (0, kt.useMemo)((() => {
          if (!Ct) return null;
          const tt = function(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let kt = rt - 1; kt >= rt - Bt; kt--)
              if (!tt.has(kt)) return tt.has(kt - 1) ? kt : null;
            return null
          }(new Set((0, fr.p)(gt)), bt);
          return null !== tt && null !== Mt && tt >= Mt.first && tt <= Mt.last ? null : tt
        }), [Ct, gt, bt, Mt]), Tt = null !== Vt || null !== st, [ut, Jt] = (0, kt.useState)(0), At = (0, kt.useMemo)((() => {
          var tt;
          const rt = null === Mt ? null : null !== (tt = Mt.endedAt) && void 0 !== tt ? tt : Date.now(),
            Bt = Math.max(Date.now() + Ut, null === rt ? 0 : rt + 3e5);
          return Bt > Date.now() ? Bt : null
        }), [Ut, Mt, gt, ut]);
        (0, kt.useEffect)((() => {
          if (null === At || !Tt) return;
          const tt = setTimeout((() => {
            it().finally((() => {
              Jt((tt => tt + 1))
            }))
          }), At - Date.now());
          return () => {
            clearTimeout(tt)
          }
        }), [At, Tt, it]);
        const qt = (0, kt.useCallback)(((tt, rt) => {
            jt(null === tt ? null : {
              refusal: tt,
              day: rt
            })
          }), []),
          [zt, lt] = (0, kt.useState)(null),
          ot = null === Ot || null === Vt || Ot.day !== Vt && "dayChanged" !== Ot.refusal || "inGame" === Ot.refusal && null === At ? null : Ot.refusal,
          et = (0, fr.s)(bt),
          {
            weeks: Ht,
            daysPlayed: vt,
            streak: It
          } = (0, kt.useMemo)((() => {
            const {
              first: tt,
              last: rt
            } = (0, fr.i)(Kt, bt);
            let Bt = 0;
            for (const kt of ct) kt >= tt && kt <= rt && !Ft.has(kt) && Bt++;
            return {
              weeks: wr(ct, tt, rt),
              daysPlayed: Bt,
              streak: (0, fr.f)(ct, bt)
            }
          }), [ct, bt, Kt, Ft]),
          Rt = (0, kt.useMemo)((() => {
            const tt = [{
              value: "last12Months",
              label: Wt("homePage:profileDaysPlayedLast12Months")
            }];
            for (let rt = et; rt >= fr.d; rt--) tt.push({
              value: String(rt),
              label: String(rt)
            });
            return tt
          }), [et, Wt]),
          Et = (0, kt.useMemo)((() => new Intl.DateTimeFormat(ft.code, {
            month: "short",
            timeZone: "UTC"
          })), [ft.code]),
          rr = (0, kt.useMemo)((() => fr.v.map((tt => ({
            value: tt,
            label: Wt(hr[tt])
          })))), [Wt]),
          Br = (0, kt.useCallback)((tt => {
            if ("mouse" !== tt.pointerType) return;
            const rt = Or(tt.target),
              Bt = tt.target === tt.currentTarget || tt.target instanceof HTMLElement && tt.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === rt && Bt || Qt(rt)
          }), []),
          kr = (0, kt.useCallback)((tt => {
            "mouse" === tt.pointerType && Qt(null)
          }), []),
          Sr = (0, kt.useCallback)((tt => {
            Qt(Or(tt.target))
          }), []),
          Nr = (0, kt.useCallback)((() => {
            Qt(null)
          }), []);
        return (0, Pt.jsxs)(Gt.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [Lt && (0, Pt.jsxs)(Pt.Fragment, {
            children: [(0, Pt.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Wt("homePage:profileDaysPlayed")
            }), (0, Pt.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Wt("homePage:profileDaysPlayedHidden")
            })]
          }), !Lt && (0, Pt.jsxs)(Pt.Fragment, {
            children: [(0, Pt.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Pt.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === vt ? Wt("homePage:profileDaysPlayedCountOne") : Wt("homePage:profileDaysPlayedCount", {
                  count: vt.toLocaleString(ft.code)
                })
              }), It > 0 && (0, Pt.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Wt("homePage:profileDaysPlayedStreak", {
                  count: It.toLocaleString(ft.code)
                })
              }), (null !== pt || null !== st) && (0, Pt.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Vt && null !== pt && (0, Pt.jsx)(Qr.e, {
                  day: Vt,
                  today: bt,
                  played: ct,
                  price: pt,
                  disabled: null !== At,
                  userContext: xt,
                  onSaved: it,
                  onError: qt
                }), null !== st && (0, Pt.jsx)(mt.b, {
                  held: null !== (St = null === nt || void 0 === nt ? void 0 : nt.streakFreezes) && void 0 !== St ? St : 0,
                  price: st,
                  disabled: null !== At,
                  userContext: xt,
                  onBought: it,
                  onError: lt
                })]
              }), (0, Pt.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Pt.jsx)(Kr.e, {
                  options: Rt,
                  value: null !== (Nt = Rt.find((tt => tt.value === String(Kt)))) && void 0 !== Nt ? Nt : Rt[0],
                  onChange: tt => {
                    Qt(null), Zt("last12Months" === tt.value ? "last12Months" : Number(tt.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Dt && (0, Pt.jsx)(Kr.e, {
                  options: rr,
                  value: Dt,
                  label: Wt("homePage:profileVisibility"),
                  onChange: tt => {
                    tt.value !== Dt && dt(tt.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Pt.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: Br,
              onPointerLeave: kr,
              onClick: Sr,
              children: Ht.map((tt => {
                let {
                  start: rt,
                  days: Bt
                } = tt;
                const kt = function(tt) {
                  for (const rt of tt)
                    if (null !== rt && 1 === new Date(rt.day * tr.d).getUTCDate()) return rt.day;
                  return null
                }(Bt);
                return (0, Pt.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Pt.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === kt ? null : Et.format(kt * tr.d)
                  }), Bt.map(((tt, rt) => (0, Pt.jsx)("div", {
                    className: wt()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === tt || void 0 === tt ? void 0 : tt.played,
                      PlayerProfilePlayGraphSaved: null !== tt && yt.has(tt.day),
                      PlayerProfilePlayGraphFrozen: null !== tt && Ft.has(tt.day),
                      PlayerProfilePlayGraphOutside: null === tt,
                      PlayerProfilePlayGraphShown: null !== tt && tt.day === (null === Xt || void 0 === Xt ? void 0 : Xt.day)
                    }),
                    "data-day": null === tt ? void 0 : tt.day
                  }, rt)))]
                }, rt)
              }))
            }), null !== Xt && (0, Pt.jsx)(Zr.k, {
              reference: Xt.element,
              placement: "top",
              className: "",
              onPressOutside: Nr,
              children: Ft.has(Xt.day) ? Wt("streakSave:frozenDay", {
                day: (0, Xr.e)(ft.code, Xt.day)
              }) : yt.has(Xt.day) ? Wt("streakSave:savedDay", {
                day: (0, Xr.e)(ft.code, Xt.day)
              }) : (0, Xr.e)(ft.code, Xt.day)
            }), null !== ot && (0, Pt.jsx)(Qr.h, {
              refusal: ot
            }), null === ot && null !== zt && (0, Pt.jsx)(Qr.h, {
              refusal: zt
            }), null === ot && null === zt && Tt && null !== At && (0, Pt.jsx)(Qr.l, {})]
          })]
        })
      })),
      Pr = {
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
      cr = (Object.keys(Pr), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function br(tt) {
      if ("string" !== typeof tt) return null;
      const rt = tt.indexOf(":"),
        Bt = tt.slice(0, rt),
        kt = tt.slice(rt + 1);
      return rt <= 0 || ! function(tt) {
        return "string" === typeof tt && Object.prototype.hasOwnProperty.call(Pr, tt)
      }(Bt) || ! function(tt) {
        return "string" === typeof tt && cr.test(tt)
      }(kt) ? null : {
        family: Bt,
        month: kt
      }
    }

    function mr(tt) {
      return null !== br(tt)
    }

    function yr(tt) {
      return Pr[br(tt).family]
    }

    function Fr(tt) {
      const [rt, Bt] = tt.split("-").map(Number);
      return Date.UTC(rt, Bt - 1, 1)
    }
    var pr = Bt(1781),
      ar = Bt(5128);
    const sr = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Cr() {
      const {
        t: tt,
        selectedLanguage: rt
      } = (0, ht.B)(), Bt = (0, kt.useMemo)((() => new Intl.DateTimeFormat(rt.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [rt.code]);
      return rt => {
        const {
          month: kt
        } = br(rt);
        return tt(yr(rt).nameKey, {
          month: Bt.format(Fr(kt))
        })
      }
    }

    function Vr(tt) {
      var rt;
      let {
        profileTags: Bt
      } = tt;
      const {
        t: kt
      } = (0, ht.B)(), St = Cr(), Nt = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.tags.filter(mr)) && void 0 !== rt ? rt : [];
      return Bt && 0 !== Nt.length ? (0, Pt.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, Pt.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: kt("homePage:profileTagsTitle")
        }), (0, Pt.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: Nt.map((tt => {
            const rt = St(tt);
            return (0, Pt.jsx)("button", {
              type: "button",
              className: wt()("PlayerProfileTag", sr[yr(tt).rarity]),
              onClick: () => {
                var rt;
                pr.NotificationProvider.showCustomPopup({
                  body: (0, Pt.jsx)(ur, {
                    tag: tt,
                    holders: Bt.holders[tt],
                    detail: null === (rt = Bt.details) || void 0 === rt ? void 0 : rt[tt]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: rt
            }, tt)
          }))
        })]
      }) : null
    }
    const Tr = {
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

    function ur(tt) {
      let {
        tag: rt,
        holders: Bt,
        detail: kt
      } = tt;
      const {
        t: St
      } = (0, ht.B)(), Nt = Cr(), {
        rarity: gt,
        descriptionKey: Lt
      } = yr(rt), Yt = function(tt) {
        const {
          t: rt
        } = (0, ht.B)();
        if (!tt) return null;
        const Bt = [];
        void 0 !== tt.place && Bt.push(rt("homePage:profileTagDetailPlace", {
          place: tt.place
        }));
        const kt = void 0 !== tt.team ? Tr[tt.team] : void 0;
        return kt && (Bt.push(rt(kt.team)), void 0 !== tt.teamWon && Bt.push(rt(tt.teamWon ? kt.won : kt.lost))), Bt.length > 0 ? Bt.join(" \xb7 ") : null
      }(kt);
      let Dt = null;
      return 1 === Bt ? Dt = St("homePage:profileTagOnlyHolder") : void 0 !== Bt && (Dt = St("homePage:profileTagHolders", {
        count: Bt
      })), (0, Pt.jsxs)("div", {
        className: wt()("PlayerProfileTagDetail", sr[gt]),
        children: [(0, Pt.jsx)(ar.e, {
          tier: gt,
          className: "PlayerProfileTagDetailRarity"
        }), (0, Pt.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: Nt(rt)
        }), (0, Pt.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: St(Lt)
        }), null !== Yt && (0, Pt.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: Yt
        }), null !== Dt && (0, Pt.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: Dt
        })]
      })
    }
    var Jr = Bt(10386),
      Ar = Bt(10495);

    function qr(tt) {
      let {
        name: rt,
        isOwnProfile: Bt,
        source: kt,
        goTo: St,
        openFullList: Nt,
        openOverlay: gt = Jr.g
      } = tt;
      const {
        t: Lt
      } = (0, ht.B)();
      return (0, Pt.jsx)(Ar.e, {
        className: "PlayerProfileMatchHistory",
        title: Lt("matchHistory:title"),
        texts: (0, Jr.d)(Lt, rt, Bt),
        source: kt,
        onOpen: tt => {
          gt({
            name: rt,
            isOwnProfile: Bt,
            source: kt,
            start: {
              kind: "match",
              entry: tt
            },
            goTo: St
          })
        },
        onSeeMore: Nt,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var zr = Bt(7783),
      lr = Bt(10510),
      or = Bt(10524),
      er = Bt(10477),
      Hr = Bt(10361);
    const vr = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      Ir = fr.v;
    var Gr = Bt(6778),
      Rr = Bt(5200),
      Er = Bt(1577);
    const tB = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      rB = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      BB = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      kB = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function SB(tt) {
      let {
        labelKey: rt,
        noteKey: Bt,
        values: kt,
        valueLabelKeys: St,
        value: Nt,
        onChange: gt,
        className: Lt
      } = tt;
      const {
        t: Yt
      } = (0, ht.B)();
      return (0, Pt.jsxs)("div", {
        className: void 0 === Lt ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${Lt}`,
        children: [(0, Pt.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Yt(rt)
        }), void 0 !== Bt && (0, Pt.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Yt(Bt)
        }), (0, Pt.jsx)(Rr.c, {
          options: kt.map((tt => ({
            value: tt,
            label: Yt(St[tt])
          }))),
          value: Nt,
          onChange: gt,
          ariaLabel: Yt(rt)
        })]
      })
    }

    function NB(tt) {
      let {
        privacy: rt,
        setPrivacy: Bt
      } = tt;
      const {
        t: kt
      } = (0, ht.B)();
      return (0, Pt.jsxs)(Pt.Fragment, {
        children: [(0, Pt.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, Pt.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: kt("friendsFeed:privacyTitle")
          }), (0, Pt.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: kt("friendsFeed:privacySubtitle")
          })]
        }), (0, Pt.jsx)(SB, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: Hr.f,
          valueLabelKeys: BB,
          value: rt.ffPlays,
          onChange: tt => {
            Bt("ffPlays", tt)
          }
        }), (0, Pt.jsx)(SB, {
          labelKey: "friendsFeed:privacyStreaks",
          values: Hr.j,
          valueLabelKeys: kB,
          value: rt.ffStreaks,
          onChange: tt => {
            Bt("ffStreaks", tt)
          }
        })]
      })
    }

    function gB(tt) {
      var rt;
      let {
        privacy: Bt,
        setVisibility: kt,
        setFeedPrivacy: St
      } = tt;
      const {
        t: Nt
      } = (0, ht.B)(), gt = (0, Gr.i)(Bt), Lt = null === gt || void 0 === gt ? void 0 : gt.profile, Yt = null !== (rt = null === gt || void 0 === gt ? void 0 : gt.feed) && void 0 !== rt ? rt : null;
      return (0, Pt.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Pt.jsx)(Er.e, {
          children: Nt("homePage:profilePrivacy")
        }), (0, Pt.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [vr.map((tt => {
            var rt;
            return (0, Pt.jsx)(SB, {
              labelKey: tB[tt],
              noteKey: rB[tt],
              values: Ir,
              valueLabelKeys: hr,
              value: null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt[tt]) && void 0 !== rt ? rt : null,
              onChange: rt => {
                kt(tt, rt)
              }
            }, tt)
          })), Yt && (0, Pt.jsx)(NB, {
            privacy: Yt,
            setPrivacy: St
          })]
        })]
      })
    }

    function LB(tt) {
      let {
        privacy: rt,
        setVisibility: Bt,
        feedPrivacy: St,
        setFeedPrivacy: Nt
      } = tt;
      const {
        t: gt
      } = (0, ht.B)(), Lt = (0, kt.useMemo)((() => new Gr.e), []);
      (0, kt.useEffect)((() => {
        Lt.set({
          profile: rt,
          feed: St
        })
      }), [Lt, rt, St]);
      const Yt = (0, kt.useRef)(Bt);
      Yt.current = Bt;
      const Dt = (0, kt.useRef)(Nt);
      Dt.current = Nt;
      const dt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => () => {
        var tt;
        null === (tt = dt.current) || void 0 === tt || tt.tearDownNotification()
      }), []), (0, Pt.jsxs)(Gt.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var tt;
          null === (tt = dt.current) || void 0 === tt || tt.tearDownNotification(), dt.current = pr.NotificationProvider.showCustomPopup({
            body: (0, Pt.jsx)(gB, {
              privacy: Lt,
              setVisibility: (tt, rt) => {
                Yt.current(tt, rt)
              },
              setFeedPrivacy: (tt, rt) => {
                Dt.current(tt, rt)
              }
            })
          })
        },
        children: [(0, Pt.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Pt.jsx)(Ot.b, {
            name: "lock"
          })
        }), (0, Pt.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Pt.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: gt("homePage:profilePrivacy")
          }), (0, Pt.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: gt("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Pt.jsx)(Ot.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const YB = (0, kt.lazy)(st.c);

    function DB(tt) {
      var rt, Bt;
      let {
        profile: St,
        isOwnProfile: Nt,
        userContext: gt,
        loginMode: Lt,
        ownPrivacy: {
          privacy: Yt,
          setVisibility: Dt
        },
        friendsFeed: dt,
        ownAchievementsPlayer: xt,
        refetchProfile: nt,
        matchHistorySource: Ut
      } = tt;
      const Mt = (0, kr.useNavigatePreserveSearch)(),
        it = (0, kt.useCallback)((tt => {
          Dt("playDays", tt)
        }), [Dt]);
      if (!St) return (0, Pt.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, Pt.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Pt.jsx)(Wt.c, {})
        })
      });
      const ft = Nt && gt.playerHasRank("youtuber"),
        Kt = null === rr || void 0 === rr ? void 0 : rr.Loader,
        Zt = (0, er.O)(St),
        Xt = (0, zr.l)({
          urlId: St.urlId,
          name: St.player.name
        });
      return (0, Pt.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Lt && (0, Pt.jsx)(Rt, {
          mode: "prominent"
        }), (0, Pt.jsx)(Ur, {
          profile: St
        }), (0, Pt.jsx)(Vr, {
          profileTags: St.profileTags
        }), Nt && (0, Pt.jsx)(dr, {}), void 0 !== St.playDays && (0, Pt.jsx)(jr, {
          playDays: St.playDays,
          hidden: !0 === St.playDaysHidden,
          extraPlayedDay: Nt && void 0 !== St.playDaysVisibility ? (0, Br.e)(St.player.name) : null,
          visibility: null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.playDays) && void 0 !== rt ? rt : null,
          onVisibilityChange: it,
          userContext: gt,
          ownStreak: Nt ? St : null,
          streakSaveWaitMs: Nt && null !== (Bt = St.streakSaveWaitMs) && void 0 !== Bt ? Bt : 0,
          lastInGameDays: Nt ? (0, Br.b)(St.player.name) : null,
          onStreakSaved: nt
        }, St.player.name), null !== Ut && (0, Pt.jsx)(qr, {
          name: St.player.name,
          isOwnProfile: Nt,
          source: Ut,
          goTo: Mt,
          openFullList: () => {
            const tt = (0, zr.d)({
              urlId: St.urlId,
              name: St.player.name
            });
            null === tt ? (0, Jr.g)({
              name: St.player.name,
              isOwnProfile: Nt,
              source: Ut,
              start: {
                kind: "list"
              },
              goTo: Mt
            }) : Mt(tt)
          }
        }, `matchHistory:${St.player.name}`), null !== Zt && (0, Pt.jsx)(or.d, {
          clips: Zt,
          saver: Nt ? lr.g : null,
          goTo: Mt,
          openFullList: null === Xt ? null : () => {
            Mt(Xt)
          }
        }, `savedMatches:${St.player.name}`), Kt && (0, Pt.jsx)(kt.Suspense, {
          fallback: null,
          children: (0, Pt.jsx)(Kt, {
            player: Nt ? xt : St.player,
            isOwnProfile: Nt
          })
        }), (St.socialLinks.length > 0 || ft) && (0, Pt.jsx)(Wr.e, {
          socialLinks: St.socialLinks,
          editable: ft,
          userContext: gt,
          onLinksUpdated: nt
        }), (0, Pt.jsx)(ir, {
          releasedGames: St.releasedGames
        }), dt.feed && (0, Pt.jsx)(kt.Suspense, {
          fallback: null,
          children: (0, Pt.jsx)(YB, {
            feed: dt.feed
          })
        }), ("quiet" === Lt || "quietSignOutOnly" === Lt) && (0, Pt.jsx)(Rt, {
          mode: Lt
        }), Nt && void 0 !== St.privacy && null !== Yt && (0, Pt.jsx)(LB, {
          privacy: Yt,
          setVisibility: Dt,
          feedPrivacy: dt.privacy,
          setFeedPrivacy: dt.setPrivacy
        })]
      })
    }
    var dB = Bt(91);

    function xB() {
      var tt, rt, Bt, Qt;
      const ht = (0, Dt.y)(),
        {
          playerName: Ot,
          playerUrlName: jt
        } = (0, St.x)(),
        yt = (0, St.q)(),
        Jt = (0, Nt.e)(yt.pathname),
        qt = Jt && ("urlId" in Jt ? `urlId:${Jt.urlId}` : `name:${Jt.lowerCaseName}`),
        zt = (0, kt.useRef)(qt);
      zt.current = qt;
      const {
        userContext: lt,
        isUserContextUpdating: ot
      } = (0, Ut.e)(), vt = (0, kt.useRef)(null), It = (0, kt.useRef)(null), Gt = (0, kt.useRef)(null), Rt = (0, kt.useRef)(!1), Br = (0, kt.useRef)(null), [Sr, Nr] = (0, kt.useState)((() => {
        const tt = Jt && Kt.b.peek(lt, Jt);
        return tt ? {
          status: "loaded",
          profile: tt,
          playerKey: qt
        } : {
          status: "loading"
        }
      })), [gr, Lr] = (0, kt.useState)(0);
      (0, kt.useEffect)(ft.m, []), (0, nt.b)();
      const [Yr] = (0, kt.useState)(Zt.i), {
        isOwnPath: Dr,
        ownNamePlayer: dr,
        ownAchievementsPlayer: xr
      } = function(tt, rt, Bt) {
        var St;
        const Nt = rt.getPlayerName(),
          gt = !Bt && null !== tt && "lowerCaseName" in tt && "" !== Nt && tt.lowerCaseName === Nt.toLowerCase(),
          Lt = (0, kt.useMemo)((() => ({
            name: Nt
          })), [Nt]);
        (0, kt.useEffect)((() => {
          gt && (null === rr || void 0 === rr || rr.prefetch(rt, Lt))
        }), [gt, rt]);
        const Yt = null !== (St = rt.getPlayerCosmetics().nameColour) && void 0 !== St ? St : Et.c,
          Dt = (0, kt.useMemo)((() => {
            const tt = rt.getPlayerRanks();
            return {
              name: Nt,
              ranks: tt,
              nameColour: (0, tr.Ub)(tt, Yt)
            }
          }), [rt, Nt, Yt]);
        return {
          isOwnPath: gt,
          ownNamePlayer: Dt,
          ownAchievementsPlayer: Lt
        }
      }(Jt, lt, ot);
      (0, kt.useEffect)((() => {
        var tt, rt;
        if (ot) return;
        if (!Jt) return void Nr({
          status: "notFound",
          playerKey: qt
        });
        const Bt = "urlId" in Jt && (null === (tt = It.current) || void 0 === tt ? void 0 : tt.urlId) === Jt.urlId && Gt.current === lt;
        if (Bt && Rt.current) return;
        const kt = Bt ? null : Kt.b.peek(lt, Jt);
        let St = !1;
        const Nt = tt => "loaded" === tt.status && (tt.playerKey === qt || "urlId" in Jt && tt.profile.urlId === Jt.urlId);
        kt ? (Gt.current = lt, Rt.current = !1, Nr({
          status: "loaded",
          profile: kt,
          playerKey: qt
        }), Kt.b.invalidate(Jt)) : Nr((tt => Nt(tt) ? tt : {
          status: "loading"
        }));
        return (null !== (rt = (0, Yt.g)(lt, Jt)) && void 0 !== rt ? rt : (0, Lt.e)(lt, Jt)).then((tt => {
          St || ("loaded" === tt.status && (Gt.current = lt, Rt.current = !0), Nr((rt => "failed" === tt.status && Nt(rt) ? rt : {
            ...tt,
            playerKey: qt
          })))
        })), () => {
          St = !0
        }
      }), [ot, qt, lt, gr]);
      const nr = "loading" === Sr.status || Sr.playerKey === qt || "loaded" === Sr.status && !!Jt && "urlId" in Jt && Sr.profile.urlId === Jt.urlId ? Sr : {
          status: "loading"
        },
        Ur = "loaded" === nr.status ? nr.profile : null,
        Mr = "loading" === nr.status ? null : (0, Lt.d)(nr),
        ir = null !== Ur && void 0 !== Ur && Ur.urlId ? (0, Nt.h)({
          urlId: Ur.urlId,
          name: Ur.player.name
        }) : null;
      (0, dt.i)(ir);
      const Wr = null !== Ur && void 0 !== Ur && Ur.player.cosmetics.profileEffect ? Xt.c[Ur.player.cosmetics.profileEffect] : void 0,
        fr = null !== Ur && !ot && lt.getPlayerName().toLowerCase() === Ur.player.name.toLowerCase(),
        Kr = (0, Ct.b)(null === Ur || void 0 === Ur ? void 0 : Ur.player.name),
        Zr = fr || Dr;
      It.current = Ur;
      const Xr = (0, kt.useCallback)((() => {
          if (!Jt) return Promise.resolve(!1);
          Kt.b.invalidate(Jt);
          const tt = Kt.b.get(lt, Jt).then((rt => {
            const Bt = Br.current;
            return Bt && Bt !== tt ? Bt : zt.current === qt && (Rt.current = !0, Nr({
              status: "loaded",
              profile: rt,
              playerKey: qt
            }), !0)
          })).catch((rt => {
            console.error("Failed to refresh user profile", rt);
            const Bt = Br.current;
            return !(!Bt || Bt === tt) && Bt
          }));
          return Br.current = tt, tt
        }), [qt, lt]),
        Qr = (0, kt.useMemo)((() => function(tt) {
          return null !== tt && void 0 !== tt && tt.privacy ? tt.privacy : void 0 === (null === tt || void 0 === tt ? void 0 : tt.playDaysVisibility) ? null : {
            playDays: tt.playDaysVisibility
          }
        }(Ur)), [Ur]),
        wr = (0, st.i)(lt, Zr ? st.e : Kr && null !== (tt = null === Ur || void 0 === Ur ? void 0 : Ur.urlId) && void 0 !== tt ? tt : null),
        hr = wr.refetch,
        Or = (0, kt.useCallback)((tt => ("playDays" !== tt && "timePlayed" !== tt || hr(), Xr())), [Xr, hr]),
        jr = function(tt, rt, Bt, St) {
          const {
            picks: Nt,
            setPick: gt
          } = (0, Ft.e)(tt, rt, pt, St, "Failed to set profile visibility");
          return {
            privacy: (0, kt.useMemo)((() => null === Bt ? null : {
              ...Bt,
              ...Nt
            }), [Bt, Nt]),
            setVisibility: gt
          }
        }(lt, null !== (rt = null === Ur || void 0 === Ur ? void 0 : Ur.player.name) && void 0 !== rt ? rt : null, Qr, Or),
        Pr = function(tt) {
          const {
            userContext: rt,
            isUserContextUpdating: Bt
          } = (0, Ut.e)(), kt = (0, Ht.i)({
            enabled: tt && !Bt
          });
          return tt && null !== kt ? rt.isLoggedIn() ? kt.length > 0 ? "quiet" : Tt.featureFlags.useLogin ? "quietSignOutOnly" : null : kt.length > 0 ? "prominent" : null : null
        }(Zr),
        {
          isEditingName: cr,
          startEditingName: br,
          stopEditingName: mr,
          onOwnNameChanged: yr
        } = function(tt, rt, Bt, St) {
          const gt = (0, kr.useNavigatePreserveSearch)(),
            [Lt, Yt] = (0, kt.useState)(!1),
            Dt = (0, kt.useRef)(null);
          return (0, kt.useEffect)((() => {
            Yt(!1)
          }), [tt]), {
            isEditingName: Lt,
            startEditingName: (0, kt.useCallback)((tt => {
              Dt.current = tt, Yt(!0)
            }), []),
            stopEditingName: (0, kt.useCallback)((() => {
              Yt(!1)
            }), []),
            onOwnNameChanged: (0, kt.useCallback)((tt => {
              var kt;
              const Lt = Dt.current;
              Dt.current = null;
              const dt = null !== Lt && (null === (kt = rt.current) || void 0 === kt ? void 0 : kt.player.name) === Lt.player.name && rt.current.urlId === Lt.urlId;
              (0, dB.unstable_batchedUpdates)((() => {
                Yt(!1), dt && Lt.urlId && Bt((rt => "loaded" !== rt.status || rt.profile.urlId !== Lt.urlId ? rt : {
                  ...rt,
                  profile: {
                    ...rt.profile,
                    player: {
                      ...rt.profile.player,
                      name: tt
                    }
                  }
                }))
              })), dt && (Lt.urlId ? St() : gt((0, Nt.h)({
                name: tt
              }), {
                replace: !0
              }))
            }), [St, rt, Bt])
          }
        }(qt, It, Nr, Xr);
      ! function(tt, rt, Bt, St, gt) {
        const Lt = (0, kr.useNavigatePreserveSearch)(),
          Yt = (0, kt.useRef)(null);
        (0, kt.useEffect)((() => {
          if (gt || !tt) return;
          if (rt) return void(Yt.current = {
            playerKey: Bt,
            userContext: St
          });
          const kt = Yt.current;
          if (Yt.current = null, (null === kt || void 0 === kt ? void 0 : kt.playerKey) !== Bt || kt.userContext === St) return;
          const Dt = St.getPlayerName();
          Dt ? Lt((0, Nt.h)({
            name: Dt
          }), {
            replace: !0
          }) : (0, kr.navigateToHomePage)()
        }), [gt, tt, rt, Bt, St])
      }(Ur, fr, qt, lt, ot), (0, ut.e)((() => {
        cr ? mr() : (0, Zt.h)()
      }));
      const Fr = (0, kt.useRef)(!1);
      (0, kt.useEffect)((() => {
        Fr.current = (0, xt.g)(yt.state) || Fr.current && (0, dt.f)(yt.state)
      }), [yt.key]);
      const pr = !(0, dt.c)(ir, yt.pathname);
      (0, kt.useEffect)((() => {
        Fr.current && Ur && fr && pr && (Fr.current = !1, br(Ur))
      }), [Ur, fr, pr, qt, br]), (0, mt.e)(fr ? Ur : null, lt, Xr);
      const ar = (0, bt.l)().version;
      (0, kt.useEffect)((() => {
        ar > 0 && fr && Xr()
      }), [ar]);
      const sr = "loading" === nr.status && Dr,
        Cr = lt.getPlayerCosmetics(),
        Vr = (0, kt.useRef)(null);
      Vr.current = sr ? Cr : null;
      const Tr = Ur ? Ur.player.cosmetics : Cr,
        ur = function(tt, rt, Bt, St) {
          const Nt = (0, kt.useCallback)((() => {
            var tt, kt, Nt;
            const gt = null !== (tt = null === (kt = rt.current) || void 0 === kt ? void 0 : kt.player.cosmetics) && void 0 !== tt ? tt : null === St || void 0 === St ? void 0 : St.current;
            return !(!gt || null === (Nt = Bt.current) || void 0 === Nt || !Nt.isReady()) && (Bt.current.setAllCosmetics(gt), !0)
          }), [rt, Bt, St]);
          return (0, kt.useEffect)((() => {
            if (!tt) return;
            let rt, Bt = !1;
            const kt = () => {
              Bt || Nt() || (rt = setTimeout(kt, 100))
            };
            return kt(), () => {
              Bt = !0, clearTimeout(rt)
            }
          }), [tt, Nt]), Nt
        }(Ur, It, vt, Vr),
        Jr = (0, kt.useMemo)((() => Jt && !ot ? (0, lr.c)(lt, Jt, fr) : null), [qt, lt, ot, fr]);
      return (0, Pt.jsxs)("div", {
        className: wt()("PlayerProfile", {
          PlayerProfilePortrait: ht,
          PlayerProfileContinued: Yr
        }),
        children: [Mr && (0, Pt.jsx)(gt.d, {
          meta: Mr
        }), (0, Pt.jsx)(Zt.b, {
          effect: Wr && (0, Pt.jsx)(Wr, {}),
          children: Ur && !ot && !fr && Tt.featureFlags.useSocialFeatures && (0, Pt.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Pt.jsx)(Vt.b, {
              playerName: Ur.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === nr.status && !sr && (0, Pt.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Pt.jsx)(Wt.c, {})
        }), ("notFound" === nr.status || "failed" === nr.status) && (0, Pt.jsx)(ct, {
          status: nr.status,
          shownName: null !== jt && void 0 !== jt ? jt : Ot,
          onRetry: () => {
            Lr((tt => tt + 1))
          }
        }), (Ur || sr) && (0, Pt.jsxs)("div", {
          className: wt()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== rr
          }),
          children: [(0, Pt.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(fr || !Ur) && (0, Pt.jsx)(At, {
              player: null !== (Bt = null === Ur || void 0 === Ur ? void 0 : Ur.player) && void 0 !== Bt ? Bt : dr,
              isEditing: null !== Ur && cr,
              onEdit: Ur ? () => {
                br(Ur)
              } : void 0,
              onClose: mr,
              onRenamed: yr
            }), Ur && !fr && (0, Pt.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Pt.jsx)(Mt.c, {
                text: (0, it.p)(Ur.player.ranks, Ur.player.name, Ur.player.nameColour),
                friendBadgeFor: Kr ? Ur.player.name : void 0
              })
            }), (0, Pt.jsx)("div", {
              className: wt()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Qt = Tr.back) && void 0 !== Qt ? Qt : "back_none")
              }),
              children: (0, Pt.jsx)(ft.e, {
                ref: vt,
                loadingOutfit: Tr,
                onReady: () => {
                  ur()
                }
              })
            }), fr && (0, Pt.jsx)(et, {
              previewRef: vt,
              onClosed: () => {
                Xr()
              }
            })]
          }), (0, Pt.jsx)(DB, {
            profile: Ur,
            isOwnProfile: fr,
            userContext: lt,
            loginMode: Pr,
            ownPrivacy: jr,
            friendsFeed: wr,
            ownAchievementsPlayer: xr,
            refetchProfile: Xr,
            matchHistorySource: Jr
          })]
        })]
      })
    }
  },
  10524: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      f: () => it,
      h: () => Mt
    });
    Bt(10388);
    var kt = Bt(69),
      St = Bt(10501),
      Nt = Bt(1452),
      gt = Bt(1781),
      Lt = Bt(1938),
      Yt = Bt(1902),
      Dt = Bt(1815),
      dt = Bt(10480),
      xt = Bt(10477),
      nt = Bt(1338);

    function Ut(tt) {
      let {
        clips: rt,
        saver: Bt,
        goTo: gt,
        openFullList: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)(), [dt, xt] = (0, kt.useState)(!1), Ut = Mt(rt);
      if (0 === Ut.length) return null;
      const Wt = Ut.length > St.f && !dt;
      return (0, nt.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, nt.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Dt("matchHistory:savedMatches")
        }), (0, nt.jsx)(it, {
          clips: Wt ? Ut.slice(0, St.f) : Ut,
          saver: Bt,
          goTo: gt
        }), Wt && (0, nt.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Yt ? xt(!0) : Yt()
          },
          ...(0, Lt.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Dt("matchHistory:seeMore")
        })]
      })
    }

    function Mt(tt) {
      const {
        removed: rt
      } = (0, dt.l)();
      return tt.filter((tt => !rt.has(tt.key)))
    }

    function it(tt) {
      let {
        clips: rt,
        saver: Bt,
        goTo: St
      } = tt;
      const {
        t: Ut,
        selectedLanguage: Mt
      } = (0, Nt.B)(), [it, Wt] = (0, kt.useState)(new Set), [ft] = (0, kt.useState)(Date.now), Kt = (0, Nt.m)(Mt.code, "homePage:profileTimeAgo");
      return (0, nt.jsx)("div", {
        className: "MatchHistoryRows",
        children: rt.map((tt => {
          const rt = (0, xt.w)(tt.game);
          return (0, nt.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, nt.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                St((0, xt.E)(tt.key, tt.game))
              },
              ...(0, Lt.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: tt.game
              }),
              children: [(0, nt.jsx)(Dt.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, nt.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, nt.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === rt ? tt.game : Ut(rt)
                }), (0, nt.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Ut("homePage:profileTimeAgo", {
                    time: (0, xt.H)(Kt, tt.at, ft)
                  })
                })]
              }), (0, nt.jsx)("span", {
                className: "VisuallyHidden",
                children: Ut("matchHistory:watch")
              })]
            }), null !== Bt && (0, nt.jsx)(Yt.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: Ut("matchHistory:removeSaved"),
              title: Ut("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: it.has(tt.clipId),
              onClick: () => {
                !async function(tt, rt) {
                  const {
                    clipId: Bt
                  } = rt;
                  if (!0 !== await gt.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Wt((tt => new Set([...tt, Bt])));
                  const kt = await tt.remove(Bt);
                  Wt((tt => {
                    const rt = new Set(tt);
                    return rt.delete(Bt), rt
                  })), kt ? (0, dt.e)(rt.key) : gt.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Bt, tt)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: tt.game
              },
              children: (0, nt.jsx)(Dt.b, {
                name: "trash-can"
              })
            })]
          }, tt.clipId)
        }))
      })
    }
  },
  39045: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(7259),
      gt = Bt(1452),
      Lt = Bt(1815),
      Yt = Bt(1902),
      Dt = Bt(1960),
      dt = Bt(1781),
      xt = Bt(4587),
      nt = Bt(1540),
      Ut = Bt(1338);
    const Mt = {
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

    function it(tt) {
      let {
        platform: rt
      } = tt;
      const Bt = "youtube" === rt;
      return (0, Ut.jsxs)("span", {
        className: St()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Bt
        }),
        children: [Bt && (0, Ut.jsx)(xt.c, {
          variant: "white"
        }), !Bt && (0, Ut.jsx)(Lt.b, {
          name: Mt[rt].icon,
          kit: "brands"
        })]
      })
    }

    function Wt(tt) {
      let {
        platform: rt,
        link: Bt,
        editable: kt,
        userContext: St,
        onLinksUpdated: xt
      } = tt;
      const {
        t: Wt
      } = (0, gt.B)(), ft = Mt[rt];
      if (!Bt && !kt) return null;

      function Kt() {
        var tt;
        if (!St || !xt) return;
        dt.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ft.name
            }
          },
          prefixText: Nt.u[rt],
          placeholderText: "playBloxd",
          initialValue: null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.handle) && void 0 !== tt ? tt : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Bt ? "general:remove" : void 0
        }).getResult().then((async tt => {
          if ("notificationTornDown" !== tt && null !== tt) try {
            "submit" === tt.type ? await Dt.e.setSocialLink(St, rt, tt.value) : await Dt.e.clearSocialLink(St, rt), xt()
          } catch (Bt) {
            console.error("Failed to update social link", Bt), dt.NotificationProvider.showAlertPopup({
              title: Bt.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Bt) {
        const tt = `@${Bt.handle}`;
        return (0, Ut.jsxs)(nt.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": ft.color
          },
          href: Bt.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ut.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ut.jsx)(it, {
              platform: rt
            }), (0, Ut.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ut.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: tt
              })
            })]
          }), kt && (0, Ut.jsx)(nt.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Yt.jb)({
              stopPropagation: !0
            }),
            onClick: tt => {
              tt.stopPropagation(), tt.preventDefault(), Kt()
            },
            children: (0, Ut.jsx)(Lt.b, {
              name: "pen-to-square"
            })
          }), !kt && (0, Ut.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ut.jsx)(Lt.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ut.jsxs)(nt.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": ft.color
        },
        ...(0, Yt.jb)(),
        onClick: () => {
          Kt()
        },
        children: [(0, Ut.jsx)(it, {
          platform: rt
        }), (0, Ut.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ut.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ft.name
          }), (0, Ut.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Wt("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ut.jsx)(nt.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ut.jsx)(Lt.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ft(tt) {
      let {
        socialLinks: rt,
        editable: Bt = !1,
        userContext: kt,
        onLinksUpdated: St
      } = tt;
      if (!Bt && 0 === rt.length) return null;
      const gt = new Map(rt.map((tt => [tt.platform, tt]))),
        Lt = Bt ? Nt.t : rt.map((tt => tt.platform));
      return (0, Ut.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ut.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Lt.map((tt => (0, Ut.jsx)(Wt, {
            platform: tt,
            link: gt.get(tt),
            editable: Bt,
            userContext: kt,
            onLinksUpdated: St
          }, tt)))
        })
      })
    }
  },
  10370: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Lt,
      i: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(10376);

    function gt() {
      return Bt.e(187).then((() => Bt(43889)))
    }
    const Lt = "own";

    function Yt(tt, rt, Bt) {
      return St.e.setFriendsFeedPrivacy(tt, rt, Bt)
    }

    function Dt(tt, rt) {
      var Bt;
      const [Dt, dt] = (0, kt.useState)(null), [xt, nt] = (0, kt.useState)(null), Ut = (0, kt.useRef)({
        userContext: tt,
        target: rt
      });
      Ut.current = {
        userContext: tt,
        target: rt
      };
      const Mt = (0, kt.useRef)(0),
        it = (0, kt.useCallback)(((tt, rt) => {
          const Bt = () => Ut.current.userContext === tt && Ut.current.target === rt;
          if (!Bt()) return Promise.resolve(!1);
          const kt = ++Mt.current;
          return nt(null), St.e.getFriendsFeed(tt, rt === Lt ? null : rt).then((St => {
            if (kt !== Mt.current || !Bt()) return !1;
            const Nt = null === St.ffEntries ? null : {
              entries: St.ffEntries,
              players: St.ffPlayers,
              isOwn: rt === Lt,
              viewerName: tt.getPlayerName(),
              fetchedAt: Date.now()
            };
            return dt({
              userContext: tt,
              target: rt,
              feed: Nt,
              privacy: St.ffPrivacy
            }), nt(null), !0
          }), (St => (console.error("Failed to get the friends feed", St), kt === Mt.current && Bt() && nt({
            userContext: tt,
            target: rt
          }), !1)))
        }), []),
        Wt = (0, kt.useCallback)((() => {
          Mt.current++
        }), []),
        ft = (0, kt.useCallback)((() => null === rt ? Promise.resolve(!1) : it(tt, rt)), [tt, rt, it]),
        {
          picks: Kt,
          setPick: Zt
        } = (0, Nt.e)(tt, rt, Yt, ft, "Failed to set friends feed privacy");
      (0, kt.useEffect)((() => {
        if (null !== rt) return gt(), it(tt, rt), Wt
      }), [tt, rt, it, Wt]);
      const Xt = (null === Dt || void 0 === Dt ? void 0 : Dt.target) === rt && Dt.userContext === tt ? Dt : null,
        Qt = (0, kt.useMemo)((() => null !== Xt && void 0 !== Xt && Xt.privacy ? {
          ...Xt.privacy,
          ...Kt
        } : null), [Xt, Kt]);
      let wt = "waiting";
      return Xt ? wt = "answered" : (null === xt || void 0 === xt ? void 0 : xt.target) === rt && xt.userContext === tt && (wt = "failed"), {
        feed: null !== (Bt = null === Xt || void 0 === Xt ? void 0 : Xt.feed) && void 0 !== Bt ? Bt : null,
        privacy: Qt,
        answer: wt,
        setPrivacy: Zt,
        refetch: ft
      }
    }
  },
  10376: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(69),
      St = Bt(1781);

    function Nt(tt, rt, Bt) {
      const kt = {
        ...tt
      };
      return kt[rt] = Bt, kt
    }

    function gt(tt, rt, Bt, gt, Lt) {
      const [Yt, Dt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(rt);
      dt !== rt && (xt(rt), Dt(null));
      const nt = (0, kt.useRef)({}),
        Ut = (0, kt.useRef)(0),
        Mt = (0, kt.useRef)(null),
        it = (0, kt.useRef)({}),
        Wt = (0, kt.useRef)(!0);
      (0, kt.useEffect)((() => (Wt.current = !0, () => {
        Wt.current = !1
      })), []);
      const ft = (0, kt.useCallback)(((tt, rt, Bt) => {
          Dt((kt => {
            const St = (null === kt || void 0 === kt ? void 0 : kt.userContext) === tt ? kt.bySection : {};
            return {
              userContext: tt,
              bySection: Nt(St, rt, Bt)
            }
          }))
        }), []),
        Kt = (0, kt.useCallback)(((rt, kt) => {
          var Yt;
          const Dt = ++Ut.current;
          nt.current[rt] = Dt, ft(tt, rt, kt);
          const dt = () => nt.current[rt] === Dt;
          it.current[rt] = (null !== (Yt = it.current[rt]) && void 0 !== Yt ? Yt : Promise.resolve()).then((() => Bt(tt, rt, kt))).then((() => {
            var Bt;
            const St = (null === (Bt = Mt.current) || void 0 === Bt ? void 0 : Bt.userContext) === tt ? Mt.current.bySection : {};
            Mt.current = {
              userContext: tt,
              bySection: Nt(St, rt, kt)
            }, dt() && gt(rt)
          }), (Bt => {
            if (console.error(Lt, rt, Bt), dt()) {
              if (Wt.current) {
                ft(tt, rt, (() => {
                  var Bt;
                  return (null === (Bt = Mt.current) || void 0 === Bt ? void 0 : Bt.userContext) === tt ? Mt.current.bySection[rt] : void 0
                })());
                const kt = null === Bt || void 0 === Bt ? void 0 : Bt.errorMessageForUser;
                St.NotificationProvider.showAlertPopup({
                  title: null !== kt && void 0 !== kt ? kt : "general:error",
                  confirmText: "general:ok"
                })
              }
              gt(rt).then((Bt => {
                Bt && Wt.current && dt() && ft(tt, rt, void 0)
              }))
            }
          }))
        }), [tt, Bt, gt, Lt, ft]);
      return {
        picks: (0, kt.useMemo)((() => {
          const rt = {},
            Bt = (null === Yt || void 0 === Yt ? void 0 : Yt.userContext) === tt ? Yt.bySection : {};
          for (const tt of Object.keys(Bt)) {
            const kt = Bt[tt];
            void 0 !== kt && (rt[tt] = kt)
          }
          return rt
        }), [Yt, tt]),
        setPick: Kt
      }
    }
  },
  10237: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(2571),
      gt = Bt(1316);

    function Lt() {
      const tt = (0, St.q)();
      (0, kt.useEffect)((() => {
        Nt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gt.g.close({
          gameState: "landingPage"
        })
      }), [tt.key])
    }
  },
  39033: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      h: () => gt
    });
    var kt = Bt(2571),
      St = Bt(1960);
    const Nt = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(tt, rt) {
        tt !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = tt;
        for (const [kt, St] of rt) this.pending.set(kt, St);
        if (null !== this.timer) return;
        const Bt = this.lastSentAt + 1100 - Date.now();
        Bt <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bt), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const rt = Array.from(this.pending, (tt => {
          let [rt, Bt] = tt;
          return {
            UB: rt,
            iB: Bt
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bt = ++this.sends;
        for (const {
            UB: St
          }
          of rt) this.latestSend.set(St, Bt);
        const kt = tt => {
            for (const {
                UB: kt
              }
              of rt) this.latestSend.get(kt) === Bt && (tt ? this.unsaved.delete(kt) : this.unsaved.set(kt, Bt))
          },
          Nt = this.heldWaiters;
        this.heldWaiters = [];
        const gt = St.e.updateCosmetics(tt, rt).then((() => (kt(!0), !0)), (tt => (console.error("Failed to update cosmetics", tt), kt(!1), !1))),
          Lt = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Lt, gt]).then((tt => {
          let [rt, Bt] = tt;
          return this.sendsInFlight--, rt && Bt
        })), this.inFlight.then((tt => {
          for (const rt of Nt) rt(tt)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(tt) {
        return [...this.unsaved.values()].some((rt => rt > tt))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((tt => {
          this.heldWaiters.push(tt)
        }))
      }
    };

    function gt() {
      const tt = Nt.sendCount;
      return {
        whenSaved: async () => {
          const rt = await Nt.whenSaved();
          return Nt.failedSince(tt) ? "failed" : rt ? "saved" : "unsaved"
        }
      }
    }

    function Lt(tt, rt) {
      for (const [Bt, kt] of rt) tt.setPlayerCosmetics(Bt, kt);
      if (null === kt.gameBridge.latest("connectedGame").websocketUrl) Nt.save(tt, rt);
      else
        for (const [Bt, St] of rt) kt.gameBridge.send("updateMyCosmetic", {
          UB: Bt,
          iB: St
        })
    }
  },
  39025: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Kt,
      f: () => Dt,
      i: () => it,
      k: () => Mt
    });
    var kt = Bt(459),
      St = Bt(1525),
      Nt = Bt(1465),
      gt = Bt(1375),
      Lt = Bt(2312);
    const Yt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Dt(tt) {
      return Yt[tt]
    }

    function dt(tt) {
      return (0, Lt.e)(tt) ? "outdated" : tt instanceof kt.c ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function xt(tt, rt, Bt) {
      return (0, gt.postJsonWithMetricsCookiesAndJsonResponse)(`${Nt.clientSideServerUrls.indexUrl}${rt}`, Bt, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", rt, tt), {
        outcome: "failed",
        failure: dt(tt)
      })))
    }

    function nt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function Ut(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function Mt(tt) {
      const rt = await xt(tt, "/index/name/random", {});
      return nt(rt) ? rt : "err" in rt ? Ut(rt.err) : (tt.setPlayerName(rt.name), {
        outcome: "changed",
        name: rt.name
      })
    }
    async function it(tt, rt) {
      const Bt = await xt(tt, "/index/name/update", {
        name: rt
      });
      return nt(Bt) ? Bt : "err" in Bt ? Ut(Bt.err) : Bt.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(rt), {
        outcome: "changed",
        name: rt
      })
    }

    function Wt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kt = 1 === rt ? 1 : 10 ** (rt - 1),
        Nt = String(kt + Math.floor(Bt() * (10 ** rt - kt)));
      return `${tt.slice(0,St.h-rt)}${Nt}`
    }
    const ft = [1, 2, 3, 4];
    async function Kt(tt, rt) {
      const Bt = await it(tt, rt);
      if ("taken" !== Bt.outcome) return Bt;
      for (const kt of ft) {
        const Bt = Wt(rt, kt),
          St = await it(tt, Bt);
        if ("taken" !== St.outcome) return St
      }
      return {
        outcome: "taken"
      }
    }
  },
  10361: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      j: () => Nt
    });
    const kt = 50,
      St = ["gameAndTime", "gameOnly", "hidden"],
      Nt = ["shown", "hidden"]
  },
  10227: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);