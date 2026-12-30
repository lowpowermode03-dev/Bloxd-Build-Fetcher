export const id = 177;
export const ids = [177];
export const modules = {
  55894: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      onCreatorPurchaseGameMessage: () => fE
    });
    var cD = aD(2772),
      mD = aD(43025),
      kD = aD(1870),
      TD = aD(2040),
      vD = aD(5756),
      nD = aD(4070),
      sD = aD(6326);
    aD(5479);
    var ID = aD(2852),
      uD = aD(1522),
      yD = aD(5435),
      SD = aD(4904),
      CD = aD(70),
      FD = aD(1399),
      jD = aD.n(FD),
      VD = aD(2012);
    class eD {
      constructor(DD, ED) {
        this.delayMs = DD, this.now = ED, this.readyAt = null, this.pressStartedAt = null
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
        const DD = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === DD || DD >= this.readyAt)
      }
    }

    function bD(DD) {
      const [ED, aD] = (0, CD.useState)(!1);
      return (0, CD.useEffect)((() => {
        DD.open();
        const ED = setTimeout((() => {
          aD(!0)
        }), DD.delayMs);
        return () => {
          clearTimeout(ED)
        }
      }), [DD]), {
        ready: ED,
        wrapperProps: {
          "data-pad-arming": ED ? void 0 : "",
          onPointerDownCapture: () => {
            DD.pressStarted()
          },
          onKeyDownCapture: ED => {
            if ("Enter" === ED.key || " " === ED.key) return ED.repeat || !DD.isReady() ? (ED.preventDefault(), void ED.stopPropagation()) : void DD.pressStarted()
          }
        }
      }
    }
    var WD = aD(1435);
    const wD = 2100;

    function MD(DD) {
      let {
        disabled: ED = !1,
        loading: aD = !1,
        onBuy: cD,
        analyticsClick: mD,
        children: kD
      } = DD;
      const [vD] = (0, CD.useState)((() => new eD(wD, (() => performance.now())))), {
        ready: nD,
        wrapperProps: sD
      } = bD(vD);
      return (0, WD.jsxs)("div", {
        className: jD()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !nD
        }),
        ...sD,
        children: [(0, WD.jsx)(VD.m, {
          disabled: ED,
          loading: aD,
          padDefaultFocus: !0,
          onClick: () => {
            vD.takeClick() && null === document.pointerLockElement && (mD && (0, TD.reportAnalyticsClick)(mD), cD())
          },
          children: kD
        }), (0, WD.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${wD}ms`
          }
        })]
      })
    }
    var AD = aD(5526),
      PD = aD(5716),
      ND = aD(5819),
      GD = aD(5847),
      tD = aD(3132),
      KD = aD(10489),
      HD = aD(1642),
      QD = aD(1911),
      rD = aD(2915),
      qD = aD(2025);

    function BD(DD) {
      let {
        title: ED,
        aside: aD
      } = DD;
      return (0, WD.jsxs)(HD.e, {
        className: "CreatorPurchaseHeader",
        children: [(0, WD.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: ED
        }), aD]
      })
    }

    function JD(DD) {
      let {
        kind: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)();
      return (0, WD.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, WD.jsx)("div", {
          children: aD("creatorPurchase:testFree")
        }), "membership" === ED && (0, WD.jsx)("div", {
          children: aD("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function RD(DD) {
      let {
        icon: ED,
        className: aD
      } = DD;
      return (0, WD.jsxs)("div", {
        className: aD,
        children: [(0, KD.j)(ED) && (0, WD.jsx)(QD.e, {
          name: ED
        }), !(0, KD.j)(ED) && (0, WD.jsx)(rD.e, {
          itemName: ED,
          amount: 0
        })]
      })
    }

    function XD(DD) {
      let {
        prompt: ED,
        price: aD
      } = DD;
      return (0, WD.jsxs)("div", {
        className: jD()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(aD)
        }),
        children: [(0, WD.jsx)(RD, {
          icon: ED.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, WD.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, WD.jsx)("b", {
            children: ED.name
          }), "" !== ED.description && (0, WD.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: ED.description
          })]
        }), aD]
      })
    }

    function oD(DD) {
      let {
        hint: ED,
        label: aD
      } = DD;
      return (0, WD.jsxs)(WD.Fragment, {
        children: [(0, WD.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: ED
        }), (0, WD.jsx)(VD.m, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: aD
        })]
      })
    }

    function LD(DD) {
      let {
        messageKey: ED,
        onRetry: aD
      } = DD;
      return (0, WD.jsx)(GD.f, {
        messageKey: ED,
        retry: aD,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function xD() {
      return (0, WD.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, WD.jsx)(qD.c, {})
      })
    }

    function iD(DD) {
      let {
        ending: {
          messageKey: ED,
          tone: aD
        },
        item: cD
      } = DD;
      const {
        t: mD
      } = (0, uD.H)();
      return (0, WD.jsx)("div", {
        className: jD()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === aD
        }),
        children: mD(ED, {
          item: cD
        })
      })
    }

    function zD(DD) {
      var ED;
      let {
        shortBy: aD,
        source: cD,
        onPaid: mD,
        onLogIn: kD,
        onOpenStore: TD
      } = DD;
      const {
        t: vD
      } = (0, uD.H)(), {
        bundles: nD,
        loadFailed: sD,
        retry: ID,
        purchaseUnderWay: yD,
        notice: FD,
        buyBundle: VD
      } = (0, AD.b)(aD, kD, {
        tagsShown: !1
      }), [eD, bD] = (0, CD.useState)(null);
      if (sD) return (0, WD.jsx)(LD, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: ID
      });
      if (!nD) return (0, WD.jsx)(xD, {});
      const {
        suggested: wD,
        covers: KD
      } = (0, PD.d)(nD, aD), HD = null !== (ED = wD.find((DD => DD.sku === eD))) && void 0 !== ED ? ED : wD[0], QD = HD.amount - aD, rD = KD ? HD === wD[0] ? "covers" : "upsell" : "short";
      return (0, WD.jsxs)(WD.Fragment, {
        children: [(0, WD.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: wD.map((DD => {
            const ED = DD === HD;
            return (0, WD.jsxs)("button", {
              type: "button",
              className: jD()("CreatorPurchaseBundle", {
                Selected: ED
              }),
              "aria-pressed": ED,
              disabled: yD,
              onClick: () => {
                bD(DD.sku)
              },
              children: [(0, WD.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, WD.jsx)(SD.f, {
                  amount: DD.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), KD && DD !== wD[0] && (0, WD.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: vD("creatorPurchase:recommended")
                })]
              }), (0, WD.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, ND.e)(DD.package)
              })]
            }, DD.sku)
          }))
        }), KD && QD > 0 && (0, WD.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: vD("creatorPurchase:leftOver", {
            amount: QD.toLocaleString()
          })
        }), !KD && (0, WD.jsx)(tD.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: TD,
          children: vD("creatorPurchase:getMoreGems")
        }), (0, WD.jsx)(GD.e, {
          notice: FD,
          className: "CreatorPurchaseNotice"
        }), (0, WD.jsx)(MD, {
          loading: yD,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${HD.sku}:${rD}`
          },
          onBuy: () => {
            !async function(DD) {
              const ED = await VD(DD, cD);
              KD && "completed" === ED.kind && mD()
            }(HD)
          },
          children: vD("general:buy")
        })]
      })
    }
    var fD = aD(3166),
      lD = aD(40167);

    function hD(DD) {
      let {
        prompt: ED,
        buy: aD,
        store: cD,
        data: mD,
        spendable: kD,
        shortOutcome: TD,
        endings: vD,
        gaveUp: nD,
        onShort: sD
      } = DD;
      const ID = (0, fD.e)(),
        [uD, yD] = (0, CD.useState)({
          kind: "choose"
        }),
        SD = (0, CD.useCallback)((() => {
          (async () => {
            let DD;
            yD({
              kind: "buying"
            });
            try {
              DD = await aD(ED.price)
            } catch (mD) {
              console.error("Creator purchase: sending failed", ED.sku, mD), DD = "failed"
            }
            if ("purchased" !== DD) {
              if (ID.current) DD === TD ? (await sD(), ID.current && yD({
                kind: "choose"
              })) : yD({
                kind: "ended",
                ending: vD[DD]
              })
            } else ED.isTest || cD.refresh()
          })()
        }), [aD, vD, ID, sD, ED.isTest, ED.price, ED.sku, TD, cD]);
      (0, lD.e)({
        waiting: "awaiting" === uD.kind,
        store: cD,
        data: mD,
        arrived: DD => null !== DD && kD(DD) >= ED.price,
        onArrived: SD,
        onGaveUp: () => {
          yD({
            kind: "ended",
            ending: nD
          })
        }
      });
      const FD = (0, CD.useCallback)((() => {
        yD((DD => "choose" === DD.kind ? {
          kind: "awaiting"
        } : DD))
      }), []);
      return {
        step: uD,
        purchase: SD,
        onPaid: FD
      }
    }

    function YD(DD) {
      let {
        skip: ED = !1,
        watch: aD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cD = (0, fD.e)(),
        [mD, kD] = (0, CD.useState)(!ED),
        TD = (0, CD.useCallback)((async () => {
          kD(!0), await DD.refresh(), cD.current && kD(!1)
        }), [cD, DD]);
      return (0, CD.useEffect)((() => {
        ED || TD()
      }), [TD, ED]), (0, CD.useEffect)((() => ED || null === aD || void 0 === aD ? void 0 : aD()), [ED, aD]), {
        reading: mD,
        read: TD
      }
    }
    const UD = {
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
      pD = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function gD() {
      return yD.premiumCurrencyWalletStore.refresh()
    }

    function ZD(DD) {
      var ED, aD;
      let {
        prompt: cD,
        buy: mD,
        onLogIn: kD,
        onOpenStore: TD
      } = DD;
      const {
        t: vD
      } = (0, uD.H)(), nD = (0, ID.usePurchasesAllowed)(), sD = (0, yD.usePremiumCurrencyWalletState)(), CD = null !== (ED = null === (aD = sD.data) || void 0 === aD ? void 0 : aD.balance) && void 0 !== ED ? ED : null, FD = YD(yD.premiumCurrencyWalletStore, {
        skip: cD.isTest
      }), {
        step: jD,
        purchase: VD,
        onPaid: eD
      } = hD({
        prompt: cD,
        buy: mD,
        store: yD.premiumCurrencyWalletStore,
        data: sD.data,
        spendable: DD => DD.balance,
        shortOutcome: "notEnough",
        endings: UD,
        gaveUp: pD,
        onShort: gD
      }), bD = cD.isTest || null === CD ? 0 : cD.price - CD, wD = null === CD && !cD.isTest, AD = "choose" === jD.kind && wD && sD.failed && !FD.reading, PD = cD.name, ND = "choose" === jD.kind && bD <= 0 && !AD, GD = ("choose" === jD.kind || "awaiting" === jD.kind) && !ND;
      return (0, WD.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, WD.jsx)(BD, {
          title: vD("creatorPurchase:title", {
            item: PD
          }),
          aside: !cD.isTest && !AD && (0, WD.jsx)(SD.f, {
            amount: CD,
            className: "CreatorPurchaseBalance",
            children: (0, WD.jsx)("span", {
              children: vD("creatorPurchase:owned")
            })
          })
        }), (0, WD.jsx)(XD, {
          prompt: cD,
          price: GD && (0, WD.jsx)(SD.f, {
            amount: cD.price,
            className: "CreatorPurchasePrice"
          })
        }), cD.isTest && (0, WD.jsx)(JD, {
          kind: "product"
        }), AD && (0, WD.jsx)(LD, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            FD.read()
          }
        }), "choose" === jD.kind && bD > 0 && (0, WD.jsxs)(WD.Fragment, {
          children: [(0, WD.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: vD("creatorPurchase:shortBy", {
              amount: bD.toLocaleString()
            })
          }), nD && (0, WD.jsx)(zD, {
            shortBy: bD,
            source: (tD = cD.sku, `creatorProduct:${tD}`),
            onPaid: eD,
            onLogIn: kD,
            onOpenStore: TD
          })]
        }), ND && (0, WD.jsx)(MD, {
          disabled: wD,
          loading: wD,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: cD.sku
          },
          onBuy: VD,
          children: (0, WD.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [vD("general:buy"), (0, WD.jsx)("span", {
              children: "\xb7"
            }), (0, WD.jsx)(SD.f, {
              amount: cD.price
            })]
          })
        }, wD ? "awaitingBalance" : "ready"), ("awaiting" === jD.kind || "buying" === jD.kind) && (0, WD.jsx)(oD, {
          hint: "awaiting" === jD.kind ? vD("creatorPurchase:awaitingGems") : vD("creatorPurchase:buying", {
            item: PD
          }),
          label: vD("general:buy")
        }), "ended" === jD.kind && (0, WD.jsx)(iD, {
          ending: jD.ending,
          item: PD
        })]
      });
      var tD
    }
    var OD = aD(2881),
      dD = aD(10754),
      DE = aD(3388),
      EE = aD(6377),
      aE = aD(10800),
      cE = aD(2883),
      mE = aD(3342),
      kE = aD(10816),
      TE = aD(148),
      vE = aD(5903),
      nE = aD(5927),
      sE = aD(10758),
      IE = aD(10769),
      uE = aD(10778),
      yE = aD(4865),
      SE = aD(6136),
      CE = aD(5901);

    function FE(DD) {
      let {
        item: ED,
        coresNeeded: aD,
        sku: cD,
        upgrading: mD,
        heldPlan: kD,
        noPlan: TD,
        tooFewSold: vD,
        onPaid: nD,
        onLogIn: sD
      } = DD;
      const {
        t: ID
      } = (0, uD.H)(), {
        plans: yD,
        loadFailed: SD,
        retry: CD,
        purchaseUnderWay: FD,
        subscribeHeld: jD,
        notice: VD,
        subscribePlan: eD,
        changePlan: bD
      } = (0, IE.e)(sD, {
        inPopup: !0
      }), wD = (0, uE.i)(sE.k, null !== kD), AD = null !== wD.subscription && wD.subscription.info.currentPeriodEnd <= Date.now();
      if (SD) return (0, WD.jsx)(LD, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: CD
      });
      if (null === yD || wD.loading) return (0, WD.jsx)(xD, {});
      if (null !== kD && AD) return kD;
      const PD = null === mD ? (0, sE.o)(yD, aD) : (0, sE.o)((0, sE.f)(yD, mD.from.levels), mD.cores);
      if (null === PD) return 0 === yD.length ? TD : vD;
      const ND = (0, vE.d)(ID, PD.pkg, "long"),
        tD = 1 === aD;
      let KD = "creatorPurchase:planNeedsBigger";
      return PD.cores === aD && (KD = tD ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, WD.jsxs)(WD.Fragment, {
        children: [null === mD && (0, WD.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: ID(KD, {
            item: ED,
            count: aD,
            cores: PD.cores,
            price: ND,
            lock: (0, TE.Y)(OD.g)
          })
        }), (0, WD.jsx)(GD.e, {
          notice: VD,
          className: "CreatorPurchaseNotice"
        }), (null === VD || void 0 === VD ? void 0 : VD.offersRestore) && (0, WD.jsx)(SE.e, {}), (0, WD.jsx)(MD, {
          disabled: jD,
          loading: FD,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${cD}:${PD.cores}`
          },
          onBuy: () => {
            !async function() {
              const DD = function(DD) {
                  return `creatorMembership:${DD}`
                }(cD),
                ED = await (null === mD ? eD(PD, DD) : bD(mD.from, PD, DD));
              "completed" === (null === ED || void 0 === ED ? void 0 : ED.kind) && nD()
            }()
          },
          children: ID(null === mD ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, CE.g)() && (0, WD.jsx)(CE.d, {
          pkg: PD.pkg
        })]
      })
    }

    function jE(DD) {
      var ED, aD;
      let {
        cores: cD,
        appStorePlanChange: mD,
        tooFewSold: kD,
        ...TD
      } = DD;
      const vD = (0, uE.i)(sE.k, !0),
        nD = (0, IE.k)(vD),
        sD = null !== (ED = null === (aD = vD.subscription) || void 0 === aD ? void 0 : aD.storePage) && void 0 !== ED ? ED : null;
      if (vD.loading) return (0, WD.jsx)(xD, {});
      if (vD.loadFailed && !vD.loaded) return (0, WD.jsx)(LD, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: vD.reload
      });
      if (null === nD) {
        const DD = mD && (0, CE.g)() && "appStore" === (null === sD || void 0 === sD ? void 0 : sD.store) ? sD.url : null;
        return null === DD ? TD.noPlan : (0, WD.jsx)(VE, {
          url: DD,
          cores: cD,
          sku: TD.sku,
          tooFewSold: kD
        })
      }
      return (0, WD.jsx)(FE, {
        ...TD,
        upgrading: {
          from: nD,
          cores: cD
        },
        heldPlan: null,
        tooFewSold: TD.noPlan
      })
    }

    function VE(DD) {
      let {
        url: ED,
        cores: aD,
        sku: cD,
        tooFewSold: mD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), {
        plans: TD,
        loadFailed: nD,
        retry: sD
      } = (0, IE.e)(vD.d, {
        inPopup: !0
      });
      return nD ? (0, WD.jsx)(LD, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: sD
      }) : null === TD ? (0, WD.jsx)(xD, {}) : null === (0, sE.o)(TD, aD) ? mD : (0, WD.jsx)(VD.Y, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: cD
        },
        onClick: () => {
          (0, yE.k)(ED).catch((() => {}))
        },
        children: kD("memberCores:changePlanInStore", {
          store: nE.s.appStore
        })
      })
    }
    var eE = aD(10791);
    const bE = {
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

    function WE(DD) {
      let {
        shortfall: ED,
        plural: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, uD.H)(), kD = bE.freeFrom[aD];
      return (0, WD.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: cD(kD, {
          memberships: (0, kE.e)(mD.code, kD, ED.toEnd),
          date: (0, aE.e)(mD.code, kD, ED.until)
        })
      })
    }

    function wE(DD) {
      let {
        shortfall: ED,
        price: aD,
        item: cD,
        sku: mD,
        onOpenMemberCores: kD,
        onPaid: TD,
        onLogIn: vD
      } = DD;
      const {
        t: nD
      } = (0, uD.H)(), sD = (0, ID.useMemberCorePlansSold)(), yD = 1 === ED.shortBy ? "one" : "other", SD = bE["ownTooFew" === ED.kind ? "more" : "free"][yD], CD = (0, WD.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: nD(SD, {
          count: ED.shortBy
        })
      }), FD = (0, WD.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: nD("creatorPurchase:coresNotSoldHere")
      }), jD = sD && (0, eE.h)(ED), eD = DD => (0, WD.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: nD("creatorPurchase:noPlanGivesCores", {
          cores: String(DD)
        })
      }), bD = (0, WD.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: nD("creatorPurchase:coresRanOutHint")
      }), wD = sD && ED.upgradeTo <= cE.C[cE.C.length - 1], MD = (0, WD.jsx)(VD.Y, {
        className: "CreatorPurchaseMemberCores",
        href: mE.e,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: mD
        },
        onClick: kD,
        children: nD("memberCores:title")
      }), AD = sD && "ownTooFew" === ED.kind && !jD, PD = (0, WD.jsxs)(WD.Fragment, {
        children: [(0, WD.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: nD("creatorPurchase:planCantGrow")
        }), MD]
      }), ND = (0, WD.jsxs)(WD.Fragment, {
        children: ["locked" === ED.kind && (0, WD.jsx)(WE, {
          shortfall: ED,
          plural: yD
        }), "freeable" === ED.kind && (0, WD.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: nD(bE.freeHint[yD])
        })]
      });
      return (0, eE.o)(ED, sD) ? (0, WD.jsx)(FE, {
        item: cD,
        coresNeeded: aD,
        sku: mD,
        upgrading: null,
        heldPlan: (0, WD.jsxs)(WD.Fragment, {
          children: [CD, bD, MD]
        }),
        noPlan: (0, WD.jsxs)(WD.Fragment, {
          children: [CD, FD]
        }),
        tooFewSold: (0, WD.jsxs)(WD.Fragment, {
          children: [CD, eD(aD)]
        }),
        onPaid: TD,
        onLogIn: vD
      }) : (0, WD.jsxs)(WD.Fragment, {
        children: [CD, "ownTooFew" === ED.kind && !sD && FD, !wD && ND, jD && bD, ("freeable" === ED.kind || "locked" === ED.kind || jD || AD && !wD) && MD, wD && (0, WD.jsx)(jE, {
          cores: ED.upgradeTo,
          item: cD,
          coresNeeded: aD,
          sku: mD,
          noPlan: AD ? PD : ND,
          appStorePlanChange: !jD,
          tooFewSold: (0, WD.jsxs)(WD.Fragment, {
            children: [eD(ED.upgradeTo), AD && MD, !AD && ND]
          }),
          onPaid: TD,
          onLogIn: vD
        })]
      })
    }
    const ME = {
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
      AE = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      PE = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function NE() {
      return dD.d.refetchWhileShown()
    }

    function GE(DD) {
      let {
        price: ED,
        item: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, uD.H)(), kD = (0, EE.b)(6e4), TD = 1 === ED ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, WD.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: cD(TD, {
          count: ED,
          item: aD,
          date: (0, aE.e)(mD.code, TD, kD + OD.g)
        })
      })
    }

    function tE(DD) {
      const {
        t: ED
      } = (0, uD.H)(), {
        prompt: aD
      } = DD;
      return aD.isHeld ? (0, WD.jsx)(KE, {
        prompt: aD,
        title: ED("creatorPurchase:titleMember", {
          item: aD.name
        }),
        children: (0, WD.jsx)(VD.m, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: DD.onClose,
          children: ED("creatorPurchase:ok")
        })
      }) : aD.isTest || OD.j ? (0, WD.jsx)(HE, {
        ...DD
      }) : (0, WD.jsx)(KE, {
        prompt: aD,
        title: ED("creatorPurchase:titleJoin", {
          item: aD.name
        }),
        children: (0, WD.jsx)(iD, {
          ending: PE,
          item: aD.name
        })
      })
    }

    function KE(DD) {
      let {
        prompt: ED,
        title: aD,
        children: cD
      } = DD;
      return (0, WD.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, WD.jsx)(BD, {
          title: aD,
          aside: null
        }), (0, WD.jsx)(XD, {
          prompt: ED,
          price: !1
        }), cD]
      })
    }

    function HE(DD) {
      var ED, aD;
      let {
        prompt: cD,
        buy: mD,
        onOpenMemberCores: kD,
        onLogIn: TD
      } = DD;
      const {
        t: vD
      } = (0, uD.H)(), nD = (0, DE.i)(dD.d, !1), {
        reading: sD,
        read: ID
      } = YD(dD.d, {
        skip: cD.isTest,
        watch: NE
      }), yD = (0, CD.useCallback)((() => {
        ID()
      }), [ID]), {
        step: FD,
        purchase: jD,
        onPaid: VD
      } = hD({
        prompt: cD,
        buy: mD,
        store: dD.d,
        data: nD.data,
        spendable: DD => DD.freeCores,
        shortOutcome: "notEnoughCores",
        endings: ME,
        gaveUp: AE,
        onShort: yD
      }), eD = sD || nD.failed ? null : nD.data, bD = null === eD && !cD.isTest, wD = cD.isTest || null === eD ? null : (0, eE.d)(eD, cD.price, Date.now()), AD = "choose" === FD.kind && bD && nD.failed && !sD, PD = cD.name, ND = cD.isTest || nD.failed && !sD || "ended" === FD.kind ? 0 : null !== (ED = null === (aD = nD.data) || void 0 === aD ? void 0 : aD.freeCores) && void 0 !== ED ? ED : 0, GD = "choose" === FD.kind && null === wD && !AD, tD = ("choose" === FD.kind || "awaiting" === FD.kind) && !GD;
      return (0, WD.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, WD.jsx)(BD, {
          title: vD("creatorPurchase:titleJoin", {
            item: PD
          }),
          aside: ND > 0 && (0, WD.jsx)(SD.b, {
            amount: ND,
            className: "CreatorPurchaseBalance"
          })
        }), (0, WD.jsx)(XD, {
          prompt: cD,
          price: tD && (0, WD.jsx)(SD.b, {
            amount: cD.price,
            className: "CreatorPurchasePrice"
          })
        }), cD.isTest && (0, WD.jsx)(JD, {
          kind: "membership"
        }), AD && (0, WD.jsx)(LD, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            ID()
          }
        }), "choose" === FD.kind && null !== wD && (0, WD.jsx)(wE, {
          shortfall: wD,
          price: cD.price,
          item: PD,
          sku: cD.sku,
          onOpenMemberCores: kD,
          onPaid: VD,
          onLogIn: TD
        }), GD && (0, WD.jsxs)(WD.Fragment, {
          children: [!cD.isTest && (0, WD.jsx)(GE, {
            price: cD.price,
            item: PD
          }), (0, WD.jsx)(MD, {
            disabled: bD,
            loading: bD,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: cD.sku
            },
            onBuy: jD,
            children: (0, WD.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [vD("creatorPurchase:join"), (0, WD.jsx)("span", {
                children: "\xb7"
              }), (0, WD.jsx)(SD.b, {
                amount: cD.price
              })]
            })
          }, bD ? "awaitingCores" : "ready")]
        }), ("awaiting" === FD.kind || "buying" === FD.kind) && (0, WD.jsx)(oD, {
          hint: "awaiting" === FD.kind ? vD("creatorPurchase:awaitingCores") : vD("creatorPurchase:joining", {
            item: PD
          }),
          label: vD("creatorPurchase:join")
        }), "ended" === FD.kind && (0, WD.jsx)(iD, {
          ending: FD.ending,
          item: PD
        })]
      })
    }
    const QE = 600,
      rE = [{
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

    function qE(DD) {
      let {
        prompt: ED,
        gate: aD,
        close: cD
      } = DD;
      const {
        t: mD
      } = (0, uD.H)(), {
        wrapperProps: kD
      } = bD(aD);
      return (0, WD.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${QE}ms`
        },
        children: [(0, WD.jsx)(BD, {
          title: mD("creatorPurchase:got", {
            item: ED.name
          }),
          aside: ED.isTest && (0, WD.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: mD("creatorPurchase:testBadge")
          })
        }), (0, WD.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, WD.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, WD.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, WD.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: rE.map(((DD, ED) => {
                let {
                  angle: aD,
                  reach: cD,
                  delayMs: mD,
                  colour: kD,
                  size: TD,
                  spin: vD
                } = DD;
                const nD = aD * Math.PI / 180;
                return (0, WD.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${kD}`,
                  style: {
                    "--x": Math.cos(nD) * cD,
                    "--y": Math.sin(nD) * cD,
                    "--angle": `${aD}deg`,
                    "--delay": `${mD}ms`,
                    "--size": TD,
                    "--spin": `${vD}deg`
                  }
                }, ED)
              }))
            }), (0, WD.jsx)(RD, {
              icon: ED.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, WD.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== ED.description && (0, WD.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: ED.description
            }), (0, WD.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...kD,
              children: (0, WD.jsx)(VD.m, {
                padDefaultFocus: !0,
                onClick: () => {
                  aD.takeClick() && cD()
                },
                children: mD("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function BE(DD) {
      const {
        prompt: ED
      } = DD;
      let aD = !1,
        cD = !1,
        mD = () => {},
        ID = null;
      const uD = () => {
          ID ??= function(DD) {
            const ED = new eD(QE, (() => performance.now())),
              aD = kD.NotificationProvider.showCustomPopup({
                body: aD => (0, WD.jsx)(qE, {
                  prompt: DD,
                  gate: ED,
                  close: aD
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  ED.isReady() && aD.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return aD.tearDownNotification
          }(ED)
        },
        yD = () => {
          cD || mD()
        };

      function SD(DD) {
        return async ED => {
          cD = !0;
          try {
            const cD = await DD(ED);
            return "purchased" === cD && (aD = !0, uD(), mD()), cD
          } finally {
            cD = !1
          }
        }
      }
      const CD = kD.NotificationProvider.showCustomPopup({
        body: ED => {
          mD = ED;
          const aD = () => {
            ED(), (0, vD.d)()
          };
          return "membership" === DD.kind ? (0, WD.jsx)(tE, {
            prompt: DD.prompt,
            buy: SD(DD.buy),
            onOpenMemberCores: () => {
              ED(), (0, sD.d)(DD.prompt)
            },
            onLogIn: aD,
            onClose: ED
          }) : (0, WD.jsx)(ZD, {
            prompt: DD.prompt,
            buy: SD(DD.buy),
            onLogIn: aD,
            onOpenStore: () => {
              ED(), (0, nD.s)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: yD,
        onExitButton: yD,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: CD.getResult().then((() => (aD || ED.isHeld || (0, TD.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: ED.sku
        }), aD ? "purchased" : "declined"))),
        showSuccess: uD,
        close: () => {
          var DD;
          CD.tearDownNotification(), null === (DD = ID) || void 0 === DD || DD()
        }
      }
    }
    const JE = 24e4;
    let RE = null;

    function XE(DD, ED) {
      const aD = DD.waitingBuy;
      DD.waitingBuy = null, null === aD || void 0 === aD || aD.settle(ED)
    }

    function oE(DD, ED) {
      cD.gameBridge.send("answerCreatorPurchase", {
        lv: DD,
        accepted: !0,
        hv: ED
      })
    }

    function LE(DD) {
      cD.gameBridge.send("answerCreatorPurchase", {
        lv: DD,
        accepted: !1,
        hv: 0
      })
    }

    function xE(DD) {
      return "notEnoughCores" === DD || "alreadyMember" === DD ? (console.warn(`Creator purchase: a product prompt got the membership state ${DD}`), "failed") : DD
    }

    function iE(DD) {
      return "notEnough" === DD ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : DD
    }

    function zE(DD, ED) {
      const aD = {
          sku: DD.cpSku,
          name: DD.cpName,
          description: DD.cpDescription,
          icon: DD.cpIcon,
          price: DD.cpPrice,
          gameName: DD.cpGameName,
          isTest: DD.cpIsTest,
          isHeld: DD.cpIsHeld
        },
        cD = DD => aD => function(DD, ED, aD) {
          return new Promise((cD => {
            const mD = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${DD.lv}`), XE(DD, "failed")
            }), JE);
            DD.waitingBuy = {
              hv: ED,
              settle: DD => {
                clearTimeout(mD), cD(aD(DD))
              }
            }, oE(DD.lv, ED)
          }))
        }(ED, aD, DD);
      return "product" === DD.cpProductKind ? {
        kind: "product",
        prompt: aD,
        buy: cD(xE)
      } : {
        kind: "membership",
        prompt: aD,
        buy: cD(iE)
      }
    }

    function fE(DD) {
      const ED = DD;
      "prompt" === ED.cpMsg ? function(DD) {
        var ED;
        if ((null === (ED = RE) || void 0 === ED ? void 0 : ED.lv) === DD.cpPromptId) return void(RE.declined ? LE(RE.lv) : null !== RE.waitingBuy && oE(RE.lv, RE.waitingBuy.hv));
        const aD = {
            lv: DD.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          cD = BE(zE(DD, aD));
        aD.close = cD.close, aD.showSuccess = cD.showSuccess, RE = aD, (0, mD.c)((() => {
          aD.ended = !0, cD.close(), XE(aD, "failed"), RE === aD && (RE = null)
        })), cD.result.then((DD => {
          "declined" !== DD || aD.ended || (aD.declined = !0, LE(aD.lv))
        }))
      }(ED) : "state" === ED.cpMsg ? function(DD) {
        const {
          cpPromptId: ED,
          cpState: aD
        } = DD, cD = RE, mD = "notEnough" === aD || "notEnoughCores" === aD;
        (null === cD || void 0 === cD ? void 0 : cD.lv) !== ED || cD.ended || mD && null === cD.waitingBuy || (mD || (cD.ended = !0), "closed" === aD || null === cD.waitingBuy ? cD.close() : "purchased" === aD && cD.showSuccess(), XE(cD, "closed" === aD ? "failed" : aD))
      }(ED) : console.warn("Creator purchase: unknown game message", DD)
    }
  },
  10791: (DD, ED, aD) => {
    function cD(DD, ED) {
      return DD.active.reduce(((DD, ED) => DD + ED.cores), ED)
    }

    function mD(DD, ED, aD) {
      const mD = ED - DD.freeCores;
      if (mD <= 0) return null;
      const kD = cD(DD, ED);
      if (DD.ownedCores < ED) return {
        shortBy: mD,
        kind: "ownTooFew",
        owned: DD.ownedCores,
        delegated: kD - ED,
        upgradeTo: kD
      };
      const TD = kD - DD.ownedCores;
      let vD = 0;
      const nD = [],
        sD = [];
      for (const cD of DD.active) cD.unlocked || cD.lockedUntil <= aD ? (vD += cD.cores, nD.push(cD)) : sD.push(cD);
      if (vD >= TD) return {
        shortBy: mD,
        kind: "freeable",
        upgradeTo: kD
      };
      sD.sort(((DD, ED) => DD.lockedUntil - ED.lockedUntil));
      let ID = aD;
      for (const cD of sD) {
        if (vD >= TD && cD.lockedUntil > ID) break;
        ID = cD.lockedUntil, nD.push(cD), vD += cD.cores
      }
      nD.sort(((DD, ED) => ED.cores - DD.cores));
      const uD = [];
      let yD = 0,
        SD = 0;
      for (const [cD, jD] of nD.entries()) {
        if (yD >= TD) break;
        uD.push(jD), yD += jD.cores, SD = cD
      }
      const CD = uD[uD.length - 1],
        FD = nD.findLast(((DD, ED) => ED > SD && yD - CD.cores + DD.cores >= TD));
      return void 0 !== FD && (uD[uD.length - 1] = FD), {
        shortBy: mD,
        kind: "locked",
        until: ID,
        toEnd: uD,
        upgradeTo: kD
      }
    }

    function kD(DD, ED) {
      return ED && "ownTooFew" === (null === DD || void 0 === DD ? void 0 : DD.kind) && 0 === DD.owned && 0 === DD.delegated
    }

    function TD(DD) {
      return "ownTooFew" === DD.kind && 0 === DD.owned && DD.delegated > 0
    }
    aD.d(ED, {
      d: () => mD,
      h: () => TD,
      l: () => cD,
      o: () => kD
    })
  },
  40167: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(70);
    const mD = 2e3,
      kD = 10;

    function TD(DD) {
      let {
        waiting: ED,
        store: aD,
        data: TD,
        arrived: vD,
        onArrived: nD,
        onGaveUp: sD
      } = DD;
      const ID = (0, cD.useRef)({
        arrived: vD,
        onArrived: nD,
        onGaveUp: sD
      });
      ID.current = {
        arrived: vD,
        onArrived: nD,
        onGaveUp: sD
      }, (0, cD.useEffect)((() => {
        ED && ID.current.arrived(TD) && ID.current.onArrived()
      }), [ED, TD]), (0, cD.useEffect)((() => {
        if (!ED) return;
        let DD, cD = !1,
          TD = 0;
        const vD = () => {
            DD = setTimeout((() => {
              nD()
            }), mD)
          },
          nD = async () => {
            TD++, await aD.refresh(), cD || ID.current.arrived(aD.getState().data) || (TD >= kD ? ID.current.onGaveUp() : vD())
          };
        return vD(), () => {
          cD = !0, clearTimeout(DD)
        }
      }), [ED, aD])
    }
  },
  10800: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(1522);

    function mD(DD, ED, aD) {
      return (0, cD.d)(DD, ED, function(DD) {
        return 6e4 * Math.ceil(DD / 6e4)
      }(aD), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10816: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(1522);

    function mD(DD, ED, aD) {
      const mD = (0, cD.p)(DD, ED),
        kD = aD.map((DD => {
          let {
            membershipName: ED,
            game: aD
          } = DD;
          return null === aD ? ED : (0, cD.z)(mD, "memberCores:membershipInGame", {
            membership: ED,
            game: aD.name
          })
        }));
      return new Intl.ListFormat(mD, {
        type: "conjunction"
      }).format(kD)
    }
  },
  10754: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => yD,
      h: () => uD
    });
    var cD = aD(70),
      mD = aD(3388),
      kD = aD(2062),
      TD = aD(2246),
      vD = aD(1454),
      nD = aD(1456);
    class sD extends mD.e {
      constructor() {
        super("MemberCore delegations", ((DD, ED) => kD.b.makeSocialApiRequest("/social/membercores/mine", DD, {}, {
          retries: ED ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(TD.b, "memberships")
      }
      async end(DD) {
        const ED = {
            delegationId: DD
          },
          aD = await this.send("/social/membercores/end", ED);
        return "ended" === aD.outcome && this.refresh(), aD
      }
      async endLockNow(DD) {
        const ED = {
          delegationId: DD
        };
        await this.send("/social/membercores/end-lock-now", ED), this.refresh()
      }
      async send(DD, ED) {
        return await kD.b.makeSocialApiRequest(DD, await nD.userContextManager.getCurrentUserContext(), ED, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const ID = new sD;

    function uD() {
      const {
        userContext: DD
      } = (0, vD.d)();
      (0, cD.useEffect)((() => ID.refetchWhileShown()), []);
      const ED = (0, mD.i)(ID, !0);
      return ED.accountId === DD.whamm ? ED : {
        ...ED,
        data: null
      }
    }

    function yD(DD, ED) {
      return null !== DD && 0 === DD.ownedCores && ED.loaded && null === ED.subscription
    }
  },
  10758: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      f: () => sD,
      h: () => TD,
      i: () => ID,
      k: () => vD,
      o: () => kD
    });
    var cD = aD(2883),
      mD = aD(10762);

    function kD(DD, ED) {
      var aD;
      return null !== (aD = DD.find((DD => DD.cores >= ED))) && void 0 !== aD ? aD : null
    }

    function TD(DD) {
      return DD.flatMap((DD => {
        const ED = (0, cD.P)(DD.productId);
        return null === ED ? (console.warn(`Billing: the MemberCores placement sells ${DD.productId}, which is no MemberCore plan`), []) : [{
          cores: ED,
          pkg: DD
        }]
      })).sort(((DD, ED) => DD.cores - ED.cores))
    }
    const vD = {
      entitlementId: cD.H,
      placementId: cD.T
    };

    function nD(DD) {
      return DD.flatMap((DD => {
        const ED = (0, cD.P)(DD);
        return null === ED ? (console.warn(`Billing: a MemberCore subscription can change to ${DD}, which is no MemberCore plan`), []) : [ED]
      }))
    }

    function sD(DD, ED) {
      return DD.filter((DD => ED.includes(DD.cores)))
    }

    function ID(DD, ED, aD) {
      if (null === DD) return new Map;
      let cD = [];
      return DD.date.renews ? null !== ED && (cD = (0, mD.e)(aD, ED)) : cD = aD, new Map(cD.map((ED => {
        let {
          delegationId: aD
        } = ED;
        return [aD, DD.date.at]
      })))
    }
  },
  10769: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      g: () => SD,
      k: () => yD
    });
    var cD = aD(70),
      mD = aD(2883),
      kD = aD(5901),
      TD = aD(2852),
      vD = aD(10754),
      nD = aD(10758),
      sD = aD(6127);

    function ID(DD) {
      return null !== DD && DD.info.store === (0, TD.getBillingStore)()
    }

    function uD(DD) {
      return (0, cD.useMemo)((() => null === DD ? [] : (0, nD.e)(DD)), [DD])
    }

    function yD(DD) {
      let {
        subscription: ED,
        reload: aD
      } = DD;
      const cD = uD(ID(ED) && (0, TD.storeChangesPlansHere)() ? ED.actions.changeTo : null);
      return null === ED || 0 === cD.length ? null : {
        subscription: ED,
        levels: cD,
        reload: aD
      }
    }

    function SD(DD) {
      let {
        subscription: ED
      } = DD;
      const aD = ID(ED),
        cD = uD(aD ? ED.actions.changeAtRenewalTo : null),
        kD = aD ? ED.info.pendingProductId : null,
        TD = null === kD ? null : (0, mD.P)(kD);
      return null === ED || 0 === cD.length && null === TD ? null : {
        subscription: ED,
        levels: cD,
        movingTo: TD
      }
    }
    const CD = {
      placementId: mD.T,
      plan: {
        item: mD.T
      },
      loadPreview: null
    };

    function FD(DD) {
      let {
        inPopup: ED = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aD = (0, TD.useMemberCorePlansSold)(),
        {
          offer: ID,
          purchaseUnderWay: uD,
          notice: yD,
          subscribeHeld: SD,
          mountedRef: FD,
          checkOut: jD,
          retry: VD
        } = (0, sD.h)(CD, DD),
        [eD, bD] = (0, cD.useState)(!1);
      let WD = null;
      async function wD(DD) {
        if (!(0, kD.g)() || ED) return !0;
        bD(!0);
        const aD = await (0, kD.h)((0, mD.L)(DD.cores), DD.pkg);
        return FD.current && bD(!1), aD && FD.current
      }
      return aD && "unavailable" !== (null === ID || void 0 === ID ? void 0 : ID.kind) ? "loaded" === (null === ID || void 0 === ID ? void 0 : ID.kind) && (WD = (0, nD.h)(ID.packages)) : WD = [], {
        plans: WD,
        loadFailed: aD && "loadFailed" === (null === ID || void 0 === ID ? void 0 : ID.kind),
        retry: VD,
        purchaseUnderWay: uD || eD,
        subscribeHeld: SD,
        notice: yD,
        subscribePlan: async function(DD, ED) {
          if (!await wD(DD)) return null;
          const aD = await jD(DD.pkg, ED);
          return "completed" === (null === aD || void 0 === aD ? void 0 : aD.kind) && vD.d.refresh(), aD
        },
        changePlan: async function(DD, ED, aD) {
          if (!await wD(ED)) return null;
          const cD = await jD(ED.pkg, aD, DD.subscription.key);
          return "completed" === (null === cD || void 0 === cD ? void 0 : cD.kind) && (vD.d.refresh(), FD.current && DD.reload()), cD
        }
      }
    }
  },
  10778: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => VD,
      i: () => eD
    });
    var cD = aD(70),
      mD = aD(5571),
      kD = aD(5566),
      TD = aD(140),
      vD = aD(1454),
      nD = aD(2246),
      sD = aD(2852),
      ID = aD(5652),
      uD = aD(5927),
      yD = aD(5929),
      SD = aD(5918),
      CD = aD(5539),
      FD = aD(5550);

    function jD(DD, ED) {
      let {
        customerInfo: aD
      } = DD;
      const cD = (0, TD.b)(aD.entitlements, ED);
      if (void 0 !== cD) return Object.entries(aD.subscriptions).find((DD => {
        let [, ED] = DD;
        return ED.productId === cD.productId && ED.store === cD.store && !(0, mD.m)(ED.status)
      }))
    }

    function VD(DD) {
      var ED;
      return null !== (ED = DD.pendingProductId) && void 0 !== ED ? ED : DD.productId
    }

    function eD(DD, ED) {
      var aD;
      const {
        userContext: mD
      } = (0, vD.d)(), eD = (0, sD.usePurchasesAllowed)(), bD = ED && eD, WD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.placementId) && void 0 !== aD ? aD : null, wD = (0, cD.useRef)(DD);
      wD.current = DD;
      const [MD, AD] = (0, cD.useState)(null), [PD, ND] = (0, cD.useState)(!1), [GD, tD] = (0, cD.useState)(!1), [KD, HD] = (0, cD.useState)(null), [QD, rD] = (0, cD.useState)(0);
      (0, cD.useEffect)((() => {
        if (!bD) return;
        let DD = !1;
        const ED = () => {
          (async function(DD) {
            var ED, aD;
            const [cD, mD] = await Promise.all([(0, FD.getBillingClient)().getSubscriptions(), null === DD ? [] : (0, CD.i)(DD.placementId)]), kD = void 0 === (null === DD || void 0 === DD ? void 0 : DD.renewalPlacementIdOf) ? void 0 : jD(cD, DD.entitlementId), TD = void 0 === kD ? null : null !== (ED = null === DD || void 0 === DD || null === (aD = DD.renewalPlacementIdOf) || void 0 === aD ? void 0 : aD.call(DD, VD(kD[1]))) && void 0 !== ED ? ED : null;
            return [cD, null === TD ? mD : await (0, CD.i)(TD)]
          })(wD.current).then((ED => {
            let [aD, cD] = ED;
            DD || (AD({
              for: mD,
              answer: aD,
              packages: cD
            }), ND(!1))
          }), (ED => {
            console.error("Billing: loading the player's subscriptions failed:", ED), DD || ND(!0)
          }))
        };
        ED();
        const aD = nD.b.addRefetchListener("billing", ED);
        return () => {
          DD = !0, aD()
        }
      }), [bD, mD, WD, QD]);
      const qD = bD && null !== DD && null !== MD && MD.for === mD,
        BD = qD ? function(DD, ED, aD, cD) {
          var mD, vD;
          const nD = (0, SD.d)(DD.customerInfo, ED, cD),
            ID = null === nD ? void 0 : jD(DD, ED);
          if (null === nD || void 0 === ID) return null;
          const [yD, CD] = ID, FD = (0, sD.getBillingStore)(), eD = (0, sD.getBillingSurface)(), bD = VD(CD), WD = CD.store === FD && null !== (mD = aD.find((DD => DD.productId === bD))) && void 0 !== mD ? mD : null;
          return {
            key: yD,
            info: CD,
            actions: (0, uD.q)(null !== (vD = (0, TD.b)(DD.actions, yD)) && void 0 !== vD ? vD : kD.v, CD, eD),
            date: nD,
            pkg: WD,
            storePage: (0, uD.n)(CD, eD)
          }
        }(MD.answer, DD.entitlementId, MD.packages, Date.now()) : null;
      const JD = bD && null !== DD && PD;
      return {
        subscription: BD,
        loaded: qD,
        loading: bD && null !== DD && !qD && !JD,
        loadFailed: JD,
        busy: GD,
        errorKey: KD,
        change: async function(DD, ED) {
          if (null === BD || GD || (0, yD.b)(mD)) return !1;
          if (void 0 !== ED && !await ED()) return !1;
          tD(!0), HD(null);
          try {
            const ED = await
            function(DD, ED) {
              const aD = (0, FD.getBillingClient)();
              switch (ED) {
                case "cancel":
                  return aD.cancelSubscription(DD);
                case "resume":
                  return aD.resumeSubscription(DD);
                default:
                  return aD.changeSubscriptionAtRenewal(DD, ED.changeAtRenewalTo)
              }
            }(BD.key, DD);
            return AD((DD => null === DD ? null : {
              ...DD,
              for: mD,
              answer: ED
            })), (0, ID.h)(), !1
          } catch (aD) {
            return (0, yD.h)(aD, HD), !0
          } finally {
            tD(!1)
          }
        },
        openManagePage: async function() {
          if (null !== BD && !GD && !(0, yD.b)(mD)) {
            tD(!0), HD(null);
            try {
              await (0, yD.f)(BD.key)
            } catch (DD) {
              (0, yD.h)(DD, HD)
            } finally {
              tD(!1)
            }
          }
        },
        reload: function() {
          ND(!1), rD((DD => DD + 1))
        }
      }
    }
  },
  10494: (DD, ED, aD) => {
    function cD(DD) {
      let ED = kD[DD];
      const aD = DD.split(" ");
      if (aD.splice(aD.length - 2, 2), aD.length > 0) {
        const DD = aD.join(" "),
          cD = mD[DD];
        cD && (ED = cD)
      }
      return ED
    }
    aD.d(ED, {
      d: () => kD,
      f: () => cD
    });
    const mD = {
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
      kD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
  10489: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => VD,
      f: () => CD,
      j: () => uD,
      n: () => yD
    });
    var cD = aD(10491),
      mD = aD(10498),
      kD = aD(10494),
      TD = aD(140);
    const vD = new Set(["Air", "Unloaded", "temp"]),
      nD = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      sD = new Set(cD.e);

    function ID(DD) {
      var ED;
      return !vD.has(DD) && !nD.test(DD) && (null === (ED = (0, TD.b)(mD.i, DD)) || void 0 === ED ? void 0 : ED.name) === DD
    }

    function uD(DD) {
      return sD.has(DD)
    }

    function yD(DD) {
      return ID(DD) || uD(DD)
    }
    const SD = ["SuperGem", "MemberCore"];

    function CD(DD) {
      return SD.includes(DD)
    }
    let FD = null;

    function jD() {
      return null === FD && (mD.h.finish(), FD = Object.keys(mD.i).filter(ID).sort(((DD, ED) => Number(void 0 === mD.i[DD].type) - Number(void 0 === mD.i[ED].type)))), FD
    }

    function VD(DD) {
      var ED, aD;
      return ("GrayscaleArmour" === (null === (ED = (0, TD.b)(mD.i, DD)) || void 0 === ED ? void 0 : ED.type) || Object.hasOwn(kD.d, DD)) && null !== (aD = (0, kD.f)(DD)) && void 0 !== aD ? aD : null
    }
  },
  10762: (DD, ED, aD) => {
    function cD(DD, ED) {
      let aD = function(DD) {
        let ED = 0;
        for (const {
            cores: aD
          }
          of DD) ED += aD;
        return ED
      }(DD);
      const cD = [],
        mD = [...DD].sort(((DD, ED) => ED.startedAt - DD.startedAt));
      for (const kD of mD) {
        if (aD <= ED) break;
        cD.push(kD), aD -= kD.cores
      }
      return cD
    }
    aD.d(ED, {
      e: () => cD
    })
  },
  10491: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      e: () => mD
    });
    const cD = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      mD = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);