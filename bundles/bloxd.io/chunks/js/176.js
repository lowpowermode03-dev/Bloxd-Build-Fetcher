export const id = 176;
export const ids = [176];
export const modules = {
  55125: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      onCreatorPurchaseGameMessage: () => Mu
    });
    var ei = Ui(2616),
      Ri = Ui(42258),
      Wi = Ui(1803),
      mi = Ui(1970),
      li = Ui(5180),
      Gi = Ui(3235),
      Ii = Ui(5961);
    Ui(4977);
    var vi = Ui(2696),
      Si = Ui(1470),
      Pi = Ui(4941),
      Di = Ui(4469),
      Zi = Ui(80),
      Xi = Ui(1320),
      Qi = Ui.n(Xi),
      zi = Ui(1939);
    class Yi {
      constructor(ii, ui) {
        this.delayMs = ii, this.now = ui, this.readyAt = null, this.pressStartedAt = null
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
        const ii = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === ii || ii >= this.readyAt)
      }
    }

    function di(ii) {
      const [ui, Ui] = (0, Zi.useState)(!1);
      return (0, Zi.useEffect)((() => {
        ii.open();
        const ui = setTimeout((() => {
          Ui(!0)
        }), ii.delayMs);
        return () => {
          clearTimeout(ui)
        }
      }), [ii]), {
        ready: ui,
        wrapperProps: {
          "data-pad-arming": ui ? void 0 : "",
          onPointerDownCapture: () => {
            ii.pressStarted()
          },
          onKeyDownCapture: ui => {
            if ("Enter" === ui.key || " " === ui.key) return ui.repeat || !ii.isReady() ? (ui.preventDefault(), void ui.stopPropagation()) : void ii.pressStarted()
          }
        }
      }
    }
    var si = Ui(1366);
    const Oi = 2100;

    function ti(ii) {
      let {
        disabled: ui = !1,
        loading: Ui = !1,
        onBuy: ei,
        analyticsClick: Ri,
        children: Wi
      } = ii;
      const [li] = (0, Zi.useState)((() => new Yi(Oi, (() => performance.now())))), {
        ready: Gi,
        wrapperProps: Ii
      } = di(li);
      return (0, si.jsxs)("div", {
        className: Qi()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Gi
        }),
        ...Ii,
        children: [(0, si.jsx)(zi.j, {
          disabled: ui,
          loading: Ui,
          padDefaultFocus: !0,
          onClick: () => {
            li.takeClick() && null === document.pointerLockElement && (Ri && (0, mi.reportAnalyticsClick)(Ri), ei())
          },
          children: Wi
        }), (0, si.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Oi}ms`
          }
        })]
      })
    }
    var Ti = Ui(4995),
      qi = Ui(5146),
      gi = Ui(5280),
      ri = Ui(5312),
      ki = Ui(2990),
      ji = Ui(9974),
      ni = Ui(1590),
      Vi = Ui(1845),
      Hi = Ui(2778),
      Ei = Ui(1956);

    function fi(ii) {
      let {
        title: ui,
        aside: Ui
      } = ii;
      return (0, si.jsxs)(ni.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, si.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: ui
        }), Ui]
      })
    }

    function Ni(ii) {
      let {
        kind: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)();
      return (0, si.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, si.jsx)("div", {
          children: Ui("creatorPurchase:testFree")
        }), "membership" === ui && (0, si.jsx)("div", {
          children: Ui("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function yi(ii) {
      let {
        icon: ui,
        className: Ui
      } = ii;
      return (0, si.jsxs)("div", {
        className: Ui,
        children: [(0, ji.l)(ui) && (0, si.jsx)(Vi.e, {
          name: ui
        }), !(0, ji.l)(ui) && (0, si.jsx)(Hi.c, {
          itemName: ui,
          amount: 0
        })]
      })
    }

    function Ki(ii) {
      let {
        prompt: ui,
        price: Ui
      } = ii;
      return (0, si.jsxs)("div", {
        className: Qi()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Ui)
        }),
        children: [(0, si.jsx)(yi, {
          icon: ui.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, si.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, si.jsx)("b", {
            children: ui.name
          }), "" !== ui.description && (0, si.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: ui.description
          })]
        }), Ui]
      })
    }

    function ci(ii) {
      let {
        hint: ui,
        label: Ui
      } = ii;
      return (0, si.jsxs)(si.Fragment, {
        children: [(0, si.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: ui
        }), (0, si.jsx)(zi.j, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Ui
        })]
      })
    }

    function oi(ii) {
      let {
        messageKey: ui,
        onRetry: Ui
      } = ii;
      return (0, si.jsx)(ri.f, {
        messageKey: ui,
        retry: Ui,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function Fi() {
      return (0, si.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, si.jsx)(Ei.e, {})
      })
    }

    function xi(ii) {
      let {
        ending: {
          messageKey: ui,
          tone: Ui
        },
        item: ei
      } = ii;
      const {
        t: Ri
      } = (0, Si.H)();
      return (0, si.jsx)("div", {
        className: Qi()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Ui
        }),
        children: Ri(ui, {
          item: ei
        })
      })
    }

    function ai(ii) {
      var ui;
      let {
        shortBy: Ui,
        source: ei,
        onPaid: Ri,
        onLogIn: Wi,
        onOpenStore: mi
      } = ii;
      const {
        t: li
      } = (0, Si.H)(), {
        bundles: Gi,
        loadFailed: Ii,
        retry: vi,
        purchaseUnderWay: Pi,
        notice: Xi,
        buyBundle: zi
      } = (0, Ti.b)(Wi), [Yi, di] = (0, Zi.useState)(null);
      if (Ii) return (0, si.jsx)(oi, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: vi
      });
      if (!Gi) return (0, si.jsx)(Fi, {});
      const {
        suggested: Oi,
        covers: ji
      } = (0, qi.b)(Gi, Ui), ni = null !== (ui = Oi.find((ii => ii.sku === Yi))) && void 0 !== ui ? ui : Oi[0], Vi = ni.amount - Ui, Hi = ji ? ni === Oi[0] ? "covers" : "upsell" : "short";
      return (0, si.jsxs)(si.Fragment, {
        children: [(0, si.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: Oi.map((ii => {
            const ui = ii === ni;
            return (0, si.jsxs)("button", {
              type: "button",
              className: Qi()("CreatorPurchaseBundle", {
                Selected: ui
              }),
              "aria-pressed": ui,
              disabled: Pi,
              onClick: () => {
                di(ii.sku)
              },
              children: [(0, si.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, si.jsx)(Di.h, {
                  amount: ii.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), ji && ii !== Oi[0] && (0, si.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: li("creatorPurchase:recommended")
                })]
              }), (0, si.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, gi.e)(ii.package)
              })]
            }, ii.sku)
          }))
        }), ji && Vi > 0 && (0, si.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: li("creatorPurchase:leftOver", {
            amount: Vi.toLocaleString()
          })
        }), !ji && (0, si.jsx)(ki.d, {
          className: "CreatorPurchaseMoreGems",
          onClick: mi,
          children: li("creatorPurchase:getMoreGems")
        }), (0, si.jsx)(ri.e, {
          notice: Xi,
          className: "CreatorPurchaseNotice"
        }), (0, si.jsx)(ti, {
          loading: Pi,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${ni.sku}:${Hi}`
          },
          onBuy: () => {
            !async function(ii) {
              const ui = await zi(ii, ei);
              ji && "completed" === ui.kind && Ri()
            }(ni)
          },
          children: li("general:buy")
        })]
      })
    }
    var Ai = Ui(3028),
      Mi = Ui(39395);

    function bi(ii) {
      let {
        prompt: ui,
        buy: Ui,
        store: ei,
        data: Ri,
        spendable: Wi,
        shortOutcome: mi,
        endings: li,
        gaveUp: Gi,
        onShort: Ii
      } = ii;
      const vi = (0, Ai.d)(),
        [Si, Pi] = (0, Zi.useState)({
          kind: "choose"
        }),
        Di = (0, Zi.useCallback)((() => {
          (async () => {
            let ii;
            Pi({
              kind: "buying"
            });
            try {
              ii = await Ui(ui.price)
            } catch (Ri) {
              console.error("Creator purchase: sending failed", ui.sku, Ri), ii = "failed"
            }
            if ("purchased" !== ii) {
              if (vi.current) ii === mi ? (await Ii(), vi.current && Pi({
                kind: "choose"
              })) : Pi({
                kind: "ended",
                ending: li[ii]
              })
            } else ui.isTest || ei.refresh()
          })()
        }), [Ui, li, vi, Ii, ui.isTest, ui.price, ui.sku, mi, ei]);
      (0, Mi.d)({
        waiting: "awaiting" === Si.kind,
        store: ei,
        data: Ri,
        arrived: ii => null !== ii && Wi(ii) >= ui.price,
        onArrived: Di,
        onGaveUp: () => {
          Pi({
            kind: "ended",
            ending: Gi
          })
        }
      });
      const Xi = (0, Zi.useCallback)((() => {
        Pi((ii => "choose" === ii.kind ? {
          kind: "awaiting"
        } : ii))
      }), []);
      return {
        step: Si,
        purchase: Di,
        onPaid: Xi
      }
    }

    function Ji(ii) {
      let {
        skip: ui = !1,
        watch: Ui
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ei = (0, Ai.d)(),
        [Ri, Wi] = (0, Zi.useState)(!ui),
        mi = (0, Zi.useCallback)((async () => {
          Wi(!0), await ii.refresh(), ei.current && Wi(!1)
        }), [ei, ii]);
      return (0, Zi.useEffect)((() => {
        ui || mi()
      }), [mi, ui]), (0, Zi.useEffect)((() => ui || null === Ui || void 0 === Ui ? void 0 : Ui()), [ui, Ui]), {
        reading: Ri,
        read: mi
      }
    }
    const wi = {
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
      Bi = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Li() {
      return Pi.premiumCurrencyWalletStore.refresh()
    }

    function Ci(ii) {
      var ui, Ui;
      let {
        prompt: ei,
        buy: Ri,
        onLogIn: Wi,
        onOpenStore: mi
      } = ii;
      const {
        t: li
      } = (0, Si.H)(), Gi = (0, vi.usePurchasesAllowed)(), Ii = (0, Pi.usePremiumCurrencyWalletState)(), Zi = null !== (ui = null === (Ui = Ii.data) || void 0 === Ui ? void 0 : Ui.balance) && void 0 !== ui ? ui : null, Xi = Ji(Pi.premiumCurrencyWalletStore, {
        skip: ei.isTest
      }), {
        step: Qi,
        purchase: zi,
        onPaid: Yi
      } = bi({
        prompt: ei,
        buy: Ri,
        store: Pi.premiumCurrencyWalletStore,
        data: Ii.data,
        spendable: ii => ii.balance,
        shortOutcome: "notEnough",
        endings: wi,
        gaveUp: Bi,
        onShort: Li
      }), di = ei.isTest || null === Zi ? 0 : ei.price - Zi, Oi = null === Zi && !ei.isTest, Ti = "choose" === Qi.kind && Oi && Ii.failed && !Xi.reading, qi = ei.name, gi = "choose" === Qi.kind && di <= 0 && !Ti, ri = ("choose" === Qi.kind || "awaiting" === Qi.kind) && !gi;
      return (0, si.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, si.jsx)(fi, {
          title: li("creatorPurchase:title", {
            item: qi
          }),
          aside: !ei.isTest && !Ti && (0, si.jsx)(Di.h, {
            amount: Zi,
            className: "CreatorPurchaseBalance",
            children: (0, si.jsx)("span", {
              children: li("creatorPurchase:owned")
            })
          })
        }), (0, si.jsx)(Ki, {
          prompt: ei,
          price: ri && (0, si.jsx)(Di.h, {
            amount: ei.price,
            className: "CreatorPurchasePrice"
          })
        }), ei.isTest && (0, si.jsx)(Ni, {
          kind: "product"
        }), Ti && (0, si.jsx)(oi, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Xi.read()
          }
        }), "choose" === Qi.kind && di > 0 && (0, si.jsxs)(si.Fragment, {
          children: [(0, si.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: li("creatorPurchase:shortBy", {
              amount: di.toLocaleString()
            })
          }), Gi && (0, si.jsx)(ai, {
            shortBy: di,
            source: (ki = ei.sku, `creatorProduct:${ki}`),
            onPaid: Yi,
            onLogIn: Wi,
            onOpenStore: mi
          })]
        }), gi && (0, si.jsx)(ti, {
          disabled: Oi,
          loading: Oi,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: ei.sku
          },
          onBuy: zi,
          children: (0, si.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [li("general:buy"), (0, si.jsx)("span", {
              children: "\xb7"
            }), (0, si.jsx)(Di.h, {
              amount: ei.price
            })]
          })
        }, Oi ? "awaitingBalance" : "ready"), ("awaiting" === Qi.kind || "buying" === Qi.kind) && (0, si.jsx)(ci, {
          hint: "awaiting" === Qi.kind ? li("creatorPurchase:awaitingGems") : li("creatorPurchase:buying", {
            item: qi
          }),
          label: li("general:buy")
        }), "ended" === Qi.kind && (0, si.jsx)(xi, {
          ending: Qi.ending,
          item: qi
        })]
      });
      var ki
    }
    var iu = Ui(2727),
      uu = Ui(10270),
      Uu = Ui(4943),
      eu = Ui(6028),
      Ru = Ui(10332),
      Wu = Ui(2735),
      mu = Ui(3197),
      lu = Ui(10344),
      Gu = Ui(171),
      Iu = Ui(5361),
      vu = Ui(5393),
      Su = Ui(10278),
      Pu = Ui(10292),
      Du = Ui(10297),
      Zu = Ui(4418),
      Xu = Ui(5632),
      Qu = Ui(5357);

    function zu(ii) {
      let {
        item: ui,
        coresNeeded: Ui,
        sku: ei,
        upgrading: Ri,
        heldPlan: Wi,
        noPlan: mi,
        tooFewSold: li,
        onPaid: Gi,
        onLogIn: Ii
      } = ii;
      const {
        t: vi
      } = (0, Si.H)(), {
        plans: Pi,
        loadFailed: Di,
        retry: Zi,
        purchaseUnderWay: Xi,
        subscribeHeld: Qi,
        notice: zi,
        subscribePlan: Yi,
        changePlan: di
      } = (0, Pu.d)(Ii, {
        inPopup: !0
      }), Oi = (0, Du.d)(Su.u, null !== Wi), Ti = null !== Oi.subscription && Oi.subscription.info.currentPeriodEnd <= Date.now();
      if (Di) return (0, si.jsx)(oi, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Zi
      });
      if (null === Pi || Oi.loading) return (0, si.jsx)(Fi, {});
      if (null !== Wi && Ti) return Wi;
      const qi = null === Ri ? (0, Su.v)(Pi, Ui) : (0, Su.v)((0, Su.i)(Pi, Ri.from.levels), Ri.cores);
      if (null === qi) return 0 === Pi.length ? mi : li;
      const gi = (0, Iu.d)(vi, qi.pkg, "long"),
        ki = 1 === Ui;
      let ji = "creatorPurchase:planNeedsBigger";
      return qi.cores === Ui && (ji = ki ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, si.jsxs)(si.Fragment, {
        children: [null === Ri && (0, si.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: vi(ji, {
            item: ui,
            count: Ui,
            cores: qi.cores,
            price: gi,
            lock: (0, Gu._)(iu.f)
          })
        }), (0, si.jsx)(ri.e, {
          notice: zi,
          className: "CreatorPurchaseNotice"
        }), (null === zi || void 0 === zi ? void 0 : zi.offersRestore) && (0, si.jsx)(Xu.d, {}), (0, si.jsx)(ti, {
          disabled: Qi,
          loading: Xi,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${ei}:${qi.cores}`
          },
          onBuy: () => {
            !async function() {
              const ii = function(ii) {
                  return `creatorMembership:${ii}`
                }(ei),
                ui = await (null === Ri ? Yi(qi, ii) : di(Ri.from, qi, ii));
              "completed" === (null === ui || void 0 === ui ? void 0 : ui.kind) && Gi()
            }()
          },
          children: vi(null === Ri ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, Qu.f)() && (0, si.jsx)(Qu.d, {
          pkg: qi.pkg
        })]
      })
    }

    function Yu(ii) {
      var ui, Ui;
      let {
        cores: ei,
        appStorePlanChange: Ri,
        tooFewSold: Wi,
        ...mi
      } = ii;
      const li = (0, Du.d)(Su.u, !0),
        Gi = (0, Pu.g)(li),
        Ii = null !== (ui = null === (Ui = li.subscription) || void 0 === Ui ? void 0 : Ui.storePage) && void 0 !== ui ? ui : null;
      if (li.loading) return (0, si.jsx)(Fi, {});
      if (li.loadFailed && !li.loaded) return (0, si.jsx)(oi, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: li.reload
      });
      if (null === Gi) {
        const ii = Ri && (0, Qu.f)() && "appStore" === (null === Ii || void 0 === Ii ? void 0 : Ii.store) ? Ii.url : null;
        return null === ii ? mi.noPlan : (0, si.jsx)(du, {
          url: ii,
          cores: ei,
          sku: mi.sku,
          tooFewSold: Wi
        })
      }
      return (0, si.jsx)(zu, {
        ...mi,
        upgrading: {
          from: Gi,
          cores: ei
        },
        heldPlan: null,
        tooFewSold: mi.noPlan
      })
    }

    function du(ii) {
      let {
        url: ui,
        cores: Ui,
        sku: ei,
        tooFewSold: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), {
        plans: mi,
        loadFailed: Gi,
        retry: Ii
      } = (0, Pu.d)(li.d, {
        inPopup: !0
      });
      return Gi ? (0, si.jsx)(oi, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Ii
      }) : null === mi ? (0, si.jsx)(Fi, {}) : null === (0, Su.v)(mi, Ui) ? Ri : (0, si.jsx)(zi.U, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: ei
        },
        onClick: () => {
          (0, Zu.i)(ui).catch((() => {}))
        },
        children: Wi("memberCores:changePlanInStore", {
          store: vu.n.appStore
        })
      })
    }
    var su = Ui(10315);
    const Ou = {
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

    function tu(ii) {
      let {
        shortfall: ui,
        plural: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Si.H)(), Wi = Ou.freeFrom[Ui];
      return (0, si.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: ei(Wi, {
          memberships: (0, lu.b)(Ri.code, Wi, ui.toEnd),
          date: (0, Ru.d)(Ri.code, Wi, ui.until)
        })
      })
    }

    function Tu(ii) {
      let {
        shortfall: ui,
        price: Ui,
        item: ei,
        sku: Ri,
        onOpenMemberCores: Wi,
        onPaid: mi,
        onLogIn: li
      } = ii;
      const {
        t: Gi
      } = (0, Si.H)(), Ii = (0, vi.useMemberCorePlansSold)(), Pi = 1 === ui.shortBy ? "one" : "other", Di = Ou["ownTooFew" === ui.kind ? "more" : "free"][Pi], Zi = (0, si.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Gi(Di, {
          count: ui.shortBy
        })
      }), Xi = (0, si.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Gi("creatorPurchase:coresNotSoldHere")
      }), Qi = Ii && (0, su.d)(ui), Yi = ii => (0, si.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Gi("creatorPurchase:noPlanGivesCores", {
          cores: String(ii)
        })
      }), di = (0, si.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Gi("creatorPurchase:coresRanOutHint")
      }), Oi = Ii && ui.upgradeTo <= Wu.v[Wu.v.length - 1], ti = (0, si.jsx)(zi.U, {
        className: "CreatorPurchaseMemberCores",
        href: mu.c,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: Ri
        },
        onClick: Wi,
        children: Gi("memberCores:title")
      }), Ti = Ii && "ownTooFew" === ui.kind && !Qi, qi = (0, si.jsxs)(si.Fragment, {
        children: [(0, si.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Gi("creatorPurchase:planCantGrow")
        }), ti]
      }), gi = (0, si.jsxs)(si.Fragment, {
        children: ["locked" === ui.kind && (0, si.jsx)(tu, {
          shortfall: ui,
          plural: Pi
        }), "freeable" === ui.kind && (0, si.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Gi(Ou.freeHint[Pi])
        })]
      });
      return (0, su.j)(ui, Ii) ? (0, si.jsx)(zu, {
        item: ei,
        coresNeeded: Ui,
        sku: Ri,
        upgrading: null,
        heldPlan: (0, si.jsxs)(si.Fragment, {
          children: [Zi, di, ti]
        }),
        noPlan: (0, si.jsxs)(si.Fragment, {
          children: [Zi, Xi]
        }),
        tooFewSold: (0, si.jsxs)(si.Fragment, {
          children: [Zi, Yi(Ui)]
        }),
        onPaid: mi,
        onLogIn: li
      }) : (0, si.jsxs)(si.Fragment, {
        children: [Zi, "ownTooFew" === ui.kind && !Ii && Xi, !Oi && gi, Qi && di, ("freeable" === ui.kind || "locked" === ui.kind || Qi || Ti && !Oi) && ti, Oi && (0, si.jsx)(Yu, {
          cores: ui.upgradeTo,
          item: ei,
          coresNeeded: Ui,
          sku: Ri,
          noPlan: Ti ? qi : gi,
          appStorePlanChange: !Qi,
          tooFewSold: (0, si.jsxs)(si.Fragment, {
            children: [Yi(ui.upgradeTo), Ti && ti, !Ti && gi]
          }),
          onPaid: mi,
          onLogIn: li
        })]
      })
    }
    const qu = {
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
      hu = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      gu = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function ru() {
      return uu.b.refetchWhileShown()
    }

    function ku(ii) {
      let {
        price: ui,
        item: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Si.H)(), Wi = (0, eu.e)(6e4), mi = 1 === ui ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, si.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: ei(mi, {
          count: ui,
          item: Ui,
          date: (0, Ru.d)(Ri.code, mi, Wi + iu.f)
        })
      })
    }

    function ju(ii) {
      const {
        t: ui
      } = (0, Si.H)(), {
        prompt: Ui
      } = ii;
      return Ui.isHeld ? (0, si.jsx)(nu, {
        prompt: Ui,
        title: ui("creatorPurchase:titleMember", {
          item: Ui.name
        }),
        children: (0, si.jsx)(zi.j, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: ii.onClose,
          children: ui("creatorPurchase:ok")
        })
      }) : Ui.isTest || iu.j ? (0, si.jsx)(Vu, {
        ...ii
      }) : (0, si.jsx)(nu, {
        prompt: Ui,
        title: ui("creatorPurchase:titleJoin", {
          item: Ui.name
        }),
        children: (0, si.jsx)(xi, {
          ending: gu,
          item: Ui.name
        })
      })
    }

    function nu(ii) {
      let {
        prompt: ui,
        title: Ui,
        children: ei
      } = ii;
      return (0, si.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, si.jsx)(fi, {
          title: Ui,
          aside: null
        }), (0, si.jsx)(Ki, {
          prompt: ui,
          price: !1
        }), ei]
      })
    }

    function Vu(ii) {
      var ui, Ui;
      let {
        prompt: ei,
        buy: Ri,
        onOpenMemberCores: Wi,
        onLogIn: mi
      } = ii;
      const {
        t: li
      } = (0, Si.H)(), Gi = (0, Uu.i)(uu.b, !1), {
        reading: Ii,
        read: vi
      } = Ji(uu.b, {
        skip: ei.isTest,
        watch: ru
      }), Pi = (0, Zi.useCallback)((() => {
        vi()
      }), [vi]), {
        step: Xi,
        purchase: Qi,
        onPaid: zi
      } = bi({
        prompt: ei,
        buy: Ri,
        store: uu.b,
        data: Gi.data,
        spendable: ii => ii.freeCores,
        shortOutcome: "notEnoughCores",
        endings: qu,
        gaveUp: hu,
        onShort: Pi
      }), Yi = Ii || Gi.failed ? null : Gi.data, di = null === Yi && !ei.isTest, Oi = ei.isTest || null === Yi ? null : (0, su.b)(Yi, ei.price, Date.now()), Ti = "choose" === Xi.kind && di && Gi.failed && !Ii, qi = ei.name, gi = ei.isTest || Gi.failed && !Ii || "ended" === Xi.kind ? 0 : null !== (ui = null === (Ui = Gi.data) || void 0 === Ui ? void 0 : Ui.freeCores) && void 0 !== ui ? ui : 0, ri = "choose" === Xi.kind && null === Oi && !Ti, ki = ("choose" === Xi.kind || "awaiting" === Xi.kind) && !ri;
      return (0, si.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, si.jsx)(fi, {
          title: li("creatorPurchase:titleJoin", {
            item: qi
          }),
          aside: gi > 0 && (0, si.jsx)(Di.b, {
            amount: gi,
            className: "CreatorPurchaseBalance"
          })
        }), (0, si.jsx)(Ki, {
          prompt: ei,
          price: ki && (0, si.jsx)(Di.b, {
            amount: ei.price,
            className: "CreatorPurchasePrice"
          })
        }), ei.isTest && (0, si.jsx)(Ni, {
          kind: "membership"
        }), Ti && (0, si.jsx)(oi, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            vi()
          }
        }), "choose" === Xi.kind && null !== Oi && (0, si.jsx)(Tu, {
          shortfall: Oi,
          price: ei.price,
          item: qi,
          sku: ei.sku,
          onOpenMemberCores: Wi,
          onPaid: zi,
          onLogIn: mi
        }), ri && (0, si.jsxs)(si.Fragment, {
          children: [!ei.isTest && (0, si.jsx)(ku, {
            price: ei.price,
            item: qi
          }), (0, si.jsx)(ti, {
            disabled: di,
            loading: di,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: ei.sku
            },
            onBuy: Qi,
            children: (0, si.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [li("creatorPurchase:join"), (0, si.jsx)("span", {
                children: "\xb7"
              }), (0, si.jsx)(Di.b, {
                amount: ei.price
              })]
            })
          }, di ? "awaitingCores" : "ready")]
        }), ("awaiting" === Xi.kind || "buying" === Xi.kind) && (0, si.jsx)(ci, {
          hint: "awaiting" === Xi.kind ? li("creatorPurchase:awaitingCores") : li("creatorPurchase:joining", {
            item: qi
          }),
          label: li("creatorPurchase:join")
        }), "ended" === Xi.kind && (0, si.jsx)(xi, {
          ending: Xi.ending,
          item: qi
        })]
      })
    }
    const Hu = 600,
      Eu = [{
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

    function fu(ii) {
      let {
        prompt: ui,
        gate: Ui,
        close: ei
      } = ii;
      const {
        t: Ri
      } = (0, Si.H)(), {
        wrapperProps: Wi
      } = di(Ui);
      return (0, si.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Hu}ms`
        },
        children: [(0, si.jsx)(fi, {
          title: Ri("creatorPurchase:got", {
            item: ui.name
          }),
          aside: ui.isTest && (0, si.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: Ri("creatorPurchase:testBadge")
          })
        }), (0, si.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, si.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, si.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, si.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: Eu.map(((ii, ui) => {
                let {
                  angle: Ui,
                  reach: ei,
                  delayMs: Ri,
                  colour: Wi,
                  size: mi,
                  spin: li
                } = ii;
                const Gi = Ui * Math.PI / 180;
                return (0, si.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${Wi}`,
                  style: {
                    "--x": Math.cos(Gi) * ei,
                    "--y": Math.sin(Gi) * ei,
                    "--angle": `${Ui}deg`,
                    "--delay": `${Ri}ms`,
                    "--size": mi,
                    "--spin": `${li}deg`
                  }
                }, ui)
              }))
            }), (0, si.jsx)(yi, {
              icon: ui.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, si.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== ui.description && (0, si.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: ui.description
            }), (0, si.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...Wi,
              children: (0, si.jsx)(zi.j, {
                padDefaultFocus: !0,
                onClick: () => {
                  Ui.takeClick() && ei()
                },
                children: Ri("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Nu(ii) {
      const {
        prompt: ui
      } = ii;
      let Ui = !1,
        ei = !1,
        Ri = () => {},
        vi = null;
      const Si = () => {
          vi ??= function(ii) {
            const ui = new Yi(Hu, (() => performance.now())),
              Ui = Wi.NotificationProvider.showCustomPopup({
                body: Ui => (0, si.jsx)(fu, {
                  prompt: ii,
                  gate: ui,
                  close: Ui
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  ui.isReady() && Ui.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Ui.tearDownNotification
          }(ui)
        },
        Pi = () => {
          ei || Ri()
        };

      function Di(ii) {
        return async ui => {
          ei = !0;
          try {
            const ei = await ii(ui);
            return "purchased" === ei && (Ui = !0, Si(), Ri()), ei
          } finally {
            ei = !1
          }
        }
      }
      const Zi = Wi.NotificationProvider.showCustomPopup({
        body: ui => {
          Ri = ui;
          const Ui = () => {
            ui(), (0, li.d)()
          };
          return "membership" === ii.kind ? (0, si.jsx)(ju, {
            prompt: ii.prompt,
            buy: Di(ii.buy),
            onOpenMemberCores: () => {
              ui(), (0, Ii.c)(ii.prompt)
            },
            onLogIn: Ui,
            onClose: ui
          }) : (0, si.jsx)(Ci, {
            prompt: ii.prompt,
            buy: Di(ii.buy),
            onLogIn: Ui,
            onOpenStore: () => {
              ui(), (0, Gi.s)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: Pi,
        onExitButton: Pi,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: Zi.getResult().then((() => (Ui || ui.isHeld || (0, mi.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: ui.sku
        }), Ui ? "purchased" : "declined"))),
        showSuccess: Si,
        close: () => {
          var ii;
          Zi.tearDownNotification(), null === (ii = vi) || void 0 === ii || ii()
        }
      }
    }
    const yu = 24e4;
    let Ku = null;

    function cu(ii, ui) {
      const Ui = ii.waitingBuy;
      ii.waitingBuy = null, null === Ui || void 0 === Ui || Ui.settle(ui)
    }

    function ou(ii, ui) {
      ei.gameBridge.send("answerCreatorPurchase", {
        Lv: ii,
        accepted: !0,
        Cv: ui
      })
    }

    function Fu(ii) {
      ei.gameBridge.send("answerCreatorPurchase", {
        Lv: ii,
        accepted: !1,
        Cv: 0
      })
    }

    function xu(ii) {
      return "notEnoughCores" === ii || "alreadyMember" === ii ? (console.warn(`Creator purchase: a product prompt got the membership state ${ii}`), "failed") : ii
    }

    function au(ii) {
      return "notEnough" === ii ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : ii
    }

    function Au(ii, ui) {
      const Ui = {
          sku: ii.cpSku,
          name: ii.cpName,
          description: ii.cpDescription,
          icon: ii.cpIcon,
          price: ii.cpPrice,
          gameName: ii.cpGameName,
          isTest: ii.cpIsTest,
          isHeld: ii.cpIsHeld
        },
        ei = ii => Ui => function(ii, ui, Ui) {
          return new Promise((ei => {
            const Ri = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${ii.Lv}`), cu(ii, "failed")
            }), yu);
            ii.waitingBuy = {
              Cv: ui,
              settle: ii => {
                clearTimeout(Ri), ei(Ui(ii))
              }
            }, ou(ii.Lv, ui)
          }))
        }(ui, Ui, ii);
      return "product" === ii.cpProductKind ? {
        kind: "product",
        prompt: Ui,
        buy: ei(xu)
      } : {
        kind: "membership",
        prompt: Ui,
        buy: ei(au)
      }
    }

    function Mu(ii) {
      const ui = ii;
      "prompt" === ui.cpMsg ? function(ii) {
        var ui;
        if ((null === (ui = Ku) || void 0 === ui ? void 0 : ui.Lv) === ii.cpPromptId) return void(Ku.declined ? Fu(Ku.Lv) : null !== Ku.waitingBuy && ou(Ku.Lv, Ku.waitingBuy.Cv));
        const Ui = {
            Lv: ii.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          ei = Nu(Au(ii, Ui));
        Ui.close = ei.close, Ui.showSuccess = ei.showSuccess, Ku = Ui, (0, Ri.c)((() => {
          Ui.ended = !0, ei.close(), cu(Ui, "failed"), Ku === Ui && (Ku = null)
        })), ei.result.then((ii => {
          "declined" !== ii || Ui.ended || (Ui.declined = !0, Fu(Ui.Lv))
        }))
      }(ui) : "state" === ui.cpMsg ? function(ii) {
        const {
          cpPromptId: ui,
          cpState: Ui
        } = ii, ei = Ku, Ri = "notEnough" === Ui || "notEnoughCores" === Ui;
        (null === ei || void 0 === ei ? void 0 : ei.Lv) !== ui || ei.ended || Ri && null === ei.waitingBuy || (Ri || (ei.ended = !0), "closed" === Ui || null === ei.waitingBuy ? ei.close() : "purchased" === Ui && ei.showSuccess(), cu(ei, "closed" === Ui ? "failed" : Ui))
      }(ui) : console.warn("Creator purchase: unknown game message", ii)
    }
  },
  10315: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return ii.active.reduce(((ii, ui) => ii + ui.cores), ui)
    }

    function Ri(ii, ui, Ui) {
      const Ri = ui - ii.freeCores;
      if (Ri <= 0) return null;
      const Wi = ei(ii, ui);
      if (ii.ownedCores < ui) return {
        shortBy: Ri,
        kind: "ownTooFew",
        owned: ii.ownedCores,
        delegated: Wi - ui,
        upgradeTo: Wi
      };
      const mi = Wi - ii.ownedCores;
      let li = 0;
      const Gi = [],
        Ii = [];
      for (const ei of ii.active) ei.unlocked || ei.lockedUntil <= Ui ? (li += ei.cores, Gi.push(ei)) : Ii.push(ei);
      if (li >= mi) return {
        shortBy: Ri,
        kind: "freeable",
        upgradeTo: Wi
      };
      Ii.sort(((ii, ui) => ii.lockedUntil - ui.lockedUntil));
      let vi = Ui;
      for (const ei of Ii) {
        if (li >= mi && ei.lockedUntil > vi) break;
        vi = ei.lockedUntil, Gi.push(ei), li += ei.cores
      }
      Gi.sort(((ii, ui) => ui.cores - ii.cores));
      const Si = [];
      let Pi = 0,
        Di = 0;
      for (const [ei, Qi] of Gi.entries()) {
        if (Pi >= mi) break;
        Si.push(Qi), Pi += Qi.cores, Di = ei
      }
      const Zi = Si[Si.length - 1],
        Xi = Gi.findLast(((ii, ui) => ui > Di && Pi - Zi.cores + ii.cores >= mi));
      return void 0 !== Xi && (Si[Si.length - 1] = Xi), {
        shortBy: Ri,
        kind: "locked",
        until: vi,
        toEnd: Si,
        upgradeTo: Wi
      }
    }

    function Wi(ii, ui) {
      return ui && "ownTooFew" === (null === ii || void 0 === ii ? void 0 : ii.kind) && 0 === ii.owned && 0 === ii.delegated
    }

    function mi(ii) {
      return "ownTooFew" === ii.kind && 0 === ii.owned && ii.delegated > 0
    }
    Ui.d(ui, {
      b: () => Ri,
      d: () => mi,
      g: () => ei,
      j: () => Wi
    })
  },
  39395: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(80);
    const Ri = 2e3,
      Wi = 10;

    function mi(ii) {
      let {
        waiting: ui,
        store: Ui,
        data: mi,
        arrived: li,
        onArrived: Gi,
        onGaveUp: Ii
      } = ii;
      const vi = (0, ei.useRef)({
        arrived: li,
        onArrived: Gi,
        onGaveUp: Ii
      });
      vi.current = {
        arrived: li,
        onArrived: Gi,
        onGaveUp: Ii
      }, (0, ei.useEffect)((() => {
        ui && vi.current.arrived(mi) && vi.current.onArrived()
      }), [ui, mi]), (0, ei.useEffect)((() => {
        if (!ui) return;
        let ii, ei = !1,
          mi = 0;
        const li = () => {
            ii = setTimeout((() => {
              Gi()
            }), Ri)
          },
          Gi = async () => {
            mi++, await Ui.refresh(), ei || vi.current.arrived(Ui.getState().data) || (mi >= Wi ? vi.current.onGaveUp() : li())
          };
        return li(), () => {
          ei = !0, clearTimeout(ii)
        }
      }), [ui, Ui])
    }
  },
  10332: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(1470);

    function Ri(ii, ui, Ui) {
      return (0, ei.g)(ii, ui, function(ii) {
        return 6e4 * Math.ceil(ii / 6e4)
      }(Ui), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10344: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1470);

    function Ri(ii, ui, Ui) {
      const Ri = (0, ei.s)(ii, ui),
        Wi = Ui.map((ii => {
          let {
            membershipName: ui,
            game: Ui
          } = ii;
          return null === Ui ? ui : (0, ei.C)(Ri, "memberCores:membershipInGame", {
            membership: ui,
            game: Ui.name
          })
        }));
      return new Intl.ListFormat(Ri, {
        type: "conjunction"
      }).format(Wi)
    }
  },
  10270: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => Pi,
      g: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(4943),
      Wi = Ui(1996),
      mi = Ui(2199),
      li = Ui(1397),
      Gi = Ui(1399);
    class Ii extends Ri.e {
      constructor() {
        super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
          retries: ui ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(mi.b, "memberships")
      }
      async end(ii) {
        const ui = {
            delegationId: ii
          },
          Ui = await this.send("/social/membercores/end", ui);
        return "ended" === Ui.outcome && this.refresh(), Ui
      }
      async endLockNow(ii) {
        const ui = {
          delegationId: ii
        };
        await this.send("/social/membercores/end-lock-now", ui), this.refresh()
      }
      async send(ii, ui) {
        return await Wi.d.makeSocialApiRequest(ii, await Gi.userContextManager.getCurrentUserContext(), ui, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const vi = new Ii;

    function Si() {
      const {
        userContext: ii
      } = (0, li.d)();
      (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
      const ui = (0, Ri.i)(vi, !0);
      return ui.accountId === ii.whamm ? ui : {
        ...ui,
        data: null
      }
    }

    function Pi(ii, ui) {
      return null !== ii && 0 === ii.ownedCores && ui.loaded && null === ui.subscription
    }
  },
  10278: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      i: () => Ii,
      m: () => mi,
      q: () => vi,
      u: () => li,
      v: () => Wi
    });
    var ei = Ui(2735),
      Ri = Ui(10283);

    function Wi(ii, ui) {
      var Ui;
      return null !== (Ui = ii.find((ii => ii.cores >= ui))) && void 0 !== Ui ? Ui : null
    }

    function mi(ii) {
      return ii.flatMap((ii => {
        const ui = (0, ei.E)(ii.productId);
        return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
          cores: ui,
          pkg: ii
        }]
      })).sort(((ii, ui) => ii.cores - ui.cores))
    }
    const li = {
      entitlementId: ei.A,
      placementId: ei.I
    };

    function Gi(ii) {
      return ii.flatMap((ii => {
        const ui = (0, ei.E)(ii);
        return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
      }))
    }

    function Ii(ii, ui) {
      return ii.filter((ii => ui.includes(ii.cores)))
    }

    function vi(ii, ui, Ui) {
      if (null === ii) return new Map;
      let ei = [];
      return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
        let {
          delegationId: Ui
        } = ui;
        return [Ui, ii.date.at]
      })))
    }
  },
  10292: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      f: () => Di,
      g: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(2735),
      Wi = Ui(5357),
      mi = Ui(2696),
      li = Ui(10270),
      Gi = Ui(10278),
      Ii = Ui(5629);

    function vi(ii) {
      return null !== ii && ii.info.store === (0, mi.getBillingStore)()
    }

    function Si(ii) {
      return (0, ei.useMemo)((() => null === ii ? [] : (0, Gi.e)(ii)), [ii])
    }

    function Pi(ii) {
      let {
        subscription: ui,
        reload: Ui
      } = ii;
      const ei = Si(vi(ui) && (0, mi.storeChangesPlansHere)() ? ui.actions.changeTo : null);
      return null === ui || 0 === ei.length ? null : {
        subscription: ui,
        levels: ei,
        reload: Ui
      }
    }

    function Di(ii) {
      let {
        subscription: ui
      } = ii;
      const Ui = vi(ui),
        ei = Si(Ui ? ui.actions.changeAtRenewalTo : null),
        Wi = Ui ? ui.info.pendingProductId : null,
        mi = null === Wi ? null : (0, Ri.E)(Wi);
      return null === ui || 0 === ei.length && null === mi ? null : {
        subscription: ui,
        levels: ei,
        movingTo: mi
      }
    }
    const Zi = {
      placementId: Ri.I,
      plan: {
        item: Ri.I
      },
      loadPreview: null
    };

    function Xi(ii) {
      let {
        inPopup: ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ui = (0, mi.useMemberCorePlansSold)(),
        {
          offer: vi,
          purchaseUnderWay: Si,
          notice: Pi,
          subscribeHeld: Di,
          mountedRef: Xi,
          checkOut: Qi,
          retry: zi
        } = (0, Ii.g)(Zi, ii),
        [Yi, di] = (0, ei.useState)(!1);
      let si = null;
      async function Oi(ii) {
        if (!(0, Wi.f)() || ui) return !0;
        di(!0);
        const Ui = await (0, Wi.g)((0, Ri.C)(ii.cores), ii.pkg);
        return Xi.current && di(!1), Ui && Xi.current
      }
      return Ui && "unavailable" !== (null === vi || void 0 === vi ? void 0 : vi.kind) ? "loaded" === (null === vi || void 0 === vi ? void 0 : vi.kind) && (si = (0, Gi.m)(vi.packages)) : si = [], {
        plans: si,
        loadFailed: Ui && "loadFailed" === (null === vi || void 0 === vi ? void 0 : vi.kind),
        retry: zi,
        purchaseUnderWay: Si || Yi,
        subscribeHeld: Di,
        notice: Pi,
        subscribePlan: async function(ii, ui) {
          if (!await Oi(ii)) return null;
          const Ui = await Qi(ii.pkg, ui);
          return "completed" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) && li.b.refresh(), Ui
        },
        changePlan: async function(ii, ui, Ui) {
          if (!await Oi(ui)) return null;
          const ei = await Qi(ui.pkg, Ui, ii.subscription.key);
          return "completed" === (null === ei || void 0 === ei ? void 0 : ei.kind) && (li.b.refresh(), Xi.current && ii.reload()), ei
        }
      }
    }
  },
  10297: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => zi,
      d: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(5036),
      Wi = Ui(5028),
      mi = Ui(159),
      li = Ui(1397),
      Gi = Ui(2199),
      Ii = Ui(2696),
      vi = Ui(5087),
      Si = Ui(5393),
      Pi = Ui(5397),
      Di = Ui(5377),
      Zi = Ui(5011),
      Xi = Ui(5020);

    function Qi(ii, ui) {
      let {
        customerInfo: Ui
      } = ii;
      const ei = (0, mi.e)(Ui.entitlements, ui);
      if (void 0 !== ei) return Object.entries(Ui.subscriptions).find((ii => {
        let [, ui] = ii;
        return ui.productId === ei.productId && ui.store === ei.store && !(0, Ri.g)(ui.status)
      }))
    }

    function zi(ii) {
      var ui;
      return null !== (ui = ii.pendingProductId) && void 0 !== ui ? ui : ii.productId
    }

    function Yi(ii, ui) {
      var Ui;
      const {
        userContext: Ri
      } = (0, li.d)(), Yi = (0, Ii.usePurchasesAllowed)(), di = ui && Yi, si = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.placementId) && void 0 !== Ui ? Ui : null, Oi = (0, ei.useRef)(ii);
      Oi.current = ii;
      const [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(!1), [ji, ni] = (0, ei.useState)(null), [Vi, Hi] = (0, ei.useState)(0);
      (0, ei.useEffect)((() => {
        if (!di) return;
        let ii = !1;
        const ui = () => {
          (async function(ii) {
            var ui, Ui;
            const [ei, Ri] = await Promise.all([(0, Xi.getBillingClient)().getSubscriptions(), null === ii ? [] : (0, Zi.h)(ii.placementId)]), Wi = void 0 === (null === ii || void 0 === ii ? void 0 : ii.renewalPlacementIdOf) ? void 0 : Qi(ei, ii.entitlementId), mi = void 0 === Wi ? null : null !== (ui = null === ii || void 0 === ii || null === (Ui = ii.renewalPlacementIdOf) || void 0 === Ui ? void 0 : Ui.call(ii, zi(Wi[1]))) && void 0 !== ui ? ui : null;
            return [ei, null === mi ? Ri : await (0, Zi.h)(mi)]
          })(Oi.current).then((ui => {
            let [Ui, ei] = ui;
            ii || (Ti({
              for: Ri,
              answer: Ui,
              packages: ei
            }), gi(!1))
          }), (ui => {
            console.error("Billing: loading the player's subscriptions failed:", ui), ii || gi(!0)
          }))
        };
        ui();
        const Ui = Gi.b.addRefetchListener("billing", ui);
        return () => {
          ii = !0, Ui()
        }
      }), [di, Ri, si, Vi]);
      const Ei = di && null !== ii && null !== ti && ti.for === Ri,
        fi = Ei ? function(ii, ui, Ui, ei) {
          var Ri, li;
          const Gi = (0, Di.b)(ii.customerInfo, ui, ei),
            vi = null === Gi ? void 0 : Qi(ii, ui);
          if (null === Gi || void 0 === vi) return null;
          const [Pi, Zi] = vi, Xi = (0, Ii.getBillingStore)(), Yi = (0, Ii.getBillingSurface)(), di = zi(Zi), si = Zi.store === Xi && null !== (Ri = Ui.find((ii => ii.productId === di))) && void 0 !== Ri ? Ri : null;
          return {
            key: Pi,
            info: Zi,
            actions: (0, Si.m)(null !== (li = (0, mi.e)(ii.actions, Pi)) && void 0 !== li ? li : Wi.u, Zi, Yi),
            date: Gi,
            pkg: si,
            storePage: (0, Si.g)(Zi, Yi)
          }
        }(ti.answer, ii.entitlementId, ti.packages, Date.now()) : null;
      const Ni = di && null !== ii && qi;
      return {
        subscription: fi,
        loaded: Ei,
        loading: di && null !== ii && !Ei && !Ni,
        loadFailed: Ni,
        busy: ri,
        errorKey: ji,
        change: async function(ii, ui) {
          if (null === fi || ri || (0, Pi.b)(Ri)) return !1;
          if (void 0 !== ui && !await ui()) return !1;
          ki(!0), ni(null);
          try {
            const ui = await
            function(ii, ui) {
              const Ui = (0, Xi.getBillingClient)();
              switch (ui) {
                case "cancel":
                  return Ui.cancelSubscription(ii);
                case "resume":
                  return Ui.resumeSubscription(ii);
                default:
                  return Ui.changeSubscriptionAtRenewal(ii, ui.changeAtRenewalTo)
              }
            }(fi.key, ii);
            return Ti((ii => null === ii ? null : {
              ...ii,
              for: Ri,
              answer: ui
            })), (0, vi.h)(), !1
          } catch (Ui) {
            return (0, Pi.h)(Ui, ni), !0
          } finally {
            ki(!1)
          }
        },
        openManagePage: async function() {
          if (null !== fi && !ri && !(0, Pi.b)(Ri)) {
            ki(!0), ni(null);
            try {
              await (0, Pi.e)(fi.key)
            } catch (ii) {
              (0, Pi.h)(ii, ni)
            } finally {
              ki(!1)
            }
          }
        },
        reload: function() {
          gi(!1), Hi((ii => ii + 1))
        }
      }
    }
  },
  9990: (ii, ui, Ui) => {
    function ei(ii) {
      let ui = Wi[ii];
      const Ui = ii.split(" ");
      if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
        const ii = Ui.join(" "),
          ei = Ri[ii];
        ei && (ui = ei)
      }
      return ui
    }
    Ui.d(ui, {
      d: () => Wi,
      f: () => ei
    });
    const Ri = {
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
      Wi = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
  9974: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi,
      h: () => zi,
      i: () => Zi,
      l: () => Si,
      p: () => Pi
    });
    var ei = Ui(9982),
      Ri = Ui(9997),
      Wi = Ui(9990),
      mi = Ui(159);
    const li = new Set(["Air", "Unloaded", "temp"]),
      Gi = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Ii = new Set(ei.g);

    function vi(ii) {
      var ui;
      return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
    }

    function Si(ii) {
      return Ii.has(ii)
    }

    function Pi(ii) {
      return vi(ii) || Si(ii)
    }
    const Di = ["SuperGem", "MemberCore"];

    function Zi(ii) {
      return Di.includes(ii)
    }
    let Xi = null;

    function Qi() {
      return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
    }

    function zi(ii) {
      var ui, Ui;
      return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
    }
  },
  10283: (ii, ui, Ui) => {
    function ei(ii, ui) {
      let Ui = function(ii) {
        let ui = 0;
        for (const {
            cores: Ui
          }
          of ii) ui += Ui;
        return ui
      }(ii);
      const ei = [],
        Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
      for (const Wi of Ri) {
        if (Ui <= ui) break;
        ei.push(Wi), Ui -= Wi.cores
      }
      return ei
    }
    Ui.d(ui, {
      d: () => ei
    })
  },
  9982: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    });
    const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);