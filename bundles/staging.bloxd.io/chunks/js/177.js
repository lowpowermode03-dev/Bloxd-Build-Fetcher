export const id = 177;
export const ids = [177];
export const modules = {
  55722: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      onCreatorPurchaseGameMessage: () => YF
    });
    var IC = zC(2744),
      wC = zC(43016),
      cC = zC(1874),
      gC = zC(2028),
      yC = zC(5845),
      kC = zC(4113),
      GC = zC(6418);
    zC(5583);

    function vC(CC) {
      return `creatorMembership:${CC}`
    }
    var pC = zC(2846),
      nC = zC(1598),
      MC = zC(5539),
      NC = zC(5043),
      iC = zC(81),
      tC = zC(1420),
      JC = zC.n(tC),
      fC = zC(1992),
      UC = zC(39759),
      SC = zC(39766),
      PC = zC(1449);
    const WC = 2100;

    function VC(CC) {
      let {
        disabled: FC = !1,
        loading: zC = !1,
        onBuy: IC,
        analyticsClick: wC,
        children: cC
      } = CC;
      const [yC] = (0, iC.useState)((() => new UC.e(WC, (() => performance.now())))), {
        ready: kC,
        wrapperProps: GC
      } = (0, SC.d)(yC);
      return (0, PC.jsxs)("div", {
        className: JC()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !kC
        }),
        ...GC,
        children: [(0, PC.jsx)(fC.q, {
          disabled: FC,
          loading: zC,
          padDefaultFocus: !0,
          onClick: () => {
            yC.takeClick() && !document.pointerLockElement && (wC && (0, gC.reportAnalyticsClick)(wC), IC())
          },
          children: cC
        }), (0, PC.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${WC}ms`
          }
        })]
      })
    }
    var aC = zC(5636),
      HC = zC(5805),
      RC = zC(5905),
      OC = zC(5926),
      bC = zC(3168),
      xC = zC(10655),
      ZC = zC(1692),
      EC = zC(1918),
      QC = zC(2925),
      DC = zC(2009);

    function uC(CC) {
      let {
        title: FC,
        aside: zC
      } = CC;
      return (0, PC.jsxs)(ZC.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, PC.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: FC
        }), zC]
      })
    }

    function qC(CC) {
      let {
        kind: FC
      } = CC;
      const {
        t: zC
      } = (0, nC.D)();
      return (0, PC.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, PC.jsx)("div", {
          children: zC("creatorPurchase:testFree")
        }), "membership" === FC && (0, PC.jsx)("div", {
          children: zC("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function dC(CC) {
      let {
        icon: FC,
        className: zC
      } = CC;
      return (0, PC.jsxs)("div", {
        className: zC,
        children: [(0, xC.j)(FC) && (0, PC.jsx)(EC.d, {
          name: FC
        }), !(0, xC.j)(FC) && (0, PC.jsx)(QC.b, {
          itemName: FC,
          amount: 0
        })]
      })
    }

    function hC(CC) {
      let {
        prompt: FC,
        price: zC
      } = CC;
      return (0, PC.jsxs)("div", {
        className: JC()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(zC)
        }),
        children: [(0, PC.jsx)(dC, {
          icon: FC.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, PC.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, PC.jsx)("b", {
            children: FC.name
          }), "" !== FC.description && (0, PC.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: FC.description
          })]
        }), zC]
      })
    }

    function TC(CC) {
      let {
        hint: FC,
        label: zC
      } = CC;
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: FC
        }), (0, PC.jsx)(fC.q, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: zC
        })]
      })
    }

    function BC(CC) {
      let {
        messageKey: FC,
        onRetry: zC
      } = CC;
      return (0, PC.jsx)(OC.c, {
        messageKey: FC,
        retry: zC,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function XC() {
      return (0, PC.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, PC.jsx)(DC.b, {})
      })
    }

    function mC(CC) {
      let {
        ending: {
          messageKey: FC,
          tone: zC
        },
        item: IC
      } = CC;
      const {
        t: wC
      } = (0, nC.D)();
      return (0, PC.jsx)("div", {
        className: JC()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === zC
        }),
        children: wC(FC, {
          item: IC
        })
      })
    }

    function LC(CC) {
      var FC;
      let {
        shortBy: zC,
        source: IC,
        onPaid: wC,
        onLogIn: cC,
        onOpenStore: gC
      } = CC;
      const {
        t: yC
      } = (0, nC.D)(), {
        bundles: kC,
        loadFailed: GC,
        retry: vC,
        purchaseUnderWay: pC,
        notice: MC,
        buyBundle: tC
      } = (0, aC.c)(zC, cC, {
        tagsShown: !1
      }), [fC, UC] = (0, iC.useState)(null);
      if (GC) return (0, PC.jsx)(BC, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: vC
      });
      if (!kC) return (0, PC.jsx)(XC, {});
      const {
        suggested: SC,
        covers: WC
      } = (0, HC.e)(kC, zC), xC = null !== (FC = SC.find((CC => CC.sku === fC))) && void 0 !== FC ? FC : SC[0], ZC = xC.amount - zC, EC = WC ? xC === SC[0] ? "covers" : "upsell" : "short";
      async function QC(CC) {
        const FC = await tC(CC, IC);
        WC && "completed" === FC.kind && wC()
      }
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: SC.map((CC => {
            const FC = CC === xC;
            return (0, PC.jsxs)("button", {
              type: "button",
              className: JC()("CreatorPurchaseBundle", {
                Selected: FC
              }),
              "aria-pressed": FC,
              disabled: pC,
              onClick: () => {
                UC(CC.sku)
              },
              children: [(0, PC.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, PC.jsx)(NC.g, {
                  amount: CC.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), WC && CC !== SC[0] && (0, PC.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: yC("creatorPurchase:recommended")
                })]
              }), (0, PC.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, RC.d)(CC.package)
              })]
            }, CC.sku)
          }))
        }), WC && ZC > 0 && (0, PC.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: yC("creatorPurchase:leftOver", {
            amount: ZC.toLocaleString()
          })
        }), !WC && (0, PC.jsx)(bC.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: gC,
          children: yC("creatorPurchase:getMoreGems")
        }), (0, PC.jsx)(OC.b, {
          notice: MC,
          className: "CreatorPurchaseNotice"
        }), (0, PC.jsx)(VC, {
          loading: pC,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${xC.sku}:${EC}`
          },
          onBuy: () => {
            QC(xC)
          },
          children: yC("general:buy")
        })]
      })
    }
    var lC = zC(3209),
      eC = zC(40135);

    function sC(CC) {
      let {
        prompt: FC,
        buy: zC,
        store: IC,
        data: wC,
        spendable: cC,
        shortOutcome: gC,
        endings: yC,
        gaveUp: kC,
        onShort: GC
      } = CC;
      const vC = (0, lC.c)(),
        [pC, nC] = (0, iC.useState)({
          kind: "choose"
        }),
        MC = (0, iC.useCallback)((() => {
          (async () => {
            let CC;
            nC({
              kind: "buying"
            });
            try {
              CC = await zC(FC.price)
            } catch (wC) {
              console.error("Creator purchase: sending failed", FC.sku, wC), CC = "failed"
            }
            if ("purchased" !== CC) {
              if (vC.current) CC === gC ? (await GC(), vC.current && nC({
                kind: "choose"
              })) : nC({
                kind: "ended",
                ending: yC[CC]
              })
            } else FC.isTest || IC.refresh()
          })()
        }), [zC, yC, vC, GC, FC.isTest, FC.price, FC.sku, gC, IC]);
      (0, eC.d)({
        waiting: "awaiting" === pC.kind,
        store: IC,
        data: wC,
        arrived: CC => null !== CC && cC(CC) >= FC.price,
        onArrived: MC,
        onGaveUp: () => {
          nC({
            kind: "ended",
            ending: kC
          })
        }
      });
      const NC = (0, iC.useCallback)((() => {
        nC((CC => "choose" === CC.kind ? {
          kind: "awaiting"
        } : CC))
      }), []);
      return {
        step: pC,
        purchase: MC,
        onPaid: NC
      }
    }

    function jC(CC) {
      let {
        skip: FC = !1,
        watch: zC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const IC = (0, lC.c)(),
        [wC, cC] = (0, iC.useState)(!FC),
        gC = (0, iC.useCallback)((async () => {
          cC(!0), await CC.refresh(), IC.current && cC(!1)
        }), [IC, CC]);
      return (0, iC.useEffect)((() => {
        FC || gC()
      }), [gC, FC]), (0, iC.useEffect)((() => FC || null === zC || void 0 === zC ? void 0 : zC()), [FC, zC]), {
        reading: wC,
        read: gC
      }
    }
    const KC = {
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
      YC = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function rC() {
      return MC.premiumCurrencyWalletStore.refresh()
    }

    function AC(CC) {
      var FC, zC;
      let {
        prompt: IC,
        buy: wC,
        onLogIn: cC,
        onOpenStore: gC
      } = CC;
      const {
        t: yC
      } = (0, nC.D)(), kC = (0, pC.usePurchasesAllowed)(), GC = (0, MC.usePremiumCurrencyWalletState)(), vC = null !== (FC = null === (zC = GC.data) || void 0 === zC ? void 0 : zC.balance) && void 0 !== FC ? FC : null, iC = jC(MC.premiumCurrencyWalletStore, {
        skip: IC.isTest
      }), {
        step: tC,
        purchase: JC,
        onPaid: fC
      } = sC({
        prompt: IC,
        buy: wC,
        store: MC.premiumCurrencyWalletStore,
        data: GC.data,
        spendable: CC => CC.balance,
        shortOutcome: "notEnough",
        endings: KC,
        gaveUp: YC,
        onShort: rC
      }), UC = IC.isTest || null === vC ? 0 : IC.price - vC, SC = null === vC && !IC.isTest, WC = "choose" === tC.kind && SC && GC.failed && !iC.reading, aC = IC.name, HC = "choose" === tC.kind && UC <= 0 && !WC, RC = ("choose" === tC.kind || "awaiting" === tC.kind) && !HC;
      return (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, PC.jsx)(uC, {
          title: yC("creatorPurchase:title", {
            item: aC
          }),
          aside: !IC.isTest && !WC && (0, PC.jsx)(NC.g, {
            amount: vC,
            className: "CreatorPurchaseBalance",
            children: (0, PC.jsx)("span", {
              children: yC("creatorPurchase:owned")
            })
          })
        }), (0, PC.jsx)(hC, {
          prompt: IC,
          price: RC && (0, PC.jsx)(NC.g, {
            amount: IC.price,
            className: "CreatorPurchasePrice"
          })
        }), IC.isTest && (0, PC.jsx)(qC, {
          kind: "product"
        }), WC && (0, PC.jsx)(BC, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            iC.read()
          }
        }), "choose" === tC.kind && UC > 0 && (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: yC("creatorPurchase:shortBy", {
              amount: UC.toLocaleString()
            })
          }), kC && (0, PC.jsx)(LC, {
            shortBy: UC,
            source: (OC = IC.sku, `creatorProduct:${OC}`),
            onPaid: fC,
            onLogIn: cC,
            onOpenStore: gC
          })]
        }), HC && (0, PC.jsx)(VC, {
          disabled: SC,
          loading: SC,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: IC.sku
          },
          onBuy: JC,
          children: (0, PC.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [yC("general:buy"), (0, PC.jsx)("span", {
              children: "\xb7"
            }), (0, PC.jsx)(NC.g, {
              amount: IC.price
            })]
          })
        }, SC ? "awaitingBalance" : "ready"), ("awaiting" === tC.kind || "buying" === tC.kind) && (0, PC.jsx)(TC, {
          hint: "awaiting" === tC.kind ? yC("creatorPurchase:awaitingGems") : yC("creatorPurchase:buying", {
            item: aC
          }),
          label: yC("general:buy")
        }), "ended" === tC.kind && (0, PC.jsx)(mC, {
          ending: tC.ending,
          item: aC
        })]
      });
      var OC
    }
    var oC = zC(2874),
      CF = zC(10954),
      FF = zC(3467),
      zF = zC(6477),
      IF = zC(11010),
      wF = zC(2883),
      cF = zC(3403),
      gF = zC(11026),
      yF = zC(169),
      kF = zC(5993),
      GF = zC(6024),
      vF = zC(10961),
      pF = zC(10967),
      nF = zC(10975),
      MF = zC(5012),
      NF = zC(6225),
      iF = zC(5988),
      tF = zC(6010);

    function JF(CC) {
      let {
        item: FC,
        coresNeeded: zC,
        sku: IC,
        upgrading: wC,
        heldPlan: cC,
        noPlan: gC,
        tooFewSold: yC,
        onPaid: kC,
        onLogIn: GC
      } = CC;
      const {
        t: pC
      } = (0, nC.D)(), {
        plans: MC,
        loadFailed: NC,
        retry: iC,
        purchaseUnderWay: tC,
        subscribeHeld: JC,
        notice: fC,
        subscribePlan: UC,
        changePlan: SC
      } = (0, pF.b)(GC, {
        inPopup: !0
      }), WC = (0, nF.g)(vF.m, null !== cC), aC = null !== WC.subscription && WC.subscription.info.currentPeriodEnd <= Date.now();
      if (NC) return (0, PC.jsx)(BC, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: iC
      });
      if (null === MC || WC.loading) return (0, PC.jsx)(XC, {});
      if (null !== cC && aC) return cC;
      const HC = null === wC ? (0, vF.p)(MC, zC) : (0, vF.p)((0, vF.e)(MC, wC.from.levels), wC.cores);
      if (null === HC) return 0 === MC.length ? gC : yC;
      async function RC() {
        const CC = vC(IC),
          FC = await (null === wC ? UC(HC, CC) : SC(wC.from, HC, CC));
        "completed" === (null === FC || void 0 === FC ? void 0 : FC.kind) && kC()
      }
      const bC = (0, kF.g)(pC, HC.pkg, "long"),
        xC = 1 === zC;
      let ZC = "creatorPurchase:planNeedsBigger";
      return HC.cores === zC && (ZC = xC ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, PC.jsxs)(PC.Fragment, {
        children: [null === wC && (0, PC.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: pC(ZC, {
            item: FC,
            count: zC,
            cores: HC.cores,
            price: bC,
            lock: (0, yF.bb)(oC.d)
          })
        }), (0, PC.jsx)(OC.b, {
          notice: fC,
          className: "CreatorPurchaseNotice"
        }), (null === fC || void 0 === fC ? void 0 : fC.offersRestore) && (0, PC.jsx)(NF.e, {}), (0, PC.jsx)(VC, {
          disabled: JC,
          loading: tC,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${IC}:${HC.cores}`
          },
          onBuy: () => {
            RC()
          },
          children: pC(null === wC ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), null === wC && (0, PC.jsx)(tF.d, {}), (0, iF.g)() && (0, PC.jsx)(iF.c, {
          pkg: HC.pkg
        })]
      })
    }

    function fF(CC) {
      var FC, zC;
      let {
        cores: IC,
        appStorePlanChange: wC,
        tooFewSold: cC,
        ...gC
      } = CC;
      const yC = (0, nF.g)(vF.m, !0),
        kC = (0, pF.j)(yC),
        GC = null !== (FC = null === (zC = yC.subscription) || void 0 === zC ? void 0 : zC.storePage) && void 0 !== FC ? FC : null;
      if (yC.loading) return (0, PC.jsx)(XC, {});
      if (yC.loadFailed && !yC.loaded) return (0, PC.jsx)(BC, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: yC.reload
      });
      if (null === kC) {
        const CC = wC && (0, iF.g)() && "appStore" === (null === GC || void 0 === GC ? void 0 : GC.store) ? GC.url : null;
        return null === CC ? gC.noPlan : (0, PC.jsx)(UF, {
          url: CC,
          cores: IC,
          sku: gC.sku,
          tooFewSold: cC
        })
      }
      return (0, PC.jsx)(JF, {
        ...gC,
        upgrading: {
          from: kC,
          cores: IC
        },
        heldPlan: null,
        tooFewSold: gC.noPlan
      })
    }

    function UF(CC) {
      let {
        url: FC,
        cores: zC,
        sku: IC,
        tooFewSold: wC
      } = CC;
      const {
        t: cC
      } = (0, nC.D)(), {
        plans: gC,
        loadFailed: kC,
        retry: GC
      } = (0, pF.b)(yC.c, {
        inPopup: !0
      });
      return kC ? (0, PC.jsx)(BC, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: GC
      }) : null === gC ? (0, PC.jsx)(XC, {}) : null === (0, vF.p)(gC, zC) ? wC : (0, PC.jsx)(fC.bb, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: IC
        },
        onClick: () => {
          (0, MF.i)(FC).catch((() => {}))
        },
        children: cC("memberCores:changePlanInStore", {
          store: GF.s.appStore
        })
      })
    }
    var SF = zC(10994);
    const PF = {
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

    function WF(CC) {
      let {
        shortfall: FC,
        plural: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, nC.D)(), cC = PF.freeFrom[zC];
      return (0, PC.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: IC(cC, {
          memberships: (0, gF.c)(wC.code, cC, FC.toEnd),
          date: (0, IF.d)(wC.code, cC, FC.until)
        })
      })
    }

    function VF(CC) {
      let {
        shortfall: FC,
        price: zC,
        item: IC,
        sku: wC,
        onOpenMemberCores: cC,
        onPaid: gC,
        onLogIn: yC
      } = CC;
      const {
        t: kC
      } = (0, nC.D)(), GC = (0, pC.useMemberCorePlansSold)(), vC = 1 === FC.shortBy ? "one" : "other", MC = PF["ownTooFew" === FC.kind ? "more" : "free"][vC], NC = (0, PC.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: kC(MC, {
          count: FC.shortBy
        })
      }), iC = (0, PC.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kC("creatorPurchase:coresNotSoldHere")
      }), tC = GC && (0, SF.e)(FC), JC = CC => (0, PC.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kC("creatorPurchase:noPlanGivesCores", {
          cores: String(CC)
        })
      }), UC = (0, PC.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kC("creatorPurchase:coresRanOutHint")
      }), SC = GC && FC.upgradeTo <= wF.x[wF.x.length - 1], WC = (0, PC.jsx)(fC.bb, {
        className: "CreatorPurchaseMemberCores",
        href: cF.h,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: wC
        },
        onClick: cC,
        children: kC("memberCores:title")
      }), VC = GC && "ownTooFew" === FC.kind && !tC, aC = (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: kC("creatorPurchase:planCantGrow")
        }), WC]
      }), HC = (0, PC.jsxs)(PC.Fragment, {
        children: ["locked" === FC.kind && (0, PC.jsx)(WF, {
          shortfall: FC,
          plural: vC
        }), "freeable" === FC.kind && (0, PC.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: kC(PF.freeHint[vC])
        })]
      });
      return (0, SF.l)(FC, GC) ? (0, PC.jsx)(JF, {
        item: IC,
        coresNeeded: zC,
        sku: wC,
        upgrading: null,
        heldPlan: (0, PC.jsxs)(PC.Fragment, {
          children: [NC, UC, WC]
        }),
        noPlan: (0, PC.jsxs)(PC.Fragment, {
          children: [NC, iC]
        }),
        tooFewSold: (0, PC.jsxs)(PC.Fragment, {
          children: [NC, JC(zC)]
        }),
        onPaid: gC,
        onLogIn: yC
      }) : (0, PC.jsxs)(PC.Fragment, {
        children: [NC, "ownTooFew" === FC.kind && !GC && iC, !SC && HC, tC && UC, ("freeable" === FC.kind || "locked" === FC.kind || tC || VC && !SC) && WC, SC && (0, PC.jsx)(fF, {
          cores: FC.upgradeTo,
          item: IC,
          coresNeeded: zC,
          sku: wC,
          noPlan: VC ? aC : HC,
          appStorePlanChange: !tC,
          tooFewSold: (0, PC.jsxs)(PC.Fragment, {
            children: [JC(FC.upgradeTo), VC && WC, !VC && HC]
          }),
          onPaid: gC,
          onLogIn: yC
        })]
      })
    }
    const aF = {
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
      HF = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      RF = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function OF() {
      return CF.d.refetchWhileShown()
    }

    function bF(CC) {
      let {
        price: FC,
        item: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, nC.D)(), cC = (0, zF.e)(6e4), gC = 1 === FC ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, PC.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: IC(gC, {
          count: FC,
          item: zC,
          date: (0, IF.d)(wC.code, gC, cC + oC.d)
        })
      })
    }

    function xF(CC) {
      const {
        t: FC
      } = (0, nC.D)(), {
        prompt: zC
      } = CC;
      return zC.isHeld ? (0, PC.jsx)(ZF, {
        prompt: zC,
        title: FC("creatorPurchase:titleMember", {
          item: zC.name
        }),
        children: (0, PC.jsx)(fC.q, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: CC.onClose,
          children: FC("creatorPurchase:ok")
        })
      }) : zC.isTest || oC.e ? (0, PC.jsx)(EF, {
        ...CC
      }) : (0, PC.jsx)(ZF, {
        prompt: zC,
        title: FC("creatorPurchase:titleJoin", {
          item: zC.name
        }),
        children: (0, PC.jsx)(mC, {
          ending: RF,
          item: zC.name
        })
      })
    }

    function ZF(CC) {
      let {
        prompt: FC,
        title: zC,
        children: IC
      } = CC;
      return (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, PC.jsx)(uC, {
          title: zC,
          aside: null
        }), (0, PC.jsx)(hC, {
          prompt: FC,
          price: !1
        }), IC]
      })
    }

    function EF(CC) {
      var FC, zC;
      let {
        prompt: IC,
        buy: wC,
        onOpenMemberCores: cC,
        onLogIn: gC
      } = CC;
      const {
        t: yC
      } = (0, nC.D)(), kC = (0, FF.k)(CF.d, !1), {
        reading: GC,
        read: vC
      } = jC(CF.d, {
        skip: IC.isTest,
        watch: OF
      }), pC = (0, iC.useCallback)((() => {
        vC()
      }), [vC]), {
        step: MC,
        purchase: tC,
        onPaid: JC
      } = sC({
        prompt: IC,
        buy: wC,
        store: CF.d,
        data: kC.data,
        spendable: CC => CC.freeCores,
        shortOutcome: "notEnoughCores",
        endings: aF,
        gaveUp: HF,
        onShort: pC
      }), fC = GC || kC.failed ? null : kC.data, UC = null === fC && !IC.isTest, SC = IC.isTest || null === fC ? null : (0, SF.c)(fC, IC.price, Date.now()), WC = "choose" === MC.kind && UC && kC.failed && !GC, aC = IC.name, HC = IC.isTest || kC.failed && !GC || "ended" === MC.kind ? 0 : null !== (FC = null === (zC = kC.data) || void 0 === zC ? void 0 : zC.freeCores) && void 0 !== FC ? FC : 0, RC = "choose" === MC.kind && null === SC && !WC, OC = ("choose" === MC.kind || "awaiting" === MC.kind) && !RC;
      return (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, PC.jsx)(uC, {
          title: yC("creatorPurchase:titleJoin", {
            item: aC
          }),
          aside: HC > 0 && (0, PC.jsx)(NC.d, {
            amount: HC,
            className: "CreatorPurchaseBalance"
          })
        }), (0, PC.jsx)(hC, {
          prompt: IC,
          price: OC && (0, PC.jsx)(NC.d, {
            amount: IC.price,
            className: "CreatorPurchasePrice"
          })
        }), IC.isTest && (0, PC.jsx)(qC, {
          kind: "membership"
        }), WC && (0, PC.jsx)(BC, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            vC()
          }
        }), "choose" === MC.kind && null !== SC && (0, PC.jsx)(VF, {
          shortfall: SC,
          price: IC.price,
          item: aC,
          sku: IC.sku,
          onOpenMemberCores: cC,
          onPaid: JC,
          onLogIn: gC
        }), RC && (0, PC.jsxs)(PC.Fragment, {
          children: [!IC.isTest && (0, PC.jsx)(bF, {
            price: IC.price,
            item: aC
          }), (0, PC.jsx)(VC, {
            disabled: UC,
            loading: UC,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: IC.sku
            },
            onBuy: tC,
            children: (0, PC.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [yC("creatorPurchase:join"), (0, PC.jsx)("span", {
                children: "\xb7"
              }), (0, PC.jsx)(NC.d, {
                amount: IC.price
              })]
            })
          }, UC ? "awaitingCores" : "ready")]
        }), ("awaiting" === MC.kind || "buying" === MC.kind) && (0, PC.jsx)(TC, {
          hint: "awaiting" === MC.kind ? yC("creatorPurchase:awaitingCores") : yC("creatorPurchase:joining", {
            item: aC
          }),
          label: yC("creatorPurchase:join")
        }), "ended" === MC.kind && (0, PC.jsx)(mC, {
          ending: MC.ending,
          item: aC
        })]
      })
    }
    const QF = 600,
      DF = [{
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

    function uF(CC) {
      let {
        prompt: FC,
        gate: zC,
        close: IC
      } = CC;
      const {
        t: wC
      } = (0, nC.D)(), {
        wrapperProps: cC
      } = (0, SC.d)(zC);
      return (0, PC.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${QF}ms`
        },
        children: [(0, PC.jsx)(uC, {
          title: wC("creatorPurchase:got", {
            item: FC.name
          }),
          aside: FC.isTest && (0, PC.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: wC("creatorPurchase:testBadge")
          })
        }), (0, PC.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, PC.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, PC.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, PC.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: DF.map(((CC, FC) => {
                let {
                  angle: zC,
                  reach: IC,
                  delayMs: wC,
                  colour: cC,
                  size: gC,
                  spin: yC
                } = CC;
                const kC = zC * Math.PI / 180;
                return (0, PC.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${cC}`,
                  style: {
                    "--x": Math.cos(kC) * IC,
                    "--y": Math.sin(kC) * IC,
                    "--angle": `${zC}deg`,
                    "--delay": `${wC}ms`,
                    "--size": gC,
                    "--spin": `${yC}deg`
                  }
                }, FC)
              }))
            }), (0, PC.jsx)(dC, {
              icon: FC.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, PC.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== FC.description && (0, PC.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: FC.description
            }), (0, PC.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...cC,
              children: (0, PC.jsx)(fC.q, {
                padDefaultFocus: !0,
                onClick: () => {
                  zC.takeClick() && IC()
                },
                children: wC("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function qF(CC) {
      const FC = new UC.e(QF, (() => performance.now())),
        zC = cC.NotificationProvider.showCustomPopup({
          body: zC => (0, PC.jsx)(uF, {
            prompt: CC,
            gate: FC,
            close: zC
          }),
          middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
          middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
          disableExitButton: !0,
          dismiss: () => {
            FC.isReady() && zC.tearDownNotification()
          },
          unlockPointerKey: "CreatorPurchaseSuccess"
        });
      return zC.tearDownNotification
    }

    function dF(CC) {
      const {
        prompt: FC
      } = CC;
      let zC = !1,
        IC = !1,
        wC = () => {},
        vC = null;
      const pC = () => {
          vC ??= qF(FC)
        },
        nC = () => {
          IC || wC()
        };

      function MC(CC) {
        return async FC => {
          IC = !0;
          try {
            const IC = await CC(FC);
            return "purchased" === IC && (zC = !0, pC(), wC()), IC
          } finally {
            IC = !1
          }
        }
      }
      const NC = cC.NotificationProvider.showCustomPopup({
        body: FC => {
          wC = FC;
          const zC = () => {
            FC(), (0, yC.c)()
          };
          return "membership" === CC.kind ? (0, PC.jsx)(xF, {
            prompt: CC.prompt,
            buy: MC(CC.buy),
            onOpenMemberCores: () => {
              FC(), (0, GC.b)(CC.prompt)
            },
            onLogIn: zC,
            onClose: FC
          }) : (0, PC.jsx)(AC, {
            prompt: CC.prompt,
            buy: MC(CC.buy),
            onLogIn: zC,
            onOpenStore: () => {
              FC(), (0, kC.o)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: nC,
        onExitButton: nC,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: NC.getResult().then((() => (zC || FC.isHeld || (0, gC.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: FC.sku
        }), zC ? "purchased" : "declined"))),
        showSuccess: pC,
        close: () => {
          var CC;
          NC.tearDownNotification(), null === (CC = vC) || void 0 === CC || CC()
        }
      }
    }
    const hF = 24e4;
    let TF = null;

    function BF(CC, FC) {
      const zC = CC.waitingBuy;
      CC.waitingBuy = null, null === zC || void 0 === zC || zC.settle(FC)
    }

    function XF(CC, FC) {
      IC.gameBridge.send("answerCreatorPurchase", {
        By: CC,
        accepted: !0,
        Xy: FC
      })
    }

    function mF(CC) {
      IC.gameBridge.send("answerCreatorPurchase", {
        By: CC,
        accepted: !1,
        Xy: 0
      })
    }

    function LF(CC) {
      return "notEnoughCores" === CC || "alreadyMember" === CC ? (console.warn(`Creator purchase: a product prompt got the membership state ${CC}`), "failed") : CC
    }

    function lF(CC) {
      return "notEnough" === CC ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : CC
    }

    function eF(CC, FC, zC) {
      return new Promise((IC => {
        const wC = setTimeout((() => {
          console.warn(`Creator purchase: no answer to Buy on prompt ${CC.By}`), BF(CC, "failed")
        }), hF);
        CC.waitingBuy = {
          Xy: FC,
          settle: CC => {
            clearTimeout(wC), IC(zC(CC))
          }
        }, XF(CC.By, FC)
      }))
    }

    function sF(CC, FC) {
      const zC = {
          sku: CC.cpSku,
          name: CC.cpName,
          description: CC.cpDescription,
          icon: CC.cpIcon,
          price: CC.cpPrice,
          gameName: CC.cpGameName,
          isTest: CC.cpIsTest,
          isHeld: CC.cpIsHeld
        },
        IC = CC => zC => eF(FC, zC, CC);
      return "product" === CC.cpProductKind ? {
        kind: "product",
        prompt: zC,
        buy: IC(LF)
      } : {
        kind: "membership",
        prompt: zC,
        buy: IC(lF)
      }
    }

    function jF(CC) {
      var FC;
      if ((null === (FC = TF) || void 0 === FC ? void 0 : FC.By) === CC.cpPromptId) return void(TF.declined ? mF(TF.By) : null !== TF.waitingBuy && XF(TF.By, TF.waitingBuy.Xy));
      const zC = {
          By: CC.cpPromptId,
          close: () => {},
          showSuccess: () => {},
          ended: !1,
          declined: !1,
          waitingBuy: null
        },
        IC = dF(sF(CC, zC));
      zC.close = IC.close, zC.showSuccess = IC.showSuccess, TF = zC, (0, wC.c)((() => {
        zC.ended = !0, IC.close(), BF(zC, "failed"), TF === zC && (TF = null)
      })), IC.result.then((CC => {
        "declined" !== CC || zC.ended || (zC.declined = !0, mF(zC.By))
      }))
    }

    function KF(CC) {
      const {
        cpPromptId: FC,
        cpState: zC
      } = CC, IC = TF, wC = "notEnough" === zC || "notEnoughCores" === zC;
      (null === IC || void 0 === IC ? void 0 : IC.By) !== FC || IC.ended || wC && null === IC.waitingBuy || (wC || (IC.ended = !0), "closed" === zC || null === IC.waitingBuy ? IC.close() : "purchased" === zC && IC.showSuccess(), BF(IC, "closed" === zC ? "failed" : zC))
    }

    function YF(CC) {
      const FC = CC;
      "prompt" === FC.cpMsg ? jF(FC) : "state" === FC.cpMsg ? KF(FC) : console.warn("Creator purchase: unknown game message", CC)
    }
  },
  39759: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    class IC {
      constructor(CC, FC) {
        this.delayMs = CC, this.now = FC, this.readyAt = null, this.pressStartedAt = null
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
        const CC = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === CC || CC >= this.readyAt)
      }
    }
  },
  10994: (CC, FC, zC) => {
    function IC(CC, FC) {
      return CC.active.reduce(((CC, FC) => CC + FC.cores), FC)
    }

    function wC(CC, FC, zC) {
      const wC = FC - CC.freeCores;
      if (wC <= 0) return null;
      const cC = IC(CC, FC);
      if (CC.ownedCores < FC) return {
        shortBy: wC,
        kind: "ownTooFew",
        owned: CC.ownedCores,
        delegated: cC - FC,
        upgradeTo: cC
      };
      const gC = cC - CC.ownedCores;
      let yC = 0;
      const kC = [],
        GC = [];
      for (const IC of CC.active) IC.unlocked || IC.lockedUntil <= zC ? (yC += IC.cores, kC.push(IC)) : GC.push(IC);
      if (yC >= gC) return {
        shortBy: wC,
        kind: "freeable",
        upgradeTo: cC
      };
      GC.sort(((CC, FC) => CC.lockedUntil - FC.lockedUntil));
      let vC = zC;
      for (const IC of GC) {
        if (yC >= gC && IC.lockedUntil > vC) break;
        vC = IC.lockedUntil, kC.push(IC), yC += IC.cores
      }
      kC.sort(((CC, FC) => FC.cores - CC.cores));
      const pC = [];
      let nC = 0,
        MC = 0;
      for (const [IC, tC] of kC.entries()) {
        if (nC >= gC) break;
        pC.push(tC), nC += tC.cores, MC = IC
      }
      const NC = pC[pC.length - 1],
        iC = kC.findLast(((CC, FC) => FC > MC && nC - NC.cores + CC.cores >= gC));
      return void 0 !== iC && (pC[pC.length - 1] = iC), {
        shortBy: wC,
        kind: "locked",
        until: vC,
        toEnd: pC,
        upgradeTo: cC
      }
    }

    function cC(CC, FC) {
      return FC && "ownTooFew" === (null === CC || void 0 === CC ? void 0 : CC.kind) && 0 === CC.owned && 0 === CC.delegated
    }

    function gC(CC) {
      return "ownTooFew" === CC.kind && 0 === CC.owned && CC.delegated > 0
    }
    zC.d(FC, {
      c: () => wC,
      e: () => gC,
      h: () => IC,
      l: () => cC
    })
  },
  40135: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(81);
    const wC = 2e3,
      cC = 10;

    function gC(CC) {
      let {
        waiting: FC,
        store: zC,
        data: gC,
        arrived: yC,
        onArrived: kC,
        onGaveUp: GC
      } = CC;
      const vC = (0, IC.useRef)({
        arrived: yC,
        onArrived: kC,
        onGaveUp: GC
      });
      vC.current = {
        arrived: yC,
        onArrived: kC,
        onGaveUp: GC
      }, (0, IC.useEffect)((() => {
        FC && vC.current.arrived(gC) && vC.current.onArrived()
      }), [FC, gC]), (0, IC.useEffect)((() => {
        if (!FC) return;
        let CC, IC = !1,
          gC = 0;
        const yC = () => {
            CC = setTimeout((() => {
              kC()
            }), wC)
          },
          kC = async () => {
            gC++, await zC.refresh(), IC || vC.current.arrived(zC.getState().data) || (gC >= cC ? vC.current.onGaveUp() : yC())
          };
        return yC(), () => {
          IC = !0, clearTimeout(CC)
        }
      }), [FC, zC])
    }
  },
  39766: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    var IC = zC(81);

    function wC(CC) {
      const [FC, zC] = (0, IC.useState)(!1);
      return (0, IC.useEffect)((() => {
        CC.open();
        const FC = setTimeout((() => {
          zC(!0)
        }), CC.delayMs);
        return () => {
          clearTimeout(FC)
        }
      }), [CC]), {
        ready: FC,
        wrapperProps: {
          "data-pad-arming": FC ? void 0 : "",
          onPointerDownCapture: () => {
            CC.pressStarted()
          },
          onKeyDownCapture: FC => {
            if ("Enter" === FC.key || " " === FC.key) return FC.repeat || !CC.isReady() ? (FC.preventDefault(), void FC.stopPropagation()) : void CC.pressStarted()
          }
        }
      }
    }
  },
  11010: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(1598);

    function wC(CC) {
      return 6e4 * Math.ceil(CC / 6e4)
    }

    function cC(CC, FC, zC) {
      return (0, IC.i)(CC, FC, wC(zC), {
        month: "short",
        day: "numeric"
      })
    }
  },
  11026: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(1598);

    function wC(CC, FC, zC) {
      const wC = (0, IC.q)(CC, FC),
        cC = zC.map((CC => {
          let {
            membershipName: FC,
            game: zC
          } = CC;
          return null === zC ? FC : (0, IC.x)(wC, "memberCores:membershipInGame", {
            membership: FC,
            game: zC.name
          })
        }));
      return new Intl.ListFormat(wC, {
        type: "conjunction"
      }).format(cC)
    }
  },
  10954: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      e: () => nC,
      h: () => pC
    });
    var IC = zC(81),
      wC = zC(3467),
      cC = zC(2052),
      gC = zC(2239),
      yC = zC(1473),
      kC = zC(1479);
    class GC extends wC.d {
      constructor() {
        super("MemberCore delegations", ((CC, FC) => cC.d.makeSocialApiRequest("/social/membercores/mine", CC, {}, {
          retries: FC ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(gC.b, "memberships")
      }
      async end(CC) {
        const FC = {
            delegationId: CC
          },
          zC = await this.send("/social/membercores/end", FC);
        return "ended" === zC.outcome && this.refresh(), zC
      }
      async endLockNow(CC) {
        const FC = {
          delegationId: CC
        };
        await this.send("/social/membercores/end-lock-now", FC), this.refresh()
      }
      async send(CC, FC) {
        return await cC.d.makeSocialApiRequest(CC, await kC.userContextManager.getCurrentUserContext(), FC, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const vC = new GC;

    function pC() {
      const {
        userContext: CC
      } = (0, yC.d)();
      (0, IC.useEffect)((() => vC.refetchWhileShown()), []);
      const FC = (0, wC.k)(vC, !0);
      return FC.accountId === CC.whamm ? FC : {
        ...FC,
        data: null
      }
    }

    function nC(CC, FC) {
      return null !== CC && 0 === CC.ownedCores && FC.loaded && null === FC.subscription
    }
  },
  10961: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => GC,
      f: () => gC,
      j: () => vC,
      m: () => yC,
      p: () => cC
    });
    var IC = zC(2883),
      wC = zC(10963);

    function cC(CC, FC) {
      var zC;
      return null !== (zC = CC.find((CC => CC.cores >= FC))) && void 0 !== zC ? zC : null
    }

    function gC(CC) {
      return CC.flatMap((CC => {
        const FC = (0, IC.F)(CC.productId);
        return null === FC ? (console.warn(`Billing: the MemberCores placement sells ${CC.productId}, which is no MemberCore plan`), []) : [{
          cores: FC,
          pkg: CC
        }]
      })).sort(((CC, FC) => CC.cores - FC.cores))
    }
    const yC = {
      entitlementId: IC.C,
      placementId: IC.I
    };

    function kC(CC) {
      return CC.flatMap((CC => {
        const FC = (0, IC.F)(CC);
        return null === FC ? (console.warn(`Billing: a MemberCore subscription can change to ${CC}, which is no MemberCore plan`), []) : [FC]
      }))
    }

    function GC(CC, FC) {
      return CC.filter((CC => FC.includes(CC.cores)))
    }

    function vC(CC, FC, zC) {
      if (null === CC) return new Map;
      let IC = [];
      return CC.date.renews ? null !== FC && (IC = (0, wC.b)(zC, FC)) : IC = zC, new Map(IC.map((FC => {
        let {
          delegationId: zC
        } = FC;
        return [zC, CC.date.at]
      })))
    }
  },
  10967: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      f: () => MC,
      j: () => nC
    });
    var IC = zC(81),
      wC = zC(2883),
      cC = zC(5988),
      gC = zC(2846),
      yC = zC(10954),
      kC = zC(10961),
      GC = zC(6223);

    function vC(CC) {
      return null !== CC && CC.info.store === (0, gC.getBillingStore)()
    }

    function pC(CC) {
      return (0, IC.useMemo)((() => null === CC ? [] : (0, kC.b)(CC)), [CC])
    }

    function nC(CC) {
      let {
        subscription: FC,
        reload: zC
      } = CC;
      const IC = pC(vC(FC) && (0, gC.storeChangesPlansHere)() ? FC.actions.changeTo : null);
      return null === FC || 0 === IC.length ? null : {
        subscription: FC,
        levels: IC,
        reload: zC
      }
    }

    function MC(CC) {
      let {
        subscription: FC
      } = CC;
      const zC = vC(FC),
        IC = pC(zC ? FC.actions.changeAtRenewalTo : null),
        cC = zC ? FC.info.pendingProductId : null,
        gC = null === cC ? null : (0, wC.F)(cC);
      return null === FC || 0 === IC.length && null === gC ? null : {
        subscription: FC,
        levels: IC,
        movingTo: gC
      }
    }
    const NC = {
      placementId: wC.I,
      plan: {
        item: wC.I
      },
      loadPreview: null
    };

    function iC(CC) {
      let {
        inPopup: FC = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const zC = (0, gC.useMemberCorePlansSold)(),
        {
          offer: vC,
          purchaseUnderWay: pC,
          notice: nC,
          subscribeHeld: MC,
          mountedRef: iC,
          checkOut: tC,
          retry: JC
        } = (0, GC.h)(NC, CC),
        [fC, UC] = (0, IC.useState)(!1);
      let SC = null;
      async function PC(CC) {
        if (!(0, cC.g)() || FC) return !0;
        UC(!0);
        const zC = await (0, cC.k)((0, wC.E)(CC.cores), CC.pkg);
        return iC.current && UC(!1), zC && iC.current
      }
      return zC && "unavailable" !== (null === vC || void 0 === vC ? void 0 : vC.kind) ? "loaded" === (null === vC || void 0 === vC ? void 0 : vC.kind) && (SC = (0, kC.f)(vC.packages)) : SC = [], {
        plans: SC,
        loadFailed: zC && "loadFailed" === (null === vC || void 0 === vC ? void 0 : vC.kind),
        retry: JC,
        purchaseUnderWay: pC || fC,
        subscribeHeld: MC,
        notice: nC,
        subscribePlan: async function(CC, FC) {
          if (!await PC(CC)) return null;
          const zC = await tC(CC.pkg, FC);
          return "completed" === (null === zC || void 0 === zC ? void 0 : zC.kind) && yC.d.refresh(), zC
        },
        changePlan: async function(CC, FC, zC) {
          if (!await PC(FC)) return null;
          const IC = await tC(FC.pkg, zC, CC.subscription.key);
          return "completed" === (null === IC || void 0 === IC ? void 0 : IC.kind) && (yC.d.refresh(), iC.current && CC.reload()), IC
        }
      }
    }
  },
  10975: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC,
      g: () => PC
    });
    var IC = zC(81),
      wC = zC(5667),
      cC = zC(5658),
      gC = zC(156),
      yC = zC(1473),
      kC = zC(2239),
      GC = zC(2846),
      vC = zC(5745),
      pC = zC(6024),
      nC = zC(6032),
      MC = zC(6004),
      NC = zC(5639),
      iC = zC(5645);

    function tC(CC, FC) {
      let {
        customerInfo: zC
      } = CC;
      const IC = (0, gC.b)(zC.entitlements, FC);
      if (void 0 !== IC) return Object.entries(zC.subscriptions).find((CC => {
        let [, FC] = CC;
        return FC.productId === IC.productId && FC.store === IC.store && !(0, wC.g)(FC.status)
      }))
    }

    function JC(CC) {
      var FC;
      return null !== (FC = CC.pendingProductId) && void 0 !== FC ? FC : CC.productId
    }

    function fC(CC, FC, zC, IC) {
      var wC, yC;
      const kC = (0, MC.b)(CC.customerInfo, FC, IC),
        vC = null === kC ? void 0 : tC(CC, FC);
      if (null === kC || void 0 === vC) return null;
      const [nC, NC] = vC, iC = (0, GC.getBillingStore)(), fC = (0, GC.getBillingSurface)(), UC = JC(NC), SC = NC.store === iC && null !== (wC = zC.find((CC => CC.productId === UC))) && void 0 !== wC ? wC : null;
      return {
        key: nC,
        info: NC,
        actions: (0, pC.q)(null !== (yC = (0, gC.b)(CC.actions, nC)) && void 0 !== yC ? yC : cC.n, NC, fC),
        date: kC,
        pkg: SC,
        storePage: (0, pC.n)(NC, fC)
      }
    }

    function UC(CC, FC) {
      const zC = (0, iC.getBillingClient)();
      switch (FC) {
        case "cancel":
          return zC.cancelSubscription(CC);
        case "resume":
          return zC.resumeSubscription(CC);
        default:
          return zC.changeSubscriptionAtRenewal(CC, FC.changeAtRenewalTo)
      }
    }
    async function SC(CC) {
      var FC, zC;
      const [IC, wC] = await Promise.all([(0, iC.getBillingClient)().getSubscriptions(), null === CC ? [] : (0, NC.j)(CC.placementId)]), cC = void 0 === (null === CC || void 0 === CC ? void 0 : CC.renewalPlacementIdOf) ? void 0 : tC(IC, CC.entitlementId), gC = void 0 === cC ? null : null !== (FC = null === CC || void 0 === CC || null === (zC = CC.renewalPlacementIdOf) || void 0 === zC ? void 0 : zC.call(CC, JC(cC[1]))) && void 0 !== FC ? FC : null;
      return [IC, null === gC ? wC : await (0, NC.j)(gC)]
    }

    function PC(CC, FC) {
      var zC;
      const {
        userContext: wC
      } = (0, yC.d)(), cC = (0, GC.usePurchasesAllowed)(), gC = FC && cC, pC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.placementId) && void 0 !== zC ? zC : null, MC = (0, IC.useRef)(CC);
      MC.current = CC;
      const [NC, iC] = (0, IC.useState)(null), [tC, JC] = (0, IC.useState)(!1), [PC, WC] = (0, IC.useState)(!1), [VC, aC] = (0, IC.useState)(null), [HC, RC] = (0, IC.useState)(0);
      (0, IC.useEffect)((() => {
        if (!gC) return;
        let CC = !1;
        const FC = () => {
          SC(MC.current).then((FC => {
            let [zC, IC] = FC;
            CC || (iC({
              for: wC,
              answer: zC,
              packages: IC
            }), JC(!1))
          }), (FC => {
            console.error("Billing: loading the player's subscriptions failed:", FC), CC || JC(!0)
          }))
        };
        FC();
        const zC = kC.b.addRefetchListener("billing", FC);
        return () => {
          CC = !0, zC()
        }
      }), [gC, wC, pC, HC]);
      const OC = gC && null !== CC && null !== NC && NC.for === wC,
        bC = OC ? fC(NC.answer, CC.entitlementId, NC.packages, Date.now()) : null;
      const xC = gC && null !== CC && tC;
      return {
        subscription: bC,
        loaded: OC,
        loading: gC && null !== CC && !OC && !xC,
        loadFailed: xC,
        busy: PC,
        errorKey: VC,
        change: async function(CC, FC) {
          if (null === bC || PC || (0, nC.b)(wC)) return !1;
          if (void 0 !== FC && !await FC()) return !1;
          WC(!0), aC(null);
          try {
            const FC = await UC(bC.key, CC);
            return iC((CC => null === CC ? null : {
              ...CC,
              for: wC,
              answer: FC
            })), (0, vC.f)(), !1
          } catch (zC) {
            return (0, nC.g)(zC, aC), !0
          } finally {
            WC(!1)
          }
        },
        openManagePage: async function() {
          if (null !== bC && !PC && !(0, nC.b)(wC)) {
            WC(!0), aC(null);
            try {
              await (0, nC.f)(bC.key)
            } catch (CC) {
              (0, nC.g)(CC, aC)
            } finally {
              WC(!1)
            }
          }
        },
        reload: function() {
          JC(!1), RC((CC => CC + 1))
        }
      }
    }
  },
  10672: (CC, FC, zC) => {
    function IC(CC) {
      let FC = cC[CC];
      const zC = CC.split(" ");
      if (zC.splice(zC.length - 2, 2), zC.length > 0) {
        const CC = zC.join(" "),
          IC = wC[CC];
        IC && (FC = IC)
      }
      return FC
    }
    zC.d(FC, {
      b: () => cC,
      e: () => IC
    });
    const wC = {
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
      cC = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
  10655: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => tC,
      e: () => JC,
      h: () => NC,
      j: () => pC,
      k: () => nC
    });
    var IC = zC(10663),
      wC = zC(10675),
      cC = zC(10672),
      gC = zC(156);
    const yC = new Set(["Air", "Unloaded", "temp"]),
      kC = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      GC = new Set(IC.e);

    function vC(CC) {
      var FC;
      return !yC.has(CC) && !kC.test(CC) && (null === (FC = (0, gC.b)(wC.g, CC)) || void 0 === FC ? void 0 : FC.name) === CC
    }

    function pC(CC) {
      return GC.has(CC)
    }

    function nC(CC) {
      return vC(CC) || pC(CC)
    }
    const MC = ["SuperGem", "MemberCore"];

    function NC(CC) {
      return MC.includes(CC)
    }
    let iC = null;

    function tC() {
      return null === iC && (wC.f.finish(), iC = Object.keys(wC.g).filter(vC).sort(((CC, FC) => Number(void 0 === wC.g[CC].type) - Number(void 0 === wC.g[FC].type)))), iC
    }

    function JC(CC) {
      var FC, zC;
      return ("GrayscaleArmour" === (null === (FC = (0, gC.b)(wC.g, CC)) || void 0 === FC ? void 0 : FC.type) || Object.hasOwn(cC.b, CC)) && null !== (zC = (0, cC.e)(CC)) && void 0 !== zC ? zC : null
    }
  },
  10963: (CC, FC, zC) => {
    function IC(CC) {
      let FC = 0;
      for (const {
          cores: zC
        }
        of CC) FC += zC;
      return FC
    }

    function wC(CC, FC) {
      let zC = IC(CC);
      const wC = [],
        cC = [...CC].sort(((CC, FC) => FC.startedAt - CC.startedAt));
      for (const IC of cC) {
        if (zC <= FC) break;
        wC.push(IC), zC -= IC.cores
      }
      return wC
    }
    zC.d(FC, {
      b: () => wC
    })
  },
  10663: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC,
      e: () => wC
    });
    const IC = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      wC = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);