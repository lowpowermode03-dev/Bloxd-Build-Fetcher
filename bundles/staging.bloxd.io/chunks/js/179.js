export const id = 179;
export const ids = [179];
export const modules = {
  9988: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => Jk
    });
    var Qk = Gk(4999),
      hk = Gk(3999),
      ck = Gk(5236),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        item: mk
      } = kk;
      if ("giftVoucher" === mk.kind) {
        const kk = (0, Qk.b)(mk.pack);
        return null === kk ? null : (0, xk.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: kk,
          alt: "",
          draggable: !1
        })
      }
      const Gk = function(kk) {
        switch (kk.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: kk.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: kk.currency, amount: kk.amount
            };
          default:
            return null
        }
      }(mk);
      return null === Gk ? null : (0, xk.jsx)(ck.b, {
        reward: Gk
      })
    }

    function Jk(kk, mk) {
      switch (kk.kind) {
        case "giftVoucher":
          return {
            title: (0, hk.h)(kk.pack), detail: mk("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: mk("metaInventory:xpBoostTitle", {
              multiplier: kk.multiplier
            }), detail: mk("metaInventory:xpBoostDetail", {
              minutes: kk.minutes
            })
          };
        case "gameGold":
          return {
            title: mk(`metaInventory:goldTitle_${kk.currency}`, {
              amount: kk.amount
            }), detail: mk(`metaInventory:goldArrives_${kk.currency}`)
          }
      }
    }
  },
  9994: (kk, mk, Gk) => {
    function Qk(kk) {
      switch (kk.kind) {
        case "giftVoucher":
          return `voucher:${kk.pack}`;
        case "xpBoost":
          return `boost:${kk.multiplier}:${kk.minutes}`;
        case "gameGold":
          return `gold:${kk.currency}:${kk.amount}`
      }
    }

    function hk(kk) {
      const mk = new Map;
      for (const hk of kk) {
        var Gk;
        const kk = Qk(hk);
        mk.set(kk, [...null !== (Gk = mk.get(kk)) && void 0 !== Gk ? Gk : [], hk])
      }
      return [...mk.entries()].map((kk => {
        let [mk, Gk] = kk;
        return {
          key: mk,
          items: [...Gk].sort(((kk, mk) => {
            var Gk, Qk;
            return (null !== (Gk = kk.expiresAt) && void 0 !== Gk ? Gk : 1 / 0) - (null !== (Qk = mk.expiresAt) && void 0 !== Qk ? Qk : 1 / 0) || kk.createdAt - mk.createdAt
          }))
        }
      }))
    }
    Gk.d(mk, {
      b: () => hk
    })
  },
  38802: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(1494),
      ck = Gk(1424),
      xk = Gk(110),
      Hk = Gk(38807),
      Jk = Gk(1355),
      dk = Gk(1913),
      Zk = Gk(2214),
      jk = Gk(1807),
      Mk = Gk(1322);

    function nk(kk) {
      var mk;
      let {
        onRenamed: Gk,
        passEscape: nk = !1,
        autoFocus: ek = !1
      } = kk;
      const {
        t: Xk
      } = (0, ck.F)(), {
        userContext: Uk
      } = (0, Jk.b)(), [gk, lk] = (0, Qk.useState)(null !== (mk = Uk.getPlayerName()) && void 0 !== mk ? mk : ""), [pk, qk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(!1), Pk = (0, Qk.useRef)(null), Lk = (0, Qk.useRef)(Gk);
      Lk.current = Gk;
      const ik = (0, Qk.useRef)(!0);

      function Ik(kk) {
        kk !== gk && ((0, hk.j)(kk) ? (kk = (0, hk.l)(kk), qk(Xk("homePage:nameCharacters"))) : qk(null), Pk.current && (Pk.current.value = kk), lk(kk))
      }
      return (0, Qk.useEffect)((() => (ik.current = !0, () => {
        ik.current = !1
      })), []), (0, Qk.useEffect)((() => {
        var kk;
        lk(null !== (kk = Uk.getPlayerName()) && void 0 !== kk ? kk : "")
      }), [Uk]), (0, Qk.useEffect)((() => {
        const kk = Pk.current;
        ek && kk && (kk.focus(), kk.setSelectionRange(kk.value.length, kk.value.length))
      }), []), (0, Mk.jsxs)(Mk.Fragment, {
        children: [(0, Mk.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Mk.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [xk.featureFlags.canChangeName && (0, Mk.jsx)(Zk.d, {
              className: "EnterName",
              placeholderText: Xk("homePage:enterName"),
              maxLength: hk.h,
              defaultValue: gk,
              onValueChange: kk => {
                Ik(kk)
              },
              forcedText: Ck || !xk.featureFlags.canChangeName ? gk : null,
              blurOnEnter: !0,
              passEscape: nk,
              domRef: Pk
            }), (0, Mk.jsx)(dk.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Ik((0, hk.d)())
              },
              children: (0, Mk.jsx)(jk.c, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !xk.featureFlags.canChangeName && (0, Mk.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, hk.c)(gk, !xk.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Mk.jsx)(dk.d, {
            className: "ChooseNameButton",
            disabled: Ck || gk === Uk.getPlayerName(),
            onClick: () => {
              gk.length < hk.i ? qk(Xk("homePage:changeNameMinLengthError", {
                length: hk.i
              })) : gk.length > hk.h ? qk(Xk("homePage:changeNameMaxLengthError", {
                length: hk.h
              })) : (Rk(!0), qk(null), (0, Hk.h)(Uk, gk).then((kk => {
                var mk;
                "changed" === kk.outcome && (null === (mk = Lk.current) || void 0 === mk || mk.call(Lk, kk.name));
                ik.current && (Rk(!1), "taken" === kk.outcome ? qk(Xk("homePage:nameTaken")) : "refused" === kk.outcome ? qk(kk.message) : "failed" === kk.outcome && qk(Xk((0, Hk.g)(kk.failure))))
              })))
            },
            children: Xk("general:choose")
          })]
        }), pk && (0, Mk.jsx)("div", {
          className: "ChooseAccNameError",
          children: pk
        })]
      })
    }
  },
  38811: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      d: () => Zk
    });
    var Qk = Gk(1424),
      hk = Gk(110),
      ck = Gk(7216),
      xk = Gk(1355),
      Hk = Gk(1913),
      Jk = Gk(1807),
      dk = Gk(1322);

    function Zk(kk) {
      return hk.featureFlags.useLogin && (null !== kk.loggedInInfo || kk.isLoggedIn())
    }

    function jk(kk) {
      let {
        className: mk
      } = kk;
      const {
        t: Gk
      } = (0, Qk.F)(), {
        userContext: hk
      } = (0, xk.b)();
      return Zk(hk) ? (0, dk.jsxs)(Hk.S, {
        onClick: () => {
          (0, ck.d)(hk.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: hk.type
        },
        className: mk,
        children: [(0, dk.jsx)(Jk.c, {
          name: "right-from-bracket"
        }), Gk("auth:signOut")]
      }) : null
    }
  },
  38793: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => MG
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(763),
      xk = Gk(2077),
      Hk = Gk(4542),
      Jk = Gk(4491),
      dk = Gk(1347),
      Zk = Gk(2068),
      jk = Gk(4551),
      Mk = Gk(9981),
      nk = Gk(1355),
      ek = Gk(2548),
      Xk = Gk(434),
      Uk = Gk(1922),
      gk = Gk(4493),
      lk = Gk(4941),
      pk = Gk(7530),
      qk = Gk(4002),
      Ck = Gk(1291),
      Rk = Gk.n(Ck),
      Pk = Gk(1424),
      Lk = Gk(1807),
      ik = Gk(1913),
      Ik = Gk(1322);

    function Tk(kk) {
      let {
        status: mk,
        shownName: Gk,
        onRetry: Qk
      } = kk;
      const {
        t: hk
      } = (0, Pk.F)();
      return (0, Ik.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, Ik.jsx)(Lk.c, {
          name: "face-dizzy"
        }), (0, Ik.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === mk ? hk("socialBar:playerNotFound", {
            playerName: Gk
          }) : hk("playerProfile:loadFailed")
        }), "failed" === mk && (0, Ik.jsx)(ik.d, {
          onClick: Qk,
          children: hk("general:tryAgain")
        })]
      })
    }
    var vk = Gk(10216),
      Sk = Gk(6967),
      uk = Gk(1958),
      Dk = Gk(10101);

    function ak(kk, mk, Gk) {
      return uk.b.setProfileVisibility(kk, mk, Gk)
    }
    var wk = Gk(10094),
      Ek = Gk(2620),
      Yk = Gk(6546),
      Ok = Gk(110),
      Kk = Gk(6983),
      bk = Gk(38802);

    function tk(kk) {
      let {
        player: mk,
        isEditing: Gk,
        onEdit: Qk,
        onClose: hk,
        onRenamed: ck
      } = kk;
      const {
        t: xk
      } = (0, Pk.F)();
      if (Gk) return (0, Ik.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, Ik.jsx)(bk.b, {
          onRenamed: ck,
          passEscape: !0,
          autoFocus: !0
        }), (0, Ik.jsx)(ik.ab, {
          className: "PlayerProfileNameEditorCancel",
          onClick: hk,
          children: xk("general:cancel")
        })]
      });
      const Hk = (0, Ik.jsx)(ek.d, {
        text: (0, Xk.k)(mk.ranks, mk.name, mk.nameColour)
      });
      return Qk ? (0, Ik.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: xk("playerProfile:changeName"),
        onClick: Qk,
        children: [Hk, (0, Ik.jsx)(Lk.c, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      }) : (0, Ik.jsx)("div", {
        className: "PlayerProfileName FullyFancyText",
        children: Hk
      })
    }
    var Bk = Gk(1298),
      Nk = Gk(4101),
      Wk = Gk(38809),
      Vk = Gk(2132);

    function zk(kk) {
      let {
        previewRef: mk,
        onClosed: Gk
      } = kk;
      const {
        t: hk
      } = (0, Pk.F)(), {
        userContext: ck
      } = (0, nk.b)(), xk = (0, Bk.i)(), Hk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => {
        var kk;
        const Qk = Hk.current;
        !xk && Qk && (Hk.current = null, null !== (kk = mk.current) && void 0 !== kk && kk.isReady() && mk.current.setAllCosmetics(ck.getPlayerCosmetics()), Qk.whenSaved().then((kk => {
          "saved" === kk ? Gk() : "failed" === kk && Vk.i.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [xk]), (0, Ik.jsxs)(ik.d, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          Hk.current = (0, Wk.d)(), (0, Nk.c)("profile")
        },
        children: [(0, Ik.jsx)(Lk.c, {
          name: "shirt"
        }), hk("general:customize")]
      })
    }
    var Ak = Gk(2810),
      yk = Gk(2940),
      Fk = Gk(38811),
      fk = Gk(1500);

    function rk(kk) {
      let {
        mode: mk
      } = kk;
      const {
        t: Gk
      } = (0, Pk.F)(), [hk, ck] = (0, Qk.useState)(!1);
      return "prominent" === mk ? (0, Ik.jsxs)(fk.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, Ik.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, Ik.jsx)(Lk.c, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Gk("socialBar:logInToSaveProgress")]
        }), (0, Ik.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Gk("savePrompt:popupBodyNoMinutes")
        }), (0, Ik.jsx)(yk.d, {
          showProgressUpdateMessage: !0
        }), (0, Ik.jsx)(Fk.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, Ik.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, Ik.jsxs)(fk.c, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": hk,
          onClick: () => {
            ck(!hk)
          },
          children: [(0, Ik.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, Ik.jsx)(Lk.c, {
              name: "user"
            })
          }), (0, Ik.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, Ik.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Gk("homePage:account")
            }), (0, Ik.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Gk("quietSignOutOnly" === mk ? "auth:signOut" : Ok.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, Ik.jsx)(Lk.c, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), hk && (0, Ik.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== mk && (0, Ik.jsx)(yk.d, {
            showProgressUpdateMessage: !0
          }), (0, Ik.jsx)(Fk.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var sk = Gk(722),
      km = Gk(450);
    const mm = (0, Gk(4466).e)() ? {
      Loader: (0, Qk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(349), Gk.e(208)]).then((() => Gk(44479))))),
      prefetch: (kk, mk) => {
        Gk.e(315).then((() => Gk(41951))).then((Gk => {
          Gk.prefetchPlayerAchievements(kk, mk)
        })).catch((kk => {
          console.warn("Failed to prefetch a profile's achievements", kk)
        }))
      }
    } : null;
    var Gm = Gk(6882);
    Gk(9968);
    var Qm = Gk(1976),
      hm = Gk(6624),
      cm = Gk(9988),
      xm = Gk(9994),
      Hm = Gk(7542),
      Jm = Gk(5395);
    const dm = 6;

    function Zm() {
      const {
        t: kk
      } = (0, Pk.F)(), {
        userContext: mk
      } = (0, nk.b)(), Gk = (0, Jm.G)(mk);
      if (null === Gk || 0 === Gk.items.length) return null;
      const Qk = (0, xm.b)(Gk.items),
        hk = function(kk) {
          return kk.items.filter((kk => kk.isNew)).length
        }(Gk) > 0;
      return (0, Ik.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, Ik.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, Ik.jsx)(hm.e, {}), kk("metaInventory:title")]
        }), (0, Ik.jsxs)(Qm.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Hm.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, Ik.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: Qk.slice(0, dm).map((kk => (0, Ik.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, Ik.jsx)(cm.b, {
                item: kk.items[0]
              }), kk.items.length > 1 && (0, Ik.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", kk.items.length]
              })]
            }, kk.key)))
          }), (0, Ik.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [hk && (0, Ik.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: kk("metaInventory:new")
            }), kk("metaInventory:seeAll"), (0, Ik.jsx)(Lk.c, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function jm(kk) {
      let {
        icon: mk,
        label: Gk,
        value: Qk,
        tone: hk
      } = kk;
      return (0, Ik.jsxs)(fk.c, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${hk}`,
        children: [(0, Ik.jsx)(Lk.c, {
          name: mk,
          className: "PlayerProfileStatIcon"
        }), (0, Ik.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Ik.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Gk
          }), (0, Ik.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Qk
          })]
        })]
      })
    }
    var Mm = Gk(5182);

    function nm(kk) {
      var mk;
      let {
        profile: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, Pk.F)();
      let ck = Qk("homePage:profileUnknown");
      if (Gk.lastOnline) {
        const kk = (0, Pk.o)(hk.code, "homePage:profileTimeAgo");
        ck = Qk("homePage:profileTimeAgo", {
          time: (0, km.V)(kk, Gk.lastOnline, Date.now())
        })
      }
      let xk = Qk("homePage:profileUnknown");
      Gk.accountCreatedAt && (xk = new Date(Gk.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Hk = null !== (mk = Gk.matchesPlayed) && void 0 !== mk ? mk : 0;
      return (0, Ik.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Gk.timePlayedHidden && (0, Ik.jsx)(jm, {
          tone: "indigo",
          icon: "hourglass",
          label: Qk("homePage:profileTimePlayed"),
          value: (0, Mm.e)(Gk.totalPlayMinutes)
        }), (0, Ik.jsx)(jm, {
          tone: "teal",
          icon: "wifi",
          label: Qk("homePage:profileLastOnline"),
          value: ck
        }), (0, Ik.jsx)(jm, {
          tone: "pink",
          icon: "calendar",
          label: Qk("homePage:profileJoined"),
          value: xk
        }), Hk > 0 && (0, Ik.jsx)(jm, {
          tone: "orange",
          icon: "swords",
          label: Qk("homePage:profileMatchesPlayed"),
          value: Hk.toLocaleString()
        })]
      })
    }
    var em = Gk(6471);

    function Xm(kk) {
      let {
        releasedGames: mk
      } = kk;
      const {
        t: Gk
      } = (0, Pk.F)();
      return (0, Ik.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, Ik.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Gk("homePage:profileReleasedGames")
        }), 0 === mk.length && (0, Ik.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Gk("homePage:profileNoReleasedGames")
        }), mk.length > 0 && (0, Ik.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: mk.map((kk => (0, Ik.jsx)(em.c, {
            source: {
              type: "preview",
              preview: kk
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, kk.schematicId)))
        })]
      })
    }
    var Um = Gk(38818),
      gm = Gk(6884);
    var lm = Gk(5296),
      pm = Gk(1770),
      qm = Gk(6976),
      Cm = Gk(6978);

    function om(kk, mk, Gk) {
      const Qk = [];
      for (let hk = Gk - (0, gm.v)(Gk); hk + gm.b > mk; hk -= gm.b) {
        const ck = [];
        for (let Qk = hk; Qk < hk + gm.b; Qk++) ck.push(Qk < mk || Qk > Gk ? null : {
          day: Qk,
          played: kk.has(Qk)
        });
        Qk.push({
          start: hk,
          days: ck
        })
      }
      return Qk
    }
    const Rm = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Pm(kk) {
      return kk instanceof HTMLElement && void 0 !== kk.dataset.day ? {
        element: kk,
        day: Number(kk.dataset.day)
      } : null
    }
    const Lm = (0, Qk.memo)((function(kk) {
        var mk, Gk, hk, ck;
        let {
          playDays: xk,
          hidden: Hk,
          extraPlayedDay: Jk,
          visibility: dk,
          onVisibilityChange: Zk,
          userContext: jk,
          ownStreak: Mk,
          streakSaveWaitMs: nk,
          lastInGameDays: ek,
          onStreakSaved: Xk
        } = kk;
        const {
          t: Uk,
          selectedLanguage: gk
        } = (0, Pk.F)(), [lk, pk] = (0, Qk.useState)("last12Months"), [qk, Ck] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), {
          played: Tk,
          lastDay: vk
        } = (0, Qk.useMemo)((() => {
          const kk = new Set((0, gm.t)(xk));
          return null !== Jk && kk.add(Jk), {
            played: kk,
            lastDay: Math.max((0, gm.q)(), ...kk)
          }
        }), [xk, Jk]), uk = (0, Qk.useMemo)((() => new Set(null === Mk || void 0 === Mk ? void 0 : Mk.savedPlayDays)), [null === Mk || void 0 === Mk ? void 0 : Mk.savedPlayDays]), Dk = (0, Qk.useMemo)((() => new Set(null === Mk || void 0 === Mk ? void 0 : Mk.frozenPlayDays)), [null === Mk || void 0 === Mk ? void 0 : Mk.frozenPlayDays]), ak = null !== (mk = null === Mk || void 0 === Mk ? void 0 : Mk.streakSavePrice) && void 0 !== mk ? mk : null, wk = null !== (Gk = null === Mk || void 0 === Mk ? void 0 : Mk.streakFreezePrice) && void 0 !== Gk ? Gk : null, Ek = null !== ak, Yk = (0, Qk.useMemo)((() => {
          if (!Ek) return null;
          const kk = function(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Qk = mk - 1; Qk >= mk - Gk; Qk--)
              if (!kk.has(Qk)) return kk.has(Qk - 1) ? Qk : null;
            return null
          }(new Set((0, gm.t)(xk)), vk);
          return null !== kk && null !== ek && kk >= ek.first && kk <= ek.last ? null : kk
        }), [Ek, xk, vk, ek]), Ok = null !== Yk || null !== wk, [Kk, bk] = (0, Qk.useState)(0), tk = (0, Qk.useMemo)((() => {
          var kk;
          const mk = null === ek ? null : null !== (kk = ek.endedAt) && void 0 !== kk ? kk : Date.now(),
            Gk = Math.max(Date.now() + nk, null === mk ? 0 : mk + 3e5);
          return Gk > Date.now() ? Gk : null
        }), [nk, ek, xk, Kk]);
        (0, Qk.useEffect)((() => {
          if (null === tk || !Ok) return;
          const kk = setTimeout((() => {
            Xk().finally((() => {
              bk((kk => kk + 1))
            }))
          }), tk - Date.now());
          return () => {
            clearTimeout(kk)
          }
        }), [tk, Ok, Xk]);
        const Bk = (0, Qk.useCallback)(((kk, mk) => {
            ik(null === kk ? null : {
              refusal: kk,
              day: mk
            })
          }), []),
          [Nk, Wk] = (0, Qk.useState)(null),
          Vk = null === Lk || null === Yk || Lk.day !== Yk && "dayChanged" !== Lk.refusal || "inGame" === Lk.refusal && null === tk ? null : Lk.refusal,
          zk = (0, gm.y)(vk),
          {
            weeks: Ak,
            daysPlayed: yk,
            streak: Fk
          } = (0, Qk.useMemo)((() => {
            const {
              first: kk,
              last: mk
            } = (0, gm.m)(lk, vk);
            let Gk = 0;
            for (const Qk of Tk) Qk >= kk && Qk <= mk && !Dk.has(Qk) && Gk++;
            return {
              weeks: om(Tk, kk, mk),
              daysPlayed: Gk,
              streak: (0, gm.i)(Tk, vk)
            }
          }), [Tk, vk, lk, Dk]),
          rk = (0, Qk.useMemo)((() => {
            const kk = [{
              value: "last12Months",
              label: Uk("homePage:profileDaysPlayedLast12Months")
            }];
            for (let mk = zk; mk >= gm.f; mk--) kk.push({
              value: String(mk),
              label: String(mk)
            });
            return kk
          }), [zk, Uk]),
          sk = (0, Qk.useMemo)((() => new Intl.DateTimeFormat(gk.code, {
            month: "short",
            timeZone: "UTC"
          })), [gk.code]),
          mm = (0, Qk.useMemo)((() => gm.B.map((kk => ({
            value: kk,
            label: Uk(Rm[kk])
          })))), [Uk]),
          Gm = (0, Qk.useCallback)((kk => {
            if ("mouse" !== kk.pointerType) return;
            const mk = Pm(kk.target),
              Gk = kk.target === kk.currentTarget || kk.target instanceof HTMLElement && kk.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === mk && Gk || Ck(mk)
          }), []),
          Qm = (0, Qk.useCallback)((kk => {
            "mouse" === kk.pointerType && Ck(null)
          }), []),
          hm = (0, Qk.useCallback)((kk => {
            Ck(Pm(kk.target))
          }), []),
          cm = (0, Qk.useCallback)((() => {
            Ck(null)
          }), []);
        return (0, Ik.jsxs)(fk.c, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [Hk && (0, Ik.jsxs)(Ik.Fragment, {
            children: [(0, Ik.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Uk("homePage:profileDaysPlayed")
            }), (0, Ik.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Uk("homePage:profileDaysPlayedHidden")
            })]
          }), !Hk && (0, Ik.jsxs)(Ik.Fragment, {
            children: [(0, Ik.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Ik.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === yk ? Uk("homePage:profileDaysPlayedCountOne") : Uk("homePage:profileDaysPlayedCount", {
                  count: yk.toLocaleString(gk.code)
                })
              }), Fk > 0 && (0, Ik.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Uk("homePage:profileDaysPlayedStreak", {
                  count: Fk.toLocaleString(gk.code)
                })
              }), (null !== ak || null !== wk) && (0, Ik.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Yk && null !== ak && (0, Ik.jsx)(Cm.c, {
                  day: Yk,
                  today: vk,
                  played: Tk,
                  price: ak,
                  disabled: null !== tk,
                  userContext: jk,
                  onSaved: Xk,
                  onError: Bk
                }), null !== wk && (0, Ik.jsx)(Sk.c, {
                  held: null !== (hk = null === Mk || void 0 === Mk ? void 0 : Mk.streakFreezes) && void 0 !== hk ? hk : 0,
                  price: wk,
                  disabled: null !== tk,
                  userContext: jk,
                  onBought: Xk,
                  onError: Wk
                })]
              }), (0, Ik.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Ik.jsx)(lm.b, {
                  options: rk,
                  value: null !== (ck = rk.find((kk => kk.value === String(lk)))) && void 0 !== ck ? ck : rk[0],
                  onChange: kk => {
                    Ck(null), pk("last12Months" === kk.value ? "last12Months" : Number(kk.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== dk && (0, Ik.jsx)(lm.b, {
                  options: mm,
                  value: dk,
                  label: Uk("homePage:profileVisibility"),
                  onChange: kk => {
                    kk.value !== dk && Zk(kk.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Ik.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: Gm,
              onPointerLeave: Qm,
              onClick: hm,
              children: Ak.map((kk => {
                let {
                  start: mk,
                  days: Gk
                } = kk;
                const Qk = function(kk) {
                  for (const mk of kk)
                    if (null !== mk && 1 === new Date(mk.day * km.h).getUTCDate()) return mk.day;
                  return null
                }(Gk);
                return (0, Ik.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Ik.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Qk ? null : sk.format(Qk * km.h)
                  }), Gk.map(((kk, mk) => (0, Ik.jsx)("div", {
                    className: Rk()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === kk || void 0 === kk ? void 0 : kk.played,
                      PlayerProfilePlayGraphSaved: null !== kk && uk.has(kk.day),
                      PlayerProfilePlayGraphFrozen: null !== kk && Dk.has(kk.day),
                      PlayerProfilePlayGraphOutside: null === kk,
                      PlayerProfilePlayGraphShown: null !== kk && kk.day === (null === qk || void 0 === qk ? void 0 : qk.day)
                    }),
                    "data-day": null === kk ? void 0 : kk.day
                  }, mk)))]
                }, mk)
              }))
            }), null !== qk && (0, Ik.jsx)(pm.k, {
              reference: qk.element,
              placement: "top",
              className: "",
              onPressOutside: cm,
              children: Dk.has(qk.day) ? Uk("streakSave:frozenDay", {
                day: (0, qm.c)(gk.code, qk.day)
              }) : uk.has(qk.day) ? Uk("streakSave:savedDay", {
                day: (0, qm.c)(gk.code, qk.day)
              }) : (0, qm.c)(gk.code, qk.day)
            }), null !== Vk && (0, Ik.jsx)(Cm.d, {
              refusal: Vk
            }), null === Vk && null !== Nk && (0, Ik.jsx)(Cm.d, {
              refusal: Nk
            }), null === Vk && null === Nk && Ok && null !== tk && (0, Ik.jsx)(Cm.e, {})]
          })]
        })
      })),
      im = {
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
      Im = (Object.keys(im), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function Tm(kk) {
      if ("string" !== typeof kk) return null;
      const mk = kk.indexOf(":"),
        Gk = kk.slice(0, mk),
        Qk = kk.slice(mk + 1);
      return mk <= 0 || ! function(kk) {
        return "string" === typeof kk && Object.prototype.hasOwnProperty.call(im, kk)
      }(Gk) || ! function(kk) {
        return "string" === typeof kk && Im.test(kk)
      }(Qk) ? null : {
        family: Gk,
        month: Qk
      }
    }

    function Sm(kk) {
      return null !== Tm(kk)
    }

    function um(kk) {
      return im[Tm(kk).family]
    }

    function Dm(kk) {
      const [mk, Gk] = kk.split("-").map(Number);
      return Date.UTC(mk, Gk - 1, 1)
    }
    var am = Gk(1757),
      wm = Gk(4980);
    const Em = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Ym() {
      const {
        t: kk,
        selectedLanguage: mk
      } = (0, Pk.F)(), Gk = (0, Qk.useMemo)((() => new Intl.DateTimeFormat(mk.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [mk.code]);
      return mk => {
        const {
          month: Qk
        } = Tm(mk);
        return kk(um(mk).nameKey, {
          month: Gk.format(Dm(Qk))
        })
      }
    }

    function Om(kk) {
      var mk;
      let {
        profileTags: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Pk.F)(), hk = Ym(), ck = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.tags.filter(Sm)) && void 0 !== mk ? mk : [];
      return Gk && 0 !== ck.length ? (0, Ik.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, Ik.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: Qk("homePage:profileTagsTitle")
        }), (0, Ik.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: ck.map((kk => {
            const mk = hk(kk);
            return (0, Ik.jsx)("button", {
              type: "button",
              className: Rk()("PlayerProfileTag", Em[um(kk).rarity]),
              onClick: () => {
                var mk;
                am.NotificationProvider.showCustomPopup({
                  body: (0, Ik.jsx)(bm, {
                    tag: kk,
                    holders: Gk.holders[kk],
                    detail: null === (mk = Gk.details) || void 0 === mk ? void 0 : mk[kk]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: mk
            }, kk)
          }))
        })]
      }) : null
    }
    const Km = {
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

    function bm(kk) {
      let {
        tag: mk,
        holders: Gk,
        detail: Qk
      } = kk;
      const {
        t: hk
      } = (0, Pk.F)(), ck = Ym(), {
        rarity: xk,
        descriptionKey: Hk
      } = um(mk), Jk = function(kk) {
        const {
          t: mk
        } = (0, Pk.F)();
        if (!kk) return null;
        const Gk = [];
        void 0 !== kk.place && Gk.push(mk("homePage:profileTagDetailPlace", {
          place: kk.place
        }));
        const Qk = void 0 !== kk.team ? Km[kk.team] : void 0;
        return Qk && (Gk.push(mk(Qk.team)), void 0 !== kk.teamWon && Gk.push(mk(kk.teamWon ? Qk.won : Qk.lost))), Gk.length > 0 ? Gk.join(" \xb7 ") : null
      }(Qk);
      let dk = null;
      return 1 === Gk ? dk = hk("homePage:profileTagOnlyHolder") : void 0 !== Gk && (dk = hk("homePage:profileTagHolders", {
        count: Gk
      })), (0, Ik.jsxs)("div", {
        className: Rk()("PlayerProfileTagDetail", Em[xk]),
        children: [(0, Ik.jsx)(wm.e, {
          tier: xk,
          className: "PlayerProfileTagDetailRarity"
        }), (0, Ik.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: ck(mk)
        }), (0, Ik.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: hk(Hk)
        }), null !== Jk && (0, Ik.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: Jk
        }), null !== dk && (0, Ik.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: dk
        })]
      })
    }
    var tm = Gk(10115),
      Bm = Gk(10228);

    function Nm(kk) {
      let {
        name: mk,
        isOwnProfile: Gk,
        source: Qk,
        goTo: hk,
        openFullList: ck,
        openOverlay: xk = tm.g
      } = kk;
      const {
        t: Hk
      } = (0, Pk.F)();
      return (0, Ik.jsx)(Bm.f, {
        className: "PlayerProfileMatchHistory",
        title: Hk("matchHistory:title"),
        texts: (0, tm.c)(Hk, mk, Gk),
        source: Qk,
        onOpen: kk => {
          xk({
            name: mk,
            isOwnProfile: Gk,
            source: Qk,
            start: {
              kind: "match",
              entry: kk
            },
            goTo: hk
          })
        },
        onSeeMore: ck,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Wm = Gk(7555),
      Vm = Gk(10247),
      zm = Gk(10256),
      Am = Gk(10211),
      ym = Gk(10092);
    const Fm = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      fm = gm.B;
    var rm = Gk(6615),
      sm = Gk(5066),
      kG = Gk(1533);
    const mG = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      GG = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      QG = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      hG = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function cG(kk) {
      let {
        labelKey: mk,
        noteKey: Gk,
        values: Qk,
        valueLabelKeys: hk,
        value: ck,
        onChange: xk,
        className: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Pk.F)();
      return (0, Ik.jsxs)("div", {
        className: void 0 === Hk ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${Hk}`,
        children: [(0, Ik.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Jk(mk)
        }), void 0 !== Gk && (0, Ik.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Jk(Gk)
        }), (0, Ik.jsx)(sm.d, {
          options: Qk.map((kk => ({
            value: kk,
            label: Jk(hk[kk])
          }))),
          value: ck,
          onChange: xk,
          ariaLabel: Jk(mk)
        })]
      })
    }

    function xG(kk) {
      let {
        privacy: mk,
        setPrivacy: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Pk.F)();
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, Ik.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: Qk("friendsFeed:privacyTitle")
          }), (0, Ik.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: Qk("friendsFeed:privacySubtitle")
          })]
        }), (0, Ik.jsx)(cG, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: ym.e,
          valueLabelKeys: QG,
          value: mk.ffPlays,
          onChange: kk => {
            Gk("ffPlays", kk)
          }
        }), (0, Ik.jsx)(cG, {
          labelKey: "friendsFeed:privacyStreaks",
          values: ym.f,
          valueLabelKeys: hG,
          value: mk.ffStreaks,
          onChange: kk => {
            Gk("ffStreaks", kk)
          }
        })]
      })
    }

    function HG(kk) {
      var mk;
      let {
        privacy: Gk,
        setVisibility: Qk,
        setFeedPrivacy: hk
      } = kk;
      const {
        t: ck
      } = (0, Pk.F)(), xk = (0, rm.i)(Gk), Hk = null === xk || void 0 === xk ? void 0 : xk.profile, Jk = null !== (mk = null === xk || void 0 === xk ? void 0 : xk.feed) && void 0 !== mk ? mk : null;
      return (0, Ik.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Ik.jsx)(kG.d, {
          children: ck("homePage:profilePrivacy")
        }), (0, Ik.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [Fm.map((kk => {
            var mk;
            return (0, Ik.jsx)(cG, {
              labelKey: mG[kk],
              noteKey: GG[kk],
              values: fm,
              valueLabelKeys: Rm,
              value: null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk[kk]) && void 0 !== mk ? mk : null,
              onChange: mk => {
                Qk(kk, mk)
              }
            }, kk)
          })), Jk && (0, Ik.jsx)(xG, {
            privacy: Jk,
            setPrivacy: hk
          })]
        })]
      })
    }

    function JG(kk) {
      let {
        privacy: mk,
        setVisibility: Gk,
        feedPrivacy: hk,
        setFeedPrivacy: ck
      } = kk;
      const {
        t: xk
      } = (0, Pk.F)(), Hk = (0, Qk.useMemo)((() => new rm.e), []);
      (0, Qk.useEffect)((() => {
        Hk.set({
          profile: mk,
          feed: hk
        })
      }), [Hk, mk, hk]);
      const Jk = (0, Qk.useRef)(Gk);
      Jk.current = Gk;
      const dk = (0, Qk.useRef)(ck);
      dk.current = ck;
      const Zk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => () => {
        var kk;
        null === (kk = Zk.current) || void 0 === kk || kk.tearDownNotification()
      }), []), (0, Ik.jsxs)(fk.c, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var kk;
          null === (kk = Zk.current) || void 0 === kk || kk.tearDownNotification(), Zk.current = am.NotificationProvider.showCustomPopup({
            body: (0, Ik.jsx)(HG, {
              privacy: Hk,
              setVisibility: (kk, mk) => {
                Jk.current(kk, mk)
              },
              setFeedPrivacy: (kk, mk) => {
                dk.current(kk, mk)
              }
            })
          })
        },
        children: [(0, Ik.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Ik.jsx)(Lk.c, {
            name: "lock"
          })
        }), (0, Ik.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Ik.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: xk("homePage:profilePrivacy")
          }), (0, Ik.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: xk("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Ik.jsx)(Lk.c, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const dG = (0, Qk.lazy)(wk.d);

    function ZG(kk) {
      var mk, Gk;
      let {
        profile: hk,
        isOwnProfile: ck,
        userContext: xk,
        loginMode: Hk,
        ownPrivacy: {
          privacy: Jk,
          setVisibility: dk
        },
        friendsFeed: Zk,
        ownAchievementsPlayer: jk,
        refetchProfile: Mk,
        matchHistorySource: nk
      } = kk;
      const ek = (0, Qm.useNavigatePreserveSearch)(),
        Xk = (0, Qk.useCallback)((kk => {
          dk("playDays", kk)
        }), [dk]);
      if (!hk) return (0, Ik.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, Ik.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Ik.jsx)(Uk.b, {})
        })
      });
      const gk = ck && xk.playerHasRank("youtuber"),
        lk = null === mm || void 0 === mm ? void 0 : mm.Loader,
        pk = (0, Am.J)(hk),
        qk = (0, Wm.i)({
          urlId: hk.urlId,
          name: hk.player.name
        });
      return (0, Ik.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Hk && (0, Ik.jsx)(rk, {
          mode: "prominent"
        }), (0, Ik.jsx)(nm, {
          profile: hk
        }), (0, Ik.jsx)(Om, {
          profileTags: hk.profileTags
        }), ck && (0, Ik.jsx)(Zm, {}), void 0 !== hk.playDays && (0, Ik.jsx)(Lm, {
          playDays: hk.playDays,
          hidden: !0 === hk.playDaysHidden,
          extraPlayedDay: ck && void 0 !== hk.playDaysVisibility ? (0, Gm.g)(hk.player.name) : null,
          visibility: null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.playDays) && void 0 !== mk ? mk : null,
          onVisibilityChange: Xk,
          userContext: xk,
          ownStreak: ck ? hk : null,
          streakSaveWaitMs: ck && null !== (Gk = hk.streakSaveWaitMs) && void 0 !== Gk ? Gk : 0,
          lastInGameDays: ck ? (0, Gm.d)(hk.player.name) : null,
          onStreakSaved: Mk
        }, hk.player.name), null !== nk && (0, Ik.jsx)(Nm, {
          name: hk.player.name,
          isOwnProfile: ck,
          source: nk,
          goTo: ek,
          openFullList: () => {
            const kk = (0, Wm.b)({
              urlId: hk.urlId,
              name: hk.player.name
            });
            null === kk ? (0, tm.g)({
              name: hk.player.name,
              isOwnProfile: ck,
              source: nk,
              start: {
                kind: "list"
              },
              goTo: ek
            }) : ek(kk)
          }
        }, `matchHistory:${hk.player.name}`), null !== pk && (0, Ik.jsx)(zm.b, {
          clips: pk,
          saver: ck ? Vm.i : null,
          goTo: ek,
          openFullList: null === qk ? null : () => {
            ek(qk)
          }
        }, `savedMatches:${hk.player.name}`), lk && (0, Ik.jsx)(Qk.Suspense, {
          fallback: null,
          children: (0, Ik.jsx)(lk, {
            player: ck ? jk : hk.player,
            isOwnProfile: ck
          })
        }), (hk.socialLinks.length > 0 || gk) && (0, Ik.jsx)(Um.d, {
          socialLinks: hk.socialLinks,
          editable: gk,
          userContext: xk,
          onLinksUpdated: Mk
        }), (0, Ik.jsx)(Xm, {
          releasedGames: hk.releasedGames
        }), Zk.feed && (0, Ik.jsx)(Qk.Suspense, {
          fallback: null,
          children: (0, Ik.jsx)(dG, {
            feed: Zk.feed
          })
        }), ("quiet" === Hk || "quietSignOutOnly" === Hk) && (0, Ik.jsx)(rk, {
          mode: Hk
        }), ck && void 0 !== hk.privacy && null !== Jk && (0, Ik.jsx)(JG, {
          privacy: Jk,
          setVisibility: dk,
          feedPrivacy: Zk.privacy,
          setFeedPrivacy: Zk.setPrivacy
        })]
      })
    }
    var jG = Gk(87);

    function MG() {
      var kk, mk, Gk, Ck;
      const Pk = (0, dk.t)(),
        {
          playerName: Lk,
          playerUrlName: ik
        } = (0, hk.v)(),
        uk = (0, hk.n)(),
        bk = (0, ck.c)(uk.pathname),
        Bk = bk && ("urlId" in bk ? `urlId:${bk.urlId}` : `name:${bk.lowerCaseName}`),
        Nk = (0, Qk.useRef)(Bk);
      Nk.current = Bk;
      const {
        userContext: Wk,
        isUserContextUpdating: Vk
      } = (0, nk.b)(), yk = (0, Qk.useRef)(null), Fk = (0, Qk.useRef)(null), fk = (0, Qk.useRef)(null), rk = (0, Qk.useRef)(!1), Gm = (0, Qk.useRef)(null), [hm, cm] = (0, Qk.useState)((() => {
        const kk = bk && lk.d.peek(Wk, bk);
        return kk ? {
          status: "loaded",
          profile: kk,
          playerKey: Bk
        } : {
          status: "loading"
        }
      })), [xm, Hm] = (0, Qk.useState)(0);
      (0, Qk.useEffect)(gk.d, []), (0, Mk.b)();
      const [Jm] = (0, Qk.useState)(pk.m), {
        isOwnPath: dm,
        ownNamePlayer: Zm,
        ownAchievementsPlayer: jm
      } = function(kk, mk, Gk) {
        var hk;
        const ck = mk.getPlayerName(),
          xk = !Gk && null !== kk && "lowerCaseName" in kk && "" !== ck && kk.lowerCaseName === ck.toLowerCase(),
          Hk = (0, Qk.useMemo)((() => ({
            name: ck
          })), [ck]);
        (0, Qk.useEffect)((() => {
          xk && (null === mm || void 0 === mm || mm.prefetch(mk, Hk))
        }), [xk, mk]);
        const Jk = null !== (hk = mk.getPlayerCosmetics().nameColour) && void 0 !== hk ? hk : sk.c,
          dk = (0, Qk.useMemo)((() => {
            const kk = mk.getPlayerRanks();
            return {
              name: ck,
              ranks: kk,
              nameColour: (0, km.Vb)(kk, Jk)
            }
          }), [mk, ck, Jk]);
        return {
          isOwnPath: xk,
          ownNamePlayer: dk,
          ownAchievementsPlayer: Hk
        }
      }(bk, Wk, Vk);
      (0, Qk.useEffect)((() => {
        var kk, mk;
        if (Vk) return;
        if (!bk) return void cm({
          status: "notFound",
          playerKey: Bk
        });
        const Gk = "urlId" in bk && (null === (kk = Fk.current) || void 0 === kk ? void 0 : kk.urlId) === bk.urlId && fk.current === Wk;
        if (Gk && rk.current) return;
        const Qk = Gk ? null : lk.d.peek(Wk, bk);
        let hk = !1;
        const ck = kk => "loaded" === kk.status && (kk.playerKey === Bk || "urlId" in bk && kk.profile.urlId === bk.urlId);
        Qk ? (fk.current = Wk, rk.current = !1, cm({
          status: "loaded",
          profile: Qk,
          playerKey: Bk
        }), lk.d.invalidate(bk)) : cm((kk => ck(kk) ? kk : {
          status: "loading"
        }));
        return (null !== (mk = (0, Jk.g)(Wk, bk)) && void 0 !== mk ? mk : (0, Hk.c)(Wk, bk)).then((kk => {
          hk || ("loaded" === kk.status && (fk.current = Wk, rk.current = !0), cm((mk => "failed" === kk.status && ck(mk) ? mk : {
            ...kk,
            playerKey: Bk
          })))
        })), () => {
          hk = !0
        }
      }), [Vk, Bk, Wk, xm]);
      const Mm = "loading" === hm.status || hm.playerKey === Bk || "loaded" === hm.status && !!bk && "urlId" in bk && hm.profile.urlId === bk.urlId ? hm : {
          status: "loading"
        },
        nm = "loaded" === Mm.status ? Mm.profile : null,
        em = "loading" === Mm.status ? null : (0, Hk.b)(Mm),
        Xm = null !== nm && void 0 !== nm && nm.urlId ? (0, ck.d)({
          urlId: nm.urlId,
          name: nm.player.name
        }) : null;
      (0, Zk.f)(Xm);
      const Um = null !== nm && void 0 !== nm && nm.player.cosmetics.profileEffect ? qk.g[nm.player.cosmetics.profileEffect] : void 0,
        gm = null !== nm && !Vk && Wk.getPlayerName().toLowerCase() === nm.player.name.toLowerCase(),
        lm = (0, Ek.e)(null === nm || void 0 === nm ? void 0 : nm.player.name),
        pm = gm || dm;
      Fk.current = nm;
      const qm = (0, Qk.useCallback)((() => {
          if (!bk) return Promise.resolve(!1);
          lk.d.invalidate(bk);
          const kk = lk.d.get(Wk, bk).then((mk => {
            const Gk = Gm.current;
            return Gk && Gk !== kk ? Gk : Nk.current === Bk && (rk.current = !0, cm({
              status: "loaded",
              profile: mk,
              playerKey: Bk
            }), !0)
          })).catch((mk => {
            console.error("Failed to refresh user profile", mk);
            const Gk = Gm.current;
            return !(!Gk || Gk === kk) && Gk
          }));
          return Gm.current = kk, kk
        }), [Bk, Wk]),
        Cm = (0, Qk.useMemo)((() => function(kk) {
          return null !== kk && void 0 !== kk && kk.privacy ? kk.privacy : void 0 === (null === kk || void 0 === kk ? void 0 : kk.playDaysVisibility) ? null : {
            playDays: kk.playDaysVisibility
          }
        }(nm)), [nm]),
        om = (0, wk.h)(Wk, pm ? wk.g : lm && null !== (kk = null === nm || void 0 === nm ? void 0 : nm.urlId) && void 0 !== kk ? kk : null),
        Rm = om.refetch,
        Pm = (0, Qk.useCallback)((kk => ("playDays" !== kk && "timePlayed" !== kk || Rm(), qm())), [qm, Rm]),
        Lm = function(kk, mk, Gk, hk) {
          const {
            picks: ck,
            setPick: xk
          } = (0, Dk.b)(kk, mk, ak, hk, "Failed to set profile visibility");
          return {
            privacy: (0, Qk.useMemo)((() => null === Gk ? null : {
              ...Gk,
              ...ck
            }), [Gk, ck]),
            setVisibility: xk
          }
        }(Wk, null !== (mk = null === nm || void 0 === nm ? void 0 : nm.player.name) && void 0 !== mk ? mk : null, Cm, Pm),
        im = function(kk) {
          const {
            userContext: mk,
            isUserContextUpdating: Gk
          } = (0, nk.b)(), Qk = (0, Ak.f)({
            enabled: kk && !Gk
          });
          return kk && null !== Qk ? mk.isLoggedIn() ? Qk.length > 0 ? "quiet" : Ok.featureFlags.useLogin ? "quietSignOutOnly" : null : Qk.length > 0 ? "prominent" : null : null
        }(pm),
        {
          isEditingName: Im,
          startEditingName: Tm,
          stopEditingName: Sm,
          onOwnNameChanged: um
        } = function(kk, mk, Gk, hk) {
          const xk = (0, Qm.useNavigatePreserveSearch)(),
            [Hk, Jk] = (0, Qk.useState)(!1),
            dk = (0, Qk.useRef)(null);
          return (0, Qk.useEffect)((() => {
            Jk(!1)
          }), [kk]), {
            isEditingName: Hk,
            startEditingName: (0, Qk.useCallback)((kk => {
              dk.current = kk, Jk(!0)
            }), []),
            stopEditingName: (0, Qk.useCallback)((() => {
              Jk(!1)
            }), []),
            onOwnNameChanged: (0, Qk.useCallback)((kk => {
              var Qk;
              const Hk = dk.current;
              dk.current = null;
              const Zk = null !== Hk && (null === (Qk = mk.current) || void 0 === Qk ? void 0 : Qk.player.name) === Hk.player.name && mk.current.urlId === Hk.urlId;
              (0, jG.unstable_batchedUpdates)((() => {
                Jk(!1), Zk && Hk.urlId && Gk((mk => "loaded" !== mk.status || mk.profile.urlId !== Hk.urlId ? mk : {
                  ...mk,
                  profile: {
                    ...mk.profile,
                    player: {
                      ...mk.profile.player,
                      name: kk
                    }
                  }
                }))
              })), Zk && (Hk.urlId ? hk() : xk((0, ck.d)({
                name: kk
              }), {
                replace: !0
              }))
            }), [hk, mk, Gk])
          }
        }(Bk, Fk, cm, qm);
      ! function(kk, mk, Gk, hk, xk) {
        const Hk = (0, Qm.useNavigatePreserveSearch)(),
          Jk = (0, Qk.useRef)(null);
        (0, Qk.useEffect)((() => {
          if (xk || !kk) return;
          if (mk) return void(Jk.current = {
            playerKey: Gk,
            userContext: hk
          });
          const Qk = Jk.current;
          if (Jk.current = null, (null === Qk || void 0 === Qk ? void 0 : Qk.playerKey) !== Gk || Qk.userContext === hk) return;
          const dk = hk.getPlayerName();
          dk ? Hk((0, ck.d)({
            name: dk
          }), {
            replace: !0
          }) : (0, Qm.navigateToHomePage)()
        }), [xk, kk, mk, Gk, hk])
      }(nm, gm, Bk, Wk, Vk), (0, Kk.c)((() => {
        Im ? Sm() : (0, pk.i)()
      }));
      const Dm = (0, Qk.useRef)(!1);
      (0, Qk.useEffect)((() => {
        Dm.current = (0, jk.f)(uk.state) || Dm.current && (0, Zk.d)(uk.state)
      }), [uk.key]);
      const am = !(0, Zk.b)(Xm, uk.pathname);
      (0, Qk.useEffect)((() => {
        Dm.current && nm && gm && am && (Dm.current = !1, Tm(nm))
      }), [nm, gm, am, Bk, Tm]), (0, Sk.i)(gm ? nm : null, Wk, qm);
      const wm = (0, vk.l)().version;
      (0, Qk.useEffect)((() => {
        wm > 0 && gm && qm()
      }), [wm]);
      const Em = "loading" === Mm.status && dm,
        Ym = Wk.getPlayerCosmetics(),
        Om = (0, Qk.useRef)(null);
      Om.current = Em ? Ym : null;
      const Km = nm ? nm.player.cosmetics : Ym,
        bm = function(kk, mk, Gk, hk) {
          const ck = (0, Qk.useCallback)((() => {
            var kk, Qk, ck;
            const xk = null !== (kk = null === (Qk = mk.current) || void 0 === Qk ? void 0 : Qk.player.cosmetics) && void 0 !== kk ? kk : null === hk || void 0 === hk ? void 0 : hk.current;
            return !(!xk || null === (ck = Gk.current) || void 0 === ck || !ck.isReady()) && (Gk.current.setAllCosmetics(xk), !0)
          }), [mk, Gk, hk]);
          return (0, Qk.useEffect)((() => {
            if (!kk) return;
            let mk, Gk = !1;
            const Qk = () => {
              Gk || ck() || (mk = setTimeout(Qk, 100))
            };
            return Qk(), () => {
              Gk = !0, clearTimeout(mk)
            }
          }), [kk, ck]), ck
        }(nm, Fk, yk, Om),
        tm = (0, Qk.useMemo)((() => bk && !Vk ? (0, Vm.e)(Wk, bk, gm) : null), [Bk, Wk, Vk, gm]);
      return (0, Ik.jsxs)("div", {
        className: Rk()("PlayerProfile", {
          PlayerProfilePortrait: Pk,
          PlayerProfileContinued: Jm
        }),
        children: [em && (0, Ik.jsx)(xk.c, {
          meta: em
        }), (0, Ik.jsx)(pk.e, {
          effect: Um && (0, Ik.jsx)(Um, {}),
          children: nm && !Vk && !gm && Ok.featureFlags.useSocialFeatures && (0, Ik.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Ik.jsx)(Yk.d, {
              playerName: nm.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === Mm.status && !Em && (0, Ik.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Ik.jsx)(Uk.b, {})
        }), ("notFound" === Mm.status || "failed" === Mm.status) && (0, Ik.jsx)(Tk, {
          status: Mm.status,
          shownName: null !== ik && void 0 !== ik ? ik : Lk,
          onRetry: () => {
            Hm((kk => kk + 1))
          }
        }), (nm || Em) && (0, Ik.jsxs)("div", {
          className: Rk()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== mm
          }),
          children: [(0, Ik.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(gm || !nm) && (0, Ik.jsx)(tk, {
              player: null !== (Gk = null === nm || void 0 === nm ? void 0 : nm.player) && void 0 !== Gk ? Gk : Zm,
              isEditing: null !== nm && Im,
              onEdit: nm ? () => {
                Tm(nm)
              } : void 0,
              onClose: Sm,
              onRenamed: um
            }), nm && !gm && (0, Ik.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Ik.jsx)(ek.d, {
                text: (0, Xk.k)(nm.player.ranks, nm.player.name, nm.player.nameColour),
                friendBadgeFor: lm ? nm.player.name : void 0
              })
            }), (0, Ik.jsx)("div", {
              className: Rk()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Ck = Km.back) && void 0 !== Ck ? Ck : "back_none")
              }),
              children: (0, Ik.jsx)(gk.b, {
                ref: yk,
                loadingOutfit: Km,
                onReady: () => {
                  bm()
                }
              })
            }), gm && (0, Ik.jsx)(zk, {
              previewRef: yk,
              onClosed: () => {
                qm()
              }
            })]
          }), (0, Ik.jsx)(ZG, {
            profile: nm,
            isOwnProfile: gm,
            userContext: Wk,
            loginMode: im,
            ownPrivacy: Lm,
            friendsFeed: om,
            ownAchievementsPlayer: jm,
            refetchProfile: qm,
            matchHistorySource: tm
          })]
        })]
      })
    }
  },
  10256: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => nk,
      e: () => Xk,
      h: () => ek
    });
    Gk(10118);
    var Qk = Gk(68),
      hk = Gk(10236),
      ck = Gk(1424),
      xk = Gk(1757),
      Hk = Gk(1935),
      Jk = Gk(1913),
      dk = Gk(1807),
      Zk = Gk(10216),
      jk = Gk(10211),
      Mk = Gk(1322);

    function nk(kk) {
      let {
        clips: mk,
        saver: Gk,
        goTo: xk,
        openFullList: Jk
      } = kk;
      const {
        t: dk
      } = (0, ck.F)(), [Zk, jk] = (0, Qk.useState)(!1), nk = ek(mk);
      if (0 === nk.length) return null;
      const Uk = nk.length > hk.g && !Zk;
      return (0, Mk.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, Mk.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: dk("matchHistory:savedMatches")
        }), (0, Mk.jsx)(Xk, {
          clips: Uk ? nk.slice(0, hk.g) : nk,
          saver: Gk,
          goTo: xk
        }), Uk && (0, Mk.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Jk ? jk(!0) : Jk()
          },
          ...(0, Hk.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: dk("matchHistory:seeMore")
        })]
      })
    }

    function ek(kk) {
      const {
        removed: mk
      } = (0, Zk.l)();
      return kk.filter((kk => !mk.has(kk.key)))
    }

    function Xk(kk) {
      let {
        clips: mk,
        saver: Gk,
        goTo: hk
      } = kk;
      const {
        t: nk,
        selectedLanguage: ek
      } = (0, ck.F)(), [Xk, Uk] = (0, Qk.useState)(new Set), [gk] = (0, Qk.useState)(Date.now), lk = (0, ck.o)(ek.code, "homePage:profileTimeAgo");
      return (0, Mk.jsx)("div", {
        className: "MatchHistoryRows",
        children: mk.map((kk => {
          const mk = (0, jk.w)(kk.game);
          return (0, Mk.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, Mk.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                hk((0, jk.B)(kk.key, kk.game))
              },
              ...(0, Hk.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: kk.game
              }),
              children: [(0, Mk.jsx)(dk.c, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, Mk.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, Mk.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === mk ? kk.game : nk(mk)
                }), (0, Mk.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: nk("homePage:profileTimeAgo", {
                    time: (0, jk.D)(lk, kk.at, gk)
                  })
                })]
              }), (0, Mk.jsx)("span", {
                className: "VisuallyHidden",
                children: nk("matchHistory:watch")
              })]
            }), null !== Gk && (0, Mk.jsx)(Jk.S, {
              className: "SavedMatchRowRemove",
              ariaLabel: nk("matchHistory:removeSaved"),
              title: nk("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Xk.has(kk.clipId),
              onClick: () => {
                !async function(kk, mk) {
                  const {
                    clipId: Gk
                  } = mk;
                  if (!0 !== await xk.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Uk((kk => new Set([...kk, Gk])));
                  const Qk = await kk.remove(Gk);
                  Uk((kk => {
                    const mk = new Set(kk);
                    return mk.delete(Gk), mk
                  })), Qk ? (0, Zk.g)(mk.key) : xk.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Gk, kk)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: kk.game
              },
              children: (0, Mk.jsx)(dk.c, {
                name: "trash-can"
              })
            })]
          }, kk.clipId)
        }))
      })
    }
  },
  38818: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(7075),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(1913),
      dk = Gk(1958),
      Zk = Gk(1757),
      jk = Gk(4432),
      Mk = Gk(1500),
      nk = Gk(1322);
    const ek = {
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

    function Xk(kk) {
      let {
        platform: mk
      } = kk;
      const Gk = "youtube" === mk;
      return (0, nk.jsxs)("span", {
        className: hk()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Gk
        }),
        children: [Gk && (0, nk.jsx)(jk.d, {
          variant: "white"
        }), !Gk && (0, nk.jsx)(Hk.c, {
          name: ek[mk].icon,
          kit: "brands"
        })]
      })
    }

    function Uk(kk) {
      let {
        platform: mk,
        link: Gk,
        editable: Qk,
        userContext: hk,
        onLinksUpdated: jk
      } = kk;
      const {
        t: Uk
      } = (0, xk.F)(), gk = ek[mk];
      if (!Gk && !Qk) return null;

      function lk() {
        var kk;
        if (!hk || !jk) return;
        Zk.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gk.name
            }
          },
          prefixText: ck.u[mk],
          placeholderText: "playBloxd",
          initialValue: null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.handle) && void 0 !== kk ? kk : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Gk ? "general:remove" : void 0
        }).getResult().then((async kk => {
          if ("notificationTornDown" !== kk && null !== kk) try {
            "submit" === kk.type ? await dk.b.setSocialLink(hk, mk, kk.value) : await dk.b.clearSocialLink(hk, mk), jk()
          } catch (Gk) {
            console.error("Failed to update social link", Gk), Zk.NotificationProvider.showAlertPopup({
              title: Gk.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Gk) {
        const kk = `@${Gk.handle}`;
        return (0, nk.jsxs)(Mk.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": gk.color
          },
          href: Gk.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, nk.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, nk.jsx)(Xk, {
              platform: mk
            }), (0, nk.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, nk.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: kk
              })
            })]
          }), Qk && (0, nk.jsx)(Mk.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Jk.pb)({
              stopPropagation: !0
            }),
            onClick: kk => {
              kk.stopPropagation(), kk.preventDefault(), lk()
            },
            children: (0, nk.jsx)(Hk.c, {
              name: "pen-to-square"
            })
          }), !Qk && (0, nk.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, nk.jsx)(Hk.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, nk.jsxs)(Mk.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": gk.color
        },
        ...(0, Jk.pb)(),
        onClick: () => {
          lk()
        },
        children: [(0, nk.jsx)(Xk, {
          platform: mk
        }), (0, nk.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, nk.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gk.name
          }), (0, nk.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Uk("homePage:profileSocialLinkAdd")
          })]
        }), (0, nk.jsx)(Mk.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, nk.jsx)(Hk.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gk(kk) {
      let {
        socialLinks: mk,
        editable: Gk = !1,
        userContext: Qk,
        onLinksUpdated: hk
      } = kk;
      if (!Gk && 0 === mk.length) return null;
      const xk = new Map(mk.map((kk => [kk.platform, kk]))),
        Hk = Gk ? ck.r : mk.map((kk => kk.platform));
      return (0, nk.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, nk.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Hk.map((kk => (0, nk.jsx)(Uk, {
            platform: kk,
            link: xk.get(kk),
            editable: Gk,
            userContext: Qk,
            onLinksUpdated: hk
          }, kk)))
        })
      })
    }
  },
  10094: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => Hk,
      h: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1958),
      ck = Gk(10101);

    function xk() {
      return Gk.e(184).then((() => Gk(43899)))
    }
    const Hk = "own";

    function Jk(kk, mk, Gk) {
      return hk.b.setFriendsFeedPrivacy(kk, mk, Gk)
    }

    function dk(kk, mk) {
      var Gk;
      const [dk, Zk] = (0, Qk.useState)(null), [jk, Mk] = (0, Qk.useState)(null), nk = (0, Qk.useRef)({
        userContext: kk,
        target: mk
      });
      nk.current = {
        userContext: kk,
        target: mk
      };
      const ek = (0, Qk.useRef)(0),
        Xk = (0, Qk.useCallback)(((kk, mk) => {
          const Gk = () => nk.current.userContext === kk && nk.current.target === mk;
          if (!Gk()) return Promise.resolve(!1);
          const Qk = ++ek.current;
          return Mk(null), hk.b.getFriendsFeed(kk, mk === Hk ? null : mk).then((hk => {
            if (Qk !== ek.current || !Gk()) return !1;
            const ck = null === hk.ffEntries ? null : {
              entries: hk.ffEntries,
              players: hk.ffPlayers,
              isOwn: mk === Hk,
              viewerName: kk.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Zk({
              userContext: kk,
              target: mk,
              feed: ck,
              privacy: hk.ffPrivacy
            }), Mk(null), !0
          }), (hk => (console.error("Failed to get the friends feed", hk), Qk === ek.current && Gk() && Mk({
            userContext: kk,
            target: mk
          }), !1)))
        }), []),
        Uk = (0, Qk.useCallback)((() => {
          ek.current++
        }), []),
        gk = (0, Qk.useCallback)((() => null === mk ? Promise.resolve(!1) : Xk(kk, mk)), [kk, mk, Xk]),
        {
          picks: lk,
          setPick: pk
        } = (0, ck.b)(kk, mk, Jk, gk, "Failed to set friends feed privacy");
      (0, Qk.useEffect)((() => {
        if (null !== mk) return xk(), Xk(kk, mk), Uk
      }), [kk, mk, Xk, Uk]);
      const qk = (null === dk || void 0 === dk ? void 0 : dk.target) === mk && dk.userContext === kk ? dk : null,
        Ck = (0, Qk.useMemo)((() => null !== qk && void 0 !== qk && qk.privacy ? {
          ...qk.privacy,
          ...lk
        } : null), [qk, lk]);
      let Rk = "waiting";
      return qk ? Rk = "answered" : (null === jk || void 0 === jk ? void 0 : jk.target) === mk && jk.userContext === kk && (Rk = "failed"), {
        feed: null !== (Gk = null === qk || void 0 === qk ? void 0 : qk.feed) && void 0 !== Gk ? Gk : null,
        privacy: Ck,
        answer: Rk,
        setPrivacy: pk,
        refetch: gk
      }
    }
  },
  10101: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(68),
      hk = Gk(1757);

    function ck(kk, mk, Gk) {
      const Qk = {
        ...kk
      };
      return Qk[mk] = Gk, Qk
    }

    function xk(kk, mk, Gk, xk, Hk) {
      const [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(mk);
      Zk !== mk && (jk(mk), dk(null));
      const Mk = (0, Qk.useRef)({}),
        nk = (0, Qk.useRef)(0),
        ek = (0, Qk.useRef)(null),
        Xk = (0, Qk.useRef)({}),
        Uk = (0, Qk.useRef)(!0);
      (0, Qk.useEffect)((() => (Uk.current = !0, () => {
        Uk.current = !1
      })), []);
      const gk = (0, Qk.useCallback)(((kk, mk, Gk) => {
          dk((Qk => {
            const hk = (null === Qk || void 0 === Qk ? void 0 : Qk.userContext) === kk ? Qk.bySection : {};
            return {
              userContext: kk,
              bySection: ck(hk, mk, Gk)
            }
          }))
        }), []),
        lk = (0, Qk.useCallback)(((mk, Qk) => {
          var Jk;
          const dk = ++nk.current;
          Mk.current[mk] = dk, gk(kk, mk, Qk);
          const Zk = () => Mk.current[mk] === dk;
          Xk.current[mk] = (null !== (Jk = Xk.current[mk]) && void 0 !== Jk ? Jk : Promise.resolve()).then((() => Gk(kk, mk, Qk))).then((() => {
            var Gk;
            const hk = (null === (Gk = ek.current) || void 0 === Gk ? void 0 : Gk.userContext) === kk ? ek.current.bySection : {};
            ek.current = {
              userContext: kk,
              bySection: ck(hk, mk, Qk)
            }, Zk() && xk(mk)
          }), (Gk => {
            if (console.error(Hk, mk, Gk), Zk()) {
              if (Uk.current) {
                gk(kk, mk, (() => {
                  var Gk;
                  return (null === (Gk = ek.current) || void 0 === Gk ? void 0 : Gk.userContext) === kk ? ek.current.bySection[mk] : void 0
                })());
                const Qk = null === Gk || void 0 === Gk ? void 0 : Gk.errorMessageForUser;
                hk.NotificationProvider.showAlertPopup({
                  title: null !== Qk && void 0 !== Qk ? Qk : "general:error",
                  confirmText: "general:ok"
                })
              }
              xk(mk).then((Gk => {
                Gk && Uk.current && Zk() && gk(kk, mk, void 0)
              }))
            }
          }))
        }), [kk, Gk, xk, Hk, gk]);
      return {
        picks: (0, Qk.useMemo)((() => {
          const mk = {},
            Gk = (null === Jk || void 0 === Jk ? void 0 : Jk.userContext) === kk ? Jk.bySection : {};
          for (const kk of Object.keys(Gk)) {
            const Qk = Gk[kk];
            void 0 !== Qk && (mk[kk] = Qk)
          }
          return mk
        }), [Jk, kk]),
        setPick: lk
      }
    }
  },
  9981: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(2579),
      xk = Gk(1298);

    function Hk() {
      const kk = (0, hk.n)();
      (0, Qk.useEffect)((() => {
        ck.gameBridge.send("leaveGame", {
          reloadPath: null
        }), xk.f.close({
          gameState: "landingPage"
        })
      }), [kk.key])
    }
  },
  38809: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => xk
    });
    var Qk = Gk(2579),
      hk = Gk(1958);
    const ck = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, mk) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Qk, hk] of mk) this.pending.set(Qk, hk);
        if (null !== this.timer) return;
        const Gk = this.lastSentAt + 1100 - Date.now();
        Gk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const mk = Array.from(this.pending, (kk => {
          let [mk, Gk] = kk;
          return {
            Vk: mk,
            zk: Gk
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Gk = ++this.sends;
        for (const {
            Vk: hk
          }
          of mk) this.latestSend.set(hk, Gk);
        const Qk = kk => {
            for (const {
                Vk: Qk
              }
              of mk) this.latestSend.get(Qk) === Gk && (kk ? this.unsaved.delete(Qk) : this.unsaved.set(Qk, Gk))
          },
          ck = this.heldWaiters;
        this.heldWaiters = [];
        const xk = hk.b.updateCosmetics(kk, mk).then((() => (Qk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Qk(!1), !1))),
          Hk = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Hk, xk]).then((kk => {
          let [mk, Gk] = kk;
          return this.sendsInFlight--, mk && Gk
        })), this.inFlight.then((kk => {
          for (const mk of ck) mk(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((mk => mk > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function xk() {
      const kk = ck.sendCount;
      return {
        whenSaved: async () => {
          const mk = await ck.whenSaved();
          return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
        }
      }
    }

    function Hk(kk, mk) {
      for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
      if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
      else
        for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
          Vk: Gk,
          zk: hk
        })
    }
  },
  38807: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => lk,
      g: () => dk,
      h: () => Xk,
      l: () => ek
    });
    var Qk = Gk(730),
      hk = Gk(1494),
      ck = Gk(1439),
      xk = Gk(1362),
      Hk = Gk(2291);
    const Jk = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function dk(kk) {
      return Jk[kk]
    }

    function Zk(kk) {
      return (0, Hk.b)(kk) ? "outdated" : kk instanceof Qk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function jk(kk, mk, Gk) {
      return (0, xk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}${mk}`, Gk, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", mk, kk), {
        outcome: "failed",
        failure: Zk(kk)
      })))
    }

    function Mk(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function nk(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function ek(kk) {
      const mk = await jk(kk, "/index/name/random", {});
      return Mk(mk) ? mk : "err" in mk ? nk(mk.err) : (kk.setPlayerName(mk.name), {
        outcome: "changed",
        name: mk.name
      })
    }
    async function Xk(kk, mk) {
      const Gk = await jk(kk, "/index/name/update", {
        name: mk
      });
      return Mk(Gk) ? Gk : "err" in Gk ? nk(Gk.err) : Gk.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(mk), {
        outcome: "changed",
        name: mk
      })
    }

    function Uk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Qk = 1 === mk ? 1 : 10 ** (mk - 1),
        ck = String(Qk + Math.floor(Gk() * (10 ** mk - Qk)));
      return `${kk.slice(0,hk.h-mk)}${ck}`
    }
    const gk = [1, 2, 3, 4];
    async function lk(kk, mk) {
      const Gk = await Xk(kk, mk);
      if ("taken" !== Gk.outcome) return Gk;
      for (const Qk of gk) {
        const Gk = Uk(mk, Qk),
          hk = await Xk(kk, Gk);
        if ("taken" !== hk.outcome) return hk
      }
      return {
        outcome: "taken"
      }
    }
  },
  10092: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      e: () => hk,
      f: () => ck
    });
    const Qk = 50,
      hk = ["gameAndTime", "gameOnly", "hidden"],
      ck = ["shown", "hidden"]
  },
  9968: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);