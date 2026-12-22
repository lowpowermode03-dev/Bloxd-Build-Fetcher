export const id = 173;
export const ids = [173];
export const modules = {
  54963: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      onCreatorPurchaseGameMessage: () => sL
    });
    var EF = yF(2639),
      VF = yF(42255),
      UF = yF(1789),
      ZF = yF(1965),
      pF = yF(4877),
      uF = yF(3234),
      HF = yF(5660);
    yF(4683);
    var NF = yF(1469),
      rF = yF(4648),
      AF = yF(4183),
      CF = yF(70),
      JF = yF(1302),
      GF = yF.n(JF),
      eF = yF(1936);
    class bF {
      constructor(FF, LF) {
        this.delayMs = FF, this.now = LF, this.readyAt = null, this.pressStartedAt = null
      }
      open() {
        this.readyAt = this.now() + this.delayMs
      }
      isReady() {
        return null !== this.readyAt && this.now() >= this.readyAt
      }
      pressStarted() {
        this.pressStartedAt = this.now()
      }
      takeClick() {
        const FF = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === FF || FF >= this.readyAt)
      }
    }

    function vF(FF) {
      const [LF, yF] = (0, CF.useState)(!1);
      return (0, CF.useEffect)((() => {
        FF.open();
        const LF = setTimeout((() => {
          yF(!0)
        }), FF.delayMs);
        return () => {
          clearTimeout(LF)
        }
      }), [FF]), {
        ready: LF,
        wrapperProps: {
          "data-pad-arming": LF ? void 0 : "",
          onPointerDownCapture: () => {
            FF.pressStarted()
          },
          onKeyDownCapture: LF => {
            if ("Enter" === LF.key || " " === LF.key) return LF.repeat || !FF.isReady() ? (LF.preventDefault(), void LF.stopPropagation()) : void FF.pressStarted()
          }
        }
      }
    }
    var QF = yF(1343);
    const MF = 3e3;

    function wF(FF) {
      let {
        disabled: LF = !1,
        loading: yF = !1,
        onBuy: EF,
        analyticsClick: VF,
        children: UF
      } = FF;
      const [pF] = (0, CF.useState)((() => new bF(MF, (() => performance.now())))), {
        ready: uF,
        wrapperProps: HF
      } = vF(pF);
      return (0, QF.jsxs)("div", {
        className: GF()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !uF
        }),
        ...HF,
        children: [(0, QF.jsx)(eF.i, {
          disabled: LF,
          loading: yF,
          padDefaultFocus: !0,
          onClick: () => {
            pF.takeClick() && null === document.pointerLockElement && (VF && (0, ZF.reportAnalyticsClick)(VF), EF())
          },
          children: UF
        }), (0, QF.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${MF}ms`
          }
        })]
      })
    }
    var aF = yF(4711),
      RF = yF(4836),
      qF = yF(4978),
      gF = yF(4999),
      fF = yF(2950),
      tF = yF(9670),
      XF = yF(1583),
      kF = yF(1824),
      PF = yF(2783),
      nF = yF(1945);

    function IF(FF) {
      let {
        title: LF,
        aside: yF
      } = FF;
      return (0, QF.jsxs)(XF.e, {
        className: "CreatorPurchaseHeader",
        children: [(0, QF.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: LF
        }), yF]
      })
    }

    function DF(FF) {
      let {
        kind: LF
      } = FF;
      const {
        t: yF
      } = (0, NF.H)();
      return (0, QF.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, QF.jsx)("div", {
          children: yF("creatorPurchase:testFree")
        }), "membership" === LF && (0, QF.jsx)("div", {
          children: yF("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function WF(FF) {
      let {
        icon: LF,
        className: yF
      } = FF;
      return (0, QF.jsxs)("div", {
        className: yF,
        children: [(0, tF.m)(LF) && (0, QF.jsx)(kF.b, {
          name: LF
        }), !(0, tF.m)(LF) && (0, QF.jsx)(PF.d, {
          itemName: LF,
          amount: 0
        })]
      })
    }

    function KF(FF) {
      let {
        prompt: LF,
        price: yF
      } = FF;
      return (0, QF.jsxs)("div", {
        className: GF()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(yF)
        }),
        children: [(0, QF.jsx)(WF, {
          icon: LF.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, QF.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, QF.jsx)("b", {
            children: LF.name
          }), "" !== LF.description && (0, QF.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: LF.description
          })]
        }), yF]
      })
    }

    function cF(FF) {
      let {
        hint: LF,
        label: yF
      } = FF;
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: LF
        }), (0, QF.jsx)(eF.i, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: yF
        })]
      })
    }

    function mF(FF) {
      let {
        messageKey: LF,
        onRetry: yF
      } = FF;
      return (0, QF.jsx)(gF.f, {
        messageKey: LF,
        retry: yF,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function hF() {
      return (0, QF.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, QF.jsx)(nF.c, {})
      })
    }

    function zF(FF) {
      let {
        ending: {
          messageKey: LF,
          tone: yF
        },
        item: EF
      } = FF;
      const {
        t: VF
      } = (0, NF.H)();
      return (0, QF.jsx)("div", {
        className: GF()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === yF
        }),
        children: VF(LF, {
          item: EF
        })
      })
    }

    function BF(FF) {
      var LF;
      let {
        shortBy: yF,
        source: EF,
        onPaid: VF,
        onLogIn: UF,
        onOpenStore: ZF
      } = FF;
      const {
        t: pF
      } = (0, NF.H)(), {
        bundles: uF,
        loadFailed: HF,
        retry: rF,
        purchaseUnderWay: JF,
        notice: eF,
        buyBundle: bF
      } = (0, aF.d)(UF), [vF, MF] = (0, CF.useState)(null), tF = (0, QF.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: pF("creatorPurchase:shortBy", {
          amount: yF.toLocaleString()
        })
      });
      if (HF) return (0, QF.jsxs)(QF.Fragment, {
        children: [tF, (0, QF.jsx)(mF, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: rF
        })]
      });
      if (!uF) return (0, QF.jsxs)(QF.Fragment, {
        children: [tF, (0, QF.jsx)(hF, {})]
      });
      const {
        suggested: XF,
        covers: kF
      } = (0, RF.d)(uF, yF), PF = null !== (LF = XF.find((FF => FF.sku === vF))) && void 0 !== LF ? LF : XF[0], nF = PF.amount - yF, IF = kF ? PF === XF[0] ? "covers" : "upsell" : "short";
      return (0, QF.jsxs)(QF.Fragment, {
        children: [tF, (0, QF.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: XF.map((FF => {
            const LF = FF === PF;
            return (0, QF.jsxs)("button", {
              type: "button",
              className: GF()("CreatorPurchaseBundle", {
                Selected: LF
              }),
              "aria-pressed": LF,
              disabled: JF,
              onClick: () => {
                MF(FF.sku)
              },
              children: [(0, QF.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, QF.jsx)(AF.j, {
                  amount: FF.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), kF && FF !== XF[0] && (0, QF.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: pF("creatorPurchase:recommended")
                })]
              }), (0, QF.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, qF.g)(FF.package)
              })]
            }, FF.sku)
          }))
        }), kF && nF > 0 && (0, QF.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: pF("creatorPurchase:leftOver", {
            amount: nF.toLocaleString()
          })
        }), !kF && (0, QF.jsx)(fF.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: ZF,
          children: pF("creatorPurchase:getMoreGems")
        }), (0, QF.jsx)(gF.e, {
          notice: eF,
          className: "CreatorPurchaseNotice"
        }), (0, QF.jsx)(wF, {
          loading: JF,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${PF.sku}:${IF}`
          },
          onBuy: () => {
            !async function(FF) {
              const LF = await bF(FF, EF);
              kF && "completed" === LF.kind && VF()
            }(PF)
          },
          children: pF("general:buy")
        })]
      })
    }
    var oF = yF(2992),
      sF = yF(39385);

    function SF(FF) {
      let {
        prompt: LF,
        buy: yF,
        store: EF,
        data: VF,
        spendable: UF,
        shortOutcome: ZF,
        endings: pF,
        gaveUp: uF,
        onShort: HF
      } = FF;
      const NF = (0, oF.c)(),
        [rF, AF] = (0, CF.useState)({
          kind: "choose"
        }),
        JF = (0, CF.useCallback)((() => {
          (async () => {
            let FF;
            AF({
              kind: "buying"
            });
            try {
              FF = await yF(LF.price)
            } catch (VF) {
              console.error("Creator purchase: sending failed", LF.sku, VF), FF = "failed"
            }
            if ("purchased" !== FF) {
              if (NF.current) FF === ZF ? (await HF(), NF.current && AF({
                kind: "choose"
              })) : AF({
                kind: "ended",
                ending: pF[FF]
              })
            } else LF.isTest || EF.refresh()
          })()
        }), [yF, pF, NF, HF, LF.isTest, LF.price, LF.sku, ZF, EF]);
      (0, sF.c)({
        waiting: "awaiting" === rF.kind,
        store: EF,
        data: VF,
        arrived: FF => null !== FF && UF(FF) >= LF.price,
        onArrived: JF,
        onGaveUp: () => {
          AF({
            kind: "ended",
            ending: uF
          })
        }
      });
      const GF = (0, CF.useCallback)((() => {
        AF((FF => "choose" === FF.kind ? {
          kind: "awaiting"
        } : FF))
      }), []);
      return {
        step: rF,
        purchase: JF,
        onPaid: GF
      }
    }

    function lF(FF) {
      let {
        skip: LF = !1,
        watch: yF
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EF = (0, oF.c)(),
        [VF, UF] = (0, CF.useState)(!LF),
        ZF = (0, CF.useCallback)((async () => {
          UF(!0), await FF.refresh(), EF.current && UF(!1)
        }), [EF, FF]);
      return (0, CF.useEffect)((() => {
        LF || ZF()
      }), [ZF, LF]), (0, CF.useEffect)((() => LF || null === yF || void 0 === yF ? void 0 : yF()), [LF, yF]), {
        reading: VF,
        read: ZF
      }
    }
    const OF = {
        priceChanged: {
          messageKey: "creatorPurchase:priceChanged",
          tone: "failed"
        },
        unavailable: {
          messageKey: "creatorPurchase:notForSale",
          tone: "failed"
        },
        failed: {
          messageKey: "creatorPurchase:failed",
          tone: "failed"
        }
      },
      jF = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function YF() {
      return rF.premiumCurrencyWalletStore.refresh()
    }

    function xF(FF) {
      var LF, yF;
      let {
        prompt: EF,
        buy: VF,
        onLogIn: UF,
        onOpenStore: ZF
      } = FF;
      const {
        t: pF
      } = (0, NF.H)(), uF = (0, rF.usePremiumCurrencyWalletState)(), HF = null !== (LF = null === (yF = uF.data) || void 0 === yF ? void 0 : yF.balance) && void 0 !== LF ? LF : null, CF = lF(rF.premiumCurrencyWalletStore, {
        skip: EF.isTest
      }), {
        step: JF,
        purchase: GF,
        onPaid: eF
      } = SF({
        prompt: EF,
        buy: VF,
        store: rF.premiumCurrencyWalletStore,
        data: uF.data,
        spendable: FF => FF.balance,
        shortOutcome: "notEnough",
        endings: OF,
        gaveUp: jF,
        onShort: YF
      }), bF = EF.isTest || null === HF ? 0 : EF.price - HF, vF = null === HF && !EF.isTest, MF = "choose" === JF.kind && vF && uF.failed && !CF.reading, aF = EF.name, RF = "choose" === JF.kind && bF <= 0 && !MF, qF = ("choose" === JF.kind || "awaiting" === JF.kind) && !RF;
      return (0, QF.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, QF.jsx)(IF, {
          title: pF("creatorPurchase:title", {
            item: aF
          }),
          aside: !EF.isTest && !MF && (0, QF.jsx)(AF.j, {
            amount: HF,
            className: "CreatorPurchaseBalance",
            children: (0, QF.jsx)("span", {
              children: pF("creatorPurchase:owned")
            })
          })
        }), (0, QF.jsx)(KF, {
          prompt: EF,
          price: qF && (0, QF.jsx)(AF.j, {
            amount: EF.price,
            className: "CreatorPurchasePrice"
          })
        }), EF.isTest && (0, QF.jsx)(DF, {
          kind: "product"
        }), MF && (0, QF.jsx)(mF, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            CF.read()
          }
        }), "choose" === JF.kind && bF > 0 && (0, QF.jsx)(BF, {
          shortBy: bF,
          source: (gF = EF.sku, `creatorProduct:${gF}`),
          onPaid: eF,
          onLogIn: UF,
          onOpenStore: ZF
        }), RF && (0, QF.jsx)(wF, {
          disabled: vF,
          loading: vF,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: EF.sku
          },
          onBuy: GF,
          children: (0, QF.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [pF("general:buy"), (0, QF.jsx)("span", {
              children: "\xb7"
            }), (0, QF.jsx)(AF.j, {
              amount: EF.price
            })]
          })
        }, vF ? "awaitingBalance" : "ready"), ("awaiting" === JF.kind || "buying" === JF.kind) && (0, QF.jsx)(cF, {
          hint: "awaiting" === JF.kind ? pF("creatorPurchase:awaitingGems") : pF("creatorPurchase:buying", {
            item: aF
          }),
          label: pF("general:buy")
        }), "ended" === JF.kind && (0, QF.jsx)(zF, {
          ending: JF.ending,
          item: aF
        })]
      });
      var gF
    }
    var TF = yF(2749),
      iF = yF(9951),
      dF = yF(4656),
      FL = yF(5719),
      LL = yF(10004),
      yL = yF(2753),
      EL = yF(2718),
      VL = yF(3187),
      UL = yF(10028),
      ZL = yF(439),
      pL = yF(5062),
      uL = yF(5081),
      HL = yF(9953),
      NL = yF(9964),
      rL = yF(9972),
      AL = yF(4129),
      CL = yF(5312),
      JL = yF(5055);

    function GL(FF) {
      let {
        item: LF,
        coresNeeded: yF,
        sku: EF,
        upgrading: VF,
        heldPlan: UF,
        noPlan: ZF,
        tooFewSold: pF,
        onPaid: uF,
        onLogIn: HF
      } = FF;
      const {
        t: rF
      } = (0, NF.H)(), {
        plans: AF,
        loadFailed: CF,
        retry: JF,
        purchaseUnderWay: GF,
        subscribeHeld: eF,
        notice: bF,
        subscribePlan: vF,
        changePlan: MF
      } = (0, NL.c)(HF, {
        inPopup: !0
      }), aF = (0, rL.e)(HL.h, null !== UF), RF = null !== aF.subscription && aF.subscription.info.currentPeriodEnd <= Date.now();
      if (CF) return (0, QF.jsx)(mF, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: JF
      });
      if (null === AF || aF.loading) return (0, QF.jsx)(hF, {});
      if (null !== UF && RF) return UF;
      const qF = null === VF ? (0, HL.k)(AF, yF) : (0, HL.k)((0, HL.c)(AF, VF.from.levels), VF.cores);
      if (null === qF) return 0 === AF.length ? ZF : pF;
      const fF = (0, pL.f)(rF, qF.pkg, "long"),
        tF = 1 === yF;
      let XF = "creatorPurchase:planNeedsBigger";
      return null !== VF ? XF = tF ? "creatorPurchase:planUpgrade_one" : "creatorPurchase:planUpgrade_other" : qF.cores === yF && (XF = tF ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rF(XF, {
            item: LF,
            count: yF,
            cores: qF.cores,
            price: fF,
            lock: (0, ZL._)(TF.e)
          })
        }), null !== VF && (0, QF.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rF("memberCores:upgradeStartsToday")
        }), (0, QF.jsx)(gF.e, {
          notice: bF,
          className: "CreatorPurchaseNotice"
        }), (null === bF || void 0 === bF ? void 0 : bF.offersRestore) && (0, QF.jsx)(CL.c, {}), (0, QF.jsx)(wF, {
          disabled: eF,
          loading: GF,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${EF}:${qF.cores}`
          },
          onBuy: () => {
            !async function() {
              const FF = function(FF) {
                  return `creatorMembership:${FF}`
                }(EF),
                LF = await (null === VF ? vF(qF, FF) : MF(VF.from, qF, FF));
              "completed" === (null === LF || void 0 === LF ? void 0 : LF.kind) && uF()
            }()
          },
          children: rF(null === VF ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, JL.d)() && (0, QF.jsx)(JL.b, {
          pkg: qF.pkg
        })]
      })
    }

    function eL(FF) {
      var LF, yF;
      let {
        cores: EF,
        appStorePlanChange: VF,
        tooFewSold: UF,
        ...ZF
      } = FF;
      const pF = (0, rL.e)(HL.h, !0),
        uF = (0, NL.h)(pF),
        HF = null !== (LF = null === (yF = pF.subscription) || void 0 === yF ? void 0 : yF.storePage) && void 0 !== LF ? LF : null;
      if (pF.loading) return (0, QF.jsx)(hF, {});
      if (pF.loadFailed && !pF.loaded) return (0, QF.jsx)(mF, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: pF.reload
      });
      if (null === uF) {
        const FF = VF && (0, JL.d)() && "appStore" === (null === HF || void 0 === HF ? void 0 : HF.store) ? HF.url : null;
        return null === FF ? ZF.noPlan : (0, QF.jsx)(bL, {
          url: FF,
          cores: EF,
          sku: ZF.sku,
          tooFewSold: UF
        })
      }
      return (0, QF.jsx)(GL, {
        ...ZF,
        upgrading: {
          from: uF,
          cores: EF
        },
        heldPlan: null,
        tooFewSold: ZF.noPlan
      })
    }

    function bL(FF) {
      let {
        url: LF,
        cores: yF,
        sku: EF,
        tooFewSold: VF
      } = FF;
      const {
        t: UF
      } = (0, NF.H)(), {
        plans: ZF,
        loadFailed: uF,
        retry: HF
      } = (0, NL.c)(pF.e, {
        inPopup: !0
      });
      return uF ? (0, QF.jsx)(mF, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: HF
      }) : null === ZF ? (0, QF.jsx)(hF, {}) : null === (0, HL.k)(ZF, yF) ? VF : (0, QF.jsx)(eF.R, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: EF
        },
        onClick: () => {
          (0, AL.h)(LF).catch((() => {}))
        },
        children: UF("memberCores:changePlanInStore", {
          store: uL.m.appStore
        })
      })
    }
    var vL = yF(9986);
    const QL = {
      more: {
        one: "creatorPurchase:shortByCores_one",
        other: "creatorPurchase:shortByCores_other"
      },
      free: {
        one: "creatorPurchase:shortByFreeCores_one",
        other: "creatorPurchase:shortByFreeCores_other"
      },
      freeHint: {
        one: "creatorPurchase:freeCoresHint_one",
        other: "creatorPurchase:freeCoresHint_other"
      },
      freeFrom: {
        one: "creatorPurchase:coresFreeFrom_one",
        other: "creatorPurchase:coresFreeFrom_other"
      }
    };

    function ML(FF) {
      let {
        shortfall: LF,
        plural: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, NF.H)(), UF = QL.freeFrom[yF];
      return (0, QF.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: EF(UF, {
          memberships: (0, UL.d)(VF.code, UF, LF.toEnd),
          date: (0, LL.c)(VF.code, UF, LF.until)
        })
      })
    }

    function wL(FF) {
      let {
        shortfall: LF,
        price: yF,
        item: EF,
        sku: VF,
        onOpenMemberCores: UF,
        onPaid: ZF,
        onLogIn: pF
      } = FF;
      const {
        t: uF
      } = (0, NF.H)(), HF = (0, EL.useMemberCorePlansSold)(), rF = 1 === LF.shortBy ? "one" : "other", AF = QL["ownTooFew" === LF.kind ? "more" : "free"][rF], CF = (0, QF.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: uF(AF, {
          count: LF.shortBy
        })
      }), JF = (0, QF.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: uF("creatorPurchase:coresNotSoldHere")
      }), GF = HF && (0, vL.g)(LF), bF = FF => (0, QF.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: uF("creatorPurchase:noPlanGivesCores", {
          cores: String(FF)
        })
      }), vF = (0, QF.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: uF("creatorPurchase:coresRanOutHint")
      }), MF = HF && LF.upgradeTo <= yL.C[yL.C.length - 1], wF = (0, QF.jsx)(eF.R, {
        className: "CreatorPurchaseMemberCores",
        href: VL.i,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: VF
        },
        onClick: UF,
        children: uF("memberCores:title")
      }), aF = HF && "ownTooFew" === LF.kind && !GF, RF = (0, QF.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: uF("creatorPurchase:planCantGrow")
      }), qF = (0, QF.jsxs)(QF.Fragment, {
        children: [!EL.memberCoreUpgradesOffered && RF, wF]
      });
      return (0, vL.o)(LF, HF) ? (0, QF.jsx)(GL, {
        item: EF,
        coresNeeded: yF,
        sku: VF,
        upgrading: null,
        heldPlan: (0, QF.jsxs)(QF.Fragment, {
          children: [CF, vF, wF]
        }),
        noPlan: (0, QF.jsxs)(QF.Fragment, {
          children: [CF, JF]
        }),
        tooFewSold: (0, QF.jsxs)(QF.Fragment, {
          children: [CF, bF(yF)]
        }),
        onPaid: ZF,
        onLogIn: pF
      }) : (0, QF.jsxs)(QF.Fragment, {
        children: [CF, "ownTooFew" === LF.kind && !HF && JF, "locked" === LF.kind && (0, QF.jsx)(ML, {
          shortfall: LF,
          plural: rF
        }), "freeable" === LF.kind && (0, QF.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: uF(QL.freeHint[rF])
        }), GF && vF, ("freeable" === LF.kind || "locked" === LF.kind || GF || aF && !MF) && wF, MF && (0, QF.jsx)(eL, {
          cores: LF.upgradeTo,
          item: EF,
          coresNeeded: yF,
          sku: VF,
          noPlan: aF ? qF : null,
          appStorePlanChange: aF,
          tooFewSold: (0, QF.jsxs)(QF.Fragment, {
            children: [bF(LF.upgradeTo), wF]
          }),
          onPaid: ZF,
          onLogIn: pF
        })]
      })
    }
    const aL = {
        alreadyMember: {
          messageKey: "creatorPurchase:alreadyMember",
          tone: "info"
        },
        priceChanged: {
          messageKey: "creatorPurchase:membershipPriceChanged",
          tone: "failed"
        },
        unavailable: {
          messageKey: "creatorPurchase:membershipUnavailable",
          tone: "failed"
        },
        failed: {
          messageKey: "creatorPurchase:joinFailed",
          tone: "failed"
        }
      },
      RL = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      qL = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function gL() {
      return iF.c.refetchWhileShown()
    }

    function fL(FF) {
      let {
        price: LF,
        item: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, NF.H)(), UF = (0, FL.b)(6e4), ZF = 1 === LF ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, QF.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: EF(ZF, {
          count: LF,
          item: yF,
          date: (0, LL.c)(VF.code, ZF, UF + TF.e)
        })
      })
    }

    function tL(FF) {
      return FF.prompt.isTest || TF.f ? (0, QF.jsx)(kL, {
        ...FF
      }) : (0, QF.jsx)(XL, {
        prompt: FF.prompt
      })
    }

    function XL(FF) {
      let {
        prompt: LF
      } = FF;
      const {
        t: yF
      } = (0, NF.H)();
      return (0, QF.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, QF.jsx)(IF, {
          title: yF("creatorPurchase:titleJoin", {
            item: LF.name
          }),
          aside: null
        }), (0, QF.jsx)(KF, {
          prompt: LF,
          price: !1
        }), (0, QF.jsx)(zF, {
          ending: qL,
          item: LF.name
        })]
      })
    }

    function kL(FF) {
      var LF;
      let {
        prompt: yF,
        buy: EF,
        onOpenMemberCores: VF,
        onLogIn: UF
      } = FF;
      const {
        t: ZF
      } = (0, NF.H)(), pF = (0, dF.h)(iF.c, !1), {
        reading: uF,
        read: HF
      } = lF(iF.c, {
        skip: yF.isTest,
        watch: gL
      }), rF = (0, CF.useCallback)((() => {
        HF()
      }), [HF]), {
        step: JF,
        purchase: GF,
        onPaid: eF
      } = SF({
        prompt: yF,
        buy: EF,
        store: iF.c,
        data: pF.data,
        spendable: FF => FF.freeCores,
        shortOutcome: "notEnoughCores",
        endings: aL,
        gaveUp: RL,
        onShort: rF
      }), bF = uF || pF.failed ? null : pF.data, vF = null === bF && !yF.isTest, MF = yF.isTest || null === bF ? null : (0, vL.d)(bF, yF.price, Date.now()), aF = "choose" === JF.kind && vF && pF.failed && !uF, RF = yF.name, qF = !yF.isTest && (uF || !pF.failed) && "ended" !== JF.kind, gF = "choose" === JF.kind && null === MF && !aF, fF = ("choose" === JF.kind || "awaiting" === JF.kind) && !gF;
      return (0, QF.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, QF.jsx)(IF, {
          title: ZF("creatorPurchase:titleJoin", {
            item: RF
          }),
          aside: qF && (0, QF.jsx)(AF.e, {
            amount: null !== (LF = null === bF || void 0 === bF ? void 0 : bF.freeCores) && void 0 !== LF ? LF : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, QF.jsx)("span", {
              children: ZF("creatorPurchase:free")
            })
          })
        }), (0, QF.jsx)(KF, {
          prompt: yF,
          price: fF && (0, QF.jsx)(AF.e, {
            amount: yF.price,
            className: "CreatorPurchasePrice"
          })
        }), yF.isTest && (0, QF.jsx)(DF, {
          kind: "membership"
        }), aF && (0, QF.jsx)(mF, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            HF()
          }
        }), "choose" === JF.kind && null !== MF && (0, QF.jsx)(wL, {
          shortfall: MF,
          price: yF.price,
          item: RF,
          sku: yF.sku,
          onOpenMemberCores: VF,
          onPaid: eF,
          onLogIn: UF
        }), gF && (0, QF.jsxs)(QF.Fragment, {
          children: [!yF.isTest && (0, QF.jsx)(fL, {
            price: yF.price,
            item: RF
          }), (0, QF.jsx)(wF, {
            disabled: vF,
            loading: vF,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: yF.sku
            },
            onBuy: GF,
            children: (0, QF.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [ZF("creatorPurchase:join"), (0, QF.jsx)("span", {
                children: "\xb7"
              }), (0, QF.jsx)(AF.e, {
                amount: yF.price
              })]
            })
          }, vF ? "awaitingCores" : "ready")]
        }), ("awaiting" === JF.kind || "buying" === JF.kind) && (0, QF.jsx)(cF, {
          hint: "awaiting" === JF.kind ? ZF("creatorPurchase:awaitingCores") : ZF("creatorPurchase:joining", {
            item: RF
          }),
          label: ZF("creatorPurchase:join")
        }), "ended" === JF.kind && (0, QF.jsx)(zF, {
          ending: JF.ending,
          item: RF
        })]
      })
    }
    const PL = 600,
      nL = [{
        angle: 0,
        reach: 1.1,
        delayMs: 0,
        colour: 0,
        size: 1.2,
        spin: 540
      }, {
        angle: 180,
        reach: 1.1,
        delayMs: 0,
        colour: 1,
        size: 1.2,
        spin: -540
      }, {
        angle: -15,
        reach: .8,
        delayMs: 30,
        colour: 2,
        size: .8,
        spin: -360
      }, {
        angle: -165,
        reach: .8,
        delayMs: 30,
        colour: 3,
        size: .8,
        spin: 360
      }, {
        angle: 15,
        reach: .95,
        delayMs: 60,
        colour: 4,
        size: 1,
        spin: 450
      }, {
        angle: 165,
        reach: .95,
        delayMs: 60,
        colour: 0,
        size: 1,
        spin: -450
      }, {
        angle: -30,
        reach: 1,
        delayMs: 20,
        colour: 1,
        size: 1.4,
        spin: 300
      }, {
        angle: -150,
        reach: 1,
        delayMs: 20,
        colour: 4,
        size: 1.4,
        spin: -300
      }, {
        angle: 30,
        reach: .75,
        delayMs: 100,
        colour: 3,
        size: .7,
        spin: -540
      }, {
        angle: 150,
        reach: .75,
        delayMs: 100,
        colour: 2,
        size: .7,
        spin: 540
      }, {
        angle: -60,
        reach: .6,
        delayMs: 50,
        colour: 0,
        size: .9,
        spin: 420
      }, {
        angle: -120,
        reach: .6,
        delayMs: 50,
        colour: 1,
        size: .9,
        spin: -420
      }, {
        angle: 55,
        reach: .6,
        delayMs: 40,
        colour: 2,
        size: 1.1,
        spin: 360
      }, {
        angle: 125,
        reach: .6,
        delayMs: 40,
        colour: 4,
        size: 1.1,
        spin: -360
      }, {
        angle: -90,
        reach: .5,
        delayMs: 120,
        colour: 3,
        size: 1,
        spin: 600
      }, {
        angle: 90,
        reach: .5,
        delayMs: 120,
        colour: 0,
        size: .8,
        spin: -600
      }];

    function IL(FF) {
      let {
        prompt: LF,
        gate: yF,
        close: EF
      } = FF;
      const {
        t: VF
      } = (0, NF.H)(), {
        wrapperProps: UF
      } = vF(yF);
      return (0, QF.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${PL}ms`
        },
        children: [(0, QF.jsx)(IF, {
          title: VF("creatorPurchase:got", {
            item: LF.name
          }),
          aside: LF.isTest && (0, QF.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: VF("creatorPurchase:testBadge")
          })
        }), (0, QF.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, QF.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, QF.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, QF.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: nL.map(((FF, LF) => {
                let {
                  angle: yF,
                  reach: EF,
                  delayMs: VF,
                  colour: UF,
                  size: ZF,
                  spin: pF
                } = FF;
                const uF = yF * Math.PI / 180;
                return (0, QF.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${UF}`,
                  style: {
                    "--x": Math.cos(uF) * EF,
                    "--y": Math.sin(uF) * EF,
                    "--angle": `${yF}deg`,
                    "--delay": `${VF}ms`,
                    "--size": ZF,
                    "--spin": `${pF}deg`
                  }
                }, LF)
              }))
            }), (0, QF.jsx)(WF, {
              icon: LF.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, QF.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== LF.description && (0, QF.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: LF.description
            }), (0, QF.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...UF,
              children: (0, QF.jsx)(eF.i, {
                padDefaultFocus: !0,
                onClick: () => {
                  yF.takeClick() && EF()
                },
                children: VF("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function DL(FF) {
      const {
        prompt: LF
      } = FF;
      let yF = !1,
        EF = !1,
        VF = () => {},
        NF = null;
      const rF = () => {
          NF ??= function(FF) {
            const LF = new bF(PL, (() => performance.now())),
              yF = UF.NotificationProvider.showCustomPopup({
                body: yF => (0, QF.jsx)(IL, {
                  prompt: FF,
                  gate: LF,
                  close: yF
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  LF.isReady() && yF.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return yF.tearDownNotification
          }(LF)
        },
        AF = () => {
          EF || VF()
        };

      function CF(FF) {
        return async LF => {
          EF = !0;
          try {
            const EF = await FF(LF);
            return "purchased" === EF && (yF = !0, rF(), VF()), EF
          } finally {
            EF = !1
          }
        }
      }
      const JF = UF.NotificationProvider.showCustomPopup({
        body: LF => {
          VF = LF;
          const yF = () => {
            LF(), (0, pF.e)()
          };
          return "membership" === FF.kind ? (0, QF.jsx)(tL, {
            prompt: FF.prompt,
            buy: CF(FF.buy),
            onOpenMemberCores: () => {
              LF(), (0, HF.c)(FF.prompt)
            },
            onLogIn: yF
          }) : (0, QF.jsx)(xF, {
            prompt: FF.prompt,
            buy: CF(FF.buy),
            onLogIn: yF,
            onOpenStore: () => {
              LF(), (0, uF.p)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: AF,
        onExitButton: AF,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: JF.getResult().then((() => (yF || (0, ZF.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: LF.sku
        }), yF ? "purchased" : "declined"))),
        showSuccess: rF,
        close: () => {
          var FF;
          JF.tearDownNotification(), null === (FF = NF) || void 0 === FF || FF()
        }
      }
    }
    const WL = 24e4;
    let KL = null;

    function cL(FF, LF) {
      const yF = FF.waitingBuy;
      FF.waitingBuy = null, null === yF || void 0 === yF || yF.settle(LF)
    }

    function mL(FF, LF) {
      EF.gameBridge.send("answerCreatorPurchase", {
        qp: FF,
        accepted: !0,
        gp: LF
      })
    }

    function hL(FF) {
      EF.gameBridge.send("answerCreatorPurchase", {
        qp: FF,
        accepted: !1,
        gp: 0
      })
    }

    function zL(FF) {
      return "notEnoughCores" === FF || "alreadyMember" === FF ? (console.warn(`Creator purchase: a product prompt got the membership state ${FF}`), "failed") : FF
    }

    function BL(FF) {
      return "notEnough" === FF ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : FF
    }

    function oL(FF, LF) {
      const yF = {
          sku: FF.cpSku,
          name: FF.cpName,
          description: FF.cpDescription,
          icon: FF.cpIcon,
          price: FF.cpPrice,
          gameName: FF.cpGameName,
          isTest: FF.cpIsTest
        },
        EF = FF => yF => function(FF, LF, yF) {
          return new Promise((EF => {
            const VF = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${FF.qp}`), cL(FF, "failed")
            }), WL);
            FF.waitingBuy = {
              gp: LF,
              settle: FF => {
                clearTimeout(VF), EF(yF(FF))
              }
            }, mL(FF.qp, LF)
          }))
        }(LF, yF, FF);
      return "product" === FF.cpProductKind ? {
        kind: "product",
        prompt: yF,
        buy: EF(zL)
      } : {
        kind: "membership",
        prompt: yF,
        buy: EF(BL)
      }
    }

    function sL(FF) {
      const LF = FF;
      "prompt" === LF.cpMsg ? function(FF) {
        var LF;
        if ((null === (LF = KL) || void 0 === LF ? void 0 : LF.qp) === FF.cpPromptId) return void(KL.declined ? hL(KL.qp) : null !== KL.waitingBuy && mL(KL.qp, KL.waitingBuy.gp));
        const yF = {
            qp: FF.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          EF = DL(oL(FF, yF));
        yF.close = EF.close, yF.showSuccess = EF.showSuccess, KL = yF, (0, VF.b)((() => {
          yF.ended = !0, EF.close(), cL(yF, "failed"), KL === yF && (KL = null)
        })), EF.result.then((FF => {
          "declined" !== FF || yF.ended || (yF.declined = !0, hL(yF.qp))
        }))
      }(LF) : "state" === LF.cpMsg ? function(FF) {
        const {
          cpPromptId: LF,
          cpState: yF
        } = FF, EF = KL, VF = "notEnough" === yF || "notEnoughCores" === yF;
        (null === EF || void 0 === EF ? void 0 : EF.qp) !== LF || EF.ended || VF && null === EF.waitingBuy || (VF || (EF.ended = !0), "closed" === yF || null === EF.waitingBuy ? EF.close() : "purchased" === yF && EF.showSuccess(), cL(EF, "closed" === yF ? "failed" : yF))
      }(LF) : console.warn("Creator purchase: unknown game message", FF)
    }
  },
  9986: (FF, LF, yF) => {
    function EF(FF, LF) {
      return FF.active.reduce(((FF, LF) => FF + LF.cores), LF)
    }

    function VF(FF, LF, yF) {
      const VF = LF - FF.freeCores;
      if (VF <= 0) return null;
      const UF = EF(FF, LF);
      if (FF.ownedCores < LF) return {
        shortBy: VF,
        kind: "ownTooFew",
        owned: FF.ownedCores,
        delegated: UF - LF,
        upgradeTo: UF
      };
      const ZF = UF - FF.ownedCores;
      let pF = 0;
      const uF = [],
        HF = [];
      for (const EF of FF.active) EF.unlocked || EF.lockedUntil <= yF ? (pF += EF.cores, uF.push(EF)) : HF.push(EF);
      if (pF >= ZF) return {
        shortBy: VF,
        kind: "freeable",
        upgradeTo: UF
      };
      HF.sort(((FF, LF) => FF.lockedUntil - LF.lockedUntil));
      let NF = yF;
      for (const EF of HF) {
        if (pF >= ZF && EF.lockedUntil > NF) break;
        NF = EF.lockedUntil, uF.push(EF), pF += EF.cores
      }
      uF.sort(((FF, LF) => LF.cores - FF.cores));
      const rF = [];
      let AF = 0,
        CF = 0;
      for (const [EF, eF] of uF.entries()) {
        if (AF >= ZF) break;
        rF.push(eF), AF += eF.cores, CF = EF
      }
      const JF = rF[rF.length - 1],
        GF = uF.findLast(((FF, LF) => LF > CF && AF - JF.cores + FF.cores >= ZF));
      return void 0 !== GF && (rF[rF.length - 1] = GF), {
        shortBy: VF,
        kind: "locked",
        until: NF,
        toEnd: rF,
        upgradeTo: UF
      }
    }

    function UF(FF, LF) {
      return LF && "ownTooFew" === (null === FF || void 0 === FF ? void 0 : FF.kind) && 0 === FF.owned && 0 === FF.delegated
    }

    function ZF(FF) {
      return "ownTooFew" === FF.kind && 0 === FF.owned && FF.delegated > 0
    }
    yF.d(LF, {
      d: () => VF,
      g: () => ZF,
      k: () => EF,
      o: () => UF
    })
  },
  39385: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(70);
    const VF = 2e3,
      UF = 10;

    function ZF(FF) {
      let {
        waiting: LF,
        store: yF,
        data: ZF,
        arrived: pF,
        onArrived: uF,
        onGaveUp: HF
      } = FF;
      const NF = (0, EF.useRef)({
        arrived: pF,
        onArrived: uF,
        onGaveUp: HF
      });
      NF.current = {
        arrived: pF,
        onArrived: uF,
        onGaveUp: HF
      }, (0, EF.useEffect)((() => {
        LF && NF.current.arrived(ZF) && NF.current.onArrived()
      }), [LF, ZF]), (0, EF.useEffect)((() => {
        if (!LF) return;
        let FF, EF = !1,
          ZF = 0;
        const pF = () => {
            FF = setTimeout((() => {
              uF()
            }), VF)
          },
          uF = async () => {
            ZF++, await yF.refresh(), EF || NF.current.arrived(yF.getState().data) || (ZF >= UF ? NF.current.onGaveUp() : pF())
          };
        return pF(), () => {
          EF = !0, clearTimeout(FF)
        }
      }), [LF, yF])
    }
  },
  10004: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(1469);

    function VF(FF, LF, yF) {
      return (0, EF.f)(FF, LF, function(FF) {
        return 6e4 * Math.ceil(FF / 6e4)
      }(yF), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10028: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(1469);

    function VF(FF, LF, yF) {
      const VF = (0, EF.q)(FF, LF),
        UF = yF.map((FF => {
          let {
            membershipName: LF,
            game: yF
          } = FF;
          return null === yF ? LF : (0, EF.A)(VF, "memberCores:membershipInGame", {
            membership: LF,
            game: yF.name
          })
        }));
      return new Intl.ListFormat(VF, {
        type: "conjunction"
      }).format(UF)
    }
  },
  9951: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      g: () => AF,
      i: () => rF
    });
    var EF = yF(70),
      VF = yF(4656),
      UF = yF(1984),
      ZF = yF(2184),
      pF = yF(1374),
      uF = yF(1379);
    class HF extends VF.b {
      constructor() {
        super("MemberCore delegations", ((FF, LF) => UF.b.makeSocialApiRequest("/social/membercores/mine", FF, {}, {
          retries: LF ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(ZF.e, "memberships")
      }
      async end(FF) {
        const LF = {
            delegationId: FF
          },
          yF = await this.send("/social/membercores/end", LF);
        return "ended" === yF.outcome && this.refresh(), yF
      }
      async endLockNow(FF) {
        const LF = {
          delegationId: FF
        };
        await this.send("/social/membercores/end-lock-now", LF), this.refresh()
      }
      async send(FF, LF) {
        return await UF.b.makeSocialApiRequest(FF, await uF.userContextManager.getCurrentUserContext(), LF, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const NF = new HF;

    function rF() {
      const {
        userContext: FF
      } = (0, pF.e)();
      (0, EF.useEffect)((() => NF.refetchWhileShown()), []);
      const LF = (0, VF.h)(NF, !0);
      return LF.accountId === FF.whamm ? LF : {
        ...LF,
        data: null
      }
    }

    function AF(FF, LF) {
      return null !== FF && 0 === FF.ownedCores && LF.loaded && null === LF.subscription
    }
  },
  9953: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      c: () => HF,
      f: () => ZF,
      g: () => NF,
      h: () => pF,
      k: () => UF
    });
    var EF = yF(2753),
      VF = yF(9955);

    function UF(FF, LF) {
      var yF;
      return null !== (yF = FF.find((FF => FF.cores >= LF))) && void 0 !== yF ? yF : null
    }

    function ZF(FF) {
      return FF.flatMap((FF => {
        const LF = (0, EF.M)(FF.productId);
        return null === LF ? (console.warn(`Billing: the MemberCores placement sells ${FF.productId}, which is no MemberCore plan`), []) : [{
          cores: LF,
          pkg: FF
        }]
      })).sort(((FF, LF) => FF.cores - LF.cores))
    }
    const pF = {
      entitlementId: EF.G,
      placementId: EF.O
    };

    function uF(FF) {
      return FF.flatMap((FF => {
        const LF = (0, EF.M)(FF);
        return null === LF ? (console.warn(`Billing: a MemberCore subscription can change to ${FF}, which is no MemberCore plan`), []) : [LF]
      }))
    }

    function HF(FF, LF) {
      return FF.filter((FF => LF.includes(FF.cores)))
    }

    function NF(FF, LF, yF) {
      if (null === FF) return new Map;
      let EF = [];
      return FF.date.renews ? null !== LF && (EF = (0, VF.e)(yF, LF)) : EF = yF, new Map(EF.map((LF => {
        let {
          delegationId: yF
        } = LF;
        return [yF, FF.date.at]
      })))
    }
  },
  9964: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      f: () => CF,
      h: () => AF
    });
    var EF = yF(70),
      VF = yF(2753),
      UF = yF(5055),
      ZF = yF(2718),
      pF = yF(9951),
      uF = yF(9953),
      HF = yF(5303);

    function NF(FF) {
      return null !== FF && FF.info.store === (0, ZF.getBillingStore)()
    }

    function rF(FF) {
      return (0, EF.useMemo)((() => null === FF ? [] : (0, uF.b)(FF)), [FF])
    }

    function AF(FF) {
      let {
        subscription: LF,
        reload: yF
      } = FF;
      const EF = rF(NF(LF) ? LF.actions.changeTo : null);
      return ZF.memberCoreUpgradesOffered && null !== LF && 0 !== EF.length ? {
        subscription: LF,
        levels: EF,
        reload: yF
      } : null
    }

    function CF(FF) {
      let {
        subscription: LF
      } = FF;
      const yF = NF(LF),
        EF = rF(yF ? LF.actions.changeAtRenewalTo : null),
        UF = yF ? LF.info.pendingProductId : null,
        ZF = null === UF ? null : (0, VF.M)(UF);
      return null === LF || 0 === EF.length && null === ZF ? null : {
        subscription: LF,
        levels: EF,
        movingTo: ZF
      }
    }
    const JF = {
      placementId: VF.O,
      plan: {
        item: VF.O
      },
      loadPreview: null
    };

    function GF(FF) {
      let {
        inPopup: LF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const yF = (0, ZF.useMemberCorePlansSold)(),
        {
          offer: NF,
          purchaseUnderWay: rF,
          notice: AF,
          subscribeHeld: CF,
          mountedRef: GF,
          checkOut: eF,
          retry: bF
        } = (0, HF.g)(JF, FF),
        [vF, QF] = (0, EF.useState)(!1);
      let MF = null;
      return yF && "unavailable" !== (null === NF || void 0 === NF ? void 0 : NF.kind) ? "loaded" === (null === NF || void 0 === NF ? void 0 : NF.kind) && (MF = (0, uF.f)(NF.packages)) : MF = [], {
        plans: MF,
        loadFailed: yF && "loadFailed" === (null === NF || void 0 === NF ? void 0 : NF.kind),
        retry: bF,
        purchaseUnderWay: rF || vF,
        subscribeHeld: CF,
        notice: AF,
        subscribePlan: async function(FF, yF) {
          if ((0, UF.d)() && !LF) {
            QF(!0);
            const LF = await (0, UF.h)((0, VF.I)(FF.cores), FF.pkg);
            if (!GF.current) return null;
            if (QF(!1), !LF) return null
          }
          const EF = await eF(FF.pkg, yF);
          return "completed" === (null === EF || void 0 === EF ? void 0 : EF.kind) && pF.c.refresh(), EF
        },
        changePlan: async function(FF, LF, yF) {
          const EF = await eF(LF.pkg, yF, FF.subscription.key);
          return "completed" === (null === EF || void 0 === EF ? void 0 : EF.kind) && (pF.c.refresh(), GF.current && FF.reload()), EF
        }
      }
    }
  },
  9972: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => bF,
      e: () => vF
    });
    var EF = yF(70),
      VF = yF(4735),
      UF = yF(4730),
      ZF = yF(144),
      pF = yF(1374),
      uF = yF(2184),
      HF = yF(2718),
      NF = yF(4779),
      rF = yF(5081),
      AF = yF(5085),
      CF = yF(5073),
      JF = yF(4718),
      GF = yF(4720);

    function eF(FF, LF) {
      let {
        customerInfo: yF
      } = FF;
      const EF = (0, ZF.b)(yF.entitlements, LF);
      if (void 0 !== EF) return Object.entries(yF.subscriptions).find((FF => {
        let [, LF] = FF;
        return LF.productId === EF.productId && LF.store === EF.store && !(0, VF.m)(LF.status)
      }))
    }

    function bF(FF) {
      var LF;
      return null !== (LF = FF.pendingProductId) && void 0 !== LF ? LF : FF.productId
    }

    function vF(FF, LF) {
      var yF;
      const {
        userContext: VF
      } = (0, pF.e)(), vF = (0, HF.usePurchasesAllowed)(), QF = LF && vF, MF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.placementId) && void 0 !== yF ? yF : null, wF = (0, EF.useRef)(FF);
      wF.current = FF;
      const [aF, RF] = (0, EF.useState)(null), [qF, gF] = (0, EF.useState)(!1), [fF, tF] = (0, EF.useState)(!1), [XF, kF] = (0, EF.useState)(null), [PF, nF] = (0, EF.useState)(0);
      (0, EF.useEffect)((() => {
        if (!QF) return;
        let FF = !1;
        const LF = () => {
          (async function(FF) {
            var LF, yF;
            const [EF, VF] = await Promise.all([(0, GF.getBillingClient)().getSubscriptions(), null === FF ? [] : (0, JF.i)(FF.placementId)]), UF = void 0 === (null === FF || void 0 === FF ? void 0 : FF.renewalPlacementIdOf) ? void 0 : eF(EF, FF.entitlementId), ZF = void 0 === UF ? null : null !== (LF = null === FF || void 0 === FF || null === (yF = FF.renewalPlacementIdOf) || void 0 === yF ? void 0 : yF.call(FF, bF(UF[1]))) && void 0 !== LF ? LF : null;
            return [EF, null === ZF ? VF : await (0, JF.i)(ZF)]
          })(wF.current).then((LF => {
            let [yF, EF] = LF;
            FF || (RF({
              for: VF,
              answer: yF,
              packages: EF
            }), gF(!1))
          }), (LF => {
            console.error("Billing: loading the player's subscriptions failed:", LF), FF || gF(!0)
          }))
        };
        LF();
        const yF = uF.e.addRefetchListener("billing", LF);
        return () => {
          FF = !0, yF()
        }
      }), [QF, VF, MF, PF]);
      const IF = QF && null !== FF && null !== aF && aF.for === VF,
        DF = IF ? function(FF, LF, yF, EF) {
          var VF, pF;
          const uF = (0, CF.d)(FF.customerInfo, LF, EF),
            NF = null === uF ? void 0 : eF(FF, LF);
          if (null === uF || void 0 === NF) return null;
          const [AF, JF] = NF, GF = (0, HF.getBillingStore)(), vF = (0, HF.getBillingSurface)(), QF = bF(JF), MF = JF.store === GF && null !== (VF = yF.find((FF => FF.productId === QF))) && void 0 !== VF ? VF : null;
          return {
            key: AF,
            info: JF,
            actions: (0, rF.l)(null !== (pF = (0, ZF.b)(FF.actions, AF)) && void 0 !== pF ? pF : UF.n, JF, vF),
            date: uF,
            pkg: MF,
            storePage: (0, rF.i)(JF, vF)
          }
        }(aF.answer, FF.entitlementId, aF.packages, Date.now()) : null;
      const WF = QF && null !== FF && qF;
      return {
        subscription: DF,
        loaded: IF,
        loading: QF && null !== FF && !IF && !WF,
        loadFailed: WF,
        busy: fF,
        errorKey: XF,
        change: async function(FF, LF) {
          if (null === DF || fF || (0, AF.d)(VF)) return !1;
          if (void 0 !== LF && !await LF()) return !1;
          tF(!0), kF(null);
          try {
            const LF = await
            function(FF, LF) {
              const yF = (0, GF.getBillingClient)();
              switch (LF) {
                case "cancel":
                  return yF.cancelSubscription(FF);
                case "resume":
                  return yF.resumeSubscription(FF);
                default:
                  return yF.changeSubscriptionAtRenewal(FF, LF.changeAtRenewalTo)
              }
            }(DF.key, FF);
            return RF((FF => null === FF ? null : {
              ...FF,
              for: VF,
              answer: LF
            })), (0, NF.c)(), !1
          } catch (yF) {
            return (0, AF.i)(yF, kF), !0
          } finally {
            tF(!1)
          }
        },
        openManagePage: async function() {
          if (null !== DF && !fF && !(0, AF.d)(VF)) {
            tF(!0), kF(null);
            try {
              await (0, AF.h)(DF.key)
            } catch (FF) {
              (0, AF.i)(FF, kF)
            } finally {
              tF(!1)
            }
          }
        },
        reload: function() {
          gF(!1), nF((FF => FF + 1))
        }
      }
    }
  },
  9684: (FF, LF, yF) => {
    function EF(FF) {
      let LF = UF[FF];
      const yF = FF.split(" ");
      if (yF.splice(yF.length - 2, 2), yF.length > 0) {
        const FF = yF.join(" "),
          EF = VF[FF];
        EF && (LF = EF)
      }
      return LF
    }
    yF.d(LF, {
      e: () => UF,
      f: () => EF
    });
    const VF = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      UF = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9670: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      f: () => bF,
      j: () => JF,
      m: () => rF,
      q: () => AF
    });
    var EF = yF(9676),
      VF = yF(9686),
      UF = yF(9684),
      ZF = yF(144);
    const pF = new Set(["Air", "Unloaded", "temp"]),
      uF = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      HF = new Set(EF.e);

    function NF(FF) {
      var LF;
      return !pF.has(FF) && !uF.test(FF) && (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.name) === FF
    }

    function rF(FF) {
      return HF.has(FF)
    }

    function AF(FF) {
      return NF(FF) || rF(FF)
    }
    const CF = ["SuperGem", "MemberCore"];

    function JF(FF) {
      return CF.includes(FF)
    }
    let GF = null;

    function eF() {
      return GF ??= Object.keys(VF.g).filter(NF).sort(((FF, LF) => Number(void 0 === VF.g[FF].type) - Number(void 0 === VF.g[LF].type))), GF
    }

    function bF(FF) {
      var LF, yF;
      return ("GrayscaleArmour" === (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.type) || Object.hasOwn(UF.e, FF)) && null !== (yF = (0, UF.f)(FF)) && void 0 !== yF ? yF : null
    }
  },
  9955: (FF, LF, yF) => {
    function EF(FF, LF) {
      let yF = function(FF) {
        let LF = 0;
        for (const {
            cores: yF
          }
          of FF) LF += yF;
        return LF
      }(FF);
      const EF = [],
        VF = [...FF].sort(((FF, LF) => LF.startedAt - FF.startedAt));
      for (const UF of VF) {
        if (yF <= LF) break;
        EF.push(UF), yF -= UF.cores
      }
      return EF
    }
    yF.d(LF, {
      e: () => EF
    })
  },
  9676: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF
    });
    const EF = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      VF = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);