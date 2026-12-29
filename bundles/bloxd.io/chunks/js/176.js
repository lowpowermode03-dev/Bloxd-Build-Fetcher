export const id = 176;
export const ids = [176];
export const modules = {
  55619: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      onCreatorPurchaseGameMessage: () => eb
    });
    var xh = Bh(2639),
      Vh = Bh(42746),
      kh = Bh(1804),
      Oh = Bh(1950),
      vh = Bh(5548),
      Zh = Bh(3920),
      Rh = Bh(6132);
    Bh(5341);
    var nh = Bh(2748),
      oh = Bh(1467),
      Wh = Bh(5300),
      Th = Bh(4803),
      Hh = Bh(52),
      th = Bh(1326),
      fh = Bh.n(th),
      Xh = Bh(1924);
    class Kh {
      constructor(hh, bh) {
        this.delayMs = hh, this.now = bh, this.readyAt = null, this.pressStartedAt = null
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
        const hh = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === hh || hh >= this.readyAt)
      }
    }

    function mh(hh) {
      const [bh, Bh] = (0, Hh.useState)(!1);
      return (0, Hh.useEffect)((() => {
        hh.open();
        const bh = setTimeout((() => {
          Bh(!0)
        }), hh.delayMs);
        return () => {
          clearTimeout(bh)
        }
      }), [hh]), {
        ready: bh,
        wrapperProps: {
          "data-pad-arming": bh ? void 0 : "",
          onPointerDownCapture: () => {
            hh.pressStarted()
          },
          onKeyDownCapture: bh => {
            if ("Enter" === bh.key || " " === bh.key) return bh.repeat || !hh.isReady() ? (bh.preventDefault(), void bh.stopPropagation()) : void hh.pressStarted()
          }
        }
      }
    }
    var wh = Bh(1364);
    const lh = 2100;

    function Ch(hh) {
      let {
        disabled: bh = !1,
        loading: Bh = !1,
        onBuy: xh,
        analyticsClick: Vh,
        children: kh
      } = hh;
      const [vh] = (0, Hh.useState)((() => new Kh(lh, (() => performance.now())))), {
        ready: Zh,
        wrapperProps: Rh
      } = mh(vh);
      return (0, wh.jsxs)("div", {
        className: fh()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Zh
        }),
        ...Rh,
        children: [(0, wh.jsx)(Xh.l, {
          disabled: bh,
          loading: Bh,
          padDefaultFocus: !0,
          onClick: () => {
            vh.takeClick() && null === document.pointerLockElement && (Vh && (0, Oh.reportAnalyticsClick)(Vh), xh())
          },
          children: kh
        }), (0, wh.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${lh}ms`
          }
        })]
      })
    }
    var ih = Bh(5374),
      Yh = Bh(5520),
      Qh = Bh(5615),
      Lh = Bh(5643),
      ph = Bh(2989),
      dh = Bh(10266),
      Ih = Bh(1569),
      Jh = Bh(1835),
      Sh = Bh(2802),
      ah = Bh(1937);

    function Nh(hh) {
      let {
        title: bh,
        aside: Bh
      } = hh;
      return (0, wh.jsxs)(Ih.e, {
        className: "CreatorPurchaseHeader",
        children: [(0, wh.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: bh
        }), Bh]
      })
    }

    function gh(hh) {
      let {
        kind: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)();
      return (0, wh.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, wh.jsx)("div", {
          children: Bh("creatorPurchase:testFree")
        }), "membership" === bh && (0, wh.jsx)("div", {
          children: Bh("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function Fh(hh) {
      let {
        icon: bh,
        className: Bh
      } = hh;
      return (0, wh.jsxs)("div", {
        className: Bh,
        children: [(0, dh.j)(bh) && (0, wh.jsx)(Jh.b, {
          name: bh
        }), !(0, dh.j)(bh) && (0, wh.jsx)(Sh.e, {
          itemName: bh,
          amount: 0
        })]
      })
    }

    function sh(hh) {
      let {
        prompt: bh,
        price: Bh
      } = hh;
      return (0, wh.jsxs)("div", {
        className: fh()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Bh)
        }),
        children: [(0, wh.jsx)(Fh, {
          icon: bh.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, wh.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, wh.jsx)("b", {
            children: bh.name
          }), "" !== bh.description && (0, wh.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: bh.description
          })]
        }), Bh]
      })
    }

    function qh(hh) {
      let {
        hint: bh,
        label: Bh
      } = hh;
      return (0, wh.jsxs)(wh.Fragment, {
        children: [(0, wh.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: bh
        }), (0, wh.jsx)(Xh.l, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Bh
        })]
      })
    }

    function zh(hh) {
      let {
        messageKey: bh,
        onRetry: Bh
      } = hh;
      return (0, wh.jsx)(Lh.g, {
        messageKey: bh,
        retry: Bh,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function ch() {
      return (0, wh.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, wh.jsx)(ah.c, {})
      })
    }

    function Dh(hh) {
      let {
        ending: {
          messageKey: bh,
          tone: Bh
        },
        item: xh
      } = hh;
      const {
        t: Vh
      } = (0, oh.D)();
      return (0, wh.jsx)("div", {
        className: fh()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Bh
        }),
        children: Vh(bh, {
          item: xh
        })
      })
    }

    function jh(hh) {
      var bh;
      let {
        shortBy: Bh,
        source: xh,
        onPaid: Vh,
        onLogIn: kh,
        onOpenStore: Oh
      } = hh;
      const {
        t: vh
      } = (0, oh.D)(), {
        bundles: Zh,
        loadFailed: Rh,
        retry: nh,
        purchaseUnderWay: Wh,
        notice: th,
        buyBundle: Xh
      } = (0, ih.e)(Bh, kh, {
        tagsShown: !1
      }), [Kh, mh] = (0, Hh.useState)(null);
      if (Rh) return (0, wh.jsx)(zh, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: nh
      });
      if (!Zh) return (0, wh.jsx)(ch, {});
      const {
        suggested: lh,
        covers: dh
      } = (0, Yh.b)(Zh, Bh), Ih = null !== (bh = lh.find((hh => hh.sku === Kh))) && void 0 !== bh ? bh : lh[0], Jh = Ih.amount - Bh, Sh = dh ? Ih === lh[0] ? "covers" : "upsell" : "short";
      return (0, wh.jsxs)(wh.Fragment, {
        children: [(0, wh.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: lh.map((hh => {
            const bh = hh === Ih;
            return (0, wh.jsxs)("button", {
              type: "button",
              className: fh()("CreatorPurchaseBundle", {
                Selected: bh
              }),
              "aria-pressed": bh,
              disabled: Wh,
              onClick: () => {
                mh(hh.sku)
              },
              children: [(0, wh.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, wh.jsx)(Th.j, {
                  amount: hh.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), dh && hh !== lh[0] && (0, wh.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: vh("creatorPurchase:recommended")
                })]
              }), (0, wh.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, Qh.h)(hh.package)
              })]
            }, hh.sku)
          }))
        }), dh && Jh > 0 && (0, wh.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: vh("creatorPurchase:leftOver", {
            amount: Jh.toLocaleString()
          })
        }), !dh && (0, wh.jsx)(ph.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: Oh,
          children: vh("creatorPurchase:getMoreGems")
        }), (0, wh.jsx)(Lh.e, {
          notice: th,
          className: "CreatorPurchaseNotice"
        }), (0, wh.jsx)(Ch, {
          loading: Wh,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${Ih.sku}:${Sh}`
          },
          onBuy: () => {
            !async function(hh) {
              const bh = await Xh(hh, xh);
              dh && "completed" === bh.kind && Vh()
            }(Ih)
          },
          children: vh("general:buy")
        })]
      })
    }
    var eh = Bh(3026),
      Gh = Bh(39877);

    function yh(hh) {
      let {
        prompt: bh,
        buy: Bh,
        store: xh,
        data: Vh,
        spendable: kh,
        shortOutcome: Oh,
        endings: vh,
        gaveUp: Zh,
        onShort: Rh
      } = hh;
      const nh = (0, eh.b)(),
        [oh, Wh] = (0, Hh.useState)({
          kind: "choose"
        }),
        Th = (0, Hh.useCallback)((() => {
          (async () => {
            let hh;
            Wh({
              kind: "buying"
            });
            try {
              hh = await Bh(bh.price)
            } catch (Vh) {
              console.error("Creator purchase: sending failed", bh.sku, Vh), hh = "failed"
            }
            if ("purchased" !== hh) {
              if (nh.current) hh === Oh ? (await Rh(), nh.current && Wh({
                kind: "choose"
              })) : Wh({
                kind: "ended",
                ending: vh[hh]
              })
            } else bh.isTest || xh.refresh()
          })()
        }), [Bh, vh, nh, Rh, bh.isTest, bh.price, bh.sku, Oh, xh]);
      (0, Gh.d)({
        waiting: "awaiting" === oh.kind,
        store: xh,
        data: Vh,
        arrived: hh => null !== hh && kh(hh) >= bh.price,
        onArrived: Th,
        onGaveUp: () => {
          Wh({
            kind: "ended",
            ending: Zh
          })
        }
      });
      const th = (0, Hh.useCallback)((() => {
        Wh((hh => "choose" === hh.kind ? {
          kind: "awaiting"
        } : hh))
      }), []);
      return {
        step: oh,
        purchase: Th,
        onPaid: th
      }
    }

    function Ph(hh) {
      let {
        skip: bh = !1,
        watch: Bh
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xh = (0, eh.b)(),
        [Vh, kh] = (0, Hh.useState)(!bh),
        Oh = (0, Hh.useCallback)((async () => {
          kh(!0), await hh.refresh(), xh.current && kh(!1)
        }), [xh, hh]);
      return (0, Hh.useEffect)((() => {
        bh || Oh()
      }), [Oh, bh]), (0, Hh.useEffect)((() => bh || null === Bh || void 0 === Bh ? void 0 : Bh()), [bh, Bh]), {
        reading: Vh,
        read: Oh
      }
    }
    const rh = {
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
      Uh = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Ah() {
      return Wh.premiumCurrencyWalletStore.refresh()
    }

    function Mh(hh) {
      var bh, Bh;
      let {
        prompt: xh,
        buy: Vh,
        onLogIn: kh,
        onOpenStore: Oh
      } = hh;
      const {
        t: vh
      } = (0, oh.D)(), Zh = (0, nh.usePurchasesAllowed)(), Rh = (0, Wh.usePremiumCurrencyWalletState)(), Hh = null !== (bh = null === (Bh = Rh.data) || void 0 === Bh ? void 0 : Bh.balance) && void 0 !== bh ? bh : null, th = Ph(Wh.premiumCurrencyWalletStore, {
        skip: xh.isTest
      }), {
        step: fh,
        purchase: Xh,
        onPaid: Kh
      } = yh({
        prompt: xh,
        buy: Vh,
        store: Wh.premiumCurrencyWalletStore,
        data: Rh.data,
        spendable: hh => hh.balance,
        shortOutcome: "notEnough",
        endings: rh,
        gaveUp: Uh,
        onShort: Ah
      }), mh = xh.isTest || null === Hh ? 0 : xh.price - Hh, lh = null === Hh && !xh.isTest, ih = "choose" === fh.kind && lh && Rh.failed && !th.reading, Yh = xh.name, Qh = "choose" === fh.kind && mh <= 0 && !ih, Lh = ("choose" === fh.kind || "awaiting" === fh.kind) && !Qh;
      return (0, wh.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, wh.jsx)(Nh, {
          title: vh("creatorPurchase:title", {
            item: Yh
          }),
          aside: !xh.isTest && !ih && (0, wh.jsx)(Th.j, {
            amount: Hh,
            className: "CreatorPurchaseBalance",
            children: (0, wh.jsx)("span", {
              children: vh("creatorPurchase:owned")
            })
          })
        }), (0, wh.jsx)(sh, {
          prompt: xh,
          price: Lh && (0, wh.jsx)(Th.j, {
            amount: xh.price,
            className: "CreatorPurchasePrice"
          })
        }), xh.isTest && (0, wh.jsx)(gh, {
          kind: "product"
        }), ih && (0, wh.jsx)(zh, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            th.read()
          }
        }), "choose" === fh.kind && mh > 0 && (0, wh.jsxs)(wh.Fragment, {
          children: [(0, wh.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: vh("creatorPurchase:shortBy", {
              amount: mh.toLocaleString()
            })
          }), Zh && (0, wh.jsx)(jh, {
            shortBy: mh,
            source: (ph = xh.sku, `creatorProduct:${ph}`),
            onPaid: Kh,
            onLogIn: kh,
            onOpenStore: Oh
          })]
        }), Qh && (0, wh.jsx)(Ch, {
          disabled: lh,
          loading: lh,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: xh.sku
          },
          onBuy: Xh,
          children: (0, wh.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [vh("general:buy"), (0, wh.jsx)("span", {
              children: "\xb7"
            }), (0, wh.jsx)(Th.j, {
              amount: xh.price
            })]
          })
        }, lh ? "awaitingBalance" : "ready"), ("awaiting" === fh.kind || "buying" === fh.kind) && (0, wh.jsx)(qh, {
          hint: "awaiting" === fh.kind ? vh("creatorPurchase:awaitingGems") : vh("creatorPurchase:buying", {
            item: Yh
          }),
          label: vh("general:buy")
        }), "ended" === fh.kind && (0, wh.jsx)(Dh, {
          ending: fh.ending,
          item: Yh
        })]
      });
      var ph
    }
    var Eh = Bh(2770),
      uh = Bh(10534),
      hb = Bh(3286),
      bb = Bh(6187),
      Bb = Bh(10591),
      xb = Bh(2773),
      Vb = Bh(3224),
      kb = Bh(10606),
      Ob = Bh(133),
      vb = Bh(5695),
      Zb = Bh(5714),
      Rb = Bh(10539),
      nb = Bh(10550),
      ob = Bh(10555),
      Wb = Bh(4776),
      Tb = Bh(5914),
      Hb = Bh(5689);

    function tb(hh) {
      let {
        item: bh,
        coresNeeded: Bh,
        sku: xh,
        upgrading: Vh,
        heldPlan: kh,
        noPlan: Oh,
        tooFewSold: vh,
        onPaid: Zh,
        onLogIn: Rh
      } = hh;
      const {
        t: nh
      } = (0, oh.D)(), {
        plans: Wh,
        loadFailed: Th,
        retry: Hh,
        purchaseUnderWay: th,
        subscribeHeld: fh,
        notice: Xh,
        subscribePlan: Kh,
        changePlan: mh
      } = (0, nb.c)(Rh, {
        inPopup: !0
      }), lh = (0, ob.f)(Rb.m, null !== kh), ih = null !== lh.subscription && lh.subscription.info.currentPeriodEnd <= Date.now();
      if (Th) return (0, wh.jsx)(zh, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Hh
      });
      if (null === Wh || lh.loading) return (0, wh.jsx)(ch, {});
      if (null !== kh && ih) return kh;
      const Yh = null === Vh ? (0, Rb.n)(Wh, Bh) : (0, Rb.n)((0, Rb.g)(Wh, Vh.from.levels), Vh.cores);
      if (null === Yh) return 0 === Wh.length ? Oh : vh;
      const Qh = (0, vb.f)(nh, Yh.pkg, "long"),
        ph = 1 === Bh;
      let dh = "creatorPurchase:planNeedsBigger";
      return Yh.cores === Bh && (dh = ph ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, wh.jsxs)(wh.Fragment, {
        children: [null === Vh && (0, wh.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: nh(dh, {
            item: bh,
            count: Bh,
            cores: Yh.cores,
            price: Qh,
            lock: (0, Ob.X)(Eh.f)
          })
        }), (0, wh.jsx)(Lh.e, {
          notice: Xh,
          className: "CreatorPurchaseNotice"
        }), (null === Xh || void 0 === Xh ? void 0 : Xh.offersRestore) && (0, wh.jsx)(Tb.d, {}), (0, wh.jsx)(Ch, {
          disabled: fh,
          loading: th,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${xh}:${Yh.cores}`
          },
          onBuy: () => {
            !async function() {
              const hh = function(hh) {
                  return `creatorMembership:${hh}`
                }(xh),
                bh = await (null === Vh ? Kh(Yh, hh) : mh(Vh.from, Yh, hh));
              "completed" === (null === bh || void 0 === bh ? void 0 : bh.kind) && Zh()
            }()
          },
          children: nh(null === Vh ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, Hb.f)() && (0, wh.jsx)(Hb.e, {
          pkg: Yh.pkg
        })]
      })
    }

    function fb(hh) {
      var bh, Bh;
      let {
        cores: xh,
        appStorePlanChange: Vh,
        tooFewSold: kh,
        ...Oh
      } = hh;
      const vh = (0, ob.f)(Rb.m, !0),
        Zh = (0, nb.i)(vh),
        Rh = null !== (bh = null === (Bh = vh.subscription) || void 0 === Bh ? void 0 : Bh.storePage) && void 0 !== bh ? bh : null;
      if (vh.loading) return (0, wh.jsx)(ch, {});
      if (vh.loadFailed && !vh.loaded) return (0, wh.jsx)(zh, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: vh.reload
      });
      if (null === Zh) {
        const hh = Vh && (0, Hb.f)() && "appStore" === (null === Rh || void 0 === Rh ? void 0 : Rh.store) ? Rh.url : null;
        return null === hh ? Oh.noPlan : (0, wh.jsx)(Xb, {
          url: hh,
          cores: xh,
          sku: Oh.sku,
          tooFewSold: kh
        })
      }
      return (0, wh.jsx)(tb, {
        ...Oh,
        upgrading: {
          from: Zh,
          cores: xh
        },
        heldPlan: null,
        tooFewSold: Oh.noPlan
      })
    }

    function Xb(hh) {
      let {
        url: bh,
        cores: Bh,
        sku: xh,
        tooFewSold: Vh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), {
        plans: Oh,
        loadFailed: Zh,
        retry: Rh
      } = (0, nb.c)(vh.c, {
        inPopup: !0
      });
      return Zh ? (0, wh.jsx)(zh, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Rh
      }) : null === Oh ? (0, wh.jsx)(ch, {}) : null === (0, Rb.n)(Oh, Bh) ? Vh : (0, wh.jsx)(Xh._, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: xh
        },
        onClick: () => {
          (0, Wb.g)(bh).catch((() => {}))
        },
        children: kh("memberCores:changePlanInStore", {
          store: Zb.p.appStore
        })
      })
    }
    var Kb = Bh(10573);
    const mb = {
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

    function wb(hh) {
      let {
        shortfall: bh,
        plural: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, oh.D)(), kh = mb.freeFrom[Bh];
      return (0, wh.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: xh(kh, {
          memberships: (0, kb.d)(Vh.code, kh, bh.toEnd),
          date: (0, Bb.b)(Vh.code, kh, bh.until)
        })
      })
    }

    function lb(hh) {
      let {
        shortfall: bh,
        price: Bh,
        item: xh,
        sku: Vh,
        onOpenMemberCores: kh,
        onPaid: Oh,
        onLogIn: vh
      } = hh;
      const {
        t: Zh
      } = (0, oh.D)(), Rh = (0, nh.useMemberCorePlansSold)(), Wh = 1 === bh.shortBy ? "one" : "other", Th = mb["ownTooFew" === bh.kind ? "more" : "free"][Wh], Hh = (0, wh.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Zh(Th, {
          count: bh.shortBy
        })
      }), th = (0, wh.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Zh("creatorPurchase:coresNotSoldHere")
      }), fh = Rh && (0, Kb.g)(bh), Kh = hh => (0, wh.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Zh("creatorPurchase:noPlanGivesCores", {
          cores: String(hh)
        })
      }), mh = (0, wh.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Zh("creatorPurchase:coresRanOutHint")
      }), lh = Rh && bh.upgradeTo <= xb.D[xb.D.length - 1], Ch = (0, wh.jsx)(Xh._, {
        className: "CreatorPurchaseMemberCores",
        href: Vb.g,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: Vh
        },
        onClick: kh,
        children: Zh("memberCores:title")
      }), ih = Rh && "ownTooFew" === bh.kind && !fh, Yh = (0, wh.jsxs)(wh.Fragment, {
        children: [(0, wh.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Zh("creatorPurchase:planCantGrow")
        }), Ch]
      }), Qh = (0, wh.jsxs)(wh.Fragment, {
        children: ["locked" === bh.kind && (0, wh.jsx)(wb, {
          shortfall: bh,
          plural: Wh
        }), "freeable" === bh.kind && (0, wh.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Zh(mb.freeHint[Wh])
        })]
      });
      return (0, Kb.o)(bh, Rh) ? (0, wh.jsx)(tb, {
        item: xh,
        coresNeeded: Bh,
        sku: Vh,
        upgrading: null,
        heldPlan: (0, wh.jsxs)(wh.Fragment, {
          children: [Hh, mh, Ch]
        }),
        noPlan: (0, wh.jsxs)(wh.Fragment, {
          children: [Hh, th]
        }),
        tooFewSold: (0, wh.jsxs)(wh.Fragment, {
          children: [Hh, Kh(Bh)]
        }),
        onPaid: Oh,
        onLogIn: vh
      }) : (0, wh.jsxs)(wh.Fragment, {
        children: [Hh, "ownTooFew" === bh.kind && !Rh && th, !lh && Qh, fh && mh, ("freeable" === bh.kind || "locked" === bh.kind || fh || ih && !lh) && Ch, lh && (0, wh.jsx)(fb, {
          cores: bh.upgradeTo,
          item: xh,
          coresNeeded: Bh,
          sku: Vh,
          noPlan: ih ? Yh : Qh,
          appStorePlanChange: !fh,
          tooFewSold: (0, wh.jsxs)(wh.Fragment, {
            children: [Kh(bh.upgradeTo), ih && Ch, !ih && Qh]
          }),
          onPaid: Oh,
          onLogIn: vh
        })]
      })
    }
    const Cb = {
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
      ib = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Yb = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function Qb() {
      return uh.c.refetchWhileShown()
    }

    function Lb(hh) {
      let {
        price: bh,
        item: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, oh.D)(), kh = (0, bb.c)(6e4), Oh = 1 === bh ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, wh.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: xh(Oh, {
          count: bh,
          item: Bh,
          date: (0, Bb.b)(Vh.code, Oh, kh + Eh.f)
        })
      })
    }

    function pb(hh) {
      const {
        t: bh
      } = (0, oh.D)(), {
        prompt: Bh
      } = hh;
      return Bh.isHeld ? (0, wh.jsx)(db, {
        prompt: Bh,
        title: bh("creatorPurchase:titleMember", {
          item: Bh.name
        }),
        children: (0, wh.jsx)(Xh.l, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: hh.onClose,
          children: bh("creatorPurchase:ok")
        })
      }) : Bh.isTest || Eh.j ? (0, wh.jsx)(Ib, {
        ...hh
      }) : (0, wh.jsx)(db, {
        prompt: Bh,
        title: bh("creatorPurchase:titleJoin", {
          item: Bh.name
        }),
        children: (0, wh.jsx)(Dh, {
          ending: Yb,
          item: Bh.name
        })
      })
    }

    function db(hh) {
      let {
        prompt: bh,
        title: Bh,
        children: xh
      } = hh;
      return (0, wh.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, wh.jsx)(Nh, {
          title: Bh,
          aside: null
        }), (0, wh.jsx)(sh, {
          prompt: bh,
          price: !1
        }), xh]
      })
    }

    function Ib(hh) {
      var bh, Bh;
      let {
        prompt: xh,
        buy: Vh,
        onOpenMemberCores: kh,
        onLogIn: Oh
      } = hh;
      const {
        t: vh
      } = (0, oh.D)(), Zh = (0, hb.f)(uh.c, !1), {
        reading: Rh,
        read: nh
      } = Ph(uh.c, {
        skip: xh.isTest,
        watch: Qb
      }), Wh = (0, Hh.useCallback)((() => {
        nh()
      }), [nh]), {
        step: th,
        purchase: fh,
        onPaid: Xh
      } = yh({
        prompt: xh,
        buy: Vh,
        store: uh.c,
        data: Zh.data,
        spendable: hh => hh.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Cb,
        gaveUp: ib,
        onShort: Wh
      }), Kh = Rh || Zh.failed ? null : Zh.data, mh = null === Kh && !xh.isTest, lh = xh.isTest || null === Kh ? null : (0, Kb.d)(Kh, xh.price, Date.now()), ih = "choose" === th.kind && mh && Zh.failed && !Rh, Yh = xh.name, Qh = xh.isTest || Zh.failed && !Rh || "ended" === th.kind ? 0 : null !== (bh = null === (Bh = Zh.data) || void 0 === Bh ? void 0 : Bh.freeCores) && void 0 !== bh ? bh : 0, Lh = "choose" === th.kind && null === lh && !ih, ph = ("choose" === th.kind || "awaiting" === th.kind) && !Lh;
      return (0, wh.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, wh.jsx)(Nh, {
          title: vh("creatorPurchase:titleJoin", {
            item: Yh
          }),
          aside: Qh > 0 && (0, wh.jsx)(Th.b, {
            amount: Qh,
            className: "CreatorPurchaseBalance"
          })
        }), (0, wh.jsx)(sh, {
          prompt: xh,
          price: ph && (0, wh.jsx)(Th.b, {
            amount: xh.price,
            className: "CreatorPurchasePrice"
          })
        }), xh.isTest && (0, wh.jsx)(gh, {
          kind: "membership"
        }), ih && (0, wh.jsx)(zh, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            nh()
          }
        }), "choose" === th.kind && null !== lh && (0, wh.jsx)(lb, {
          shortfall: lh,
          price: xh.price,
          item: Yh,
          sku: xh.sku,
          onOpenMemberCores: kh,
          onPaid: Xh,
          onLogIn: Oh
        }), Lh && (0, wh.jsxs)(wh.Fragment, {
          children: [!xh.isTest && (0, wh.jsx)(Lb, {
            price: xh.price,
            item: Yh
          }), (0, wh.jsx)(Ch, {
            disabled: mh,
            loading: mh,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: xh.sku
            },
            onBuy: fh,
            children: (0, wh.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [vh("creatorPurchase:join"), (0, wh.jsx)("span", {
                children: "\xb7"
              }), (0, wh.jsx)(Th.b, {
                amount: xh.price
              })]
            })
          }, mh ? "awaitingCores" : "ready")]
        }), ("awaiting" === th.kind || "buying" === th.kind) && (0, wh.jsx)(qh, {
          hint: "awaiting" === th.kind ? vh("creatorPurchase:awaitingCores") : vh("creatorPurchase:joining", {
            item: Yh
          }),
          label: vh("creatorPurchase:join")
        }), "ended" === th.kind && (0, wh.jsx)(Dh, {
          ending: th.ending,
          item: Yh
        })]
      })
    }
    const Jb = 600,
      Sb = [{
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

    function ab(hh) {
      let {
        prompt: bh,
        gate: Bh,
        close: xh
      } = hh;
      const {
        t: Vh
      } = (0, oh.D)(), {
        wrapperProps: kh
      } = mh(Bh);
      return (0, wh.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Jb}ms`
        },
        children: [(0, wh.jsx)(Nh, {
          title: Vh("creatorPurchase:got", {
            item: bh.name
          }),
          aside: bh.isTest && (0, wh.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: Vh("creatorPurchase:testBadge")
          })
        }), (0, wh.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, wh.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, wh.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, wh.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: Sb.map(((hh, bh) => {
                let {
                  angle: Bh,
                  reach: xh,
                  delayMs: Vh,
                  colour: kh,
                  size: Oh,
                  spin: vh
                } = hh;
                const Zh = Bh * Math.PI / 180;
                return (0, wh.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${kh}`,
                  style: {
                    "--x": Math.cos(Zh) * xh,
                    "--y": Math.sin(Zh) * xh,
                    "--angle": `${Bh}deg`,
                    "--delay": `${Vh}ms`,
                    "--size": Oh,
                    "--spin": `${vh}deg`
                  }
                }, bh)
              }))
            }), (0, wh.jsx)(Fh, {
              icon: bh.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, wh.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== bh.description && (0, wh.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: bh.description
            }), (0, wh.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...kh,
              children: (0, wh.jsx)(Xh.l, {
                padDefaultFocus: !0,
                onClick: () => {
                  Bh.takeClick() && xh()
                },
                children: Vh("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Nb(hh) {
      const {
        prompt: bh
      } = hh;
      let Bh = !1,
        xh = !1,
        Vh = () => {},
        nh = null;
      const oh = () => {
          nh ??= function(hh) {
            const bh = new Kh(Jb, (() => performance.now())),
              Bh = kh.NotificationProvider.showCustomPopup({
                body: Bh => (0, wh.jsx)(ab, {
                  prompt: hh,
                  gate: bh,
                  close: Bh
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  bh.isReady() && Bh.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Bh.tearDownNotification
          }(bh)
        },
        Wh = () => {
          xh || Vh()
        };

      function Th(hh) {
        return async bh => {
          xh = !0;
          try {
            const xh = await hh(bh);
            return "purchased" === xh && (Bh = !0, oh(), Vh()), xh
          } finally {
            xh = !1
          }
        }
      }
      const Hh = kh.NotificationProvider.showCustomPopup({
        body: bh => {
          Vh = bh;
          const Bh = () => {
            bh(), (0, vh.c)()
          };
          return "membership" === hh.kind ? (0, wh.jsx)(pb, {
            prompt: hh.prompt,
            buy: Th(hh.buy),
            onOpenMemberCores: () => {
              bh(), (0, Rh.b)(hh.prompt)
            },
            onLogIn: Bh,
            onClose: bh
          }) : (0, wh.jsx)(Mh, {
            prompt: hh.prompt,
            buy: Th(hh.buy),
            onLogIn: Bh,
            onOpenStore: () => {
              bh(), (0, Zh.s)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: Wh,
        onExitButton: Wh,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: Hh.getResult().then((() => (Bh || bh.isHeld || (0, Oh.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: bh.sku
        }), Bh ? "purchased" : "declined"))),
        showSuccess: oh,
        close: () => {
          var hh;
          Hh.tearDownNotification(), null === (hh = nh) || void 0 === hh || hh()
        }
      }
    }
    const gb = 24e4;
    let Fb = null;

    function sb(hh, bh) {
      const Bh = hh.waitingBuy;
      hh.waitingBuy = null, null === Bh || void 0 === Bh || Bh.settle(bh)
    }

    function qb(hh, bh) {
      xh.gameBridge.send("answerCreatorPurchase", {
        Sv: hh,
        accepted: !0,
        av: bh
      })
    }

    function zb(hh) {
      xh.gameBridge.send("answerCreatorPurchase", {
        Sv: hh,
        accepted: !1,
        av: 0
      })
    }

    function cb(hh) {
      return "notEnoughCores" === hh || "alreadyMember" === hh ? (console.warn(`Creator purchase: a product prompt got the membership state ${hh}`), "failed") : hh
    }

    function Db(hh) {
      return "notEnough" === hh ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : hh
    }

    function jb(hh, bh) {
      const Bh = {
          sku: hh.cpSku,
          name: hh.cpName,
          description: hh.cpDescription,
          icon: hh.cpIcon,
          price: hh.cpPrice,
          gameName: hh.cpGameName,
          isTest: hh.cpIsTest,
          isHeld: hh.cpIsHeld
        },
        xh = hh => Bh => function(hh, bh, Bh) {
          return new Promise((xh => {
            const Vh = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${hh.Sv}`), sb(hh, "failed")
            }), gb);
            hh.waitingBuy = {
              av: bh,
              settle: hh => {
                clearTimeout(Vh), xh(Bh(hh))
              }
            }, qb(hh.Sv, bh)
          }))
        }(bh, Bh, hh);
      return "product" === hh.cpProductKind ? {
        kind: "product",
        prompt: Bh,
        buy: xh(cb)
      } : {
        kind: "membership",
        prompt: Bh,
        buy: xh(Db)
      }
    }

    function eb(hh) {
      const bh = hh;
      "prompt" === bh.cpMsg ? function(hh) {
        var bh;
        if ((null === (bh = Fb) || void 0 === bh ? void 0 : bh.Sv) === hh.cpPromptId) return void(Fb.declined ? zb(Fb.Sv) : null !== Fb.waitingBuy && qb(Fb.Sv, Fb.waitingBuy.av));
        const Bh = {
            Sv: hh.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          xh = Nb(jb(hh, Bh));
        Bh.close = xh.close, Bh.showSuccess = xh.showSuccess, Fb = Bh, (0, Vh.b)((() => {
          Bh.ended = !0, xh.close(), sb(Bh, "failed"), Fb === Bh && (Fb = null)
        })), xh.result.then((hh => {
          "declined" !== hh || Bh.ended || (Bh.declined = !0, zb(Bh.Sv))
        }))
      }(bh) : "state" === bh.cpMsg ? function(hh) {
        const {
          cpPromptId: bh,
          cpState: Bh
        } = hh, xh = Fb, Vh = "notEnough" === Bh || "notEnoughCores" === Bh;
        (null === xh || void 0 === xh ? void 0 : xh.Sv) !== bh || xh.ended || Vh && null === xh.waitingBuy || (Vh || (xh.ended = !0), "closed" === Bh || null === xh.waitingBuy ? xh.close() : "purchased" === Bh && xh.showSuccess(), sb(xh, "closed" === Bh ? "failed" : Bh))
      }(bh) : console.warn("Creator purchase: unknown game message", hh)
    }
  },
  10573: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return hh.active.reduce(((hh, bh) => hh + bh.cores), bh)
    }

    function Vh(hh, bh, Bh) {
      const Vh = bh - hh.freeCores;
      if (Vh <= 0) return null;
      const kh = xh(hh, bh);
      if (hh.ownedCores < bh) return {
        shortBy: Vh,
        kind: "ownTooFew",
        owned: hh.ownedCores,
        delegated: kh - bh,
        upgradeTo: kh
      };
      const Oh = kh - hh.ownedCores;
      let vh = 0;
      const Zh = [],
        Rh = [];
      for (const xh of hh.active) xh.unlocked || xh.lockedUntil <= Bh ? (vh += xh.cores, Zh.push(xh)) : Rh.push(xh);
      if (vh >= Oh) return {
        shortBy: Vh,
        kind: "freeable",
        upgradeTo: kh
      };
      Rh.sort(((hh, bh) => hh.lockedUntil - bh.lockedUntil));
      let nh = Bh;
      for (const xh of Rh) {
        if (vh >= Oh && xh.lockedUntil > nh) break;
        nh = xh.lockedUntil, Zh.push(xh), vh += xh.cores
      }
      Zh.sort(((hh, bh) => bh.cores - hh.cores));
      const oh = [];
      let Wh = 0,
        Th = 0;
      for (const [xh, fh] of Zh.entries()) {
        if (Wh >= Oh) break;
        oh.push(fh), Wh += fh.cores, Th = xh
      }
      const Hh = oh[oh.length - 1],
        th = Zh.findLast(((hh, bh) => bh > Th && Wh - Hh.cores + hh.cores >= Oh));
      return void 0 !== th && (oh[oh.length - 1] = th), {
        shortBy: Vh,
        kind: "locked",
        until: nh,
        toEnd: oh,
        upgradeTo: kh
      }
    }

    function kh(hh, bh) {
      return bh && "ownTooFew" === (null === hh || void 0 === hh ? void 0 : hh.kind) && 0 === hh.owned && 0 === hh.delegated
    }

    function Oh(hh) {
      return "ownTooFew" === hh.kind && 0 === hh.owned && hh.delegated > 0
    }
    Bh.d(bh, {
      d: () => Vh,
      g: () => Oh,
      k: () => xh,
      o: () => kh
    })
  },
  39877: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(52);
    const Vh = 2e3,
      kh = 10;

    function Oh(hh) {
      let {
        waiting: bh,
        store: Bh,
        data: Oh,
        arrived: vh,
        onArrived: Zh,
        onGaveUp: Rh
      } = hh;
      const nh = (0, xh.useRef)({
        arrived: vh,
        onArrived: Zh,
        onGaveUp: Rh
      });
      nh.current = {
        arrived: vh,
        onArrived: Zh,
        onGaveUp: Rh
      }, (0, xh.useEffect)((() => {
        bh && nh.current.arrived(Oh) && nh.current.onArrived()
      }), [bh, Oh]), (0, xh.useEffect)((() => {
        if (!bh) return;
        let hh, xh = !1,
          Oh = 0;
        const vh = () => {
            hh = setTimeout((() => {
              Zh()
            }), Vh)
          },
          Zh = async () => {
            Oh++, await Bh.refresh(), xh || nh.current.arrived(Bh.getState().data) || (Oh >= kh ? nh.current.onGaveUp() : vh())
          };
        return vh(), () => {
          xh = !0, clearTimeout(hh)
        }
      }), [bh, Bh])
    }
  },
  10591: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(1467);

    function Vh(hh, bh, Bh) {
      return (0, xh.g)(hh, bh, function(hh) {
        return 6e4 * Math.ceil(hh / 6e4)
      }(Bh), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10606: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(1467);

    function Vh(hh, bh, Bh) {
      const Vh = (0, xh.p)(hh, bh),
        kh = Bh.map((hh => {
          let {
            membershipName: bh,
            game: Bh
          } = hh;
          return null === Bh ? bh : (0, xh.w)(Vh, "memberCores:membershipInGame", {
            membership: bh,
            game: Bh.name
          })
        }));
      return new Intl.ListFormat(Vh, {
        type: "conjunction"
      }).format(kh)
    }
  },
  10534: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      g: () => Wh,
      i: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(3286),
      kh = Bh(1965),
      Oh = Bh(2139),
      vh = Bh(1388),
      Zh = Bh(1391);
    class Rh extends Vh.b {
      constructor() {
        super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
          retries: bh ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Oh.d, "memberships")
      }
      async end(hh) {
        const bh = {
            delegationId: hh
          },
          Bh = await this.send("/social/membercores/end", bh);
        return "ended" === Bh.outcome && this.refresh(), Bh
      }
      async endLockNow(hh) {
        const bh = {
          delegationId: hh
        };
        await this.send("/social/membercores/end-lock-now", bh), this.refresh()
      }
      async send(hh, bh) {
        return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const nh = new Rh;

    function oh() {
      const {
        userContext: hh
      } = (0, vh.e)();
      (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
      const bh = (0, Vh.f)(nh, !0);
      return bh.accountId === hh.whamm ? bh : {
        ...bh,
        data: null
      }
    }

    function Wh(hh, bh) {
      return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
    }
  },
  10539: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      g: () => Rh,
      h: () => Oh,
      j: () => nh,
      m: () => vh,
      n: () => kh
    });
    var xh = Bh(2773),
      Vh = Bh(10547);

    function kh(hh, bh) {
      var Bh;
      return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
    }

    function Oh(hh) {
      return hh.flatMap((hh => {
        const bh = (0, xh.I)(hh.productId);
        return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
          cores: bh,
          pkg: hh
        }]
      })).sort(((hh, bh) => hh.cores - bh.cores))
    }
    const vh = {
      entitlementId: xh.F,
      placementId: xh.J
    };

    function Zh(hh) {
      return hh.flatMap((hh => {
        const bh = (0, xh.I)(hh);
        return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
      }))
    }

    function Rh(hh, bh) {
      return hh.filter((hh => bh.includes(hh.cores)))
    }

    function nh(hh, bh, Bh) {
      if (null === hh) return new Map;
      let xh = [];
      return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
        let {
          delegationId: Bh
        } = bh;
        return [Bh, hh.date.at]
      })))
    }
  },
  10550: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      e: () => Th,
      i: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(2773),
      kh = Bh(5689),
      Oh = Bh(2748),
      vh = Bh(10534),
      Zh = Bh(10539),
      Rh = Bh(5911);

    function nh(hh) {
      return null !== hh && hh.info.store === (0, Oh.getBillingStore)()
    }

    function oh(hh) {
      return (0, xh.useMemo)((() => null === hh ? [] : (0, Zh.e)(hh)), [hh])
    }

    function Wh(hh) {
      let {
        subscription: bh,
        reload: Bh
      } = hh;
      const xh = oh(nh(bh) && (0, Oh.storeChangesPlansHere)() ? bh.actions.changeTo : null);
      return null === bh || 0 === xh.length ? null : {
        subscription: bh,
        levels: xh,
        reload: Bh
      }
    }

    function Th(hh) {
      let {
        subscription: bh
      } = hh;
      const Bh = nh(bh),
        xh = oh(Bh ? bh.actions.changeAtRenewalTo : null),
        kh = Bh ? bh.info.pendingProductId : null,
        Oh = null === kh ? null : (0, Vh.I)(kh);
      return null === bh || 0 === xh.length && null === Oh ? null : {
        subscription: bh,
        levels: xh,
        movingTo: Oh
      }
    }
    const Hh = {
      placementId: Vh.J,
      plan: {
        item: Vh.J
      },
      loadPreview: null
    };

    function th(hh) {
      let {
        inPopup: bh = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bh = (0, Oh.useMemberCorePlansSold)(),
        {
          offer: nh,
          purchaseUnderWay: oh,
          notice: Wh,
          subscribeHeld: Th,
          mountedRef: th,
          checkOut: fh,
          retry: Xh
        } = (0, Rh.d)(Hh, hh),
        [Kh, mh] = (0, xh.useState)(!1);
      let wh = null;
      async function lh(hh) {
        if (!(0, kh.f)() || bh) return !0;
        mh(!0);
        const Bh = await (0, kh.g)((0, Vh.H)(hh.cores), hh.pkg);
        return th.current && mh(!1), Bh && th.current
      }
      return Bh && "unavailable" !== (null === nh || void 0 === nh ? void 0 : nh.kind) ? "loaded" === (null === nh || void 0 === nh ? void 0 : nh.kind) && (wh = (0, Zh.h)(nh.packages)) : wh = [], {
        plans: wh,
        loadFailed: Bh && "loadFailed" === (null === nh || void 0 === nh ? void 0 : nh.kind),
        retry: Xh,
        purchaseUnderWay: oh || Kh,
        subscribeHeld: Th,
        notice: Wh,
        subscribePlan: async function(hh, bh) {
          if (!await lh(hh)) return null;
          const Bh = await fh(hh.pkg, bh);
          return "completed" === (null === Bh || void 0 === Bh ? void 0 : Bh.kind) && vh.c.refresh(), Bh
        },
        changePlan: async function(hh, bh, Bh) {
          if (!await lh(bh)) return null;
          const xh = await fh(bh.pkg, Bh, hh.subscription.key);
          return "completed" === (null === xh || void 0 === xh ? void 0 : xh.kind) && (vh.c.refresh(), th.current && hh.reload()), xh
        }
      }
    }
  },
  10555: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Xh,
      f: () => Kh
    });
    var xh = Bh(52),
      Vh = Bh(5407),
      kh = Bh(5404),
      Oh = Bh(119),
      vh = Bh(1388),
      Zh = Bh(2139),
      Rh = Bh(2748),
      nh = Bh(5458),
      oh = Bh(5714),
      Wh = Bh(5721),
      Th = Bh(5700),
      Hh = Bh(5382),
      th = Bh(5390);

    function fh(hh, bh) {
      let {
        customerInfo: Bh
      } = hh;
      const xh = (0, Oh.c)(Bh.entitlements, bh);
      if (void 0 !== xh) return Object.entries(Bh.subscriptions).find((hh => {
        let [, bh] = hh;
        return bh.productId === xh.productId && bh.store === xh.store && !(0, Vh.k)(bh.status)
      }))
    }

    function Xh(hh) {
      var bh;
      return null !== (bh = hh.pendingProductId) && void 0 !== bh ? bh : hh.productId
    }

    function Kh(hh, bh) {
      var Bh;
      const {
        userContext: Vh
      } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
      lh.current = hh;
      const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
      (0, xh.useEffect)((() => {
        if (!mh) return;
        let hh = !1;
        const bh = () => {
          (async function(hh) {
            var bh, Bh;
            const [xh, Vh] = await Promise.all([(0, th.getBillingClient)().getSubscriptions(), null === hh ? [] : (0, Hh.g)(hh.placementId)]), kh = void 0 === (null === hh || void 0 === hh ? void 0 : hh.renewalPlacementIdOf) ? void 0 : fh(xh, hh.entitlementId), Oh = void 0 === kh ? null : null !== (bh = null === hh || void 0 === hh || null === (Bh = hh.renewalPlacementIdOf) || void 0 === Bh ? void 0 : Bh.call(hh, Xh(kh[1]))) && void 0 !== bh ? bh : null;
            return [xh, null === Oh ? Vh : await (0, Hh.g)(Oh)]
          })(lh.current).then((bh => {
            let [Bh, xh] = bh;
            hh || (ih({
              for: Vh,
              answer: Bh,
              packages: xh
            }), Qh(!1))
          }), (bh => {
            console.error("Billing: loading the player's subscriptions failed:", bh), hh || Qh(!0)
          }))
        };
        bh();
        const Bh = Zh.d.addRefetchListener("billing", bh);
        return () => {
          hh = !0, Bh()
        }
      }), [mh, Vh, wh, Jh]);
      const ah = mh && null !== hh && null !== Ch && Ch.for === Vh,
        Nh = ah ? function(hh, bh, Bh, xh) {
          var Vh, vh;
          const Zh = (0, Th.d)(hh.customerInfo, bh, xh),
            nh = null === Zh ? void 0 : fh(hh, bh);
          if (null === Zh || void 0 === nh) return null;
          const [Wh, Hh] = nh, th = (0, Rh.getBillingStore)(), Kh = (0, Rh.getBillingSurface)(), mh = Xh(Hh), wh = Hh.store === th && null !== (Vh = Bh.find((hh => hh.productId === mh))) && void 0 !== Vh ? Vh : null;
          return {
            key: Wh,
            info: Hh,
            actions: (0, oh.o)(null !== (vh = (0, Oh.c)(hh.actions, Wh)) && void 0 !== vh ? vh : kh.u, Hh, Kh),
            date: Zh,
            pkg: wh,
            storePage: (0, oh.i)(Hh, Kh)
          }
        }(Ch.answer, hh.entitlementId, Ch.packages, Date.now()) : null;
      const gh = mh && null !== hh && Yh;
      return {
        subscription: Nh,
        loaded: ah,
        loading: mh && null !== hh && !ah && !gh,
        loadFailed: gh,
        busy: Lh,
        errorKey: dh,
        change: async function(hh, bh) {
          if (null === Nh || Lh || (0, Wh.b)(Vh)) return !1;
          if (void 0 !== bh && !await bh()) return !1;
          ph(!0), Ih(null);
          try {
            const bh = await
            function(hh, bh) {
              const Bh = (0, th.getBillingClient)();
              switch (bh) {
                case "cancel":
                  return Bh.cancelSubscription(hh);
                case "resume":
                  return Bh.resumeSubscription(hh);
                default:
                  return Bh.changeSubscriptionAtRenewal(hh, bh.changeAtRenewalTo)
              }
            }(Nh.key, hh);
            return ih((hh => null === hh ? null : {
              ...hh,
              for: Vh,
              answer: bh
            })), (0, nh.i)(), !1
          } catch (Bh) {
            return (0, Wh.f)(Bh, Ih), !0
          } finally {
            ph(!1)
          }
        },
        openManagePage: async function() {
          if (null !== Nh && !Lh && !(0, Wh.b)(Vh)) {
            ph(!0), Ih(null);
            try {
              await (0, Wh.e)(Nh.key)
            } catch (hh) {
              (0, Wh.f)(hh, Ih)
            } finally {
              ph(!1)
            }
          }
        },
        reload: function() {
          Qh(!1), Sh((hh => hh + 1))
        }
      }
    }
  },
  10281: (hh, bh, Bh) => {
    function xh(hh) {
      let bh = kh[hh];
      const Bh = hh.split(" ");
      if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
        const hh = Bh.join(" "),
          xh = Vh[hh];
        xh && (bh = xh)
      }
      return bh
    }
    Bh.d(bh, {
      e: () => kh,
      g: () => xh
    });
    const Vh = {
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
      kh = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
  10266: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Xh,
      i: () => Hh,
      j: () => oh,
      n: () => Wh
    });
    var xh = Bh(10274),
      Vh = Bh(10283),
      kh = Bh(10281),
      Oh = Bh(119);
    const vh = new Set(["Air", "Unloaded", "temp"]),
      Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Rh = new Set(xh.g);

    function nh(hh) {
      var bh;
      return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
    }

    function oh(hh) {
      return Rh.has(hh)
    }

    function Wh(hh) {
      return nh(hh) || oh(hh)
    }
    const Th = ["SuperGem", "MemberCore"];

    function Hh(hh) {
      return Th.includes(hh)
    }
    let th = null;

    function fh() {
      return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
    }

    function Xh(hh) {
      var bh, Bh;
      return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
    }
  },
  10547: (hh, bh, Bh) => {
    function xh(hh, bh) {
      let Bh = function(hh) {
        let bh = 0;
        for (const {
            cores: Bh
          }
          of hh) bh += Bh;
        return bh
      }(hh);
      const xh = [],
        Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
      for (const kh of Vh) {
        if (Bh <= bh) break;
        xh.push(kh), Bh -= kh.cores
      }
      return xh
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  10274: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      g: () => Vh
    });
    const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);