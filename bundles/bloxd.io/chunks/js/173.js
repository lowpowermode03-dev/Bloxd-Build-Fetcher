export const id = 173;
export const ids = [173];
export const modules = {
  55051: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      onCreatorPurchaseGameMessage: () => YL
    });
    var AI = eI(2532),
      XI = eI(42139),
      aI = eI(1736),
      KI = eI(1887),
      SI = eI(4802),
      fI = eI(3137),
      GI = eI(5527);
    eI(4599);
    var uI = eI(1438),
      yI = eI(4558),
      TI = eI(4089),
      HI = eI(73),
      vI = eI(1309),
      cI = eI.n(vI),
      JI = eI(1853);
    class BI {
      constructor(II, LI) {
        this.delayMs = II, this.now = LI, this.readyAt = null, this.pressStartedAt = null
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
        const II = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === II || II >= this.readyAt)
      }
    }

    function hI(II) {
      const [LI, eI] = (0, HI.useState)(!1);
      return (0, HI.useEffect)((() => {
        II.open();
        const LI = setTimeout((() => {
          eI(!0)
        }), II.delayMs);
        return () => {
          clearTimeout(LI)
        }
      }), [II]), {
        ready: LI,
        wrapperProps: {
          "data-pad-arming": LI ? void 0 : "",
          onPointerDownCapture: () => {
            II.pressStarted()
          },
          onKeyDownCapture: LI => {
            if ("Enter" === LI.key || " " === LI.key) return LI.repeat || !II.isReady() ? (LI.preventDefault(), void LI.stopPropagation()) : void II.pressStarted()
          }
        }
      }
    }
    var pI = eI(1336);
    const zI = 3e3;

    function dI(II) {
      let {
        disabled: LI = !1,
        loading: eI = !1,
        onBuy: AI,
        analyticsClick: XI,
        children: aI
      } = II;
      const [SI] = (0, HI.useState)((() => new BI(zI, (() => performance.now())))), {
        ready: fI,
        wrapperProps: GI
      } = hI(SI);
      return (0, pI.jsxs)("div", {
        className: cI()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !fI
        }),
        ...GI,
        children: [(0, pI.jsx)(JI.k, {
          disabled: LI,
          loading: eI,
          padDefaultFocus: !0,
          onClick: () => {
            SI.takeClick() && null === document.pointerLockElement && (XI && (0, KI.reportAnalyticsClick)(XI), AI())
          },
          children: aI
        }), (0, pI.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${zI}ms`
          }
        })]
      })
    }
    var CI = eI(4629),
      wI = eI(4777),
      mI = eI(4917),
      UI = eI(4938),
      sI = eI(2896),
      WI = eI(9522),
      FI = eI(1559),
      lI = eI(1771),
      nI = eI(2706),
      DI = eI(1864);

    function OI(II) {
      let {
        title: LI,
        aside: eI
      } = II;
      return (0, pI.jsxs)(FI.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, pI.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: LI
        }), eI]
      })
    }

    function MI(II) {
      let {
        kind: LI
      } = II;
      const {
        t: eI
      } = (0, uI.C)();
      return (0, pI.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, pI.jsx)("div", {
          children: eI("creatorPurchase:testFree")
        }), "membership" === LI && (0, pI.jsx)("div", {
          children: eI("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function NI(II) {
      let {
        icon: LI,
        className: eI
      } = II;
      return (0, pI.jsxs)("div", {
        className: eI,
        children: [(0, WI.o)(LI) && (0, pI.jsx)(lI.d, {
          name: LI
        }), !(0, WI.o)(LI) && (0, pI.jsx)(nI.b, {
          itemName: LI,
          amount: 0
        })]
      })
    }

    function ZI(II) {
      let {
        prompt: LI,
        price: eI
      } = II;
      return (0, pI.jsxs)("div", {
        className: cI()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(eI)
        }),
        children: [(0, pI.jsx)(NI, {
          icon: LI.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, pI.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, pI.jsx)("b", {
            children: LI.name
          }), "" !== LI.description && (0, pI.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: LI.description
          })]
        }), eI]
      })
    }

    function jI(II) {
      let {
        hint: LI,
        label: eI
      } = II;
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: LI
        }), (0, pI.jsx)(JI.k, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: eI
        })]
      })
    }

    function QI(II) {
      let {
        messageKey: LI,
        onRetry: eI
      } = II;
      return (0, pI.jsx)(UI.h, {
        messageKey: LI,
        retry: eI,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function iI() {
      return (0, pI.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, pI.jsx)(DI.e, {})
      })
    }

    function VI(II) {
      let {
        ending: {
          messageKey: LI,
          tone: eI
        },
        item: AI
      } = II;
      const {
        t: XI
      } = (0, uI.C)();
      return (0, pI.jsx)("div", {
        className: cI()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === eI
        }),
        children: XI(LI, {
          item: AI
        })
      })
    }

    function EI(II) {
      var LI;
      let {
        shortBy: eI,
        source: AI,
        onPaid: XI,
        onLogIn: aI,
        onOpenStore: KI
      } = II;
      const {
        t: SI
      } = (0, uI.C)(), {
        bundles: fI,
        loadFailed: GI,
        retry: yI,
        purchaseUnderWay: vI,
        notice: JI,
        buyBundle: BI
      } = (0, CI.c)(aI), [hI, zI] = (0, HI.useState)(null), WI = (0, pI.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: SI("creatorPurchase:shortBy", {
          amount: eI.toLocaleString()
        })
      });
      if (GI) return (0, pI.jsxs)(pI.Fragment, {
        children: [WI, (0, pI.jsx)(QI, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: yI
        })]
      });
      if (!fI) return (0, pI.jsxs)(pI.Fragment, {
        children: [WI, (0, pI.jsx)(iI, {})]
      });
      const {
        suggested: FI,
        covers: lI
      } = (0, wI.b)(fI, eI), nI = null !== (LI = FI.find((II => II.sku === hI))) && void 0 !== LI ? LI : FI[0], DI = nI.amount - eI, OI = lI ? nI === FI[0] ? "covers" : "upsell" : "short";
      return (0, pI.jsxs)(pI.Fragment, {
        children: [WI, (0, pI.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: FI.map((II => {
            const LI = II === nI;
            return (0, pI.jsxs)("button", {
              type: "button",
              className: cI()("CreatorPurchaseBundle", {
                Selected: LI
              }),
              "aria-pressed": LI,
              disabled: vI,
              onClick: () => {
                zI(II.sku)
              },
              children: [(0, pI.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, pI.jsx)(TI.k, {
                  amount: II.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), lI && II !== FI[0] && (0, pI.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: SI("creatorPurchase:recommended")
                })]
              }), (0, pI.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, mI.g)(II.package)
              })]
            }, II.sku)
          }))
        }), lI && DI > 0 && (0, pI.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: SI("creatorPurchase:leftOver", {
            amount: DI.toLocaleString()
          })
        }), !lI && (0, pI.jsx)(sI.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: KI,
          children: SI("creatorPurchase:getMoreGems")
        }), (0, pI.jsx)(UI.d, {
          notice: JI,
          className: "CreatorPurchaseNotice"
        }), (0, pI.jsx)(dI, {
          loading: vI,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${nI.sku}:${OI}`
          },
          onBuy: () => {
            !async function(II) {
              const LI = await BI(II, AI);
              lI && "completed" === LI.kind && XI()
            }(nI)
          },
          children: SI("general:buy")
        })]
      })
    }
    var xI = eI(2940),
      YI = eI(39278);

    function rI(II) {
      let {
        prompt: LI,
        buy: eI,
        store: AI,
        data: XI,
        spendable: aI,
        shortOutcome: KI,
        endings: SI,
        gaveUp: fI,
        onShort: GI
      } = II;
      const uI = (0, xI.c)(),
        [yI, TI] = (0, HI.useState)({
          kind: "choose"
        }),
        vI = (0, HI.useCallback)((() => {
          (async () => {
            let II;
            TI({
              kind: "buying"
            });
            try {
              II = await eI(LI.price)
            } catch (XI) {
              console.error("Creator purchase: sending failed", LI.sku, XI), II = "failed"
            }
            if ("purchased" !== II) {
              if (uI.current) II === KI ? (await GI(), uI.current && TI({
                kind: "choose"
              })) : TI({
                kind: "ended",
                ending: SI[II]
              })
            } else LI.isTest || AI.refresh()
          })()
        }), [eI, SI, uI, GI, LI.isTest, LI.price, LI.sku, KI, AI]);
      (0, YI.d)({
        waiting: "awaiting" === yI.kind,
        store: AI,
        data: XI,
        arrived: II => null !== II && aI(II) >= LI.price,
        onArrived: vI,
        onGaveUp: () => {
          TI({
            kind: "ended",
            ending: fI
          })
        }
      });
      const cI = (0, HI.useCallback)((() => {
        TI((II => "choose" === II.kind ? {
          kind: "awaiting"
        } : II))
      }), []);
      return {
        step: yI,
        purchase: vI,
        onPaid: cI
      }
    }

    function RI(II) {
      let {
        skip: LI = !1,
        watch: eI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const AI = (0, xI.c)(),
        [XI, aI] = (0, HI.useState)(!LI),
        KI = (0, HI.useCallback)((async () => {
          aI(!0), await II.refresh(), AI.current && aI(!1)
        }), [AI, II]);
      return (0, HI.useEffect)((() => {
        LI || KI()
      }), [KI, LI]), (0, HI.useEffect)((() => LI || null === eI || void 0 === eI ? void 0 : eI()), [LI, eI]), {
        reading: XI,
        read: KI
      }
    }
    const qI = {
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
      tI = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function gI() {
      return yI.premiumCurrencyWalletStore.refresh()
    }

    function PI(II) {
      var LI, eI;
      let {
        prompt: AI,
        buy: XI,
        onLogIn: aI,
        onOpenStore: KI
      } = II;
      const {
        t: SI
      } = (0, uI.C)(), fI = (0, yI.usePremiumCurrencyWalletState)(), GI = null !== (LI = null === (eI = fI.data) || void 0 === eI ? void 0 : eI.balance) && void 0 !== LI ? LI : null, HI = RI(yI.premiumCurrencyWalletStore, {
        skip: AI.isTest
      }), {
        step: vI,
        purchase: cI,
        onPaid: JI
      } = rI({
        prompt: AI,
        buy: XI,
        store: yI.premiumCurrencyWalletStore,
        data: fI.data,
        spendable: II => II.balance,
        shortOutcome: "notEnough",
        endings: qI,
        gaveUp: tI,
        onShort: gI
      }), BI = AI.isTest || null === GI ? 0 : AI.price - GI, hI = null === GI && !AI.isTest, zI = "choose" === vI.kind && hI && fI.failed && !HI.reading, CI = AI.name, wI = "choose" === vI.kind && BI <= 0 && !zI, mI = ("choose" === vI.kind || "awaiting" === vI.kind) && !wI;
      return (0, pI.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pI.jsx)(OI, {
          title: SI("creatorPurchase:title", {
            item: CI
          }),
          aside: !AI.isTest && !zI && (0, pI.jsx)(TI.k, {
            amount: GI,
            className: "CreatorPurchaseBalance",
            children: (0, pI.jsx)("span", {
              children: SI("creatorPurchase:owned")
            })
          })
        }), (0, pI.jsx)(ZI, {
          prompt: AI,
          price: mI && (0, pI.jsx)(TI.k, {
            amount: AI.price,
            className: "CreatorPurchasePrice"
          })
        }), AI.isTest && (0, pI.jsx)(MI, {
          kind: "product"
        }), zI && (0, pI.jsx)(QI, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            HI.read()
          }
        }), "choose" === vI.kind && BI > 0 && (0, pI.jsx)(EI, {
          shortBy: BI,
          source: (UI = AI.sku, `creatorProduct:${UI}`),
          onPaid: JI,
          onLogIn: aI,
          onOpenStore: KI
        }), wI && (0, pI.jsx)(dI, {
          disabled: hI,
          loading: hI,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: AI.sku
          },
          onBuy: cI,
          children: (0, pI.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [SI("general:buy"), (0, pI.jsx)("span", {
              children: "\xb7"
            }), (0, pI.jsx)(TI.k, {
              amount: AI.price
            })]
          })
        }, hI ? "awaitingBalance" : "ready"), ("awaiting" === vI.kind || "buying" === vI.kind) && (0, pI.jsx)(jI, {
          hint: "awaiting" === vI.kind ? SI("creatorPurchase:awaitingGems") : SI("creatorPurchase:buying", {
            item: CI
          }),
          label: SI("general:buy")
        }), "ended" === vI.kind && (0, pI.jsx)(VI, {
          ending: vI.ending,
          item: CI
        })]
      });
      var UI
    }
    var bI = eI(2660),
      kI = eI(9772),
      oI = eI(4563),
      IL = eI(5586),
      LL = eI(9835),
      eL = eI(2665),
      AL = eI(2629),
      XL = eI(3092),
      aL = eI(9850),
      KL = eI(441),
      SL = eI(4981),
      fL = eI(5e3),
      GL = eI(9779),
      uL = eI(9792),
      yL = eI(9801),
      TL = eI(4046),
      HL = eI(5182),
      vL = eI(4973);

    function cL(II) {
      let {
        item: LI,
        coresNeeded: eI,
        sku: AI,
        upgrading: XI,
        heldPlan: aI,
        noPlan: KI,
        tooFewSold: SI,
        onPaid: fI,
        onLogIn: GI
      } = II;
      const {
        t: yI
      } = (0, uI.C)(), {
        plans: TI,
        loadFailed: HI,
        retry: vI,
        purchaseUnderWay: cI,
        subscribeHeld: JI,
        notice: BI,
        subscribePlan: hI,
        changePlan: zI
      } = (0, uL.e)(GI, {
        inPopup: !0
      }), CI = (0, yL.g)(GL.l, null !== aI), wI = null !== CI.subscription && CI.subscription.info.currentPeriodEnd <= Date.now();
      if (HI) return (0, pI.jsx)(QI, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: vI
      });
      if (null === TI || CI.loading) return (0, pI.jsx)(iI, {});
      if (null !== aI && wI) return aI;
      const mI = null === XI ? (0, GL.o)(TI, eI) : (0, GL.o)((0, GL.d)(TI, XI.from.levels), XI.cores);
      if (null === mI) return 0 === TI.length ? KI : SI;
      const sI = (0, SL.f)(yI, mI.pkg, "long"),
        WI = 1 === eI;
      let FI = "creatorPurchase:planNeedsBigger";
      return null !== XI ? FI = WI ? "creatorPurchase:planUpgrade_one" : "creatorPurchase:planUpgrade_other" : mI.cores === eI && (FI = WI ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: yI(FI, {
            item: LI,
            count: eI,
            cores: mI.cores,
            price: sI,
            lock: (0, KL.bb)(bI.g)
          })
        }), null !== XI && (0, pI.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: yI("memberCores:upgradeStartsToday")
        }), (0, pI.jsx)(UI.d, {
          notice: BI,
          className: "CreatorPurchaseNotice"
        }), (null === BI || void 0 === BI ? void 0 : BI.offersRestore) && (0, pI.jsx)(HL.f, {}), (0, pI.jsx)(dI, {
          disabled: JI,
          loading: cI,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${AI}:${mI.cores}`
          },
          onBuy: () => {
            !async function() {
              const II = function(II) {
                  return `creatorMembership:${II}`
                }(AI),
                LI = await (null === XI ? hI(mI, II) : zI(XI.from, mI, II));
              "completed" === (null === LI || void 0 === LI ? void 0 : LI.kind) && fI()
            }()
          },
          children: yI(null === XI ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, vL.c)() && (0, pI.jsx)(vL.b, {
          pkg: mI.pkg
        })]
      })
    }

    function JL(II) {
      var LI, eI;
      let {
        cores: AI,
        appStorePlanChange: XI,
        tooFewSold: aI,
        ...KI
      } = II;
      const SI = (0, yL.g)(GL.l, !0),
        fI = (0, uL.j)(SI),
        GI = null !== (LI = null === (eI = SI.subscription) || void 0 === eI ? void 0 : eI.storePage) && void 0 !== LI ? LI : null;
      if (SI.loading) return (0, pI.jsx)(iI, {});
      if (SI.loadFailed && !SI.loaded) return (0, pI.jsx)(QI, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: SI.reload
      });
      if (null === fI) {
        const II = XI && (0, vL.c)() && "appStore" === (null === GI || void 0 === GI ? void 0 : GI.store) ? GI.url : null;
        return null === II ? KI.noPlan : (0, pI.jsx)(BL, {
          url: II,
          cores: AI,
          sku: KI.sku,
          tooFewSold: aI
        })
      }
      return (0, pI.jsx)(cL, {
        ...KI,
        upgrading: {
          from: fI,
          cores: AI
        },
        heldPlan: null,
        tooFewSold: KI.noPlan
      })
    }

    function BL(II) {
      let {
        url: LI,
        cores: eI,
        sku: AI,
        tooFewSold: XI
      } = II;
      const {
        t: aI
      } = (0, uI.C)(), {
        plans: KI,
        loadFailed: fI,
        retry: GI
      } = (0, uL.e)(SI.e, {
        inPopup: !0
      });
      return fI ? (0, pI.jsx)(QI, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: GI
      }) : null === KI ? (0, pI.jsx)(iI, {}) : null === (0, GL.o)(KI, eI) ? XI : (0, pI.jsx)(JI.W, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: AI
        },
        onClick: () => {
          (0, TL.g)(LI).catch((() => {}))
        },
        children: aI("memberCores:changePlanInStore", {
          store: fL.k.appStore
        })
      })
    }
    var hL = eI(9824);
    const pL = {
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

    function zL(II) {
      let {
        shortfall: LI,
        plural: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, uI.C)(), aI = pL.freeFrom[eI];
      return (0, pI.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: AI(aI, {
          memberships: (0, aL.e)(XI.code, aI, LI.toEnd),
          date: (0, LL.d)(XI.code, aI, LI.until)
        })
      })
    }

    function dL(II) {
      let {
        shortfall: LI,
        price: eI,
        item: AI,
        sku: XI,
        onOpenMemberCores: aI,
        onPaid: KI,
        onLogIn: SI
      } = II;
      const {
        t: fI
      } = (0, uI.C)(), GI = (0, AL.useMemberCorePlansSold)(), yI = 1 === LI.shortBy ? "one" : "other", TI = pL["ownTooFew" === LI.kind ? "more" : "free"][yI], HI = (0, pI.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: fI(TI, {
          count: LI.shortBy
        })
      }), vI = (0, pI.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: fI("creatorPurchase:coresNotSoldHere")
      }), cI = GI && (0, hL.d)(LI), BI = II => (0, pI.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: fI("creatorPurchase:noPlanGivesCores", {
          cores: String(II)
        })
      }), hI = (0, pI.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: fI("creatorPurchase:coresRanOutHint")
      }), zI = GI && LI.upgradeTo <= eL.y[eL.y.length - 1], dI = (0, pI.jsx)(JI.W, {
        className: "CreatorPurchaseMemberCores",
        href: XL.e,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: XI
        },
        onClick: aI,
        children: fI("memberCores:title")
      }), CI = GI && "ownTooFew" === LI.kind && !cI, wI = (0, pI.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: fI("creatorPurchase:planCantGrow")
      }), mI = (0, pI.jsxs)(pI.Fragment, {
        children: [!AL.memberCoreUpgradesOffered && wI, dI]
      });
      return (0, hL.j)(LI, GI) ? (0, pI.jsx)(cL, {
        item: AI,
        coresNeeded: eI,
        sku: XI,
        upgrading: null,
        heldPlan: (0, pI.jsxs)(pI.Fragment, {
          children: [HI, hI, dI]
        }),
        noPlan: (0, pI.jsxs)(pI.Fragment, {
          children: [HI, vI]
        }),
        tooFewSold: (0, pI.jsxs)(pI.Fragment, {
          children: [HI, BI(eI)]
        }),
        onPaid: KI,
        onLogIn: SI
      }) : (0, pI.jsxs)(pI.Fragment, {
        children: [HI, "ownTooFew" === LI.kind && !GI && vI, "locked" === LI.kind && (0, pI.jsx)(zL, {
          shortfall: LI,
          plural: yI
        }), "freeable" === LI.kind && (0, pI.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: fI(pL.freeHint[yI])
        }), cI && hI, ("freeable" === LI.kind || "locked" === LI.kind || cI || CI && !zI) && dI, zI && (0, pI.jsx)(JL, {
          cores: LI.upgradeTo,
          item: AI,
          coresNeeded: eI,
          sku: XI,
          noPlan: CI ? mI : null,
          appStorePlanChange: CI,
          tooFewSold: (0, pI.jsxs)(pI.Fragment, {
            children: [BI(LI.upgradeTo), dI]
          }),
          onPaid: KI,
          onLogIn: SI
        })]
      })
    }
    const CL = {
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
      wL = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      mL = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function UL() {
      return kI.e.refetchWhileShown()
    }

    function sL(II) {
      let {
        price: LI,
        item: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, uI.C)(), aI = (0, IL.b)(6e4), KI = 1 === LI ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, pI.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: AI(KI, {
          count: LI,
          item: eI,
          date: (0, LL.d)(XI.code, KI, aI + bI.g)
        })
      })
    }

    function WL(II) {
      return II.prompt.isTest || bI.h ? (0, pI.jsx)(lL, {
        ...II
      }) : (0, pI.jsx)(FL, {
        prompt: II.prompt
      })
    }

    function FL(II) {
      let {
        prompt: LI
      } = II;
      const {
        t: eI
      } = (0, uI.C)();
      return (0, pI.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pI.jsx)(OI, {
          title: eI("creatorPurchase:titleJoin", {
            item: LI.name
          }),
          aside: null
        }), (0, pI.jsx)(ZI, {
          prompt: LI,
          price: !1
        }), (0, pI.jsx)(VI, {
          ending: mL,
          item: LI.name
        })]
      })
    }

    function lL(II) {
      var LI;
      let {
        prompt: eI,
        buy: AI,
        onOpenMemberCores: XI,
        onLogIn: aI
      } = II;
      const {
        t: KI
      } = (0, uI.C)(), SI = (0, oI.i)(kI.e, !1), {
        reading: fI,
        read: GI
      } = RI(kI.e, {
        skip: eI.isTest,
        watch: UL
      }), yI = (0, HI.useCallback)((() => {
        GI()
      }), [GI]), {
        step: vI,
        purchase: cI,
        onPaid: JI
      } = rI({
        prompt: eI,
        buy: AI,
        store: kI.e,
        data: SI.data,
        spendable: II => II.freeCores,
        shortOutcome: "notEnoughCores",
        endings: CL,
        gaveUp: wL,
        onShort: yI
      }), BI = fI || SI.failed ? null : SI.data, hI = null === BI && !eI.isTest, zI = eI.isTest || null === BI ? null : (0, hL.c)(BI, eI.price, Date.now()), CI = "choose" === vI.kind && hI && SI.failed && !fI, wI = eI.name, mI = !eI.isTest && (fI || !SI.failed) && "ended" !== vI.kind, UI = "choose" === vI.kind && null === zI && !CI, sI = ("choose" === vI.kind || "awaiting" === vI.kind) && !UI;
      return (0, pI.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pI.jsx)(OI, {
          title: KI("creatorPurchase:titleJoin", {
            item: wI
          }),
          aside: mI && (0, pI.jsx)(TI.e, {
            amount: null !== (LI = null === BI || void 0 === BI ? void 0 : BI.freeCores) && void 0 !== LI ? LI : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, pI.jsx)("span", {
              children: KI("creatorPurchase:free")
            })
          })
        }), (0, pI.jsx)(ZI, {
          prompt: eI,
          price: sI && (0, pI.jsx)(TI.e, {
            amount: eI.price,
            className: "CreatorPurchasePrice"
          })
        }), eI.isTest && (0, pI.jsx)(MI, {
          kind: "membership"
        }), CI && (0, pI.jsx)(QI, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            GI()
          }
        }), "choose" === vI.kind && null !== zI && (0, pI.jsx)(dL, {
          shortfall: zI,
          price: eI.price,
          item: wI,
          sku: eI.sku,
          onOpenMemberCores: XI,
          onPaid: JI,
          onLogIn: aI
        }), UI && (0, pI.jsxs)(pI.Fragment, {
          children: [!eI.isTest && (0, pI.jsx)(sL, {
            price: eI.price,
            item: wI
          }), (0, pI.jsx)(dI, {
            disabled: hI,
            loading: hI,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: eI.sku
            },
            onBuy: cI,
            children: (0, pI.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [KI("creatorPurchase:join"), (0, pI.jsx)("span", {
                children: "\xb7"
              }), (0, pI.jsx)(TI.e, {
                amount: eI.price
              })]
            })
          }, hI ? "awaitingCores" : "ready")]
        }), ("awaiting" === vI.kind || "buying" === vI.kind) && (0, pI.jsx)(jI, {
          hint: "awaiting" === vI.kind ? KI("creatorPurchase:awaitingCores") : KI("creatorPurchase:joining", {
            item: wI
          }),
          label: KI("creatorPurchase:join")
        }), "ended" === vI.kind && (0, pI.jsx)(VI, {
          ending: vI.ending,
          item: wI
        })]
      })
    }
    const nL = 600,
      DL = [{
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

    function OL(II) {
      let {
        prompt: LI,
        gate: eI,
        close: AI
      } = II;
      const {
        t: XI
      } = (0, uI.C)(), {
        wrapperProps: aI
      } = hI(eI);
      return (0, pI.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${nL}ms`
        },
        children: [(0, pI.jsx)(OI, {
          title: XI("creatorPurchase:got", {
            item: LI.name
          }),
          aside: LI.isTest && (0, pI.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: XI("creatorPurchase:testBadge")
          })
        }), (0, pI.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, pI.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, pI.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, pI.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: DL.map(((II, LI) => {
                let {
                  angle: eI,
                  reach: AI,
                  delayMs: XI,
                  colour: aI,
                  size: KI,
                  spin: SI
                } = II;
                const fI = eI * Math.PI / 180;
                return (0, pI.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${aI}`,
                  style: {
                    "--x": Math.cos(fI) * AI,
                    "--y": Math.sin(fI) * AI,
                    "--angle": `${eI}deg`,
                    "--delay": `${XI}ms`,
                    "--size": KI,
                    "--spin": `${SI}deg`
                  }
                }, LI)
              }))
            }), (0, pI.jsx)(NI, {
              icon: LI.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, pI.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== LI.description && (0, pI.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: LI.description
            }), (0, pI.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...aI,
              children: (0, pI.jsx)(JI.k, {
                padDefaultFocus: !0,
                onClick: () => {
                  eI.takeClick() && AI()
                },
                children: XI("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function ML(II) {
      const {
        prompt: LI
      } = II;
      let eI = !1,
        AI = !1,
        XI = () => {},
        uI = null;
      const yI = () => {
          uI ??= function(II) {
            const LI = new BI(nL, (() => performance.now())),
              eI = aI.NotificationProvider.showCustomPopup({
                body: eI => (0, pI.jsx)(OL, {
                  prompt: II,
                  gate: LI,
                  close: eI
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  LI.isReady() && eI.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return eI.tearDownNotification
          }(LI)
        },
        TI = () => {
          AI || XI()
        };

      function HI(II) {
        return async LI => {
          AI = !0;
          try {
            const AI = await II(LI);
            return "purchased" === AI && (eI = !0, yI(), XI()), AI
          } finally {
            AI = !1
          }
        }
      }
      const vI = aI.NotificationProvider.showCustomPopup({
        body: LI => {
          XI = LI;
          const eI = () => {
            LI(), (0, SI.e)()
          };
          return "membership" === II.kind ? (0, pI.jsx)(WL, {
            prompt: II.prompt,
            buy: HI(II.buy),
            onOpenMemberCores: () => {
              LI(), (0, GI.c)(II.prompt)
            },
            onLogIn: eI
          }) : (0, pI.jsx)(PI, {
            prompt: II.prompt,
            buy: HI(II.buy),
            onLogIn: eI,
            onOpenStore: () => {
              LI(), (0, fI.r)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: TI,
        onExitButton: TI,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: vI.getResult().then((() => (eI || (0, KI.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: LI.sku
        }), eI ? "purchased" : "declined"))),
        showSuccess: yI,
        close: () => {
          var II;
          vI.tearDownNotification(), null === (II = uI) || void 0 === II || II()
        }
      }
    }
    const NL = 24e4;
    let ZL = null;

    function jL(II, LI) {
      const eI = II.waitingBuy;
      II.waitingBuy = null, null === eI || void 0 === eI || eI.settle(LI)
    }

    function QL(II, LI) {
      AI.gameBridge.send("answerCreatorPurchase", {
        FS: II,
        accepted: !0,
        lS: LI
      })
    }

    function iL(II) {
      AI.gameBridge.send("answerCreatorPurchase", {
        FS: II,
        accepted: !1,
        lS: 0
      })
    }

    function VL(II) {
      return "notEnoughCores" === II || "alreadyMember" === II ? (console.warn(`Creator purchase: a product prompt got the membership state ${II}`), "failed") : II
    }

    function EL(II) {
      return "notEnough" === II ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : II
    }

    function xL(II, LI) {
      const eI = {
          sku: II.cpSku,
          name: II.cpName,
          description: II.cpDescription,
          icon: II.cpIcon,
          price: II.cpPrice,
          gameName: II.cpGameName,
          isTest: II.cpIsTest
        },
        AI = II => eI => function(II, LI, eI) {
          return new Promise((AI => {
            const XI = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${II.FS}`), jL(II, "failed")
            }), NL);
            II.waitingBuy = {
              lS: LI,
              settle: II => {
                clearTimeout(XI), AI(eI(II))
              }
            }, QL(II.FS, LI)
          }))
        }(LI, eI, II);
      return "product" === II.cpProductKind ? {
        kind: "product",
        prompt: eI,
        buy: AI(VL)
      } : {
        kind: "membership",
        prompt: eI,
        buy: AI(EL)
      }
    }

    function YL(II) {
      const LI = II;
      "prompt" === LI.cpMsg ? function(II) {
        var LI;
        if ((null === (LI = ZL) || void 0 === LI ? void 0 : LI.FS) === II.cpPromptId) return void(ZL.declined ? iL(ZL.FS) : null !== ZL.waitingBuy && QL(ZL.FS, ZL.waitingBuy.lS));
        const eI = {
            FS: II.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          AI = ML(xL(II, eI));
        eI.close = AI.close, eI.showSuccess = AI.showSuccess, ZL = eI, (0, XI.b)((() => {
          eI.ended = !0, AI.close(), jL(eI, "failed"), ZL === eI && (ZL = null)
        })), AI.result.then((II => {
          "declined" !== II || eI.ended || (eI.declined = !0, iL(eI.FS))
        }))
      }(LI) : "state" === LI.cpMsg ? function(II) {
        const {
          cpPromptId: LI,
          cpState: eI
        } = II, AI = ZL, XI = "notEnough" === eI || "notEnoughCores" === eI;
        (null === AI || void 0 === AI ? void 0 : AI.FS) !== LI || AI.ended || XI && null === AI.waitingBuy || (XI || (AI.ended = !0), "closed" === eI || null === AI.waitingBuy ? AI.close() : "purchased" === eI && AI.showSuccess(), jL(AI, "closed" === eI ? "failed" : eI))
      }(LI) : console.warn("Creator purchase: unknown game message", II)
    }
  },
  9824: (II, LI, eI) => {
    function AI(II, LI) {
      return II.active.reduce(((II, LI) => II + LI.cores), LI)
    }

    function XI(II, LI, eI) {
      const XI = LI - II.freeCores;
      if (XI <= 0) return null;
      const aI = AI(II, LI);
      if (II.ownedCores < LI) return {
        shortBy: XI,
        kind: "ownTooFew",
        owned: II.ownedCores,
        delegated: aI - LI,
        upgradeTo: aI
      };
      const KI = aI - II.ownedCores;
      let SI = 0;
      const fI = [],
        GI = [];
      for (const AI of II.active) AI.unlocked || AI.lockedUntil <= eI ? (SI += AI.cores, fI.push(AI)) : GI.push(AI);
      if (SI >= KI) return {
        shortBy: XI,
        kind: "freeable",
        upgradeTo: aI
      };
      GI.sort(((II, LI) => II.lockedUntil - LI.lockedUntil));
      let uI = eI;
      for (const AI of GI) {
        if (SI >= KI && AI.lockedUntil > uI) break;
        uI = AI.lockedUntil, fI.push(AI), SI += AI.cores
      }
      fI.sort(((II, LI) => LI.cores - II.cores));
      const yI = [];
      let TI = 0,
        HI = 0;
      for (const [AI, JI] of fI.entries()) {
        if (TI >= KI) break;
        yI.push(JI), TI += JI.cores, HI = AI
      }
      const vI = yI[yI.length - 1],
        cI = fI.findLast(((II, LI) => LI > HI && TI - vI.cores + II.cores >= KI));
      return void 0 !== cI && (yI[yI.length - 1] = cI), {
        shortBy: XI,
        kind: "locked",
        until: uI,
        toEnd: yI,
        upgradeTo: aI
      }
    }

    function aI(II, LI) {
      return LI && "ownTooFew" === (null === II || void 0 === II ? void 0 : II.kind) && 0 === II.owned && 0 === II.delegated
    }

    function KI(II) {
      return "ownTooFew" === II.kind && 0 === II.owned && II.delegated > 0
    }
    eI.d(LI, {
      c: () => XI,
      d: () => KI,
      h: () => AI,
      j: () => aI
    })
  },
  39278: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73);
    const XI = 2e3,
      aI = 10;

    function KI(II) {
      let {
        waiting: LI,
        store: eI,
        data: KI,
        arrived: SI,
        onArrived: fI,
        onGaveUp: GI
      } = II;
      const uI = (0, AI.useRef)({
        arrived: SI,
        onArrived: fI,
        onGaveUp: GI
      });
      uI.current = {
        arrived: SI,
        onArrived: fI,
        onGaveUp: GI
      }, (0, AI.useEffect)((() => {
        LI && uI.current.arrived(KI) && uI.current.onArrived()
      }), [LI, KI]), (0, AI.useEffect)((() => {
        if (!LI) return;
        let II, AI = !1,
          KI = 0;
        const SI = () => {
            II = setTimeout((() => {
              fI()
            }), XI)
          },
          fI = async () => {
            KI++, await eI.refresh(), AI || uI.current.arrived(eI.getState().data) || (KI >= aI ? uI.current.onGaveUp() : SI())
          };
        return SI(), () => {
          AI = !0, clearTimeout(II)
        }
      }), [LI, eI])
    }
  },
  9835: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(1438);

    function XI(II, LI, eI) {
      return (0, AI.c)(II, LI, function(II) {
        return 6e4 * Math.ceil(II / 6e4)
      }(eI), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9850: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(1438);

    function XI(II, LI, eI) {
      const XI = (0, AI.o)(II, LI),
        aI = eI.map((II => {
          let {
            membershipName: LI,
            game: eI
          } = II;
          return null === eI ? LI : (0, AI.y)(XI, "memberCores:membershipInGame", {
            membership: LI,
            game: eI.name
          })
        }));
      return new Intl.ListFormat(XI, {
        type: "conjunction"
      }).format(aI)
    }
  },
  9772: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      f: () => TI,
      h: () => yI
    });
    var AI = eI(73),
      XI = eI(4563),
      aI = eI(1905),
      KI = eI(2102),
      SI = eI(1367),
      fI = eI(1374);
    class GI extends XI.e {
      constructor() {
        super("MemberCore delegations", ((II, LI) => aI.b.makeSocialApiRequest("/social/membercores/mine", II, {}, {
          retries: LI ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(KI.d, "memberships")
      }
      async end(II) {
        const LI = {
            delegationId: II
          },
          eI = await this.send("/social/membercores/end", LI);
        return "ended" === eI.outcome && this.refresh(), eI
      }
      async endLockNow(II) {
        const LI = {
          delegationId: II
        };
        await this.send("/social/membercores/end-lock-now", LI), this.refresh()
      }
      async send(II, LI) {
        return await aI.b.makeSocialApiRequest(II, await fI.userContextManager.getCurrentUserContext(), LI, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const uI = new GI;

    function yI() {
      const {
        userContext: II
      } = (0, SI.d)();
      (0, AI.useEffect)((() => uI.refetchWhileShown()), []);
      const LI = (0, XI.i)(uI, !0);
      return LI.accountId === II.whamm ? LI : {
        ...LI,
        data: null
      }
    }

    function TI(II, LI) {
      return null !== II && 0 === II.ownedCores && LI.loaded && null === LI.subscription
    }
  },
  9779: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      d: () => GI,
      f: () => KI,
      h: () => uI,
      l: () => SI,
      o: () => aI
    });
    var AI = eI(2665),
      XI = eI(9787);

    function aI(II, LI) {
      var eI;
      return null !== (eI = II.find((II => II.cores >= LI))) && void 0 !== eI ? eI : null
    }

    function KI(II) {
      return II.flatMap((II => {
        const LI = (0, AI.M)(II.productId);
        return null === LI ? (console.warn(`Billing: the MemberCores placement sells ${II.productId}, which is no MemberCore plan`), []) : [{
          cores: LI,
          pkg: II
        }]
      })).sort(((II, LI) => II.cores - LI.cores))
    }
    const SI = {
      entitlementId: AI.F,
      placementId: AI.Q
    };

    function fI(II) {
      return II.flatMap((II => {
        const LI = (0, AI.M)(II);
        return null === LI ? (console.warn(`Billing: a MemberCore subscription can change to ${II}, which is no MemberCore plan`), []) : [LI]
      }))
    }

    function GI(II, LI) {
      return II.filter((II => LI.includes(II.cores)))
    }

    function uI(II, LI, eI) {
      if (null === II) return new Map;
      let AI = [];
      return II.date.renews ? null !== LI && (AI = (0, XI.c)(eI, LI)) : AI = eI, new Map(AI.map((LI => {
        let {
          delegationId: eI
        } = LI;
        return [eI, II.date.at]
      })))
    }
  },
  9792: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      g: () => HI,
      j: () => TI
    });
    var AI = eI(73),
      XI = eI(2665),
      aI = eI(4973),
      KI = eI(2629),
      SI = eI(9772),
      fI = eI(9779),
      GI = eI(5178);

    function uI(II) {
      return null !== II && II.info.store === (0, KI.getBillingStore)()
    }

    function yI(II) {
      return (0, AI.useMemo)((() => null === II ? [] : (0, fI.c)(II)), [II])
    }

    function TI(II) {
      let {
        subscription: LI,
        reload: eI
      } = II;
      const AI = yI(uI(LI) ? LI.actions.changeTo : null);
      return KI.memberCoreUpgradesOffered && null !== LI && 0 !== AI.length ? {
        subscription: LI,
        levels: AI,
        reload: eI
      } : null
    }

    function HI(II) {
      let {
        subscription: LI
      } = II;
      const eI = uI(LI),
        AI = yI(eI ? LI.actions.changeAtRenewalTo : null),
        aI = eI ? LI.info.pendingProductId : null,
        KI = null === aI ? null : (0, XI.M)(aI);
      return null === LI || 0 === AI.length && null === KI ? null : {
        subscription: LI,
        levels: AI,
        movingTo: KI
      }
    }
    const vI = {
      placementId: XI.Q,
      plan: {
        item: XI.Q
      },
      loadPreview: null
    };

    function cI(II) {
      let {
        inPopup: LI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eI = (0, KI.useMemberCorePlansSold)(),
        {
          offer: uI,
          purchaseUnderWay: yI,
          notice: TI,
          subscribeHeld: HI,
          mountedRef: cI,
          checkOut: JI,
          retry: BI
        } = (0, GI.k)(vI, II),
        [hI, pI] = (0, AI.useState)(!1);
      let zI = null;
      return eI && "unavailable" !== (null === uI || void 0 === uI ? void 0 : uI.kind) ? "loaded" === (null === uI || void 0 === uI ? void 0 : uI.kind) && (zI = (0, fI.f)(uI.packages)) : zI = [], {
        plans: zI,
        loadFailed: eI && "loadFailed" === (null === uI || void 0 === uI ? void 0 : uI.kind),
        retry: BI,
        purchaseUnderWay: yI || hI,
        subscribeHeld: HI,
        notice: TI,
        subscribePlan: async function(II, eI) {
          if ((0, aI.c)() && !LI) {
            pI(!0);
            const LI = await (0, aI.g)((0, XI.J)(II.cores), II.pkg);
            if (!cI.current) return null;
            if (pI(!1), !LI) return null
          }
          const AI = await JI(II.pkg, eI);
          return "completed" === (null === AI || void 0 === AI ? void 0 : AI.kind) && SI.e.refresh(), AI
        },
        changePlan: async function(II, LI, eI) {
          const AI = await JI(LI.pkg, eI, II.subscription.key);
          return "completed" === (null === AI || void 0 === AI ? void 0 : AI.kind) && (SI.e.refresh(), cI.current && II.reload()), AI
        }
      }
    }
  },
  9801: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI,
      g: () => hI
    });
    var AI = eI(73),
      XI = eI(4654),
      aI = eI(4648),
      KI = eI(162),
      SI = eI(1367),
      fI = eI(2102),
      GI = eI(2629),
      uI = eI(4713),
      yI = eI(5e3),
      TI = eI(5003),
      HI = eI(4987),
      vI = eI(4638),
      cI = eI(4640);

    function JI(II, LI) {
      let {
        customerInfo: eI
      } = II;
      const AI = (0, KI.b)(eI.entitlements, LI);
      if (void 0 !== AI) return Object.entries(eI.subscriptions).find((II => {
        let [, LI] = II;
        return LI.productId === AI.productId && LI.store === AI.store && !(0, XI.n)(LI.status)
      }))
    }

    function BI(II) {
      var LI;
      return null !== (LI = II.pendingProductId) && void 0 !== LI ? LI : II.productId
    }

    function hI(II, LI) {
      var eI;
      const {
        userContext: XI
      } = (0, SI.d)(), hI = (0, GI.usePurchasesAllowed)(), pI = LI && hI, zI = null !== (eI = null === II || void 0 === II ? void 0 : II.placementId) && void 0 !== eI ? eI : null, dI = (0, AI.useRef)(II);
      dI.current = II;
      const [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(!1), [FI, lI] = (0, AI.useState)(null), [nI, DI] = (0, AI.useState)(0);
      (0, AI.useEffect)((() => {
        if (!pI) return;
        let II = !1;
        const LI = () => {
          (async function(II) {
            var LI, eI;
            const [AI, XI] = await Promise.all([(0, cI.getBillingClient)().getSubscriptions(), null === II ? [] : (0, vI.k)(II.placementId)]), aI = void 0 === (null === II || void 0 === II ? void 0 : II.renewalPlacementIdOf) ? void 0 : JI(AI, II.entitlementId), KI = void 0 === aI ? null : null !== (LI = null === II || void 0 === II || null === (eI = II.renewalPlacementIdOf) || void 0 === eI ? void 0 : eI.call(II, BI(aI[1]))) && void 0 !== LI ? LI : null;
            return [AI, null === KI ? XI : await (0, vI.k)(KI)]
          })(dI.current).then((LI => {
            let [eI, AI] = LI;
            II || (wI({
              for: XI,
              answer: eI,
              packages: AI
            }), UI(!1))
          }), (LI => {
            console.error("Billing: loading the player's subscriptions failed:", LI), II || UI(!0)
          }))
        };
        LI();
        const eI = fI.d.addRefetchListener("billing", LI);
        return () => {
          II = !0, eI()
        }
      }), [pI, XI, zI, nI]);
      const OI = pI && null !== II && null !== CI && CI.for === XI,
        MI = OI ? function(II, LI, eI, AI) {
          var XI, SI;
          const fI = (0, HI.b)(II.customerInfo, LI, AI),
            uI = null === fI ? void 0 : JI(II, LI);
          if (null === fI || void 0 === uI) return null;
          const [TI, vI] = uI, cI = (0, GI.getBillingStore)(), hI = (0, GI.getBillingSurface)(), pI = BI(vI), zI = vI.store === cI && null !== (XI = eI.find((II => II.productId === pI))) && void 0 !== XI ? XI : null;
          return {
            key: TI,
            info: vI,
            actions: (0, yI.i)(null !== (SI = (0, KI.b)(II.actions, TI)) && void 0 !== SI ? SI : aI.p, vI, hI),
            date: fI,
            pkg: zI,
            storePage: (0, yI.f)(vI, hI)
          }
        }(CI.answer, II.entitlementId, CI.packages, Date.now()) : null;
      const NI = pI && null !== II && mI;
      return {
        subscription: MI,
        loaded: OI,
        loading: pI && null !== II && !OI && !NI,
        loadFailed: NI,
        busy: sI,
        errorKey: FI,
        change: async function(II, LI) {
          if (null === MI || sI || (0, TI.d)(XI)) return !1;
          if (void 0 !== LI && !await LI()) return !1;
          WI(!0), lI(null);
          try {
            const LI = await
            function(II, LI) {
              const eI = (0, cI.getBillingClient)();
              switch (LI) {
                case "cancel":
                  return eI.cancelSubscription(II);
                case "resume":
                  return eI.resumeSubscription(II);
                default:
                  return eI.changeSubscriptionAtRenewal(II, LI.changeAtRenewalTo)
              }
            }(MI.key, II);
            return wI((II => null === II ? null : {
              ...II,
              for: XI,
              answer: LI
            })), (0, uI.h)(), !1
          } catch (eI) {
            return (0, TI.i)(eI, lI), !0
          } finally {
            WI(!1)
          }
        },
        openManagePage: async function() {
          if (null !== MI && !sI && !(0, TI.d)(XI)) {
            WI(!0), lI(null);
            try {
              await (0, TI.g)(MI.key)
            } catch (II) {
              (0, TI.i)(II, lI)
            } finally {
              WI(!1)
            }
          }
        },
        reload: function() {
          UI(!1), DI((II => II + 1))
        }
      }
    }
  },
  9533: (II, LI, eI) => {
    function AI(II) {
      let LI = aI[II];
      const eI = II.split(" ");
      if (eI.splice(eI.length - 2, 2), eI.length > 0) {
        const II = eI.join(" "),
          AI = XI[II];
        AI && (LI = AI)
      }
      return LI
    }
    eI.d(LI, {
      b: () => aI,
      f: () => AI
    });
    const XI = {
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
      aI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  9522: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      g: () => BI,
      k: () => vI,
      o: () => yI,
      s: () => TI
    });
    var AI = eI(9528),
      XI = eI(9537),
      aI = eI(9533),
      KI = eI(162);
    const SI = new Set(["Air", "Unloaded", "temp"]),
      fI = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      GI = new Set(AI.g);

    function uI(II) {
      var LI;
      return !SI.has(II) && !fI.test(II) && (null === (LI = (0, KI.b)(XI.h, II)) || void 0 === LI ? void 0 : LI.name) === II
    }

    function yI(II) {
      return GI.has(II)
    }

    function TI(II) {
      return uI(II) || yI(II)
    }
    const HI = ["SuperGem", "MemberCore"];

    function vI(II) {
      return HI.includes(II)
    }
    let cI = null;

    function JI() {
      return cI ??= Object.keys(XI.h).filter(uI).sort(((II, LI) => Number(void 0 === XI.h[II].type) - Number(void 0 === XI.h[LI].type))), cI
    }

    function BI(II) {
      var LI, eI;
      return ("GrayscaleArmour" === (null === (LI = (0, KI.b)(XI.h, II)) || void 0 === LI ? void 0 : LI.type) || Object.hasOwn(aI.b, II)) && null !== (eI = (0, aI.f)(II)) && void 0 !== eI ? eI : null
    }
  },
  9787: (II, LI, eI) => {
    function AI(II, LI) {
      let eI = function(II) {
        let LI = 0;
        for (const {
            cores: eI
          }
          of II) LI += eI;
        return LI
      }(II);
      const AI = [],
        XI = [...II].sort(((II, LI) => LI.startedAt - II.startedAt));
      for (const aI of XI) {
        if (eI <= LI) break;
        AI.push(aI), eI -= aI.cores
      }
      return AI
    }
    eI.d(LI, {
      c: () => AI
    })
  },
  9528: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      g: () => XI
    });
    const AI = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      XI = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);