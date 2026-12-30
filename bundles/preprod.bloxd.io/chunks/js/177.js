export const id = 177;
export const ids = [177];
export const modules = {
  55472: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      onCreatorPurchaseGameMessage: () => ix
    });
    var am = Qm(2695),
      Xm = Qm(42654),
      Om = Qm(1805),
      nm = Qm(1969),
      gm = Qm(5811),
      Ym = Qm(4068),
      cm = Qm(6334);
    Qm(5567);
    var Km = Qm(2798),
      ym = Qm(1469),
      em = Qm(5522),
      Fm = Qm(4998),
      bm = Qm(54),
      Vm = Qm(1349),
      Dm = Qm.n(Vm),
      um = Qm(1934);
    class Pm {
      constructor(mm, xm) {
        this.delayMs = mm, this.now = xm, this.readyAt = null, this.pressStartedAt = null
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
        const mm = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === mm || mm >= this.readyAt)
      }
    }

    function tm(mm) {
      const [xm, Qm] = (0, bm.useState)(!1);
      return (0, bm.useEffect)((() => {
        mm.open();
        const xm = setTimeout((() => {
          Qm(!0)
        }), mm.delayMs);
        return () => {
          clearTimeout(xm)
        }
      }), [mm]), {
        ready: xm,
        wrapperProps: {
          "data-pad-arming": xm ? void 0 : "",
          onPointerDownCapture: () => {
            mm.pressStarted()
          },
          onKeyDownCapture: xm => {
            if ("Enter" === xm.key || " " === xm.key) return xm.repeat || !mm.isReady() ? (xm.preventDefault(), void xm.stopPropagation()) : void mm.pressStarted()
          }
        }
      }
    }
    var Jm = Qm(1375);
    const Am = 2100;

    function Zm(mm) {
      let {
        disabled: xm = !1,
        loading: Qm = !1,
        onBuy: am,
        analyticsClick: Xm,
        children: Om
      } = mm;
      const [gm] = (0, bm.useState)((() => new Pm(Am, (() => performance.now())))), {
        ready: Ym,
        wrapperProps: cm
      } = tm(gm);
      return (0, Jm.jsxs)("div", {
        className: Dm()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Ym
        }),
        ...cm,
        children: [(0, Jm.jsx)(um.l, {
          disabled: xm,
          loading: Qm,
          padDefaultFocus: !0,
          onClick: () => {
            gm.takeClick() && null === document.pointerLockElement && (Xm && (0, nm.reportAnalyticsClick)(Xm), am())
          },
          children: Om
        }), (0, Jm.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Am}ms`
          }
        })]
      })
    }
    var km = Qm(5603),
      om = Qm(5783),
      Sm = Qm(5875),
      Tm = Qm(5899),
      rm = Qm(3062),
      dm = Qm(10417),
      sm = Qm(1577),
      Gm = Qm(1835),
      fm = Qm(2873),
      hm = Qm(1949);

    function Um(mm) {
      let {
        title: xm,
        aside: Qm
      } = mm;
      return (0, Jm.jsxs)(sm.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, Jm.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: xm
        }), Qm]
      })
    }

    function Nm(mm) {
      let {
        kind: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)();
      return (0, Jm.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, Jm.jsx)("div", {
          children: Qm("creatorPurchase:testFree")
        }), "membership" === xm && (0, Jm.jsx)("div", {
          children: Qm("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function wm(mm) {
      let {
        icon: xm,
        className: Qm
      } = mm;
      return (0, Jm.jsxs)("div", {
        className: Qm,
        children: [(0, dm.h)(xm) && (0, Jm.jsx)(Gm.d, {
          name: xm
        }), !(0, dm.h)(xm) && (0, Jm.jsx)(fm.d, {
          itemName: xm,
          amount: 0
        })]
      })
    }

    function Im(mm) {
      let {
        prompt: xm,
        price: Qm
      } = mm;
      return (0, Jm.jsxs)("div", {
        className: Dm()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Qm)
        }),
        children: [(0, Jm.jsx)(wm, {
          icon: xm.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, Jm.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Jm.jsx)("b", {
            children: xm.name
          }), "" !== xm.description && (0, Jm.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: xm.description
          })]
        }), Qm]
      })
    }

    function Em(mm) {
      let {
        hint: xm,
        label: Qm
      } = mm;
      return (0, Jm.jsxs)(Jm.Fragment, {
        children: [(0, Jm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: xm
        }), (0, Jm.jsx)(um.l, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Qm
        })]
      })
    }

    function Bm(mm) {
      let {
        messageKey: xm,
        onRetry: Qm
      } = mm;
      return (0, Jm.jsx)(Tm.f, {
        messageKey: xm,
        retry: Qm,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function pm() {
      return (0, Jm.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, Jm.jsx)(hm.c, {})
      })
    }

    function lm(mm) {
      let {
        ending: {
          messageKey: xm,
          tone: Qm
        },
        item: am
      } = mm;
      const {
        t: Xm
      } = (0, ym.A)();
      return (0, Jm.jsx)("div", {
        className: Dm()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Qm
        }),
        children: Xm(xm, {
          item: am
        })
      })
    }

    function Mm(mm) {
      var xm;
      let {
        shortBy: Qm,
        source: am,
        onPaid: Xm,
        onLogIn: Om,
        onOpenStore: nm
      } = mm;
      const {
        t: gm
      } = (0, ym.A)(), {
        bundles: Ym,
        loadFailed: cm,
        retry: Km,
        purchaseUnderWay: em,
        notice: Vm,
        buyBundle: um
      } = (0, km.b)(Qm, Om, {
        tagsShown: !1
      }), [Pm, tm] = (0, bm.useState)(null);
      if (cm) return (0, Jm.jsx)(Bm, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: Km
      });
      if (!Ym) return (0, Jm.jsx)(pm, {});
      const {
        suggested: Am,
        covers: dm
      } = (0, om.e)(Ym, Qm), sm = null !== (xm = Am.find((mm => mm.sku === Pm))) && void 0 !== xm ? xm : Am[0], Gm = sm.amount - Qm, fm = dm ? sm === Am[0] ? "covers" : "upsell" : "short";
      return (0, Jm.jsxs)(Jm.Fragment, {
        children: [(0, Jm.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: Am.map((mm => {
            const xm = mm === sm;
            return (0, Jm.jsxs)("button", {
              type: "button",
              className: Dm()("CreatorPurchaseBundle", {
                Selected: xm
              }),
              "aria-pressed": xm,
              disabled: em,
              onClick: () => {
                tm(mm.sku)
              },
              children: [(0, Jm.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, Jm.jsx)(Fm.j, {
                  amount: mm.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), dm && mm !== Am[0] && (0, Jm.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: gm("creatorPurchase:recommended")
                })]
              }), (0, Jm.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, Sm.e)(mm.package)
              })]
            }, mm.sku)
          }))
        }), dm && Gm > 0 && (0, Jm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: gm("creatorPurchase:leftOver", {
            amount: Gm.toLocaleString()
          })
        }), !dm && (0, Jm.jsx)(rm.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: nm,
          children: gm("creatorPurchase:getMoreGems")
        }), (0, Jm.jsx)(Tm.c, {
          notice: Vm,
          className: "CreatorPurchaseNotice"
        }), (0, Jm.jsx)(Zm, {
          loading: em,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${sm.sku}:${fm}`
          },
          onBuy: () => {
            !async function(mm) {
              const xm = await um(mm, am);
              dm && "completed" === xm.kind && Xm()
            }(sm)
          },
          children: gm("general:buy")
        })]
      })
    }
    var im = Qm(3112),
      Wm = Qm(39846);

    function jm(mm) {
      let {
        prompt: xm,
        buy: Qm,
        store: am,
        data: Xm,
        spendable: Om,
        shortOutcome: nm,
        endings: gm,
        gaveUp: Ym,
        onShort: cm
      } = mm;
      const Km = (0, im.d)(),
        [ym, em] = (0, bm.useState)({
          kind: "choose"
        }),
        Fm = (0, bm.useCallback)((() => {
          (async () => {
            let mm;
            em({
              kind: "buying"
            });
            try {
              mm = await Qm(xm.price)
            } catch (Xm) {
              console.error("Creator purchase: sending failed", xm.sku, Xm), mm = "failed"
            }
            if ("purchased" !== mm) {
              if (Km.current) mm === nm ? (await cm(), Km.current && em({
                kind: "choose"
              })) : em({
                kind: "ended",
                ending: gm[mm]
              })
            } else xm.isTest || am.refresh()
          })()
        }), [Qm, gm, Km, cm, xm.isTest, xm.price, xm.sku, nm, am]);
      (0, Wm.c)({
        waiting: "awaiting" === ym.kind,
        store: am,
        data: Xm,
        arrived: mm => null !== mm && Om(mm) >= xm.price,
        onArrived: Fm,
        onGaveUp: () => {
          em({
            kind: "ended",
            ending: Ym
          })
        }
      });
      const Vm = (0, bm.useCallback)((() => {
        em((mm => "choose" === mm.kind ? {
          kind: "awaiting"
        } : mm))
      }), []);
      return {
        step: ym,
        purchase: Fm,
        onPaid: Vm
      }
    }

    function qm(mm) {
      let {
        skip: xm = !1,
        watch: Qm
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const am = (0, im.d)(),
        [Xm, Om] = (0, bm.useState)(!xm),
        nm = (0, bm.useCallback)((async () => {
          Om(!0), await mm.refresh(), am.current && Om(!1)
        }), [am, mm]);
      return (0, bm.useEffect)((() => {
        xm || nm()
      }), [nm, xm]), (0, bm.useEffect)((() => xm || null === Qm || void 0 === Qm ? void 0 : Qm()), [xm, Qm]), {
        reading: Xm,
        read: nm
      }
    }
    const zm = {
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
      Lm = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Cm() {
      return em.premiumCurrencyWalletStore.refresh()
    }

    function Rm(mm) {
      var xm, Qm;
      let {
        prompt: am,
        buy: Xm,
        onLogIn: Om,
        onOpenStore: nm
      } = mm;
      const {
        t: gm
      } = (0, ym.A)(), Ym = (0, Km.usePurchasesAllowed)(), cm = (0, em.usePremiumCurrencyWalletState)(), bm = null !== (xm = null === (Qm = cm.data) || void 0 === Qm ? void 0 : Qm.balance) && void 0 !== xm ? xm : null, Vm = qm(em.premiumCurrencyWalletStore, {
        skip: am.isTest
      }), {
        step: Dm,
        purchase: um,
        onPaid: Pm
      } = jm({
        prompt: am,
        buy: Xm,
        store: em.premiumCurrencyWalletStore,
        data: cm.data,
        spendable: mm => mm.balance,
        shortOutcome: "notEnough",
        endings: zm,
        gaveUp: Lm,
        onShort: Cm
      }), tm = am.isTest || null === bm ? 0 : am.price - bm, Am = null === bm && !am.isTest, km = "choose" === Dm.kind && Am && cm.failed && !Vm.reading, om = am.name, Sm = "choose" === Dm.kind && tm <= 0 && !km, Tm = ("choose" === Dm.kind || "awaiting" === Dm.kind) && !Sm;
      return (0, Jm.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Jm.jsx)(Um, {
          title: gm("creatorPurchase:title", {
            item: om
          }),
          aside: !am.isTest && !km && (0, Jm.jsx)(Fm.j, {
            amount: bm,
            className: "CreatorPurchaseBalance",
            children: (0, Jm.jsx)("span", {
              children: gm("creatorPurchase:owned")
            })
          })
        }), (0, Jm.jsx)(Im, {
          prompt: am,
          price: Tm && (0, Jm.jsx)(Fm.j, {
            amount: am.price,
            className: "CreatorPurchasePrice"
          })
        }), am.isTest && (0, Jm.jsx)(Nm, {
          kind: "product"
        }), km && (0, Jm.jsx)(Bm, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Vm.read()
          }
        }), "choose" === Dm.kind && tm > 0 && (0, Jm.jsxs)(Jm.Fragment, {
          children: [(0, Jm.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: gm("creatorPurchase:shortBy", {
              amount: tm.toLocaleString()
            })
          }), Ym && (0, Jm.jsx)(Mm, {
            shortBy: tm,
            source: (rm = am.sku, `creatorProduct:${rm}`),
            onPaid: Pm,
            onLogIn: Om,
            onOpenStore: nm
          })]
        }), Sm && (0, Jm.jsx)(Zm, {
          disabled: Am,
          loading: Am,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: am.sku
          },
          onBuy: um,
          children: (0, Jm.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [gm("general:buy"), (0, Jm.jsx)("span", {
              children: "\xb7"
            }), (0, Jm.jsx)(Fm.j, {
              amount: am.price
            })]
          })
        }, Am ? "awaitingBalance" : "ready"), ("awaiting" === Dm.kind || "buying" === Dm.kind) && (0, Jm.jsx)(Em, {
          hint: "awaiting" === Dm.kind ? gm("creatorPurchase:awaitingGems") : gm("creatorPurchase:buying", {
            item: om
          }),
          label: gm("general:buy")
        }), "ended" === Dm.kind && (0, Jm.jsx)(lm, {
          ending: Dm.ending,
          item: om
        })]
      });
      var rm
    }
    var Hm = Qm(2826),
      mx = Qm(10707),
      xx = Qm(3370),
      Qx = Qm(6390),
      ax = Qm(10760),
      Xx = Qm(2833),
      Ox = Qm(3315),
      nx = Qm(10770),
      gx = Qm(135),
      Yx = Qm(5942),
      vx = Qm(5977),
      cx = Qm(10712),
      Kx = Qm(10719),
      yx = Qm(10725),
      ex = Qm(4965),
      Fx = Qm(6162),
      bx = Qm(5937);

    function Vx(mm) {
      let {
        item: xm,
        coresNeeded: Qm,
        sku: am,
        upgrading: Xm,
        heldPlan: Om,
        noPlan: nm,
        tooFewSold: gm,
        onPaid: Ym,
        onLogIn: cm
      } = mm;
      const {
        t: Km
      } = (0, ym.A)(), {
        plans: em,
        loadFailed: Fm,
        retry: bm,
        purchaseUnderWay: Vm,
        subscribeHeld: Dm,
        notice: um,
        subscribePlan: Pm,
        changePlan: tm
      } = (0, Kx.b)(cm, {
        inPopup: !0
      }), Am = (0, yx.f)(cx.n, null !== Om), km = null !== Am.subscription && Am.subscription.info.currentPeriodEnd <= Date.now();
      if (Fm) return (0, Jm.jsx)(Bm, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: bm
      });
      if (null === em || Am.loading) return (0, Jm.jsx)(pm, {});
      if (null !== Om && km) return Om;
      const om = null === Xm ? (0, cx.r)(em, Qm) : (0, cx.r)((0, cx.f)(em, Xm.from.levels), Xm.cores);
      if (null === om) return 0 === em.length ? nm : gm;
      const Sm = (0, Yx.f)(Km, om.pkg, "long"),
        rm = 1 === Qm;
      let dm = "creatorPurchase:planNeedsBigger";
      return om.cores === Qm && (dm = rm ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, Jm.jsxs)(Jm.Fragment, {
        children: [null === Xm && (0, Jm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Km(dm, {
            item: xm,
            count: Qm,
            cores: om.cores,
            price: Sm,
            lock: (0, gx.R)(Hm.f)
          })
        }), (0, Jm.jsx)(Tm.c, {
          notice: um,
          className: "CreatorPurchaseNotice"
        }), (null === um || void 0 === um ? void 0 : um.offersRestore) && (0, Jm.jsx)(Fx.f, {}), (0, Jm.jsx)(Zm, {
          disabled: Dm,
          loading: Vm,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${am}:${om.cores}`
          },
          onBuy: () => {
            !async function() {
              const mm = function(mm) {
                  return `creatorMembership:${mm}`
                }(am),
                xm = await (null === Xm ? Pm(om, mm) : tm(Xm.from, om, mm));
              "completed" === (null === xm || void 0 === xm ? void 0 : xm.kind) && Ym()
            }()
          },
          children: Km(null === Xm ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, bx.h)() && (0, Jm.jsx)(bx.d, {
          pkg: om.pkg
        })]
      })
    }

    function Dx(mm) {
      var xm, Qm;
      let {
        cores: am,
        appStorePlanChange: Xm,
        tooFewSold: Om,
        ...nm
      } = mm;
      const gm = (0, yx.f)(cx.n, !0),
        Ym = (0, Kx.h)(gm),
        cm = null !== (xm = null === (Qm = gm.subscription) || void 0 === Qm ? void 0 : Qm.storePage) && void 0 !== xm ? xm : null;
      if (gm.loading) return (0, Jm.jsx)(pm, {});
      if (gm.loadFailed && !gm.loaded) return (0, Jm.jsx)(Bm, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: gm.reload
      });
      if (null === Ym) {
        const mm = Xm && (0, bx.h)() && "appStore" === (null === cm || void 0 === cm ? void 0 : cm.store) ? cm.url : null;
        return null === mm ? nm.noPlan : (0, Jm.jsx)(ux, {
          url: mm,
          cores: am,
          sku: nm.sku,
          tooFewSold: Om
        })
      }
      return (0, Jm.jsx)(Vx, {
        ...nm,
        upgrading: {
          from: Ym,
          cores: am
        },
        heldPlan: null,
        tooFewSold: nm.noPlan
      })
    }

    function ux(mm) {
      let {
        url: xm,
        cores: Qm,
        sku: am,
        tooFewSold: Xm
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), {
        plans: nm,
        loadFailed: Ym,
        retry: cm
      } = (0, Kx.b)(gm.c, {
        inPopup: !0
      });
      return Ym ? (0, Jm.jsx)(Bm, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: cm
      }) : null === nm ? (0, Jm.jsx)(pm, {}) : null === (0, cx.r)(nm, Qm) ? Xm : (0, Jm.jsx)(um._, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: am
        },
        onClick: () => {
          (0, ex.f)(xm).catch((() => {}))
        },
        children: Om("memberCores:changePlanInStore", {
          store: vx.u.appStore
        })
      })
    }
    var Px = Qm(10742);
    const tx = {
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

    function Jx(mm) {
      let {
        shortfall: xm,
        plural: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, ym.A)(), Om = tx.freeFrom[Qm];
      return (0, Jm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: am(Om, {
          memberships: (0, nx.c)(Xm.code, Om, xm.toEnd),
          date: (0, ax.d)(Xm.code, Om, xm.until)
        })
      })
    }

    function Ax(mm) {
      let {
        shortfall: xm,
        price: Qm,
        item: am,
        sku: Xm,
        onOpenMemberCores: Om,
        onPaid: nm,
        onLogIn: gm
      } = mm;
      const {
        t: Ym
      } = (0, ym.A)(), cm = (0, Km.useMemberCorePlansSold)(), em = 1 === xm.shortBy ? "one" : "other", Fm = tx["ownTooFew" === xm.kind ? "more" : "free"][em], bm = (0, Jm.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Ym(Fm, {
          count: xm.shortBy
        })
      }), Vm = (0, Jm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Ym("creatorPurchase:coresNotSoldHere")
      }), Dm = cm && (0, Px.h)(xm), Pm = mm => (0, Jm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Ym("creatorPurchase:noPlanGivesCores", {
          cores: String(mm)
        })
      }), tm = (0, Jm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Ym("creatorPurchase:coresRanOutHint")
      }), Am = cm && xm.upgradeTo <= Xx.A[Xx.A.length - 1], Zm = (0, Jm.jsx)(um._, {
        className: "CreatorPurchaseMemberCores",
        href: Ox.f,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: Xm
        },
        onClick: Om,
        children: Ym("memberCores:title")
      }), km = cm && "ownTooFew" === xm.kind && !Dm, om = (0, Jm.jsxs)(Jm.Fragment, {
        children: [(0, Jm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Ym("creatorPurchase:planCantGrow")
        }), Zm]
      }), Sm = (0, Jm.jsxs)(Jm.Fragment, {
        children: ["locked" === xm.kind && (0, Jm.jsx)(Jx, {
          shortfall: xm,
          plural: em
        }), "freeable" === xm.kind && (0, Jm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Ym(tx.freeHint[em])
        })]
      });
      return (0, Px.m)(xm, cm) ? (0, Jm.jsx)(Vx, {
        item: am,
        coresNeeded: Qm,
        sku: Xm,
        upgrading: null,
        heldPlan: (0, Jm.jsxs)(Jm.Fragment, {
          children: [bm, tm, Zm]
        }),
        noPlan: (0, Jm.jsxs)(Jm.Fragment, {
          children: [bm, Vm]
        }),
        tooFewSold: (0, Jm.jsxs)(Jm.Fragment, {
          children: [bm, Pm(Qm)]
        }),
        onPaid: nm,
        onLogIn: gm
      }) : (0, Jm.jsxs)(Jm.Fragment, {
        children: [bm, "ownTooFew" === xm.kind && !cm && Vm, !Am && Sm, Dm && tm, ("freeable" === xm.kind || "locked" === xm.kind || Dm || km && !Am) && Zm, Am && (0, Jm.jsx)(Dx, {
          cores: xm.upgradeTo,
          item: am,
          coresNeeded: Qm,
          sku: Xm,
          noPlan: km ? om : Sm,
          appStorePlanChange: !Dm,
          tooFewSold: (0, Jm.jsxs)(Jm.Fragment, {
            children: [Pm(xm.upgradeTo), km && Zm, !km && Sm]
          }),
          onPaid: nm,
          onLogIn: gm
        })]
      })
    }
    const Zx = {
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
      kx = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      ox = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function Sx() {
      return mx.b.refetchWhileShown()
    }

    function Tx(mm) {
      let {
        price: xm,
        item: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, ym.A)(), Om = (0, Qx.b)(6e4), nm = 1 === xm ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, Jm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: am(nm, {
          count: xm,
          item: Qm,
          date: (0, ax.d)(Xm.code, nm, Om + Hm.f)
        })
      })
    }

    function rx(mm) {
      const {
        t: xm
      } = (0, ym.A)(), {
        prompt: Qm
      } = mm;
      return Qm.isHeld ? (0, Jm.jsx)(dx, {
        prompt: Qm,
        title: xm("creatorPurchase:titleMember", {
          item: Qm.name
        }),
        children: (0, Jm.jsx)(um.l, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: mm.onClose,
          children: xm("creatorPurchase:ok")
        })
      }) : Qm.isTest || Hm.h ? (0, Jm.jsx)(sx, {
        ...mm
      }) : (0, Jm.jsx)(dx, {
        prompt: Qm,
        title: xm("creatorPurchase:titleJoin", {
          item: Qm.name
        }),
        children: (0, Jm.jsx)(lm, {
          ending: ox,
          item: Qm.name
        })
      })
    }

    function dx(mm) {
      let {
        prompt: xm,
        title: Qm,
        children: am
      } = mm;
      return (0, Jm.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Jm.jsx)(Um, {
          title: Qm,
          aside: null
        }), (0, Jm.jsx)(Im, {
          prompt: xm,
          price: !1
        }), am]
      })
    }

    function sx(mm) {
      var xm, Qm;
      let {
        prompt: am,
        buy: Xm,
        onOpenMemberCores: Om,
        onLogIn: nm
      } = mm;
      const {
        t: gm
      } = (0, ym.A)(), Ym = (0, xx.f)(mx.b, !1), {
        reading: cm,
        read: Km
      } = qm(mx.b, {
        skip: am.isTest,
        watch: Sx
      }), em = (0, bm.useCallback)((() => {
        Km()
      }), [Km]), {
        step: Vm,
        purchase: Dm,
        onPaid: um
      } = jm({
        prompt: am,
        buy: Xm,
        store: mx.b,
        data: Ym.data,
        spendable: mm => mm.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Zx,
        gaveUp: kx,
        onShort: em
      }), Pm = cm || Ym.failed ? null : Ym.data, tm = null === Pm && !am.isTest, Am = am.isTest || null === Pm ? null : (0, Px.d)(Pm, am.price, Date.now()), km = "choose" === Vm.kind && tm && Ym.failed && !cm, om = am.name, Sm = am.isTest || Ym.failed && !cm || "ended" === Vm.kind ? 0 : null !== (xm = null === (Qm = Ym.data) || void 0 === Qm ? void 0 : Qm.freeCores) && void 0 !== xm ? xm : 0, Tm = "choose" === Vm.kind && null === Am && !km, rm = ("choose" === Vm.kind || "awaiting" === Vm.kind) && !Tm;
      return (0, Jm.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Jm.jsx)(Um, {
          title: gm("creatorPurchase:titleJoin", {
            item: om
          }),
          aside: Sm > 0 && (0, Jm.jsx)(Fm.e, {
            amount: Sm,
            className: "CreatorPurchaseBalance"
          })
        }), (0, Jm.jsx)(Im, {
          prompt: am,
          price: rm && (0, Jm.jsx)(Fm.e, {
            amount: am.price,
            className: "CreatorPurchasePrice"
          })
        }), am.isTest && (0, Jm.jsx)(Nm, {
          kind: "membership"
        }), km && (0, Jm.jsx)(Bm, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            Km()
          }
        }), "choose" === Vm.kind && null !== Am && (0, Jm.jsx)(Ax, {
          shortfall: Am,
          price: am.price,
          item: om,
          sku: am.sku,
          onOpenMemberCores: Om,
          onPaid: um,
          onLogIn: nm
        }), Tm && (0, Jm.jsxs)(Jm.Fragment, {
          children: [!am.isTest && (0, Jm.jsx)(Tx, {
            price: am.price,
            item: om
          }), (0, Jm.jsx)(Zm, {
            disabled: tm,
            loading: tm,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: am.sku
            },
            onBuy: Dm,
            children: (0, Jm.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [gm("creatorPurchase:join"), (0, Jm.jsx)("span", {
                children: "\xb7"
              }), (0, Jm.jsx)(Fm.e, {
                amount: am.price
              })]
            })
          }, tm ? "awaitingCores" : "ready")]
        }), ("awaiting" === Vm.kind || "buying" === Vm.kind) && (0, Jm.jsx)(Em, {
          hint: "awaiting" === Vm.kind ? gm("creatorPurchase:awaitingCores") : gm("creatorPurchase:joining", {
            item: om
          }),
          label: gm("creatorPurchase:join")
        }), "ended" === Vm.kind && (0, Jm.jsx)(lm, {
          ending: Vm.ending,
          item: om
        })]
      })
    }
    const Gx = 600,
      fx = [{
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

    function hx(mm) {
      let {
        prompt: xm,
        gate: Qm,
        close: am
      } = mm;
      const {
        t: Xm
      } = (0, ym.A)(), {
        wrapperProps: Om
      } = tm(Qm);
      return (0, Jm.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Gx}ms`
        },
        children: [(0, Jm.jsx)(Um, {
          title: Xm("creatorPurchase:got", {
            item: xm.name
          }),
          aside: xm.isTest && (0, Jm.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: Xm("creatorPurchase:testBadge")
          })
        }), (0, Jm.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, Jm.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, Jm.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, Jm.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: fx.map(((mm, xm) => {
                let {
                  angle: Qm,
                  reach: am,
                  delayMs: Xm,
                  colour: Om,
                  size: nm,
                  spin: gm
                } = mm;
                const Ym = Qm * Math.PI / 180;
                return (0, Jm.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${Om}`,
                  style: {
                    "--x": Math.cos(Ym) * am,
                    "--y": Math.sin(Ym) * am,
                    "--angle": `${Qm}deg`,
                    "--delay": `${Xm}ms`,
                    "--size": nm,
                    "--spin": `${gm}deg`
                  }
                }, xm)
              }))
            }), (0, Jm.jsx)(wm, {
              icon: xm.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, Jm.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== xm.description && (0, Jm.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: xm.description
            }), (0, Jm.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...Om,
              children: (0, Jm.jsx)(um.l, {
                padDefaultFocus: !0,
                onClick: () => {
                  Qm.takeClick() && am()
                },
                children: Xm("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Ux(mm) {
      const {
        prompt: xm
      } = mm;
      let Qm = !1,
        am = !1,
        Xm = () => {},
        Km = null;
      const ym = () => {
          Km ??= function(mm) {
            const xm = new Pm(Gx, (() => performance.now())),
              Qm = Om.NotificationProvider.showCustomPopup({
                body: Qm => (0, Jm.jsx)(hx, {
                  prompt: mm,
                  gate: xm,
                  close: Qm
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  xm.isReady() && Qm.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Qm.tearDownNotification
          }(xm)
        },
        em = () => {
          am || Xm()
        };

      function Fm(mm) {
        return async xm => {
          am = !0;
          try {
            const am = await mm(xm);
            return "purchased" === am && (Qm = !0, ym(), Xm()), am
          } finally {
            am = !1
          }
        }
      }
      const bm = Om.NotificationProvider.showCustomPopup({
        body: xm => {
          Xm = xm;
          const Qm = () => {
            xm(), (0, gm.c)()
          };
          return "membership" === mm.kind ? (0, Jm.jsx)(rx, {
            prompt: mm.prompt,
            buy: Fm(mm.buy),
            onOpenMemberCores: () => {
              xm(), (0, cm.b)(mm.prompt)
            },
            onLogIn: Qm,
            onClose: xm
          }) : (0, Jm.jsx)(Rm, {
            prompt: mm.prompt,
            buy: Fm(mm.buy),
            onLogIn: Qm,
            onOpenStore: () => {
              xm(), (0, Ym.t)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: em,
        onExitButton: em,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: bm.getResult().then((() => (Qm || xm.isHeld || (0, nm.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: xm.sku
        }), Qm ? "purchased" : "declined"))),
        showSuccess: ym,
        close: () => {
          var mm;
          bm.tearDownNotification(), null === (mm = Km) || void 0 === mm || mm()
        }
      }
    }
    const Nx = 24e4;
    let wx = null;

    function Ix(mm, xm) {
      const Qm = mm.waitingBuy;
      mm.waitingBuy = null, null === Qm || void 0 === Qm || Qm.settle(xm)
    }

    function Ex(mm, xm) {
      am.gameBridge.send("answerCreatorPurchase", {
        XY: mm,
        accepted: !0,
        OY: xm
      })
    }

    function Bx(mm) {
      am.gameBridge.send("answerCreatorPurchase", {
        XY: mm,
        accepted: !1,
        OY: 0
      })
    }

    function px(mm) {
      return "notEnoughCores" === mm || "alreadyMember" === mm ? (console.warn(`Creator purchase: a product prompt got the membership state ${mm}`), "failed") : mm
    }

    function lx(mm) {
      return "notEnough" === mm ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : mm
    }

    function Mx(mm, xm) {
      const Qm = {
          sku: mm.cpSku,
          name: mm.cpName,
          description: mm.cpDescription,
          icon: mm.cpIcon,
          price: mm.cpPrice,
          gameName: mm.cpGameName,
          isTest: mm.cpIsTest,
          isHeld: mm.cpIsHeld
        },
        am = mm => Qm => function(mm, xm, Qm) {
          return new Promise((am => {
            const Xm = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${mm.XY}`), Ix(mm, "failed")
            }), Nx);
            mm.waitingBuy = {
              OY: xm,
              settle: mm => {
                clearTimeout(Xm), am(Qm(mm))
              }
            }, Ex(mm.XY, xm)
          }))
        }(xm, Qm, mm);
      return "product" === mm.cpProductKind ? {
        kind: "product",
        prompt: Qm,
        buy: am(px)
      } : {
        kind: "membership",
        prompt: Qm,
        buy: am(lx)
      }
    }

    function ix(mm) {
      const xm = mm;
      "prompt" === xm.cpMsg ? function(mm) {
        var xm;
        if ((null === (xm = wx) || void 0 === xm ? void 0 : xm.XY) === mm.cpPromptId) return void(wx.declined ? Bx(wx.XY) : null !== wx.waitingBuy && Ex(wx.XY, wx.waitingBuy.OY));
        const Qm = {
            XY: mm.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          am = Ux(Mx(mm, Qm));
        Qm.close = am.close, Qm.showSuccess = am.showSuccess, wx = Qm, (0, Xm.b)((() => {
          Qm.ended = !0, am.close(), Ix(Qm, "failed"), wx === Qm && (wx = null)
        })), am.result.then((mm => {
          "declined" !== mm || Qm.ended || (Qm.declined = !0, Bx(Qm.XY))
        }))
      }(xm) : "state" === xm.cpMsg ? function(mm) {
        const {
          cpPromptId: xm,
          cpState: Qm
        } = mm, am = wx, Xm = "notEnough" === Qm || "notEnoughCores" === Qm;
        (null === am || void 0 === am ? void 0 : am.XY) !== xm || am.ended || Xm && null === am.waitingBuy || (Xm || (am.ended = !0), "closed" === Qm || null === am.waitingBuy ? am.close() : "purchased" === Qm && am.showSuccess(), Ix(am, "closed" === Qm ? "failed" : Qm))
      }(xm) : console.warn("Creator purchase: unknown game message", mm)
    }
  },
  10742: (mm, xm, Qm) => {
    function am(mm, xm) {
      return mm.active.reduce(((mm, xm) => mm + xm.cores), xm)
    }

    function Xm(mm, xm, Qm) {
      const Xm = xm - mm.freeCores;
      if (Xm <= 0) return null;
      const Om = am(mm, xm);
      if (mm.ownedCores < xm) return {
        shortBy: Xm,
        kind: "ownTooFew",
        owned: mm.ownedCores,
        delegated: Om - xm,
        upgradeTo: Om
      };
      const nm = Om - mm.ownedCores;
      let gm = 0;
      const Ym = [],
        cm = [];
      for (const am of mm.active) am.unlocked || am.lockedUntil <= Qm ? (gm += am.cores, Ym.push(am)) : cm.push(am);
      if (gm >= nm) return {
        shortBy: Xm,
        kind: "freeable",
        upgradeTo: Om
      };
      cm.sort(((mm, xm) => mm.lockedUntil - xm.lockedUntil));
      let Km = Qm;
      for (const am of cm) {
        if (gm >= nm && am.lockedUntil > Km) break;
        Km = am.lockedUntil, Ym.push(am), gm += am.cores
      }
      Ym.sort(((mm, xm) => xm.cores - mm.cores));
      const ym = [];
      let em = 0,
        Fm = 0;
      for (const [am, Dm] of Ym.entries()) {
        if (em >= nm) break;
        ym.push(Dm), em += Dm.cores, Fm = am
      }
      const bm = ym[ym.length - 1],
        Vm = Ym.findLast(((mm, xm) => xm > Fm && em - bm.cores + mm.cores >= nm));
      return void 0 !== Vm && (ym[ym.length - 1] = Vm), {
        shortBy: Xm,
        kind: "locked",
        until: Km,
        toEnd: ym,
        upgradeTo: Om
      }
    }

    function Om(mm, xm) {
      return xm && "ownTooFew" === (null === mm || void 0 === mm ? void 0 : mm.kind) && 0 === mm.owned && 0 === mm.delegated
    }

    function nm(mm) {
      return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
    }
    Qm.d(xm, {
      d: () => Xm,
      h: () => nm,
      l: () => am,
      m: () => Om
    })
  },
  39846: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(54);
    const Xm = 2e3,
      Om = 10;

    function nm(mm) {
      let {
        waiting: xm,
        store: Qm,
        data: nm,
        arrived: gm,
        onArrived: Ym,
        onGaveUp: cm
      } = mm;
      const Km = (0, am.useRef)({
        arrived: gm,
        onArrived: Ym,
        onGaveUp: cm
      });
      Km.current = {
        arrived: gm,
        onArrived: Ym,
        onGaveUp: cm
      }, (0, am.useEffect)((() => {
        xm && Km.current.arrived(nm) && Km.current.onArrived()
      }), [xm, nm]), (0, am.useEffect)((() => {
        if (!xm) return;
        let mm, am = !1,
          nm = 0;
        const gm = () => {
            mm = setTimeout((() => {
              Ym()
            }), Xm)
          },
          Ym = async () => {
            nm++, await Qm.refresh(), am || Km.current.arrived(Qm.getState().data) || (nm >= Om ? Km.current.onGaveUp() : gm())
          };
        return gm(), () => {
          am = !0, clearTimeout(mm)
        }
      }), [xm, Qm])
    }
  },
  10760: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(1469);

    function Xm(mm, xm, Qm) {
      return (0, am.f)(mm, xm, function(mm) {
        return 6e4 * Math.ceil(mm / 6e4)
      }(Qm), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10770: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(1469);

    function Xm(mm, xm, Qm) {
      const Xm = (0, am.n)(mm, xm),
        Om = Qm.map((mm => {
          let {
            membershipName: xm,
            game: Qm
          } = mm;
          return null === Qm ? xm : (0, am.u)(Xm, "memberCores:membershipInGame", {
            membership: xm,
            game: Qm.name
          })
        }));
      return new Intl.ListFormat(Xm, {
        type: "conjunction"
      }).format(Om)
    }
  },
  10707: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => em,
      g: () => ym
    });
    var am = Qm(54),
      Xm = Qm(3370),
      Om = Qm(1994),
      nm = Qm(2177),
      gm = Qm(1394),
      Ym = Qm(1397);
    class cm extends Xm.b {
      constructor() {
        super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
          retries: xm ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(nm.d, "memberships")
      }
      async end(mm) {
        const xm = {
            delegationId: mm
          },
          Qm = await this.send("/social/membercores/end", xm);
        return "ended" === Qm.outcome && this.refresh(), Qm
      }
      async endLockNow(mm) {
        const xm = {
          delegationId: mm
        };
        await this.send("/social/membercores/end-lock-now", xm), this.refresh()
      }
      async send(mm, xm) {
        return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Km = new cm;

    function ym() {
      const {
        userContext: mm
      } = (0, gm.d)();
      (0, am.useEffect)((() => Km.refetchWhileShown()), []);
      const xm = (0, Xm.f)(Km, !0);
      return xm.accountId === mm.whamm ? xm : {
        ...xm,
        data: null
      }
    }

    function em(mm, xm) {
      return null !== mm && 0 === mm.ownedCores && xm.loaded && null === xm.subscription
    }
  },
  10712: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => cm,
      h: () => nm,
      j: () => Km,
      n: () => gm,
      r: () => Om
    });
    var am = Qm(2833),
      Xm = Qm(10716);

    function Om(mm, xm) {
      var Qm;
      return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
    }

    function nm(mm) {
      return mm.flatMap((mm => {
        const xm = (0, am.M)(mm.productId);
        return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
          cores: xm,
          pkg: mm
        }]
      })).sort(((mm, xm) => mm.cores - xm.cores))
    }
    const gm = {
      entitlementId: am.H,
      placementId: am.O
    };

    function Ym(mm) {
      return mm.flatMap((mm => {
        const xm = (0, am.M)(mm);
        return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
      }))
    }

    function cm(mm, xm) {
      return mm.filter((mm => xm.includes(mm.cores)))
    }

    function Km(mm, xm, Qm) {
      if (null === mm) return new Map;
      let am = [];
      return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
        let {
          delegationId: Qm
        } = xm;
        return [Qm, mm.date.at]
      })))
    }
  },
  10719: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Vm,
      f: () => Fm,
      h: () => em
    });
    var am = Qm(54),
      Xm = Qm(2833),
      Om = Qm(5937),
      nm = Qm(2798),
      gm = Qm(10707),
      Ym = Qm(10712),
      cm = Qm(6155);

    function Km(mm) {
      return null !== mm && mm.info.store === (0, nm.getBillingStore)()
    }

    function ym(mm) {
      return (0, am.useMemo)((() => null === mm ? [] : (0, Ym.c)(mm)), [mm])
    }

    function em(mm) {
      let {
        subscription: xm,
        reload: Qm
      } = mm;
      const am = ym(Km(xm) && (0, nm.storeChangesPlansHere)() ? xm.actions.changeTo : null);
      return null === xm || 0 === am.length ? null : {
        subscription: xm,
        levels: am,
        reload: Qm
      }
    }

    function Fm(mm) {
      let {
        subscription: xm
      } = mm;
      const Qm = Km(xm),
        am = ym(Qm ? xm.actions.changeAtRenewalTo : null),
        Om = Qm ? xm.info.pendingProductId : null,
        nm = null === Om ? null : (0, Xm.M)(Om);
      return null === xm || 0 === am.length && null === nm ? null : {
        subscription: xm,
        levels: am,
        movingTo: nm
      }
    }
    const bm = {
      placementId: Xm.O,
      plan: {
        item: Xm.O
      },
      loadPreview: null
    };

    function Vm(mm) {
      let {
        inPopup: xm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qm = (0, nm.useMemberCorePlansSold)(),
        {
          offer: Km,
          purchaseUnderWay: ym,
          notice: em,
          subscribeHeld: Fm,
          mountedRef: Vm,
          checkOut: Dm,
          retry: um
        } = (0, cm.f)(bm, mm),
        [Pm, tm] = (0, am.useState)(!1);
      let Jm = null;
      async function Am(mm) {
        if (!(0, Om.h)() || xm) return !0;
        tm(!0);
        const Qm = await (0, Om.l)((0, Xm.L)(mm.cores), mm.pkg);
        return Vm.current && tm(!1), Qm && Vm.current
      }
      return Qm && "unavailable" !== (null === Km || void 0 === Km ? void 0 : Km.kind) ? "loaded" === (null === Km || void 0 === Km ? void 0 : Km.kind) && (Jm = (0, Ym.h)(Km.packages)) : Jm = [], {
        plans: Jm,
        loadFailed: Qm && "loadFailed" === (null === Km || void 0 === Km ? void 0 : Km.kind),
        retry: um,
        purchaseUnderWay: ym || Pm,
        subscribeHeld: Fm,
        notice: em,
        subscribePlan: async function(mm, xm) {
          if (!await Am(mm)) return null;
          const Qm = await Dm(mm.pkg, xm);
          return "completed" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) && gm.b.refresh(), Qm
        },
        changePlan: async function(mm, xm, Qm) {
          if (!await Am(xm)) return null;
          const am = await Dm(xm.pkg, Qm, mm.subscription.key);
          return "completed" === (null === am || void 0 === am ? void 0 : am.kind) && (gm.b.refresh(), Vm.current && mm.reload()), am
        }
      }
    }
  },
  10725: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => um,
      f: () => Pm
    });
    var am = Qm(54),
      Xm = Qm(5638),
      Om = Qm(5636),
      nm = Qm(123),
      gm = Qm(1394),
      Ym = Qm(2177),
      cm = Qm(2798),
      Km = Qm(5726),
      ym = Qm(5977),
      em = Qm(5979),
      Fm = Qm(5957),
      bm = Qm(5615),
      Vm = Qm(5624);

    function Dm(mm, xm) {
      let {
        customerInfo: Qm
      } = mm;
      const am = (0, nm.b)(Qm.entitlements, xm);
      if (void 0 !== am) return Object.entries(Qm.subscriptions).find((mm => {
        let [, xm] = mm;
        return xm.productId === am.productId && xm.store === am.store && !(0, Xm.o)(xm.status)
      }))
    }

    function um(mm) {
      var xm;
      return null !== (xm = mm.pendingProductId) && void 0 !== xm ? xm : mm.productId
    }

    function Pm(mm, xm) {
      var Qm;
      const {
        userContext: Xm
      } = (0, gm.d)(), Pm = (0, cm.usePurchasesAllowed)(), tm = xm && Pm, Jm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Qm ? Qm : null, Am = (0, am.useRef)(mm);
      Am.current = mm;
      const [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)(!1), [Tm, rm] = (0, am.useState)(!1), [dm, sm] = (0, am.useState)(null), [Gm, fm] = (0, am.useState)(0);
      (0, am.useEffect)((() => {
        if (!tm) return;
        let mm = !1;
        const xm = () => {
          (async function(mm) {
            var xm, Qm;
            const [am, Xm] = await Promise.all([(0, Vm.getBillingClient)().getSubscriptions(), null === mm ? [] : (0, bm.j)(mm.placementId)]), Om = void 0 === (null === mm || void 0 === mm ? void 0 : mm.renewalPlacementIdOf) ? void 0 : Dm(am, mm.entitlementId), nm = void 0 === Om ? null : null !== (xm = null === mm || void 0 === mm || null === (Qm = mm.renewalPlacementIdOf) || void 0 === Qm ? void 0 : Qm.call(mm, um(Om[1]))) && void 0 !== xm ? xm : null;
            return [am, null === nm ? Xm : await (0, bm.j)(nm)]
          })(Am.current).then((xm => {
            let [Qm, am] = xm;
            mm || (km({
              for: Xm,
              answer: Qm,
              packages: am
            }), Sm(!1))
          }), (xm => {
            console.error("Billing: loading the player's subscriptions failed:", xm), mm || Sm(!0)
          }))
        };
        xm();
        const Qm = Ym.d.addRefetchListener("billing", xm);
        return () => {
          mm = !0, Qm()
        }
      }), [tm, Xm, Jm, Gm]);
      const hm = tm && null !== mm && null !== Zm && Zm.for === Xm,
        Um = hm ? function(mm, xm, Qm, am) {
          var Xm, gm;
          const Ym = (0, Fm.d)(mm.customerInfo, xm, am),
            Km = null === Ym ? void 0 : Dm(mm, xm);
          if (null === Ym || void 0 === Km) return null;
          const [em, bm] = Km, Vm = (0, cm.getBillingStore)(), Pm = (0, cm.getBillingSurface)(), tm = um(bm), Jm = bm.store === Vm && null !== (Xm = Qm.find((mm => mm.productId === tm))) && void 0 !== Xm ? Xm : null;
          return {
            key: em,
            info: bm,
            actions: (0, ym.t)(null !== (gm = (0, nm.b)(mm.actions, em)) && void 0 !== gm ? gm : Om.p, bm, Pm),
            date: Ym,
            pkg: Jm,
            storePage: (0, ym.p)(bm, Pm)
          }
        }(Zm.answer, mm.entitlementId, Zm.packages, Date.now()) : null;
      const Nm = tm && null !== mm && om;
      return {
        subscription: Um,
        loaded: hm,
        loading: tm && null !== mm && !hm && !Nm,
        loadFailed: Nm,
        busy: Tm,
        errorKey: dm,
        change: async function(mm, xm) {
          if (null === Um || Tm || (0, em.b)(Xm)) return !1;
          if (void 0 !== xm && !await xm()) return !1;
          rm(!0), sm(null);
          try {
            const xm = await
            function(mm, xm) {
              const Qm = (0, Vm.getBillingClient)();
              switch (xm) {
                case "cancel":
                  return Qm.cancelSubscription(mm);
                case "resume":
                  return Qm.resumeSubscription(mm);
                default:
                  return Qm.changeSubscriptionAtRenewal(mm, xm.changeAtRenewalTo)
              }
            }(Um.key, mm);
            return km((mm => null === mm ? null : {
              ...mm,
              for: Xm,
              answer: xm
            })), (0, Km.c)(), !1
          } catch (Qm) {
            return (0, em.g)(Qm, sm), !0
          } finally {
            rm(!1)
          }
        },
        openManagePage: async function() {
          if (null !== Um && !Tm && !(0, em.b)(Xm)) {
            rm(!0), sm(null);
            try {
              await (0, em.f)(Um.key)
            } catch (mm) {
              (0, em.g)(mm, sm)
            } finally {
              rm(!1)
            }
          }
        },
        reload: function() {
          Sm(!1), fm((mm => mm + 1))
        }
      }
    }
  },
  10431: (mm, xm, Qm) => {
    function am(mm) {
      let xm = Om[mm];
      const Qm = mm.split(" ");
      if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
        const mm = Qm.join(" "),
          am = Xm[mm];
        am && (xm = am)
      }
      return xm
    }
    Qm.d(xm, {
      e: () => Om,
      f: () => am
    });
    const Xm = {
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
      Om = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10594: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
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
  10417: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => um,
      g: () => bm,
      h: () => ym,
      k: () => em
    });
    var am = Qm(10422),
      Xm = Qm(10439),
      Om = Qm(10431),
      nm = Qm(123);
    const gm = new Set(["Air", "Unloaded", "temp"]),
      Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      cm = new Set(am.f);

    function Km(mm) {
      var xm;
      return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
    }

    function ym(mm) {
      return cm.has(mm)
    }

    function em(mm) {
      return Km(mm) || ym(mm)
    }
    const Fm = ["SuperGem", "MemberCore"];

    function bm(mm) {
      return Fm.includes(mm)
    }
    let Vm = null;

    function Dm() {
      return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
    }

    function um(mm) {
      var xm, Qm;
      return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
    }
  },
  10716: (mm, xm, Qm) => {
    function am(mm, xm) {
      let Qm = function(mm) {
        let xm = 0;
        for (const {
            cores: Qm
          }
          of mm) xm += Qm;
        return xm
      }(mm);
      const am = [],
        Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
      for (const Om of Xm) {
        if (Qm <= xm) break;
        am.push(Om), Qm -= Om.cores
      }
      return am
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  10422: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      f: () => Xm
    });
    const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);