export const id = 177;
export const ids = [177];
export const modules = {
  56141: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      onCreatorPurchaseGameMessage: () => mp
    });
    var EU = aU(2760),
      cU = aU(43280),
      XU = aU(1897),
      dU = aU(2038),
      HU = aU(5869),
      sU = aU(4122),
      hU = aU(6430);
    aU(5602);

    function DU(UU) {
      return `creatorMembership:${UU}`
    }
    var vU = aU(2865),
      AU = aU(1609),
      nU = aU(5559),
      MU = aU(5038),
      KU = aU(76),
      VU = aU(1423),
      bU = aU.n(VU),
      CU = aU(2018),
      rU = aU(40073),
      TU = aU(40078),
      fU = aU(1455);
    const WU = 2100;

    function qU(UU) {
      let {
        disabled: pU = !1,
        loading: aU = !1,
        onBuy: EU,
        analyticsClick: cU,
        children: XU
      } = UU;
      const [HU] = (0, KU.useState)((() => new rU.b(WU, (() => performance.now())))), {
        ready: sU,
        wrapperProps: hU
      } = (0, TU.b)(HU);
      return (0, fU.jsxs)("div", {
        className: bU()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !sU
        }),
        ...hU,
        children: [(0, fU.jsx)(CU.j, {
          disabled: pU,
          loading: aU,
          padDefaultFocus: !0,
          onClick: () => {
            HU.takeClick() && null === document.pointerLockElement && (cU && (0, dU.reportAnalyticsClick)(cU), EU())
          },
          children: XU
        }), (0, fU.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${WU}ms`
          }
        })]
      })
    }
    var lU = aU(5654),
      RU = aU(5832),
      FU = aU(5941),
      PU = aU(5962),
      IU = aU(3166),
      ZU = aU(10582),
      xU = aU(1702),
      zU = aU(1932),
      BU = aU(2926),
      uU = aU(2027);

    function YU(UU) {
      let {
        title: pU,
        aside: aU
      } = UU;
      return (0, fU.jsxs)(xU.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, fU.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: pU
        }), aU]
      })
    }

    function NU(UU) {
      let {
        kind: pU
      } = UU;
      const {
        t: aU
      } = (0, AU.J)();
      return (0, fU.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, fU.jsx)("div", {
          children: aU("creatorPurchase:testFree")
        }), "membership" === pU && (0, fU.jsx)("div", {
          children: aU("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function LU(UU) {
      let {
        icon: pU,
        className: aU
      } = UU;
      return (0, fU.jsxs)("div", {
        className: aU,
        children: [(0, ZU.j)(pU) && (0, fU.jsx)(zU.d, {
          name: pU
        }), !(0, ZU.j)(pU) && (0, fU.jsx)(BU.d, {
          itemName: pU,
          amount: 0
        })]
      })
    }

    function GU(UU) {
      let {
        prompt: pU,
        price: aU
      } = UU;
      return (0, fU.jsxs)("div", {
        className: bU()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(aU)
        }),
        children: [(0, fU.jsx)(LU, {
          icon: pU.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, fU.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, fU.jsx)("b", {
            children: pU.name
          }), "" !== pU.description && (0, fU.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: pU.description
          })]
        }), aU]
      })
    }

    function SU(UU) {
      let {
        hint: pU,
        label: aU
      } = UU;
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: pU
        }), (0, fU.jsx)(CU.j, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: aU
        })]
      })
    }

    function iU(UU) {
      let {
        messageKey: pU,
        onRetry: aU
      } = UU;
      return (0, fU.jsx)(PU.g, {
        messageKey: pU,
        retry: aU,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function jU() {
      return (0, fU.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, fU.jsx)(uU.c, {})
      })
    }

    function eU(UU) {
      let {
        ending: {
          messageKey: pU,
          tone: aU
        },
        item: EU
      } = UU;
      const {
        t: cU
      } = (0, AU.J)();
      return (0, fU.jsx)("div", {
        className: bU()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === aU
        }),
        children: cU(pU, {
          item: EU
        })
      })
    }

    function QU(UU) {
      var pU;
      let {
        shortBy: aU,
        source: EU,
        onPaid: cU,
        onLogIn: XU,
        onOpenStore: dU
      } = UU;
      const {
        t: HU
      } = (0, AU.J)(), {
        bundles: sU,
        loadFailed: hU,
        retry: DU,
        purchaseUnderWay: vU,
        notice: nU,
        buyBundle: VU
      } = (0, lU.c)(aU, XU, {
        tagsShown: !1
      }), [CU, rU] = (0, KU.useState)(null);
      if (hU) return (0, fU.jsx)(iU, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: DU
      });
      if (!sU) return (0, fU.jsx)(jU, {});
      const {
        suggested: TU,
        covers: WU
      } = (0, RU.b)(sU, aU), ZU = null !== (pU = TU.find((UU => UU.sku === CU))) && void 0 !== pU ? pU : TU[0], xU = ZU.amount - aU, zU = WU ? ZU === TU[0] ? "covers" : "upsell" : "short";
      async function BU(UU) {
        const pU = await VU(UU, EU);
        WU && "completed" === pU.kind && cU()
      }
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: TU.map((UU => {
            const pU = UU === ZU;
            return (0, fU.jsxs)("button", {
              type: "button",
              className: bU()("CreatorPurchaseBundle", {
                Selected: pU
              }),
              "aria-pressed": pU,
              disabled: vU,
              onClick: () => {
                rU(UU.sku)
              },
              children: [(0, fU.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, fU.jsx)(MU.j, {
                  amount: UU.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), WU && UU !== TU[0] && (0, fU.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: HU("creatorPurchase:recommended")
                })]
              }), (0, fU.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, FU.f)(UU.package)
              })]
            }, UU.sku)
          }))
        }), WU && xU > 0 && (0, fU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: HU("creatorPurchase:leftOver", {
            amount: xU.toLocaleString()
          })
        }), !WU && (0, fU.jsx)(IU.d, {
          className: "CreatorPurchaseMoreGems",
          onClick: dU,
          children: HU("creatorPurchase:getMoreGems")
        }), (0, fU.jsx)(PU.c, {
          notice: nU,
          className: "CreatorPurchaseNotice"
        }), (0, fU.jsx)(qU, {
          loading: vU,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${ZU.sku}:${zU}`
          },
          onBuy: () => {
            BU(ZU)
          },
          children: HU("general:buy")
        })]
      })
    }
    var tU = aU(3212),
      JU = aU(40443);

    function yU(UU) {
      let {
        prompt: pU,
        buy: aU,
        store: EU,
        data: cU,
        spendable: XU,
        shortOutcome: dU,
        endings: HU,
        gaveUp: sU,
        onShort: hU
      } = UU;
      const DU = (0, tU.b)(),
        [vU, AU] = (0, KU.useState)({
          kind: "choose"
        }),
        nU = (0, KU.useCallback)((() => {
          (async () => {
            let UU;
            AU({
              kind: "buying"
            });
            try {
              UU = await aU(pU.price)
            } catch (cU) {
              console.error("Creator purchase: sending failed", pU.sku, cU), UU = "failed"
            }
            if ("purchased" !== UU) {
              if (DU.current) UU === dU ? (await hU(), DU.current && AU({
                kind: "choose"
              })) : AU({
                kind: "ended",
                ending: HU[UU]
              })
            } else pU.isTest || EU.refresh()
          })()
        }), [aU, HU, DU, hU, pU.isTest, pU.price, pU.sku, dU, EU]);
      (0, JU.c)({
        waiting: "awaiting" === vU.kind,
        store: EU,
        data: cU,
        arrived: UU => null !== UU && XU(UU) >= pU.price,
        onArrived: nU,
        onGaveUp: () => {
          AU({
            kind: "ended",
            ending: sU
          })
        }
      });
      const MU = (0, KU.useCallback)((() => {
        AU((UU => "choose" === UU.kind ? {
          kind: "awaiting"
        } : UU))
      }), []);
      return {
        step: vU,
        purchase: nU,
        onPaid: MU
      }
    }

    function kU(UU) {
      let {
        skip: pU = !1,
        watch: aU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EU = (0, tU.b)(),
        [cU, XU] = (0, KU.useState)(!pU),
        dU = (0, KU.useCallback)((async () => {
          XU(!0), await UU.refresh(), EU.current && XU(!1)
        }), [EU, UU]);
      return (0, KU.useEffect)((() => {
        pU || dU()
      }), [dU, pU]), (0, KU.useEffect)((() => pU || null === aU || void 0 === aU ? void 0 : aU()), [pU, aU]), {
        reading: cU,
        read: dU
      }
    }
    const oU = {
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
      gU = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function mU() {
      return nU.premiumCurrencyWalletStore.refresh()
    }

    function wU(UU) {
      var pU, aU;
      let {
        prompt: EU,
        buy: cU,
        onLogIn: XU,
        onOpenStore: dU
      } = UU;
      const {
        t: HU
      } = (0, AU.J)(), sU = (0, vU.usePurchasesAllowed)(), hU = (0, nU.usePremiumCurrencyWalletState)(), DU = null !== (pU = null === (aU = hU.data) || void 0 === aU ? void 0 : aU.balance) && void 0 !== pU ? pU : null, KU = kU(nU.premiumCurrencyWalletStore, {
        skip: EU.isTest
      }), {
        step: VU,
        purchase: bU,
        onPaid: CU
      } = yU({
        prompt: EU,
        buy: cU,
        store: nU.premiumCurrencyWalletStore,
        data: hU.data,
        spendable: UU => UU.balance,
        shortOutcome: "notEnough",
        endings: oU,
        gaveUp: gU,
        onShort: mU
      }), rU = EU.isTest || null === DU ? 0 : EU.price - DU, TU = null === DU && !EU.isTest, WU = "choose" === VU.kind && TU && hU.failed && !KU.reading, lU = EU.name, RU = "choose" === VU.kind && rU <= 0 && !WU, FU = ("choose" === VU.kind || "awaiting" === VU.kind) && !RU;
      return (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, fU.jsx)(YU, {
          title: HU("creatorPurchase:title", {
            item: lU
          }),
          aside: !EU.isTest && !WU && (0, fU.jsx)(MU.j, {
            amount: DU,
            className: "CreatorPurchaseBalance",
            children: (0, fU.jsx)("span", {
              children: HU("creatorPurchase:owned")
            })
          })
        }), (0, fU.jsx)(GU, {
          prompt: EU,
          price: FU && (0, fU.jsx)(MU.j, {
            amount: EU.price,
            className: "CreatorPurchasePrice"
          })
        }), EU.isTest && (0, fU.jsx)(NU, {
          kind: "product"
        }), WU && (0, fU.jsx)(iU, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            KU.read()
          }
        }), "choose" === VU.kind && rU > 0 && (0, fU.jsxs)(fU.Fragment, {
          children: [(0, fU.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: HU("creatorPurchase:shortBy", {
              amount: rU.toLocaleString()
            })
          }), sU && (0, fU.jsx)(QU, {
            shortBy: rU,
            source: (PU = EU.sku, `creatorProduct:${PU}`),
            onPaid: CU,
            onLogIn: XU,
            onOpenStore: dU
          })]
        }), RU && (0, fU.jsx)(qU, {
          disabled: TU,
          loading: TU,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: EU.sku
          },
          onBuy: bU,
          children: (0, fU.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [HU("general:buy"), (0, fU.jsx)("span", {
              children: "\xb7"
            }), (0, fU.jsx)(MU.j, {
              amount: EU.price
            })]
          })
        }, TU ? "awaitingBalance" : "ready"), ("awaiting" === VU.kind || "buying" === VU.kind) && (0, fU.jsx)(SU, {
          hint: "awaiting" === VU.kind ? HU("creatorPurchase:awaitingGems") : HU("creatorPurchase:buying", {
            item: lU
          }),
          label: HU("general:buy")
        }), "ended" === VU.kind && (0, fU.jsx)(eU, {
          ending: VU.ending,
          item: lU
        })]
      });
      var PU
    }
    var OU = aU(2891),
      Up = aU(10871),
      pp = aU(3436),
      ap = aU(6503),
      Ep = aU(10922),
      cp = aU(2894),
      Xp = aU(3390),
      dp = aU(10942),
      Hp = aU(153),
      sp = aU(6017),
      hp = aU(6046),
      Dp = aU(10880),
      vp = aU(10887),
      Ap = aU(10889),
      np = aU(5005),
      Mp = aU(6240),
      Kp = aU(6010),
      Vp = aU(6028);

    function bp(UU) {
      let {
        item: pU,
        coresNeeded: aU,
        sku: EU,
        upgrading: cU,
        heldPlan: XU,
        noPlan: dU,
        tooFewSold: HU,
        onPaid: sU,
        onLogIn: hU
      } = UU;
      const {
        t: vU
      } = (0, AU.J)(), {
        plans: nU,
        loadFailed: MU,
        retry: KU,
        purchaseUnderWay: VU,
        subscribeHeld: bU,
        notice: CU,
        subscribePlan: rU,
        changePlan: TU
      } = (0, vp.b)(hU, {
        inPopup: !0
      }), WU = (0, Ap.f)(Dp.s, null !== XU), lU = null !== WU.subscription && WU.subscription.info.currentPeriodEnd <= Date.now();
      if (MU) return (0, fU.jsx)(iU, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: KU
      });
      if (null === nU || WU.loading) return (0, fU.jsx)(jU, {});
      if (null !== XU && lU) return XU;
      const RU = null === cU ? (0, Dp.w)(nU, aU) : (0, Dp.w)((0, Dp.i)(nU, cU.from.levels), cU.cores);
      if (null === RU) return 0 === nU.length ? dU : HU;
      async function FU() {
        const UU = DU(EU),
          pU = await (null === cU ? rU(RU, UU) : TU(cU.from, RU, UU));
        "completed" === (null === pU || void 0 === pU ? void 0 : pU.kind) && sU()
      }
      const IU = (0, sp.c)(vU, RU.pkg, "long"),
        ZU = 1 === aU;
      let xU = "creatorPurchase:planNeedsBigger";
      return RU.cores === aU && (xU = ZU ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, fU.jsxs)(fU.Fragment, {
        children: [null === cU && (0, fU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: vU(xU, {
            item: pU,
            count: aU,
            cores: RU.cores,
            price: IU,
            lock: (0, Hp.Z)(OU.f)
          })
        }), (0, fU.jsx)(PU.c, {
          notice: CU,
          className: "CreatorPurchaseNotice"
        }), (null === CU || void 0 === CU ? void 0 : CU.offersRestore) && (0, fU.jsx)(Mp.d, {}), (0, fU.jsx)(qU, {
          disabled: bU,
          loading: VU,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${EU}:${RU.cores}`
          },
          onBuy: () => {
            FU()
          },
          children: vU(null === cU ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), null === cU && (0, fU.jsx)(Vp.c, {}), (0, Kp.e)() && (0, fU.jsx)(Kp.c, {
          pkg: RU.pkg
        })]
      })
    }

    function Cp(UU) {
      var pU, aU;
      let {
        cores: EU,
        appStorePlanChange: cU,
        tooFewSold: XU,
        ...dU
      } = UU;
      const HU = (0, Ap.f)(Dp.s, !0),
        sU = (0, vp.i)(HU),
        hU = null !== (pU = null === (aU = HU.subscription) || void 0 === aU ? void 0 : aU.storePage) && void 0 !== pU ? pU : null;
      if (HU.loading) return (0, fU.jsx)(jU, {});
      if (HU.loadFailed && !HU.loaded) return (0, fU.jsx)(iU, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: HU.reload
      });
      if (null === sU) {
        const UU = cU && (0, Kp.e)() && "appStore" === (null === hU || void 0 === hU ? void 0 : hU.store) ? hU.url : null;
        return null === UU ? dU.noPlan : (0, fU.jsx)(rp, {
          url: UU,
          cores: EU,
          sku: dU.sku,
          tooFewSold: XU
        })
      }
      return (0, fU.jsx)(bp, {
        ...dU,
        upgrading: {
          from: sU,
          cores: EU
        },
        heldPlan: null,
        tooFewSold: dU.noPlan
      })
    }

    function rp(UU) {
      let {
        url: pU,
        cores: aU,
        sku: EU,
        tooFewSold: cU
      } = UU;
      const {
        t: XU
      } = (0, AU.J)(), {
        plans: dU,
        loadFailed: sU,
        retry: hU
      } = (0, vp.b)(HU.c, {
        inPopup: !0
      });
      return sU ? (0, fU.jsx)(iU, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: hU
      }) : null === dU ? (0, fU.jsx)(jU, {}) : null === (0, Dp.w)(dU, aU) ? cU : (0, fU.jsx)(CU.V, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: EU
        },
        onClick: () => {
          (0, np.f)(pU).catch((() => {}))
        },
        children: XU("memberCores:changePlanInStore", {
          store: hp.p.appStore
        })
      })
    }
    var Tp = aU(10908);
    const fp = {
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

    function Wp(UU) {
      let {
        shortfall: pU,
        plural: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, AU.J)(), XU = fp.freeFrom[aU];
      return (0, fU.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: EU(XU, {
          memberships: (0, dp.d)(cU.code, XU, pU.toEnd),
          date: (0, Ep.c)(cU.code, XU, pU.until)
        })
      })
    }

    function qp(UU) {
      let {
        shortfall: pU,
        price: aU,
        item: EU,
        sku: cU,
        onOpenMemberCores: XU,
        onPaid: dU,
        onLogIn: HU
      } = UU;
      const {
        t: sU
      } = (0, AU.J)(), hU = (0, vU.useMemberCorePlansSold)(), DU = 1 === pU.shortBy ? "one" : "other", nU = fp["ownTooFew" === pU.kind ? "more" : "free"][DU], MU = (0, fU.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: sU(nU, {
          count: pU.shortBy
        })
      }), KU = (0, fU.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: sU("creatorPurchase:coresNotSoldHere")
      }), VU = hU && (0, Tp.e)(pU), bU = UU => (0, fU.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: sU("creatorPurchase:noPlanGivesCores", {
          cores: String(UU)
        })
      }), rU = (0, fU.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: sU("creatorPurchase:coresRanOutHint")
      }), TU = hU && pU.upgradeTo <= cp.G[cp.G.length - 1], WU = (0, fU.jsx)(CU.V, {
        className: "CreatorPurchaseMemberCores",
        href: Xp.g,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: cU
        },
        onClick: XU,
        children: sU("memberCores:title")
      }), qU = hU && "ownTooFew" === pU.kind && !VU, lU = (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: sU("creatorPurchase:planCantGrow")
        }), WU]
      }), RU = (0, fU.jsxs)(fU.Fragment, {
        children: ["locked" === pU.kind && (0, fU.jsx)(Wp, {
          shortfall: pU,
          plural: DU
        }), "freeable" === pU.kind && (0, fU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: sU(fp.freeHint[DU])
        })]
      });
      return (0, Tp.j)(pU, hU) ? (0, fU.jsx)(bp, {
        item: EU,
        coresNeeded: aU,
        sku: cU,
        upgrading: null,
        heldPlan: (0, fU.jsxs)(fU.Fragment, {
          children: [MU, rU, WU]
        }),
        noPlan: (0, fU.jsxs)(fU.Fragment, {
          children: [MU, KU]
        }),
        tooFewSold: (0, fU.jsxs)(fU.Fragment, {
          children: [MU, bU(aU)]
        }),
        onPaid: dU,
        onLogIn: HU
      }) : (0, fU.jsxs)(fU.Fragment, {
        children: [MU, "ownTooFew" === pU.kind && !hU && KU, !TU && RU, VU && rU, ("freeable" === pU.kind || "locked" === pU.kind || VU || qU && !TU) && WU, TU && (0, fU.jsx)(Cp, {
          cores: pU.upgradeTo,
          item: EU,
          coresNeeded: aU,
          sku: cU,
          noPlan: qU ? lU : RU,
          appStorePlanChange: !VU,
          tooFewSold: (0, fU.jsxs)(fU.Fragment, {
            children: [bU(pU.upgradeTo), qU && WU, !qU && RU]
          }),
          onPaid: dU,
          onLogIn: HU
        })]
      })
    }
    const lp = {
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
      Rp = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Fp = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function Pp() {
      return Up.e.refetchWhileShown()
    }

    function Ip(UU) {
      let {
        price: pU,
        item: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, AU.J)(), XU = (0, ap.e)(6e4), dU = 1 === pU ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, fU.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: EU(dU, {
          count: pU,
          item: aU,
          date: (0, Ep.c)(cU.code, dU, XU + OU.f)
        })
      })
    }

    function Zp(UU) {
      const {
        t: pU
      } = (0, AU.J)(), {
        prompt: aU
      } = UU;
      return aU.isHeld ? (0, fU.jsx)(xp, {
        prompt: aU,
        title: pU("creatorPurchase:titleMember", {
          item: aU.name
        }),
        children: (0, fU.jsx)(CU.j, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: UU.onClose,
          children: pU("creatorPurchase:ok")
        })
      }) : aU.isTest || OU.h ? (0, fU.jsx)(zp, {
        ...UU
      }) : (0, fU.jsx)(xp, {
        prompt: aU,
        title: pU("creatorPurchase:titleJoin", {
          item: aU.name
        }),
        children: (0, fU.jsx)(eU, {
          ending: Fp,
          item: aU.name
        })
      })
    }

    function xp(UU) {
      let {
        prompt: pU,
        title: aU,
        children: EU
      } = UU;
      return (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, fU.jsx)(YU, {
          title: aU,
          aside: null
        }), (0, fU.jsx)(GU, {
          prompt: pU,
          price: !1
        }), EU]
      })
    }

    function zp(UU) {
      var pU, aU;
      let {
        prompt: EU,
        buy: cU,
        onOpenMemberCores: XU,
        onLogIn: dU
      } = UU;
      const {
        t: HU
      } = (0, AU.J)(), sU = (0, pp.f)(Up.e, !1), {
        reading: hU,
        read: DU
      } = kU(Up.e, {
        skip: EU.isTest,
        watch: Pp
      }), vU = (0, KU.useCallback)((() => {
        DU()
      }), [DU]), {
        step: nU,
        purchase: VU,
        onPaid: bU
      } = yU({
        prompt: EU,
        buy: cU,
        store: Up.e,
        data: sU.data,
        spendable: UU => UU.freeCores,
        shortOutcome: "notEnoughCores",
        endings: lp,
        gaveUp: Rp,
        onShort: vU
      }), CU = hU || sU.failed ? null : sU.data, rU = null === CU && !EU.isTest, TU = EU.isTest || null === CU ? null : (0, Tp.c)(CU, EU.price, Date.now()), WU = "choose" === nU.kind && rU && sU.failed && !hU, lU = EU.name, RU = EU.isTest || sU.failed && !hU || "ended" === nU.kind ? 0 : null !== (pU = null === (aU = sU.data) || void 0 === aU ? void 0 : aU.freeCores) && void 0 !== pU ? pU : 0, FU = "choose" === nU.kind && null === TU && !WU, PU = ("choose" === nU.kind || "awaiting" === nU.kind) && !FU;
      return (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, fU.jsx)(YU, {
          title: HU("creatorPurchase:titleJoin", {
            item: lU
          }),
          aside: RU > 0 && (0, fU.jsx)(MU.c, {
            amount: RU,
            className: "CreatorPurchaseBalance"
          })
        }), (0, fU.jsx)(GU, {
          prompt: EU,
          price: PU && (0, fU.jsx)(MU.c, {
            amount: EU.price,
            className: "CreatorPurchasePrice"
          })
        }), EU.isTest && (0, fU.jsx)(NU, {
          kind: "membership"
        }), WU && (0, fU.jsx)(iU, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            DU()
          }
        }), "choose" === nU.kind && null !== TU && (0, fU.jsx)(qp, {
          shortfall: TU,
          price: EU.price,
          item: lU,
          sku: EU.sku,
          onOpenMemberCores: XU,
          onPaid: bU,
          onLogIn: dU
        }), FU && (0, fU.jsxs)(fU.Fragment, {
          children: [!EU.isTest && (0, fU.jsx)(Ip, {
            price: EU.price,
            item: lU
          }), (0, fU.jsx)(qU, {
            disabled: rU,
            loading: rU,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: EU.sku
            },
            onBuy: VU,
            children: (0, fU.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [HU("creatorPurchase:join"), (0, fU.jsx)("span", {
                children: "\xb7"
              }), (0, fU.jsx)(MU.c, {
                amount: EU.price
              })]
            })
          }, rU ? "awaitingCores" : "ready")]
        }), ("awaiting" === nU.kind || "buying" === nU.kind) && (0, fU.jsx)(SU, {
          hint: "awaiting" === nU.kind ? HU("creatorPurchase:awaitingCores") : HU("creatorPurchase:joining", {
            item: lU
          }),
          label: HU("creatorPurchase:join")
        }), "ended" === nU.kind && (0, fU.jsx)(eU, {
          ending: nU.ending,
          item: lU
        })]
      })
    }
    const Bp = 600,
      Yp = [{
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

    function Np(UU) {
      let {
        prompt: pU,
        gate: aU,
        close: EU
      } = UU;
      const {
        t: cU
      } = (0, AU.J)(), {
        wrapperProps: XU
      } = (0, TU.b)(aU);
      return (0, fU.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Bp}ms`
        },
        children: [(0, fU.jsx)(YU, {
          title: cU("creatorPurchase:got", {
            item: pU.name
          }),
          aside: pU.isTest && (0, fU.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: cU("creatorPurchase:testBadge")
          })
        }), (0, fU.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, fU.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, fU.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, fU.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: Yp.map(((UU, pU) => {
                let {
                  angle: aU,
                  reach: EU,
                  delayMs: cU,
                  colour: XU,
                  size: dU,
                  spin: HU
                } = UU;
                const sU = aU * Math.PI / 180;
                return (0, fU.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${XU}`,
                  style: {
                    "--x": Math.cos(sU) * EU,
                    "--y": Math.sin(sU) * EU,
                    "--angle": `${aU}deg`,
                    "--delay": `${cU}ms`,
                    "--size": dU,
                    "--spin": `${HU}deg`
                  }
                }, pU)
              }))
            }), (0, fU.jsx)(LU, {
              icon: pU.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, fU.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== pU.description && (0, fU.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: pU.description
            }), (0, fU.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...XU,
              children: (0, fU.jsx)(CU.j, {
                padDefaultFocus: !0,
                onClick: () => {
                  aU.takeClick() && EU()
                },
                children: cU("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Lp(UU) {
      const pU = new rU.b(Bp, (() => performance.now())),
        aU = XU.NotificationProvider.showCustomPopup({
          body: aU => (0, fU.jsx)(Np, {
            prompt: UU,
            gate: pU,
            close: aU
          }),
          middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
          middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
          disableExitButton: !0,
          dismiss: () => {
            pU.isReady() && aU.tearDownNotification()
          },
          unlockPointerKey: "CreatorPurchaseSuccess"
        });
      return aU.tearDownNotification
    }

    function Gp(UU) {
      const {
        prompt: pU
      } = UU;
      let aU = !1,
        EU = !1,
        cU = () => {},
        DU = null;
      const vU = () => {
          DU ??= Lp(pU)
        },
        AU = () => {
          EU || cU()
        };

      function nU(UU) {
        return async pU => {
          EU = !0;
          try {
            const EU = await UU(pU);
            return "purchased" === EU && (aU = !0, vU(), cU()), EU
          } finally {
            EU = !1
          }
        }
      }
      const MU = XU.NotificationProvider.showCustomPopup({
        body: pU => {
          cU = pU;
          const aU = () => {
            pU(), (0, HU.c)()
          };
          return "membership" === UU.kind ? (0, fU.jsx)(Zp, {
            prompt: UU.prompt,
            buy: nU(UU.buy),
            onOpenMemberCores: () => {
              pU(), (0, hU.c)(UU.prompt)
            },
            onLogIn: aU,
            onClose: pU
          }) : (0, fU.jsx)(wU, {
            prompt: UU.prompt,
            buy: nU(UU.buy),
            onLogIn: aU,
            onOpenStore: () => {
              pU(), (0, sU.v)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: AU,
        onExitButton: AU,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: MU.getResult().then((() => (aU || pU.isHeld || (0, dU.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: pU.sku
        }), aU ? "purchased" : "declined"))),
        showSuccess: vU,
        close: () => {
          var UU;
          MU.tearDownNotification(), null === (UU = DU) || void 0 === UU || UU()
        }
      }
    }
    const Sp = 24e4;
    let ip = null;

    function jp(UU, pU) {
      const aU = UU.waitingBuy;
      UU.waitingBuy = null, null === aU || void 0 === aU || aU.settle(pU)
    }

    function ep(UU, pU) {
      EU.gameBridge.send("answerCreatorPurchase", {
        YH: UU,
        accepted: !0,
        NH: pU
      })
    }

    function Qp(UU) {
      EU.gameBridge.send("answerCreatorPurchase", {
        YH: UU,
        accepted: !1,
        NH: 0
      })
    }

    function tp(UU) {
      return "notEnoughCores" === UU || "alreadyMember" === UU ? (console.warn(`Creator purchase: a product prompt got the membership state ${UU}`), "failed") : UU
    }

    function Jp(UU) {
      return "notEnough" === UU ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : UU
    }

    function yp(UU, pU, aU) {
      return new Promise((EU => {
        const cU = setTimeout((() => {
          console.warn(`Creator purchase: no answer to Buy on prompt ${UU.YH}`), jp(UU, "failed")
        }), Sp);
        UU.waitingBuy = {
          NH: pU,
          settle: UU => {
            clearTimeout(cU), EU(aU(UU))
          }
        }, ep(UU.YH, pU)
      }))
    }

    function kp(UU, pU) {
      const aU = {
          sku: UU.cpSku,
          name: UU.cpName,
          description: UU.cpDescription,
          icon: UU.cpIcon,
          price: UU.cpPrice,
          gameName: UU.cpGameName,
          isTest: UU.cpIsTest,
          isHeld: UU.cpIsHeld
        },
        EU = UU => aU => yp(pU, aU, UU);
      return "product" === UU.cpProductKind ? {
        kind: "product",
        prompt: aU,
        buy: EU(tp)
      } : {
        kind: "membership",
        prompt: aU,
        buy: EU(Jp)
      }
    }

    function op(UU) {
      var pU;
      if ((null === (pU = ip) || void 0 === pU ? void 0 : pU.YH) === UU.cpPromptId) return void(ip.declined ? Qp(ip.YH) : null !== ip.waitingBuy && ep(ip.YH, ip.waitingBuy.NH));
      const aU = {
          YH: UU.cpPromptId,
          close: () => {},
          showSuccess: () => {},
          ended: !1,
          declined: !1,
          waitingBuy: null
        },
        EU = Gp(kp(UU, aU));
      aU.close = EU.close, aU.showSuccess = EU.showSuccess, ip = aU, (0, cU.e)((() => {
        aU.ended = !0, EU.close(), jp(aU, "failed"), ip === aU && (ip = null)
      })), EU.result.then((UU => {
        "declined" !== UU || aU.ended || (aU.declined = !0, Qp(aU.YH))
      }))
    }

    function gp(UU) {
      const {
        cpPromptId: pU,
        cpState: aU
      } = UU, EU = ip, cU = "notEnough" === aU || "notEnoughCores" === aU;
      (null === EU || void 0 === EU ? void 0 : EU.YH) !== pU || EU.ended || cU && null === EU.waitingBuy || (cU || (EU.ended = !0), "closed" === aU || null === EU.waitingBuy ? EU.close() : "purchased" === aU && EU.showSuccess(), jp(EU, "closed" === aU ? "failed" : aU))
    }

    function mp(UU) {
      const pU = UU;
      "prompt" === pU.cpMsg ? op(pU) : "state" === pU.cpMsg ? gp(pU) : console.warn("Creator purchase: unknown game message", UU)
    }
  },
  40073: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    class EU {
      constructor(UU, pU) {
        this.delayMs = UU, this.now = pU, this.readyAt = null, this.pressStartedAt = null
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
        const UU = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === UU || UU >= this.readyAt)
      }
    }
  },
  10908: (UU, pU, aU) => {
    function EU(UU, pU) {
      return UU.active.reduce(((UU, pU) => UU + pU.cores), pU)
    }

    function cU(UU, pU, aU) {
      const cU = pU - UU.freeCores;
      if (cU <= 0) return null;
      const XU = EU(UU, pU);
      if (UU.ownedCores < pU) return {
        shortBy: cU,
        kind: "ownTooFew",
        owned: UU.ownedCores,
        delegated: XU - pU,
        upgradeTo: XU
      };
      const dU = XU - UU.ownedCores;
      let HU = 0;
      const sU = [],
        hU = [];
      for (const EU of UU.active) EU.unlocked || EU.lockedUntil <= aU ? (HU += EU.cores, sU.push(EU)) : hU.push(EU);
      if (HU >= dU) return {
        shortBy: cU,
        kind: "freeable",
        upgradeTo: XU
      };
      hU.sort(((UU, pU) => UU.lockedUntil - pU.lockedUntil));
      let DU = aU;
      for (const EU of hU) {
        if (HU >= dU && EU.lockedUntil > DU) break;
        DU = EU.lockedUntil, sU.push(EU), HU += EU.cores
      }
      sU.sort(((UU, pU) => pU.cores - UU.cores));
      const vU = [];
      let AU = 0,
        nU = 0;
      for (const [EU, VU] of sU.entries()) {
        if (AU >= dU) break;
        vU.push(VU), AU += VU.cores, nU = EU
      }
      const MU = vU[vU.length - 1],
        KU = sU.findLast(((UU, pU) => pU > nU && AU - MU.cores + UU.cores >= dU));
      return void 0 !== KU && (vU[vU.length - 1] = KU), {
        shortBy: cU,
        kind: "locked",
        until: DU,
        toEnd: vU,
        upgradeTo: XU
      }
    }

    function XU(UU, pU) {
      return pU && "ownTooFew" === (null === UU || void 0 === UU ? void 0 : UU.kind) && 0 === UU.owned && 0 === UU.delegated
    }

    function dU(UU) {
      return "ownTooFew" === UU.kind && 0 === UU.owned && UU.delegated > 0
    }
    aU.d(pU, {
      c: () => cU,
      e: () => dU,
      g: () => EU,
      j: () => XU
    })
  },
  40443: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(76);
    const cU = 2e3,
      XU = 10;

    function dU(UU) {
      let {
        waiting: pU,
        store: aU,
        data: dU,
        arrived: HU,
        onArrived: sU,
        onGaveUp: hU
      } = UU;
      const DU = (0, EU.useRef)({
        arrived: HU,
        onArrived: sU,
        onGaveUp: hU
      });
      DU.current = {
        arrived: HU,
        onArrived: sU,
        onGaveUp: hU
      }, (0, EU.useEffect)((() => {
        pU && DU.current.arrived(dU) && DU.current.onArrived()
      }), [pU, dU]), (0, EU.useEffect)((() => {
        if (!pU) return;
        let UU, EU = !1,
          dU = 0;
        const HU = () => {
            UU = setTimeout((() => {
              sU()
            }), cU)
          },
          sU = async () => {
            dU++, await aU.refresh(), EU || DU.current.arrived(aU.getState().data) || (dU >= XU ? DU.current.onGaveUp() : HU())
          };
        return HU(), () => {
          EU = !0, clearTimeout(UU)
        }
      }), [pU, aU])
    }
  },
  40078: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU) {
      const [pU, aU] = (0, EU.useState)(!1);
      return (0, EU.useEffect)((() => {
        UU.open();
        const pU = setTimeout((() => {
          aU(!0)
        }), UU.delayMs);
        return () => {
          clearTimeout(pU)
        }
      }), [UU]), {
        ready: pU,
        wrapperProps: {
          "data-pad-arming": pU ? void 0 : "",
          onPointerDownCapture: () => {
            UU.pressStarted()
          },
          onKeyDownCapture: pU => {
            if ("Enter" === pU.key || " " === pU.key) return pU.repeat || !UU.isReady() ? (pU.preventDefault(), void pU.stopPropagation()) : void UU.pressStarted()
          }
        }
      }
    }
  },
  10922: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(1609);

    function cU(UU) {
      return 6e4 * Math.ceil(UU / 6e4)
    }

    function XU(UU, pU, aU) {
      return (0, EU.g)(UU, pU, cU(aU), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10942: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(1609);

    function cU(UU, pU, aU) {
      const cU = (0, EU.s)(UU, pU),
        XU = aU.map((UU => {
          let {
            membershipName: pU,
            game: aU
          } = UU;
          return null === aU ? pU : (0, EU.G)(cU, "memberCores:membershipInGame", {
            membership: pU,
            game: aU.name
          })
        }));
      return new Intl.ListFormat(cU, {
        type: "conjunction"
      }).format(XU)
    }
  },
  10871: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      g: () => AU,
      k: () => vU
    });
    var EU = aU(76),
      cU = aU(3436),
      XU = aU(2056),
      dU = aU(2243),
      HU = aU(1482),
      sU = aU(1484);
    class hU extends cU.b {
      constructor() {
        super("MemberCore delegations", ((UU, pU) => XU.e.makeSocialApiRequest("/social/membercores/mine", UU, {}, {
          retries: pU ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(dU.e, "memberships")
      }
      async end(UU) {
        const pU = {
            delegationId: UU
          },
          aU = await this.send("/social/membercores/end", pU);
        return "ended" === aU.outcome && this.refresh(), aU
      }
      async endLockNow(UU) {
        const pU = {
          delegationId: UU
        };
        await this.send("/social/membercores/end-lock-now", pU), this.refresh()
      }
      async send(UU, pU) {
        return await XU.e.makeSocialApiRequest(UU, await sU.userContextManager.getCurrentUserContext(), pU, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const DU = new hU;

    function vU() {
      const {
        userContext: UU
      } = (0, HU.d)();
      (0, EU.useEffect)((() => DU.refetchWhileShown()), []);
      const pU = (0, cU.f)(DU, !0);
      return pU.accountId === UU.whamm ? pU : {
        ...pU,
        data: null
      }
    }

    function AU(UU, pU) {
      return null !== UU && 0 === UU.ownedCores && pU.loaded && null === pU.subscription
    }
  },
  10880: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      i: () => hU,
      m: () => dU,
      p: () => DU,
      s: () => HU,
      w: () => XU
    });
    var EU = aU(2894),
      cU = aU(10882);

    function XU(UU, pU) {
      var aU;
      return null !== (aU = UU.find((UU => UU.cores >= pU))) && void 0 !== aU ? aU : null
    }

    function dU(UU) {
      return UU.flatMap((UU => {
        const pU = (0, EU.Q)(UU.productId);
        return null === pU ? (console.warn(`Billing: the MemberCores placement sells ${UU.productId}, which is no MemberCore plan`), []) : [{
          cores: pU,
          pkg: UU
        }]
      })).sort(((UU, pU) => UU.cores - pU.cores))
    }
    const HU = {
      entitlementId: EU.K,
      placementId: EU.U
    };

    function sU(UU) {
      return UU.flatMap((UU => {
        const pU = (0, EU.Q)(UU);
        return null === pU ? (console.warn(`Billing: a MemberCore subscription can change to ${UU}, which is no MemberCore plan`), []) : [pU]
      }))
    }

    function hU(UU, pU) {
      return UU.filter((UU => pU.includes(UU.cores)))
    }

    function DU(UU, pU, aU) {
      if (null === UU) return new Map;
      let EU = [];
      return UU.date.renews ? null !== pU && (EU = (0, cU.e)(aU, pU)) : EU = aU, new Map(EU.map((pU => {
        let {
          delegationId: aU
        } = pU;
        return [aU, UU.date.at]
      })))
    }
  },
  10887: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU,
      e: () => nU,
      i: () => AU
    });
    var EU = aU(76),
      cU = aU(2894),
      XU = aU(6010),
      dU = aU(2865),
      HU = aU(10871),
      sU = aU(10880),
      hU = aU(6235);

    function DU(UU) {
      return null !== UU && UU.info.store === (0, dU.getBillingStore)()
    }

    function vU(UU) {
      return (0, EU.useMemo)((() => null === UU ? [] : (0, sU.e)(UU)), [UU])
    }

    function AU(UU) {
      let {
        subscription: pU,
        reload: aU
      } = UU;
      const EU = vU(DU(pU) && (0, dU.storeChangesPlansHere)() ? pU.actions.changeTo : null);
      return null === pU || 0 === EU.length ? null : {
        subscription: pU,
        levels: EU,
        reload: aU
      }
    }

    function nU(UU) {
      let {
        subscription: pU
      } = UU;
      const aU = DU(pU),
        EU = vU(aU ? pU.actions.changeAtRenewalTo : null),
        XU = aU ? pU.info.pendingProductId : null,
        dU = null === XU ? null : (0, cU.Q)(XU);
      return null === pU || 0 === EU.length && null === dU ? null : {
        subscription: pU,
        levels: EU,
        movingTo: dU
      }
    }
    const MU = {
      placementId: cU.U,
      plan: {
        item: cU.U
      },
      loadPreview: null
    };

    function KU(UU) {
      let {
        inPopup: pU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aU = (0, dU.useMemberCorePlansSold)(),
        {
          offer: DU,
          purchaseUnderWay: vU,
          notice: AU,
          subscribeHeld: nU,
          mountedRef: KU,
          checkOut: VU,
          retry: bU
        } = (0, hU.g)(MU, UU),
        [CU, rU] = (0, EU.useState)(!1);
      let TU = null;
      async function fU(UU) {
        if (!(0, XU.e)() || pU) return !0;
        rU(!0);
        const aU = await (0, XU.i)((0, cU.O)(UU.cores), UU.pkg);
        return KU.current && rU(!1), aU && KU.current
      }
      return aU && "unavailable" !== (null === DU || void 0 === DU ? void 0 : DU.kind) ? "loaded" === (null === DU || void 0 === DU ? void 0 : DU.kind) && (TU = (0, sU.m)(DU.packages)) : TU = [], {
        plans: TU,
        loadFailed: aU && "loadFailed" === (null === DU || void 0 === DU ? void 0 : DU.kind),
        retry: bU,
        purchaseUnderWay: vU || CU,
        subscribeHeld: nU,
        notice: AU,
        subscribePlan: async function(UU, pU) {
          if (!await fU(UU)) return null;
          const aU = await VU(UU.pkg, pU);
          return "completed" === (null === aU || void 0 === aU ? void 0 : aU.kind) && HU.e.refresh(), aU
        },
        changePlan: async function(UU, pU, aU) {
          if (!await fU(pU)) return null;
          const EU = await VU(pU.pkg, aU, UU.subscription.key);
          return "completed" === (null === EU || void 0 === EU ? void 0 : EU.kind) && (HU.e.refresh(), KU.current && UU.reload()), EU
        }
      }
    }
  },
  10889: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => bU,
      f: () => fU
    });
    var EU = aU(76),
      cU = aU(5699),
      XU = aU(5691),
      dU = aU(139),
      HU = aU(1482),
      sU = aU(2243),
      hU = aU(2865),
      DU = aU(5775),
      vU = aU(6046),
      AU = aU(6048),
      nU = aU(6022),
      MU = aU(5660),
      KU = aU(5676);

    function VU(UU, pU) {
      let {
        customerInfo: aU
      } = UU;
      const EU = (0, dU.c)(aU.entitlements, pU);
      if (void 0 !== EU) return Object.entries(aU.subscriptions).find((UU => {
        let [, pU] = UU;
        return pU.productId === EU.productId && pU.store === EU.store && !(0, cU.l)(pU.status)
      }))
    }

    function bU(UU) {
      var pU;
      return null !== (pU = UU.pendingProductId) && void 0 !== pU ? pU : UU.productId
    }

    function CU(UU, pU, aU, EU) {
      var cU, HU;
      const sU = (0, nU.c)(UU.customerInfo, pU, EU),
        DU = null === sU ? void 0 : VU(UU, pU);
      if (null === sU || void 0 === DU) return null;
      const [AU, MU] = DU, KU = (0, hU.getBillingStore)(), CU = (0, hU.getBillingSurface)(), rU = bU(MU), TU = MU.store === KU && null !== (cU = aU.find((UU => UU.productId === rU))) && void 0 !== cU ? cU : null;
      return {
        key: AU,
        info: MU,
        actions: (0, vU.l)(null !== (HU = (0, dU.c)(UU.actions, AU)) && void 0 !== HU ? HU : XU.r, MU, CU),
        date: sU,
        pkg: TU,
        storePage: (0, vU.g)(MU, CU)
      }
    }

    function rU(UU, pU) {
      const aU = (0, KU.getBillingClient)();
      switch (pU) {
        case "cancel":
          return aU.cancelSubscription(UU);
        case "resume":
          return aU.resumeSubscription(UU);
        default:
          return aU.changeSubscriptionAtRenewal(UU, pU.changeAtRenewalTo)
      }
    }
    async function TU(UU) {
      var pU, aU;
      const [EU, cU] = await Promise.all([(0, KU.getBillingClient)().getSubscriptions(), null === UU ? [] : (0, MU.g)(UU.placementId)]), XU = void 0 === (null === UU || void 0 === UU ? void 0 : UU.renewalPlacementIdOf) ? void 0 : VU(EU, UU.entitlementId), dU = void 0 === XU ? null : null !== (pU = null === UU || void 0 === UU || null === (aU = UU.renewalPlacementIdOf) || void 0 === aU ? void 0 : aU.call(UU, bU(XU[1]))) && void 0 !== pU ? pU : null;
      return [EU, null === dU ? cU : await (0, MU.g)(dU)]
    }

    function fU(UU, pU) {
      var aU;
      const {
        userContext: cU
      } = (0, HU.d)(), XU = (0, hU.usePurchasesAllowed)(), dU = pU && XU, vU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.placementId) && void 0 !== aU ? aU : null, nU = (0, EU.useRef)(UU);
      nU.current = UU;
      const [MU, KU] = (0, EU.useState)(null), [VU, bU] = (0, EU.useState)(!1), [fU, WU] = (0, EU.useState)(!1), [qU, lU] = (0, EU.useState)(null), [RU, FU] = (0, EU.useState)(0);
      (0, EU.useEffect)((() => {
        if (!dU) return;
        let UU = !1;
        const pU = () => {
          TU(nU.current).then((pU => {
            let [aU, EU] = pU;
            UU || (KU({
              for: cU,
              answer: aU,
              packages: EU
            }), bU(!1))
          }), (pU => {
            console.error("Billing: loading the player's subscriptions failed:", pU), UU || bU(!0)
          }))
        };
        pU();
        const aU = sU.e.addRefetchListener("billing", pU);
        return () => {
          UU = !0, aU()
        }
      }), [dU, cU, vU, RU]);
      const PU = dU && null !== UU && null !== MU && MU.for === cU,
        IU = PU ? CU(MU.answer, UU.entitlementId, MU.packages, Date.now()) : null;
      const ZU = dU && null !== UU && VU;
      return {
        subscription: IU,
        loaded: PU,
        loading: dU && null !== UU && !PU && !ZU,
        loadFailed: ZU,
        busy: fU,
        errorKey: qU,
        change: async function(UU, pU) {
          if (null === IU || fU || (0, AU.b)(cU)) return !1;
          if (void 0 !== pU && !await pU()) return !1;
          WU(!0), lU(null);
          try {
            const pU = await rU(IU.key, UU);
            return KU((UU => null === UU ? null : {
              ...UU,
              for: cU,
              answer: pU
            })), (0, DU.d)(), !1
          } catch (aU) {
            return (0, AU.g)(aU, lU), !0
          } finally {
            WU(!1)
          }
        },
        openManagePage: async function() {
          if (null !== IU && !fU && !(0, AU.b)(cU)) {
            WU(!0), lU(null);
            try {
              await (0, AU.d)(IU.key)
            } catch (UU) {
              (0, AU.g)(UU, lU)
            } finally {
              WU(!1)
            }
          }
        },
        reload: function() {
          bU(!1), FU((UU => UU + 1))
        }
      }
    }
  },
  10594: (UU, pU, aU) => {
    function EU(UU) {
      let pU = XU[UU];
      const aU = UU.split(" ");
      if (aU.splice(aU.length - 2, 2), aU.length > 0) {
        const UU = aU.join(" "),
          EU = cU[UU];
        EU && (pU = EU)
      }
      return pU
    }
    aU.d(pU, {
      b: () => XU,
      c: () => EU
    });
    const cU = {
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
      XU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
  10582: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => bU,
      h: () => MU,
      j: () => vU,
      n: () => AU
    });
    var EU = aU(10591),
      cU = aU(10602),
      XU = aU(10594),
      dU = aU(139);
    const HU = new Set(["Air", "Unloaded", "temp"]),
      sU = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      hU = new Set(EU.f);

    function DU(UU) {
      var pU;
      return !HU.has(UU) && !sU.test(UU) && (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.name) === UU
    }

    function vU(UU) {
      return hU.has(UU)
    }

    function AU(UU) {
      return DU(UU) || vU(UU)
    }
    const nU = ["SuperGem", "MemberCore"];

    function MU(UU) {
      return nU.includes(UU)
    }
    let KU = null;

    function VU() {
      return null === KU && (cU.h.finish(), KU = Object.keys(cU.i).filter(DU).sort(((UU, pU) => Number(void 0 === cU.i[UU].type) - Number(void 0 === cU.i[pU].type)))), KU
    }

    function bU(UU) {
      var pU, aU;
      return ("GrayscaleArmour" === (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.type) || Object.hasOwn(XU.b, UU)) && null !== (aU = (0, XU.c)(UU)) && void 0 !== aU ? aU : null
    }
  },
  10882: (UU, pU, aU) => {
    function EU(UU) {
      let pU = 0;
      for (const {
          cores: aU
        }
        of UU) pU += aU;
      return pU
    }

    function cU(UU, pU) {
      let aU = EU(UU);
      const cU = [],
        XU = [...UU].sort(((UU, pU) => pU.startedAt - UU.startedAt));
      for (const EU of XU) {
        if (aU <= pU) break;
        cU.push(EU), aU -= EU.cores
      }
      return cU
    }
    aU.d(pU, {
      e: () => cU
    })
  },
  10591: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => cU
    });
    const EU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      cU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);