export const id = 176;
export const ids = [176];
export const modules = {
  54987: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      onCreatorPurchaseGameMessage: () => lr
    });
    var kt = Bt(2571),
      St = Bt(42338),
      Nt = Bt(1781),
      gt = Bt(1938),
      Lt = Bt(5057),
      Yt = Bt(3180),
      Dt = Bt(5817);
    Bt(4866);
    var dt = Bt(2662),
      xt = Bt(1452),
      nt = Bt(4825),
      Ut = Bt(4354),
      Mt = Bt(69),
      it = Bt(1313),
      Wt = Bt.n(it),
      ft = Bt(1902);
    class Kt {
      constructor(tt, rt) {
        this.delayMs = tt, this.now = rt, this.readyAt = null, this.pressStartedAt = null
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
        const tt = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === tt || tt >= this.readyAt)
      }
    }

    function Zt(tt) {
      const [rt, Bt] = (0, Mt.useState)(!1);
      return (0, Mt.useEffect)((() => {
        tt.open();
        const rt = setTimeout((() => {
          Bt(!0)
        }), tt.delayMs);
        return () => {
          clearTimeout(rt)
        }
      }), [tt]), {
        ready: rt,
        wrapperProps: {
          "data-pad-arming": rt ? void 0 : "",
          onPointerDownCapture: () => {
            tt.pressStarted()
          },
          onKeyDownCapture: rt => {
            if ("Enter" === rt.key || " " === rt.key) return rt.repeat || !tt.isReady() ? (rt.preventDefault(), void rt.stopPropagation()) : void tt.pressStarted()
          }
        }
      }
    }
    var Xt = Bt(1338);
    const Qt = 2100;

    function wt(tt) {
      let {
        disabled: rt = !1,
        loading: Bt = !1,
        onBuy: kt,
        analyticsClick: St,
        children: Nt
      } = tt;
      const [Lt] = (0, Mt.useState)((() => new Kt(Qt, (() => performance.now())))), {
        ready: Yt,
        wrapperProps: Dt
      } = Zt(Lt);
      return (0, Xt.jsxs)("div", {
        className: Wt()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Yt
        }),
        ...Dt,
        children: [(0, Xt.jsx)(ft.l, {
          disabled: rt,
          loading: Bt,
          padDefaultFocus: !0,
          onClick: () => {
            Lt.takeClick() && null === document.pointerLockElement && (St && (0, gt.reportAnalyticsClick)(St), kt())
          },
          children: Nt
        }), (0, Xt.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Qt}ms`
          }
        })]
      })
    }
    var ht = Bt(4898),
      Ot = Bt(5032),
      jt = Bt(5162),
      Pt = Bt(5187),
      ct = Bt(2939),
      bt = Bt(9982),
      mt = Bt(1577),
      yt = Bt(1815),
      Ft = Bt(2755),
      pt = Bt(1912);

    function st(tt) {
      let {
        title: rt,
        aside: Bt
      } = tt;
      return (0, Xt.jsxs)(mt.e, {
        className: "CreatorPurchaseHeader",
        children: [(0, Xt.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: rt
        }), Bt]
      })
    }

    function Ct(tt) {
      let {
        kind: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)();
      return (0, Xt.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, Xt.jsx)("div", {
          children: Bt("creatorPurchase:testFree")
        }), "membership" === rt && (0, Xt.jsx)("div", {
          children: Bt("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function Vt(tt) {
      let {
        icon: rt,
        className: Bt
      } = tt;
      return (0, Xt.jsxs)("div", {
        className: Bt,
        children: [(0, bt.i)(rt) && (0, Xt.jsx)(yt.b, {
          name: rt
        }), !(0, bt.i)(rt) && (0, Xt.jsx)(Ft.e, {
          itemName: rt,
          amount: 0
        })]
      })
    }

    function Tt(tt) {
      let {
        prompt: rt,
        price: Bt
      } = tt;
      return (0, Xt.jsxs)("div", {
        className: Wt()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Bt)
        }),
        children: [(0, Xt.jsx)(Vt, {
          icon: rt.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, Xt.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Xt.jsx)("b", {
            children: rt.name
          }), "" !== rt.description && (0, Xt.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: rt.description
          })]
        }), Bt]
      })
    }

    function ut(tt) {
      let {
        hint: rt,
        label: Bt
      } = tt;
      return (0, Xt.jsxs)(Xt.Fragment, {
        children: [(0, Xt.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rt
        }), (0, Xt.jsx)(ft.l, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Bt
        })]
      })
    }

    function Jt(tt) {
      let {
        messageKey: rt,
        onRetry: Bt
      } = tt;
      return (0, Xt.jsx)(Pt.g, {
        messageKey: rt,
        retry: Bt,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function At() {
      return (0, Xt.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, Xt.jsx)(pt.c, {})
      })
    }

    function qt(tt) {
      let {
        ending: {
          messageKey: rt,
          tone: Bt
        },
        item: kt
      } = tt;
      const {
        t: St
      } = (0, xt.B)();
      return (0, Xt.jsx)("div", {
        className: Wt()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Bt
        }),
        children: St(rt, {
          item: kt
        })
      })
    }

    function zt(tt) {
      var rt;
      let {
        shortBy: Bt,
        source: kt,
        onPaid: St,
        onLogIn: Nt,
        onOpenStore: gt
      } = tt;
      const {
        t: Lt
      } = (0, xt.B)(), {
        bundles: Yt,
        loadFailed: Dt,
        retry: dt,
        purchaseUnderWay: nt,
        notice: it,
        buyBundle: ft
      } = (0, ht.b)(Nt), [Kt, Zt] = (0, Mt.useState)(null);
      if (Dt) return (0, Xt.jsx)(Jt, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: dt
      });
      if (!Yt) return (0, Xt.jsx)(At, {});
      const {
        suggested: Qt,
        covers: bt
      } = (0, Ot.d)(Yt, Bt), mt = null !== (rt = Qt.find((tt => tt.sku === Kt))) && void 0 !== rt ? rt : Qt[0], yt = mt.amount - Bt, Ft = bt ? mt === Qt[0] ? "covers" : "upsell" : "short";
      return (0, Xt.jsxs)(Xt.Fragment, {
        children: [(0, Xt.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: Qt.map((tt => {
            const rt = tt === mt;
            return (0, Xt.jsxs)("button", {
              type: "button",
              className: Wt()("CreatorPurchaseBundle", {
                Selected: rt
              }),
              "aria-pressed": rt,
              disabled: nt,
              onClick: () => {
                Zt(tt.sku)
              },
              children: [(0, Xt.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, Xt.jsx)(Ut.h, {
                  amount: tt.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), bt && tt !== Qt[0] && (0, Xt.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: Lt("creatorPurchase:recommended")
                })]
              }), (0, Xt.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, jt.i)(tt.package)
              })]
            }, tt.sku)
          }))
        }), bt && yt > 0 && (0, Xt.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Lt("creatorPurchase:leftOver", {
            amount: yt.toLocaleString()
          })
        }), !bt && (0, Xt.jsx)(ct.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: gt,
          children: Lt("creatorPurchase:getMoreGems")
        }), (0, Xt.jsx)(Pt.d, {
          notice: it,
          className: "CreatorPurchaseNotice"
        }), (0, Xt.jsx)(wt, {
          loading: nt,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${mt.sku}:${Ft}`
          },
          onBuy: () => {
            !async function(tt) {
              const rt = await ft(tt, kt);
              bt && "completed" === rt.kind && St()
            }(mt)
          },
          children: Lt("general:buy")
        })]
      })
    }
    var lt = Bt(2976),
      ot = Bt(39438);

    function et(tt) {
      let {
        prompt: rt,
        buy: Bt,
        store: kt,
        data: St,
        spendable: Nt,
        shortOutcome: gt,
        endings: Lt,
        gaveUp: Yt,
        onShort: Dt
      } = tt;
      const dt = (0, lt.d)(),
        [xt, nt] = (0, Mt.useState)({
          kind: "choose"
        }),
        Ut = (0, Mt.useCallback)((() => {
          (async () => {
            let tt;
            nt({
              kind: "buying"
            });
            try {
              tt = await Bt(rt.price)
            } catch (St) {
              console.error("Creator purchase: sending failed", rt.sku, St), tt = "failed"
            }
            if ("purchased" !== tt) {
              if (dt.current) tt === gt ? (await Dt(), dt.current && nt({
                kind: "choose"
              })) : nt({
                kind: "ended",
                ending: Lt[tt]
              })
            } else rt.isTest || kt.refresh()
          })()
        }), [Bt, Lt, dt, Dt, rt.isTest, rt.price, rt.sku, gt, kt]);
      (0, ot.b)({
        waiting: "awaiting" === xt.kind,
        store: kt,
        data: St,
        arrived: tt => null !== tt && Nt(tt) >= rt.price,
        onArrived: Ut,
        onGaveUp: () => {
          nt({
            kind: "ended",
            ending: Yt
          })
        }
      });
      const it = (0, Mt.useCallback)((() => {
        nt((tt => "choose" === tt.kind ? {
          kind: "awaiting"
        } : tt))
      }), []);
      return {
        step: xt,
        purchase: Ut,
        onPaid: it
      }
    }

    function Ht(tt) {
      let {
        skip: rt = !1,
        watch: Bt
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const kt = (0, lt.d)(),
        [St, Nt] = (0, Mt.useState)(!rt),
        gt = (0, Mt.useCallback)((async () => {
          Nt(!0), await tt.refresh(), kt.current && Nt(!1)
        }), [kt, tt]);
      return (0, Mt.useEffect)((() => {
        rt || gt()
      }), [gt, rt]), (0, Mt.useEffect)((() => rt || null === Bt || void 0 === Bt ? void 0 : Bt()), [rt, Bt]), {
        reading: St,
        read: gt
      }
    }
    const vt = {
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
      It = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Gt() {
      return nt.premiumCurrencyWalletStore.refresh()
    }

    function Rt(tt) {
      var rt, Bt;
      let {
        prompt: kt,
        buy: St,
        onLogIn: Nt,
        onOpenStore: gt
      } = tt;
      const {
        t: Lt
      } = (0, xt.B)(), Yt = (0, dt.usePurchasesAllowed)(), Dt = (0, nt.usePremiumCurrencyWalletState)(), Mt = null !== (rt = null === (Bt = Dt.data) || void 0 === Bt ? void 0 : Bt.balance) && void 0 !== rt ? rt : null, it = Ht(nt.premiumCurrencyWalletStore, {
        skip: kt.isTest
      }), {
        step: Wt,
        purchase: ft,
        onPaid: Kt
      } = et({
        prompt: kt,
        buy: St,
        store: nt.premiumCurrencyWalletStore,
        data: Dt.data,
        spendable: tt => tt.balance,
        shortOutcome: "notEnough",
        endings: vt,
        gaveUp: It,
        onShort: Gt
      }), Zt = kt.isTest || null === Mt ? 0 : kt.price - Mt, Qt = null === Mt && !kt.isTest, ht = "choose" === Wt.kind && Qt && Dt.failed && !it.reading, Ot = kt.name, jt = "choose" === Wt.kind && Zt <= 0 && !ht, Pt = ("choose" === Wt.kind || "awaiting" === Wt.kind) && !jt;
      return (0, Xt.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Xt.jsx)(st, {
          title: Lt("creatorPurchase:title", {
            item: Ot
          }),
          aside: !kt.isTest && !ht && (0, Xt.jsx)(Ut.h, {
            amount: Mt,
            className: "CreatorPurchaseBalance",
            children: (0, Xt.jsx)("span", {
              children: Lt("creatorPurchase:owned")
            })
          })
        }), (0, Xt.jsx)(Tt, {
          prompt: kt,
          price: Pt && (0, Xt.jsx)(Ut.h, {
            amount: kt.price,
            className: "CreatorPurchasePrice"
          })
        }), kt.isTest && (0, Xt.jsx)(Ct, {
          kind: "product"
        }), ht && (0, Xt.jsx)(Jt, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            it.read()
          }
        }), "choose" === Wt.kind && Zt > 0 && (0, Xt.jsxs)(Xt.Fragment, {
          children: [(0, Xt.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: Lt("creatorPurchase:shortBy", {
              amount: Zt.toLocaleString()
            })
          }), Yt && (0, Xt.jsx)(zt, {
            shortBy: Zt,
            source: (ct = kt.sku, `creatorProduct:${ct}`),
            onPaid: Kt,
            onLogIn: Nt,
            onOpenStore: gt
          })]
        }), jt && (0, Xt.jsx)(wt, {
          disabled: Qt,
          loading: Qt,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: kt.sku
          },
          onBuy: ft,
          children: (0, Xt.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [Lt("general:buy"), (0, Xt.jsx)("span", {
              children: "\xb7"
            }), (0, Xt.jsx)(Ut.h, {
              amount: kt.price
            })]
          })
        }, Qt ? "awaitingBalance" : "ready"), ("awaiting" === Wt.kind || "buying" === Wt.kind) && (0, Xt.jsx)(ut, {
          hint: "awaiting" === Wt.kind ? Lt("creatorPurchase:awaitingGems") : Lt("creatorPurchase:buying", {
            item: Ot
          }),
          label: Lt("general:buy")
        }), "ended" === Wt.kind && (0, Xt.jsx)(qt, {
          ending: Wt.ending,
          item: Ot
        })]
      });
      var ct
    }
    var Et = Bt(2698),
      tr = Bt(10262),
      rr = Bt(4833),
      Br = Bt(5882),
      kr = Bt(10321),
      Sr = Bt(2706),
      Nr = Bt(3140),
      gr = Bt(10340),
      Lr = Bt(155),
      Yr = Bt(5237),
      Dr = Bt(5265),
      dr = Bt(10264),
      xr = Bt(10280),
      nr = Bt(10287),
      Ur = Bt(4310),
      Mr = Bt(5509),
      ir = Bt(5229);

    function Wr(tt) {
      let {
        item: rt,
        coresNeeded: Bt,
        sku: kt,
        upgrading: St,
        heldPlan: Nt,
        noPlan: gt,
        tooFewSold: Lt,
        onPaid: Yt,
        onLogIn: Dt
      } = tt;
      const {
        t: dt
      } = (0, xt.B)(), {
        plans: nt,
        loadFailed: Ut,
        retry: Mt,
        purchaseUnderWay: it,
        subscribeHeld: Wt,
        notice: ft,
        subscribePlan: Kt,
        changePlan: Zt
      } = (0, xr.d)(Dt, {
        inPopup: !0
      }), Qt = (0, nr.f)(dr.l, null !== Nt), ht = null !== Qt.subscription && Qt.subscription.info.currentPeriodEnd <= Date.now();
      if (Ut) return (0, Xt.jsx)(Jt, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Mt
      });
      if (null === nt || Qt.loading) return (0, Xt.jsx)(At, {});
      if (null !== Nt && ht) return Nt;
      const Ot = null === St ? (0, dr.o)(nt, Bt) : (0, dr.o)((0, dr.f)(nt, St.from.levels), St.cores);
      if (null === Ot) return 0 === nt.length ? gt : Lt;
      const jt = (0, Yr.f)(dt, Ot.pkg, "long"),
        ct = 1 === Bt;
      let bt = "creatorPurchase:planNeedsBigger";
      return Ot.cores === Bt && (bt = ct ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, Xt.jsxs)(Xt.Fragment, {
        children: [null === St && (0, Xt.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: dt(bt, {
            item: rt,
            count: Bt,
            cores: Ot.cores,
            price: jt,
            lock: (0, Lr.T)(Et.g)
          })
        }), (0, Xt.jsx)(Pt.d, {
          notice: ft,
          className: "CreatorPurchaseNotice"
        }), (null === ft || void 0 === ft ? void 0 : ft.offersRestore) && (0, Xt.jsx)(Mr.i, {}), (0, Xt.jsx)(wt, {
          disabled: Wt,
          loading: it,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${kt}:${Ot.cores}`
          },
          onBuy: () => {
            !async function() {
              const tt = function(tt) {
                  return `creatorMembership:${tt}`
                }(kt),
                rt = await (null === St ? Kt(Ot, tt) : Zt(St.from, Ot, tt));
              "completed" === (null === rt || void 0 === rt ? void 0 : rt.kind) && Yt()
            }()
          },
          children: dt(null === St ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, ir.f)() && (0, Xt.jsx)(ir.c, {
          pkg: Ot.pkg
        })]
      })
    }

    function fr(tt) {
      var rt, Bt;
      let {
        cores: kt,
        appStorePlanChange: St,
        tooFewSold: Nt,
        ...gt
      } = tt;
      const Lt = (0, nr.f)(dr.l, !0),
        Yt = (0, xr.h)(Lt),
        Dt = null !== (rt = null === (Bt = Lt.subscription) || void 0 === Bt ? void 0 : Bt.storePage) && void 0 !== rt ? rt : null;
      if (Lt.loading) return (0, Xt.jsx)(At, {});
      if (Lt.loadFailed && !Lt.loaded) return (0, Xt.jsx)(Jt, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: Lt.reload
      });
      if (null === Yt) {
        const tt = St && (0, ir.f)() && "appStore" === (null === Dt || void 0 === Dt ? void 0 : Dt.store) ? Dt.url : null;
        return null === tt ? gt.noPlan : (0, Xt.jsx)(Kr, {
          url: tt,
          cores: kt,
          sku: gt.sku,
          tooFewSold: Nt
        })
      }
      return (0, Xt.jsx)(Wr, {
        ...gt,
        upgrading: {
          from: Yt,
          cores: kt
        },
        heldPlan: null,
        tooFewSold: gt.noPlan
      })
    }

    function Kr(tt) {
      let {
        url: rt,
        cores: Bt,
        sku: kt,
        tooFewSold: St
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), {
        plans: gt,
        loadFailed: Yt,
        retry: Dt
      } = (0, xr.d)(Lt.c, {
        inPopup: !0
      });
      return Yt ? (0, Xt.jsx)(Jt, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Dt
      }) : null === gt ? (0, Xt.jsx)(At, {}) : null === (0, dr.o)(gt, Bt) ? St : (0, Xt.jsx)(ft.X, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: kt
        },
        onClick: () => {
          (0, Ur.h)(rt).catch((() => {}))
        },
        children: Nt("memberCores:changePlanInStore", {
          store: Dr.q.appStore
        })
      })
    }
    var Zr = Bt(10302);
    const Xr = {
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

    function Qr(tt) {
      let {
        shortfall: rt,
        plural: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, xt.B)(), Nt = Xr.freeFrom[Bt];
      return (0, Xt.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kt(Nt, {
          memberships: (0, gr.b)(St.code, Nt, rt.toEnd),
          date: (0, kr.d)(St.code, Nt, rt.until)
        })
      })
    }

    function wr(tt) {
      let {
        shortfall: rt,
        price: Bt,
        item: kt,
        sku: St,
        onOpenMemberCores: Nt,
        onPaid: gt,
        onLogIn: Lt
      } = tt;
      const {
        t: Yt
      } = (0, xt.B)(), Dt = (0, dt.useMemberCorePlansSold)(), nt = 1 === rt.shortBy ? "one" : "other", Ut = Xr["ownTooFew" === rt.kind ? "more" : "free"][nt], Mt = (0, Xt.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Yt(Ut, {
          count: rt.shortBy
        })
      }), it = (0, Xt.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Yt("creatorPurchase:coresNotSoldHere")
      }), Wt = Dt && (0, Zr.e)(rt), Kt = tt => (0, Xt.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Yt("creatorPurchase:noPlanGivesCores", {
          cores: String(tt)
        })
      }), Zt = (0, Xt.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Yt("creatorPurchase:coresRanOutHint")
      }), Qt = Dt && rt.upgradeTo <= Sr.B[Sr.B.length - 1], wt = (0, Xt.jsx)(ft.X, {
        className: "CreatorPurchaseMemberCores",
        href: Nr.f,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: St
        },
        onClick: Nt,
        children: Yt("memberCores:title")
      }), ht = Dt && "ownTooFew" === rt.kind && !Wt, Ot = (0, Xt.jsxs)(Xt.Fragment, {
        children: [(0, Xt.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Yt("creatorPurchase:planCantGrow")
        }), wt]
      }), jt = (0, Xt.jsxs)(Xt.Fragment, {
        children: ["locked" === rt.kind && (0, Xt.jsx)(Qr, {
          shortfall: rt,
          plural: nt
        }), "freeable" === rt.kind && (0, Xt.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Yt(Xr.freeHint[nt])
        })]
      });
      return (0, Zr.i)(rt, Dt) ? (0, Xt.jsx)(Wr, {
        item: kt,
        coresNeeded: Bt,
        sku: St,
        upgrading: null,
        heldPlan: (0, Xt.jsxs)(Xt.Fragment, {
          children: [Mt, Zt, wt]
        }),
        noPlan: (0, Xt.jsxs)(Xt.Fragment, {
          children: [Mt, it]
        }),
        tooFewSold: (0, Xt.jsxs)(Xt.Fragment, {
          children: [Mt, Kt(Bt)]
        }),
        onPaid: gt,
        onLogIn: Lt
      }) : (0, Xt.jsxs)(Xt.Fragment, {
        children: [Mt, "ownTooFew" === rt.kind && !Dt && it, !Qt && jt, Wt && Zt, ("freeable" === rt.kind || "locked" === rt.kind || Wt || ht && !Qt) && wt, Qt && (0, Xt.jsx)(fr, {
          cores: rt.upgradeTo,
          item: kt,
          coresNeeded: Bt,
          sku: St,
          noPlan: ht ? Ot : jt,
          appStorePlanChange: !Wt,
          tooFewSold: (0, Xt.jsxs)(Xt.Fragment, {
            children: [Kt(rt.upgradeTo), ht && wt, !ht && jt]
          }),
          onPaid: gt,
          onLogIn: Lt
        })]
      })
    }
    const hr = {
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
      Or = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      jr = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function Pr() {
      return tr.b.refetchWhileShown()
    }

    function cr(tt) {
      let {
        price: rt,
        item: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, xt.B)(), Nt = (0, Br.b)(6e4), gt = 1 === rt ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, Xt.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: kt(gt, {
          count: rt,
          item: Bt,
          date: (0, kr.d)(St.code, gt, Nt + Et.g)
        })
      })
    }

    function br(tt) {
      const {
        t: rt
      } = (0, xt.B)(), {
        prompt: Bt
      } = tt;
      return Bt.isHeld ? (0, Xt.jsx)(mr, {
        prompt: Bt,
        title: rt("creatorPurchase:titleMember", {
          item: Bt.name
        }),
        children: (0, Xt.jsx)(ft.l, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: tt.onClose,
          children: rt("creatorPurchase:ok")
        })
      }) : Bt.isTest || Et.j ? (0, Xt.jsx)(yr, {
        ...tt
      }) : (0, Xt.jsx)(mr, {
        prompt: Bt,
        title: rt("creatorPurchase:titleJoin", {
          item: Bt.name
        }),
        children: (0, Xt.jsx)(qt, {
          ending: jr,
          item: Bt.name
        })
      })
    }

    function mr(tt) {
      let {
        prompt: rt,
        title: Bt,
        children: kt
      } = tt;
      return (0, Xt.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Xt.jsx)(st, {
          title: Bt,
          aside: null
        }), (0, Xt.jsx)(Tt, {
          prompt: rt,
          price: !1
        }), kt]
      })
    }

    function yr(tt) {
      var rt, Bt;
      let {
        prompt: kt,
        buy: St,
        onOpenMemberCores: Nt,
        onLogIn: gt
      } = tt;
      const {
        t: Lt
      } = (0, xt.B)(), Yt = (0, rr.i)(tr.b, !1), {
        reading: Dt,
        read: dt
      } = Ht(tr.b, {
        skip: kt.isTest,
        watch: Pr
      }), nt = (0, Mt.useCallback)((() => {
        dt()
      }), [dt]), {
        step: it,
        purchase: Wt,
        onPaid: ft
      } = et({
        prompt: kt,
        buy: St,
        store: tr.b,
        data: Yt.data,
        spendable: tt => tt.freeCores,
        shortOutcome: "notEnoughCores",
        endings: hr,
        gaveUp: Or,
        onShort: nt
      }), Kt = Dt || Yt.failed ? null : Yt.data, Zt = null === Kt && !kt.isTest, Qt = kt.isTest || null === Kt ? null : (0, Zr.c)(Kt, kt.price, Date.now()), ht = "choose" === it.kind && Zt && Yt.failed && !Dt, Ot = kt.name, jt = kt.isTest || Yt.failed && !Dt || "ended" === it.kind ? 0 : null !== (rt = null === (Bt = Yt.data) || void 0 === Bt ? void 0 : Bt.freeCores) && void 0 !== rt ? rt : 0, Pt = "choose" === it.kind && null === Qt && !ht, ct = ("choose" === it.kind || "awaiting" === it.kind) && !Pt;
      return (0, Xt.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Xt.jsx)(st, {
          title: Lt("creatorPurchase:titleJoin", {
            item: Ot
          }),
          aside: jt > 0 && (0, Xt.jsx)(Ut.b, {
            amount: jt,
            className: "CreatorPurchaseBalance"
          })
        }), (0, Xt.jsx)(Tt, {
          prompt: kt,
          price: ct && (0, Xt.jsx)(Ut.b, {
            amount: kt.price,
            className: "CreatorPurchasePrice"
          })
        }), kt.isTest && (0, Xt.jsx)(Ct, {
          kind: "membership"
        }), ht && (0, Xt.jsx)(Jt, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            dt()
          }
        }), "choose" === it.kind && null !== Qt && (0, Xt.jsx)(wr, {
          shortfall: Qt,
          price: kt.price,
          item: Ot,
          sku: kt.sku,
          onOpenMemberCores: Nt,
          onPaid: ft,
          onLogIn: gt
        }), Pt && (0, Xt.jsxs)(Xt.Fragment, {
          children: [!kt.isTest && (0, Xt.jsx)(cr, {
            price: kt.price,
            item: Ot
          }), (0, Xt.jsx)(wt, {
            disabled: Zt,
            loading: Zt,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: kt.sku
            },
            onBuy: Wt,
            children: (0, Xt.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [Lt("creatorPurchase:join"), (0, Xt.jsx)("span", {
                children: "\xb7"
              }), (0, Xt.jsx)(Ut.b, {
                amount: kt.price
              })]
            })
          }, Zt ? "awaitingCores" : "ready")]
        }), ("awaiting" === it.kind || "buying" === it.kind) && (0, Xt.jsx)(ut, {
          hint: "awaiting" === it.kind ? Lt("creatorPurchase:awaitingCores") : Lt("creatorPurchase:joining", {
            item: Ot
          }),
          label: Lt("creatorPurchase:join")
        }), "ended" === it.kind && (0, Xt.jsx)(qt, {
          ending: it.ending,
          item: Ot
        })]
      })
    }
    const Fr = 600,
      pr = [{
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

    function ar(tt) {
      let {
        prompt: rt,
        gate: Bt,
        close: kt
      } = tt;
      const {
        t: St
      } = (0, xt.B)(), {
        wrapperProps: Nt
      } = Zt(Bt);
      return (0, Xt.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Fr}ms`
        },
        children: [(0, Xt.jsx)(st, {
          title: St("creatorPurchase:got", {
            item: rt.name
          }),
          aside: rt.isTest && (0, Xt.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: St("creatorPurchase:testBadge")
          })
        }), (0, Xt.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, Xt.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, Xt.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, Xt.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: pr.map(((tt, rt) => {
                let {
                  angle: Bt,
                  reach: kt,
                  delayMs: St,
                  colour: Nt,
                  size: gt,
                  spin: Lt
                } = tt;
                const Yt = Bt * Math.PI / 180;
                return (0, Xt.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${Nt}`,
                  style: {
                    "--x": Math.cos(Yt) * kt,
                    "--y": Math.sin(Yt) * kt,
                    "--angle": `${Bt}deg`,
                    "--delay": `${St}ms`,
                    "--size": gt,
                    "--spin": `${Lt}deg`
                  }
                }, rt)
              }))
            }), (0, Xt.jsx)(Vt, {
              icon: rt.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, Xt.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== rt.description && (0, Xt.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: rt.description
            }), (0, Xt.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...Nt,
              children: (0, Xt.jsx)(ft.l, {
                padDefaultFocus: !0,
                onClick: () => {
                  Bt.takeClick() && kt()
                },
                children: St("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function sr(tt) {
      const {
        prompt: rt
      } = tt;
      let Bt = !1,
        kt = !1,
        St = () => {},
        dt = null;
      const xt = () => {
          dt ??= function(tt) {
            const rt = new Kt(Fr, (() => performance.now())),
              Bt = Nt.NotificationProvider.showCustomPopup({
                body: Bt => (0, Xt.jsx)(ar, {
                  prompt: tt,
                  gate: rt,
                  close: Bt
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  rt.isReady() && Bt.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Bt.tearDownNotification
          }(rt)
        },
        nt = () => {
          kt || St()
        };

      function Ut(tt) {
        return async rt => {
          kt = !0;
          try {
            const kt = await tt(rt);
            return "purchased" === kt && (Bt = !0, xt(), St()), kt
          } finally {
            kt = !1
          }
        }
      }
      const Mt = Nt.NotificationProvider.showCustomPopup({
        body: rt => {
          St = rt;
          const Bt = () => {
            rt(), (0, Lt.c)()
          };
          return "membership" === tt.kind ? (0, Xt.jsx)(br, {
            prompt: tt.prompt,
            buy: Ut(tt.buy),
            onOpenMemberCores: () => {
              rt(), (0, Dt.c)(tt.prompt)
            },
            onLogIn: Bt,
            onClose: rt
          }) : (0, Xt.jsx)(Rt, {
            prompt: tt.prompt,
            buy: Ut(tt.buy),
            onLogIn: Bt,
            onOpenStore: () => {
              rt(), (0, Yt.m)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: nt,
        onExitButton: nt,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: Mt.getResult().then((() => (Bt || rt.isHeld || (0, gt.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: rt.sku
        }), Bt ? "purchased" : "declined"))),
        showSuccess: xt,
        close: () => {
          var tt;
          Mt.tearDownNotification(), null === (tt = dt) || void 0 === tt || tt()
        }
      }
    }
    const Cr = 24e4;
    let Vr = null;

    function Tr(tt, rt) {
      const Bt = tt.waitingBuy;
      tt.waitingBuy = null, null === Bt || void 0 === Bt || Bt.settle(rt)
    }

    function ur(tt, rt) {
      kt.gameBridge.send("answerCreatorPurchase", {
        Dx: tt,
        accepted: !0,
        nx: rt
      })
    }

    function Jr(tt) {
      kt.gameBridge.send("answerCreatorPurchase", {
        Dx: tt,
        accepted: !1,
        nx: 0
      })
    }

    function Ar(tt) {
      return "notEnoughCores" === tt || "alreadyMember" === tt ? (console.warn(`Creator purchase: a product prompt got the membership state ${tt}`), "failed") : tt
    }

    function qr(tt) {
      return "notEnough" === tt ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : tt
    }

    function zr(tt, rt) {
      const Bt = {
          sku: tt.cpSku,
          name: tt.cpName,
          description: tt.cpDescription,
          icon: tt.cpIcon,
          price: tt.cpPrice,
          gameName: tt.cpGameName,
          isTest: tt.cpIsTest,
          isHeld: tt.cpIsHeld
        },
        kt = tt => Bt => function(tt, rt, Bt) {
          return new Promise((kt => {
            const St = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${tt.Dx}`), Tr(tt, "failed")
            }), Cr);
            tt.waitingBuy = {
              nx: rt,
              settle: tt => {
                clearTimeout(St), kt(Bt(tt))
              }
            }, ur(tt.Dx, rt)
          }))
        }(rt, Bt, tt);
      return "product" === tt.cpProductKind ? {
        kind: "product",
        prompt: Bt,
        buy: kt(Ar)
      } : {
        kind: "membership",
        prompt: Bt,
        buy: kt(qr)
      }
    }

    function lr(tt) {
      const rt = tt;
      "prompt" === rt.cpMsg ? function(tt) {
        var rt;
        if ((null === (rt = Vr) || void 0 === rt ? void 0 : rt.Dx) === tt.cpPromptId) return void(Vr.declined ? Jr(Vr.Dx) : null !== Vr.waitingBuy && ur(Vr.Dx, Vr.waitingBuy.nx));
        const Bt = {
            Dx: tt.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          kt = sr(zr(tt, Bt));
        Bt.close = kt.close, Bt.showSuccess = kt.showSuccess, Vr = Bt, (0, St.b)((() => {
          Bt.ended = !0, kt.close(), Tr(Bt, "failed"), Vr === Bt && (Vr = null)
        })), kt.result.then((tt => {
          "declined" !== tt || Bt.ended || (Bt.declined = !0, Jr(Bt.Dx))
        }))
      }(rt) : "state" === rt.cpMsg ? function(tt) {
        const {
          cpPromptId: rt,
          cpState: Bt
        } = tt, kt = Vr, St = "notEnough" === Bt || "notEnoughCores" === Bt;
        (null === kt || void 0 === kt ? void 0 : kt.Dx) !== rt || kt.ended || St && null === kt.waitingBuy || (St || (kt.ended = !0), "closed" === Bt || null === kt.waitingBuy ? kt.close() : "purchased" === Bt && kt.showSuccess(), Tr(kt, "closed" === Bt ? "failed" : Bt))
      }(rt) : console.warn("Creator purchase: unknown game message", tt)
    }
  },
  10302: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return tt.active.reduce(((tt, rt) => tt + rt.cores), rt)
    }

    function St(tt, rt, Bt) {
      const St = rt - tt.freeCores;
      if (St <= 0) return null;
      const Nt = kt(tt, rt);
      if (tt.ownedCores < rt) return {
        shortBy: St,
        kind: "ownTooFew",
        owned: tt.ownedCores,
        delegated: Nt - rt,
        upgradeTo: Nt
      };
      const gt = Nt - tt.ownedCores;
      let Lt = 0;
      const Yt = [],
        Dt = [];
      for (const kt of tt.active) kt.unlocked || kt.lockedUntil <= Bt ? (Lt += kt.cores, Yt.push(kt)) : Dt.push(kt);
      if (Lt >= gt) return {
        shortBy: St,
        kind: "freeable",
        upgradeTo: Nt
      };
      Dt.sort(((tt, rt) => tt.lockedUntil - rt.lockedUntil));
      let dt = Bt;
      for (const kt of Dt) {
        if (Lt >= gt && kt.lockedUntil > dt) break;
        dt = kt.lockedUntil, Yt.push(kt), Lt += kt.cores
      }
      Yt.sort(((tt, rt) => rt.cores - tt.cores));
      const xt = [];
      let nt = 0,
        Ut = 0;
      for (const [kt, Wt] of Yt.entries()) {
        if (nt >= gt) break;
        xt.push(Wt), nt += Wt.cores, Ut = kt
      }
      const Mt = xt[xt.length - 1],
        it = Yt.findLast(((tt, rt) => rt > Ut && nt - Mt.cores + tt.cores >= gt));
      return void 0 !== it && (xt[xt.length - 1] = it), {
        shortBy: St,
        kind: "locked",
        until: dt,
        toEnd: xt,
        upgradeTo: Nt
      }
    }

    function Nt(tt, rt) {
      return rt && "ownTooFew" === (null === tt || void 0 === tt ? void 0 : tt.kind) && 0 === tt.owned && 0 === tt.delegated
    }

    function gt(tt) {
      return "ownTooFew" === tt.kind && 0 === tt.owned && tt.delegated > 0
    }
    Bt.d(rt, {
      c: () => St,
      e: () => gt,
      f: () => kt,
      i: () => Nt
    })
  },
  39438: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(69);
    const St = 2e3,
      Nt = 10;

    function gt(tt) {
      let {
        waiting: rt,
        store: Bt,
        data: gt,
        arrived: Lt,
        onArrived: Yt,
        onGaveUp: Dt
      } = tt;
      const dt = (0, kt.useRef)({
        arrived: Lt,
        onArrived: Yt,
        onGaveUp: Dt
      });
      dt.current = {
        arrived: Lt,
        onArrived: Yt,
        onGaveUp: Dt
      }, (0, kt.useEffect)((() => {
        rt && dt.current.arrived(gt) && dt.current.onArrived()
      }), [rt, gt]), (0, kt.useEffect)((() => {
        if (!rt) return;
        let tt, kt = !1,
          gt = 0;
        const Lt = () => {
            tt = setTimeout((() => {
              Yt()
            }), St)
          },
          Yt = async () => {
            gt++, await Bt.refresh(), kt || dt.current.arrived(Bt.getState().data) || (gt >= Nt ? dt.current.onGaveUp() : Lt())
          };
        return Lt(), () => {
          kt = !0, clearTimeout(tt)
        }
      }), [rt, Bt])
    }
  },
  10321: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    var kt = Bt(1452);

    function St(tt, rt, Bt) {
      return (0, kt.e)(tt, rt, function(tt) {
        return 6e4 * Math.ceil(tt / 6e4)
      }(Bt), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10340: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(1452);

    function St(tt, rt, Bt) {
      const St = (0, kt.m)(tt, rt),
        Nt = Bt.map((tt => {
          let {
            membershipName: rt,
            game: Bt
          } = tt;
          return null === Bt ? rt : (0, kt.w)(St, "memberCores:membershipInGame", {
            membership: rt,
            game: Bt.name
          })
        }));
      return new Intl.ListFormat(St, {
        type: "conjunction"
      }).format(Nt)
    }
  },
  10262: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => nt,
      h: () => xt
    });
    var kt = Bt(69),
      St = Bt(4833),
      Nt = Bt(1960),
      gt = Bt(2139),
      Lt = Bt(1366),
      Yt = Bt(1375);
    class Dt extends St.d {
      constructor() {
        super("MemberCore delegations", ((tt, rt) => Nt.e.makeSocialApiRequest("/social/membercores/mine", tt, {}, {
          retries: rt ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(gt.d, "memberships")
      }
      async end(tt) {
        const rt = {
            delegationId: tt
          },
          Bt = await this.send("/social/membercores/end", rt);
        return "ended" === Bt.outcome && this.refresh(), Bt
      }
      async endLockNow(tt) {
        const rt = {
          delegationId: tt
        };
        await this.send("/social/membercores/end-lock-now", rt), this.refresh()
      }
      async send(tt, rt) {
        return await Nt.e.makeSocialApiRequest(tt, await Yt.userContextManager.getCurrentUserContext(), rt, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const dt = new Dt;

    function xt() {
      const {
        userContext: tt
      } = (0, Lt.e)();
      (0, kt.useEffect)((() => dt.refetchWhileShown()), []);
      const rt = (0, St.i)(dt, !0);
      return rt.accountId === tt.whamm ? rt : {
        ...rt,
        data: null
      }
    }

    function nt(tt, rt) {
      return null !== tt && 0 === tt.ownedCores && rt.loaded && null === rt.subscription
    }
  },
  10264: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      f: () => Dt,
      i: () => gt,
      j: () => dt,
      l: () => Lt,
      o: () => Nt
    });
    var kt = Bt(2706),
      St = Bt(10271);

    function Nt(tt, rt) {
      var Bt;
      return null !== (Bt = tt.find((tt => tt.cores >= rt))) && void 0 !== Bt ? Bt : null
    }

    function gt(tt) {
      return tt.flatMap((tt => {
        const rt = (0, kt.L)(tt.productId);
        return null === rt ? (console.warn(`Billing: the MemberCores placement sells ${tt.productId}, which is no MemberCore plan`), []) : [{
          cores: rt,
          pkg: tt
        }]
      })).sort(((tt, rt) => tt.cores - rt.cores))
    }
    const Lt = {
      entitlementId: kt.G,
      placementId: kt.P
    };

    function Yt(tt) {
      return tt.flatMap((tt => {
        const rt = (0, kt.L)(tt);
        return null === rt ? (console.warn(`Billing: a MemberCore subscription can change to ${tt}, which is no MemberCore plan`), []) : [rt]
      }))
    }

    function Dt(tt, rt) {
      return tt.filter((tt => rt.includes(tt.cores)))
    }

    function dt(tt, rt, Bt) {
      if (null === tt) return new Map;
      let kt = [];
      return tt.date.renews ? null !== rt && (kt = (0, St.e)(Bt, rt)) : kt = Bt, new Map(kt.map((rt => {
        let {
          delegationId: Bt
        } = rt;
        return [Bt, tt.date.at]
      })))
    }
  },
  10280: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      g: () => Ut,
      h: () => nt
    });
    var kt = Bt(69),
      St = Bt(2706),
      Nt = Bt(5229),
      gt = Bt(2662),
      Lt = Bt(10262),
      Yt = Bt(10264),
      Dt = Bt(5504);

    function dt(tt) {
      return null !== tt && tt.info.store === (0, gt.getBillingStore)()
    }

    function xt(tt) {
      return (0, kt.useMemo)((() => null === tt ? [] : (0, Yt.e)(tt)), [tt])
    }

    function nt(tt) {
      let {
        subscription: rt,
        reload: Bt
      } = tt;
      const kt = xt(dt(rt) && (0, gt.storeChangesPlansHere)() ? rt.actions.changeTo : null);
      return null === rt || 0 === kt.length ? null : {
        subscription: rt,
        levels: kt,
        reload: Bt
      }
    }

    function Ut(tt) {
      let {
        subscription: rt
      } = tt;
      const Bt = dt(rt),
        kt = xt(Bt ? rt.actions.changeAtRenewalTo : null),
        Nt = Bt ? rt.info.pendingProductId : null,
        gt = null === Nt ? null : (0, St.L)(Nt);
      return null === rt || 0 === kt.length && null === gt ? null : {
        subscription: rt,
        levels: kt,
        movingTo: gt
      }
    }
    const Mt = {
      placementId: St.P,
      plan: {
        item: St.P
      },
      loadPreview: null
    };

    function it(tt) {
      let {
        inPopup: rt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bt = (0, gt.useMemberCorePlansSold)(),
        {
          offer: dt,
          purchaseUnderWay: xt,
          notice: nt,
          subscribeHeld: Ut,
          mountedRef: it,
          checkOut: Wt,
          retry: ft
        } = (0, Dt.e)(Mt, tt),
        [Kt, Zt] = (0, kt.useState)(!1);
      let Xt = null;
      async function Qt(tt) {
        if (!(0, Nt.f)() || rt) return !0;
        Zt(!0);
        const Bt = await (0, Nt.g)((0, St.K)(tt.cores), tt.pkg);
        return it.current && Zt(!1), Bt && it.current
      }
      return Bt && "unavailable" !== (null === dt || void 0 === dt ? void 0 : dt.kind) ? "loaded" === (null === dt || void 0 === dt ? void 0 : dt.kind) && (Xt = (0, Yt.i)(dt.packages)) : Xt = [], {
        plans: Xt,
        loadFailed: Bt && "loadFailed" === (null === dt || void 0 === dt ? void 0 : dt.kind),
        retry: ft,
        purchaseUnderWay: xt || Kt,
        subscribeHeld: Ut,
        notice: nt,
        subscribePlan: async function(tt, rt) {
          if (!await Qt(tt)) return null;
          const Bt = await Wt(tt.pkg, rt);
          return "completed" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) && Lt.b.refresh(), Bt
        },
        changePlan: async function(tt, rt, Bt) {
          if (!await Qt(rt)) return null;
          const kt = await Wt(rt.pkg, Bt, tt.subscription.key);
          return "completed" === (null === kt || void 0 === kt ? void 0 : kt.kind) && (Lt.b.refresh(), it.current && tt.reload()), kt
        }
      }
    }
  },
  10287: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ft,
      f: () => Kt
    });
    var kt = Bt(69),
      St = Bt(4930),
      Nt = Bt(4924),
      gt = Bt(147),
      Lt = Bt(1366),
      Yt = Bt(2139),
      Dt = Bt(2662),
      dt = Bt(4974),
      xt = Bt(5265),
      nt = Bt(5274),
      Ut = Bt(5246),
      Mt = Bt(4904),
      it = Bt(4913);

    function Wt(tt, rt) {
      let {
        customerInfo: Bt
      } = tt;
      const kt = (0, gt.c)(Bt.entitlements, rt);
      if (void 0 !== kt) return Object.entries(Bt.subscriptions).find((tt => {
        let [, rt] = tt;
        return rt.productId === kt.productId && rt.store === kt.store && !(0, St.l)(rt.status)
      }))
    }

    function ft(tt) {
      var rt;
      return null !== (rt = tt.pendingProductId) && void 0 !== rt ? rt : tt.productId
    }

    function Kt(tt, rt) {
      var Bt;
      const {
        userContext: St
      } = (0, Lt.e)(), Kt = (0, Dt.usePurchasesAllowed)(), Zt = rt && Kt, Xt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.placementId) && void 0 !== Bt ? Bt : null, Qt = (0, kt.useRef)(tt);
      Qt.current = tt;
      const [wt, ht] = (0, kt.useState)(null), [Ot, jt] = (0, kt.useState)(!1), [Pt, ct] = (0, kt.useState)(!1), [bt, mt] = (0, kt.useState)(null), [yt, Ft] = (0, kt.useState)(0);
      (0, kt.useEffect)((() => {
        if (!Zt) return;
        let tt = !1;
        const rt = () => {
          (async function(tt) {
            var rt, Bt;
            const [kt, St] = await Promise.all([(0, it.getBillingClient)().getSubscriptions(), null === tt ? [] : (0, Mt.i)(tt.placementId)]), Nt = void 0 === (null === tt || void 0 === tt ? void 0 : tt.renewalPlacementIdOf) ? void 0 : Wt(kt, tt.entitlementId), gt = void 0 === Nt ? null : null !== (rt = null === tt || void 0 === tt || null === (Bt = tt.renewalPlacementIdOf) || void 0 === Bt ? void 0 : Bt.call(tt, ft(Nt[1]))) && void 0 !== rt ? rt : null;
            return [kt, null === gt ? St : await (0, Mt.i)(gt)]
          })(Qt.current).then((rt => {
            let [Bt, kt] = rt;
            tt || (ht({
              for: St,
              answer: Bt,
              packages: kt
            }), jt(!1))
          }), (rt => {
            console.error("Billing: loading the player's subscriptions failed:", rt), tt || jt(!0)
          }))
        };
        rt();
        const Bt = Yt.d.addRefetchListener("billing", rt);
        return () => {
          tt = !0, Bt()
        }
      }), [Zt, St, Xt, yt]);
      const pt = Zt && null !== tt && null !== wt && wt.for === St,
        st = pt ? function(tt, rt, Bt, kt) {
          var St, Lt;
          const Yt = (0, Ut.d)(tt.customerInfo, rt, kt),
            dt = null === Yt ? void 0 : Wt(tt, rt);
          if (null === Yt || void 0 === dt) return null;
          const [nt, Mt] = dt, it = (0, Dt.getBillingStore)(), Kt = (0, Dt.getBillingSurface)(), Zt = ft(Mt), Xt = Mt.store === it && null !== (St = Bt.find((tt => tt.productId === Zt))) && void 0 !== St ? St : null;
          return {
            key: nt,
            info: Mt,
            actions: (0, xt.n)(null !== (Lt = (0, gt.c)(tt.actions, nt)) && void 0 !== Lt ? Lt : Nt.s, Mt, Kt),
            date: Yt,
            pkg: Xt,
            storePage: (0, xt.k)(Mt, Kt)
          }
        }(wt.answer, tt.entitlementId, wt.packages, Date.now()) : null;
      const Ct = Zt && null !== tt && Ot;
      return {
        subscription: st,
        loaded: pt,
        loading: Zt && null !== tt && !pt && !Ct,
        loadFailed: Ct,
        busy: Pt,
        errorKey: bt,
        change: async function(tt, rt) {
          if (null === st || Pt || (0, nt.e)(St)) return !1;
          if (void 0 !== rt && !await rt()) return !1;
          ct(!0), mt(null);
          try {
            const rt = await
            function(tt, rt) {
              const Bt = (0, it.getBillingClient)();
              switch (rt) {
                case "cancel":
                  return Bt.cancelSubscription(tt);
                case "resume":
                  return Bt.resumeSubscription(tt);
                default:
                  return Bt.changeSubscriptionAtRenewal(tt, rt.changeAtRenewalTo)
              }
            }(st.key, tt);
            return ht((tt => null === tt ? null : {
              ...tt,
              for: St,
              answer: rt
            })), (0, dt.f)(), !1
          } catch (Bt) {
            return (0, nt.l)(Bt, mt), !0
          } finally {
            ct(!1)
          }
        },
        openManagePage: async function() {
          if (null !== st && !Pt && !(0, nt.e)(St)) {
            ct(!0), mt(null);
            try {
              await (0, nt.i)(st.key)
            } catch (tt) {
              (0, nt.l)(tt, mt)
            } finally {
              ct(!1)
            }
          }
        },
        reload: function() {
          jt(!1), Ft((tt => tt + 1))
        }
      }
    }
  },
  9987: (tt, rt, Bt) => {
    function kt(tt) {
      let rt = Nt[tt];
      const Bt = tt.split(" ");
      if (Bt.splice(Bt.length - 2, 2), Bt.length > 0) {
        const tt = Bt.join(" "),
          kt = St[tt];
        kt && (rt = kt)
      }
      return rt
    }
    Bt.d(rt, {
      e: () => Nt,
      g: () => kt
    });
    const St = {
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
      Nt = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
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
  9982: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt,
      d: () => ft,
      g: () => Mt,
      i: () => xt,
      m: () => nt
    });
    var kt = Bt(9985),
      St = Bt(9991),
      Nt = Bt(9987),
      gt = Bt(147);
    const Lt = new Set(["Air", "Unloaded", "temp"]),
      Yt = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Dt = new Set(kt.h);

    function dt(tt) {
      var rt;
      return !Lt.has(tt) && !Yt.test(tt) && (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.name) === tt
    }

    function xt(tt) {
      return Dt.has(tt)
    }

    function nt(tt) {
      return dt(tt) || xt(tt)
    }
    const Ut = ["SuperGem", "MemberCore"];

    function Mt(tt) {
      return Ut.includes(tt)
    }
    let it = null;

    function Wt() {
      return null === it && (St.d.finish(), it = Object.keys(St.f).filter(dt).sort(((tt, rt) => Number(void 0 === St.f[tt].type) - Number(void 0 === St.f[rt].type)))), it
    }

    function ft(tt) {
      var rt, Bt;
      return ("GrayscaleArmour" === (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.type) || Object.hasOwn(Nt.e, tt)) && null !== (Bt = (0, Nt.g)(tt)) && void 0 !== Bt ? Bt : null
    }
  },
  10271: (tt, rt, Bt) => {
    function kt(tt, rt) {
      let Bt = function(tt) {
        let rt = 0;
        for (const {
            cores: Bt
          }
          of tt) rt += Bt;
        return rt
      }(tt);
      const kt = [],
        St = [...tt].sort(((tt, rt) => rt.startedAt - tt.startedAt));
      for (const Nt of St) {
        if (Bt <= rt) break;
        kt.push(Nt), Bt -= Nt.cores
      }
      return kt
    }
    Bt.d(rt, {
      e: () => kt
    })
  },
  9985: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      h: () => St
    });
    const kt = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      St = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);