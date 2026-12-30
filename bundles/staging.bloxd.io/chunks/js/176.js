export const id = 176;
export const ids = [176];
export const modules = {
  55749: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      onCreatorPurchaseGameMessage: () => EH
    });
    var dm = Um(2704),
      xm = Um(43067),
      Am = Um(1814),
      Dm = Um(1972),
      Bm = Um(5626),
      Pm = Um(4052),
      Lm = Um(6234);
    Um(5400);
    var Fm = Um(2803),
      hm = Um(1471),
      bm = Um(5352),
      am = Um(4911),
      km = Um(50),
      Rm = Um(1319),
      lm = Um.n(Rm),
      Im = Um(1946);
    class Nm {
      constructor(mm, Hm) {
        this.delayMs = mm, this.now = Hm, this.readyAt = null, this.pressStartedAt = null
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

    function sm(mm) {
      const [Hm, Um] = (0, km.useState)(!1);
      return (0, km.useEffect)((() => {
        mm.open();
        const Hm = setTimeout((() => {
          Um(!0)
        }), mm.delayMs);
        return () => {
          clearTimeout(Hm)
        }
      }), [mm]), {
        ready: Hm,
        wrapperProps: {
          "data-pad-arming": Hm ? void 0 : "",
          onPointerDownCapture: () => {
            mm.pressStarted()
          },
          onKeyDownCapture: Hm => {
            if ("Enter" === Hm.key || " " === Hm.key) return Hm.repeat || !mm.isReady() ? (Hm.preventDefault(), void Hm.stopPropagation()) : void mm.pressStarted()
          }
        }
      }
    }
    var pm = Um(1361);
    const Mm = 2100;

    function Km(mm) {
      let {
        disabled: Hm = !1,
        loading: Um = !1,
        onBuy: dm,
        analyticsClick: xm,
        children: Am
      } = mm;
      const [Bm] = (0, km.useState)((() => new Nm(Mm, (() => performance.now())))), {
        ready: Pm,
        wrapperProps: Lm
      } = sm(Bm);
      return (0, pm.jsxs)("div", {
        className: lm()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Pm
        }),
        ...Lm,
        children: [(0, pm.jsx)(Im.h, {
          disabled: Hm,
          loading: Um,
          padDefaultFocus: !0,
          onClick: () => {
            Bm.takeClick() && null === document.pointerLockElement && (xm && (0, Dm.reportAnalyticsClick)(xm), dm())
          },
          children: Am
        }), (0, pm.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Mm}ms`
          }
        })]
      })
    }
    var Qm = Um(5428),
      qm = Um(5585),
      cm = Um(5708),
      Xm = Um(5738),
      tm = Um(3097),
      jm = Um(10445),
      Zm = Um(1585),
      Cm = Um(1844),
      nm = Um(2888),
      om = Um(1957);

    function zm(mm) {
      let {
        title: Hm,
        aside: Um
      } = mm;
      return (0, pm.jsxs)(Zm.b, {
        className: "CreatorPurchaseHeader",
        children: [(0, pm.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: Hm
        }), Um]
      })
    }

    function Jm(mm) {
      let {
        kind: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)();
      return (0, pm.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, pm.jsx)("div", {
          children: Um("creatorPurchase:testFree")
        }), "membership" === Hm && (0, pm.jsx)("div", {
          children: Um("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function um(mm) {
      let {
        icon: Hm,
        className: Um
      } = mm;
      return (0, pm.jsxs)("div", {
        className: Um,
        children: [(0, jm.m)(Hm) && (0, pm.jsx)(Cm.d, {
          name: Hm
        }), !(0, jm.m)(Hm) && (0, pm.jsx)(nm.c, {
          itemName: Hm,
          amount: 0
        })]
      })
    }

    function Tm(mm) {
      let {
        prompt: Hm,
        price: Um
      } = mm;
      return (0, pm.jsxs)("div", {
        className: lm()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Um)
        }),
        children: [(0, pm.jsx)(um, {
          icon: Hm.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, pm.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, pm.jsx)("b", {
            children: Hm.name
          }), "" !== Hm.description && (0, pm.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: Hm.description
          })]
        }), Um]
      })
    }

    function em(mm) {
      let {
        hint: Hm,
        label: Um
      } = mm;
      return (0, pm.jsxs)(pm.Fragment, {
        children: [(0, pm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Hm
        }), (0, pm.jsx)(Im.h, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Um
        })]
      })
    }

    function Sm(mm) {
      let {
        messageKey: Hm,
        onRetry: Um
      } = mm;
      return (0, pm.jsx)(Xm.d, {
        messageKey: Hm,
        retry: Um,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function rm() {
      return (0, pm.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, pm.jsx)(om.e, {})
      })
    }

    function gm(mm) {
      let {
        ending: {
          messageKey: Hm,
          tone: Um
        },
        item: dm
      } = mm;
      const {
        t: xm
      } = (0, hm.I)();
      return (0, pm.jsx)("div", {
        className: lm()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Um
        }),
        children: xm(Hm, {
          item: dm
        })
      })
    }

    function ym(mm) {
      var Hm;
      let {
        shortBy: Um,
        source: dm,
        onPaid: xm,
        onLogIn: Am,
        onOpenStore: Dm
      } = mm;
      const {
        t: Bm
      } = (0, hm.I)(), {
        bundles: Pm,
        loadFailed: Lm,
        retry: Fm,
        purchaseUnderWay: bm,
        notice: Rm,
        buyBundle: Im
      } = (0, Qm.e)(Um, Am, {
        tagsShown: !1
      }), [Nm, sm] = (0, km.useState)(null);
      if (Lm) return (0, pm.jsx)(Sm, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: Fm
      });
      if (!Pm) return (0, pm.jsx)(rm, {});
      const {
        suggested: Mm,
        covers: jm
      } = (0, qm.e)(Pm, Um), Zm = null !== (Hm = Mm.find((mm => mm.sku === Nm))) && void 0 !== Hm ? Hm : Mm[0], Cm = Zm.amount - Um, nm = jm ? Zm === Mm[0] ? "covers" : "upsell" : "short";
      return (0, pm.jsxs)(pm.Fragment, {
        children: [(0, pm.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: Mm.map((mm => {
            const Hm = mm === Zm;
            return (0, pm.jsxs)("button", {
              type: "button",
              className: lm()("CreatorPurchaseBundle", {
                Selected: Hm
              }),
              "aria-pressed": Hm,
              disabled: bm,
              onClick: () => {
                sm(mm.sku)
              },
              children: [(0, pm.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, pm.jsx)(am.d, {
                  amount: mm.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), jm && mm !== Mm[0] && (0, pm.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: Bm("creatorPurchase:recommended")
                })]
              }), (0, pm.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, cm.e)(mm.package)
              })]
            }, mm.sku)
          }))
        }), jm && Cm > 0 && (0, pm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Bm("creatorPurchase:leftOver", {
            amount: Cm.toLocaleString()
          })
        }), !jm && (0, pm.jsx)(tm.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: Dm,
          children: Bm("creatorPurchase:getMoreGems")
        }), (0, pm.jsx)(Xm.b, {
          notice: Rm,
          className: "CreatorPurchaseNotice"
        }), (0, pm.jsx)(Km, {
          loading: bm,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${Zm.sku}:${nm}`
          },
          onBuy: () => {
            !async function(mm) {
              const Hm = await Im(mm, dm);
              jm && "completed" === Hm.kind && xm()
            }(Zm)
          },
          children: Bm("general:buy")
        })]
      })
    }
    var Em = Um(3135),
      Vm = Um(40141);

    function Wm(mm) {
      let {
        prompt: Hm,
        buy: Um,
        store: dm,
        data: xm,
        spendable: Am,
        shortOutcome: Dm,
        endings: Bm,
        gaveUp: Pm,
        onShort: Lm
      } = mm;
      const Fm = (0, Em.b)(),
        [hm, bm] = (0, km.useState)({
          kind: "choose"
        }),
        am = (0, km.useCallback)((() => {
          (async () => {
            let mm;
            bm({
              kind: "buying"
            });
            try {
              mm = await Um(Hm.price)
            } catch (xm) {
              console.error("Creator purchase: sending failed", Hm.sku, xm), mm = "failed"
            }
            if ("purchased" !== mm) {
              if (Fm.current) mm === Dm ? (await Lm(), Fm.current && bm({
                kind: "choose"
              })) : bm({
                kind: "ended",
                ending: Bm[mm]
              })
            } else Hm.isTest || dm.refresh()
          })()
        }), [Um, Bm, Fm, Lm, Hm.isTest, Hm.price, Hm.sku, Dm, dm]);
      (0, Vm.e)({
        waiting: "awaiting" === hm.kind,
        store: dm,
        data: xm,
        arrived: mm => null !== mm && Am(mm) >= Hm.price,
        onArrived: am,
        onGaveUp: () => {
          bm({
            kind: "ended",
            ending: Pm
          })
        }
      });
      const Rm = (0, km.useCallback)((() => {
        bm((mm => "choose" === mm.kind ? {
          kind: "awaiting"
        } : mm))
      }), []);
      return {
        step: hm,
        purchase: am,
        onPaid: Rm
      }
    }

    function Om(mm) {
      let {
        skip: Hm = !1,
        watch: Um
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const dm = (0, Em.b)(),
        [xm, Am] = (0, km.useState)(!Hm),
        Dm = (0, km.useCallback)((async () => {
          Am(!0), await mm.refresh(), dm.current && Am(!1)
        }), [dm, mm]);
      return (0, km.useEffect)((() => {
        Hm || Dm()
      }), [Dm, Hm]), (0, km.useEffect)((() => Hm || null === Um || void 0 === Um ? void 0 : Um()), [Hm, Um]), {
        reading: xm,
        read: Dm
      }
    }
    const fm = {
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
      Gm = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function wm() {
      return bm.premiumCurrencyWalletStore.refresh()
    }

    function Ym(mm) {
      var Hm, Um;
      let {
        prompt: dm,
        buy: xm,
        onLogIn: Am,
        onOpenStore: Dm
      } = mm;
      const {
        t: Bm
      } = (0, hm.I)(), Pm = (0, Fm.usePurchasesAllowed)(), Lm = (0, bm.usePremiumCurrencyWalletState)(), km = null !== (Hm = null === (Um = Lm.data) || void 0 === Um ? void 0 : Um.balance) && void 0 !== Hm ? Hm : null, Rm = Om(bm.premiumCurrencyWalletStore, {
        skip: dm.isTest
      }), {
        step: lm,
        purchase: Im,
        onPaid: Nm
      } = Wm({
        prompt: dm,
        buy: xm,
        store: bm.premiumCurrencyWalletStore,
        data: Lm.data,
        spendable: mm => mm.balance,
        shortOutcome: "notEnough",
        endings: fm,
        gaveUp: Gm,
        onShort: wm
      }), sm = dm.isTest || null === km ? 0 : dm.price - km, Mm = null === km && !dm.isTest, Qm = "choose" === lm.kind && Mm && Lm.failed && !Rm.reading, qm = dm.name, cm = "choose" === lm.kind && sm <= 0 && !Qm, Xm = ("choose" === lm.kind || "awaiting" === lm.kind) && !cm;
      return (0, pm.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pm.jsx)(zm, {
          title: Bm("creatorPurchase:title", {
            item: qm
          }),
          aside: !dm.isTest && !Qm && (0, pm.jsx)(am.d, {
            amount: km,
            className: "CreatorPurchaseBalance",
            children: (0, pm.jsx)("span", {
              children: Bm("creatorPurchase:owned")
            })
          })
        }), (0, pm.jsx)(Tm, {
          prompt: dm,
          price: Xm && (0, pm.jsx)(am.d, {
            amount: dm.price,
            className: "CreatorPurchasePrice"
          })
        }), dm.isTest && (0, pm.jsx)(Jm, {
          kind: "product"
        }), Qm && (0, pm.jsx)(Sm, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Rm.read()
          }
        }), "choose" === lm.kind && sm > 0 && (0, pm.jsxs)(pm.Fragment, {
          children: [(0, pm.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: Bm("creatorPurchase:shortBy", {
              amount: sm.toLocaleString()
            })
          }), Pm && (0, pm.jsx)(ym, {
            shortBy: sm,
            source: (tm = dm.sku, `creatorProduct:${tm}`),
            onPaid: Nm,
            onLogIn: Am,
            onOpenStore: Dm
          })]
        }), cm && (0, pm.jsx)(Km, {
          disabled: Mm,
          loading: Mm,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: dm.sku
          },
          onBuy: Im,
          children: (0, pm.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [Bm("general:buy"), (0, pm.jsx)("span", {
              children: "\xb7"
            }), (0, pm.jsx)(am.d, {
              amount: dm.price
            })]
          })
        }, Mm ? "awaitingBalance" : "ready"), ("awaiting" === lm.kind || "buying" === lm.kind) && (0, pm.jsx)(em, {
          hint: "awaiting" === lm.kind ? Bm("creatorPurchase:awaitingGems") : Bm("creatorPurchase:buying", {
            item: qm
          }),
          label: Bm("general:buy")
        }), "ended" === lm.kind && (0, pm.jsx)(gm, {
          ending: lm.ending,
          item: qm
        })]
      });
      var tm
    }
    var im = Um(2829),
      mH = Um(10725),
      HH = Um(3393),
      UH = Um(6299),
      dH = Um(10775),
      xH = Um(2838),
      AH = Um(3338),
      DH = Um(10792),
      BH = Um(151),
      PH = Um(5790),
      LH = Um(5815),
      FH = Um(10733),
      hH = Um(10738),
      bH = Um(10740),
      aH = Um(4875),
      kH = Um(6017),
      RH = Um(5787);

    function lH(mm) {
      let {
        item: Hm,
        coresNeeded: Um,
        sku: dm,
        upgrading: xm,
        heldPlan: Am,
        noPlan: Dm,
        tooFewSold: Bm,
        onPaid: Pm,
        onLogIn: Lm
      } = mm;
      const {
        t: Fm
      } = (0, hm.I)(), {
        plans: bm,
        loadFailed: am,
        retry: km,
        purchaseUnderWay: Rm,
        subscribeHeld: lm,
        notice: Im,
        subscribePlan: Nm,
        changePlan: sm
      } = (0, hH.c)(Lm, {
        inPopup: !0
      }), Mm = (0, bH.g)(FH.p, null !== Am), Qm = null !== Mm.subscription && Mm.subscription.info.currentPeriodEnd <= Date.now();
      if (am) return (0, pm.jsx)(Sm, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: km
      });
      if (null === bm || Mm.loading) return (0, pm.jsx)(rm, {});
      if (null !== Am && Qm) return Am;
      const qm = null === xm ? (0, FH.r)(bm, Um) : (0, FH.r)((0, FH.h)(bm, xm.from.levels), xm.cores);
      if (null === qm) return 0 === bm.length ? Dm : Bm;
      const cm = (0, PH.e)(Fm, qm.pkg, "long"),
        tm = 1 === Um;
      let jm = "creatorPurchase:planNeedsBigger";
      return qm.cores === Um && (jm = tm ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pm.jsxs)(pm.Fragment, {
        children: [null === xm && (0, pm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Fm(jm, {
            item: Hm,
            count: Um,
            cores: qm.cores,
            price: cm,
            lock: (0, BH.T)(im.i)
          })
        }), (0, pm.jsx)(Xm.b, {
          notice: Im,
          className: "CreatorPurchaseNotice"
        }), (null === Im || void 0 === Im ? void 0 : Im.offersRestore) && (0, pm.jsx)(kH.g, {}), (0, pm.jsx)(Km, {
          disabled: lm,
          loading: Rm,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${dm}:${qm.cores}`
          },
          onBuy: () => {
            !async function() {
              const mm = function(mm) {
                  return `creatorMembership:${mm}`
                }(dm),
                Hm = await (null === xm ? Nm(qm, mm) : sm(xm.from, qm, mm));
              "completed" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) && Pm()
            }()
          },
          children: Fm(null === xm ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, RH.d)() && (0, pm.jsx)(RH.c, {
          pkg: qm.pkg
        })]
      })
    }

    function IH(mm) {
      var Hm, Um;
      let {
        cores: dm,
        appStorePlanChange: xm,
        tooFewSold: Am,
        ...Dm
      } = mm;
      const Bm = (0, bH.g)(FH.p, !0),
        Pm = (0, hH.h)(Bm),
        Lm = null !== (Hm = null === (Um = Bm.subscription) || void 0 === Um ? void 0 : Um.storePage) && void 0 !== Hm ? Hm : null;
      if (Bm.loading) return (0, pm.jsx)(rm, {});
      if (Bm.loadFailed && !Bm.loaded) return (0, pm.jsx)(Sm, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: Bm.reload
      });
      if (null === Pm) {
        const mm = xm && (0, RH.d)() && "appStore" === (null === Lm || void 0 === Lm ? void 0 : Lm.store) ? Lm.url : null;
        return null === mm ? Dm.noPlan : (0, pm.jsx)(NH, {
          url: mm,
          cores: dm,
          sku: Dm.sku,
          tooFewSold: Am
        })
      }
      return (0, pm.jsx)(lH, {
        ...Dm,
        upgrading: {
          from: Pm,
          cores: dm
        },
        heldPlan: null,
        tooFewSold: Dm.noPlan
      })
    }

    function NH(mm) {
      let {
        url: Hm,
        cores: Um,
        sku: dm,
        tooFewSold: xm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), {
        plans: Dm,
        loadFailed: Pm,
        retry: Lm
      } = (0, hH.c)(Bm.e, {
        inPopup: !0
      });
      return Pm ? (0, pm.jsx)(Sm, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Lm
      }) : null === Dm ? (0, pm.jsx)(rm, {}) : null === (0, FH.r)(Dm, Um) ? xm : (0, pm.jsx)(Im.X, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: dm
        },
        onClick: () => {
          (0, aH.h)(Hm).catch((() => {}))
        },
        children: Am("memberCores:changePlanInStore", {
          store: LH.k.appStore
        })
      })
    }
    var sH = Um(10760);
    const pH = {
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

    function MH(mm) {
      let {
        shortfall: Hm,
        plural: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, hm.I)(), Am = pH.freeFrom[Um];
      return (0, pm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: dm(Am, {
          memberships: (0, DH.d)(xm.code, Am, Hm.toEnd),
          date: (0, dH.e)(xm.code, Am, Hm.until)
        })
      })
    }

    function KH(mm) {
      let {
        shortfall: Hm,
        price: Um,
        item: dm,
        sku: xm,
        onOpenMemberCores: Am,
        onPaid: Dm,
        onLogIn: Bm
      } = mm;
      const {
        t: Pm
      } = (0, hm.I)(), Lm = (0, Fm.useMemberCorePlansSold)(), bm = 1 === Hm.shortBy ? "one" : "other", am = pH["ownTooFew" === Hm.kind ? "more" : "free"][bm], km = (0, pm.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Pm(am, {
          count: Hm.shortBy
        })
      }), Rm = (0, pm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Pm("creatorPurchase:coresNotSoldHere")
      }), lm = Lm && (0, sH.f)(Hm), Nm = mm => (0, pm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Pm("creatorPurchase:noPlanGivesCores", {
          cores: String(mm)
        })
      }), sm = (0, pm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Pm("creatorPurchase:coresRanOutHint")
      }), Mm = Lm && Hm.upgradeTo <= xH.H[xH.H.length - 1], Km = (0, pm.jsx)(Im.X, {
        className: "CreatorPurchaseMemberCores",
        href: AH.d,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: xm
        },
        onClick: Am,
        children: Pm("memberCores:title")
      }), Qm = Lm && "ownTooFew" === Hm.kind && !lm, qm = (0, pm.jsxs)(pm.Fragment, {
        children: [(0, pm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Pm("creatorPurchase:planCantGrow")
        }), Km]
      }), cm = (0, pm.jsxs)(pm.Fragment, {
        children: ["locked" === Hm.kind && (0, pm.jsx)(MH, {
          shortfall: Hm,
          plural: bm
        }), "freeable" === Hm.kind && (0, pm.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Pm(pH.freeHint[bm])
        })]
      });
      return (0, sH.k)(Hm, Lm) ? (0, pm.jsx)(lH, {
        item: dm,
        coresNeeded: Um,
        sku: xm,
        upgrading: null,
        heldPlan: (0, pm.jsxs)(pm.Fragment, {
          children: [km, sm, Km]
        }),
        noPlan: (0, pm.jsxs)(pm.Fragment, {
          children: [km, Rm]
        }),
        tooFewSold: (0, pm.jsxs)(pm.Fragment, {
          children: [km, Nm(Um)]
        }),
        onPaid: Dm,
        onLogIn: Bm
      }) : (0, pm.jsxs)(pm.Fragment, {
        children: [km, "ownTooFew" === Hm.kind && !Lm && Rm, !Mm && cm, lm && sm, ("freeable" === Hm.kind || "locked" === Hm.kind || lm || Qm && !Mm) && Km, Mm && (0, pm.jsx)(IH, {
          cores: Hm.upgradeTo,
          item: dm,
          coresNeeded: Um,
          sku: xm,
          noPlan: Qm ? qm : cm,
          appStorePlanChange: !lm,
          tooFewSold: (0, pm.jsxs)(pm.Fragment, {
            children: [Nm(Hm.upgradeTo), Qm && Km, !Qm && cm]
          }),
          onPaid: Dm,
          onLogIn: Bm
        })]
      })
    }
    const QH = {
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
      qH = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      cH = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function vH() {
      return mH.d.refetchWhileShown()
    }

    function XH(mm) {
      let {
        price: Hm,
        item: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, hm.I)(), Am = (0, UH.d)(6e4), Dm = 1 === Hm ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, pm.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: dm(Dm, {
          count: Hm,
          item: Um,
          date: (0, dH.e)(xm.code, Dm, Am + im.i)
        })
      })
    }

    function tH(mm) {
      const {
        t: Hm
      } = (0, hm.I)(), {
        prompt: Um
      } = mm;
      return Um.isHeld ? (0, pm.jsx)(jH, {
        prompt: Um,
        title: Hm("creatorPurchase:titleMember", {
          item: Um.name
        }),
        children: (0, pm.jsx)(Im.h, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: mm.onClose,
          children: Hm("creatorPurchase:ok")
        })
      }) : Um.isTest || im.j ? (0, pm.jsx)(ZH, {
        ...mm
      }) : (0, pm.jsx)(jH, {
        prompt: Um,
        title: Hm("creatorPurchase:titleJoin", {
          item: Um.name
        }),
        children: (0, pm.jsx)(gm, {
          ending: cH,
          item: Um.name
        })
      })
    }

    function jH(mm) {
      let {
        prompt: Hm,
        title: Um,
        children: dm
      } = mm;
      return (0, pm.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pm.jsx)(zm, {
          title: Um,
          aside: null
        }), (0, pm.jsx)(Tm, {
          prompt: Hm,
          price: !1
        }), dm]
      })
    }

    function ZH(mm) {
      var Hm, Um;
      let {
        prompt: dm,
        buy: xm,
        onOpenMemberCores: Am,
        onLogIn: Dm
      } = mm;
      const {
        t: Bm
      } = (0, hm.I)(), Pm = (0, HH.f)(mH.d, !1), {
        reading: Lm,
        read: Fm
      } = Om(mH.d, {
        skip: dm.isTest,
        watch: vH
      }), bm = (0, km.useCallback)((() => {
        Fm()
      }), [Fm]), {
        step: Rm,
        purchase: lm,
        onPaid: Im
      } = Wm({
        prompt: dm,
        buy: xm,
        store: mH.d,
        data: Pm.data,
        spendable: mm => mm.freeCores,
        shortOutcome: "notEnoughCores",
        endings: QH,
        gaveUp: qH,
        onShort: bm
      }), Nm = Lm || Pm.failed ? null : Pm.data, sm = null === Nm && !dm.isTest, Mm = dm.isTest || null === Nm ? null : (0, sH.b)(Nm, dm.price, Date.now()), Qm = "choose" === Rm.kind && sm && Pm.failed && !Lm, qm = dm.name, cm = dm.isTest || Pm.failed && !Lm || "ended" === Rm.kind ? 0 : null !== (Hm = null === (Um = Pm.data) || void 0 === Um ? void 0 : Um.freeCores) && void 0 !== Hm ? Hm : 0, Xm = "choose" === Rm.kind && null === Mm && !Qm, tm = ("choose" === Rm.kind || "awaiting" === Rm.kind) && !Xm;
      return (0, pm.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pm.jsx)(zm, {
          title: Bm("creatorPurchase:titleJoin", {
            item: qm
          }),
          aside: cm > 0 && (0, pm.jsx)(am.b, {
            amount: cm,
            className: "CreatorPurchaseBalance"
          })
        }), (0, pm.jsx)(Tm, {
          prompt: dm,
          price: tm && (0, pm.jsx)(am.b, {
            amount: dm.price,
            className: "CreatorPurchasePrice"
          })
        }), dm.isTest && (0, pm.jsx)(Jm, {
          kind: "membership"
        }), Qm && (0, pm.jsx)(Sm, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            Fm()
          }
        }), "choose" === Rm.kind && null !== Mm && (0, pm.jsx)(KH, {
          shortfall: Mm,
          price: dm.price,
          item: qm,
          sku: dm.sku,
          onOpenMemberCores: Am,
          onPaid: Im,
          onLogIn: Dm
        }), Xm && (0, pm.jsxs)(pm.Fragment, {
          children: [!dm.isTest && (0, pm.jsx)(XH, {
            price: dm.price,
            item: qm
          }), (0, pm.jsx)(Km, {
            disabled: sm,
            loading: sm,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: dm.sku
            },
            onBuy: lm,
            children: (0, pm.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [Bm("creatorPurchase:join"), (0, pm.jsx)("span", {
                children: "\xb7"
              }), (0, pm.jsx)(am.b, {
                amount: dm.price
              })]
            })
          }, sm ? "awaitingCores" : "ready")]
        }), ("awaiting" === Rm.kind || "buying" === Rm.kind) && (0, pm.jsx)(em, {
          hint: "awaiting" === Rm.kind ? Bm("creatorPurchase:awaitingCores") : Bm("creatorPurchase:joining", {
            item: qm
          }),
          label: Bm("creatorPurchase:join")
        }), "ended" === Rm.kind && (0, pm.jsx)(gm, {
          ending: Rm.ending,
          item: qm
        })]
      })
    }
    const CH = 600,
      nH = [{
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

    function oH(mm) {
      let {
        prompt: Hm,
        gate: Um,
        close: dm
      } = mm;
      const {
        t: xm
      } = (0, hm.I)(), {
        wrapperProps: Am
      } = sm(Um);
      return (0, pm.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${CH}ms`
        },
        children: [(0, pm.jsx)(zm, {
          title: xm("creatorPurchase:got", {
            item: Hm.name
          }),
          aside: Hm.isTest && (0, pm.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: xm("creatorPurchase:testBadge")
          })
        }), (0, pm.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, pm.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, pm.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, pm.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: nH.map(((mm, Hm) => {
                let {
                  angle: Um,
                  reach: dm,
                  delayMs: xm,
                  colour: Am,
                  size: Dm,
                  spin: Bm
                } = mm;
                const Pm = Um * Math.PI / 180;
                return (0, pm.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${Am}`,
                  style: {
                    "--x": Math.cos(Pm) * dm,
                    "--y": Math.sin(Pm) * dm,
                    "--angle": `${Um}deg`,
                    "--delay": `${xm}ms`,
                    "--size": Dm,
                    "--spin": `${Bm}deg`
                  }
                }, Hm)
              }))
            }), (0, pm.jsx)(um, {
              icon: Hm.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, pm.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== Hm.description && (0, pm.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: Hm.description
            }), (0, pm.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...Am,
              children: (0, pm.jsx)(Im.h, {
                padDefaultFocus: !0,
                onClick: () => {
                  Um.takeClick() && dm()
                },
                children: xm("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function zH(mm) {
      const {
        prompt: Hm
      } = mm;
      let Um = !1,
        dm = !1,
        xm = () => {},
        Fm = null;
      const hm = () => {
          Fm ??= function(mm) {
            const Hm = new Nm(CH, (() => performance.now())),
              Um = Am.NotificationProvider.showCustomPopup({
                body: Um => (0, pm.jsx)(oH, {
                  prompt: mm,
                  gate: Hm,
                  close: Um
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  Hm.isReady() && Um.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Um.tearDownNotification
          }(Hm)
        },
        bm = () => {
          dm || xm()
        };

      function am(mm) {
        return async Hm => {
          dm = !0;
          try {
            const dm = await mm(Hm);
            return "purchased" === dm && (Um = !0, hm(), xm()), dm
          } finally {
            dm = !1
          }
        }
      }
      const km = Am.NotificationProvider.showCustomPopup({
        body: Hm => {
          xm = Hm;
          const Um = () => {
            Hm(), (0, Bm.e)()
          };
          return "membership" === mm.kind ? (0, pm.jsx)(tH, {
            prompt: mm.prompt,
            buy: am(mm.buy),
            onOpenMemberCores: () => {
              Hm(), (0, Lm.c)(mm.prompt)
            },
            onLogIn: Um,
            onClose: Hm
          }) : (0, pm.jsx)(Ym, {
            prompt: mm.prompt,
            buy: am(mm.buy),
            onLogIn: Um,
            onOpenStore: () => {
              Hm(), (0, Pm.r)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: bm,
        onExitButton: bm,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: km.getResult().then((() => (Um || Hm.isHeld || (0, Dm.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: Hm.sku
        }), Um ? "purchased" : "declined"))),
        showSuccess: hm,
        close: () => {
          var mm;
          km.tearDownNotification(), null === (mm = Fm) || void 0 === mm || mm()
        }
      }
    }
    const JH = 24e4;
    let uH = null;

    function TH(mm, Hm) {
      const Um = mm.waitingBuy;
      mm.waitingBuy = null, null === Um || void 0 === Um || Um.settle(Hm)
    }

    function eH(mm, Hm) {
      dm.gameBridge.send("answerCreatorPurchase", {
        JB: mm,
        accepted: !0,
        uB: Hm
      })
    }

    function SH(mm) {
      dm.gameBridge.send("answerCreatorPurchase", {
        JB: mm,
        accepted: !1,
        uB: 0
      })
    }

    function rH(mm) {
      return "notEnoughCores" === mm || "alreadyMember" === mm ? (console.warn(`Creator purchase: a product prompt got the membership state ${mm}`), "failed") : mm
    }

    function gH(mm) {
      return "notEnough" === mm ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : mm
    }

    function yH(mm, Hm) {
      const Um = {
          sku: mm.cpSku,
          name: mm.cpName,
          description: mm.cpDescription,
          icon: mm.cpIcon,
          price: mm.cpPrice,
          gameName: mm.cpGameName,
          isTest: mm.cpIsTest,
          isHeld: mm.cpIsHeld
        },
        dm = mm => Um => function(mm, Hm, Um) {
          return new Promise((dm => {
            const xm = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${mm.JB}`), TH(mm, "failed")
            }), JH);
            mm.waitingBuy = {
              uB: Hm,
              settle: mm => {
                clearTimeout(xm), dm(Um(mm))
              }
            }, eH(mm.JB, Hm)
          }))
        }(Hm, Um, mm);
      return "product" === mm.cpProductKind ? {
        kind: "product",
        prompt: Um,
        buy: dm(rH)
      } : {
        kind: "membership",
        prompt: Um,
        buy: dm(gH)
      }
    }

    function EH(mm) {
      const Hm = mm;
      "prompt" === Hm.cpMsg ? function(mm) {
        var Hm;
        if ((null === (Hm = uH) || void 0 === Hm ? void 0 : Hm.JB) === mm.cpPromptId) return void(uH.declined ? SH(uH.JB) : null !== uH.waitingBuy && eH(uH.JB, uH.waitingBuy.uB));
        const Um = {
            JB: mm.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          dm = zH(yH(mm, Um));
        Um.close = dm.close, Um.showSuccess = dm.showSuccess, uH = Um, (0, xm.b)((() => {
          Um.ended = !0, dm.close(), TH(Um, "failed"), uH === Um && (uH = null)
        })), dm.result.then((mm => {
          "declined" !== mm || Um.ended || (Um.declined = !0, SH(Um.JB))
        }))
      }(Hm) : "state" === Hm.cpMsg ? function(mm) {
        const {
          cpPromptId: Hm,
          cpState: Um
        } = mm, dm = uH, xm = "notEnough" === Um || "notEnoughCores" === Um;
        (null === dm || void 0 === dm ? void 0 : dm.JB) !== Hm || dm.ended || xm && null === dm.waitingBuy || (xm || (dm.ended = !0), "closed" === Um || null === dm.waitingBuy ? dm.close() : "purchased" === Um && dm.showSuccess(), TH(dm, "closed" === Um ? "failed" : Um))
      }(Hm) : console.warn("Creator purchase: unknown game message", mm)
    }
  },
  10760: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return mm.active.reduce(((mm, Hm) => mm + Hm.cores), Hm)
    }

    function xm(mm, Hm, Um) {
      const xm = Hm - mm.freeCores;
      if (xm <= 0) return null;
      const Am = dm(mm, Hm);
      if (mm.ownedCores < Hm) return {
        shortBy: xm,
        kind: "ownTooFew",
        owned: mm.ownedCores,
        delegated: Am - Hm,
        upgradeTo: Am
      };
      const Dm = Am - mm.ownedCores;
      let Bm = 0;
      const Pm = [],
        Lm = [];
      for (const dm of mm.active) dm.unlocked || dm.lockedUntil <= Um ? (Bm += dm.cores, Pm.push(dm)) : Lm.push(dm);
      if (Bm >= Dm) return {
        shortBy: xm,
        kind: "freeable",
        upgradeTo: Am
      };
      Lm.sort(((mm, Hm) => mm.lockedUntil - Hm.lockedUntil));
      let Fm = Um;
      for (const dm of Lm) {
        if (Bm >= Dm && dm.lockedUntil > Fm) break;
        Fm = dm.lockedUntil, Pm.push(dm), Bm += dm.cores
      }
      Pm.sort(((mm, Hm) => Hm.cores - mm.cores));
      const hm = [];
      let bm = 0,
        am = 0;
      for (const [dm, lm] of Pm.entries()) {
        if (bm >= Dm) break;
        hm.push(lm), bm += lm.cores, am = dm
      }
      const km = hm[hm.length - 1],
        Rm = Pm.findLast(((mm, Hm) => Hm > am && bm - km.cores + mm.cores >= Dm));
      return void 0 !== Rm && (hm[hm.length - 1] = Rm), {
        shortBy: xm,
        kind: "locked",
        until: Fm,
        toEnd: hm,
        upgradeTo: Am
      }
    }

    function Am(mm, Hm) {
      return Hm && "ownTooFew" === (null === mm || void 0 === mm ? void 0 : mm.kind) && 0 === mm.owned && 0 === mm.delegated
    }

    function Dm(mm) {
      return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
    }
    Um.d(Hm, {
      b: () => xm,
      f: () => Dm,
      j: () => dm,
      k: () => Am
    })
  },
  40141: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(50);
    const xm = 2e3,
      Am = 10;

    function Dm(mm) {
      let {
        waiting: Hm,
        store: Um,
        data: Dm,
        arrived: Bm,
        onArrived: Pm,
        onGaveUp: Lm
      } = mm;
      const Fm = (0, dm.useRef)({
        arrived: Bm,
        onArrived: Pm,
        onGaveUp: Lm
      });
      Fm.current = {
        arrived: Bm,
        onArrived: Pm,
        onGaveUp: Lm
      }, (0, dm.useEffect)((() => {
        Hm && Fm.current.arrived(Dm) && Fm.current.onArrived()
      }), [Hm, Dm]), (0, dm.useEffect)((() => {
        if (!Hm) return;
        let mm, dm = !1,
          Dm = 0;
        const Bm = () => {
            mm = setTimeout((() => {
              Pm()
            }), xm)
          },
          Pm = async () => {
            Dm++, await Um.refresh(), dm || Fm.current.arrived(Um.getState().data) || (Dm >= Am ? Fm.current.onGaveUp() : Bm())
          };
        return Bm(), () => {
          dm = !0, clearTimeout(mm)
        }
      }), [Hm, Um])
    }
  },
  10775: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    var dm = Um(1471);

    function xm(mm, Hm, Um) {
      return (0, dm.h)(mm, Hm, function(mm) {
        return 6e4 * Math.ceil(mm / 6e4)
      }(Um), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10792: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(1471);

    function xm(mm, Hm, Um) {
      const xm = (0, dm.s)(mm, Hm),
        Am = Um.map((mm => {
          let {
            membershipName: Hm,
            game: Um
          } = mm;
          return null === Um ? Hm : (0, dm.F)(xm, "memberCores:membershipInGame", {
            membership: Hm,
            game: Um.name
          })
        }));
      return new Intl.ListFormat(xm, {
        type: "conjunction"
      }).format(Am)
    }
  },
  10725: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      e: () => bm,
      g: () => hm
    });
    var dm = Um(50),
      xm = Um(3393),
      Am = Um(1988),
      Dm = Um(2191),
      Bm = Um(1376),
      Pm = Um(1385);
    class Lm extends xm.c {
      constructor() {
        super("MemberCore delegations", ((mm, Hm) => Am.d.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
          retries: Hm ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Dm.d, "memberships")
      }
      async end(mm) {
        const Hm = {
            delegationId: mm
          },
          Um = await this.send("/social/membercores/end", Hm);
        return "ended" === Um.outcome && this.refresh(), Um
      }
      async endLockNow(mm) {
        const Hm = {
          delegationId: mm
        };
        await this.send("/social/membercores/end-lock-now", Hm), this.refresh()
      }
      async send(mm, Hm) {
        return await Am.d.makeSocialApiRequest(mm, await Pm.userContextManager.getCurrentUserContext(), Hm, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Fm = new Lm;

    function hm() {
      const {
        userContext: mm
      } = (0, Bm.e)();
      (0, dm.useEffect)((() => Fm.refetchWhileShown()), []);
      const Hm = (0, xm.f)(Fm, !0);
      return Hm.accountId === mm.whamm ? Hm : {
        ...Hm,
        data: null
      }
    }

    function bm(mm, Hm) {
      return null !== mm && 0 === mm.ownedCores && Hm.loaded && null === Hm.subscription
    }
  },
  10733: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      h: () => Lm,
      l: () => Dm,
      n: () => Fm,
      p: () => Bm,
      r: () => Am
    });
    var dm = Um(2838),
      xm = Um(10736);

    function Am(mm, Hm) {
      var Um;
      return null !== (Um = mm.find((mm => mm.cores >= Hm))) && void 0 !== Um ? Um : null
    }

    function Dm(mm) {
      return mm.flatMap((mm => {
        const Hm = (0, dm.O)(mm.productId);
        return null === Hm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
          cores: Hm,
          pkg: mm
        }]
      })).sort(((mm, Hm) => mm.cores - Hm.cores))
    }
    const Bm = {
      entitlementId: dm.L,
      placementId: dm.R
    };

    function Pm(mm) {
      return mm.flatMap((mm => {
        const Hm = (0, dm.O)(mm);
        return null === Hm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [Hm]
      }))
    }

    function Lm(mm, Hm) {
      return mm.filter((mm => Hm.includes(mm.cores)))
    }

    function Fm(mm, Hm, Um) {
      if (null === mm) return new Map;
      let dm = [];
      return mm.date.renews ? null !== Hm && (dm = (0, xm.b)(Um, Hm)) : dm = Um, new Map(dm.map((Hm => {
        let {
          delegationId: Um
        } = Hm;
        return [Um, mm.date.at]
      })))
    }
  },
  10738: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      g: () => am,
      h: () => bm
    });
    var dm = Um(50),
      xm = Um(2838),
      Am = Um(5787),
      Dm = Um(2803),
      Bm = Um(10725),
      Pm = Um(10733),
      Lm = Um(6012);

    function Fm(mm) {
      return null !== mm && mm.info.store === (0, Dm.getBillingStore)()
    }

    function hm(mm) {
      return (0, dm.useMemo)((() => null === mm ? [] : (0, Pm.e)(mm)), [mm])
    }

    function bm(mm) {
      let {
        subscription: Hm,
        reload: Um
      } = mm;
      const dm = hm(Fm(Hm) && (0, Dm.storeChangesPlansHere)() ? Hm.actions.changeTo : null);
      return null === Hm || 0 === dm.length ? null : {
        subscription: Hm,
        levels: dm,
        reload: Um
      }
    }

    function am(mm) {
      let {
        subscription: Hm
      } = mm;
      const Um = Fm(Hm),
        dm = hm(Um ? Hm.actions.changeAtRenewalTo : null),
        Am = Um ? Hm.info.pendingProductId : null,
        Dm = null === Am ? null : (0, xm.O)(Am);
      return null === Hm || 0 === dm.length && null === Dm ? null : {
        subscription: Hm,
        levels: dm,
        movingTo: Dm
      }
    }
    const km = {
      placementId: xm.R,
      plan: {
        item: xm.R
      },
      loadPreview: null
    };

    function Rm(mm) {
      let {
        inPopup: Hm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Um = (0, Dm.useMemberCorePlansSold)(),
        {
          offer: Fm,
          purchaseUnderWay: hm,
          notice: bm,
          subscribeHeld: am,
          mountedRef: Rm,
          checkOut: lm,
          retry: Im
        } = (0, Lm.e)(km, mm),
        [Nm, sm] = (0, dm.useState)(!1);
      let pm = null;
      async function Mm(mm) {
        if (!(0, Am.d)() || Hm) return !0;
        sm(!0);
        const Um = await (0, Am.g)((0, xm.N)(mm.cores), mm.pkg);
        return Rm.current && sm(!1), Um && Rm.current
      }
      return Um && "unavailable" !== (null === Fm || void 0 === Fm ? void 0 : Fm.kind) ? "loaded" === (null === Fm || void 0 === Fm ? void 0 : Fm.kind) && (pm = (0, Pm.l)(Fm.packages)) : pm = [], {
        plans: pm,
        loadFailed: Um && "loadFailed" === (null === Fm || void 0 === Fm ? void 0 : Fm.kind),
        retry: Im,
        purchaseUnderWay: hm || Nm,
        subscribeHeld: am,
        notice: bm,
        subscribePlan: async function(mm, Hm) {
          if (!await Mm(mm)) return null;
          const Um = await lm(mm.pkg, Hm);
          return "completed" === (null === Um || void 0 === Um ? void 0 : Um.kind) && Bm.d.refresh(), Um
        },
        changePlan: async function(mm, Hm, Um) {
          if (!await Mm(Hm)) return null;
          const dm = await lm(Hm.pkg, Um, mm.subscription.key);
          return "completed" === (null === dm || void 0 === dm ? void 0 : dm.kind) && (Bm.d.refresh(), Rm.current && mm.reload()), dm
        }
      }
    }
  },
  10740: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Im,
      g: () => Nm
    });
    var dm = Um(50),
      xm = Um(5467),
      Am = Um(5462),
      Dm = Um(135),
      Bm = Um(1376),
      Pm = Um(2191),
      Lm = Um(2803),
      Fm = Um(5514),
      hm = Um(5815),
      bm = Um(5824),
      am = Um(5803),
      km = Um(5438),
      Rm = Um(5447);

    function lm(mm, Hm) {
      let {
        customerInfo: Um
      } = mm;
      const dm = (0, Dm.c)(Um.entitlements, Hm);
      if (void 0 !== dm) return Object.entries(Um.subscriptions).find((mm => {
        let [, Hm] = mm;
        return Hm.productId === dm.productId && Hm.store === dm.store && !(0, xm.n)(Hm.status)
      }))
    }

    function Im(mm) {
      var Hm;
      return null !== (Hm = mm.pendingProductId) && void 0 !== Hm ? Hm : mm.productId
    }

    function Nm(mm, Hm) {
      var Um;
      const {
        userContext: xm
      } = (0, Bm.e)(), Nm = (0, Lm.usePurchasesAllowed)(), sm = Hm && Nm, pm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Um ? Um : null, Mm = (0, dm.useRef)(mm);
      Mm.current = mm;
      const [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)(0);
      (0, dm.useEffect)((() => {
        if (!sm) return;
        let mm = !1;
        const Hm = () => {
          (async function(mm) {
            var Hm, Um;
            const [dm, xm] = await Promise.all([(0, Rm.getBillingClient)().getSubscriptions(), null === mm ? [] : (0, km.l)(mm.placementId)]), Am = void 0 === (null === mm || void 0 === mm ? void 0 : mm.renewalPlacementIdOf) ? void 0 : lm(dm, mm.entitlementId), Dm = void 0 === Am ? null : null !== (Hm = null === mm || void 0 === mm || null === (Um = mm.renewalPlacementIdOf) || void 0 === Um ? void 0 : Um.call(mm, Im(Am[1]))) && void 0 !== Hm ? Hm : null;
            return [dm, null === Dm ? xm : await (0, km.l)(Dm)]
          })(Mm.current).then((Hm => {
            let [Um, dm] = Hm;
            mm || (Qm({
              for: xm,
              answer: Um,
              packages: dm
            }), cm(!1))
          }), (Hm => {
            console.error("Billing: loading the player's subscriptions failed:", Hm), mm || cm(!0)
          }))
        };
        Hm();
        const Um = Pm.d.addRefetchListener("billing", Hm);
        return () => {
          mm = !0, Um()
        }
      }), [sm, xm, pm, Cm]);
      const om = sm && null !== mm && null !== Km && Km.for === xm,
        zm = om ? function(mm, Hm, Um, dm) {
          var xm, Bm;
          const Pm = (0, am.b)(mm.customerInfo, Hm, dm),
            Fm = null === Pm ? void 0 : lm(mm, Hm);
          if (null === Pm || void 0 === Fm) return null;
          const [bm, km] = Fm, Rm = (0, Lm.getBillingStore)(), Nm = (0, Lm.getBillingSurface)(), sm = Im(km), pm = km.store === Rm && null !== (xm = Um.find((mm => mm.productId === sm))) && void 0 !== xm ? xm : null;
          return {
            key: bm,
            info: km,
            actions: (0, hm.j)(null !== (Bm = (0, Dm.c)(mm.actions, bm)) && void 0 !== Bm ? Bm : Am.t, km, Nm),
            date: Pm,
            pkg: pm,
            storePage: (0, hm.f)(km, Nm)
          }
        }(Km.answer, mm.entitlementId, Km.packages, Date.now()) : null;
      const Jm = sm && null !== mm && qm;
      return {
        subscription: zm,
        loaded: om,
        loading: sm && null !== mm && !om && !Jm,
        loadFailed: Jm,
        busy: Xm,
        errorKey: jm,
        change: async function(mm, Hm) {
          if (null === zm || Xm || (0, bm.d)(xm)) return !1;
          if (void 0 !== Hm && !await Hm()) return !1;
          tm(!0), Zm(null);
          try {
            const Hm = await
            function(mm, Hm) {
              const Um = (0, Rm.getBillingClient)();
              switch (Hm) {
                case "cancel":
                  return Um.cancelSubscription(mm);
                case "resume":
                  return Um.resumeSubscription(mm);
                default:
                  return Um.changeSubscriptionAtRenewal(mm, Hm.changeAtRenewalTo)
              }
            }(zm.key, mm);
            return Qm((mm => null === mm ? null : {
              ...mm,
              for: xm,
              answer: Hm
            })), (0, Fm.f)(), !1
          } catch (Um) {
            return (0, bm.g)(Um, Zm), !0
          } finally {
            tm(!1)
          }
        },
        openManagePage: async function() {
          if (null !== zm && !Xm && !(0, bm.d)(xm)) {
            tm(!0), Zm(null);
            try {
              await (0, bm.e)(zm.key)
            } catch (mm) {
              (0, bm.g)(mm, Zm)
            } finally {
              tm(!1)
            }
          }
        },
        reload: function() {
          cm(!1), nm((mm => mm + 1))
        }
      }
    }
  },
  10457: (mm, Hm, Um) => {
    function dm(mm) {
      let Hm = Am[mm];
      const Um = mm.split(" ");
      if (Um.splice(Um.length - 2, 2), Um.length > 0) {
        const mm = Um.join(" "),
          dm = xm[mm];
        dm && (Hm = dm)
      }
      return Hm
    }
    Um.d(Hm, {
      d: () => Am,
      g: () => dm
    });
    const xm = {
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
      Am = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10612: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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
  10445: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm,
      h: () => Im,
      k: () => km,
      m: () => hm,
      o: () => bm
    });
    var dm = Um(10451),
      xm = Um(10461),
      Am = Um(10457),
      Dm = Um(135);
    const Bm = new Set(["Air", "Unloaded", "temp"]),
      Pm = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Lm = new Set(dm.g);

    function Fm(mm) {
      var Hm;
      return !Bm.has(mm) && !Pm.test(mm) && (null === (Hm = (0, Dm.c)(xm.e, mm)) || void 0 === Hm ? void 0 : Hm.name) === mm
    }

    function hm(mm) {
      return Lm.has(mm)
    }

    function bm(mm) {
      return Fm(mm) || hm(mm)
    }
    const am = ["SuperGem", "MemberCore"];

    function km(mm) {
      return am.includes(mm)
    }
    let Rm = null;

    function lm() {
      return null === Rm && (xm.d.finish(), Rm = Object.keys(xm.e).filter(Fm).sort(((mm, Hm) => Number(void 0 === xm.e[mm].type) - Number(void 0 === xm.e[Hm].type)))), Rm
    }

    function Im(mm) {
      var Hm, Um;
      return ("GrayscaleArmour" === (null === (Hm = (0, Dm.c)(xm.e, mm)) || void 0 === Hm ? void 0 : Hm.type) || Object.hasOwn(Am.d, mm)) && null !== (Um = (0, Am.g)(mm)) && void 0 !== Um ? Um : null
    }
  },
  10736: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      let Um = function(mm) {
        let Hm = 0;
        for (const {
            cores: Um
          }
          of mm) Hm += Um;
        return Hm
      }(mm);
      const dm = [],
        xm = [...mm].sort(((mm, Hm) => Hm.startedAt - mm.startedAt));
      for (const Am of xm) {
        if (Um <= Hm) break;
        dm.push(Am), Um -= Am.cores
      }
      return dm
    }
    Um.d(Hm, {
      b: () => dm
    })
  },
  10451: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      g: () => xm
    });
    const dm = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);