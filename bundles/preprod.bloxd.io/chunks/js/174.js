export const id = 174;
export const ids = [174];
export const modules = {
  54804: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      onCreatorPurchaseGameMessage: () => PG
    });
    var kV = FV(2645),
      iV = FV(42162),
      lV = FV(1863),
      fV = FV(1996),
      KV = FV(4964),
      yV = FV(3249),
      IV = FV(5679);
    FV(4759);
    var dV = FV(2727),
      XV = FV(1565),
      MV = FV(4713),
      LV = FV(4260),
      jV = FV(76),
      RV = FV(1414),
      eV = FV.n(RV),
      gV = FV(1979);
    class YV {
      constructor(VV, GV) {
        this.delayMs = VV, this.now = GV, this.readyAt = null, this.pressStartedAt = null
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
        const VV = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === VV || VV >= this.readyAt)
      }
    }

    function wV(VV) {
      const [GV, FV] = (0, jV.useState)(!1);
      return (0, jV.useEffect)((() => {
        VV.open();
        const GV = setTimeout((() => {
          FV(!0)
        }), VV.delayMs);
        return () => {
          clearTimeout(GV)
        }
      }), [VV]), {
        ready: GV,
        wrapperProps: {
          "data-pad-arming": GV ? void 0 : "",
          onPointerDownCapture: () => {
            VV.pressStarted()
          },
          onKeyDownCapture: GV => {
            if ("Enter" === GV.key || " " === GV.key) return GV.repeat || !VV.isReady() ? (GV.preventDefault(), void GV.stopPropagation()) : void VV.pressStarted()
          }
        }
      }
    }
    var oV = FV(1444);
    const OV = 2100;

    function tV(VV) {
      let {
        disabled: GV = !1,
        loading: FV = !1,
        onBuy: kV,
        analyticsClick: iV,
        children: lV
      } = VV;
      const [KV] = (0, jV.useState)((() => new YV(OV, (() => performance.now())))), {
        ready: yV,
        wrapperProps: IV
      } = wV(KV);
      return (0, oV.jsxs)("div", {
        className: eV()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !yV
        }),
        ...IV,
        children: [(0, oV.jsx)(gV.h, {
          disabled: GV,
          loading: FV,
          padDefaultFocus: !0,
          onClick: () => {
            KV.takeClick() && null === document.pointerLockElement && (iV && (0, fV.reportAnalyticsClick)(iV), kV())
          },
          children: lV
        }), (0, oV.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${OV}ms`
          }
        })]
      })
    }
    var qV = FV(4791),
      AV = FV(4934),
      TV = FV(5038),
      cV = FV(5068),
      pV = FV(2991),
      aV = FV(9775),
      BV = FV(1683),
      mV = FV(1897),
      DV = FV(2812),
      CV = FV(1988);

    function UV(VV) {
      let {
        title: GV,
        aside: FV
      } = VV;
      return (0, oV.jsxs)(BV.d, {
        className: "CreatorPurchaseHeader",
        children: [(0, oV.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: GV
        }), FV]
      })
    }

    function JV(VV) {
      let {
        kind: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)();
      return (0, oV.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, oV.jsx)("div", {
          children: FV("creatorPurchase:testFree")
        }), "membership" === GV && (0, oV.jsx)("div", {
          children: FV("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function EV(VV) {
      let {
        icon: GV,
        className: FV
      } = VV;
      return (0, oV.jsxs)("div", {
        className: FV,
        children: [(0, aV.m)(GV) && (0, oV.jsx)(mV.e, {
          name: GV
        }), !(0, aV.m)(GV) && (0, oV.jsx)(DV.e, {
          itemName: GV,
          amount: 0
        })]
      })
    }

    function uV(VV) {
      let {
        prompt: GV,
        price: FV
      } = VV;
      return (0, oV.jsxs)("div", {
        className: eV()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(FV)
        }),
        children: [(0, oV.jsx)(EV, {
          icon: GV.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, oV.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, oV.jsx)("b", {
            children: GV.name
          }), "" !== GV.description && (0, oV.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: GV.description
          })]
        }), FV]
      })
    }

    function rV(VV) {
      let {
        hint: GV,
        label: FV
      } = VV;
      return (0, oV.jsxs)(oV.Fragment, {
        children: [(0, oV.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: GV
        }), (0, oV.jsx)(gV.h, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: FV
        })]
      })
    }

    function ZV(VV) {
      let {
        messageKey: GV,
        onRetry: FV
      } = VV;
      return (0, oV.jsx)(cV.c, {
        messageKey: GV,
        retry: FV,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function WV() {
      return (0, oV.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, oV.jsx)(CV.c, {})
      })
    }

    function vV(VV) {
      let {
        ending: {
          messageKey: GV,
          tone: FV
        },
        item: kV
      } = VV;
      const {
        t: iV
      } = (0, XV.D)();
      return (0, oV.jsx)("div", {
        className: eV()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === FV
        }),
        children: iV(GV, {
          item: kV
        })
      })
    }

    function SV(VV) {
      var GV;
      let {
        shortBy: FV,
        source: kV,
        onPaid: iV,
        onLogIn: lV,
        onOpenStore: fV
      } = VV;
      const {
        t: KV
      } = (0, XV.D)(), {
        bundles: yV,
        loadFailed: IV,
        retry: dV,
        purchaseUnderWay: MV,
        notice: RV,
        buyBundle: gV
      } = (0, qV.c)(lV), [YV, wV] = (0, jV.useState)(null);
      if (IV) return (0, oV.jsx)(ZV, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: dV
      });
      if (!yV) return (0, oV.jsx)(WV, {});
      const {
        suggested: OV,
        covers: aV
      } = (0, AV.c)(yV, FV), BV = null !== (GV = OV.find((VV => VV.sku === YV))) && void 0 !== GV ? GV : OV[0], mV = BV.amount - FV, DV = aV ? BV === OV[0] ? "covers" : "upsell" : "short";
      return (0, oV.jsxs)(oV.Fragment, {
        children: [(0, oV.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: OV.map((VV => {
            const GV = VV === BV;
            return (0, oV.jsxs)("button", {
              type: "button",
              className: eV()("CreatorPurchaseBundle", {
                Selected: GV
              }),
              "aria-pressed": GV,
              disabled: MV,
              onClick: () => {
                wV(VV.sku)
              },
              children: [(0, oV.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, oV.jsx)(LV.j, {
                  amount: VV.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), aV && VV !== OV[0] && (0, oV.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: KV("creatorPurchase:recommended")
                })]
              }), (0, oV.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, TV.g)(VV.package)
              })]
            }, VV.sku)
          }))
        }), aV && mV > 0 && (0, oV.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: KV("creatorPurchase:leftOver", {
            amount: mV.toLocaleString()
          })
        }), !aV && (0, oV.jsx)(pV.c, {
          className: "CreatorPurchaseMoreGems",
          onClick: fV,
          children: KV("creatorPurchase:getMoreGems")
        }), (0, oV.jsx)(cV.b, {
          notice: RV,
          className: "CreatorPurchaseNotice"
        }), (0, oV.jsx)(tV, {
          loading: MV,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${BV.sku}:${DV}`
          },
          onBuy: () => {
            !async function(VV) {
              const GV = await gV(VV, kV);
              aV && "completed" === GV.kind && iV()
            }(BV)
          },
          children: KV("general:buy")
        })]
      })
    }
    var PV = FV(3024),
      HV = FV(39356);

    function nV(VV) {
      let {
        prompt: GV,
        buy: FV,
        store: kV,
        data: iV,
        spendable: lV,
        shortOutcome: fV,
        endings: KV,
        gaveUp: yV,
        onShort: IV
      } = VV;
      const dV = (0, PV.d)(),
        [XV, MV] = (0, jV.useState)({
          kind: "choose"
        }),
        LV = (0, jV.useCallback)((() => {
          (async () => {
            let VV;
            MV({
              kind: "buying"
            });
            try {
              VV = await FV(GV.price)
            } catch (iV) {
              console.error("Creator purchase: sending failed", GV.sku, iV), VV = "failed"
            }
            if ("purchased" !== VV) {
              if (dV.current) VV === fV ? (await IV(), dV.current && MV({
                kind: "choose"
              })) : MV({
                kind: "ended",
                ending: KV[VV]
              })
            } else GV.isTest || kV.refresh()
          })()
        }), [FV, KV, dV, IV, GV.isTest, GV.price, GV.sku, fV, kV]);
      (0, HV.d)({
        waiting: "awaiting" === XV.kind,
        store: kV,
        data: iV,
        arrived: VV => null !== VV && lV(VV) >= GV.price,
        onArrived: LV,
        onGaveUp: () => {
          MV({
            kind: "ended",
            ending: yV
          })
        }
      });
      const RV = (0, jV.useCallback)((() => {
        MV((VV => "choose" === VV.kind ? {
          kind: "awaiting"
        } : VV))
      }), []);
      return {
        step: XV,
        purchase: LV,
        onPaid: RV
      }
    }

    function xV(VV) {
      let {
        skip: GV = !1,
        watch: FV
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const kV = (0, PV.d)(),
        [iV, lV] = (0, jV.useState)(!GV),
        fV = (0, jV.useCallback)((async () => {
          lV(!0), await VV.refresh(), kV.current && lV(!1)
        }), [kV, VV]);
      return (0, jV.useEffect)((() => {
        GV || fV()
      }), [fV, GV]), (0, jV.useEffect)((() => GV || null === FV || void 0 === FV ? void 0 : FV()), [GV, FV]), {
        reading: iV,
        read: fV
      }
    }
    const sV = {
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
      NV = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function zV() {
      return MV.premiumCurrencyWalletStore.refresh()
    }

    function bV(VV) {
      var GV, FV;
      let {
        prompt: kV,
        buy: iV,
        onLogIn: lV,
        onOpenStore: fV
      } = VV;
      const {
        t: KV
      } = (0, XV.D)(), yV = (0, dV.usePurchasesAllowed)(), IV = (0, MV.usePremiumCurrencyWalletState)(), jV = null !== (GV = null === (FV = IV.data) || void 0 === FV ? void 0 : FV.balance) && void 0 !== GV ? GV : null, RV = xV(MV.premiumCurrencyWalletStore, {
        skip: kV.isTest
      }), {
        step: eV,
        purchase: gV,
        onPaid: YV
      } = nV({
        prompt: kV,
        buy: iV,
        store: MV.premiumCurrencyWalletStore,
        data: IV.data,
        spendable: VV => VV.balance,
        shortOutcome: "notEnough",
        endings: sV,
        gaveUp: NV,
        onShort: zV
      }), wV = kV.isTest || null === jV ? 0 : kV.price - jV, OV = null === jV && !kV.isTest, qV = "choose" === eV.kind && OV && IV.failed && !RV.reading, AV = kV.name, TV = "choose" === eV.kind && wV <= 0 && !qV, cV = ("choose" === eV.kind || "awaiting" === eV.kind) && !TV;
      return (0, oV.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, oV.jsx)(UV, {
          title: KV("creatorPurchase:title", {
            item: AV
          }),
          aside: !kV.isTest && !qV && (0, oV.jsx)(LV.j, {
            amount: jV,
            className: "CreatorPurchaseBalance",
            children: (0, oV.jsx)("span", {
              children: KV("creatorPurchase:owned")
            })
          })
        }), (0, oV.jsx)(uV, {
          prompt: kV,
          price: cV && (0, oV.jsx)(LV.j, {
            amount: kV.price,
            className: "CreatorPurchasePrice"
          })
        }), kV.isTest && (0, oV.jsx)(JV, {
          kind: "product"
        }), qV && (0, oV.jsx)(ZV, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            RV.read()
          }
        }), "choose" === eV.kind && wV > 0 && (0, oV.jsxs)(oV.Fragment, {
          children: [(0, oV.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: KV("creatorPurchase:shortBy", {
              amount: wV.toLocaleString()
            })
          }), yV && (0, oV.jsx)(SV, {
            shortBy: wV,
            source: (pV = kV.sku, `creatorProduct:${pV}`),
            onPaid: YV,
            onLogIn: lV,
            onOpenStore: fV
          })]
        }), TV && (0, oV.jsx)(tV, {
          disabled: OV,
          loading: OV,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: kV.sku
          },
          onBuy: gV,
          children: (0, oV.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [KV("general:buy"), (0, oV.jsx)("span", {
              children: "\xb7"
            }), (0, oV.jsx)(LV.j, {
              amount: kV.price
            })]
          })
        }, OV ? "awaitingBalance" : "ready"), ("awaiting" === eV.kind || "buying" === eV.kind) && (0, oV.jsx)(rV, {
          hint: "awaiting" === eV.kind ? KV("creatorPurchase:awaitingGems") : KV("creatorPurchase:buying", {
            item: AV
          }),
          label: KV("general:buy")
        }), "ended" === eV.kind && (0, oV.jsx)(vV, {
          ending: eV.ending,
          item: AV
        })]
      });
      var pV
    }
    var hV = FV(2760),
      QV = FV(10066),
      VG = FV(4722),
      GG = FV(5743),
      FG = FV(10106),
      kG = FV(2762),
      iG = FV(3198),
      lG = FV(10120),
      fG = FV(169),
      KG = FV(5106),
      yG = FV(5132),
      IG = FV(10068),
      dG = FV(10076),
      XG = FV(10078),
      MG = FV(4220),
      LG = FV(5337),
      jG = FV(5104);

    function RG(VV) {
      let {
        item: GV,
        coresNeeded: FV,
        sku: kV,
        upgrading: iV,
        heldPlan: lV,
        noPlan: fV,
        tooFewSold: KV,
        onPaid: yV,
        onLogIn: IV
      } = VV;
      const {
        t: dV
      } = (0, XV.D)(), {
        plans: MV,
        loadFailed: LV,
        retry: jV,
        purchaseUnderWay: RV,
        subscribeHeld: eV,
        notice: gV,
        subscribePlan: YV,
        changePlan: wV
      } = (0, dG.e)(IV, {
        inPopup: !0
      }), OV = (0, XG.h)(IG.i, null !== lV), qV = null !== OV.subscription && OV.subscription.info.currentPeriodEnd <= Date.now();
      if (LV) return (0, oV.jsx)(ZV, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: jV
      });
      if (null === MV || OV.loading) return (0, oV.jsx)(WV, {});
      if (null !== lV && qV) return lV;
      const AV = null === iV ? (0, IG.k)(MV, FV) : (0, IG.k)((0, IG.d)(MV, iV.from.levels), iV.cores);
      if (null === AV) return 0 === MV.length ? fV : KV;
      const TV = (0, KG.d)(dV, AV.pkg, "long"),
        pV = 1 === FV;
      let aV = "creatorPurchase:planNeedsBigger";
      return AV.cores === FV && (aV = pV ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, oV.jsxs)(oV.Fragment, {
        children: [null === iV && (0, oV.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: dV(aV, {
            item: GV,
            count: FV,
            cores: AV.cores,
            price: TV,
            lock: (0, fG.V)(hV.g)
          })
        }), (0, oV.jsx)(cV.b, {
          notice: gV,
          className: "CreatorPurchaseNotice"
        }), (null === gV || void 0 === gV ? void 0 : gV.offersRestore) && (0, oV.jsx)(LG.c, {}), (0, oV.jsx)(tV, {
          disabled: eV,
          loading: RV,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${kV}:${AV.cores}`
          },
          onBuy: () => {
            !async function() {
              const VV = function(VV) {
                  return `creatorMembership:${VV}`
                }(kV),
                GV = await (null === iV ? YV(AV, VV) : wV(iV.from, AV, VV));
              "completed" === (null === GV || void 0 === GV ? void 0 : GV.kind) && yV()
            }()
          },
          children: dV(null === iV ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, jG.c)() && (0, oV.jsx)(jG.b, {
          pkg: AV.pkg
        })]
      })
    }

    function eG(VV) {
      var GV, FV;
      let {
        cores: kV,
        appStorePlanChange: iV,
        tooFewSold: lV,
        ...fV
      } = VV;
      const KV = (0, XG.h)(IG.i, !0),
        yV = (0, dG.k)(KV),
        IV = null !== (GV = null === (FV = KV.subscription) || void 0 === FV ? void 0 : FV.storePage) && void 0 !== GV ? GV : null;
      if (KV.loading) return (0, oV.jsx)(WV, {});
      if (KV.loadFailed && !KV.loaded) return (0, oV.jsx)(ZV, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: KV.reload
      });
      if (null === yV) {
        const VV = iV && (0, jG.c)() && "appStore" === (null === IV || void 0 === IV ? void 0 : IV.store) ? IV.url : null;
        return null === VV ? fV.noPlan : (0, oV.jsx)(gG, {
          url: VV,
          cores: kV,
          sku: fV.sku,
          tooFewSold: lV
        })
      }
      return (0, oV.jsx)(RG, {
        ...fV,
        upgrading: {
          from: yV,
          cores: kV
        },
        heldPlan: null,
        tooFewSold: fV.noPlan
      })
    }

    function gG(VV) {
      let {
        url: GV,
        cores: FV,
        sku: kV,
        tooFewSold: iV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), {
        plans: fV,
        loadFailed: yV,
        retry: IV
      } = (0, dG.e)(KV.c, {
        inPopup: !0
      });
      return yV ? (0, oV.jsx)(ZV, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: IV
      }) : null === fV ? (0, oV.jsx)(WV, {}) : null === (0, IG.k)(fV, FV) ? iV : (0, oV.jsx)(gV.W, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: kV
        },
        onClick: () => {
          (0, MG.k)(GV).catch((() => {}))
        },
        children: lV("memberCores:changePlanInStore", {
          store: yG.p.appStore
        })
      })
    }
    var YG = FV(10094);
    const wG = {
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

    function oG(VV) {
      let {
        shortfall: GV,
        plural: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, XV.D)(), lV = wG.freeFrom[FV];
      return (0, oV.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kV(lV, {
          memberships: (0, lG.e)(iV.code, lV, GV.toEnd),
          date: (0, FG.d)(iV.code, lV, GV.until)
        })
      })
    }

    function OG(VV) {
      let {
        shortfall: GV,
        price: FV,
        item: kV,
        sku: iV,
        onOpenMemberCores: lV,
        onPaid: fV,
        onLogIn: KV
      } = VV;
      const {
        t: yV
      } = (0, XV.D)(), IV = (0, dV.useMemberCorePlansSold)(), MV = 1 === GV.shortBy ? "one" : "other", LV = wG["ownTooFew" === GV.kind ? "more" : "free"][MV], jV = (0, oV.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: yV(LV, {
          count: GV.shortBy
        })
      }), RV = (0, oV.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: yV("creatorPurchase:coresNotSoldHere")
      }), eV = IV && (0, YG.f)(GV), YV = VV => (0, oV.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: yV("creatorPurchase:noPlanGivesCores", {
          cores: String(VV)
        })
      }), wV = (0, oV.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: yV("creatorPurchase:coresRanOutHint")
      }), OV = IV && GV.upgradeTo <= kG.v[kG.v.length - 1], tV = (0, oV.jsx)(gV.W, {
        className: "CreatorPurchaseMemberCores",
        href: iG.e,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: iV
        },
        onClick: lV,
        children: yV("memberCores:title")
      }), qV = IV && "ownTooFew" === GV.kind && !eV, AV = (0, oV.jsxs)(oV.Fragment, {
        children: [(0, oV.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: yV("creatorPurchase:planCantGrow")
        }), tV]
      }), TV = (0, oV.jsxs)(oV.Fragment, {
        children: ["locked" === GV.kind && (0, oV.jsx)(oG, {
          shortfall: GV,
          plural: MV
        }), "freeable" === GV.kind && (0, oV.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: yV(wG.freeHint[MV])
        })]
      });
      return (0, YG.j)(GV, IV) ? (0, oV.jsx)(RG, {
        item: kV,
        coresNeeded: FV,
        sku: iV,
        upgrading: null,
        heldPlan: (0, oV.jsxs)(oV.Fragment, {
          children: [jV, wV, tV]
        }),
        noPlan: (0, oV.jsxs)(oV.Fragment, {
          children: [jV, RV]
        }),
        tooFewSold: (0, oV.jsxs)(oV.Fragment, {
          children: [jV, YV(FV)]
        }),
        onPaid: fV,
        onLogIn: KV
      }) : (0, oV.jsxs)(oV.Fragment, {
        children: [jV, "ownTooFew" === GV.kind && !IV && RV, !OV && TV, eV && wV, ("freeable" === GV.kind || "locked" === GV.kind || eV || qV && !OV) && tV, OV && (0, oV.jsx)(eG, {
          cores: GV.upgradeTo,
          item: kV,
          coresNeeded: FV,
          sku: iV,
          noPlan: qV ? AV : TV,
          appStorePlanChange: !eV,
          tooFewSold: (0, oV.jsxs)(oV.Fragment, {
            children: [YV(GV.upgradeTo), qV && tV, !qV && TV]
          }),
          onPaid: fV,
          onLogIn: KV
        })]
      })
    }
    const tG = {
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
      qG = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      AG = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function TG() {
      return QV.b.refetchWhileShown()
    }

    function cG(VV) {
      let {
        price: GV,
        item: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, XV.D)(), lV = (0, GG.e)(6e4), fV = 1 === GV ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, oV.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kV(fV, {
          count: GV,
          item: FV,
          date: (0, FG.d)(iV.code, fV, lV + hV.g)
        })
      })
    }

    function pG(VV) {
      const {
        t: GV
      } = (0, XV.D)(), {
        prompt: FV
      } = VV;
      return FV.isHeld ? (0, oV.jsx)(aG, {
        prompt: FV,
        title: GV("creatorPurchase:titleMember", {
          item: FV.name
        }),
        children: (0, oV.jsx)(gV.h, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: VV.onClose,
          children: GV("creatorPurchase:ok")
        })
      }) : FV.isTest || hV.k ? (0, oV.jsx)(BG, {
        ...VV
      }) : (0, oV.jsx)(aG, {
        prompt: FV,
        title: GV("creatorPurchase:titleJoin", {
          item: FV.name
        }),
        children: (0, oV.jsx)(vV, {
          ending: AG,
          item: FV.name
        })
      })
    }

    function aG(VV) {
      let {
        prompt: GV,
        title: FV,
        children: kV
      } = VV;
      return (0, oV.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, oV.jsx)(UV, {
          title: FV,
          aside: null
        }), (0, oV.jsx)(uV, {
          prompt: GV,
          price: !1
        }), kV]
      })
    }

    function BG(VV) {
      var GV, FV;
      let {
        prompt: kV,
        buy: iV,
        onOpenMemberCores: lV,
        onLogIn: fV
      } = VV;
      const {
        t: KV
      } = (0, XV.D)(), yV = (0, VG.i)(QV.b, !1), {
        reading: IV,
        read: dV
      } = xV(QV.b, {
        skip: kV.isTest,
        watch: TG
      }), MV = (0, jV.useCallback)((() => {
        dV()
      }), [dV]), {
        step: RV,
        purchase: eV,
        onPaid: gV
      } = nV({
        prompt: kV,
        buy: iV,
        store: QV.b,
        data: yV.data,
        spendable: VV => VV.freeCores,
        shortOutcome: "notEnoughCores",
        endings: tG,
        gaveUp: qG,
        onShort: MV
      }), YV = IV || yV.failed ? null : yV.data, wV = null === YV && !kV.isTest, OV = kV.isTest || null === YV ? null : (0, YG.c)(YV, kV.price, Date.now()), qV = "choose" === RV.kind && wV && yV.failed && !IV, AV = kV.name, TV = kV.isTest || yV.failed && !IV || "ended" === RV.kind ? 0 : null !== (GV = null === (FV = yV.data) || void 0 === FV ? void 0 : FV.freeCores) && void 0 !== GV ? GV : 0, cV = "choose" === RV.kind && null === OV && !qV, pV = ("choose" === RV.kind || "awaiting" === RV.kind) && !cV;
      return (0, oV.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, oV.jsx)(UV, {
          title: KV("creatorPurchase:titleJoin", {
            item: AV
          }),
          aside: TV > 0 && (0, oV.jsx)(LV.e, {
            amount: TV,
            className: "CreatorPurchaseBalance"
          })
        }), (0, oV.jsx)(uV, {
          prompt: kV,
          price: pV && (0, oV.jsx)(LV.e, {
            amount: kV.price,
            className: "CreatorPurchasePrice"
          })
        }), kV.isTest && (0, oV.jsx)(JV, {
          kind: "membership"
        }), qV && (0, oV.jsx)(ZV, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            dV()
          }
        }), "choose" === RV.kind && null !== OV && (0, oV.jsx)(OG, {
          shortfall: OV,
          price: kV.price,
          item: AV,
          sku: kV.sku,
          onOpenMemberCores: lV,
          onPaid: gV,
          onLogIn: fV
        }), cV && (0, oV.jsxs)(oV.Fragment, {
          children: [!kV.isTest && (0, oV.jsx)(cG, {
            price: kV.price,
            item: AV
          }), (0, oV.jsx)(tV, {
            disabled: wV,
            loading: wV,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: kV.sku
            },
            onBuy: eV,
            children: (0, oV.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [KV("creatorPurchase:join"), (0, oV.jsx)("span", {
                children: "\xb7"
              }), (0, oV.jsx)(LV.e, {
                amount: kV.price
              })]
            })
          }, wV ? "awaitingCores" : "ready")]
        }), ("awaiting" === RV.kind || "buying" === RV.kind) && (0, oV.jsx)(rV, {
          hint: "awaiting" === RV.kind ? KV("creatorPurchase:awaitingCores") : KV("creatorPurchase:joining", {
            item: AV
          }),
          label: KV("creatorPurchase:join")
        }), "ended" === RV.kind && (0, oV.jsx)(vV, {
          ending: RV.ending,
          item: AV
        })]
      })
    }
    const mG = 600,
      DG = [{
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

    function CG(VV) {
      let {
        prompt: GV,
        gate: FV,
        close: kV
      } = VV;
      const {
        t: iV
      } = (0, XV.D)(), {
        wrapperProps: lV
      } = wV(FV);
      return (0, oV.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${mG}ms`
        },
        children: [(0, oV.jsx)(UV, {
          title: iV("creatorPurchase:got", {
            item: GV.name
          }),
          aside: GV.isTest && (0, oV.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: iV("creatorPurchase:testBadge")
          })
        }), (0, oV.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, oV.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, oV.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, oV.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: DG.map(((VV, GV) => {
                let {
                  angle: FV,
                  reach: kV,
                  delayMs: iV,
                  colour: lV,
                  size: fV,
                  spin: KV
                } = VV;
                const yV = FV * Math.PI / 180;
                return (0, oV.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${lV}`,
                  style: {
                    "--x": Math.cos(yV) * kV,
                    "--y": Math.sin(yV) * kV,
                    "--angle": `${FV}deg`,
                    "--delay": `${iV}ms`,
                    "--size": fV,
                    "--spin": `${KV}deg`
                  }
                }, GV)
              }))
            }), (0, oV.jsx)(EV, {
              icon: GV.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, oV.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== GV.description && (0, oV.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: GV.description
            }), (0, oV.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...lV,
              children: (0, oV.jsx)(gV.h, {
                padDefaultFocus: !0,
                onClick: () => {
                  FV.takeClick() && kV()
                },
                children: iV("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function UG(VV) {
      const {
        prompt: GV
      } = VV;
      let FV = !1,
        kV = !1,
        iV = () => {},
        dV = null;
      const XV = () => {
          dV ??= function(VV) {
            const GV = new YV(mG, (() => performance.now())),
              FV = lV.NotificationProvider.showCustomPopup({
                body: FV => (0, oV.jsx)(CG, {
                  prompt: VV,
                  gate: GV,
                  close: FV
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  GV.isReady() && FV.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return FV.tearDownNotification
          }(GV)
        },
        MV = () => {
          kV || iV()
        };

      function LV(VV) {
        return async GV => {
          kV = !0;
          try {
            const kV = await VV(GV);
            return "purchased" === kV && (FV = !0, XV(), iV()), kV
          } finally {
            kV = !1
          }
        }
      }
      const jV = lV.NotificationProvider.showCustomPopup({
        body: GV => {
          iV = GV;
          const FV = () => {
            GV(), (0, KV.c)()
          };
          return "membership" === VV.kind ? (0, oV.jsx)(pG, {
            prompt: VV.prompt,
            buy: LV(VV.buy),
            onOpenMemberCores: () => {
              GV(), (0, IV.c)(VV.prompt)
            },
            onLogIn: FV,
            onClose: GV
          }) : (0, oV.jsx)(bV, {
            prompt: VV.prompt,
            buy: LV(VV.buy),
            onLogIn: FV,
            onOpenStore: () => {
              GV(), (0, yV.p)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: MV,
        onExitButton: MV,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: jV.getResult().then((() => (FV || GV.isHeld || (0, fV.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: GV.sku
        }), FV ? "purchased" : "declined"))),
        showSuccess: XV,
        close: () => {
          var VV;
          jV.tearDownNotification(), null === (VV = dV) || void 0 === VV || VV()
        }
      }
    }
    const JG = 24e4;
    let EG = null;

    function uG(VV, GV) {
      const FV = VV.waitingBuy;
      VV.waitingBuy = null, null === FV || void 0 === FV || FV.settle(GV)
    }

    function rG(VV, GV) {
      kV.gameBridge.send("answerCreatorPurchase", {
        xK: VV,
        accepted: !0,
        sK: GV
      })
    }

    function ZG(VV) {
      kV.gameBridge.send("answerCreatorPurchase", {
        xK: VV,
        accepted: !1,
        sK: 0
      })
    }

    function WG(VV) {
      return "notEnoughCores" === VV || "alreadyMember" === VV ? (console.warn(`Creator purchase: a product prompt got the membership state ${VV}`), "failed") : VV
    }

    function vG(VV) {
      return "notEnough" === VV ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : VV
    }

    function SG(VV, GV) {
      const FV = {
          sku: VV.cpSku,
          name: VV.cpName,
          description: VV.cpDescription,
          icon: VV.cpIcon,
          price: VV.cpPrice,
          gameName: VV.cpGameName,
          isTest: VV.cpIsTest,
          isHeld: VV.cpIsHeld
        },
        kV = VV => FV => function(VV, GV, FV) {
          return new Promise((kV => {
            const iV = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${VV.xK}`), uG(VV, "failed")
            }), JG);
            VV.waitingBuy = {
              sK: GV,
              settle: VV => {
                clearTimeout(iV), kV(FV(VV))
              }
            }, rG(VV.xK, GV)
          }))
        }(GV, FV, VV);
      return "product" === VV.cpProductKind ? {
        kind: "product",
        prompt: FV,
        buy: kV(WG)
      } : {
        kind: "membership",
        prompt: FV,
        buy: kV(vG)
      }
    }

    function PG(VV) {
      const GV = VV;
      "prompt" === GV.cpMsg ? function(VV) {
        var GV;
        if ((null === (GV = EG) || void 0 === GV ? void 0 : GV.xK) === VV.cpPromptId) return void(EG.declined ? ZG(EG.xK) : null !== EG.waitingBuy && rG(EG.xK, EG.waitingBuy.sK));
        const FV = {
            xK: VV.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          kV = UG(SG(VV, FV));
        FV.close = kV.close, FV.showSuccess = kV.showSuccess, EG = FV, (0, iV.d)((() => {
          FV.ended = !0, kV.close(), uG(FV, "failed"), EG === FV && (EG = null)
        })), kV.result.then((VV => {
          "declined" !== VV || FV.ended || (FV.declined = !0, ZG(FV.xK))
        }))
      }(GV) : "state" === GV.cpMsg ? function(VV) {
        const {
          cpPromptId: GV,
          cpState: FV
        } = VV, kV = EG, iV = "notEnough" === FV || "notEnoughCores" === FV;
        (null === kV || void 0 === kV ? void 0 : kV.xK) !== GV || kV.ended || iV && null === kV.waitingBuy || (iV || (kV.ended = !0), "closed" === FV || null === kV.waitingBuy ? kV.close() : "purchased" === FV && kV.showSuccess(), uG(kV, "closed" === FV ? "failed" : FV))
      }(GV) : console.warn("Creator purchase: unknown game message", VV)
    }
  },
  10094: (VV, GV, FV) => {
    function kV(VV, GV) {
      return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
    }

    function iV(VV, GV, FV) {
      const iV = GV - VV.freeCores;
      if (iV <= 0) return null;
      const lV = kV(VV, GV);
      if (VV.ownedCores < GV) return {
        shortBy: iV,
        kind: "ownTooFew",
        owned: VV.ownedCores,
        delegated: lV - GV,
        upgradeTo: lV
      };
      const fV = lV - VV.ownedCores;
      let KV = 0;
      const yV = [],
        IV = [];
      for (const kV of VV.active) kV.unlocked || kV.lockedUntil <= FV ? (KV += kV.cores, yV.push(kV)) : IV.push(kV);
      if (KV >= fV) return {
        shortBy: iV,
        kind: "freeable",
        upgradeTo: lV
      };
      IV.sort(((VV, GV) => VV.lockedUntil - GV.lockedUntil));
      let dV = FV;
      for (const kV of IV) {
        if (KV >= fV && kV.lockedUntil > dV) break;
        dV = kV.lockedUntil, yV.push(kV), KV += kV.cores
      }
      yV.sort(((VV, GV) => GV.cores - VV.cores));
      const XV = [];
      let MV = 0,
        LV = 0;
      for (const [kV, eV] of yV.entries()) {
        if (MV >= fV) break;
        XV.push(eV), MV += eV.cores, LV = kV
      }
      const jV = XV[XV.length - 1],
        RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
      return void 0 !== RV && (XV[XV.length - 1] = RV), {
        shortBy: iV,
        kind: "locked",
        until: dV,
        toEnd: XV,
        upgradeTo: lV
      }
    }

    function lV(VV, GV) {
      return GV && "ownTooFew" === (null === VV || void 0 === VV ? void 0 : VV.kind) && 0 === VV.owned && 0 === VV.delegated
    }

    function fV(VV) {
      return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
    }
    FV.d(GV, {
      c: () => iV,
      f: () => fV,
      i: () => kV,
      j: () => lV
    })
  },
  39356: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(76);
    const iV = 2e3,
      lV = 10;

    function fV(VV) {
      let {
        waiting: GV,
        store: FV,
        data: fV,
        arrived: KV,
        onArrived: yV,
        onGaveUp: IV
      } = VV;
      const dV = (0, kV.useRef)({
        arrived: KV,
        onArrived: yV,
        onGaveUp: IV
      });
      dV.current = {
        arrived: KV,
        onArrived: yV,
        onGaveUp: IV
      }, (0, kV.useEffect)((() => {
        GV && dV.current.arrived(fV) && dV.current.onArrived()
      }), [GV, fV]), (0, kV.useEffect)((() => {
        if (!GV) return;
        let VV, kV = !1,
          fV = 0;
        const KV = () => {
            VV = setTimeout((() => {
              yV()
            }), iV)
          },
          yV = async () => {
            fV++, await FV.refresh(), kV || dV.current.arrived(FV.getState().data) || (fV >= lV ? dV.current.onGaveUp() : KV())
          };
        return KV(), () => {
          kV = !0, clearTimeout(VV)
        }
      }), [GV, FV])
    }
  },
  10106: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    var kV = FV(1565);

    function iV(VV, GV, FV) {
      return (0, kV.i)(VV, GV, function(VV) {
        return 6e4 * Math.ceil(VV / 6e4)
      }(FV), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10120: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(1565);

    function iV(VV, GV, FV) {
      const iV = (0, kV.p)(VV, GV),
        lV = FV.map((VV => {
          let {
            membershipName: GV,
            game: FV
          } = VV;
          return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
            membership: GV,
            game: FV.name
          })
        }));
      return new Intl.ListFormat(iV, {
        type: "conjunction"
      }).format(lV)
    }
  },
  10066: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      f: () => MV,
      j: () => XV
    });
    var kV = FV(76),
      iV = FV(4722),
      lV = FV(2019),
      fV = FV(2223),
      KV = FV(1472),
      yV = FV(1475);
    class IV extends iV.d {
      constructor() {
        super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
          retries: GV ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
      }
      async end(VV) {
        const GV = {
            delegationId: VV
          },
          FV = await this.send("/social/membercores/end", GV);
        return "ended" === FV.outcome && this.refresh(), FV
      }
      async endLockNow(VV) {
        const GV = {
          delegationId: VV
        };
        await this.send("/social/membercores/end-lock-now", GV), this.refresh()
      }
      async send(VV, GV) {
        return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const dV = new IV;

    function XV() {
      const {
        userContext: VV
      } = (0, KV.e)();
      (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
      const GV = (0, iV.i)(dV, !0);
      return GV.accountId === VV.whamm ? GV : {
        ...GV,
        data: null
      }
    }

    function MV(VV, GV) {
      return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
    }
  },
  10068: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      d: () => IV,
      e: () => fV,
      h: () => dV,
      i: () => KV,
      k: () => lV
    });
    var kV = FV(2762),
      iV = FV(10071);

    function lV(VV, GV) {
      var FV;
      return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
    }

    function fV(VV) {
      return VV.flatMap((VV => {
        const GV = (0, kV.I)(VV.productId);
        return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
          cores: GV,
          pkg: VV
        }]
      })).sort(((VV, GV) => VV.cores - GV.cores))
    }
    const KV = {
      entitlementId: kV.C,
      placementId: kV.J
    };

    function yV(VV) {
      return VV.flatMap((VV => {
        const GV = (0, kV.I)(VV);
        return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
      }))
    }

    function IV(VV, GV) {
      return VV.filter((VV => GV.includes(VV.cores)))
    }

    function dV(VV, GV, FV) {
      if (null === VV) return new Map;
      let kV = [];
      return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
        let {
          delegationId: FV
        } = GV;
        return [FV, VV.date.at]
      })))
    }
  },
  10076: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => RV,
      g: () => LV,
      k: () => MV
    });
    var kV = FV(76),
      iV = FV(2762),
      lV = FV(5104),
      fV = FV(2727),
      KV = FV(10066),
      yV = FV(10068),
      IV = FV(5334);

    function dV(VV) {
      return null !== VV && VV.info.store === (0, fV.getBillingStore)()
    }

    function XV(VV) {
      return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
    }

    function MV(VV) {
      let {
        subscription: GV,
        reload: FV
      } = VV;
      const kV = XV(dV(GV) ? GV.actions.changeTo : null);
      return null === GV || 0 === kV.length ? null : {
        subscription: GV,
        levels: kV,
        reload: FV
      }
    }

    function LV(VV) {
      let {
        subscription: GV
      } = VV;
      const FV = dV(GV),
        kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
        lV = FV ? GV.info.pendingProductId : null,
        fV = null === lV ? null : (0, iV.I)(lV);
      return null === GV || 0 === kV.length && null === fV ? null : {
        subscription: GV,
        levels: kV,
        movingTo: fV
      }
    }
    const jV = {
      placementId: iV.J,
      plan: {
        item: iV.J
      },
      loadPreview: null
    };

    function RV(VV) {
      let {
        inPopup: GV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FV = (0, fV.useMemberCorePlansSold)(),
        {
          offer: dV,
          purchaseUnderWay: XV,
          notice: MV,
          subscribeHeld: LV,
          mountedRef: RV,
          checkOut: eV,
          retry: gV
        } = (0, IV.g)(jV, VV),
        [YV, wV] = (0, kV.useState)(!1);
      let oV = null;
      return FV && "unavailable" !== (null === dV || void 0 === dV ? void 0 : dV.kind) ? "loaded" === (null === dV || void 0 === dV ? void 0 : dV.kind) && (oV = (0, yV.e)(dV.packages)) : oV = [], {
        plans: oV,
        loadFailed: FV && "loadFailed" === (null === dV || void 0 === dV ? void 0 : dV.kind),
        retry: gV,
        purchaseUnderWay: XV || YV,
        subscribeHeld: LV,
        notice: MV,
        subscribePlan: async function(VV, FV) {
          if ((0, lV.c)() && !GV) {
            wV(!0);
            const GV = await (0, lV.d)((0, iV.G)(VV.cores), VV.pkg);
            if (!RV.current) return null;
            if (wV(!1), !GV) return null
          }
          const kV = await eV(VV.pkg, FV);
          return "completed" === (null === kV || void 0 === kV ? void 0 : kV.kind) && KV.b.refresh(), kV
        },
        changePlan: async function(VV, GV, FV) {
          const kV = await eV(GV.pkg, FV, VV.subscription.key);
          return "completed" === (null === kV || void 0 === kV ? void 0 : kV.kind) && (KV.b.refresh(), RV.current && VV.reload()), kV
        }
      }
    }
  },
  10078: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV,
      h: () => YV
    });
    var kV = FV(76),
      iV = FV(4824),
      lV = FV(4821),
      fV = FV(162),
      KV = FV(1472),
      yV = FV(2223),
      IV = FV(2727),
      dV = FV(4875),
      XV = FV(5132),
      MV = FV(5136),
      LV = FV(5113),
      jV = FV(4801),
      RV = FV(4808);

    function eV(VV, GV) {
      let {
        customerInfo: FV
      } = VV;
      const kV = (0, fV.d)(FV.entitlements, GV);
      if (void 0 !== kV) return Object.entries(FV.subscriptions).find((VV => {
        let [, GV] = VV;
        return GV.productId === kV.productId && GV.store === kV.store && !(0, iV.k)(GV.status)
      }))
    }

    function gV(VV) {
      var GV;
      return null !== (GV = VV.pendingProductId) && void 0 !== GV ? GV : VV.productId
    }

    function YV(VV, GV) {
      var FV;
      const {
        userContext: iV
      } = (0, KV.e)(), YV = (0, IV.usePurchasesAllowed)(), wV = GV && YV, oV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.placementId) && void 0 !== FV ? FV : null, OV = (0, kV.useRef)(VV);
      OV.current = VV;
      const [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(!1), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(0);
      (0, kV.useEffect)((() => {
        if (!wV) return;
        let VV = !1;
        const GV = () => {
          (async function(VV) {
            var GV, FV;
            const [kV, iV] = await Promise.all([(0, RV.getBillingClient)().getSubscriptions(), null === VV ? [] : (0, jV.i)(VV.placementId)]), lV = void 0 === (null === VV || void 0 === VV ? void 0 : VV.renewalPlacementIdOf) ? void 0 : eV(kV, VV.entitlementId), fV = void 0 === lV ? null : null !== (GV = null === VV || void 0 === VV || null === (FV = VV.renewalPlacementIdOf) || void 0 === FV ? void 0 : FV.call(VV, gV(lV[1]))) && void 0 !== GV ? GV : null;
            return [kV, null === fV ? iV : await (0, jV.i)(fV)]
          })(OV.current).then((GV => {
            let [FV, kV] = GV;
            VV || (qV({
              for: iV,
              answer: FV,
              packages: kV
            }), TV(!1))
          }), (GV => {
            console.error("Billing: loading the player's subscriptions failed:", GV), VV || TV(!0)
          }))
        };
        GV();
        const FV = yV.c.addRefetchListener("billing", GV);
        return () => {
          VV = !0, FV()
        }
      }), [wV, iV, oV, mV]);
      const CV = wV && null !== VV && null !== tV && tV.for === iV,
        UV = CV ? function(VV, GV, FV, kV) {
          var iV, KV;
          const yV = (0, LV.c)(VV.customerInfo, GV, kV),
            dV = null === yV ? void 0 : eV(VV, GV);
          if (null === yV || void 0 === dV) return null;
          const [MV, jV] = dV, RV = (0, IV.getBillingStore)(), YV = (0, IV.getBillingSurface)(), wV = gV(jV), oV = jV.store === RV && null !== (iV = FV.find((VV => VV.productId === wV))) && void 0 !== iV ? iV : null;
          return {
            key: MV,
            info: jV,
            actions: (0, XV.n)(null !== (KV = (0, fV.d)(VV.actions, MV)) && void 0 !== KV ? KV : lV.p, jV, YV),
            date: yV,
            pkg: oV,
            storePage: (0, XV.h)(jV, YV)
          }
        }(tV.answer, VV.entitlementId, tV.packages, Date.now()) : null;
      const JV = wV && null !== VV && AV;
      return {
        subscription: UV,
        loaded: CV,
        loading: wV && null !== VV && !CV && !JV,
        loadFailed: JV,
        busy: cV,
        errorKey: aV,
        change: async function(VV, GV) {
          if (null === UV || cV || (0, MV.e)(iV)) return !1;
          if (void 0 !== GV && !await GV()) return !1;
          pV(!0), BV(null);
          try {
            const GV = await
            function(VV, GV) {
              const FV = (0, RV.getBillingClient)();
              switch (GV) {
                case "cancel":
                  return FV.cancelSubscription(VV);
                case "resume":
                  return FV.resumeSubscription(VV);
                default:
                  return FV.changeSubscriptionAtRenewal(VV, GV.changeAtRenewalTo)
              }
            }(UV.key, VV);
            return qV((VV => null === VV ? null : {
              ...VV,
              for: iV,
              answer: GV
            })), (0, dV.f)(), !1
          } catch (FV) {
            return (0, MV.i)(FV, BV), !0
          } finally {
            pV(!1)
          }
        },
        openManagePage: async function() {
          if (null !== UV && !cV && !(0, MV.e)(iV)) {
            pV(!0), BV(null);
            try {
              await (0, MV.h)(UV.key)
            } catch (VV) {
              (0, MV.i)(VV, BV)
            } finally {
              pV(!1)
            }
          }
        },
        reload: function() {
          TV(!1), DV((VV => VV + 1))
        }
      }
    }
  },
  9784: (VV, GV, FV) => {
    function kV(VV) {
      let GV = lV[VV];
      const FV = VV.split(" ");
      if (FV.splice(FV.length - 2, 2), FV.length > 0) {
        const VV = FV.join(" "),
          kV = iV[VV];
        kV && (GV = kV)
      }
      return GV
    }
    FV.d(GV, {
      b: () => lV,
      d: () => kV
    });
    const iV = {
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
      lV = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
  9775: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => eV,
      g: () => gV,
      i: () => jV,
      m: () => XV,
      p: () => MV
    });
    var kV = FV(9778),
      iV = FV(9791),
      lV = FV(9784),
      fV = FV(162);
    const KV = new Set(["Air", "Unloaded", "temp"]),
      yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      IV = new Set(kV.f);

    function dV(VV) {
      var GV;
      return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
    }

    function XV(VV) {
      return IV.has(VV)
    }

    function MV(VV) {
      return dV(VV) || XV(VV)
    }
    const LV = ["SuperGem", "MemberCore"];

    function jV(VV) {
      return LV.includes(VV)
    }
    let RV = null;

    function eV() {
      return null === RV && (iV.i.finish(), RV = Object.keys(iV.m).filter(dV).sort(((VV, GV) => Number(void 0 === iV.m[VV].type) - Number(void 0 === iV.m[GV].type)))), RV
    }

    function gV(VV) {
      var GV, FV;
      return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
    }
  },
  10071: (VV, GV, FV) => {
    function kV(VV, GV) {
      let FV = function(VV) {
        let GV = 0;
        for (const {
            cores: FV
          }
          of VV) GV += FV;
        return GV
      }(VV);
      const kV = [],
        iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
      for (const lV of iV) {
        if (FV <= GV) break;
        kV.push(lV), FV -= lV.cores
      }
      return kV
    }
    FV.d(GV, {
      d: () => kV
    })
  },
  9778: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => iV
    });
    const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);