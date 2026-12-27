export const id = 181;
export const ids = [181];
export const modules = {
  10463: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(5396),
      sZ = QZ(4066),
      GZ = QZ(5609),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        item: fZ
      } = ZZ;
      if ("giftVoucher" === fZ.kind) {
        const ZZ = (0, aZ.b)(fZ.pack);
        return null === ZZ ? null : (0, pZ.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ZZ,
          alt: "",
          draggable: !1
        })
      }
      const QZ = function(ZZ) {
        switch (ZZ.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ZZ.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ZZ.currency, amount: ZZ.amount
            };
          default:
            return null
        }
      }(fZ);
      return null === QZ ? null : (0, pZ.jsx)(GZ.d, {
        reward: QZ
      })
    }

    function rZ(ZZ, fZ) {
      switch (ZZ.kind) {
        case "giftVoucher":
          return {
            title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: fZ("metaInventory:xpBoostTitle", {
              multiplier: ZZ.multiplier
            }), detail: fZ("metaInventory:xpBoostDetail", {
              minutes: ZZ.minutes
            })
          };
        case "gameGold":
          return {
            title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
              amount: ZZ.amount
            }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
          }
      }
    }
  },
  10471: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      switch (ZZ.kind) {
        case "giftVoucher":
          return `voucher:${ZZ.pack}`;
        case "xpBoost":
          return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
        case "gameGold":
          return `gold:${ZZ.currency}:${ZZ.amount}`
      }
    }

    function sZ(ZZ) {
      const fZ = new Map;
      for (const sZ of ZZ) {
        var QZ;
        const ZZ = aZ(sZ);
        fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
      }
      return [...fZ.entries()].map((ZZ => {
        let [fZ, QZ] = ZZ;
        return {
          key: fZ,
          items: [...QZ].sort(((ZZ, fZ) => {
            var QZ, aZ;
            return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
          }))
        }
      }))
    }
    QZ.d(fZ, {
      d: () => sZ
    })
  },
  39498: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(1573),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(39506),
      rZ = QZ(1422),
      NZ = QZ(1909),
      gZ = QZ(2253),
      IZ = QZ(1829),
      CZ = QZ(1395);

    function KZ(ZZ) {
      var fZ;
      let {
        onRenamed: QZ,
        passEscape: KZ = !1,
        autoFocus: vZ = !1
      } = ZZ;
      const {
        t: uZ
      } = (0, GZ.J)(), {
        userContext: qZ
      } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
      AZ.current = QZ;
      const WZ = (0, aZ.useRef)(!0);

      function SZ(ZZ) {
        ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
      }
      return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
        WZ.current = !1
      })), []), (0, aZ.useEffect)((() => {
        var ZZ;
        hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
      }), [qZ]), (0, aZ.useEffect)((() => {
        const ZZ = bZ.current;
        vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
      }), []), (0, CZ.jsxs)(CZ.Fragment, {
        children: [(0, CZ.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, CZ.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [pZ.featureFlags.canChangeName && (0, CZ.jsx)(gZ.e, {
              className: "EnterName",
              placeholderText: uZ("homePage:enterName"),
              maxLength: sZ.k,
              defaultValue: zZ,
              onValueChange: ZZ => {
                SZ(ZZ)
              },
              forcedText: JZ || !pZ.featureFlags.canChangeName ? zZ : null,
              blurOnEnter: !0,
              passEscape: KZ,
              domRef: bZ
            }), (0, CZ.jsx)(NZ.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                SZ((0, sZ.i)())
              },
              children: (0, CZ.jsx)(IZ.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, CZ.jsx)(NZ.d, {
            className: "ChooseNameButton",
            disabled: JZ || zZ === qZ.getPlayerName(),
            onClick: () => {
              zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
                length: sZ.m
              })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
                length: sZ.k
              })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
                var fZ;
                "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
                WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
              })))
            },
            children: uZ("general:choose")
          })]
        }), oZ && (0, CZ.jsx)("div", {
          className: "ChooseAccNameError",
          children: oZ
        })]
      })
    }
  },
  39513: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => gZ
    });
    var aZ = QZ(1509),
      sZ = QZ(116),
      GZ = QZ(7652),
      pZ = QZ(1422),
      yZ = QZ(1909),
      rZ = QZ(1829),
      NZ = QZ(1395);

    function gZ(ZZ) {
      return sZ.featureFlags.useLogin && (null !== ZZ.loggedInInfo || ZZ.isLoggedIn())
    }

    function IZ(ZZ) {
      let {
        className: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, aZ.J)(), {
        userContext: sZ
      } = (0, pZ.d)();
      return gZ(sZ) ? (0, NZ.jsxs)(yZ.M, {
        onClick: () => {
          (0, GZ.g)(sZ.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: sZ.type
        },
        className: fZ,
        children: [(0, NZ.jsx)(rZ.d, {
          name: "right-from-bracket"
        }), QZ("auth:signOut")]
      }) : null
    }
  },
  39496: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => JQ
    });
    var aZ = QZ(74),
      sZ = QZ(1979),
      GZ = QZ(757),
      pZ = QZ(2087),
      yZ = QZ(4869),
      rZ = QZ(4807),
      NZ = QZ(1415),
      gZ = QZ(2083),
      IZ = QZ(4880),
      CZ = QZ(7780),
      KZ = QZ(1422),
      vZ = QZ(2593),
      uZ = QZ(746),
      qZ = QZ(1923),
      zZ = QZ(4811),
      hZ = QZ(5343),
      oZ = QZ(7695),
      nZ = QZ(8050),
      JZ = QZ(4072),
      cZ = QZ(1360),
      bZ = QZ.n(cZ),
      AZ = QZ(1509),
      WZ = QZ(1829),
      SZ = QZ(1909),
      LZ = QZ(1395);

    function eZ(ZZ) {
      let {
        status: fZ,
        shownName: QZ,
        onRetry: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, AZ.J)();
      return (0, LZ.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, LZ.jsx)(WZ.d, {
          name: "face-dizzy"
        }), (0, LZ.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === fZ ? sZ("socialBar:playerNotFound", {
            playerName: QZ
          }) : sZ("playerProfile:loadFailed")
        }), "failed" === fZ && (0, LZ.jsx)(SZ.d, {
          onClick: aZ,
          children: sZ("general:tryAgain")
        })]
      })
    }
    var MZ = QZ(10713),
      XZ = QZ(7467),
      dZ = QZ(1957),
      EZ = QZ(10595);

    function tZ(ZZ, fZ, QZ) {
      return dZ.c.setProfileVisibility(ZZ, fZ, QZ)
    }
    var iZ = QZ(10591),
      HZ = QZ(2694),
      PZ = QZ(6999),
      UZ = QZ(116),
      kZ = QZ(7483),
      VZ = QZ(39498);

    function DZ(ZZ) {
      let {
        player: fZ,
        isEditing: QZ,
        onEdit: aZ,
        onClose: sZ,
        onRenamed: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, AZ.J)();
      if (QZ) return (0, LZ.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, LZ.jsx)(VZ.c, {
          onRenamed: GZ,
          passEscape: !0,
          autoFocus: !0
        }), (0, LZ.jsx)(SZ.U, {
          className: "PlayerProfileNameEditorCancel",
          onClick: sZ,
          children: pZ("general:cancel")
        })]
      });
      const yZ = (0, LZ.jsx)(vZ.c, {
          text: (0, uZ.u)(fZ.ranks, fZ.name, fZ.nameColour),
          breakNamesAtGaps: !0
        }),
        rZ = (0, LZ.jsx)(WZ.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return aZ ? (0, LZ.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: pZ("playerProfile:changeName"),
        onClick: aZ,
        children: [yZ, rZ]
      }) : (0, LZ.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [yZ, rZ]
      })
    }
    var YZ = QZ(1364),
      OZ = QZ(4414),
      FZ = QZ(39508),
      TZ = QZ(2158);
    const RZ = 3e3;

    function mZ(ZZ) {
      let {
        previewRef: fZ,
        isProfileLoading: QZ,
        isPageReady: sZ,
        onClosed: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, AZ.J)(), {
        userContext: yZ
      } = (0, KZ.d)(), rZ = (0, YZ.j)(), NZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        var ZZ;
        const QZ = NZ.current;
        !rZ && QZ && (NZ.current = null, null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(yZ.getPlayerCosmetics()), QZ.whenSaved().then((ZZ => {
          "saved" === ZZ ? GZ() : "failed" === ZZ && TZ.k.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [rZ]);
      const gZ = () => {
          NZ.current = (0, FZ.i)(), (0, OZ.c)("profile")
        },
        IZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => {
        rZ && (IZ.current = null)
      }), [rZ]), (0, aZ.useEffect)((() => {
        if (!sZ || null === IZ.current) return;
        const ZZ = setTimeout((() => {
          var ZZ;
          const fZ = performance.now() - (null !== (ZZ = IZ.current) && void 0 !== ZZ ? ZZ : -1 / 0);
          IZ.current = null, fZ <= RZ && gZ()
        }), 0);
        return () => {
          clearTimeout(ZZ)
        }
      }), [sZ]), (0, LZ.jsxs)(SZ.d, {
        className: bZ()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: QZ
        }),
        onClick: () => {
          sZ ? gZ() : IZ.current = performance.now()
        },
        children: [(0, LZ.jsx)(WZ.d, {
          name: "shirt"
        }), pZ("general:customize")]
      })
    }
    var lZ = QZ(2858),
      xZ = QZ(2994),
      wZ = QZ(39513),
      jZ = QZ(1581);

    function BZ(ZZ) {
      let {
        mode: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
      return "prominent" === fZ ? (0, LZ.jsxs)(jZ.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, LZ.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, LZ.jsx)(WZ.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), QZ("socialBar:logInToSaveProgress")]
        }), (0, LZ.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: QZ("savePrompt:popupBodyNoMinutes")
        }), (0, LZ.jsx)(xZ.c, {
          showProgressUpdateMessage: !0
        }), (0, LZ.jsx)(wZ.e, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, LZ.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, LZ.jsxs)(jZ.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": sZ,
          onClick: () => {
            GZ(!sZ)
          },
          children: [(0, LZ.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, LZ.jsx)(WZ.d, {
              name: "user"
            })
          }), (0, LZ.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, LZ.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: QZ("homePage:account")
            }), (0, LZ.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: QZ("quietSignOutOnly" === fZ ? "auth:signOut" : UZ.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, LZ.jsx)(WZ.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), sZ && (0, LZ.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== fZ && (0, LZ.jsx)(xZ.c, {
            showProgressUpdateMessage: !0
          }), (0, LZ.jsx)(wZ.e, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var Zf = QZ(1178),
      ff = QZ(2710);
    const Qf = "--profile-name-size",
      af = "PlayerProfileNameOwnRow";

    function sf() {
      const ZZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => {
        const fZ = ZZ.current;
        if (!fZ) return;
        const QZ = () => {
          ! function(ZZ) {
            var fZ;
            ZZ.style.removeProperty(Qf), ZZ.classList.remove(af);
            const QZ = ZZ.querySelector(".PlayerProfileName"),
              aZ = null === QZ || void 0 === QZ ? void 0 : QZ.querySelector(".TextFromServerEntityName"),
              sZ = ZZ.querySelector(".PlayerProfileModel");
            if (!QZ || !aZ || !sZ || 0 === sZ.offsetWidth || !(0, Zf.c)(NZ.g)) return;
            const GZ = parseFloat(getComputedStyle(QZ).fontSize),
              pZ = ZZ.clientWidth;
            QZ.style.width = "max-content", QZ.style.maxWidth = "none";
            const yZ = Math.max(0, QZ.getBoundingClientRect().width - aZ.getBoundingClientRect().width);
            QZ.style.removeProperty("width"), QZ.style.removeProperty("max-width");
            const {
              fontPx: rZ,
              ownRow: gZ
            } = (0, ff.c)(null !== (fZ = aZ.textContent) && void 0 !== fZ ? fZ : "", {
              besidePx: pZ - sZ.offsetWidth - parseFloat(getComputedStyle(ZZ).columnGap),
              rowPx: pZ,
              extraEm: yZ / GZ,
              letterSpacingPx: parseFloat(getComputedStyle(aZ).letterSpacing) || 0,
              maxFontPx: GZ
            });
            rZ < GZ && ZZ.style.setProperty(Qf, `${rZ}px`), ZZ.classList.toggle(af, gZ)
          }(fZ)
        };
        QZ(), window.addEventListener("resize", QZ);
        const aZ = fZ.querySelector(".PlayerProfileModel"),
          sZ = aZ && "undefined" !== typeof ResizeObserver ? new ResizeObserver(QZ) : null;
        return aZ && (null === sZ || void 0 === sZ || sZ.observe(aZ)), () => {
          window.removeEventListener("resize", QZ), null === sZ || void 0 === sZ || sZ.disconnect()
        }
      })), ZZ
    }
    var Gf = QZ(450),
      pf = QZ(167);
    const yf = (0, QZ(4783).b)() ? {
      Loader: (0, aZ.lazy)((() => Promise.all([QZ.e(316), QZ.e(310), QZ.e(314), QZ.e(318), QZ.e(349), QZ.e(212)]).then((() => QZ(45034))))),
      prefetch: (ZZ, fZ) => {
        QZ.e(317).then((() => QZ(42612))).then((QZ => {
          QZ.prefetchPlayerAchievements(ZZ, fZ)
        })).catch((ZZ => {
          console.warn("Failed to prefetch a profile's achievements", ZZ)
        }))
      }
    } : null;
    var rf = QZ(7377);
    QZ(10455);
    var Nf = QZ(1970),
      gf = QZ(7108),
      If = QZ(10463),
      Cf = QZ(10471),
      Kf = QZ(8057),
      vf = QZ(5100);
    const uf = 6;

    function qf() {
      const {
        t: ZZ
      } = (0, AZ.J)(), {
        userContext: fZ
      } = (0, KZ.d)(), QZ = (0, vf.C)(fZ);
      if (null === QZ || 0 === QZ.items.length) return null;
      const aZ = (0, Cf.d)(QZ.items),
        sZ = function(ZZ) {
          return ZZ.items.filter((ZZ => ZZ.isNew)).length
        }(QZ) > 0;
      return (0, LZ.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, LZ.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, LZ.jsx)(gf.d, {}), ZZ("metaInventory:title")]
        }), (0, LZ.jsxs)(Nf.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Kf.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, LZ.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: aZ.slice(0, uf).map((ZZ => (0, LZ.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, LZ.jsx)(If.e, {
                item: ZZ.items[0]
              }), ZZ.items.length > 1 && (0, LZ.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", ZZ.items.length]
              })]
            }, ZZ.key)))
          }), (0, LZ.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [sZ && (0, LZ.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: ZZ("metaInventory:new")
            }), ZZ("metaInventory:seeAll"), (0, LZ.jsx)(WZ.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function zf(ZZ) {
      let {
        icon: fZ,
        label: QZ,
        value: aZ,
        tone: sZ
      } = ZZ;
      return (0, LZ.jsxs)(jZ.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${sZ}`,
        children: [(0, LZ.jsx)(WZ.d, {
          name: fZ,
          className: "PlayerProfileStatIcon"
        }), (0, LZ.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, LZ.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: QZ
          }), (0, LZ.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: aZ
          })]
        })]
      })
    }
    var hf = QZ(5594);

    function of(ZZ) {
      var fZ;
      let {
        profile: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, AZ.J)();
      let GZ = aZ("homePage:profileUnknown");
      if (QZ.lastOnline) {
        const ZZ = (0, AZ.r)(sZ.code, "homePage:profileTimeAgo");
        GZ = aZ("homePage:profileTimeAgo", {
          time: (0, pf.W)(ZZ, QZ.lastOnline, Date.now())
        })
      }
      let pZ = aZ("homePage:profileUnknown");
      QZ.accountCreatedAt && (pZ = new Date(QZ.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const yZ = null !== (fZ = QZ.matchesPlayed) && void 0 !== fZ ? fZ : 0;
      return (0, LZ.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== QZ.timePlayedHidden && (0, LZ.jsx)(zf, {
          tone: "indigo",
          icon: "hourglass",
          label: aZ("homePage:profileTimePlayed"),
          value: (0, hf.b)(QZ.totalPlayMinutes)
        }), (0, LZ.jsx)(zf, {
          tone: "teal",
          icon: "wifi",
          label: aZ("homePage:profileLastOnline"),
          value: GZ
        }), (0, LZ.jsx)(zf, {
          tone: "pink",
          icon: "calendar",
          label: aZ("homePage:profileJoined"),
          value: pZ
        }), yZ > 0 && (0, LZ.jsx)(zf, {
          tone: "orange",
          icon: "swords",
          label: aZ("homePage:profileMatchesPlayed"),
          value: yZ.toLocaleString()
        })]
      })
    }
    var nf = QZ(6908);

    function Jf(ZZ) {
      let {
        releasedGames: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, AZ.J)();
      return (0, LZ.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, LZ.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: QZ("homePage:profileReleasedGames")
        }), 0 === fZ.length && (0, LZ.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: QZ("homePage:profileNoReleasedGames")
        }), fZ.length > 0 && (0, LZ.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: fZ.map((ZZ => (0, LZ.jsx)(nf.f, {
            source: {
              type: "preview",
              preview: ZZ
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, ZZ.schematicId)))
        })]
      })
    }
    var bf = QZ(39516),
      Af = QZ(7386);
    var Wf = QZ(5697),
      Sf = QZ(1794),
      Lf = QZ(7476),
      ef = QZ(7479);

    function Mf(ZZ, fZ, QZ) {
      const aZ = [];
      for (let sZ = QZ - (0, Af.q)(QZ); sZ + Af.c > fZ; sZ -= Af.c) {
        const GZ = [];
        for (let aZ = sZ; aZ < sZ + Af.c; aZ++) GZ.push(aZ < fZ || aZ > QZ ? null : {
          day: aZ,
          played: ZZ.has(aZ)
        });
        aZ.push({
          start: sZ,
          days: GZ
        })
      }
      return aZ
    }
    const Xf = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function df(ZZ) {
      return ZZ instanceof HTMLElement && void 0 !== ZZ.dataset.day ? {
        element: ZZ,
        day: Number(ZZ.dataset.day)
      } : null
    }
    const Ef = (0, aZ.memo)((function(ZZ) {
        var fZ, QZ, sZ, GZ;
        let {
          playDays: pZ,
          hidden: yZ,
          extraPlayedDay: rZ,
          visibility: NZ,
          onVisibilityChange: gZ,
          userContext: IZ,
          ownStreak: CZ,
          streakSaveWaitMs: KZ,
          lastInGameDays: vZ,
          onStreakSaved: uZ
        } = ZZ;
        const {
          t: qZ,
          selectedLanguage: zZ
        } = (0, AZ.J)(), [hZ, oZ] = (0, aZ.useState)("last12Months"), [nZ, JZ] = (0, aZ.useState)(null), [cZ, WZ] = (0, aZ.useState)(null), {
          played: SZ,
          lastDay: eZ
        } = (0, aZ.useMemo)((() => {
          const ZZ = new Set((0, Af.n)(pZ));
          return null !== rZ && ZZ.add(rZ), {
            played: ZZ,
            lastDay: Math.max((0, Af.j)(), ...ZZ)
          }
        }), [pZ, rZ]), MZ = (0, aZ.useMemo)((() => new Set(null === CZ || void 0 === CZ ? void 0 : CZ.savedPlayDays)), [null === CZ || void 0 === CZ ? void 0 : CZ.savedPlayDays]), dZ = (0, aZ.useMemo)((() => new Set(null === CZ || void 0 === CZ ? void 0 : CZ.frozenPlayDays)), [null === CZ || void 0 === CZ ? void 0 : CZ.frozenPlayDays]), EZ = null !== (fZ = null === CZ || void 0 === CZ ? void 0 : CZ.streakSavePrice) && void 0 !== fZ ? fZ : null, tZ = null !== (QZ = null === CZ || void 0 === CZ ? void 0 : CZ.streakFreezePrice) && void 0 !== QZ ? QZ : null, iZ = null !== EZ, HZ = (0, aZ.useMemo)((() => {
          if (!iZ) return null;
          const ZZ = function(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let aZ = fZ - 1; aZ >= fZ - QZ; aZ--)
              if (!ZZ.has(aZ)) return ZZ.has(aZ - 1) ? aZ : null;
            return null
          }(new Set((0, Af.n)(pZ)), eZ);
          return null !== ZZ && null !== vZ && ZZ >= vZ.first && ZZ <= vZ.last ? null : ZZ
        }), [iZ, pZ, eZ, vZ]), PZ = null !== HZ || null !== tZ, [UZ, kZ] = (0, aZ.useState)(0), VZ = (0, aZ.useMemo)((() => {
          var ZZ;
          const fZ = null === vZ ? null : null !== (ZZ = vZ.endedAt) && void 0 !== ZZ ? ZZ : Date.now(),
            QZ = Math.max(Date.now() + KZ, null === fZ ? 0 : fZ + 3e5);
          return QZ > Date.now() ? QZ : null
        }), [KZ, vZ, pZ, UZ]);
        (0, aZ.useEffect)((() => {
          if (null === VZ || !PZ) return;
          const ZZ = setTimeout((() => {
            uZ().finally((() => {
              kZ((ZZ => ZZ + 1))
            }))
          }), VZ - Date.now());
          return () => {
            clearTimeout(ZZ)
          }
        }), [VZ, PZ, uZ]);
        const DZ = (0, aZ.useCallback)(((ZZ, fZ) => {
            WZ(null === ZZ ? null : {
              refusal: ZZ,
              day: fZ
            })
          }), []),
          [YZ, OZ] = (0, aZ.useState)(null),
          FZ = null === cZ || null === HZ || cZ.day !== HZ && "dayChanged" !== cZ.refusal || "inGame" === cZ.refusal && null === VZ ? null : cZ.refusal,
          TZ = (0, Af.t)(eZ),
          {
            weeks: RZ,
            daysPlayed: mZ,
            streak: lZ
          } = (0, aZ.useMemo)((() => {
            const {
              first: ZZ,
              last: fZ
            } = (0, Af.i)(hZ, eZ);
            let QZ = 0;
            for (const aZ of SZ) aZ >= ZZ && aZ <= fZ && !dZ.has(aZ) && QZ++;
            return {
              weeks: Mf(SZ, ZZ, fZ),
              daysPlayed: QZ,
              streak: (0, Af.g)(SZ, eZ)
            }
          }), [SZ, eZ, hZ, dZ]),
          xZ = (0, aZ.useMemo)((() => {
            const ZZ = [{
              value: "last12Months",
              label: qZ("homePage:profileDaysPlayedLast12Months")
            }];
            for (let fZ = TZ; fZ >= Af.d; fZ--) ZZ.push({
              value: String(fZ),
              label: String(fZ)
            });
            return ZZ
          }), [TZ, qZ]),
          wZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(zZ.code, {
            month: "short",
            timeZone: "UTC"
          })), [zZ.code]),
          BZ = (0, aZ.useMemo)((() => Af.v.map((ZZ => ({
            value: ZZ,
            label: qZ(Xf[ZZ])
          })))), [qZ]),
          Zf = (0, aZ.useCallback)((ZZ => {
            if ("mouse" !== ZZ.pointerType) return;
            const fZ = df(ZZ.target),
              QZ = ZZ.target === ZZ.currentTarget || ZZ.target instanceof HTMLElement && ZZ.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === fZ && QZ || JZ(fZ)
          }), []),
          ff = (0, aZ.useCallback)((ZZ => {
            "mouse" === ZZ.pointerType && JZ(null)
          }), []),
          Qf = (0, aZ.useCallback)((ZZ => {
            JZ(df(ZZ.target))
          }), []),
          af = (0, aZ.useCallback)((() => {
            JZ(null)
          }), []);
        return (0, LZ.jsxs)(jZ.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [yZ && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: qZ("homePage:profileDaysPlayed")
            }), (0, LZ.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: qZ("homePage:profileDaysPlayedHidden")
            })]
          }), !yZ && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, LZ.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === mZ ? qZ("homePage:profileDaysPlayedCountOne") : qZ("homePage:profileDaysPlayedCount", {
                  count: mZ.toLocaleString(zZ.code)
                })
              }), lZ > 0 && (0, LZ.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: qZ("homePage:profileDaysPlayedStreak", {
                  count: lZ.toLocaleString(zZ.code)
                })
              }), (null !== EZ || null !== tZ) && (0, LZ.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== HZ && null !== EZ && (0, LZ.jsx)(ef.d, {
                  day: HZ,
                  today: eZ,
                  played: SZ,
                  price: EZ,
                  disabled: null !== VZ,
                  userContext: IZ,
                  onSaved: uZ,
                  onError: DZ
                }), null !== tZ && (0, LZ.jsx)(XZ.d, {
                  held: null !== (sZ = null === CZ || void 0 === CZ ? void 0 : CZ.streakFreezes) && void 0 !== sZ ? sZ : 0,
                  price: tZ,
                  disabled: null !== VZ,
                  userContext: IZ,
                  onBought: uZ,
                  onError: OZ
                })]
              }), (0, LZ.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, LZ.jsx)(Wf.c, {
                  options: xZ,
                  value: null !== (GZ = xZ.find((ZZ => ZZ.value === String(hZ)))) && void 0 !== GZ ? GZ : xZ[0],
                  onChange: ZZ => {
                    JZ(null), oZ("last12Months" === ZZ.value ? "last12Months" : Number(ZZ.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== NZ && (0, LZ.jsx)(Wf.c, {
                  options: BZ,
                  value: NZ,
                  label: qZ("homePage:profileVisibility"),
                  onChange: ZZ => {
                    ZZ.value !== NZ && gZ(ZZ.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, LZ.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: Zf,
              onPointerLeave: ff,
              onClick: Qf,
              children: RZ.map((ZZ => {
                let {
                  start: fZ,
                  days: QZ
                } = ZZ;
                const aZ = function(ZZ) {
                  for (const fZ of ZZ)
                    if (null !== fZ && 1 === new Date(fZ.day * pf.e).getUTCDate()) return fZ.day;
                  return null
                }(QZ);
                return (0, LZ.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, LZ.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === aZ ? null : wZ.format(aZ * pf.e)
                  }), QZ.map(((ZZ, fZ) => (0, LZ.jsx)("div", {
                    className: bZ()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ZZ || void 0 === ZZ ? void 0 : ZZ.played,
                      PlayerProfilePlayGraphSaved: null !== ZZ && MZ.has(ZZ.day),
                      PlayerProfilePlayGraphFrozen: null !== ZZ && dZ.has(ZZ.day),
                      PlayerProfilePlayGraphOutside: null === ZZ,
                      PlayerProfilePlayGraphShown: null !== ZZ && ZZ.day === (null === nZ || void 0 === nZ ? void 0 : nZ.day)
                    }),
                    "data-day": null === ZZ ? void 0 : ZZ.day
                  }, fZ)))]
                }, fZ)
              }))
            }), null !== nZ && (0, LZ.jsx)(Sf.j, {
              reference: nZ.element,
              placement: "top",
              className: "",
              onPressOutside: af,
              children: dZ.has(nZ.day) ? qZ("streakSave:frozenDay", {
                day: (0, Lf.d)(zZ.code, nZ.day)
              }) : MZ.has(nZ.day) ? qZ("streakSave:savedDay", {
                day: (0, Lf.d)(zZ.code, nZ.day)
              }) : (0, Lf.d)(zZ.code, nZ.day)
            }), null !== FZ && (0, LZ.jsx)(ef.e, {
              refusal: FZ
            }), null === FZ && null !== YZ && (0, LZ.jsx)(ef.e, {
              refusal: YZ
            }), null === FZ && null === YZ && PZ && null !== VZ && (0, LZ.jsx)(ef.g, {})]
          })]
        })
      })),
      tf = {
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
      Hf = (Object.keys(tf), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function Pf(ZZ) {
      if ("string" !== typeof ZZ) return null;
      const fZ = ZZ.indexOf(":"),
        QZ = ZZ.slice(0, fZ),
        aZ = ZZ.slice(fZ + 1);
      return fZ <= 0 || ! function(ZZ) {
        return "string" === typeof ZZ && Object.prototype.hasOwnProperty.call(tf, ZZ)
      }(QZ) || ! function(ZZ) {
        return "string" === typeof ZZ && Hf.test(ZZ)
      }(aZ) ? null : {
        family: QZ,
        month: aZ
      }
    }

    function Uf(ZZ) {
      return null !== Pf(ZZ)
    }

    function kf(ZZ) {
      return tf[Pf(ZZ).family]
    }

    function Vf(ZZ) {
      const [fZ, QZ] = ZZ.split("-").map(Number);
      return Date.UTC(fZ, QZ - 1, 1)
    }
    var Df = QZ(1782),
      Yf = QZ(5378),
      Of = QZ(1599);
    const Ff = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Tf() {
      const {
        t: ZZ,
        selectedLanguage: fZ
      } = (0, AZ.J)(), QZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(fZ.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [fZ.code]);
      return fZ => {
        const {
          month: aZ
        } = Pf(fZ);
        return ZZ(kf(fZ).nameKey, {
          month: QZ.format(Vf(aZ))
        })
      }
    }

    function Rf(ZZ) {
      var fZ;
      let {
        profileTags: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, AZ.J)(), sZ = Tf(), GZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.tags.filter(Uf)) && void 0 !== fZ ? fZ : [];
      return QZ && 0 !== GZ.length ? (0, LZ.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, LZ.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: aZ("homePage:profileTagsTitle")
        }), (0, LZ.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: GZ.map((ZZ => {
            const fZ = sZ(ZZ);
            return (0, LZ.jsx)("button", {
              type: "button",
              className: bZ()("PlayerProfileTag", Ff[kf(ZZ).rarity]),
              onClick: () => {
                var fZ;
                Df.NotificationProvider.showCustomPopup({
                  body: (0, LZ.jsx)(lf, {
                    tag: ZZ,
                    holders: QZ.holders[ZZ],
                    detail: null === (fZ = QZ.details) || void 0 === fZ ? void 0 : fZ[ZZ]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: fZ
            }, ZZ)
          }))
        })]
      }) : null
    }
    const mf = {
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

    function lf(ZZ) {
      let {
        tag: fZ,
        holders: QZ,
        detail: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, AZ.J)(), GZ = Tf(), {
        rarity: pZ,
        descriptionKey: yZ
      } = kf(fZ), rZ = function(ZZ) {
        const {
          t: fZ
        } = (0, AZ.J)();
        if (!ZZ) return null;
        const QZ = [];
        void 0 !== ZZ.place && QZ.push(fZ("homePage:profileTagDetailPlace", {
          place: ZZ.place
        }));
        const aZ = void 0 !== ZZ.team ? mf[ZZ.team] : void 0;
        return aZ && (QZ.push(fZ(aZ.team)), void 0 !== ZZ.teamWon && QZ.push(fZ(ZZ.teamWon ? aZ.won : aZ.lost))), QZ.length > 0 ? QZ.join(" \xb7 ") : null
      }(aZ);
      let NZ = null;
      return 1 === QZ ? NZ = sZ("homePage:profileTagOnlyHolder") : void 0 !== QZ && (NZ = sZ("homePage:profileTagHolders", {
        count: QZ
      })), (0, LZ.jsxs)("div", {
        className: bZ()("PlayerProfileTagDetail", Ff[pZ]),
        children: [(0, LZ.jsxs)(Of.d, {
          children: [(0, LZ.jsx)(Yf.c, {
            tier: pZ,
            className: "PlayerProfileTagDetailRarity"
          }), (0, LZ.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: GZ(fZ)
          })]
        }), (0, LZ.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, LZ.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: sZ(yZ)
          }), null !== rZ && (0, LZ.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: rZ
          }), null !== NZ && (0, LZ.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: NZ
          })]
        })]
      })
    }
    var xf = QZ(10605),
      wf = QZ(10722);

    function jf(ZZ) {
      let {
        name: fZ,
        isOwnProfile: QZ,
        source: aZ,
        goTo: sZ,
        openFullList: GZ,
        openOverlay: pZ = xf.g
      } = ZZ;
      const {
        t: yZ
      } = (0, AZ.J)();
      return (0, LZ.jsx)(wf.c, {
        className: "PlayerProfileMatchHistory",
        title: yZ("matchHistory:title"),
        texts: (0, xf.c)(yZ, fZ, QZ),
        source: aZ,
        onOpen: ZZ => {
          pZ({
            name: fZ,
            isOwnProfile: QZ,
            source: aZ,
            start: {
              kind: "match",
              entry: ZZ
            },
            goTo: sZ
          })
        },
        onSeeMore: GZ,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Bf = QZ(7767),
      ZQ = QZ(10735),
      fQ = QZ(10747),
      QQ = QZ(10707),
      aQ = QZ(10586);
    const sQ = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      GQ = Af.v;
    var pQ = QZ(7099),
      yQ = QZ(5467);
    const rQ = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      NQ = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      gQ = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      IQ = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function CQ(ZZ) {
      let {
        labelKey: fZ,
        noteKey: QZ,
        values: aZ,
        valueLabelKeys: sZ,
        value: GZ,
        onChange: pZ,
        className: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, AZ.J)();
      return (0, LZ.jsxs)("div", {
        className: void 0 === yZ ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${yZ}`,
        children: [(0, LZ.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: rZ(fZ)
        }), void 0 !== QZ && (0, LZ.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: rZ(QZ)
        }), (0, LZ.jsx)(yQ.d, {
          options: aZ.map((ZZ => ({
            value: ZZ,
            label: rZ(sZ[ZZ])
          }))),
          value: GZ,
          onChange: pZ,
          ariaLabel: rZ(fZ)
        })]
      })
    }

    function KQ(ZZ) {
      let {
        privacy: fZ,
        setPrivacy: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, AZ.J)();
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [(0, LZ.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, LZ.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: aZ("friendsFeed:privacyTitle")
          }), (0, LZ.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: aZ("friendsFeed:privacySubtitle")
          })]
        }), (0, LZ.jsx)(CQ, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: aQ.f,
          valueLabelKeys: gQ,
          value: fZ.ffPlays,
          onChange: ZZ => {
            QZ("ffPlays", ZZ)
          }
        }), (0, LZ.jsx)(CQ, {
          labelKey: "friendsFeed:privacyStreaks",
          values: aQ.h,
          valueLabelKeys: IQ,
          value: fZ.ffStreaks,
          onChange: ZZ => {
            QZ("ffStreaks", ZZ)
          }
        })]
      })
    }

    function vQ(ZZ) {
      var fZ;
      let {
        privacy: QZ,
        setVisibility: aZ,
        setFeedPrivacy: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, AZ.J)(), pZ = (0, pQ.d)(QZ), yZ = null === pZ || void 0 === pZ ? void 0 : pZ.profile, rZ = null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.feed) && void 0 !== fZ ? fZ : null;
      return (0, LZ.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, LZ.jsx)(Of.d, {
          children: GZ("homePage:profilePrivacy")
        }), (0, LZ.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [sQ.map((ZZ => {
            var fZ;
            return (0, LZ.jsx)(CQ, {
              labelKey: rQ[ZZ],
              noteKey: NQ[ZZ],
              values: GQ,
              valueLabelKeys: Xf,
              value: null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ[ZZ]) && void 0 !== fZ ? fZ : null,
              onChange: fZ => {
                aZ(ZZ, fZ)
              }
            }, ZZ)
          })), rZ && (0, LZ.jsx)(KQ, {
            privacy: rZ,
            setPrivacy: sZ
          })]
        })]
      })
    }

    function uQ(ZZ) {
      let {
        privacy: fZ,
        setVisibility: QZ,
        feedPrivacy: sZ,
        setFeedPrivacy: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, AZ.J)(), yZ = (0, aZ.useMemo)((() => new pQ.c), []);
      (0, aZ.useEffect)((() => {
        yZ.set({
          profile: fZ,
          feed: sZ
        })
      }), [yZ, fZ, sZ]);
      const rZ = (0, aZ.useRef)(QZ);
      rZ.current = QZ;
      const NZ = (0, aZ.useRef)(GZ);
      NZ.current = GZ;
      const gZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.tearDownNotification()
      }), []), (0, LZ.jsxs)(jZ.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ZZ;
          null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.tearDownNotification(), gZ.current = Df.NotificationProvider.showCustomPopup({
            body: (0, LZ.jsx)(vQ, {
              privacy: yZ,
              setVisibility: (ZZ, fZ) => {
                rZ.current(ZZ, fZ)
              },
              setFeedPrivacy: (ZZ, fZ) => {
                NZ.current(ZZ, fZ)
              }
            })
          })
        },
        children: [(0, LZ.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, LZ.jsx)(WZ.d, {
            name: "lock"
          })
        }), (0, LZ.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, LZ.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: pZ("homePage:profilePrivacy")
          }), (0, LZ.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: pZ("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, LZ.jsx)(WZ.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const qQ = (0, aZ.lazy)(iZ.c),
      zQ = 2e3;

    function hQ(ZZ) {
      var fZ, QZ, sZ;
      let {
        profile: GZ,
        isOwnProfile: pZ,
        userContext: yZ,
        loginMode: rZ,
        ownPrivacy: {
          privacy: NZ,
          setVisibility: gZ
        },
        friendsFeed: IZ,
        ownAchievementsPlayer: CZ,
        refetchProfile: KZ,
        matchHistorySource: vZ
      } = ZZ;
      const uZ = (0, Nf.useNavigatePreserveSearch)(),
        zZ = (0, aZ.useCallback)((ZZ => {
          gZ("playDays", ZZ)
        }), [gZ]),
        hZ = (0, ZQ.g)(pZ, GZ ? (0, QQ.T)(GZ) : null),
        oZ = GZ && (null !== (fZ = GZ.urlId) && void 0 !== fZ ? fZ : GZ.player.name.toLowerCase()),
        [nZ, JZ] = (0, aZ.useState)(null),
        cZ = (0, aZ.useCallback)((() => {
          JZ(oZ)
        }), [oZ]);
      if ((0, aZ.useEffect)((() => {
          if (null === oZ) return;
          const ZZ = setTimeout((() => {
            JZ(oZ)
          }), zQ);
          return () => {
            clearTimeout(ZZ)
          }
        }), [oZ]), !GZ) return null !== nZ && JZ(null), (0, LZ.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, LZ.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, LZ.jsx)(qZ.d, {})
        })
      });
      const bZ = pZ && yZ.playerHasRank("youtuber"),
        AZ = null === yf || void 0 === yf ? void 0 : yf.Loader,
        WZ = !AZ || nZ === oZ,
        SZ = hZ.clips,
        eZ = (0, Bf.j)({
          urlId: GZ.urlId,
          name: GZ.player.name
        });
      return (0, LZ.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === rZ && (0, LZ.jsx)(BZ, {
          mode: "prominent"
        }), (0, LZ.jsx)(of, {
          profile: GZ
        }), (0, LZ.jsx)(Rf, {
          profileTags: GZ.profileTags
        }), pZ && (0, LZ.jsx)(qf, {}), void 0 !== GZ.playDays && (0, LZ.jsx)(Ef, {
          playDays: GZ.playDays,
          hidden: !0 === GZ.playDaysHidden,
          extraPlayedDay: pZ && void 0 !== GZ.playDaysVisibility ? (0, rf.g)(GZ.player.name) : null,
          visibility: null !== (QZ = null === NZ || void 0 === NZ ? void 0 : NZ.playDays) && void 0 !== QZ ? QZ : null,
          onVisibilityChange: zZ,
          userContext: yZ,
          ownStreak: pZ ? GZ : null,
          streakSaveWaitMs: pZ && null !== (sZ = GZ.streakSaveWaitMs) && void 0 !== sZ ? sZ : 0,
          lastInGameDays: pZ ? (0, rf.c)(GZ.player.name) : null,
          onStreakSaved: KZ
        }, GZ.player.name), null !== vZ && (0, LZ.jsx)(jf, {
          name: GZ.player.name,
          isOwnProfile: pZ,
          source: vZ,
          goTo: uZ,
          openFullList: () => {
            const ZZ = (0, Bf.d)({
              urlId: GZ.urlId,
              name: GZ.player.name
            });
            null === ZZ ? (0, xf.g)({
              name: GZ.player.name,
              isOwnProfile: pZ,
              source: vZ,
              start: {
                kind: "list"
              },
              goTo: uZ
            }) : uZ(ZZ)
          }
        }, `matchHistory:${oZ}`), null !== SZ && (0, LZ.jsx)(fQ.e, {
          clips: SZ,
          saver: hZ.saver,
          goTo: uZ,
          openFullList: null === eZ ? null : () => {
            uZ(eZ)
          }
        }, `savedMatches:${GZ.player.name}:${String(hZ.sample)}`), AZ && (0, LZ.jsx)(aZ.Suspense, {
          fallback: null,
          children: (0, LZ.jsx)(AZ, {
            player: pZ ? CZ : GZ.player,
            isOwnProfile: pZ,
            onSettled: cZ
          }, oZ)
        }), WZ && (0, LZ.jsxs)(LZ.Fragment, {
          children: [(GZ.socialLinks.length > 0 || bZ) && (0, LZ.jsx)(bf.b, {
            socialLinks: GZ.socialLinks,
            editable: bZ,
            userContext: yZ,
            onLinksUpdated: KZ
          }), (0, LZ.jsx)(Jf, {
            releasedGames: GZ.releasedGames
          }), IZ.feed && (0, LZ.jsx)(aZ.Suspense, {
            fallback: null,
            children: (0, LZ.jsx)(qQ, {
              feed: IZ.feed
            })
          }), ("quiet" === rZ || "quietSignOutOnly" === rZ) && (0, LZ.jsx)(BZ, {
            mode: rZ
          }), pZ && void 0 !== GZ.privacy && null !== NZ && (0, LZ.jsx)(uQ, {
            privacy: NZ,
            setVisibility: gZ,
            feedPrivacy: IZ.privacy,
            setFeedPrivacy: IZ.setPrivacy
          })]
        })]
      })
    }
    var oQ = QZ(10740),
      nQ = QZ(92);

    function JQ() {
      var ZZ, fZ, QZ, cZ;
      const AZ = (0, NZ.s)(),
        {
          playerName: WZ,
          playerUrlName: SZ
        } = (0, sZ.H)(),
        dZ = (0, sZ.y)(),
        VZ = (0, GZ.h)(dZ.pathname),
        YZ = VZ && ("urlId" in VZ ? `urlId:${VZ.urlId}` : `name:${VZ.lowerCaseName}`),
        OZ = (0, aZ.useRef)(YZ);
      OZ.current = YZ;
      const {
        userContext: FZ,
        isUserContextUpdating: TZ
      } = (0, KZ.d)(), RZ = (0, aZ.useRef)(null), xZ = (0, aZ.useRef)(null), wZ = (0, aZ.useRef)(null), jZ = (0, aZ.useRef)(!1), BZ = (0, aZ.useRef)(null), [Zf, ff] = (0, aZ.useState)((() => {
        const ZZ = VZ && hZ.b.peek(FZ, VZ);
        return ZZ ? {
          status: "loaded",
          profile: ZZ,
          playerKey: YZ
        } : {
          status: "loading"
        }
      })), [Qf, af] = (0, aZ.useState)(0);
      (0, aZ.useEffect)(zZ.h, []), (0, CZ.c)();
      const rf = (0, oZ.n)(),
        {
          isOwnPath: gf,
          ownNamePlayer: If,
          ownAchievementsPlayer: Cf
        } = function(ZZ, fZ, QZ) {
          var sZ;
          const GZ = fZ.getPlayerName(),
            pZ = !QZ && null !== ZZ && "lowerCaseName" in ZZ && "" !== GZ && ZZ.lowerCaseName === GZ.toLowerCase(),
            yZ = (0, aZ.useMemo)((() => ({
              name: GZ
            })), [GZ]);
          (0, aZ.useEffect)((() => {
            pZ && (null === yf || void 0 === yf || yf.prefetch(fZ, yZ))
          }), [pZ, fZ]);
          const rZ = null !== (sZ = fZ.getPlayerCosmetics().nameColour) && void 0 !== sZ ? sZ : Gf.e,
            NZ = (0, aZ.useMemo)((() => {
              const ZZ = fZ.getPlayerRanks();
              return {
                name: GZ,
                ranks: ZZ,
                nameColour: (0, pf.ac)(ZZ, rZ)
              }
            }), [fZ, GZ, rZ]);
          return {
            isOwnPath: pZ,
            ownNamePlayer: NZ,
            ownAchievementsPlayer: yZ
          }
        }(VZ, FZ, TZ),
        [Kf] = (0, aZ.useState)("loading" === Zf.status && !gf);
      (0, aZ.useEffect)((() => {
        var ZZ, fZ;
        if (TZ) return;
        if (!VZ) return void ff({
          status: "notFound",
          playerKey: YZ
        });
        const QZ = "urlId" in VZ && (null === (ZZ = xZ.current) || void 0 === ZZ ? void 0 : ZZ.urlId) === VZ.urlId && wZ.current === FZ;
        if (QZ && jZ.current) return;
        const aZ = QZ ? null : hZ.b.peek(FZ, VZ);
        let sZ = !1;
        const GZ = ZZ => "loaded" === ZZ.status && (ZZ.playerKey === YZ || "urlId" in VZ && ZZ.profile.urlId === VZ.urlId);
        aZ ? (wZ.current = FZ, jZ.current = !1, ff({
          status: "loaded",
          profile: aZ,
          playerKey: YZ
        }), hZ.b.invalidate(VZ)) : ff((ZZ => GZ(ZZ) ? ZZ : {
          status: "loading"
        }));
        return (null !== (fZ = (0, rZ.g)(FZ, VZ)) && void 0 !== fZ ? fZ : (0, yZ.e)(FZ, VZ)).then((ZZ => {
          sZ || ("loaded" === ZZ.status && (wZ.current = FZ, jZ.current = !0), ff((fZ => "failed" === ZZ.status && GZ(fZ) ? fZ : {
            ...ZZ,
            playerKey: YZ
          })))
        })), () => {
          sZ = !0
        }
      }), [TZ, YZ, FZ, Qf]);
      const vf = "loading" === Zf.status || Zf.playerKey === YZ || "loaded" === Zf.status && !!VZ && "urlId" in VZ && Zf.profile.urlId === VZ.urlId ? Zf : {
          status: "loading"
        },
        uf = "loaded" === vf.status ? vf.profile : null,
        qf = "loading" === vf.status ? null : (0, yZ.c)(vf),
        zf = null !== uf && void 0 !== uf && uf.urlId ? (0, GZ.i)({
          urlId: uf.urlId,
          name: uf.player.name
        }) : null;
      (0, gZ.i)(zf);
      const hf = null !== uf && void 0 !== uf && uf.player.cosmetics.profileEffect ? JZ.g[uf.player.cosmetics.profileEffect] : void 0,
        of = null !== uf && !TZ && FZ.getPlayerName().toLowerCase() === uf.player.name.toLowerCase(),
        nf = (0, HZ.b)(null === uf || void 0 === uf ? void 0 : uf.player.name),
        Jf = of || gf;
      xZ.current = uf;
      const bf = (0, aZ.useCallback)((() => {
          if (!VZ) return Promise.resolve(!1);
          hZ.b.invalidate(VZ);
          const ZZ = hZ.b.get(FZ, VZ).then((fZ => {
            const QZ = BZ.current;
            return QZ && QZ !== ZZ ? QZ : OZ.current === YZ && (jZ.current = !0, ff({
              status: "loaded",
              profile: fZ,
              playerKey: YZ
            }), !0)
          })).catch((fZ => {
            console.error("Failed to refresh user profile", fZ);
            const QZ = BZ.current;
            return !(!QZ || QZ === ZZ) && QZ
          }));
          return BZ.current = ZZ, ZZ
        }), [YZ, FZ]),
        Af = (0, aZ.useMemo)((() => function(ZZ) {
          return null !== ZZ && void 0 !== ZZ && ZZ.privacy ? ZZ.privacy : void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.playDaysVisibility) ? null : {
            playDays: ZZ.playDaysVisibility
          }
        }(uf)), [uf]),
        Wf = (0, iZ.g)(FZ, Jf ? iZ.d : nf && null !== (ZZ = null === uf || void 0 === uf ? void 0 : uf.urlId) && void 0 !== ZZ ? ZZ : null),
        Sf = Wf.refetch,
        Lf = (0, aZ.useCallback)((ZZ => ("playDays" !== ZZ && "timePlayed" !== ZZ || Sf(), bf())), [bf, Sf]),
        ef = function(ZZ, fZ, QZ, sZ) {
          const {
            picks: GZ,
            setPick: pZ
          } = (0, EZ.d)(ZZ, fZ, tZ, sZ, "Failed to set profile visibility");
          return {
            privacy: (0, aZ.useMemo)((() => null === QZ ? null : {
              ...QZ,
              ...GZ
            }), [QZ, GZ]),
            setVisibility: pZ
          }
        }(FZ, null !== (fZ = null === uf || void 0 === uf ? void 0 : uf.player.name) && void 0 !== fZ ? fZ : null, Af, Lf),
        Mf = function(ZZ) {
          const {
            userContext: fZ,
            isUserContextUpdating: QZ
          } = (0, KZ.d)(), aZ = (0, lZ.h)({
            enabled: ZZ && !QZ
          });
          return ZZ && null !== aZ ? fZ.isLoggedIn() ? aZ.length > 0 ? "quiet" : UZ.featureFlags.useLogin ? "quietSignOutOnly" : null : aZ.length > 0 ? "prominent" : null : null
        }(Jf),
        {
          isEditingName: Xf,
          startEditingName: df,
          stopEditingName: Ef,
          onOwnNameChanged: tf
        } = function(ZZ, fZ, QZ, sZ) {
          const pZ = (0, Nf.useNavigatePreserveSearch)(),
            [yZ, rZ] = (0, aZ.useState)(!1),
            NZ = (0, aZ.useRef)(null);
          return (0, aZ.useEffect)((() => {
            rZ(!1)
          }), [ZZ]), {
            isEditingName: yZ,
            startEditingName: (0, aZ.useCallback)((ZZ => {
              NZ.current = ZZ, rZ(!0)
            }), []),
            stopEditingName: (0, aZ.useCallback)((() => {
              rZ(!1)
            }), []),
            onOwnNameChanged: (0, aZ.useCallback)((ZZ => {
              var aZ;
              const yZ = NZ.current;
              NZ.current = null;
              const gZ = null !== yZ && (null === (aZ = fZ.current) || void 0 === aZ ? void 0 : aZ.player.name) === yZ.player.name && fZ.current.urlId === yZ.urlId;
              (0, nQ.unstable_batchedUpdates)((() => {
                rZ(!1), gZ && yZ.urlId && QZ((fZ => "loaded" !== fZ.status || fZ.profile.urlId !== yZ.urlId ? fZ : {
                  ...fZ,
                  profile: {
                    ...fZ.profile,
                    player: {
                      ...fZ.profile.player,
                      name: ZZ
                    }
                  }
                }))
              })), gZ && (yZ.urlId ? sZ() : pZ((0, GZ.i)({
                name: ZZ
              }), {
                replace: !0
              }))
            }), [sZ, fZ, QZ])
          }
        }(YZ, xZ, ff, bf);
      ! function(ZZ, fZ, QZ, sZ, pZ) {
        const yZ = (0, Nf.useNavigatePreserveSearch)(),
          rZ = (0, aZ.useRef)(null);
        (0, aZ.useEffect)((() => {
          if (pZ || !ZZ) return;
          if (fZ) return void(rZ.current = {
            playerKey: QZ,
            userContext: sZ
          });
          const aZ = rZ.current;
          if (rZ.current = null, (null === aZ || void 0 === aZ ? void 0 : aZ.playerKey) !== QZ || aZ.userContext === sZ) return;
          const NZ = sZ.getPlayerName();
          NZ ? yZ((0, GZ.i)({
            name: NZ
          }), {
            replace: !0
          }) : (0, Nf.navigateToHomePage)()
        }), [pZ, ZZ, fZ, QZ, sZ])
      }(uf, of, YZ, FZ, TZ), (0, kZ.c)((() => {
        Xf ? Ef() : (0, nZ.g)()
      }));
      const Hf = (0, aZ.useRef)(!1);
      (0, aZ.useEffect)((() => {
        Hf.current = (0, IZ.f)(dZ.state) || Hf.current && (0, gZ.h)(dZ.state)
      }), [dZ.key]);
      const Pf = !(0, gZ.d)(zf, dZ.pathname);
      (0, aZ.useEffect)((() => {
        Hf.current && uf && of && Pf && (Hf.current = !1, df(uf))
      }), [uf, of, Pf, YZ, df]), (0, XZ.h)(of ? uf : null, FZ, bf);
      const Uf = (0, MZ.k)().version;
      (0, aZ.useEffect)((() => {
        Uf > 0 && of && bf()
      }), [Uf]);
      const kf = "loading" === vf.status && gf,
        Vf = FZ.getPlayerCosmetics(),
        Df = (0, aZ.useRef)(null);
      Df.current = kf ? Vf : null;
      const Yf = uf ? uf.player.cosmetics : Vf,
        Of = function(ZZ, fZ, QZ, sZ) {
          const GZ = (0, aZ.useCallback)((() => {
            var ZZ, aZ, GZ;
            const pZ = null !== (ZZ = null === (aZ = fZ.current) || void 0 === aZ ? void 0 : aZ.player.cosmetics) && void 0 !== ZZ ? ZZ : null === sZ || void 0 === sZ ? void 0 : sZ.current;
            return !(!pZ || null === (GZ = QZ.current) || void 0 === GZ || !GZ.isReady()) && (QZ.current.setAllCosmetics(pZ), !0)
          }), [fZ, QZ, sZ]);
          return (0, aZ.useEffect)((() => {
            if (!ZZ) return;
            let fZ, QZ = !1;
            const aZ = () => {
              QZ || GZ() || (fZ = setTimeout(aZ, 100))
            };
            return aZ(), () => {
              QZ = !0, clearTimeout(fZ)
            }
          }), [ZZ, GZ]), GZ
        }(uf, xZ, RZ, Df),
        Ff = (0, oQ.b)("matchHistory"),
        Tf = (0, aZ.useMemo)((() => VZ && !TZ ? (0, ZQ.c)(FZ, VZ, of, Ff) : null), [YZ, FZ, TZ, of, Ff]),
        Rf = sf();
      return (0, LZ.jsxs)("div", {
        className: bZ()("PlayerProfile", rf, {
          PlayerProfilePortrait: AZ,
          PlayerProfileShownAtOnce: !Kf
        }),
        children: [qf && (0, LZ.jsx)(pZ.e, {
          meta: qf
        }), (0, LZ.jsx)(nZ.d, {
          effect: hf && (0, LZ.jsx)(hf, {}),
          children: uf && !TZ && !of && UZ.featureFlags.useSocialFeatures && (0, LZ.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, LZ.jsx)(PZ.e, {
              playerName: uf.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === vf.status && !kf && (0, LZ.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, LZ.jsx)(qZ.d, {})
        }), ("notFound" === vf.status || "failed" === vf.status) && (0, LZ.jsx)(eZ, {
          status: vf.status,
          shownName: null !== SZ && void 0 !== SZ ? SZ : WZ,
          onRetry: () => {
            af((ZZ => ZZ + 1))
          }
        }), (uf || kf) && (0, LZ.jsxs)("div", {
          className: bZ()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== yf
          }),
          children: [(0, LZ.jsxs)("div", {
            ref: Rf,
            className: "PlayerProfileLeft",
            children: [(of || !uf) && (0, LZ.jsx)(DZ, {
              player: null !== (QZ = null === uf || void 0 === uf ? void 0 : uf.player) && void 0 !== QZ ? QZ : If,
              isEditing: null !== uf && Xf,
              onEdit: uf ? () => {
                df(uf)
              } : void 0,
              onClose: Ef,
              onRenamed: tf
            }), uf && !of && (0, LZ.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, LZ.jsx)(vZ.c, {
                text: (0, uZ.u)(uf.player.ranks, uf.player.name, uf.player.nameColour),
                friendBadgeFor: nf ? uf.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, LZ.jsx)("div", {
              className: bZ()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (cZ = Yf.back) && void 0 !== cZ ? cZ : "back_none")
              }),
              children: (0, LZ.jsx)(zZ.b, {
                ref: RZ,
                loadingOutfit: Yf,
                onReady: () => {
                  Of()
                }
              })
            }), (of || !uf) && (0, LZ.jsx)(mZ, {
              previewRef: RZ,
              isProfileLoading: !uf,
              isPageReady: null !== uf && Pf,
              onClosed: () => {
                bf()
              }
            })]
          }), (0, LZ.jsx)(hQ, {
            profile: uf,
            isOwnProfile: of,
            userContext: FZ,
            loginMode: Mf,
            ownPrivacy: ef,
            friendsFeed: Wf,
            ownAchievementsPlayer: Cf,
            refetchProfile: bf,
            matchHistorySource: Tf
          })]
        })]
      })
    }
  },
  10747: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => KZ,
      h: () => uZ,
      i: () => vZ
    });
    QZ(10609);
    var aZ = QZ(74),
      sZ = QZ(10728),
      GZ = QZ(1509),
      pZ = QZ(1782),
      yZ = QZ(1937),
      rZ = QZ(1909),
      NZ = QZ(1829),
      gZ = QZ(10713),
      IZ = QZ(10707),
      CZ = QZ(1395);

    function KZ(ZZ) {
      let {
        clips: fZ,
        saver: QZ,
        goTo: pZ,
        openFullList: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)(), [gZ, IZ] = (0, aZ.useState)(!1), KZ = vZ(fZ);
      if (0 === KZ.length) return null;
      const qZ = KZ.length > sZ.h && !gZ;
      return (0, CZ.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, CZ.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: NZ("matchHistory:savedMatches")
        }), (0, CZ.jsx)(uZ, {
          clips: qZ ? KZ.slice(0, sZ.h) : KZ,
          saver: QZ,
          goTo: pZ
        }), qZ && (0, CZ.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === rZ ? IZ(!0) : rZ()
          },
          ...(0, yZ.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: NZ("matchHistory:seeMore")
        })]
      })
    }

    function vZ(ZZ) {
      const {
        removed: fZ
      } = (0, gZ.k)();
      return ZZ.filter((ZZ => !fZ.has(ZZ.key)))
    }

    function uZ(ZZ) {
      let {
        clips: fZ,
        saver: QZ,
        goTo: sZ
      } = ZZ;
      const {
        t: KZ,
        selectedLanguage: vZ
      } = (0, GZ.J)(), [uZ, qZ] = (0, aZ.useState)(new Set), [zZ] = (0, aZ.useState)(Date.now), hZ = (0, GZ.r)(vZ.code, "homePage:profileTimeAgo");
      return (0, CZ.jsx)("div", {
        className: "MatchHistoryRows",
        children: fZ.map((ZZ => {
          const fZ = (0, IZ.A)(ZZ.game);
          return (0, CZ.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, CZ.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                sZ((0, IZ.K)(ZZ.key, ZZ.game))
              },
              ...(0, yZ.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: ZZ.game
              }),
              children: [(0, CZ.jsx)(NZ.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, CZ.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, CZ.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === fZ ? ZZ.game : KZ(fZ)
                }), (0, CZ.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: KZ("homePage:profileTimeAgo", {
                    time: (0, IZ.M)(hZ, ZZ.at, zZ)
                  })
                })]
              }), (0, CZ.jsx)("span", {
                className: "VisuallyHidden",
                children: KZ("matchHistory:watch")
              })]
            }), null !== QZ && (0, CZ.jsx)(rZ.M, {
              className: "SavedMatchRowRemove",
              ariaLabel: KZ("matchHistory:removeSaved"),
              title: KZ("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: uZ.has(ZZ.clipId),
              onClick: () => {
                !async function(ZZ, fZ) {
                  const {
                    clipId: QZ
                  } = fZ;
                  if (!0 !== await pZ.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  qZ((ZZ => new Set([...ZZ, QZ])));
                  const aZ = await ZZ.remove(QZ);
                  qZ((ZZ => {
                    const fZ = new Set(ZZ);
                    return fZ.delete(QZ), fZ
                  })), aZ ? (0, gZ.c)(fZ.key) : pZ.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(QZ, ZZ)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: ZZ.game
              },
              children: (0, CZ.jsx)(NZ.d, {
                name: "trash-can"
              })
            })]
          }, ZZ.clipId)
        }))
      })
    }
  },
  39516: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7544),
      pZ = QZ(1509),
      yZ = QZ(1829),
      rZ = QZ(1909),
      NZ = QZ(1957),
      gZ = QZ(1782),
      IZ = QZ(4748),
      CZ = QZ(1581),
      KZ = QZ(1395);
    const vZ = {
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

    function uZ(ZZ) {
      let {
        platform: fZ
      } = ZZ;
      const QZ = "youtube" === fZ;
      return (0, KZ.jsxs)("span", {
        className: sZ()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: QZ
        }),
        children: [QZ && (0, KZ.jsx)(IZ.c, {
          variant: "white"
        }), !QZ && (0, KZ.jsx)(yZ.d, {
          name: vZ[fZ].icon,
          kit: "brands"
        })]
      })
    }

    function qZ(ZZ) {
      let {
        platform: fZ,
        link: QZ,
        editable: aZ,
        userContext: sZ,
        onLinksUpdated: IZ
      } = ZZ;
      const {
        t: qZ
      } = (0, pZ.J)(), zZ = vZ[fZ];
      if (!QZ && !aZ) return null;

      function hZ() {
        var ZZ;
        if (!sZ || !IZ) return;
        gZ.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: zZ.name
            }
          },
          prefixText: GZ.s[fZ],
          placeholderText: "playBloxd",
          initialValue: null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.handle) && void 0 !== ZZ ? ZZ : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: QZ ? "general:remove" : void 0
        }).getResult().then((async ZZ => {
          if ("notificationTornDown" !== ZZ && null !== ZZ) try {
            "submit" === ZZ.type ? await NZ.c.setSocialLink(sZ, fZ, ZZ.value) : await NZ.c.clearSocialLink(sZ, fZ), IZ()
          } catch (QZ) {
            console.error("Failed to update social link", QZ), gZ.NotificationProvider.showAlertPopup({
              title: QZ.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (QZ) {
        const ZZ = `@${QZ.handle}`;
        return (0, KZ.jsxs)(CZ.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": zZ.color
          },
          href: QZ.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, KZ.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, KZ.jsx)(uZ, {
              platform: fZ
            }), (0, KZ.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, KZ.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ZZ
              })
            })]
          }), aZ && (0, KZ.jsx)(CZ.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, rZ.db)({
              stopPropagation: !0
            }),
            onClick: ZZ => {
              ZZ.stopPropagation(), ZZ.preventDefault(), hZ()
            },
            children: (0, KZ.jsx)(yZ.d, {
              name: "pen-to-square"
            })
          }), !aZ && (0, KZ.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, KZ.jsx)(yZ.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, KZ.jsxs)(CZ.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": zZ.color
        },
        ...(0, rZ.db)(),
        onClick: () => {
          hZ()
        },
        children: [(0, KZ.jsx)(uZ, {
          platform: fZ
        }), (0, KZ.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, KZ.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: zZ.name
          }), (0, KZ.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: qZ("homePage:profileSocialLinkAdd")
          })]
        }), (0, KZ.jsx)(CZ.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, KZ.jsx)(yZ.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function zZ(ZZ) {
      let {
        socialLinks: fZ,
        editable: QZ = !1,
        userContext: aZ,
        onLinksUpdated: sZ
      } = ZZ;
      if (!QZ && 0 === fZ.length) return null;
      const pZ = new Map(fZ.map((ZZ => [ZZ.platform, ZZ]))),
        yZ = QZ ? GZ.o : fZ.map((ZZ => ZZ.platform));
      return (0, KZ.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, KZ.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: yZ.map((ZZ => (0, KZ.jsx)(qZ, {
            platform: ZZ,
            link: pZ.get(ZZ),
            editable: QZ,
            userContext: aZ,
            onLinksUpdated: sZ
          }, ZZ)))
        })
      })
    }
  },
  10591: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => yZ,
      g: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1957),
      GZ = QZ(10595);

    function pZ() {
      return QZ.e(186).then((() => QZ(44387)))
    }
    const yZ = "own";

    function rZ(ZZ, fZ, QZ) {
      return sZ.c.setFriendsFeedPrivacy(ZZ, fZ, QZ)
    }

    function NZ(ZZ, fZ) {
      var QZ;
      const [NZ, gZ] = (0, aZ.useState)(null), [IZ, CZ] = (0, aZ.useState)(null), KZ = (0, aZ.useRef)({
        userContext: ZZ,
        target: fZ
      });
      KZ.current = {
        userContext: ZZ,
        target: fZ
      };
      const vZ = (0, aZ.useRef)(0),
        uZ = (0, aZ.useCallback)(((ZZ, fZ) => {
          const QZ = () => KZ.current.userContext === ZZ && KZ.current.target === fZ;
          if (!QZ()) return Promise.resolve(!1);
          const aZ = ++vZ.current;
          return CZ(null), sZ.c.getFriendsFeed(ZZ, fZ === yZ ? null : fZ).then((sZ => {
            if (aZ !== vZ.current || !QZ()) return !1;
            const GZ = null === sZ.ffEntries ? null : {
              entries: sZ.ffEntries,
              players: sZ.ffPlayers,
              isOwn: fZ === yZ,
              viewerName: ZZ.getPlayerName(),
              fetchedAt: Date.now()
            };
            return gZ({
              userContext: ZZ,
              target: fZ,
              feed: GZ,
              privacy: sZ.ffPrivacy
            }), CZ(null), !0
          }), (sZ => (console.error("Failed to get the friends feed", sZ), aZ === vZ.current && QZ() && CZ({
            userContext: ZZ,
            target: fZ
          }), !1)))
        }), []),
        qZ = (0, aZ.useCallback)((() => {
          vZ.current++
        }), []),
        zZ = (0, aZ.useCallback)((() => null === fZ ? Promise.resolve(!1) : uZ(ZZ, fZ)), [ZZ, fZ, uZ]),
        {
          picks: hZ,
          setPick: oZ
        } = (0, GZ.d)(ZZ, fZ, rZ, zZ, "Failed to set friends feed privacy");
      (0, aZ.useEffect)((() => {
        if (null !== fZ) return pZ(), uZ(ZZ, fZ), qZ
      }), [ZZ, fZ, uZ, qZ]);
      const nZ = (null === NZ || void 0 === NZ ? void 0 : NZ.target) === fZ && NZ.userContext === ZZ ? NZ : null,
        JZ = (0, aZ.useMemo)((() => null !== nZ && void 0 !== nZ && nZ.privacy ? {
          ...nZ.privacy,
          ...hZ
        } : null), [nZ, hZ]);
      let cZ = "waiting";
      return nZ ? cZ = "answered" : (null === IZ || void 0 === IZ ? void 0 : IZ.target) === fZ && IZ.userContext === ZZ && (cZ = "failed"), {
        feed: null !== (QZ = null === nZ || void 0 === nZ ? void 0 : nZ.feed) && void 0 !== QZ ? QZ : null,
        privacy: JZ,
        answer: cZ,
        setPrivacy: oZ,
        refetch: zZ
      }
    }
  },
  10595: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(1782);

    function GZ(ZZ, fZ, QZ) {
      const aZ = {
        ...ZZ
      };
      return aZ[fZ] = QZ, aZ
    }

    function pZ(ZZ, fZ, QZ, pZ, yZ) {
      const [rZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(fZ);
      gZ !== fZ && (IZ(fZ), NZ(null));
      const CZ = (0, aZ.useRef)({}),
        KZ = (0, aZ.useRef)(0),
        vZ = (0, aZ.useRef)(null),
        uZ = (0, aZ.useRef)({}),
        qZ = (0, aZ.useRef)(!0);
      (0, aZ.useEffect)((() => (qZ.current = !0, () => {
        qZ.current = !1
      })), []);
      const zZ = (0, aZ.useCallback)(((ZZ, fZ, QZ) => {
          NZ((aZ => {
            const sZ = (null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ ? aZ.bySection : {};
            return {
              userContext: ZZ,
              bySection: GZ(sZ, fZ, QZ)
            }
          }))
        }), []),
        hZ = (0, aZ.useCallback)(((fZ, aZ) => {
          var rZ;
          const NZ = ++KZ.current;
          CZ.current[fZ] = NZ, zZ(ZZ, fZ, aZ);
          const gZ = () => CZ.current[fZ] === NZ;
          uZ.current[fZ] = (null !== (rZ = uZ.current[fZ]) && void 0 !== rZ ? rZ : Promise.resolve()).then((() => QZ(ZZ, fZ, aZ))).then((() => {
            var QZ;
            const sZ = (null === (QZ = vZ.current) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ ? vZ.current.bySection : {};
            vZ.current = {
              userContext: ZZ,
              bySection: GZ(sZ, fZ, aZ)
            }, gZ() && pZ(fZ)
          }), (QZ => {
            if (console.error(yZ, fZ, QZ), gZ()) {
              if (qZ.current) {
                zZ(ZZ, fZ, (() => {
                  var QZ;
                  return (null === (QZ = vZ.current) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ ? vZ.current.bySection[fZ] : void 0
                })());
                const aZ = null === QZ || void 0 === QZ ? void 0 : QZ.errorMessageForUser;
                sZ.NotificationProvider.showAlertPopup({
                  title: null !== aZ && void 0 !== aZ ? aZ : "general:error",
                  confirmText: "general:ok"
                })
              }
              pZ(fZ).then((QZ => {
                QZ && qZ.current && gZ() && zZ(ZZ, fZ, void 0)
              }))
            }
          }))
        }), [ZZ, QZ, pZ, yZ, zZ]);
      return {
        picks: (0, aZ.useMemo)((() => {
          const fZ = {},
            QZ = (null === rZ || void 0 === rZ ? void 0 : rZ.userContext) === ZZ ? rZ.bySection : {};
          for (const ZZ of Object.keys(QZ)) {
            const aZ = QZ[ZZ];
            void 0 !== aZ && (fZ[ZZ] = aZ)
          }
          return fZ
        }), [rZ, ZZ]),
        setPick: hZ
      }
    }
  },
  39508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => pZ
    });
    var aZ = QZ(2637),
      sZ = QZ(1957);
    const GZ = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ZZ, fZ) {
        ZZ !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ZZ;
        for (const [aZ, sZ] of fZ) this.pending.set(aZ, sZ);
        if (null !== this.timer) return;
        const QZ = this.lastSentAt + 1100 - Date.now();
        QZ <= 0 ? this.send(ZZ) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), QZ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ZZ) {
        const fZ = Array.from(this.pending, (ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            JZ: fZ,
            cZ: QZ
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const QZ = ++this.sends;
        for (const {
            JZ: sZ
          }
          of fZ) this.latestSend.set(sZ, QZ);
        const aZ = ZZ => {
            for (const {
                JZ: aZ
              }
              of fZ) this.latestSend.get(aZ) === QZ && (ZZ ? this.unsaved.delete(aZ) : this.unsaved.set(aZ, QZ))
          },
          GZ = this.heldWaiters;
        this.heldWaiters = [];
        const pZ = sZ.c.updateCosmetics(ZZ, fZ).then((() => (aZ(!0), !0)), (ZZ => (console.error("Failed to update cosmetics", ZZ), aZ(!1), !1))),
          yZ = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yZ, pZ]).then((ZZ => {
          let [fZ, QZ] = ZZ;
          return this.sendsInFlight--, fZ && QZ
        })), this.inFlight.then((ZZ => {
          for (const fZ of GZ) fZ(ZZ)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ZZ) {
        return [...this.unsaved.values()].some((fZ => fZ > ZZ))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ZZ => {
          this.heldWaiters.push(ZZ)
        }))
      }
    };

    function pZ() {
      const ZZ = GZ.sendCount;
      return {
        whenSaved: async () => {
          const fZ = await GZ.whenSaved();
          return GZ.failedSince(ZZ) ? "failed" : fZ ? "saved" : "unsaved"
        }
      }
    }

    function yZ(ZZ, fZ) {
      for (const [QZ, aZ] of fZ) ZZ.setPlayerCosmetics(QZ, aZ);
      if (null === aZ.gameBridge.latest("connectedGame").websocketUrl) GZ.save(ZZ, fZ);
      else
        for (const [QZ, sZ] of fZ) aZ.gameBridge.send("updateMyCosmetic", {
          JZ: QZ,
          cZ: sZ
        })
    }
  },
  39506: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => hZ,
      c: () => NZ,
      e: () => uZ,
      f: () => vZ
    });
    var aZ = QZ(459),
      sZ = QZ(1573),
      GZ = QZ(1514),
      pZ = QZ(1428),
      yZ = QZ(2325);
    const rZ = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function NZ(ZZ) {
      return rZ[ZZ]
    }

    function gZ(ZZ) {
      return (0, yZ.d)(ZZ) ? "outdated" : ZZ instanceof aZ.e ? 429 === ZZ.httpCode ? "busy" : "server" : "offline"
    }

    function IZ(ZZ, fZ, QZ) {
      return (0, pZ.postJsonWithMetricsCookiesAndJsonResponse)(`${GZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
        retries: 3
      }, ZZ.getMetricsCookies()).catch((ZZ => (console.error("Bad response from the server when trying to change name:", fZ, ZZ), {
        outcome: "failed",
        failure: gZ(ZZ)
      })))
    }

    function CZ(ZZ) {
      return "outcome" in ZZ && "failed" === ZZ.outcome
    }

    function KZ(ZZ) {
      return console.error("Error when trying to get with new name from DB", ZZ), {
        outcome: "refused",
        message: ZZ
      }
    }
    async function vZ(ZZ) {
      const fZ = await IZ(ZZ, "/index/name/random", {});
      return CZ(fZ) ? fZ : "err" in fZ ? KZ(fZ.err) : (ZZ.setPlayerName(fZ.name), {
        outcome: "changed",
        name: fZ.name
      })
    }
    async function uZ(ZZ, fZ) {
      const QZ = await IZ(ZZ, "/index/name/update", {
        name: fZ
      });
      return CZ(QZ) ? QZ : "err" in QZ ? KZ(QZ.err) : QZ.nameExists ? {
        outcome: "taken"
      } : (ZZ.setPlayerName(fZ), {
        outcome: "changed",
        name: fZ
      })
    }

    function qZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const aZ = 1 === fZ ? 1 : 10 ** (fZ - 1),
        GZ = String(aZ + Math.floor(QZ() * (10 ** fZ - aZ)));
      return `${ZZ.slice(0,sZ.k-fZ)}${GZ}`
    }
    const zZ = [1, 2, 3, 4];
    async function hZ(ZZ, fZ) {
      const QZ = await uZ(ZZ, fZ);
      if ("taken" !== QZ.outcome) return QZ;
      for (const aZ of zZ) {
        const QZ = qZ(fZ, aZ),
          sZ = await uZ(ZZ, QZ);
        if ("taken" !== sZ.outcome) return sZ
      }
      return {
        outcome: "taken"
      }
    }
  },
  10586: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 50,
      sZ = ["gameAndTime", "gameOnly", "hidden"],
      GZ = ["shown", "hidden"]
  },
  10455: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);