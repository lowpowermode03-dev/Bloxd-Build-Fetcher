export const id = 176;
export const ids = [176];
export const modules = {
  55669: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      onCreatorPurchaseGameMessage: () => Sw
    });
    var pK = iK(2742),
      aK = iK(42725),
      AK = iK(1854),
      XK = iK(2004),
      VK = iK(5733),
      rK = iK(4029),
      QK = iK(6295);
    iK(5507);
    var WK = iK(2836),
      UK = iK(1496),
      vK = iK(5454),
      sK = iK(4942),
      jK = iK(59),
      tK = iK(1340),
      RK = iK.n(tK),
      cK = iK(1974);
    class PK {
      constructor(KK, wK) {
        this.delayMs = KK, this.now = wK, this.readyAt = null, this.pressStartedAt = null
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
        const KK = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === KK || KK >= this.readyAt)
      }
    }

    function uK(KK) {
      const [wK, iK] = (0, jK.useState)(!1);
      return (0, jK.useEffect)((() => {
        KK.open();
        const wK = setTimeout((() => {
          iK(!0)
        }), KK.delayMs);
        return () => {
          clearTimeout(wK)
        }
      }), [KK]), {
        ready: wK,
        wrapperProps: {
          "data-pad-arming": wK ? void 0 : "",
          onPointerDownCapture: () => {
            KK.pressStarted()
          },
          onKeyDownCapture: wK => {
            if ("Enter" === wK.key || " " === wK.key) return wK.repeat || !KK.isReady() ? (wK.preventDefault(), void wK.stopPropagation()) : void KK.pressStarted()
          }
        }
      }
    }
    var YK = iK(1368);
    const qK = 2100;

    function gK(KK) {
      let {
        disabled: wK = !1,
        loading: iK = !1,
        onBuy: pK,
        analyticsClick: aK,
        children: AK
      } = KK;
      const [VK] = (0, jK.useState)((() => new PK(qK, (() => performance.now())))), {
        ready: rK,
        wrapperProps: QK
      } = uK(VK);
      return (0, YK.jsxs)("div", {
        className: RK()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !rK
        }),
        ...QK,
        children: [(0, YK.jsx)(cK.k, {
          disabled: wK,
          loading: iK,
          padDefaultFocus: !0,
          onClick: () => {
            VK.takeClick() && null === document.pointerLockElement && (aK && (0, XK.reportAnalyticsClick)(aK), pK())
          },
          children: AK
        }), (0, YK.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${qK}ms`
          }
        })]
      })
    }
    var IK = iK(5543),
      LK = iK(5696),
      HK = iK(5783),
      hK = iK(5808),
      NK = iK(3135),
      bK = iK(10572),
      CK = iK(1606),
      DK = iK(1884),
      JK = iK(2908),
      MK = iK(1988);

    function OK(KK) {
      let {
        title: wK,
        aside: iK
      } = KK;
      return (0, YK.jsxs)(CK.d, {
        className: "CreatorPurchaseHeader",
        children: [(0, YK.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: wK
        }), iK]
      })
    }

    function dK(KK) {
      let {
        kind: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)();
      return (0, YK.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, YK.jsx)("div", {
          children: iK("creatorPurchase:testFree")
        }), "membership" === wK && (0, YK.jsx)("div", {
          children: iK("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function fK(KK) {
      let {
        icon: wK,
        className: iK
      } = KK;
      return (0, YK.jsxs)("div", {
        className: iK,
        children: [(0, bK.j)(wK) && (0, YK.jsx)(DK.b, {
          name: wK
        }), !(0, bK.j)(wK) && (0, YK.jsx)(JK.e, {
          itemName: wK,
          amount: 0
        })]
      })
    }

    function eK(KK) {
      let {
        prompt: wK,
        price: iK
      } = KK;
      return (0, YK.jsxs)("div", {
        className: RK()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(iK)
        }),
        children: [(0, YK.jsx)(fK, {
          icon: wK.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, YK.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, YK.jsx)("b", {
            children: wK.name
          }), "" !== wK.description && (0, YK.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: wK.description
          })]
        }), iK]
      })
    }

    function oK(KK) {
      let {
        hint: wK,
        label: iK
      } = KK;
      return (0, YK.jsxs)(YK.Fragment, {
        children: [(0, YK.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: wK
        }), (0, YK.jsx)(cK.k, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: iK
        })]
      })
    }

    function FK(KK) {
      let {
        messageKey: wK,
        onRetry: iK
      } = KK;
      return (0, YK.jsx)(hK.f, {
        messageKey: wK,
        retry: iK,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function ZK() {
      return (0, YK.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, YK.jsx)(MK.e, {})
      })
    }

    function xK(KK) {
      let {
        ending: {
          messageKey: wK,
          tone: iK
        },
        item: pK
      } = KK;
      const {
        t: aK
      } = (0, UK.C)();
      return (0, YK.jsx)("div", {
        className: RK()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === iK
        }),
        children: aK(wK, {
          item: pK
        })
      })
    }

    function yK(KK) {
      var wK;
      let {
        shortBy: iK,
        source: pK,
        onPaid: aK,
        onLogIn: AK,
        onOpenStore: XK
      } = KK;
      const {
        t: VK
      } = (0, UK.C)(), {
        bundles: rK,
        loadFailed: QK,
        retry: WK,
        purchaseUnderWay: vK,
        notice: tK,
        buyBundle: cK
      } = (0, IK.c)(iK, AK, {
        tagsShown: !1
      }), [PK, uK] = (0, jK.useState)(null);
      if (QK) return (0, YK.jsx)(FK, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: WK
      });
      if (!rK) return (0, YK.jsx)(ZK, {});
      const {
        suggested: qK,
        covers: bK
      } = (0, LK.c)(rK, iK), CK = null !== (wK = qK.find((KK => KK.sku === PK))) && void 0 !== wK ? wK : qK[0], DK = CK.amount - iK, JK = bK ? CK === qK[0] ? "covers" : "upsell" : "short";
      return (0, YK.jsxs)(YK.Fragment, {
        children: [(0, YK.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: qK.map((KK => {
            const wK = KK === CK;
            return (0, YK.jsxs)("button", {
              type: "button",
              className: RK()("CreatorPurchaseBundle", {
                Selected: wK
              }),
              "aria-pressed": wK,
              disabled: vK,
              onClick: () => {
                uK(KK.sku)
              },
              children: [(0, YK.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, YK.jsx)(sK.k, {
                  amount: KK.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), bK && KK !== qK[0] && (0, YK.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: VK("creatorPurchase:recommended")
                })]
              }), (0, YK.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, HK.g)(KK.package)
              })]
            }, KK.sku)
          }))
        }), bK && DK > 0 && (0, YK.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: VK("creatorPurchase:leftOver", {
            amount: DK.toLocaleString()
          })
        }), !bK && (0, YK.jsx)(NK.c, {
          className: "CreatorPurchaseMoreGems",
          onClick: XK,
          children: VK("creatorPurchase:getMoreGems")
        }), (0, YK.jsx)(hK.e, {
          notice: tK,
          className: "CreatorPurchaseNotice"
        }), (0, YK.jsx)(gK, {
          loading: vK,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${CK.sku}:${JK}`
          },
          onBuy: () => {
            !async function(KK) {
              const wK = await cK(KK, pK);
              bK && "completed" === wK.kind && aK()
            }(CK)
          },
          children: VK("general:buy")
        })]
      })
    }
    var zK = iK(3165),
      SK = iK(39899);

    function mK(KK) {
      let {
        prompt: wK,
        buy: iK,
        store: pK,
        data: aK,
        spendable: AK,
        shortOutcome: XK,
        endings: VK,
        gaveUp: rK,
        onShort: QK
      } = KK;
      const WK = (0, zK.e)(),
        [UK, vK] = (0, jK.useState)({
          kind: "choose"
        }),
        sK = (0, jK.useCallback)((() => {
          (async () => {
            let KK;
            vK({
              kind: "buying"
            });
            try {
              KK = await iK(wK.price)
            } catch (aK) {
              console.error("Creator purchase: sending failed", wK.sku, aK), KK = "failed"
            }
            if ("purchased" !== KK) {
              if (WK.current) KK === XK ? (await QK(), WK.current && vK({
                kind: "choose"
              })) : vK({
                kind: "ended",
                ending: VK[KK]
              })
            } else wK.isTest || pK.refresh()
          })()
        }), [iK, VK, WK, QK, wK.isTest, wK.price, wK.sku, XK, pK]);
      (0, SK.c)({
        waiting: "awaiting" === UK.kind,
        store: pK,
        data: aK,
        arrived: KK => null !== KK && AK(KK) >= wK.price,
        onArrived: sK,
        onGaveUp: () => {
          vK({
            kind: "ended",
            ending: rK
          })
        }
      });
      const tK = (0, jK.useCallback)((() => {
        vK((KK => "choose" === KK.kind ? {
          kind: "awaiting"
        } : KK))
      }), []);
      return {
        step: UK,
        purchase: sK,
        onPaid: tK
      }
    }

    function TK(KK) {
      let {
        skip: wK = !1,
        watch: iK
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const pK = (0, zK.e)(),
        [aK, AK] = (0, jK.useState)(!wK),
        XK = (0, jK.useCallback)((async () => {
          AK(!0), await KK.refresh(), pK.current && AK(!1)
        }), [pK, KK]);
      return (0, jK.useEffect)((() => {
        wK || XK()
      }), [XK, wK]), (0, jK.useEffect)((() => wK || null === iK || void 0 === iK ? void 0 : iK()), [wK, iK]), {
        reading: aK,
        read: XK
      }
    }
    const GK = {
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
      EK = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function kK() {
      return vK.premiumCurrencyWalletStore.refresh()
    }

    function lK(KK) {
      var wK, iK;
      let {
        prompt: pK,
        buy: aK,
        onLogIn: AK,
        onOpenStore: XK
      } = KK;
      const {
        t: VK
      } = (0, UK.C)(), rK = (0, WK.usePurchasesAllowed)(), QK = (0, vK.usePremiumCurrencyWalletState)(), jK = null !== (wK = null === (iK = QK.data) || void 0 === iK ? void 0 : iK.balance) && void 0 !== wK ? wK : null, tK = TK(vK.premiumCurrencyWalletStore, {
        skip: pK.isTest
      }), {
        step: RK,
        purchase: cK,
        onPaid: PK
      } = mK({
        prompt: pK,
        buy: aK,
        store: vK.premiumCurrencyWalletStore,
        data: QK.data,
        spendable: KK => KK.balance,
        shortOutcome: "notEnough",
        endings: GK,
        gaveUp: EK,
        onShort: kK
      }), uK = pK.isTest || null === jK ? 0 : pK.price - jK, qK = null === jK && !pK.isTest, IK = "choose" === RK.kind && qK && QK.failed && !tK.reading, LK = pK.name, HK = "choose" === RK.kind && uK <= 0 && !IK, hK = ("choose" === RK.kind || "awaiting" === RK.kind) && !HK;
      return (0, YK.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, YK.jsx)(OK, {
          title: VK("creatorPurchase:title", {
            item: LK
          }),
          aside: !pK.isTest && !IK && (0, YK.jsx)(sK.k, {
            amount: jK,
            className: "CreatorPurchaseBalance",
            children: (0, YK.jsx)("span", {
              children: VK("creatorPurchase:owned")
            })
          })
        }), (0, YK.jsx)(eK, {
          prompt: pK,
          price: hK && (0, YK.jsx)(sK.k, {
            amount: pK.price,
            className: "CreatorPurchasePrice"
          })
        }), pK.isTest && (0, YK.jsx)(dK, {
          kind: "product"
        }), IK && (0, YK.jsx)(FK, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            tK.read()
          }
        }), "choose" === RK.kind && uK > 0 && (0, YK.jsxs)(YK.Fragment, {
          children: [(0, YK.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: VK("creatorPurchase:shortBy", {
              amount: uK.toLocaleString()
            })
          }), rK && (0, YK.jsx)(yK, {
            shortBy: uK,
            source: (NK = pK.sku, `creatorProduct:${NK}`),
            onPaid: PK,
            onLogIn: AK,
            onOpenStore: XK
          })]
        }), HK && (0, YK.jsx)(gK, {
          disabled: qK,
          loading: qK,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: pK.sku
          },
          onBuy: cK,
          children: (0, YK.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [VK("general:buy"), (0, YK.jsx)("span", {
              children: "\xb7"
            }), (0, YK.jsx)(sK.k, {
              amount: pK.price
            })]
          })
        }, qK ? "awaitingBalance" : "ready"), ("awaiting" === RK.kind || "buying" === RK.kind) && (0, YK.jsx)(oK, {
          hint: "awaiting" === RK.kind ? VK("creatorPurchase:awaitingGems") : VK("creatorPurchase:buying", {
            item: LK
          }),
          label: VK("general:buy")
        }), "ended" === RK.kind && (0, YK.jsx)(xK, {
          ending: RK.ending,
          item: LK
        })]
      });
      var NK
    }
    var nK = iK(2862),
      BK = iK(10859),
      Kw = iK(3389),
      ww = iK(6349),
      iw = iK(10913),
      pw = iK(2867),
      aw = iK(3344),
      Aw = iK(10921),
      Xw = iK(146),
      Vw = iK(5854),
      rw = iK(5886),
      Qw = iK(10864),
      Ww = iK(10870),
      Uw = iK(10879),
      vw = iK(4912),
      sw = iK(6074),
      jw = iK(5851);

    function tw(KK) {
      let {
        item: wK,
        coresNeeded: iK,
        sku: pK,
        upgrading: aK,
        heldPlan: AK,
        noPlan: XK,
        tooFewSold: VK,
        onPaid: rK,
        onLogIn: QK
      } = KK;
      const {
        t: WK
      } = (0, UK.C)(), {
        plans: vK,
        loadFailed: sK,
        retry: jK,
        purchaseUnderWay: tK,
        subscribeHeld: RK,
        notice: cK,
        subscribePlan: PK,
        changePlan: uK
      } = (0, Ww.e)(QK, {
        inPopup: !0
      }), qK = (0, Uw.i)(Qw.o, null !== AK), IK = null !== qK.subscription && qK.subscription.info.currentPeriodEnd <= Date.now();
      if (sK) return (0, YK.jsx)(FK, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: jK
      });
      if (null === vK || qK.loading) return (0, YK.jsx)(ZK, {});
      if (null !== AK && IK) return AK;
      const LK = null === aK ? (0, Qw.r)(vK, iK) : (0, Qw.r)((0, Qw.f)(vK, aK.from.levels), aK.cores);
      if (null === LK) return 0 === vK.length ? XK : VK;
      const HK = (0, Vw.h)(WK, LK.pkg, "long"),
        NK = 1 === iK;
      let bK = "creatorPurchase:planNeedsBigger";
      return LK.cores === iK && (bK = NK ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, YK.jsxs)(YK.Fragment, {
        children: [null === aK && (0, YK.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: WK(bK, {
            item: wK,
            count: iK,
            cores: LK.cores,
            price: HK,
            lock: (0, Xw.W)(nK.f)
          })
        }), (0, YK.jsx)(hK.e, {
          notice: cK,
          className: "CreatorPurchaseNotice"
        }), (null === cK || void 0 === cK ? void 0 : cK.offersRestore) && (0, YK.jsx)(sw.f, {}), (0, YK.jsx)(gK, {
          disabled: RK,
          loading: tK,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${pK}:${LK.cores}`
          },
          onBuy: () => {
            !async function() {
              const KK = function(KK) {
                  return `creatorMembership:${KK}`
                }(pK),
                wK = await (null === aK ? PK(LK, KK) : uK(aK.from, LK, KK));
              "completed" === (null === wK || void 0 === wK ? void 0 : wK.kind) && rK()
            }()
          },
          children: WK(null === aK ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, jw.f)() && (0, YK.jsx)(jw.d, {
          pkg: LK.pkg
        })]
      })
    }

    function Rw(KK) {
      var wK, iK;
      let {
        cores: pK,
        appStorePlanChange: aK,
        tooFewSold: AK,
        ...XK
      } = KK;
      const VK = (0, Uw.i)(Qw.o, !0),
        rK = (0, Ww.j)(VK),
        QK = null !== (wK = null === (iK = VK.subscription) || void 0 === iK ? void 0 : iK.storePage) && void 0 !== wK ? wK : null;
      if (VK.loading) return (0, YK.jsx)(ZK, {});
      if (VK.loadFailed && !VK.loaded) return (0, YK.jsx)(FK, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: VK.reload
      });
      if (null === rK) {
        const KK = aK && (0, jw.f)() && "appStore" === (null === QK || void 0 === QK ? void 0 : QK.store) ? QK.url : null;
        return null === KK ? XK.noPlan : (0, YK.jsx)(Pw, {
          url: KK,
          cores: pK,
          sku: XK.sku,
          tooFewSold: AK
        })
      }
      return (0, YK.jsx)(tw, {
        ...XK,
        upgrading: {
          from: rK,
          cores: pK
        },
        heldPlan: null,
        tooFewSold: XK.noPlan
      })
    }

    function Pw(KK) {
      let {
        url: wK,
        cores: iK,
        sku: pK,
        tooFewSold: aK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), {
        plans: XK,
        loadFailed: rK,
        retry: QK
      } = (0, Ww.e)(VK.b, {
        inPopup: !0
      });
      return rK ? (0, YK.jsx)(FK, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: QK
      }) : null === XK ? (0, YK.jsx)(ZK, {}) : null === (0, Qw.r)(XK, iK) ? aK : (0, YK.jsx)(cK._, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: pK
        },
        onClick: () => {
          (0, vw.i)(wK).catch((() => {}))
        },
        children: AK("memberCores:changePlanInStore", {
          store: rw.v.appStore
        })
      })
    }
    var uw = iK(10894);
    const Yw = {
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

    function qw(KK) {
      let {
        shortfall: wK,
        plural: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, UK.C)(), AK = Yw.freeFrom[iK];
      return (0, YK.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: pK(AK, {
          memberships: (0, Aw.d)(aK.code, AK, wK.toEnd),
          date: (0, iw.c)(aK.code, AK, wK.until)
        })
      })
    }

    function gw(KK) {
      let {
        shortfall: wK,
        price: iK,
        item: pK,
        sku: aK,
        onOpenMemberCores: AK,
        onPaid: XK,
        onLogIn: VK
      } = KK;
      const {
        t: rK
      } = (0, UK.C)(), QK = (0, WK.useMemberCorePlansSold)(), vK = 1 === wK.shortBy ? "one" : "other", sK = Yw["ownTooFew" === wK.kind ? "more" : "free"][vK], jK = (0, YK.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: rK(sK, {
          count: wK.shortBy
        })
      }), tK = (0, YK.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rK("creatorPurchase:coresNotSoldHere")
      }), RK = QK && (0, uw.e)(wK), PK = KK => (0, YK.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rK("creatorPurchase:noPlanGivesCores", {
          cores: String(KK)
        })
      }), uK = (0, YK.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rK("creatorPurchase:coresRanOutHint")
      }), qK = QK && wK.upgradeTo <= pw.z[pw.z.length - 1], gK = (0, YK.jsx)(cK._, {
        className: "CreatorPurchaseMemberCores",
        href: aw.f,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: aK
        },
        onClick: AK,
        children: rK("memberCores:title")
      }), IK = QK && "ownTooFew" === wK.kind && !RK, LK = (0, YK.jsxs)(YK.Fragment, {
        children: [(0, YK.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rK("creatorPurchase:planCantGrow")
        }), gK]
      }), HK = (0, YK.jsxs)(YK.Fragment, {
        children: ["locked" === wK.kind && (0, YK.jsx)(qw, {
          shortfall: wK,
          plural: vK
        }), "freeable" === wK.kind && (0, YK.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rK(Yw.freeHint[vK])
        })]
      });
      return (0, uw.h)(wK, QK) ? (0, YK.jsx)(tw, {
        item: pK,
        coresNeeded: iK,
        sku: aK,
        upgrading: null,
        heldPlan: (0, YK.jsxs)(YK.Fragment, {
          children: [jK, uK, gK]
        }),
        noPlan: (0, YK.jsxs)(YK.Fragment, {
          children: [jK, tK]
        }),
        tooFewSold: (0, YK.jsxs)(YK.Fragment, {
          children: [jK, PK(iK)]
        }),
        onPaid: XK,
        onLogIn: VK
      }) : (0, YK.jsxs)(YK.Fragment, {
        children: [jK, "ownTooFew" === wK.kind && !QK && tK, !qK && HK, RK && uK, ("freeable" === wK.kind || "locked" === wK.kind || RK || IK && !qK) && gK, qK && (0, YK.jsx)(Rw, {
          cores: wK.upgradeTo,
          item: pK,
          coresNeeded: iK,
          sku: aK,
          noPlan: IK ? LK : HK,
          appStorePlanChange: !RK,
          tooFewSold: (0, YK.jsxs)(YK.Fragment, {
            children: [PK(wK.upgradeTo), IK && gK, !IK && HK]
          }),
          onPaid: XK,
          onLogIn: VK
        })]
      })
    }
    const Iw = {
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
      Lw = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Hw = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function hw() {
      return BK.d.refetchWhileShown()
    }

    function Nw(KK) {
      let {
        price: wK,
        item: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, UK.C)(), AK = (0, ww.e)(6e4), XK = 1 === wK ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, YK.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: pK(XK, {
          count: wK,
          item: iK,
          date: (0, iw.c)(aK.code, XK, AK + nK.f)
        })
      })
    }

    function bw(KK) {
      const {
        t: wK
      } = (0, UK.C)(), {
        prompt: iK
      } = KK;
      return iK.isHeld ? (0, YK.jsx)(Cw, {
        prompt: iK,
        title: wK("creatorPurchase:titleMember", {
          item: iK.name
        }),
        children: (0, YK.jsx)(cK.k, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: KK.onClose,
          children: wK("creatorPurchase:ok")
        })
      }) : iK.isTest || nK.h ? (0, YK.jsx)(Dw, {
        ...KK
      }) : (0, YK.jsx)(Cw, {
        prompt: iK,
        title: wK("creatorPurchase:titleJoin", {
          item: iK.name
        }),
        children: (0, YK.jsx)(xK, {
          ending: Hw,
          item: iK.name
        })
      })
    }

    function Cw(KK) {
      let {
        prompt: wK,
        title: iK,
        children: pK
      } = KK;
      return (0, YK.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, YK.jsx)(OK, {
          title: iK,
          aside: null
        }), (0, YK.jsx)(eK, {
          prompt: wK,
          price: !1
        }), pK]
      })
    }

    function Dw(KK) {
      var wK, iK;
      let {
        prompt: pK,
        buy: aK,
        onOpenMemberCores: AK,
        onLogIn: XK
      } = KK;
      const {
        t: VK
      } = (0, UK.C)(), rK = (0, Kw.g)(BK.d, !1), {
        reading: QK,
        read: WK
      } = TK(BK.d, {
        skip: pK.isTest,
        watch: hw
      }), vK = (0, jK.useCallback)((() => {
        WK()
      }), [WK]), {
        step: tK,
        purchase: RK,
        onPaid: cK
      } = mK({
        prompt: pK,
        buy: aK,
        store: BK.d,
        data: rK.data,
        spendable: KK => KK.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Iw,
        gaveUp: Lw,
        onShort: vK
      }), PK = QK || rK.failed ? null : rK.data, uK = null === PK && !pK.isTest, qK = pK.isTest || null === PK ? null : (0, uw.c)(PK, pK.price, Date.now()), IK = "choose" === tK.kind && uK && rK.failed && !QK, LK = pK.name, HK = pK.isTest || rK.failed && !QK || "ended" === tK.kind ? 0 : null !== (wK = null === (iK = rK.data) || void 0 === iK ? void 0 : iK.freeCores) && void 0 !== wK ? wK : 0, hK = "choose" === tK.kind && null === qK && !IK, NK = ("choose" === tK.kind || "awaiting" === tK.kind) && !hK;
      return (0, YK.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, YK.jsx)(OK, {
          title: VK("creatorPurchase:titleJoin", {
            item: LK
          }),
          aside: HK > 0 && (0, YK.jsx)(sK.d, {
            amount: HK,
            className: "CreatorPurchaseBalance"
          })
        }), (0, YK.jsx)(eK, {
          prompt: pK,
          price: NK && (0, YK.jsx)(sK.d, {
            amount: pK.price,
            className: "CreatorPurchasePrice"
          })
        }), pK.isTest && (0, YK.jsx)(dK, {
          kind: "membership"
        }), IK && (0, YK.jsx)(FK, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            WK()
          }
        }), "choose" === tK.kind && null !== qK && (0, YK.jsx)(gw, {
          shortfall: qK,
          price: pK.price,
          item: LK,
          sku: pK.sku,
          onOpenMemberCores: AK,
          onPaid: cK,
          onLogIn: XK
        }), hK && (0, YK.jsxs)(YK.Fragment, {
          children: [!pK.isTest && (0, YK.jsx)(Nw, {
            price: pK.price,
            item: LK
          }), (0, YK.jsx)(gK, {
            disabled: uK,
            loading: uK,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: pK.sku
            },
            onBuy: RK,
            children: (0, YK.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [VK("creatorPurchase:join"), (0, YK.jsx)("span", {
                children: "\xb7"
              }), (0, YK.jsx)(sK.d, {
                amount: pK.price
              })]
            })
          }, uK ? "awaitingCores" : "ready")]
        }), ("awaiting" === tK.kind || "buying" === tK.kind) && (0, YK.jsx)(oK, {
          hint: "awaiting" === tK.kind ? VK("creatorPurchase:awaitingCores") : VK("creatorPurchase:joining", {
            item: LK
          }),
          label: VK("creatorPurchase:join")
        }), "ended" === tK.kind && (0, YK.jsx)(xK, {
          ending: tK.ending,
          item: LK
        })]
      })
    }
    const Jw = 600,
      Mw = [{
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

    function Ow(KK) {
      let {
        prompt: wK,
        gate: iK,
        close: pK
      } = KK;
      const {
        t: aK
      } = (0, UK.C)(), {
        wrapperProps: AK
      } = uK(iK);
      return (0, YK.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Jw}ms`
        },
        children: [(0, YK.jsx)(OK, {
          title: aK("creatorPurchase:got", {
            item: wK.name
          }),
          aside: wK.isTest && (0, YK.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: aK("creatorPurchase:testBadge")
          })
        }), (0, YK.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, YK.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, YK.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, YK.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: Mw.map(((KK, wK) => {
                let {
                  angle: iK,
                  reach: pK,
                  delayMs: aK,
                  colour: AK,
                  size: XK,
                  spin: VK
                } = KK;
                const rK = iK * Math.PI / 180;
                return (0, YK.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${AK}`,
                  style: {
                    "--x": Math.cos(rK) * pK,
                    "--y": Math.sin(rK) * pK,
                    "--angle": `${iK}deg`,
                    "--delay": `${aK}ms`,
                    "--size": XK,
                    "--spin": `${VK}deg`
                  }
                }, wK)
              }))
            }), (0, YK.jsx)(fK, {
              icon: wK.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, YK.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== wK.description && (0, YK.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: wK.description
            }), (0, YK.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...AK,
              children: (0, YK.jsx)(cK.k, {
                padDefaultFocus: !0,
                onClick: () => {
                  iK.takeClick() && pK()
                },
                children: aK("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function dw(KK) {
      const {
        prompt: wK
      } = KK;
      let iK = !1,
        pK = !1,
        aK = () => {},
        WK = null;
      const UK = () => {
          WK ??= function(KK) {
            const wK = new PK(Jw, (() => performance.now())),
              iK = AK.NotificationProvider.showCustomPopup({
                body: iK => (0, YK.jsx)(Ow, {
                  prompt: KK,
                  gate: wK,
                  close: iK
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  wK.isReady() && iK.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return iK.tearDownNotification
          }(wK)
        },
        vK = () => {
          pK || aK()
        };

      function sK(KK) {
        return async wK => {
          pK = !0;
          try {
            const pK = await KK(wK);
            return "purchased" === pK && (iK = !0, UK(), aK()), pK
          } finally {
            pK = !1
          }
        }
      }
      const jK = AK.NotificationProvider.showCustomPopup({
        body: wK => {
          aK = wK;
          const iK = () => {
            wK(), (0, VK.b)()
          };
          return "membership" === KK.kind ? (0, YK.jsx)(bw, {
            prompt: KK.prompt,
            buy: sK(KK.buy),
            onOpenMemberCores: () => {
              wK(), (0, QK.c)(KK.prompt)
            },
            onLogIn: iK,
            onClose: wK
          }) : (0, YK.jsx)(lK, {
            prompt: KK.prompt,
            buy: sK(KK.buy),
            onLogIn: iK,
            onOpenStore: () => {
              wK(), (0, rK.r)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: vK,
        onExitButton: vK,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: jK.getResult().then((() => (iK || wK.isHeld || (0, XK.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: wK.sku
        }), iK ? "purchased" : "declined"))),
        showSuccess: UK,
        close: () => {
          var KK;
          jK.tearDownNotification(), null === (KK = WK) || void 0 === KK || KK()
        }
      }
    }
    const fw = 24e4;
    let ew = null;

    function ow(KK, wK) {
      const iK = KK.waitingBuy;
      KK.waitingBuy = null, null === iK || void 0 === iK || iK.settle(wK)
    }

    function Fw(KK, wK) {
      pK.gameBridge.send("answerCreatorPurchase", {
        gV: KK,
        accepted: !0,
        IV: wK
      })
    }

    function Zw(KK) {
      pK.gameBridge.send("answerCreatorPurchase", {
        gV: KK,
        accepted: !1,
        IV: 0
      })
    }

    function xw(KK) {
      return "notEnoughCores" === KK || "alreadyMember" === KK ? (console.warn(`Creator purchase: a product prompt got the membership state ${KK}`), "failed") : KK
    }

    function yw(KK) {
      return "notEnough" === KK ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : KK
    }

    function zw(KK, wK) {
      const iK = {
          sku: KK.cpSku,
          name: KK.cpName,
          description: KK.cpDescription,
          icon: KK.cpIcon,
          price: KK.cpPrice,
          gameName: KK.cpGameName,
          isTest: KK.cpIsTest,
          isHeld: KK.cpIsHeld
        },
        pK = KK => iK => function(KK, wK, iK) {
          return new Promise((pK => {
            const aK = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${KK.gV}`), ow(KK, "failed")
            }), fw);
            KK.waitingBuy = {
              IV: wK,
              settle: KK => {
                clearTimeout(aK), pK(iK(KK))
              }
            }, Fw(KK.gV, wK)
          }))
        }(wK, iK, KK);
      return "product" === KK.cpProductKind ? {
        kind: "product",
        prompt: iK,
        buy: pK(xw)
      } : {
        kind: "membership",
        prompt: iK,
        buy: pK(yw)
      }
    }

    function Sw(KK) {
      const wK = KK;
      "prompt" === wK.cpMsg ? function(KK) {
        var wK;
        if ((null === (wK = ew) || void 0 === wK ? void 0 : wK.gV) === KK.cpPromptId) return void(ew.declined ? Zw(ew.gV) : null !== ew.waitingBuy && Fw(ew.gV, ew.waitingBuy.IV));
        const iK = {
            gV: KK.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          pK = dw(zw(KK, iK));
        iK.close = pK.close, iK.showSuccess = pK.showSuccess, ew = iK, (0, aK.b)((() => {
          iK.ended = !0, pK.close(), ow(iK, "failed"), ew === iK && (ew = null)
        })), pK.result.then((KK => {
          "declined" !== KK || iK.ended || (iK.declined = !0, Zw(iK.gV))
        }))
      }(wK) : "state" === wK.cpMsg ? function(KK) {
        const {
          cpPromptId: wK,
          cpState: iK
        } = KK, pK = ew, aK = "notEnough" === iK || "notEnoughCores" === iK;
        (null === pK || void 0 === pK ? void 0 : pK.gV) !== wK || pK.ended || aK && null === pK.waitingBuy || (aK || (pK.ended = !0), "closed" === iK || null === pK.waitingBuy ? pK.close() : "purchased" === iK && pK.showSuccess(), ow(pK, "closed" === iK ? "failed" : iK))
      }(wK) : console.warn("Creator purchase: unknown game message", KK)
    }
  },
  10894: (KK, wK, iK) => {
    function pK(KK, wK) {
      return KK.active.reduce(((KK, wK) => KK + wK.cores), wK)
    }

    function aK(KK, wK, iK) {
      const aK = wK - KK.freeCores;
      if (aK <= 0) return null;
      const AK = pK(KK, wK);
      if (KK.ownedCores < wK) return {
        shortBy: aK,
        kind: "ownTooFew",
        owned: KK.ownedCores,
        delegated: AK - wK,
        upgradeTo: AK
      };
      const XK = AK - KK.ownedCores;
      let VK = 0;
      const rK = [],
        QK = [];
      for (const pK of KK.active) pK.unlocked || pK.lockedUntil <= iK ? (VK += pK.cores, rK.push(pK)) : QK.push(pK);
      if (VK >= XK) return {
        shortBy: aK,
        kind: "freeable",
        upgradeTo: AK
      };
      QK.sort(((KK, wK) => KK.lockedUntil - wK.lockedUntil));
      let WK = iK;
      for (const pK of QK) {
        if (VK >= XK && pK.lockedUntil > WK) break;
        WK = pK.lockedUntil, rK.push(pK), VK += pK.cores
      }
      rK.sort(((KK, wK) => wK.cores - KK.cores));
      const UK = [];
      let vK = 0,
        sK = 0;
      for (const [pK, RK] of rK.entries()) {
        if (vK >= XK) break;
        UK.push(RK), vK += RK.cores, sK = pK
      }
      const jK = UK[UK.length - 1],
        tK = rK.findLast(((KK, wK) => wK > sK && vK - jK.cores + KK.cores >= XK));
      return void 0 !== tK && (UK[UK.length - 1] = tK), {
        shortBy: aK,
        kind: "locked",
        until: WK,
        toEnd: UK,
        upgradeTo: AK
      }
    }

    function AK(KK, wK) {
      return wK && "ownTooFew" === (null === KK || void 0 === KK ? void 0 : KK.kind) && 0 === KK.owned && 0 === KK.delegated
    }

    function XK(KK) {
      return "ownTooFew" === KK.kind && 0 === KK.owned && KK.delegated > 0
    }
    iK.d(wK, {
      c: () => aK,
      e: () => XK,
      g: () => pK,
      h: () => AK
    })
  },
  39899: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(59);
    const aK = 2e3,
      AK = 10;

    function XK(KK) {
      let {
        waiting: wK,
        store: iK,
        data: XK,
        arrived: VK,
        onArrived: rK,
        onGaveUp: QK
      } = KK;
      const WK = (0, pK.useRef)({
        arrived: VK,
        onArrived: rK,
        onGaveUp: QK
      });
      WK.current = {
        arrived: VK,
        onArrived: rK,
        onGaveUp: QK
      }, (0, pK.useEffect)((() => {
        wK && WK.current.arrived(XK) && WK.current.onArrived()
      }), [wK, XK]), (0, pK.useEffect)((() => {
        if (!wK) return;
        let KK, pK = !1,
          XK = 0;
        const VK = () => {
            KK = setTimeout((() => {
              rK()
            }), aK)
          },
          rK = async () => {
            XK++, await iK.refresh(), pK || WK.current.arrived(iK.getState().data) || (XK >= AK ? WK.current.onGaveUp() : VK())
          };
        return VK(), () => {
          pK = !0, clearTimeout(KK)
        }
      }), [wK, iK])
    }
  },
  10913: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(1496);

    function aK(KK, wK, iK) {
      return (0, pK.g)(KK, wK, function(KK) {
        return 6e4 * Math.ceil(KK / 6e4)
      }(iK), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10921: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(1496);

    function aK(KK, wK, iK) {
      const aK = (0, pK.m)(KK, wK),
        AK = iK.map((KK => {
          let {
            membershipName: wK,
            game: iK
          } = KK;
          return null === iK ? wK : (0, pK.z)(aK, "memberCores:membershipInGame", {
            membership: wK,
            game: iK.name
          })
        }));
      return new Intl.ListFormat(aK, {
        type: "conjunction"
      }).format(AK)
    }
  },
  10859: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      e: () => vK,
      g: () => UK
    });
    var pK = iK(59),
      aK = iK(3389),
      AK = iK(2018),
      XK = iK(2198),
      VK = iK(1397),
      rK = iK(1403);
    class QK extends aK.d {
      constructor() {
        super("MemberCore delegations", ((KK, wK) => AK.e.makeSocialApiRequest("/social/membercores/mine", KK, {}, {
          retries: wK ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(XK.c, "memberships")
      }
      async end(KK) {
        const wK = {
            delegationId: KK
          },
          iK = await this.send("/social/membercores/end", wK);
        return "ended" === iK.outcome && this.refresh(), iK
      }
      async endLockNow(KK) {
        const wK = {
          delegationId: KK
        };
        await this.send("/social/membercores/end-lock-now", wK), this.refresh()
      }
      async send(KK, wK) {
        return await AK.e.makeSocialApiRequest(KK, await rK.userContextManager.getCurrentUserContext(), wK, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const WK = new QK;

    function UK() {
      const {
        userContext: KK
      } = (0, VK.c)();
      (0, pK.useEffect)((() => WK.refetchWhileShown()), []);
      const wK = (0, aK.g)(WK, !0);
      return wK.accountId === KK.whamm ? wK : {
        ...wK,
        data: null
      }
    }

    function vK(KK, wK) {
      return null !== KK && 0 === KK.ownedCores && wK.loaded && null === wK.subscription
    }
  },
  10864: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      f: () => QK,
      i: () => XK,
      k: () => WK,
      o: () => VK,
      r: () => AK
    });
    var pK = iK(2867),
      aK = iK(10866);

    function AK(KK, wK) {
      var iK;
      return null !== (iK = KK.find((KK => KK.cores >= wK))) && void 0 !== iK ? iK : null
    }

    function XK(KK) {
      return KK.flatMap((KK => {
        const wK = (0, pK.J)(KK.productId);
        return null === wK ? (console.warn(`Billing: the MemberCores placement sells ${KK.productId}, which is no MemberCore plan`), []) : [{
          cores: wK,
          pkg: KK
        }]
      })).sort(((KK, wK) => KK.cores - wK.cores))
    }
    const VK = {
      entitlementId: pK.E,
      placementId: pK.N
    };

    function rK(KK) {
      return KK.flatMap((KK => {
        const wK = (0, pK.J)(KK);
        return null === wK ? (console.warn(`Billing: a MemberCore subscription can change to ${KK}, which is no MemberCore plan`), []) : [wK]
      }))
    }

    function QK(KK, wK) {
      return KK.filter((KK => wK.includes(KK.cores)))
    }

    function WK(KK, wK, iK) {
      if (null === KK) return new Map;
      let pK = [];
      return KK.date.renews ? null !== wK && (pK = (0, aK.d)(iK, wK)) : pK = iK, new Map(pK.map((wK => {
        let {
          delegationId: iK
        } = wK;
        return [iK, KK.date.at]
      })))
    }
  },
  10870: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      h: () => sK,
      j: () => vK
    });
    var pK = iK(59),
      aK = iK(2867),
      AK = iK(5851),
      XK = iK(2836),
      VK = iK(10859),
      rK = iK(10864),
      QK = iK(6072);

    function WK(KK) {
      return null !== KK && KK.info.store === (0, XK.getBillingStore)()
    }

    function UK(KK) {
      return (0, pK.useMemo)((() => null === KK ? [] : (0, rK.c)(KK)), [KK])
    }

    function vK(KK) {
      let {
        subscription: wK,
        reload: iK
      } = KK;
      const pK = UK(WK(wK) && (0, XK.storeChangesPlansHere)() ? wK.actions.changeTo : null);
      return null === wK || 0 === pK.length ? null : {
        subscription: wK,
        levels: pK,
        reload: iK
      }
    }

    function sK(KK) {
      let {
        subscription: wK
      } = KK;
      const iK = WK(wK),
        pK = UK(iK ? wK.actions.changeAtRenewalTo : null),
        AK = iK ? wK.info.pendingProductId : null,
        XK = null === AK ? null : (0, aK.J)(AK);
      return null === wK || 0 === pK.length && null === XK ? null : {
        subscription: wK,
        levels: pK,
        movingTo: XK
      }
    }
    const jK = {
      placementId: aK.N,
      plan: {
        item: aK.N
      },
      loadPreview: null
    };

    function tK(KK) {
      let {
        inPopup: wK = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iK = (0, XK.useMemberCorePlansSold)(),
        {
          offer: WK,
          purchaseUnderWay: UK,
          notice: vK,
          subscribeHeld: sK,
          mountedRef: tK,
          checkOut: RK,
          retry: cK
        } = (0, QK.f)(jK, KK),
        [PK, uK] = (0, pK.useState)(!1);
      let YK = null;
      async function qK(KK) {
        if (!(0, AK.f)() || wK) return !0;
        uK(!0);
        const iK = await (0, AK.g)((0, aK.I)(KK.cores), KK.pkg);
        return tK.current && uK(!1), iK && tK.current
      }
      return iK && "unavailable" !== (null === WK || void 0 === WK ? void 0 : WK.kind) ? "loaded" === (null === WK || void 0 === WK ? void 0 : WK.kind) && (YK = (0, rK.i)(WK.packages)) : YK = [], {
        plans: YK,
        loadFailed: iK && "loadFailed" === (null === WK || void 0 === WK ? void 0 : WK.kind),
        retry: cK,
        purchaseUnderWay: UK || PK,
        subscribeHeld: sK,
        notice: vK,
        subscribePlan: async function(KK, wK) {
          if (!await qK(KK)) return null;
          const iK = await RK(KK.pkg, wK);
          return "completed" === (null === iK || void 0 === iK ? void 0 : iK.kind) && VK.d.refresh(), iK
        },
        changePlan: async function(KK, wK, iK) {
          if (!await qK(wK)) return null;
          const pK = await RK(wK.pkg, iK, KK.subscription.key);
          return "completed" === (null === pK || void 0 === pK ? void 0 : pK.kind) && (VK.d.refresh(), tK.current && KK.reload()), pK
        }
      }
    }
  },
  10879: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => cK,
      i: () => PK
    });
    var pK = iK(59),
      aK = iK(5586),
      AK = iK(5579),
      XK = iK(137),
      VK = iK(1397),
      rK = iK(2198),
      QK = iK(2836),
      WK = iK(5634),
      UK = iK(5886),
      vK = iK(5889),
      sK = iK(5865),
      jK = iK(5551),
      tK = iK(5561);

    function RK(KK, wK) {
      let {
        customerInfo: iK
      } = KK;
      const pK = (0, XK.b)(iK.entitlements, wK);
      if (void 0 !== pK) return Object.entries(iK.subscriptions).find((KK => {
        let [, wK] = KK;
        return wK.productId === pK.productId && wK.store === pK.store && !(0, aK.m)(wK.status)
      }))
    }

    function cK(KK) {
      var wK;
      return null !== (wK = KK.pendingProductId) && void 0 !== wK ? wK : KK.productId
    }

    function PK(KK, wK) {
      var iK;
      const {
        userContext: aK
      } = (0, VK.c)(), PK = (0, QK.usePurchasesAllowed)(), uK = wK && PK, YK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.placementId) && void 0 !== iK ? iK : null, qK = (0, pK.useRef)(KK);
      qK.current = KK;
      const [gK, IK] = (0, pK.useState)(null), [LK, HK] = (0, pK.useState)(!1), [hK, NK] = (0, pK.useState)(!1), [bK, CK] = (0, pK.useState)(null), [DK, JK] = (0, pK.useState)(0);
      (0, pK.useEffect)((() => {
        if (!uK) return;
        let KK = !1;
        const wK = () => {
          (async function(KK) {
            var wK, iK;
            const [pK, aK] = await Promise.all([(0, tK.getBillingClient)().getSubscriptions(), null === KK ? [] : (0, jK.j)(KK.placementId)]), AK = void 0 === (null === KK || void 0 === KK ? void 0 : KK.renewalPlacementIdOf) ? void 0 : RK(pK, KK.entitlementId), XK = void 0 === AK ? null : null !== (wK = null === KK || void 0 === KK || null === (iK = KK.renewalPlacementIdOf) || void 0 === iK ? void 0 : iK.call(KK, cK(AK[1]))) && void 0 !== wK ? wK : null;
            return [pK, null === XK ? aK : await (0, jK.j)(XK)]
          })(qK.current).then((wK => {
            let [iK, pK] = wK;
            KK || (IK({
              for: aK,
              answer: iK,
              packages: pK
            }), HK(!1))
          }), (wK => {
            console.error("Billing: loading the player's subscriptions failed:", wK), KK || HK(!0)
          }))
        };
        wK();
        const iK = rK.c.addRefetchListener("billing", wK);
        return () => {
          KK = !0, iK()
        }
      }), [uK, aK, YK, DK]);
      const MK = uK && null !== KK && null !== gK && gK.for === aK,
        OK = MK ? function(KK, wK, iK, pK) {
          var aK, VK;
          const rK = (0, sK.b)(KK.customerInfo, wK, pK),
            WK = null === rK ? void 0 : RK(KK, wK);
          if (null === rK || void 0 === WK) return null;
          const [vK, jK] = WK, tK = (0, QK.getBillingStore)(), PK = (0, QK.getBillingSurface)(), uK = cK(jK), YK = jK.store === tK && null !== (aK = iK.find((KK => KK.productId === uK))) && void 0 !== aK ? aK : null;
          return {
            key: vK,
            info: jK,
            actions: (0, UK.t)(null !== (VK = (0, XK.b)(KK.actions, vK)) && void 0 !== VK ? VK : AK.v, jK, PK),
            date: rK,
            pkg: YK,
            storePage: (0, UK.m)(jK, PK)
          }
        }(gK.answer, KK.entitlementId, gK.packages, Date.now()) : null;
      const dK = uK && null !== KK && LK;
      return {
        subscription: OK,
        loaded: MK,
        loading: uK && null !== KK && !MK && !dK,
        loadFailed: dK,
        busy: hK,
        errorKey: bK,
        change: async function(KK, wK) {
          if (null === OK || hK || (0, vK.d)(aK)) return !1;
          if (void 0 !== wK && !await wK()) return !1;
          NK(!0), CK(null);
          try {
            const wK = await
            function(KK, wK) {
              const iK = (0, tK.getBillingClient)();
              switch (wK) {
                case "cancel":
                  return iK.cancelSubscription(KK);
                case "resume":
                  return iK.resumeSubscription(KK);
                default:
                  return iK.changeSubscriptionAtRenewal(KK, wK.changeAtRenewalTo)
              }
            }(OK.key, KK);
            return IK((KK => null === KK ? null : {
              ...KK,
              for: aK,
              answer: wK
            })), (0, WK.i)(), !1
          } catch (iK) {
            return (0, vK.f)(iK, CK), !0
          } finally {
            NK(!1)
          }
        },
        openManagePage: async function() {
          if (null !== OK && !hK && !(0, vK.d)(aK)) {
            NK(!0), CK(null);
            try {
              await (0, vK.e)(OK.key)
            } catch (KK) {
              (0, vK.f)(KK, CK)
            } finally {
              NK(!1)
            }
          }
        },
        reload: function() {
          HK(!1), JK((KK => KK + 1))
        }
      }
    }
  },
  10580: (KK, wK, iK) => {
    function pK(KK) {
      let wK = AK[KK];
      const iK = KK.split(" ");
      if (iK.splice(iK.length - 2, 2), iK.length > 0) {
        const KK = iK.join(" "),
          pK = aK[KK];
        pK && (wK = pK)
      }
      return wK
    }
    iK.d(wK, {
      c: () => AK,
      d: () => pK
    });
    const aK = {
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
      AK = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10752: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = {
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
  10572: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK,
      f: () => cK,
      h: () => jK,
      j: () => UK,
      k: () => vK
    });
    var pK = iK(10577),
      aK = iK(10583),
      AK = iK(10580),
      XK = iK(137);
    const VK = new Set(["Air", "Unloaded", "temp"]),
      rK = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      QK = new Set(pK.d);

    function WK(KK) {
      var wK;
      return !VK.has(KK) && !rK.test(KK) && (null === (wK = (0, XK.b)(aK.g, KK)) || void 0 === wK ? void 0 : wK.name) === KK
    }

    function UK(KK) {
      return QK.has(KK)
    }

    function vK(KK) {
      return WK(KK) || UK(KK)
    }
    const sK = ["SuperGem", "MemberCore"];

    function jK(KK) {
      return sK.includes(KK)
    }
    let tK = null;

    function RK() {
      return null === tK && (aK.f.finish(), tK = Object.keys(aK.g).filter(WK).sort(((KK, wK) => Number(void 0 === aK.g[KK].type) - Number(void 0 === aK.g[wK].type)))), tK
    }

    function cK(KK) {
      var wK, iK;
      return ("GrayscaleArmour" === (null === (wK = (0, XK.b)(aK.g, KK)) || void 0 === wK ? void 0 : wK.type) || Object.hasOwn(AK.c, KK)) && null !== (iK = (0, AK.d)(KK)) && void 0 !== iK ? iK : null
    }
  },
  10866: (KK, wK, iK) => {
    function pK(KK, wK) {
      let iK = function(KK) {
        let wK = 0;
        for (const {
            cores: iK
          }
          of KK) wK += iK;
        return wK
      }(KK);
      const pK = [],
        aK = [...KK].sort(((KK, wK) => wK.startedAt - KK.startedAt));
      for (const AK of aK) {
        if (iK <= wK) break;
        pK.push(AK), iK -= AK.cores
      }
      return pK
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  10577: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => aK
    });
    const pK = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      aK = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);