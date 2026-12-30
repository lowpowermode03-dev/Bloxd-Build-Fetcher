export const id = 176;
export const ids = [176];
export const modules = {
  55528: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      onCreatorPurchaseGameMessage: () => Gd
    });
    var sw = xw(2826),
      Kw = xw(42795),
      ow = xw(1897),
      vw = xw(2073),
      Ow = xw(5655),
      Ww = xw(4065),
      Sw = xw(6239);
    xw(5438);
    var Cw = xw(2911),
      Hw = xw(1567),
      bw = xw(5410),
      mw = xw(4943),
      Dw = xw(66),
      Yw = xw(1412),
      tw = xw.n(Yw),
      Mw = xw(2053);
    class nw {
      constructor(ww, dw) {
        this.delayMs = ww, this.now = dw, this.readyAt = null, this.pressStartedAt = null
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
        const ww = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === ww || ww >= this.readyAt)
      }
    }

    function Vw(ww) {
      const [dw, xw] = (0, Dw.useState)(!1);
      return (0, Dw.useEffect)((() => {
        ww.open();
        const dw = setTimeout((() => {
          xw(!0)
        }), ww.delayMs);
        return () => {
          clearTimeout(dw)
        }
      }), [ww]), {
        ready: dw,
        wrapperProps: {
          "data-pad-arming": dw ? void 0 : "",
          onPointerDownCapture: () => {
            ww.pressStarted()
          },
          onKeyDownCapture: dw => {
            if ("Enter" === dw.key || " " === dw.key) return dw.repeat || !ww.isReady() ? (dw.preventDefault(), void dw.stopPropagation()) : void ww.pressStarted()
          }
        }
      }
    }
    var Iw = xw(1446);
    const Nw = 2100;

    function Pw(ww) {
      let {
        disabled: dw = !1,
        loading: xw = !1,
        onBuy: sw,
        analyticsClick: Kw,
        children: ow
      } = ww;
      const [Ow] = (0, Dw.useState)((() => new nw(Nw, (() => performance.now())))), {
        ready: Ww,
        wrapperProps: Sw
      } = Vw(Ow);
      return (0, Iw.jsxs)("div", {
        className: tw()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Ww
        }),
        ...Sw,
        children: [(0, Iw.jsx)(Mw.m, {
          disabled: dw,
          loading: xw,
          padDefaultFocus: !0,
          onClick: () => {
            Ow.takeClick() && null === document.pointerLockElement && (Kw && (0, vw.reportAnalyticsClick)(Kw), sw())
          },
          children: ow
        }), (0, Iw.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Nw}ms`
          }
        })]
      })
    }
    var yw = xw(5477),
      Ew = xw(5623),
      fw = xw(5718),
      Jw = xw(5743),
      pw = xw(3179),
      Tw = xw(10369),
      Uw = xw(1685),
      iw = xw(1943),
      aw = xw(2991),
      Aw = xw(2059);

    function jw(ww) {
      let {
        title: dw,
        aside: xw
      } = ww;
      return (0, Iw.jsxs)(Uw.d, {
        className: "CreatorPurchaseHeader",
        children: [(0, Iw.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: dw
        }), xw]
      })
    }

    function hw(ww) {
      let {
        kind: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)();
      return (0, Iw.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, Iw.jsx)("div", {
          children: xw("creatorPurchase:testFree")
        }), "membership" === dw && (0, Iw.jsx)("div", {
          children: xw("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function qw(ww) {
      let {
        icon: dw,
        className: xw
      } = ww;
      return (0, Iw.jsxs)("div", {
        className: xw,
        children: [(0, Tw.o)(dw) && (0, Iw.jsx)(iw.b, {
          name: dw
        }), !(0, Tw.o)(dw) && (0, Iw.jsx)(aw.e, {
          itemName: dw,
          amount: 0
        })]
      })
    }

    function uw(ww) {
      let {
        prompt: dw,
        price: xw
      } = ww;
      return (0, Iw.jsxs)("div", {
        className: tw()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(xw)
        }),
        children: [(0, Iw.jsx)(qw, {
          icon: dw.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, Iw.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Iw.jsx)("b", {
            children: dw.name
          }), "" !== dw.description && (0, Iw.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: dw.description
          })]
        }), xw]
      })
    }

    function rw(ww) {
      let {
        hint: dw,
        label: xw
      } = ww;
      return (0, Iw.jsxs)(Iw.Fragment, {
        children: [(0, Iw.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: dw
        }), (0, Iw.jsx)(Mw.m, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: xw
        })]
      })
    }

    function lw(ww) {
      let {
        messageKey: dw,
        onRetry: xw
      } = ww;
      return (0, Iw.jsx)(Jw.e, {
        messageKey: dw,
        retry: xw,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function kw() {
      return (0, Iw.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, Iw.jsx)(Aw.b, {})
      })
    }

    function Qw(ww) {
      let {
        ending: {
          messageKey: dw,
          tone: xw
        },
        item: sw
      } = ww;
      const {
        t: Kw
      } = (0, Hw.I)();
      return (0, Iw.jsx)("div", {
        className: tw()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === xw
        }),
        children: Kw(dw, {
          item: sw
        })
      })
    }

    function Rw(ww) {
      var dw;
      let {
        shortBy: xw,
        source: sw,
        onPaid: Kw,
        onLogIn: ow,
        onOpenStore: vw
      } = ww;
      const {
        t: Ow
      } = (0, Hw.I)(), {
        bundles: Ww,
        loadFailed: Sw,
        retry: Cw,
        purchaseUnderWay: bw,
        notice: Yw,
        buyBundle: Mw
      } = (0, yw.d)(xw, ow, {
        tagsShown: !1
      }), [nw, Vw] = (0, Dw.useState)(null);
      if (Sw) return (0, Iw.jsx)(lw, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: Cw
      });
      if (!Ww) return (0, Iw.jsx)(kw, {});
      const {
        suggested: Nw,
        covers: Tw
      } = (0, Ew.c)(Ww, xw), Uw = null !== (dw = Nw.find((ww => ww.sku === nw))) && void 0 !== dw ? dw : Nw[0], iw = Uw.amount - xw, aw = Tw ? Uw === Nw[0] ? "covers" : "upsell" : "short";
      return (0, Iw.jsxs)(Iw.Fragment, {
        children: [(0, Iw.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: Nw.map((ww => {
            const dw = ww === Uw;
            return (0, Iw.jsxs)("button", {
              type: "button",
              className: tw()("CreatorPurchaseBundle", {
                Selected: dw
              }),
              "aria-pressed": dw,
              disabled: bw,
              onClick: () => {
                Vw(ww.sku)
              },
              children: [(0, Iw.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, Iw.jsx)(mw.i, {
                  amount: ww.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), Tw && ww !== Nw[0] && (0, Iw.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: Ow("creatorPurchase:recommended")
                })]
              }), (0, Iw.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, fw.e)(ww.package)
              })]
            }, ww.sku)
          }))
        }), Tw && iw > 0 && (0, Iw.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Ow("creatorPurchase:leftOver", {
            amount: iw.toLocaleString()
          })
        }), !Tw && (0, Iw.jsx)(pw.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: vw,
          children: Ow("creatorPurchase:getMoreGems")
        }), (0, Iw.jsx)(Jw.b, {
          notice: Yw,
          className: "CreatorPurchaseNotice"
        }), (0, Iw.jsx)(Pw, {
          loading: bw,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${Uw.sku}:${aw}`
          },
          onBuy: () => {
            !async function(ww) {
              const dw = await Mw(ww, sw);
              Tw && "completed" === dw.kind && Kw()
            }(Uw)
          },
          children: Ow("general:buy")
        })]
      })
    }
    var zw = xw(3215),
      ew = xw(39986);

    function Gw(ww) {
      let {
        prompt: dw,
        buy: xw,
        store: sw,
        data: Kw,
        spendable: ow,
        shortOutcome: vw,
        endings: Ow,
        gaveUp: Ww,
        onShort: Sw
      } = ww;
      const Cw = (0, zw.e)(),
        [Hw, bw] = (0, Dw.useState)({
          kind: "choose"
        }),
        mw = (0, Dw.useCallback)((() => {
          (async () => {
            let ww;
            bw({
              kind: "buying"
            });
            try {
              ww = await xw(dw.price)
            } catch (Kw) {
              console.error("Creator purchase: sending failed", dw.sku, Kw), ww = "failed"
            }
            if ("purchased" !== ww) {
              if (Cw.current) ww === vw ? (await Sw(), Cw.current && bw({
                kind: "choose"
              })) : bw({
                kind: "ended",
                ending: Ow[ww]
              })
            } else dw.isTest || sw.refresh()
          })()
        }), [xw, Ow, Cw, Sw, dw.isTest, dw.price, dw.sku, vw, sw]);
      (0, ew.e)({
        waiting: "awaiting" === Hw.kind,
        store: sw,
        data: Kw,
        arrived: ww => null !== ww && ow(ww) >= dw.price,
        onArrived: mw,
        onGaveUp: () => {
          bw({
            kind: "ended",
            ending: Ww
          })
        }
      });
      const Yw = (0, Dw.useCallback)((() => {
        bw((ww => "choose" === ww.kind ? {
          kind: "awaiting"
        } : ww))
      }), []);
      return {
        step: Hw,
        purchase: mw,
        onPaid: Yw
      }
    }

    function Fw(ww) {
      let {
        skip: dw = !1,
        watch: xw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sw = (0, zw.e)(),
        [Kw, ow] = (0, Dw.useState)(!dw),
        vw = (0, Dw.useCallback)((async () => {
          ow(!0), await ww.refresh(), sw.current && ow(!1)
        }), [sw, ww]);
      return (0, Dw.useEffect)((() => {
        dw || vw()
      }), [vw, dw]), (0, Dw.useEffect)((() => dw || null === xw || void 0 === xw ? void 0 : xw()), [dw, xw]), {
        reading: Kw,
        read: vw
      }
    }
    const Zw = {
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
      Xw = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Bw() {
      return bw.premiumCurrencyWalletStore.refresh()
    }

    function Lw(ww) {
      var dw, xw;
      let {
        prompt: sw,
        buy: Kw,
        onLogIn: ow,
        onOpenStore: vw
      } = ww;
      const {
        t: Ow
      } = (0, Hw.I)(), Ww = (0, Cw.usePurchasesAllowed)(), Sw = (0, bw.usePremiumCurrencyWalletState)(), Dw = null !== (dw = null === (xw = Sw.data) || void 0 === xw ? void 0 : xw.balance) && void 0 !== dw ? dw : null, Yw = Fw(bw.premiumCurrencyWalletStore, {
        skip: sw.isTest
      }), {
        step: tw,
        purchase: Mw,
        onPaid: nw
      } = Gw({
        prompt: sw,
        buy: Kw,
        store: bw.premiumCurrencyWalletStore,
        data: Sw.data,
        spendable: ww => ww.balance,
        shortOutcome: "notEnough",
        endings: Zw,
        gaveUp: Xw,
        onShort: Bw
      }), Vw = sw.isTest || null === Dw ? 0 : sw.price - Dw, Nw = null === Dw && !sw.isTest, yw = "choose" === tw.kind && Nw && Sw.failed && !Yw.reading, Ew = sw.name, fw = "choose" === tw.kind && Vw <= 0 && !yw, Jw = ("choose" === tw.kind || "awaiting" === tw.kind) && !fw;
      return (0, Iw.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Iw.jsx)(jw, {
          title: Ow("creatorPurchase:title", {
            item: Ew
          }),
          aside: !sw.isTest && !yw && (0, Iw.jsx)(mw.i, {
            amount: Dw,
            className: "CreatorPurchaseBalance",
            children: (0, Iw.jsx)("span", {
              children: Ow("creatorPurchase:owned")
            })
          })
        }), (0, Iw.jsx)(uw, {
          prompt: sw,
          price: Jw && (0, Iw.jsx)(mw.i, {
            amount: sw.price,
            className: "CreatorPurchasePrice"
          })
        }), sw.isTest && (0, Iw.jsx)(hw, {
          kind: "product"
        }), yw && (0, Iw.jsx)(lw, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Yw.read()
          }
        }), "choose" === tw.kind && Vw > 0 && (0, Iw.jsxs)(Iw.Fragment, {
          children: [(0, Iw.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: Ow("creatorPurchase:shortBy", {
              amount: Vw.toLocaleString()
            })
          }), Ww && (0, Iw.jsx)(Rw, {
            shortBy: Vw,
            source: (pw = sw.sku, `creatorProduct:${pw}`),
            onPaid: nw,
            onLogIn: ow,
            onOpenStore: vw
          })]
        }), fw && (0, Iw.jsx)(Pw, {
          disabled: Nw,
          loading: Nw,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: sw.sku
          },
          onBuy: Mw,
          children: (0, Iw.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [Ow("general:buy"), (0, Iw.jsx)("span", {
              children: "\xb7"
            }), (0, Iw.jsx)(mw.i, {
              amount: sw.price
            })]
          })
        }, Nw ? "awaitingBalance" : "ready"), ("awaiting" === tw.kind || "buying" === tw.kind) && (0, Iw.jsx)(rw, {
          hint: "awaiting" === tw.kind ? Ow("creatorPurchase:awaitingGems") : Ow("creatorPurchase:buying", {
            item: Ew
          }),
          label: Ow("general:buy")
        }), "ended" === tw.kind && (0, Iw.jsx)(Qw, {
          ending: tw.ending,
          item: Ew
        })]
      });
      var pw
    }
    var gw = xw(2937),
      wd = xw(10636),
      dd = xw(3426),
      xd = xw(6297),
      sd = xw(10691),
      Kd = xw(2945),
      od = xw(3366),
      vd = xw(10707),
      Od = xw(161),
      Wd = xw(5795),
      Sd = xw(5824),
      Cd = xw(10642),
      Hd = xw(10660),
      bd = xw(10668),
      md = xw(4916),
      Dd = xw(6040),
      Yd = xw(5791);

    function td(ww) {
      let {
        item: dw,
        coresNeeded: xw,
        sku: sw,
        upgrading: Kw,
        heldPlan: ow,
        noPlan: vw,
        tooFewSold: Ow,
        onPaid: Ww,
        onLogIn: Sw
      } = ww;
      const {
        t: Cw
      } = (0, Hw.I)(), {
        plans: bw,
        loadFailed: mw,
        retry: Dw,
        purchaseUnderWay: Yw,
        subscribeHeld: tw,
        notice: Mw,
        subscribePlan: nw,
        changePlan: Vw
      } = (0, Hd.e)(Sw, {
        inPopup: !0
      }), Nw = (0, bd.i)(Cd.n, null !== ow), yw = null !== Nw.subscription && Nw.subscription.info.currentPeriodEnd <= Date.now();
      if (mw) return (0, Iw.jsx)(lw, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Dw
      });
      if (null === bw || Nw.loading) return (0, Iw.jsx)(kw, {});
      if (null !== ow && yw) return ow;
      const Ew = null === Kw ? (0, Cd.r)(bw, xw) : (0, Cd.r)((0, Cd.f)(bw, Kw.from.levels), Kw.cores);
      if (null === Ew) return 0 === bw.length ? vw : Ow;
      const fw = (0, Wd.h)(Cw, Ew.pkg, "long"),
        pw = 1 === xw;
      let Tw = "creatorPurchase:planNeedsBigger";
      return Ew.cores === xw && (Tw = pw ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, Iw.jsxs)(Iw.Fragment, {
        children: [null === Kw && (0, Iw.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Cw(Tw, {
            item: dw,
            count: xw,
            cores: Ew.cores,
            price: fw,
            lock: (0, Od.$)(gw.h)
          })
        }), (0, Iw.jsx)(Jw.b, {
          notice: Mw,
          className: "CreatorPurchaseNotice"
        }), (null === Mw || void 0 === Mw ? void 0 : Mw.offersRestore) && (0, Iw.jsx)(Dd.g, {}), (0, Iw.jsx)(Pw, {
          disabled: tw,
          loading: Yw,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${sw}:${Ew.cores}`
          },
          onBuy: () => {
            !async function() {
              const ww = function(ww) {
                  return `creatorMembership:${ww}`
                }(sw),
                dw = await (null === Kw ? nw(Ew, ww) : Vw(Kw.from, Ew, ww));
              "completed" === (null === dw || void 0 === dw ? void 0 : dw.kind) && Ww()
            }()
          },
          children: Cw(null === Kw ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, Yd.f)() && (0, Iw.jsx)(Yd.c, {
          pkg: Ew.pkg
        })]
      })
    }

    function cd(ww) {
      var dw, xw;
      let {
        cores: sw,
        appStorePlanChange: Kw,
        tooFewSold: ow,
        ...vw
      } = ww;
      const Ow = (0, bd.i)(Cd.n, !0),
        Ww = (0, Hd.l)(Ow),
        Sw = null !== (dw = null === (xw = Ow.subscription) || void 0 === xw ? void 0 : xw.storePage) && void 0 !== dw ? dw : null;
      if (Ow.loading) return (0, Iw.jsx)(kw, {});
      if (Ow.loadFailed && !Ow.loaded) return (0, Iw.jsx)(lw, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: Ow.reload
      });
      if (null === Ww) {
        const ww = Kw && (0, Yd.f)() && "appStore" === (null === Sw || void 0 === Sw ? void 0 : Sw.store) ? Sw.url : null;
        return null === ww ? vw.noPlan : (0, Iw.jsx)(Md, {
          url: ww,
          cores: sw,
          sku: vw.sku,
          tooFewSold: ow
        })
      }
      return (0, Iw.jsx)(td, {
        ...vw,
        upgrading: {
          from: Ww,
          cores: sw
        },
        heldPlan: null,
        tooFewSold: vw.noPlan
      })
    }

    function Md(ww) {
      let {
        url: dw,
        cores: xw,
        sku: sw,
        tooFewSold: Kw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), {
        plans: vw,
        loadFailed: Ww,
        retry: Sw
      } = (0, Hd.e)(Ow.b, {
        inPopup: !0
      });
      return Ww ? (0, Iw.jsx)(lw, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Sw
      }) : null === vw ? (0, Iw.jsx)(kw, {}) : null === (0, Cd.r)(vw, xw) ? Kw : (0, Iw.jsx)(Mw.Y, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: sw
        },
        onClick: () => {
          (0, md.g)(dw).catch((() => {}))
        },
        children: ow("memberCores:changePlanInStore", {
          store: Sd.s.appStore
        })
      })
    }
    var nd = xw(10682);
    const Vd = {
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

    function Id(ww) {
      let {
        shortfall: dw,
        plural: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Hw.I)(), ow = Vd.freeFrom[xw];
      return (0, Iw.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: sw(ow, {
          memberships: (0, vd.d)(Kw.code, ow, dw.toEnd),
          date: (0, sd.b)(Kw.code, ow, dw.until)
        })
      })
    }

    function Nd(ww) {
      let {
        shortfall: dw,
        price: xw,
        item: sw,
        sku: Kw,
        onOpenMemberCores: ow,
        onPaid: vw,
        onLogIn: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Hw.I)(), Sw = (0, Cw.useMemberCorePlansSold)(), bw = 1 === dw.shortBy ? "one" : "other", mw = Vd["ownTooFew" === dw.kind ? "more" : "free"][bw], Dw = (0, Iw.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Ww(mw, {
          count: dw.shortBy
        })
      }), Yw = (0, Iw.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Ww("creatorPurchase:coresNotSoldHere")
      }), tw = Sw && (0, nd.e)(dw), nw = ww => (0, Iw.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Ww("creatorPurchase:noPlanGivesCores", {
          cores: String(ww)
        })
      }), Vw = (0, Iw.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Ww("creatorPurchase:coresRanOutHint")
      }), Nw = Sw && dw.upgradeTo <= Kd.y[Kd.y.length - 1], Pw = (0, Iw.jsx)(Mw.Y, {
        className: "CreatorPurchaseMemberCores",
        href: od.g,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: Kw
        },
        onClick: ow,
        children: Ww("memberCores:title")
      }), yw = Sw && "ownTooFew" === dw.kind && !tw, Ew = (0, Iw.jsxs)(Iw.Fragment, {
        children: [(0, Iw.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Ww("creatorPurchase:planCantGrow")
        }), Pw]
      }), fw = (0, Iw.jsxs)(Iw.Fragment, {
        children: ["locked" === dw.kind && (0, Iw.jsx)(Id, {
          shortfall: dw,
          plural: bw
        }), "freeable" === dw.kind && (0, Iw.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Ww(Vd.freeHint[bw])
        })]
      });
      return (0, nd.i)(dw, Sw) ? (0, Iw.jsx)(td, {
        item: sw,
        coresNeeded: xw,
        sku: Kw,
        upgrading: null,
        heldPlan: (0, Iw.jsxs)(Iw.Fragment, {
          children: [Dw, Vw, Pw]
        }),
        noPlan: (0, Iw.jsxs)(Iw.Fragment, {
          children: [Dw, Yw]
        }),
        tooFewSold: (0, Iw.jsxs)(Iw.Fragment, {
          children: [Dw, nw(xw)]
        }),
        onPaid: vw,
        onLogIn: Ow
      }) : (0, Iw.jsxs)(Iw.Fragment, {
        children: [Dw, "ownTooFew" === dw.kind && !Sw && Yw, !Nw && fw, tw && Vw, ("freeable" === dw.kind || "locked" === dw.kind || tw || yw && !Nw) && Pw, Nw && (0, Iw.jsx)(cd, {
          cores: dw.upgradeTo,
          item: sw,
          coresNeeded: xw,
          sku: Kw,
          noPlan: yw ? Ew : fw,
          appStorePlanChange: !tw,
          tooFewSold: (0, Iw.jsxs)(Iw.Fragment, {
            children: [nw(dw.upgradeTo), yw && Pw, !yw && fw]
          }),
          onPaid: vw,
          onLogIn: Ow
        })]
      })
    }
    const Pd = {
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
      yd = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Ed = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function fd() {
      return wd.d.refetchWhileShown()
    }

    function Jd(ww) {
      let {
        price: dw,
        item: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Hw.I)(), ow = (0, xd.c)(6e4), vw = 1 === dw ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, Iw.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: sw(vw, {
          count: dw,
          item: xw,
          date: (0, sd.b)(Kw.code, vw, ow + gw.h)
        })
      })
    }

    function pd(ww) {
      const {
        t: dw
      } = (0, Hw.I)(), {
        prompt: xw
      } = ww;
      return xw.isHeld ? (0, Iw.jsx)(Td, {
        prompt: xw,
        title: dw("creatorPurchase:titleMember", {
          item: xw.name
        }),
        children: (0, Iw.jsx)(Mw.m, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: ww.onClose,
          children: dw("creatorPurchase:ok")
        })
      }) : xw.isTest || gw.i ? (0, Iw.jsx)(Ud, {
        ...ww
      }) : (0, Iw.jsx)(Td, {
        prompt: xw,
        title: dw("creatorPurchase:titleJoin", {
          item: xw.name
        }),
        children: (0, Iw.jsx)(Qw, {
          ending: Ed,
          item: xw.name
        })
      })
    }

    function Td(ww) {
      let {
        prompt: dw,
        title: xw,
        children: sw
      } = ww;
      return (0, Iw.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Iw.jsx)(jw, {
          title: xw,
          aside: null
        }), (0, Iw.jsx)(uw, {
          prompt: dw,
          price: !1
        }), sw]
      })
    }

    function Ud(ww) {
      var dw, xw;
      let {
        prompt: sw,
        buy: Kw,
        onOpenMemberCores: ow,
        onLogIn: vw
      } = ww;
      const {
        t: Ow
      } = (0, Hw.I)(), Ww = (0, dd.h)(wd.d, !1), {
        reading: Sw,
        read: Cw
      } = Fw(wd.d, {
        skip: sw.isTest,
        watch: fd
      }), bw = (0, Dw.useCallback)((() => {
        Cw()
      }), [Cw]), {
        step: Yw,
        purchase: tw,
        onPaid: Mw
      } = Gw({
        prompt: sw,
        buy: Kw,
        store: wd.d,
        data: Ww.data,
        spendable: ww => ww.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Pd,
        gaveUp: yd,
        onShort: bw
      }), nw = Sw || Ww.failed ? null : Ww.data, Vw = null === nw && !sw.isTest, Nw = sw.isTest || null === nw ? null : (0, nd.d)(nw, sw.price, Date.now()), yw = "choose" === Yw.kind && Vw && Ww.failed && !Sw, Ew = sw.name, fw = sw.isTest || Ww.failed && !Sw || "ended" === Yw.kind ? 0 : null !== (dw = null === (xw = Ww.data) || void 0 === xw ? void 0 : xw.freeCores) && void 0 !== dw ? dw : 0, Jw = "choose" === Yw.kind && null === Nw && !yw, pw = ("choose" === Yw.kind || "awaiting" === Yw.kind) && !Jw;
      return (0, Iw.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Iw.jsx)(jw, {
          title: Ow("creatorPurchase:titleJoin", {
            item: Ew
          }),
          aside: fw > 0 && (0, Iw.jsx)(mw.e, {
            amount: fw,
            className: "CreatorPurchaseBalance"
          })
        }), (0, Iw.jsx)(uw, {
          prompt: sw,
          price: pw && (0, Iw.jsx)(mw.e, {
            amount: sw.price,
            className: "CreatorPurchasePrice"
          })
        }), sw.isTest && (0, Iw.jsx)(hw, {
          kind: "membership"
        }), yw && (0, Iw.jsx)(lw, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            Cw()
          }
        }), "choose" === Yw.kind && null !== Nw && (0, Iw.jsx)(Nd, {
          shortfall: Nw,
          price: sw.price,
          item: Ew,
          sku: sw.sku,
          onOpenMemberCores: ow,
          onPaid: Mw,
          onLogIn: vw
        }), Jw && (0, Iw.jsxs)(Iw.Fragment, {
          children: [!sw.isTest && (0, Iw.jsx)(Jd, {
            price: sw.price,
            item: Ew
          }), (0, Iw.jsx)(Pw, {
            disabled: Vw,
            loading: Vw,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: sw.sku
            },
            onBuy: tw,
            children: (0, Iw.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [Ow("creatorPurchase:join"), (0, Iw.jsx)("span", {
                children: "\xb7"
              }), (0, Iw.jsx)(mw.e, {
                amount: sw.price
              })]
            })
          }, Vw ? "awaitingCores" : "ready")]
        }), ("awaiting" === Yw.kind || "buying" === Yw.kind) && (0, Iw.jsx)(rw, {
          hint: "awaiting" === Yw.kind ? Ow("creatorPurchase:awaitingCores") : Ow("creatorPurchase:joining", {
            item: Ew
          }),
          label: Ow("creatorPurchase:join")
        }), "ended" === Yw.kind && (0, Iw.jsx)(Qw, {
          ending: Yw.ending,
          item: Ew
        })]
      })
    }
    const Ad = 600,
      jd = [{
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

    function hd(ww) {
      let {
        prompt: dw,
        gate: xw,
        close: sw
      } = ww;
      const {
        t: Kw
      } = (0, Hw.I)(), {
        wrapperProps: ow
      } = Vw(xw);
      return (0, Iw.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Ad}ms`
        },
        children: [(0, Iw.jsx)(jw, {
          title: Kw("creatorPurchase:got", {
            item: dw.name
          }),
          aside: dw.isTest && (0, Iw.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: Kw("creatorPurchase:testBadge")
          })
        }), (0, Iw.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, Iw.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, Iw.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, Iw.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: jd.map(((ww, dw) => {
                let {
                  angle: xw,
                  reach: sw,
                  delayMs: Kw,
                  colour: ow,
                  size: vw,
                  spin: Ow
                } = ww;
                const Ww = xw * Math.PI / 180;
                return (0, Iw.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${ow}`,
                  style: {
                    "--x": Math.cos(Ww) * sw,
                    "--y": Math.sin(Ww) * sw,
                    "--angle": `${xw}deg`,
                    "--delay": `${Kw}ms`,
                    "--size": vw,
                    "--spin": `${Ow}deg`
                  }
                }, dw)
              }))
            }), (0, Iw.jsx)(qw, {
              icon: dw.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, Iw.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== dw.description && (0, Iw.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: dw.description
            }), (0, Iw.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...ow,
              children: (0, Iw.jsx)(Mw.m, {
                padDefaultFocus: !0,
                onClick: () => {
                  xw.takeClick() && sw()
                },
                children: Kw("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function qd(ww) {
      const {
        prompt: dw
      } = ww;
      let xw = !1,
        sw = !1,
        Kw = () => {},
        Cw = null;
      const Hw = () => {
          Cw ??= function(ww) {
            const dw = new nw(Ad, (() => performance.now())),
              xw = ow.NotificationProvider.showCustomPopup({
                body: xw => (0, Iw.jsx)(hd, {
                  prompt: ww,
                  gate: dw,
                  close: xw
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  dw.isReady() && xw.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return xw.tearDownNotification
          }(dw)
        },
        bw = () => {
          sw || Kw()
        };

      function mw(ww) {
        return async dw => {
          sw = !0;
          try {
            const sw = await ww(dw);
            return "purchased" === sw && (xw = !0, Hw(), Kw()), sw
          } finally {
            sw = !1
          }
        }
      }
      const Dw = ow.NotificationProvider.showCustomPopup({
        body: dw => {
          Kw = dw;
          const xw = () => {
            dw(), (0, Ow.b)()
          };
          return "membership" === ww.kind ? (0, Iw.jsx)(pd, {
            prompt: ww.prompt,
            buy: mw(ww.buy),
            onOpenMemberCores: () => {
              dw(), (0, Sw.d)(ww.prompt)
            },
            onLogIn: xw,
            onClose: dw
          }) : (0, Iw.jsx)(Lw, {
            prompt: ww.prompt,
            buy: mw(ww.buy),
            onLogIn: xw,
            onOpenStore: () => {
              dw(), (0, Ww.t)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: bw,
        onExitButton: bw,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: Dw.getResult().then((() => (xw || dw.isHeld || (0, vw.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: dw.sku
        }), xw ? "purchased" : "declined"))),
        showSuccess: Hw,
        close: () => {
          var ww;
          Dw.tearDownNotification(), null === (ww = Cw) || void 0 === ww || ww()
        }
      }
    }
    const ud = 24e4;
    let rd = null;

    function ld(ww, dw) {
      const xw = ww.waitingBuy;
      ww.waitingBuy = null, null === xw || void 0 === xw || xw.settle(dw)
    }

    function kd(ww, dw) {
      sw.gameBridge.send("answerCreatorPurchase", {
        gO: ww,
        accepted: !0,
        wW: dw
      })
    }

    function Qd(ww) {
      sw.gameBridge.send("answerCreatorPurchase", {
        gO: ww,
        accepted: !1,
        wW: 0
      })
    }

    function Rd(ww) {
      return "notEnoughCores" === ww || "alreadyMember" === ww ? (console.warn(`Creator purchase: a product prompt got the membership state ${ww}`), "failed") : ww
    }

    function zd(ww) {
      return "notEnough" === ww ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : ww
    }

    function ed(ww, dw) {
      const xw = {
          sku: ww.cpSku,
          name: ww.cpName,
          description: ww.cpDescription,
          icon: ww.cpIcon,
          price: ww.cpPrice,
          gameName: ww.cpGameName,
          isTest: ww.cpIsTest,
          isHeld: ww.cpIsHeld
        },
        sw = ww => xw => function(ww, dw, xw) {
          return new Promise((sw => {
            const Kw = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${ww.gO}`), ld(ww, "failed")
            }), ud);
            ww.waitingBuy = {
              wW: dw,
              settle: ww => {
                clearTimeout(Kw), sw(xw(ww))
              }
            }, kd(ww.gO, dw)
          }))
        }(dw, xw, ww);
      return "product" === ww.cpProductKind ? {
        kind: "product",
        prompt: xw,
        buy: sw(Rd)
      } : {
        kind: "membership",
        prompt: xw,
        buy: sw(zd)
      }
    }

    function Gd(ww) {
      const dw = ww;
      "prompt" === dw.cpMsg ? function(ww) {
        var dw;
        if ((null === (dw = rd) || void 0 === dw ? void 0 : dw.gO) === ww.cpPromptId) return void(rd.declined ? Qd(rd.gO) : null !== rd.waitingBuy && kd(rd.gO, rd.waitingBuy.wW));
        const xw = {
            gO: ww.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          sw = qd(ed(ww, xw));
        xw.close = sw.close, xw.showSuccess = sw.showSuccess, rd = xw, (0, Kw.b)((() => {
          xw.ended = !0, sw.close(), ld(xw, "failed"), rd === xw && (rd = null)
        })), sw.result.then((ww => {
          "declined" !== ww || xw.ended || (xw.declined = !0, Qd(xw.gO))
        }))
      }(dw) : "state" === dw.cpMsg ? function(ww) {
        const {
          cpPromptId: dw,
          cpState: xw
        } = ww, sw = rd, Kw = "notEnough" === xw || "notEnoughCores" === xw;
        (null === sw || void 0 === sw ? void 0 : sw.gO) !== dw || sw.ended || Kw && null === sw.waitingBuy || (Kw || (sw.ended = !0), "closed" === xw || null === sw.waitingBuy ? sw.close() : "purchased" === xw && sw.showSuccess(), ld(sw, "closed" === xw ? "failed" : xw))
      }(dw) : console.warn("Creator purchase: unknown game message", ww)
    }
  },
  10682: (ww, dw, xw) => {
    function sw(ww, dw) {
      return ww.active.reduce(((ww, dw) => ww + dw.cores), dw)
    }

    function Kw(ww, dw, xw) {
      const Kw = dw - ww.freeCores;
      if (Kw <= 0) return null;
      const ow = sw(ww, dw);
      if (ww.ownedCores < dw) return {
        shortBy: Kw,
        kind: "ownTooFew",
        owned: ww.ownedCores,
        delegated: ow - dw,
        upgradeTo: ow
      };
      const vw = ow - ww.ownedCores;
      let Ow = 0;
      const Ww = [],
        Sw = [];
      for (const sw of ww.active) sw.unlocked || sw.lockedUntil <= xw ? (Ow += sw.cores, Ww.push(sw)) : Sw.push(sw);
      if (Ow >= vw) return {
        shortBy: Kw,
        kind: "freeable",
        upgradeTo: ow
      };
      Sw.sort(((ww, dw) => ww.lockedUntil - dw.lockedUntil));
      let Cw = xw;
      for (const sw of Sw) {
        if (Ow >= vw && sw.lockedUntil > Cw) break;
        Cw = sw.lockedUntil, Ww.push(sw), Ow += sw.cores
      }
      Ww.sort(((ww, dw) => dw.cores - ww.cores));
      const Hw = [];
      let bw = 0,
        mw = 0;
      for (const [sw, tw] of Ww.entries()) {
        if (bw >= vw) break;
        Hw.push(tw), bw += tw.cores, mw = sw
      }
      const Dw = Hw[Hw.length - 1],
        Yw = Ww.findLast(((ww, dw) => dw > mw && bw - Dw.cores + ww.cores >= vw));
      return void 0 !== Yw && (Hw[Hw.length - 1] = Yw), {
        shortBy: Kw,
        kind: "locked",
        until: Cw,
        toEnd: Hw,
        upgradeTo: ow
      }
    }

    function ow(ww, dw) {
      return dw && "ownTooFew" === (null === ww || void 0 === ww ? void 0 : ww.kind) && 0 === ww.owned && 0 === ww.delegated
    }

    function vw(ww) {
      return "ownTooFew" === ww.kind && 0 === ww.owned && ww.delegated > 0
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => vw,
      h: () => sw,
      i: () => ow
    })
  },
  39986: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(66);
    const Kw = 2e3,
      ow = 10;

    function vw(ww) {
      let {
        waiting: dw,
        store: xw,
        data: vw,
        arrived: Ow,
        onArrived: Ww,
        onGaveUp: Sw
      } = ww;
      const Cw = (0, sw.useRef)({
        arrived: Ow,
        onArrived: Ww,
        onGaveUp: Sw
      });
      Cw.current = {
        arrived: Ow,
        onArrived: Ww,
        onGaveUp: Sw
      }, (0, sw.useEffect)((() => {
        dw && Cw.current.arrived(vw) && Cw.current.onArrived()
      }), [dw, vw]), (0, sw.useEffect)((() => {
        if (!dw) return;
        let ww, sw = !1,
          vw = 0;
        const Ow = () => {
            ww = setTimeout((() => {
              Ww()
            }), Kw)
          },
          Ww = async () => {
            vw++, await xw.refresh(), sw || Cw.current.arrived(xw.getState().data) || (vw >= ow ? Cw.current.onGaveUp() : Ow())
          };
        return Ow(), () => {
          sw = !0, clearTimeout(ww)
        }
      }), [dw, xw])
    }
  },
  10691: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(1567);

    function Kw(ww, dw, xw) {
      return (0, sw.h)(ww, dw, function(ww) {
        return 6e4 * Math.ceil(ww / 6e4)
      }(xw), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10707: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(1567);

    function Kw(ww, dw, xw) {
      const Kw = (0, sw.t)(ww, dw),
        ow = xw.map((ww => {
          let {
            membershipName: dw,
            game: xw
          } = ww;
          return null === xw ? dw : (0, sw.D)(Kw, "memberCores:membershipInGame", {
            membership: dw,
            game: xw.name
          })
        }));
      return new Intl.ListFormat(Kw, {
        type: "conjunction"
      }).format(ow)
    }
  },
  10636: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      f: () => bw,
      h: () => Hw
    });
    var sw = xw(66),
      Kw = xw(3426),
      ow = xw(2100),
      vw = xw(2314),
      Ow = xw(1473),
      Ww = xw(1481);
    class Sw extends Kw.b {
      constructor() {
        super("MemberCore delegations", ((ww, dw) => ow.d.makeSocialApiRequest("/social/membercores/mine", ww, {}, {
          retries: dw ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(vw.c, "memberships")
      }
      async end(ww) {
        const dw = {
            delegationId: ww
          },
          xw = await this.send("/social/membercores/end", dw);
        return "ended" === xw.outcome && this.refresh(), xw
      }
      async endLockNow(ww) {
        const dw = {
          delegationId: ww
        };
        await this.send("/social/membercores/end-lock-now", dw), this.refresh()
      }
      async send(ww, dw) {
        return await ow.d.makeSocialApiRequest(ww, await Ww.userContextManager.getCurrentUserContext(), dw, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Cw = new Sw;

    function Hw() {
      const {
        userContext: ww
      } = (0, Ow.b)();
      (0, sw.useEffect)((() => Cw.refetchWhileShown()), []);
      const dw = (0, Kw.h)(Cw, !0);
      return dw.accountId === ww.whamm ? dw : {
        ...dw,
        data: null
      }
    }

    function bw(ww, dw) {
      return null !== ww && 0 === ww.ownedCores && dw.loaded && null === dw.subscription
    }
  },
  10642: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      f: () => Sw,
      i: () => vw,
      m: () => Cw,
      n: () => Ow,
      r: () => ow
    });
    var sw = xw(2945),
      Kw = xw(10651);

    function ow(ww, dw) {
      var xw;
      return null !== (xw = ww.find((ww => ww.cores >= dw))) && void 0 !== xw ? xw : null
    }

    function vw(ww) {
      return ww.flatMap((ww => {
        const dw = (0, sw.G)(ww.productId);
        return null === dw ? (console.warn(`Billing: the MemberCores placement sells ${ww.productId}, which is no MemberCore plan`), []) : [{
          cores: dw,
          pkg: ww
        }]
      })).sort(((ww, dw) => ww.cores - dw.cores))
    }
    const Ow = {
      entitlementId: sw.C,
      placementId: sw.I
    };

    function Ww(ww) {
      return ww.flatMap((ww => {
        const dw = (0, sw.G)(ww);
        return null === dw ? (console.warn(`Billing: a MemberCore subscription can change to ${ww}, which is no MemberCore plan`), []) : [dw]
      }))
    }

    function Sw(ww, dw) {
      return ww.filter((ww => dw.includes(ww.cores)))
    }

    function Cw(ww, dw, xw) {
      if (null === ww) return new Map;
      let sw = [];
      return ww.date.renews ? null !== dw && (sw = (0, Kw.d)(xw, dw)) : sw = xw, new Map(sw.map((dw => {
        let {
          delegationId: xw
        } = dw;
        return [xw, ww.date.at]
      })))
    }
  },
  10660: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      h: () => mw,
      l: () => bw
    });
    var sw = xw(66),
      Kw = xw(2945),
      ow = xw(5791),
      vw = xw(2911),
      Ow = xw(10636),
      Ww = xw(10642),
      Sw = xw(6034);

    function Cw(ww) {
      return null !== ww && ww.info.store === (0, vw.getBillingStore)()
    }

    function Hw(ww) {
      return (0, sw.useMemo)((() => null === ww ? [] : (0, Ww.d)(ww)), [ww])
    }

    function bw(ww) {
      let {
        subscription: dw,
        reload: xw
      } = ww;
      const sw = Hw(Cw(dw) && (0, vw.storeChangesPlansHere)() ? dw.actions.changeTo : null);
      return null === dw || 0 === sw.length ? null : {
        subscription: dw,
        levels: sw,
        reload: xw
      }
    }

    function mw(ww) {
      let {
        subscription: dw
      } = ww;
      const xw = Cw(dw),
        sw = Hw(xw ? dw.actions.changeAtRenewalTo : null),
        ow = xw ? dw.info.pendingProductId : null,
        vw = null === ow ? null : (0, Kw.G)(ow);
      return null === dw || 0 === sw.length && null === vw ? null : {
        subscription: dw,
        levels: sw,
        movingTo: vw
      }
    }
    const Dw = {
      placementId: Kw.I,
      plan: {
        item: Kw.I
      },
      loadPreview: null
    };

    function Yw(ww) {
      let {
        inPopup: dw = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xw = (0, vw.useMemberCorePlansSold)(),
        {
          offer: Cw,
          purchaseUnderWay: Hw,
          notice: bw,
          subscribeHeld: mw,
          mountedRef: Yw,
          checkOut: tw,
          retry: Mw
        } = (0, Sw.f)(Dw, ww),
        [nw, Vw] = (0, sw.useState)(!1);
      let Iw = null;
      async function Nw(ww) {
        if (!(0, ow.f)() || dw) return !0;
        Vw(!0);
        const xw = await (0, ow.g)((0, Kw.E)(ww.cores), ww.pkg);
        return Yw.current && Vw(!1), xw && Yw.current
      }
      return xw && "unavailable" !== (null === Cw || void 0 === Cw ? void 0 : Cw.kind) ? "loaded" === (null === Cw || void 0 === Cw ? void 0 : Cw.kind) && (Iw = (0, Ww.i)(Cw.packages)) : Iw = [], {
        plans: Iw,
        loadFailed: xw && "loadFailed" === (null === Cw || void 0 === Cw ? void 0 : Cw.kind),
        retry: Mw,
        purchaseUnderWay: Hw || nw,
        subscribeHeld: mw,
        notice: bw,
        subscribePlan: async function(ww, dw) {
          if (!await Nw(ww)) return null;
          const xw = await tw(ww.pkg, dw);
          return "completed" === (null === xw || void 0 === xw ? void 0 : xw.kind) && Ow.d.refresh(), xw
        },
        changePlan: async function(ww, dw, xw) {
          if (!await Nw(dw)) return null;
          const sw = await tw(dw.pkg, xw, ww.subscription.key);
          return "completed" === (null === sw || void 0 === sw ? void 0 : sw.kind) && (Ow.d.refresh(), Yw.current && ww.reload()), sw
        }
      }
    }
  },
  10668: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Mw,
      i: () => nw
    });
    var sw = xw(66),
      Kw = xw(5518),
      ow = xw(5516),
      vw = xw(149),
      Ow = xw(1473),
      Ww = xw(2314),
      Sw = xw(2911),
      Cw = xw(5567),
      Hw = xw(5824),
      bw = xw(5829),
      mw = xw(5807),
      Dw = xw(5493),
      Yw = xw(5499);

    function tw(ww, dw) {
      let {
        customerInfo: xw
      } = ww;
      const sw = (0, vw.e)(xw.entitlements, dw);
      if (void 0 !== sw) return Object.entries(xw.subscriptions).find((ww => {
        let [, dw] = ww;
        return dw.productId === sw.productId && dw.store === sw.store && !(0, Kw.j)(dw.status)
      }))
    }

    function Mw(ww) {
      var dw;
      return null !== (dw = ww.pendingProductId) && void 0 !== dw ? dw : ww.productId
    }

    function nw(ww, dw) {
      var xw;
      const {
        userContext: Kw
      } = (0, Ow.b)(), nw = (0, Sw.usePurchasesAllowed)(), Vw = dw && nw, Iw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.placementId) && void 0 !== xw ? xw : null, Nw = (0, sw.useRef)(ww);
      Nw.current = ww;
      const [Pw, yw] = (0, sw.useState)(null), [Ew, fw] = (0, sw.useState)(!1), [Jw, pw] = (0, sw.useState)(!1), [Tw, Uw] = (0, sw.useState)(null), [iw, aw] = (0, sw.useState)(0);
      (0, sw.useEffect)((() => {
        if (!Vw) return;
        let ww = !1;
        const dw = () => {
          (async function(ww) {
            var dw, xw;
            const [sw, Kw] = await Promise.all([(0, Yw.getBillingClient)().getSubscriptions(), null === ww ? [] : (0, Dw.e)(ww.placementId)]), ow = void 0 === (null === ww || void 0 === ww ? void 0 : ww.renewalPlacementIdOf) ? void 0 : tw(sw, ww.entitlementId), vw = void 0 === ow ? null : null !== (dw = null === ww || void 0 === ww || null === (xw = ww.renewalPlacementIdOf) || void 0 === xw ? void 0 : xw.call(ww, Mw(ow[1]))) && void 0 !== dw ? dw : null;
            return [sw, null === vw ? Kw : await (0, Dw.e)(vw)]
          })(Nw.current).then((dw => {
            let [xw, sw] = dw;
            ww || (yw({
              for: Kw,
              answer: xw,
              packages: sw
            }), fw(!1))
          }), (dw => {
            console.error("Billing: loading the player's subscriptions failed:", dw), ww || fw(!0)
          }))
        };
        dw();
        const xw = Ww.c.addRefetchListener("billing", dw);
        return () => {
          ww = !0, xw()
        }
      }), [Vw, Kw, Iw, iw]);
      const Aw = Vw && null !== ww && null !== Pw && Pw.for === Kw,
        jw = Aw ? function(ww, dw, xw, sw) {
          var Kw, Ow;
          const Ww = (0, mw.c)(ww.customerInfo, dw, sw),
            Cw = null === Ww ? void 0 : tw(ww, dw);
          if (null === Ww || void 0 === Cw) return null;
          const [bw, Dw] = Cw, Yw = (0, Sw.getBillingStore)(), nw = (0, Sw.getBillingSurface)(), Vw = Mw(Dw), Iw = Dw.store === Yw && null !== (Kw = xw.find((ww => ww.productId === Vw))) && void 0 !== Kw ? Kw : null;
          return {
            key: bw,
            info: Dw,
            actions: (0, Hw.q)(null !== (Ow = (0, vw.e)(ww.actions, bw)) && void 0 !== Ow ? Ow : ow.p, Dw, nw),
            date: Ww,
            pkg: Iw,
            storePage: (0, Hw.m)(Dw, nw)
          }
        }(Pw.answer, ww.entitlementId, Pw.packages, Date.now()) : null;
      const hw = Vw && null !== ww && Ew;
      return {
        subscription: jw,
        loaded: Aw,
        loading: Vw && null !== ww && !Aw && !hw,
        loadFailed: hw,
        busy: Jw,
        errorKey: Tw,
        change: async function(ww, dw) {
          if (null === jw || Jw || (0, bw.c)(Kw)) return !1;
          if (void 0 !== dw && !await dw()) return !1;
          pw(!0), Uw(null);
          try {
            const dw = await
            function(ww, dw) {
              const xw = (0, Yw.getBillingClient)();
              switch (dw) {
                case "cancel":
                  return xw.cancelSubscription(ww);
                case "resume":
                  return xw.resumeSubscription(ww);
                default:
                  return xw.changeSubscriptionAtRenewal(ww, dw.changeAtRenewalTo)
              }
            }(jw.key, ww);
            return yw((ww => null === ww ? null : {
              ...ww,
              for: Kw,
              answer: dw
            })), (0, Cw.e)(), !1
          } catch (xw) {
            return (0, bw.j)(xw, Uw), !0
          } finally {
            pw(!1)
          }
        },
        openManagePage: async function() {
          if (null !== jw && !Jw && !(0, bw.c)(Kw)) {
            pw(!0), Uw(null);
            try {
              await (0, bw.g)(jw.key)
            } catch (ww) {
              (0, bw.j)(ww, Uw)
            } finally {
              pw(!1)
            }
          }
        },
        reload: function() {
          fw(!1), aw((ww => ww + 1))
        }
      }
    }
  },
  10384: (ww, dw, xw) => {
    function sw(ww) {
      let dw = ow[ww];
      const xw = ww.split(" ");
      if (xw.splice(xw.length - 2, 2), xw.length > 0) {
        const ww = xw.join(" "),
          sw = Kw[ww];
        sw && (dw = sw)
      }
      return dw
    }
    xw.d(dw, {
      e: () => ow,
      h: () => sw
    });
    const Kw = {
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
      ow = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
  10369: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      i: () => Mw,
      k: () => Dw,
      o: () => Hw,
      p: () => bw
    });
    var sw = xw(10376),
      Kw = xw(10386),
      ow = xw(10384),
      vw = xw(149);
    const Ow = new Set(["Air", "Unloaded", "temp"]),
      Ww = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Sw = new Set(sw.d);

    function Cw(ww) {
      var dw;
      return !Ow.has(ww) && !Ww.test(ww) && (null === (dw = (0, vw.e)(Kw.g, ww)) || void 0 === dw ? void 0 : dw.name) === ww
    }

    function Hw(ww) {
      return Sw.has(ww)
    }

    function bw(ww) {
      return Cw(ww) || Hw(ww)
    }
    const mw = ["SuperGem", "MemberCore"];

    function Dw(ww) {
      return mw.includes(ww)
    }
    let Yw = null;

    function tw() {
      return null === Yw && (Kw.d.finish(), Yw = Object.keys(Kw.g).filter(Cw).sort(((ww, dw) => Number(void 0 === Kw.g[ww].type) - Number(void 0 === Kw.g[dw].type)))), Yw
    }

    function Mw(ww) {
      var dw, xw;
      return ("GrayscaleArmour" === (null === (dw = (0, vw.e)(Kw.g, ww)) || void 0 === dw ? void 0 : dw.type) || Object.hasOwn(ow.e, ww)) && null !== (xw = (0, ow.h)(ww)) && void 0 !== xw ? xw : null
    }
  },
  10651: (ww, dw, xw) => {
    function sw(ww, dw) {
      let xw = function(ww) {
        let dw = 0;
        for (const {
            cores: xw
          }
          of ww) dw += xw;
        return dw
      }(ww);
      const sw = [],
        Kw = [...ww].sort(((ww, dw) => dw.startedAt - ww.startedAt));
      for (const ow of Kw) {
        if (xw <= dw) break;
        sw.push(ow), xw -= ow.cores
      }
      return sw
    }
    xw.d(dw, {
      d: () => sw
    })
  },
  10376: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => Kw
    });
    const sw = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Kw = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);