export const id = 286;
export const ids = [286];
export const modules = {
  41607: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => lm
    });
    var uE = XE(86),
      OE = XE(2059);
    const pE = "newPlayerDeal",
      lE = 36e5,
      UE = [4, 12, 20, 20, 30];
    const DE = 12 * lE;

    function qE(EE) {
      return EE - DE
    }

    function CE(EE, mE, XE) {
      const uE = qE(XE);
      return mE >= uE && mE < XE && (null === EE.lastShownAt || EE.lastShownAt < uE)
    }

    function IE(EE, mE) {
      const {
        arrival: XE,
        now: uE,
        endsAt: OE,
        playedOnDevice: pE
      } = mE;
      return !(uE >= OE || !pE) && (!(!CE(EE, uE, OE) && 0 !== EE.shownCount && null !== EE.lastShownAt) || "open" === XE && uE - EE.lastShownAt >= (DE = EE.shownCount, UE[Math.min(Math.max(DE, 1), UE.length) - 1] * lE));
      var DE
    }
    var cE = XE(452),
      LE = XE(2018),
      ME = XE(25),
      eE = XE(2200),
      AE = XE(2714),
      PE = XE(4731),
      oE = XE(4735),
      JE = XE(2649),
      TE = XE(1547),
      yE = XE(1448);
    var bE = XE(1850),
      HE = XE(51),
      hE = XE(1246),
      jE = XE(3157),
      zE = XE(4541),
      QE = XE(1859),
      SE = XE(4546),
      iE = XE(3223),
      sE = XE(1441),
      RE = XE(6782),
      BE = XE(4604),
      fE = XE(4609),
      KE = XE(1530),
      gE = XE(1991),
      WE = XE(1640),
      xE = XE(5026),
      NE = XE(38952),
      FE = XE(4612),
      wE = XE(38964),
      GE = XE(1412);

    function vE(EE) {
      let {
        shownView: mE,
        close: XE,
        shownAt: OE
      } = EE;
      const {
        t: pE
      } = (0, KE.F)(), lE = (0, BE.K)(), {
        purchaseUnderWay: UE,
        notice: DE,
        needsLogin: qE,
        buyPack: CE
      } = (0, wE.c)("popup", (() => {
        XE(!1)
      })), IE = null === lE;
      (0, uE.useEffect)((() => {
        IE && XE(!1)
      }), [IE, XE]);
      const cE = null !== lE && void 0 !== lE ? lE : mE;
      (0, wE.f)(cE, qE), (0, uE.useLayoutEffect)((() => {
        OE.current = performance.now()
      }), [OE]);
      const LE = EE => {
        (0, FE.j)(OE.current, performance.now()) || EE()
      };
      return (0, GE.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, GE.jsx)(WE.b, {
          children: pE("newPlayerDeal:title")
        }), (0, GE.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: pE("newPlayerDeal:samePrice")
        }), (0, GE.jsx)(NE.b, {
          className: "NewPlayerDealClockBig",
          endsAt: cE.endsAt,
          children: (0, GE.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: pE("newPlayerDeal:limit")
          })
        }), (0, GE.jsx)(NE.f, {
          view: cE,
          needsLogin: qE,
          busy: UE,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: EE => {
            LE((() => {
              CE(cE, EE)
            }))
          }
        }), (0, GE.jsx)(xE.e, {
          notice: DE,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, GE.jsx)(gE.j, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            LE((() => {
              XE(!0)
            }))
          },
          children: pE("newPlayerDeal:noThanks")
        })]
      })
    }

    function nE(EE) {
      let {
        arm: mE,
        children: XE
      } = EE;
      return (0, uE.useEffect)((() => {
        (0, BE.D)(!0)
      }), []), (0, BE.O)(mE, "popup"), XE
    }

    function VE(EE) {
      let mE = null;
      const XE = {
        current: 1 / 0
      };
      let uE = () => {};
      bE.NotificationProvider.showCustomPopup({
        body: OE => (uE = OE, (0, GE.jsx)(nE, {
          arm: EE.arm,
          children: (0, GE.jsx)(vE, {
            shownView: EE,
            close: EE => {
              mE ??= EE, OE()
            },
            shownAt: XE
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, FE.j)(XE.current, performance.now()) || uE()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((XE => {
        (0, BE.D)(!1), !1 !== mE && "notificationTornDown" !== XE && (0, BE.y)("new_player_deal.close", (0, FE.e)(EE.arm, "popup"))
      }))
    }
    const YE = 2500,
      kE = 6e4;
    const rE = 500,
      ZE = 6e4;

    function dE(EE) {
      const mE = Date.now() + ZE;
      return new Promise((XE => {
        const uE = () => {
          EE() ? (0, SE.h)() || bE.NotificationProvider.hasPopup() || (0, QE.l)() || (0, BE.q)() || (0, eE.y)() ? Date.now() > mE ? XE(!1) : setTimeout(uE, rE) : XE(!0) : XE(!1)
        };
        uE()
      }))
    }
    const aE = "newPlayerDealPointerDeferred_";
    let tE = !1,
      Em = null;

    function mm(EE, mE) {
      var XE;
      return (null === (XE = Em) || void 0 === XE ? void 0 : XE.accountId) === mE && Em.shownCount === EE.shownCount
    }

    function Xm(EE, mE, XE) {
      return !!mm(mE, XE) && (Em = null, (0, BE.w)(XE), VE(EE), !0)
    }
    async function um(EE, mE, XE, uE) {
      if (tE) return !1;
      let OE;
      tE = !0;
      try {
        OE = await async function(EE) {
          const {
            newPlayerDeal: mE,
            counted: XE
          } = await (0, yE.postJsonWithMetricsCookiesAndJsonResponse)(`${TE.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: EE
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: mE,
            counted: !0 === XE
          }
        }(mE.shownCount)
      } catch (pE) {
        return console.error("New player deal: counting a showing of its popup failed", pE), !1
      } finally {
        tE = !1
      }
      return (0, BE.E)(XE, OE.newPlayerDeal), OE.counted && null !== OE.newPlayerDeal && (Em = {
        accountId: uE,
        shownCount: OE.newPlayerDeal.shownCount
      }, (0, jE.j)() && Xm(EE, OE.newPlayerDeal, uE)), !0
    }
    let Om = null;

    function pm(EE, mE, XE, pE, lE) {
      var UE;
      const {
        gameState: DE
      } = (0, ME.m)(["gameState"]), LE = (0, jE.b)(DE, (0, OE.w)().pathname), {
        pointing: eE
      } = (0, zE.h)(), AE = (0, uE.useRef)(eE);
      AE.current = eE;
      const PE = (0, uE.useRef)(EE);
      PE.current = EE;
      const oE = (0, uE.useRef)(mE);
      oE.current = mE;
      const TE = (0, uE.useRef)(XE);
      TE.current = XE;
      const [yE, bE] = (0, uE.useState)(null), QE = (0, uE.useRef)(0), SE = (0, uE.useRef)(0), iE = (0, uE.useRef)(!1), sE = (0, uE.useCallback)((EE => {
        "open" === function(EE) {
          const mE = EE ? (0, hE.getVisitSessionId)() : (0, hE.peekVisitSessionId)(),
            XE = null !== mE && mE === Om ? "return" : "open";
          return Om = mE, XE
        }(EE) && (iE.current = !0), QE.current++, bE({
          seq: QE.current,
          kind: iE.current ? "open" : "return"
        })
      }), []);
      (0, uE.useEffect)((() => {
        if (!LE) return void bE(null);
        sE(!0);
        const EE = () => {
          "visible" === document.visibilityState && sE(!0)
        };
        return document.addEventListener("visibilitychange", EE), () => {
          document.removeEventListener("visibilitychange", EE)
        }
      }), [LE, sE]);
      const RE = null !== (UE = null === EE || void 0 === EE ? void 0 : EE.endsAt) && void 0 !== UE ? UE : null;
      (0, uE.useEffect)((() => {
        if (!LE || null === RE) return;
        const EE = qE(RE) - Date.now();
        if (EE <= 0 || EE > JE.b) return;
        const mE = setTimeout((() => {
          sE(!1)
        }), EE);
        return () => {
          clearTimeout(mE)
        }
      }), [LE, RE, sE]);
      const BE = null !== EE && null !== pE && null === lE;
      (0, uE.useEffect)((() => {
        if (null === yE || !BE || SE.current >= yE.seq) return;
        const EE = () => QE.current === yE.seq && (0, jE.j)(),
          mE = setTimeout((() => {
            const mE = PE.current,
              XE = oE.current;
            if (null === mE || null === XE || !EE()) return;
            SE.current = yE.seq;
            const uE = Date.now(),
              OE = mm(XE, pE);
            if (!(OE || IE(XE, {
                arrival: yE.kind,
                now: uE,
                endsAt: mE.endsAt,
                playedOnDevice: HE.f.getItem(cE.mc) > 0
              }))) return void(iE.current = !1);
            const lE = CE(XE, uE, mE.endsAt);
            dE(EE).then((async EE => {
              const mE = PE.current;
              EE && null !== mE && oE.current === XE && (!AE.current || lE || function(EE, mE) {
                return HE.f.getItem(aE + EE) === mE
              }(pE, XE.shownCount) ? OE ? Xm(mE, XE, pE) && (iE.current = !1) : await um(mE, XE, TE.current, pE) && (iE.current = !1) : function(EE, mE) {
                HE.f.setItem(aE + EE, mE)
              }(pE, XE.shownCount))
            }))
          }), YE);
        return () => {
          clearTimeout(mE)
        }
      }), [yE, BE, pE])
    }

    function lm() {
      const {
        userContext: EE
      } = (0, sE.d)(), mE = (0, AE.usePurchasesAllowed)(), [XE, OE] = (0, uE.useState)(fE.k);
      (0, uE.useEffect)((() => (OE((0, fE.k)()), (0, fE.n)(OE))), []);
      const lE = (0, BE.e)(EE);
      ! function(EE, mE, XE) {
        const [OE, lE] = (0, uE.useState)(0);
        (0, uE.useEffect)((() => {
          if (!mE || null === EE) return;
          if (null !== XE) return void(0, BE.z)(EE, (0, fE.f)());
          if (null !== (0, BE.i)(EE)) return;
          let uE, OE = !1;
          return (0, oE.getBillingClient)().getOfferings(pE).then((mE => {
            let {
              offering: XE
            } = mE;
            (0, BE.z)(EE, null === XE ? [] : XE.packages.filter(PE.g))
          }), (EE => {
            console.error("New player deal: loading its prices failed", EE), OE || (uE = setTimeout((() => {
              lE((EE => EE + 1))
            }), kE))
          })), () => {
            OE = !0, clearTimeout(uE)
          }
        }), [EE, mE, XE, OE])
      }(lE, null !== (0, BE.j)(EE) && (mE || null !== XE), XE);
      const UE = (0, BE.K)();
      return pm(UE, (0, BE.j)(EE), EE, lE, XE),
        function() {
          const {
            userContext: EE
          } = (0, sE.d)(), {
            gameState: mE
          } = (0, ME.m)(["gameState"]);
          (0, uE.useEffect)((() => {
            if ("landingPage" !== mE || !EE.isLoggedIn()) return;
            const XE = (0, BE.g)(EE),
              uE = (0, iE.x)((EE => XE.includes(EE.item)));
            null !== uE && ((0, LE.reportAnalyticsClick)({
              id: "store.login_resume",
              value: uE.item
            }), (0, iE.i)({
              mode: "self",
              source: "loginResume",
              highlight: uE.item
            }))
          }), [EE, mE])
        }(),
        function(EE, mE, XE) {
          const OE = (0, uE.useRef)(null);
          (0, uE.useEffect)((() => {
            if (null === XE || null === EE || null === mE || OE.current === XE) return;
            OE.current = XE;
            const uE = EE.packs[0].pack;
            switch (XE.show) {
              case "popup":
                (0, BE.w)(mE), VE(EE);
                break;
              case "store":
                (0, iE.i)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, iE.i)({
                  mode: "self",
                  source: "loginResume",
                  highlight: uE.packageId
                });
                break;
              case "bought":
                (0, iE.i)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, BE.u)(mE), (0, wE.b)(uE.gems);
                break;
              case "gift":
                (0, iE.i)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, RE.e)()
            }
          }), [XE, EE, mE])
        }(UE, lE, XE), null
    }
  },
  38952: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      f: () => PE
    });
    XE(38957);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1607),
      DE = XE(1991),
      qE = XE(4623),
      CE = XE(1897),
      IE = XE(4216),
      cE = XE(4998),
      LE = XE(3229),
      ME = XE(1412);

    function eE(EE) {
      let {
        endsAt: mE,
        className: XE,
        children: uE
      } = EE;
      return (0, ME.jsxs)(UE.e, {
        level: 2,
        as: "span",
        className: pE()("NewPlayerDealClock", XE),
        children: [(0, ME.jsx)(CE.d, {
          name: "hourglass"
        }), (0, ME.jsx)(qE.g, {
          toTime: mE
        }), uE]
      })
    }

    function AE(EE) {
      let {
        offered: mE,
        needsLogin: XE,
        busy: uE,
        highlight: OE,
        lit: qE,
        onBuy: CE
      } = EE;
      const {
        t: eE
      } = (0, lE.F)(), {
        pack: AE
      } = mE, PE = (0, cE.g)(mE.package), oE = eE("newPlayerDeal:split", {
        usual: AE.usualGems.toLocaleString(),
        bonus: (AE.gems - AE.usualGems).toLocaleString()
      });
      return (0, ME.jsxs)(UE.e, {
        level: 2,
        className: pE()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: OE
        }),
        children: [(0, ME.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [qE && (0, ME.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, ME.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, ME.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ME.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ME.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, ME.jsx)("img", {
            src: LE.b[mE.tier],
            alt: "",
            draggable: !1
          }), (0, ME.jsx)(UE.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: eE("newPlayerDeal:tag")
          })]
        }), (0, ME.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ME.jsx)(IE.f, {
            className: "NewPlayerDealPackAmount",
            amount: AE.gems
          }), qE && (0, ME.jsx)(UE.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: oE
          }), !qE && (0, ME.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: oE
          })]
        }), (0, ME.jsx)(DE.o, {
          className: "NewPlayerDealBuy",
          loading: uE,
          onClick: CE,
          ariaLabel: eE("newPlayerDeal:buyLabel", {
            amount: AE.gems.toLocaleString(),
            price: PE
          }),
          children: eE(XE ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: PE
          })
        })]
      })
    }

    function PE(EE) {
      let {
        view: mE,
        needsLogin: XE,
        busy: OE,
        highlight: DE,
        lit: qE = !1,
        limitBelow: CE = !0,
        onBuy: IE
      } = EE;
      const {
        t: cE
      } = (0, lE.F)();
      return (0, ME.jsxs)("div", {
        className: pE()("NewPlayerDealPacks", mE.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [mE.packs.map(((EE, mE) => (0, ME.jsxs)(uE.Fragment, {
          children: [mE > 0 && (0, ME.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ME.jsx)("i", {})
          }), (0, ME.jsx)(AE, {
            offered: EE,
            needsLogin: XE,
            busy: OE,
            highlight: DE === EE.pack.packageId,
            lit: qE,
            onBuy: () => {
              IE(EE)
            }
          })]
        }, EE.pack.packageId))), CE && (0, ME.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ME.jsx)(UE.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: cE("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38964: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => QE,
      c: () => iE,
      f: () => zE
    });
    XE(38957);
    var uE = XE(4711),
      OE = XE(2018),
      pE = XE(4699),
      lE = XE(4763),
      UE = XE(4838),
      DE = XE(4820),
      qE = XE(4735),
      CE = XE(1530),
      IE = XE(1850),
      cE = XE(1441),
      LE = XE(1991),
      ME = XE(1897),
      eE = XE(4216),
      AE = XE(4636),
      PE = XE(4772),
      oE = XE(4604),
      JE = XE(4609),
      TE = XE(4612),
      yE = XE(1412);
    const bE = new UE.b(qE.getBillingClient, qE.addPurchaseRecordListener);

    function HE(EE, mE) {
      return (null === EE || !(0, oE.p)(EE)) && ((0, OE.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${mE.pack.packageId}`
      }), null !== EE && (0, oE.u)(EE), (0, PE.y)() || QE(mE.pack.gems), !0)
    }
    const hE = "newPlayerDeal";

    function jE(EE, mE) {
      const XE = EE.packs[mE];
      return void 0 === XE ? null : {
        pkg: XE.package,
        hostInput: (0, DE.e)(hE, null)
      }
    }

    function zE(EE, mE) {
      const XE = null === (0, JE.k)() && !mE;
      (0, DE.h)(XE ? jE(EE, 0) : null), (0, DE.h)(XE ? jE(EE, 1) : null)
    }

    function QE(EE) {
      IE.NotificationProvider.showCustomPopup({
        body: mE => (0, yE.jsx)(SE, {
          gems: EE,
          close: mE
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function SE(EE) {
      let {
        gems: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)();
      return (0, yE.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, yE.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, yE.jsx)(ME.d, {
            name: "circle-check"
          }), (0, yE.jsx)(eE.f, {
            amount: mE
          }), (0, yE.jsx)("span", {
            children: uE("newPlayerDeal:added")
          })]
        }), (0, yE.jsx)(LE.o, {
          className: "NewPlayerDealAddedOk",
          onClick: XE,
          children: uE("general:ok")
        })]
      })
    }

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: XE
      } = (0, cE.d)(), OE = (EE, XE) => {
        mE(), (0, pE.e)(EE, XE, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: UE,
        notice: DE,
        buy: CE
      } = (0, lE.d)(OE), IE = (0, qE.usePageBillingEligible)(XE), LE = (0, JE.k)(), ME = null === LE ? !IE : LE.guest && !XE.isLoggedIn();
      return {
        purchaseUnderWay: UE,
        notice: DE,
        needsLogin: ME,
        buyPack: function(mE, pE) {
          (0, oE.y)("new_player_deal.buy", (0, TE.e)(mE.arm, EE, pE.pack.packageId)), null === LE ? CE(function(EE) {
            return {
              sku: EE.pack.packageId,
              tier: EE.tier,
              amount: EE.pack.gems,
              bonusPercent: 0,
              package: EE.package
            }
          }(pE), null, hE, {
            followPending: !1
          }).then((EE => {
            ! function(EE, mE, XE) {
              const OE = (0, oE.e)(mE);
              switch (EE.kind) {
                case "completed":
                  HE(OE, XE);
                  break;
                case "pending":
                case "blocked":
                  bE.followForPage(EE.intentId, (() => {
                    AE.premiumCurrencyWalletStore.refresh(), HE(OE, XE)
                  }));
                  break;
                case "unknownPackage":
                  (0, oE.E)(mE, null);
                  break;
                case "failed":
                  EE.errorKey === uE.f.newPlayerDealUnavailable && (0, oE.E)(mE, null)
              }
            }(EE, XE, pE)
          })) : ME ? OE(pE.pack.packageId, null) : HE((0, oE.e)(XE), pE) && (0, PE.y)() && (0, PE.E)({
            amount: pE.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: pE.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38957: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);