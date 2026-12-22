export const id = 292;
export const ids = [292];
export const modules = {
  42006: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => KL
    });
    var AI = eI(73),
      XI = eI(1929);
    const aI = "newPlayerDeal",
      KI = 36e5,
      SI = [4, 12, 20, 20, 30];
    const fI = 12 * KI;

    function GI(II) {
      return II - fI
    }

    function uI(II, LI, eI) {
      const AI = GI(eI);
      return LI >= AI && LI < eI && (null === II.lastShownAt || II.lastShownAt < AI)
    }

    function yI(II, LI) {
      const {
        arrival: eI,
        now: AI,
        endsAt: XI,
        playedOnDevice: aI
      } = LI;
      return !(AI >= XI || !aI) && (!(!uI(II, AI, XI) && 0 !== II.shownCount && null !== II.lastShownAt) || "open" === eI && AI - II.lastShownAt >= (fI = II.shownCount, SI[Math.min(Math.max(fI, 1), SI.length) - 1] * KI));
      var fI
    }
    var TI = eI(435),
      HI = eI(1887),
      vI = eI(26),
      cI = eI(2089),
      JI = eI(2629),
      BI = eI(4638),
      hI = eI(4640),
      pI = eI(2557),
      zI = eI(1451),
      dI = eI(1374);
    var CI = eI(1736),
      wI = eI(42),
      mI = eI(1187),
      UI = eI(3086),
      sI = eI(4455),
      WI = eI(1743),
      FI = eI(4461),
      lI = eI(3137),
      nI = eI(1367),
      DI = eI(6589),
      OI = eI(4518),
      MI = eI(4525),
      NI = eI(1438),
      ZI = eI(1853),
      jI = eI(1559),
      QI = eI(4938),
      iI = eI(39327),
      VI = eI(4530),
      EI = eI(39336),
      xI = eI(1336);

    function YI(II) {
      let {
        shownView: LI,
        close: eI,
        shownAt: XI
      } = II;
      const {
        t: aI
      } = (0, NI.C)(), KI = (0, OI.R)(), {
        purchaseUnderWay: SI,
        notice: fI,
        needsLogin: GI,
        buyPack: uI
      } = (0, EI.i)("popup", (() => {
        eI(!1)
      })), yI = null === KI;
      (0, AI.useEffect)((() => {
        yI && eI(!1)
      }), [yI, eI]);
      const TI = null !== KI && void 0 !== KI ? KI : LI;
      (0, EI.k)(TI, GI), (0, AI.useLayoutEffect)((() => {
        XI.current = performance.now()
      }), [XI]);
      const HI = II => {
        (0, VI.l)(XI.current, performance.now()) || II()
      };
      return (0, xI.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, xI.jsx)(jI.c, {
          children: aI("newPlayerDeal:title")
        }), (0, xI.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: aI("newPlayerDeal:samePrice")
        }), (0, xI.jsx)(iI.e, {
          className: "NewPlayerDealClockBig",
          endsAt: TI.endsAt,
          children: (0, xI.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: aI("newPlayerDeal:limit")
          })
        }), (0, xI.jsx)(iI.h, {
          view: TI,
          needsLogin: GI,
          busy: SI,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: II => {
            HI((() => {
              uI(TI, II)
            }))
          }
        }), (0, xI.jsx)(QI.d, {
          notice: fI,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, xI.jsx)(ZI.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            HI((() => {
              eI(!0)
            }))
          },
          children: aI("newPlayerDeal:noThanks")
        })]
      })
    }

    function rI(II) {
      let {
        arm: LI,
        children: eI
      } = II;
      return (0, AI.useEffect)((() => {
        (0, OI.L)(!0)
      }), []), (0, OI.U)(LI, "popup"), eI
    }

    function RI(II) {
      let LI = null;
      const eI = {
        current: 1 / 0
      };
      let AI = () => {};
      CI.NotificationProvider.showCustomPopup({
        body: XI => (AI = XI, (0, xI.jsx)(rI, {
          arm: II.arm,
          children: (0, xI.jsx)(YI, {
            shownView: II,
            close: II => {
              LI ??= II, XI()
            },
            shownAt: eI
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, VI.l)(eI.current, performance.now()) || AI()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((eI => {
        (0, OI.L)(!1), !1 !== LI && "notificationTornDown" !== eI && (0, OI.E)("new_player_deal.close", (0, VI.d)(II.arm, "popup"))
      }))
    }
    const qI = 2500,
      tI = 6e4;
    const gI = 500,
      PI = 6e4;

    function bI(II) {
      const LI = Date.now() + PI;
      return new Promise((eI => {
        const AI = () => {
          II() ? (0, FI.f)() || CI.NotificationProvider.hasPopup() || (0, WI.o)() || (0, OI.s)() || (0, cI.z)() ? Date.now() > LI ? eI(!1) : setTimeout(AI, gI) : eI(!0) : eI(!1)
        };
        AI()
      }))
    }
    const kI = "newPlayerDealPointerDeferred_";
    let oI = !1,
      IL = null;

    function LL(II, LI) {
      var eI;
      return (null === (eI = IL) || void 0 === eI ? void 0 : eI.accountId) === LI && IL.shownCount === II.shownCount
    }

    function eL(II, LI, eI) {
      return !!LL(LI, eI) && (IL = null, (0, OI.y)(eI), RI(II), !0)
    }
    async function AL(II, LI, eI, AI) {
      if (oI) return !1;
      let XI;
      oI = !0;
      try {
        XI = await async function(II) {
          const {
            newPlayerDeal: LI,
            counted: eI
          } = await (0, dI.postJsonWithMetricsCookiesAndJsonResponse)(`${zI.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: II
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: LI,
            counted: !0 === eI
          }
        }(LI.shownCount)
      } catch (aI) {
        return console.error("New player deal: counting a showing of its popup failed", aI), !1
      } finally {
        oI = !1
      }
      return (0, OI.N)(eI, XI.newPlayerDeal), XI.counted && null !== XI.newPlayerDeal && (IL = {
        accountId: AI,
        shownCount: XI.newPlayerDeal.shownCount
      }, (0, UI.k)() && eL(II, XI.newPlayerDeal, AI)), !0
    }
    let XL = null;

    function aL(II, LI, eI, aI, KI) {
      var SI;
      const {
        gameState: fI
      } = (0, vI.n)(["gameState"]), HI = (0, UI.d)(fI, (0, XI.r)().pathname), {
        pointing: cI
      } = (0, sI.k)(), JI = (0, AI.useRef)(cI);
      JI.current = cI;
      const BI = (0, AI.useRef)(II);
      BI.current = II;
      const hI = (0, AI.useRef)(LI);
      hI.current = LI;
      const zI = (0, AI.useRef)(eI);
      zI.current = eI;
      const [dI, CI] = (0, AI.useState)(null), WI = (0, AI.useRef)(0), FI = (0, AI.useRef)(0), lI = (0, AI.useRef)(!1), nI = (0, AI.useCallback)((II => {
        "open" === function(II) {
          const LI = II ? (0, mI.getVisitSessionId)() : (0, mI.peekVisitSessionId)(),
            eI = null !== LI && LI === XL ? "return" : "open";
          return XL = LI, eI
        }(II) && (lI.current = !0), WI.current++, CI({
          seq: WI.current,
          kind: lI.current ? "open" : "return"
        })
      }), []);
      (0, AI.useEffect)((() => {
        if (!HI) return void CI(null);
        nI(!0);
        const II = () => {
          "visible" === document.visibilityState && nI(!0)
        };
        return document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        }
      }), [HI, nI]);
      const DI = null !== (SI = null === II || void 0 === II ? void 0 : II.endsAt) && void 0 !== SI ? SI : null;
      (0, AI.useEffect)((() => {
        if (!HI || null === DI) return;
        const II = GI(DI) - Date.now();
        if (II <= 0 || II > pI.e) return;
        const LI = setTimeout((() => {
          nI(!1)
        }), II);
        return () => {
          clearTimeout(LI)
        }
      }), [HI, DI, nI]);
      const OI = null !== II && null !== aI && null === KI;
      (0, AI.useEffect)((() => {
        if (null === dI || !OI || FI.current >= dI.seq) return;
        const II = () => WI.current === dI.seq && (0, UI.k)(),
          LI = setTimeout((() => {
            const LI = BI.current,
              eI = hI.current;
            if (null === LI || null === eI || !II()) return;
            FI.current = dI.seq;
            const AI = Date.now(),
              XI = LL(eI, aI);
            if (!(XI || yI(eI, {
                arrival: dI.kind,
                now: AI,
                endsAt: LI.endsAt,
                playedOnDevice: wI.g.getItem(TI.oc) > 0
              }))) return void(lI.current = !1);
            const KI = uI(eI, AI, LI.endsAt);
            bI(II).then((async II => {
              const LI = BI.current;
              II && null !== LI && hI.current === eI && (!JI.current || KI || function(II, LI) {
                return wI.g.getItem(kI + II) === LI
              }(aI, eI.shownCount) ? XI ? eL(LI, eI, aI) && (lI.current = !1) : await AL(LI, eI, zI.current, aI) && (lI.current = !1) : function(II, LI) {
                wI.g.setItem(kI + II, LI)
              }(aI, eI.shownCount))
            }))
          }), qI);
        return () => {
          clearTimeout(LI)
        }
      }), [dI, OI, aI])
    }

    function KL() {
      const {
        userContext: II
      } = (0, nI.d)(), LI = (0, JI.usePurchasesAllowed)(), [eI, XI] = (0, AI.useState)(MI.h);
      (0, AI.useEffect)((() => (XI((0, MI.h)()), (0, MI.l)(XI))), []);
      const KI = (0, OI.b)(II);
      ! function(II, LI, eI) {
        const [XI, KI] = (0, AI.useState)(0);
        (0, AI.useEffect)((() => {
          if (!LI || null === II) return;
          if (null !== eI) return void(0, OI.I)(II, (0, MI.e)());
          if (null !== (0, OI.f)(II)) return;
          let AI, XI = !1;
          return (0, hI.getBillingClient)().getOfferings(aI).then((LI => {
            let {
              offering: eI
            } = LI;
            (0, OI.I)(II, null === eI ? [] : eI.packages.filter(BI.h))
          }), (II => {
            console.error("New player deal: loading its prices failed", II), XI || (AI = setTimeout((() => {
              KI((II => II + 1))
            }), tI))
          })), () => {
            XI = !0, clearTimeout(AI)
          }
        }), [II, LI, eI, XI])
      }(KI, null !== (0, OI.i)(II) && (LI || null !== eI), eI);
      const SI = (0, OI.R)();
      return aL(SI, (0, OI.i)(II), II, KI, eI),
        function() {
          const {
            userContext: II
          } = (0, nI.d)(), {
            gameState: LI
          } = (0, vI.n)(["gameState"]);
          (0, AI.useEffect)((() => {
            if ("landingPage" !== LI || !II.isLoggedIn()) return;
            const eI = (0, OI.d)(II),
              AI = (0, lI.E)((II => eI.includes(II.item)));
            null !== AI && ((0, HI.reportAnalyticsClick)({
              id: "store.login_resume",
              value: AI.item
            }), (0, lI.r)({
              mode: "self",
              source: "loginResume",
              highlight: AI.item
            }))
          }), [II, LI])
        }(),
        function(II, LI, eI) {
          const XI = (0, AI.useRef)(null);
          (0, AI.useEffect)((() => {
            if (null === eI || null === II || null === LI || XI.current === eI) return;
            XI.current = eI;
            const AI = II.packs[0].pack;
            switch (eI.show) {
              case "popup":
                (0, OI.y)(LI), RI(II);
                break;
              case "store":
                (0, lI.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, lI.r)({
                  mode: "self",
                  source: "loginResume",
                  highlight: AI.packageId
                });
                break;
              case "bought":
                (0, lI.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, OI.w)(LI), (0, EI.e)(AI.gems);
                break;
              case "gift":
                (0, lI.r)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, DI.f)()
            }
          }), [eI, II, LI])
        }(SI, KI, eI), null
    }
  },
  39327: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      h: () => BI
    });
    eI(39333);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1533),
      fI = eI(1853),
      GI = eI(4546),
      uI = eI(1771),
      yI = eI(4089),
      TI = eI(4917),
      HI = eI(3143),
      vI = eI(1336);

    function cI(II) {
      let {
        endsAt: LI,
        className: eI,
        children: AI
      } = II;
      return (0, vI.jsxs)(SI.b, {
        level: 2,
        as: "span",
        className: aI()("NewPlayerDealClock", eI),
        children: [(0, vI.jsx)(uI.d, {
          name: "hourglass"
        }), (0, vI.jsx)(GI.d, {
          toTime: LI
        }), AI]
      })
    }

    function JI(II) {
      let {
        offered: LI,
        needsLogin: eI,
        busy: AI,
        highlight: XI,
        lit: GI,
        onBuy: uI
      } = II;
      const {
        t: cI
      } = (0, KI.C)(), {
        pack: JI
      } = LI, BI = (0, TI.g)(LI.package), hI = cI("newPlayerDeal:split", {
        usual: JI.usualGems.toLocaleString(),
        bonus: (JI.gems - JI.usualGems).toLocaleString()
      });
      return (0, vI.jsxs)(SI.b, {
        level: 2,
        className: aI()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: XI
        }),
        children: [(0, vI.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [GI && (0, vI.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, vI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, vI.jsx)("img", {
            src: HI.c[LI.tier],
            alt: "",
            draggable: !1
          }), (0, vI.jsx)(SI.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: cI("newPlayerDeal:tag")
          })]
        }), (0, vI.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, vI.jsx)(yI.k, {
            className: "NewPlayerDealPackAmount",
            amount: JI.gems
          }), GI && (0, vI.jsx)(SI.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: hI
          }), !GI && (0, vI.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: hI
          })]
        }), (0, vI.jsx)(fI.k, {
          className: "NewPlayerDealBuy",
          loading: AI,
          onClick: uI,
          ariaLabel: cI("newPlayerDeal:buyLabel", {
            amount: JI.gems.toLocaleString(),
            price: BI
          }),
          children: cI(eI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: BI
          })
        })]
      })
    }

    function BI(II) {
      let {
        view: LI,
        needsLogin: eI,
        busy: XI,
        highlight: fI,
        lit: GI = !1,
        limitBelow: uI = !0,
        onBuy: yI
      } = II;
      const {
        t: TI
      } = (0, KI.C)();
      return (0, vI.jsxs)("div", {
        className: aI()("NewPlayerDealPacks", LI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [LI.packs.map(((II, LI) => (0, vI.jsxs)(AI.Fragment, {
          children: [LI > 0 && (0, vI.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, vI.jsx)("i", {})
          }), (0, vI.jsx)(JI, {
            offered: II,
            needsLogin: eI,
            busy: XI,
            highlight: fI === II.pack.packageId,
            lit: GI,
            onBuy: () => {
              yI(II)
            }
          })]
        }, II.pack.packageId))), uI && (0, vI.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, vI.jsx)(SI.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: TI("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39336: (II, LI, eI) => {
    eI.d(LI, {
      e: () => WI,
      i: () => lI,
      k: () => sI
    });
    eI(39333);
    var AI = eI(4616),
      XI = eI(1887),
      aI = eI(4605),
      KI = eI(4665),
      SI = eI(4753),
      fI = eI(4734),
      GI = eI(4640),
      uI = eI(1438),
      yI = eI(1736),
      TI = eI(1367),
      HI = eI(1853),
      vI = eI(1771),
      cI = eI(4089),
      JI = eI(4558),
      BI = eI(4680),
      hI = eI(4518),
      pI = eI(4525),
      zI = eI(4530),
      dI = eI(1336);
    const CI = new SI.e(GI.getBillingClient, GI.addPurchaseRecordListener);

    function wI(II, LI) {
      return (null === II || !(0, hI.p)(II)) && ((0, XI.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${LI.pack.packageId}`
      }), null !== II && (0, hI.w)(II), (0, BI.x)() || WI(LI.pack.gems), !0)
    }
    const mI = "newPlayerDeal";

    function UI(II, LI) {
      const eI = II.packs[LI];
      return void 0 === eI ? null : {
        pkg: eI.package,
        hostInput: (0, fI.c)(mI, null)
      }
    }

    function sI(II, LI) {
      const eI = null === (0, pI.h)() && !LI;
      (0, fI.k)(eI ? UI(II, 0) : null), (0, fI.k)(eI ? UI(II, 1) : null)
    }

    function WI(II) {
      yI.NotificationProvider.showCustomPopup({
        body: LI => (0, dI.jsx)(FI, {
          gems: II,
          close: LI
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function FI(II) {
      let {
        gems: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, uI.C)();
      return (0, dI.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, dI.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, dI.jsx)(vI.d, {
            name: "circle-check"
          }), (0, dI.jsx)(cI.k, {
            amount: LI
          }), (0, dI.jsx)("span", {
            children: AI("newPlayerDeal:added")
          })]
        }), (0, dI.jsx)(HI.k, {
          className: "NewPlayerDealAddedOk",
          onClick: eI,
          children: AI("general:ok")
        })]
      })
    }

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: eI
      } = (0, TI.d)(), XI = (II, eI) => {
        LI(), (0, aI.d)(II, eI, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: SI,
        notice: fI,
        buy: uI
      } = (0, KI.b)(XI), yI = (0, GI.usePageBillingEligible)(eI), HI = (0, pI.h)(), vI = null === HI ? !yI : HI.guest && !eI.isLoggedIn();
      return {
        purchaseUnderWay: SI,
        notice: fI,
        needsLogin: vI,
        buyPack: function(LI, aI) {
          (0, hI.E)("new_player_deal.buy", (0, zI.d)(LI.arm, II, aI.pack.packageId)), null === HI ? uI(function(II) {
            return {
              sku: II.pack.packageId,
              tier: II.tier,
              amount: II.pack.gems,
              bonusPercent: 0,
              package: II.package
            }
          }(aI), null, mI, {
            followPending: !1
          }).then((II => {
            ! function(II, LI, eI) {
              const XI = (0, hI.b)(LI);
              switch (II.kind) {
                case "completed":
                  wI(XI, eI);
                  break;
                case "pending":
                case "blocked":
                  CI.followForPage(II.intentId, (() => {
                    JI.premiumCurrencyWalletStore.refresh(), wI(XI, eI)
                  }));
                  break;
                case "unknownPackage":
                  (0, hI.N)(LI, null);
                  break;
                case "failed":
                  II.errorKey === AI.f.newPlayerDealUnavailable && (0, hI.N)(LI, null)
              }
            }(II, eI, aI)
          })) : vI ? XI(aI.pack.packageId, null) : wI((0, hI.b)(eI), aI) && (0, BI.x)() && (0, BI.L)({
            amount: aI.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: aI.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39333: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);