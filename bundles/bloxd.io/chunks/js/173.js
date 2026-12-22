export const id = 173;
export const ids = [173];
export const modules = {
  54944: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      onCreatorPurchaseGameMessage: () => Vm
    });
    var Qk = Gk(2579),
      hk = Gk(42122),
      ck = Gk(1757),
      xk = Gk(1935),
      Hk = Gk(4915),
      Jk = Gk(3231),
      dk = Gk(5684);
    Gk(4692);
    var Zk = Gk(1424),
      jk = Gk(4650),
      Mk = Gk(4204),
      nk = Gk(68),
      ek = Gk(1291),
      Xk = Gk.n(ek),
      Uk = Gk(1913);
    class gk {
      constructor(kk, mk) {
        this.delayMs = kk, this.now = mk, this.readyAt = null, this.pressStartedAt = null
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
        const kk = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === kk || kk >= this.readyAt)
      }
    }

    function lk(kk) {
      const [mk, Gk] = (0, nk.useState)(!1);
      return (0, nk.useEffect)((() => {
        kk.open();
        const mk = setTimeout((() => {
          Gk(!0)
        }), kk.delayMs);
        return () => {
          clearTimeout(mk)
        }
      }), [kk]), {
        ready: mk,
        wrapperProps: {
          "data-pad-arming": mk ? void 0 : "",
          onPointerDownCapture: () => {
            kk.pressStarted()
          },
          onKeyDownCapture: mk => {
            if ("Enter" === mk.key || " " === mk.key) return mk.repeat || !kk.isReady() ? (mk.preventDefault(), void mk.stopPropagation()) : void kk.pressStarted()
          }
        }
      }
    }
    var pk = Gk(1322);
    const qk = 3e3;

    function Ck(kk) {
      let {
        disabled: mk = !1,
        loading: Gk = !1,
        onBuy: Qk,
        analyticsClick: hk,
        children: ck
      } = kk;
      const [Hk] = (0, nk.useState)((() => new gk(qk, (() => performance.now())))), {
        ready: Jk,
        wrapperProps: dk
      } = lk(Hk);
      return (0, pk.jsxs)("div", {
        className: Xk()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Jk
        }),
        ...dk,
        children: [(0, pk.jsx)(Uk.k, {
          disabled: mk,
          loading: Gk,
          padDefaultFocus: !0,
          onClick: () => {
            Hk.takeClick() && null === document.pointerLockElement && (hk && (0, xk.reportAnalyticsClick)(hk), Qk())
          },
          children: ck
        }), (0, pk.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${qk}ms`
          }
        })]
      })
    }
    var Rk = Gk(4728),
      Pk = Gk(4878),
      Lk = Gk(5012),
      ik = Gk(5044),
      Ik = Gk(2948),
      Tk = Gk(9736),
      vk = Gk(1533),
      Sk = Gk(1807),
      uk = Gk(2748),
      Dk = Gk(1922);

    function ak(kk) {
      let {
        title: mk,
        aside: Gk
      } = kk;
      return (0, pk.jsxs)(vk.d, {
        className: "CreatorPurchaseHeader",
        children: [(0, pk.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: mk
        }), Gk]
      })
    }

    function wk(kk) {
      let {
        kind: mk
      } = kk;
      const {
        t: Gk
      } = (0, Zk.F)();
      return (0, pk.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, pk.jsx)("div", {
          children: Gk("creatorPurchase:testFree")
        }), "membership" === mk && (0, pk.jsx)("div", {
          children: Gk("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function Ek(kk) {
      let {
        icon: mk,
        className: Gk
      } = kk;
      return (0, pk.jsxs)("div", {
        className: Gk,
        children: [(0, Tk.j)(mk) && (0, pk.jsx)(Sk.c, {
          name: mk
        }), !(0, Tk.j)(mk) && (0, pk.jsx)(uk.b, {
          itemName: mk,
          amount: 0
        })]
      })
    }

    function Yk(kk) {
      let {
        prompt: mk,
        price: Gk
      } = kk;
      return (0, pk.jsxs)("div", {
        className: Xk()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Gk)
        }),
        children: [(0, pk.jsx)(Ek, {
          icon: mk.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, pk.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, pk.jsx)("b", {
            children: mk.name
          }), "" !== mk.description && (0, pk.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: mk.description
          })]
        }), Gk]
      })
    }

    function Ok(kk) {
      let {
        hint: mk,
        label: Gk
      } = kk;
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: mk
        }), (0, pk.jsx)(Uk.k, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Gk
        })]
      })
    }

    function Kk(kk) {
      let {
        messageKey: mk,
        onRetry: Gk
      } = kk;
      return (0, pk.jsx)(ik.f, {
        messageKey: mk,
        retry: Gk,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function bk() {
      return (0, pk.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, pk.jsx)(Dk.b, {})
      })
    }

    function tk(kk) {
      let {
        ending: {
          messageKey: mk,
          tone: Gk
        },
        item: Qk
      } = kk;
      const {
        t: hk
      } = (0, Zk.F)();
      return (0, pk.jsx)("div", {
        className: Xk()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Gk
        }),
        children: hk(mk, {
          item: Qk
        })
      })
    }

    function Bk(kk) {
      var mk;
      let {
        shortBy: Gk,
        source: Qk,
        onPaid: hk,
        onLogIn: ck,
        onOpenStore: xk
      } = kk;
      const {
        t: Hk
      } = (0, Zk.F)(), {
        bundles: Jk,
        loadFailed: dk,
        retry: jk,
        purchaseUnderWay: ek,
        notice: Uk,
        buyBundle: gk
      } = (0, Rk.e)(ck), [lk, qk] = (0, nk.useState)(null), Tk = (0, pk.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Hk("creatorPurchase:shortBy", {
          amount: Gk.toLocaleString()
        })
      });
      if (dk) return (0, pk.jsxs)(pk.Fragment, {
        children: [Tk, (0, pk.jsx)(Kk, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: jk
        })]
      });
      if (!Jk) return (0, pk.jsxs)(pk.Fragment, {
        children: [Tk, (0, pk.jsx)(bk, {})]
      });
      const {
        suggested: vk,
        covers: Sk
      } = (0, Pk.e)(Jk, Gk), uk = null !== (mk = vk.find((kk => kk.sku === lk))) && void 0 !== mk ? mk : vk[0], Dk = uk.amount - Gk, ak = Sk ? uk === vk[0] ? "covers" : "upsell" : "short";
      return (0, pk.jsxs)(pk.Fragment, {
        children: [Tk, (0, pk.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: vk.map((kk => {
            const mk = kk === uk;
            return (0, pk.jsxs)("button", {
              type: "button",
              className: Xk()("CreatorPurchaseBundle", {
                Selected: mk
              }),
              "aria-pressed": mk,
              disabled: ek,
              onClick: () => {
                qk(kk.sku)
              },
              children: [(0, pk.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, pk.jsx)(Mk.f, {
                  amount: kk.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), Sk && kk !== vk[0] && (0, pk.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: Hk("creatorPurchase:recommended")
                })]
              }), (0, pk.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, Lk.i)(kk.package)
              })]
            }, kk.sku)
          }))
        }), Sk && Dk > 0 && (0, pk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Hk("creatorPurchase:leftOver", {
            amount: Dk.toLocaleString()
          })
        }), !Sk && (0, pk.jsx)(Ik.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: xk,
          children: Hk("creatorPurchase:getMoreGems")
        }), (0, pk.jsx)(ik.c, {
          notice: Uk,
          className: "CreatorPurchaseNotice"
        }), (0, pk.jsx)(Ck, {
          loading: ek,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${uk.sku}:${ak}`
          },
          onBuy: () => {
            !async function(kk) {
              const mk = await gk(kk, Qk);
              Sk && "completed" === mk.kind && hk()
            }(uk)
          },
          children: Hk("general:buy")
        })]
      })
    }
    var Nk = Gk(2983),
      Wk = Gk(39232);

    function Vk(kk) {
      let {
        prompt: mk,
        buy: Gk,
        store: Qk,
        data: hk,
        spendable: ck,
        shortOutcome: xk,
        endings: Hk,
        gaveUp: Jk,
        onShort: dk
      } = kk;
      const Zk = (0, Nk.b)(),
        [jk, Mk] = (0, nk.useState)({
          kind: "choose"
        }),
        ek = (0, nk.useCallback)((() => {
          (async () => {
            let kk;
            Mk({
              kind: "buying"
            });
            try {
              kk = await Gk(mk.price)
            } catch (hk) {
              console.error("Creator purchase: sending failed", mk.sku, hk), kk = "failed"
            }
            if ("purchased" !== kk) {
              if (Zk.current) kk === xk ? (await dk(), Zk.current && Mk({
                kind: "choose"
              })) : Mk({
                kind: "ended",
                ending: Hk[kk]
              })
            } else mk.isTest || Qk.refresh()
          })()
        }), [Gk, Hk, Zk, dk, mk.isTest, mk.price, mk.sku, xk, Qk]);
      (0, Wk.d)({
        waiting: "awaiting" === jk.kind,
        store: Qk,
        data: hk,
        arrived: kk => null !== kk && ck(kk) >= mk.price,
        onArrived: ek,
        onGaveUp: () => {
          Mk({
            kind: "ended",
            ending: Jk
          })
        }
      });
      const Xk = (0, nk.useCallback)((() => {
        Mk((kk => "choose" === kk.kind ? {
          kind: "awaiting"
        } : kk))
      }), []);
      return {
        step: jk,
        purchase: ek,
        onPaid: Xk
      }
    }

    function zk(kk) {
      let {
        skip: mk = !1,
        watch: Gk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qk = (0, Nk.b)(),
        [hk, ck] = (0, nk.useState)(!mk),
        xk = (0, nk.useCallback)((async () => {
          ck(!0), await kk.refresh(), Qk.current && ck(!1)
        }), [Qk, kk]);
      return (0, nk.useEffect)((() => {
        mk || xk()
      }), [xk, mk]), (0, nk.useEffect)((() => mk || null === Gk || void 0 === Gk ? void 0 : Gk()), [mk, Gk]), {
        reading: hk,
        read: xk
      }
    }
    const Ak = {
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
      yk = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Fk() {
      return jk.premiumCurrencyWalletStore.refresh()
    }

    function fk(kk) {
      var mk, Gk;
      let {
        prompt: Qk,
        buy: hk,
        onLogIn: ck,
        onOpenStore: xk
      } = kk;
      const {
        t: Hk
      } = (0, Zk.F)(), Jk = (0, jk.usePremiumCurrencyWalletState)(), dk = null !== (mk = null === (Gk = Jk.data) || void 0 === Gk ? void 0 : Gk.balance) && void 0 !== mk ? mk : null, nk = zk(jk.premiumCurrencyWalletStore, {
        skip: Qk.isTest
      }), {
        step: ek,
        purchase: Xk,
        onPaid: Uk
      } = Vk({
        prompt: Qk,
        buy: hk,
        store: jk.premiumCurrencyWalletStore,
        data: Jk.data,
        spendable: kk => kk.balance,
        shortOutcome: "notEnough",
        endings: Ak,
        gaveUp: yk,
        onShort: Fk
      }), gk = Qk.isTest || null === dk ? 0 : Qk.price - dk, lk = null === dk && !Qk.isTest, qk = "choose" === ek.kind && lk && Jk.failed && !nk.reading, Rk = Qk.name, Pk = "choose" === ek.kind && gk <= 0 && !qk, Lk = ("choose" === ek.kind || "awaiting" === ek.kind) && !Pk;
      return (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pk.jsx)(ak, {
          title: Hk("creatorPurchase:title", {
            item: Rk
          }),
          aside: !Qk.isTest && !qk && (0, pk.jsx)(Mk.f, {
            amount: dk,
            className: "CreatorPurchaseBalance",
            children: (0, pk.jsx)("span", {
              children: Hk("creatorPurchase:owned")
            })
          })
        }), (0, pk.jsx)(Yk, {
          prompt: Qk,
          price: Lk && (0, pk.jsx)(Mk.f, {
            amount: Qk.price,
            className: "CreatorPurchasePrice"
          })
        }), Qk.isTest && (0, pk.jsx)(wk, {
          kind: "product"
        }), qk && (0, pk.jsx)(Kk, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            nk.read()
          }
        }), "choose" === ek.kind && gk > 0 && (0, pk.jsx)(Bk, {
          shortBy: gk,
          source: (ik = Qk.sku, `creatorProduct:${ik}`),
          onPaid: Uk,
          onLogIn: ck,
          onOpenStore: xk
        }), Pk && (0, pk.jsx)(Ck, {
          disabled: lk,
          loading: lk,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: Qk.sku
          },
          onBuy: Xk,
          children: (0, pk.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [Hk("general:buy"), (0, pk.jsx)("span", {
              children: "\xb7"
            }), (0, pk.jsx)(Mk.f, {
              amount: Qk.price
            })]
          })
        }, lk ? "awaitingBalance" : "ready"), ("awaiting" === ek.kind || "buying" === ek.kind) && (0, pk.jsx)(Ok, {
          hint: "awaiting" === ek.kind ? Hk("creatorPurchase:awaitingGems") : Hk("creatorPurchase:buying", {
            item: Rk
          }),
          label: Hk("general:buy")
        }), "ended" === ek.kind && (0, pk.jsx)(tk, {
          ending: ek.ending,
          item: Rk
        })]
      });
      var ik
    }
    var rk = Gk(2702),
      sk = Gk(10009),
      km = Gk(4658),
      mm = Gk(5748),
      Gm = Gk(10051),
      Qm = Gk(2711),
      hm = Gk(2672),
      cm = Gk(3184),
      xm = Gk(10072),
      Hm = Gk(450),
      Jm = Gk(5104),
      dm = Gk(5136),
      Zm = Gk(10014),
      jm = Gk(10021),
      Mm = Gk(10023),
      nm = Gk(4156),
      em = Gk(5347),
      Xm = Gk(5095);

    function Um(kk) {
      let {
        item: mk,
        coresNeeded: Gk,
        sku: Qk,
        upgrading: hk,
        heldPlan: ck,
        noPlan: xk,
        tooFewSold: Hk,
        onPaid: Jk,
        onLogIn: dk
      } = kk;
      const {
        t: jk
      } = (0, Zk.F)(), {
        plans: Mk,
        loadFailed: nk,
        retry: ek,
        purchaseUnderWay: Xk,
        subscribeHeld: Uk,
        notice: gk,
        subscribePlan: lk,
        changePlan: qk
      } = (0, jm.d)(dk, {
        inPopup: !0
      }), Rk = (0, Mm.e)(Zm.o, null !== ck), Pk = null !== Rk.subscription && Rk.subscription.info.currentPeriodEnd <= Date.now();
      if (nk) return (0, pk.jsx)(Kk, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: ek
      });
      if (null === Mk || Rk.loading) return (0, pk.jsx)(bk, {});
      if (null !== ck && Pk) return ck;
      const Lk = null === hk ? (0, Zm.s)(Mk, Gk) : (0, Zm.s)((0, Zm.g)(Mk, hk.from.levels), hk.cores);
      if (null === Lk) return 0 === Mk.length ? xk : Hk;
      const Ik = (0, Jm.h)(jk, Lk.pkg, "long"),
        Tk = 1 === Gk;
      let vk = "creatorPurchase:planNeedsBigger";
      return null !== hk ? vk = Tk ? "creatorPurchase:planUpgrade_one" : "creatorPurchase:planUpgrade_other" : Lk.cores === Gk && (vk = Tk ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: jk(vk, {
            item: mk,
            count: Gk,
            cores: Lk.cores,
            price: Ik,
            lock: (0, Hm.Y)(rk.e)
          })
        }), null !== hk && (0, pk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: jk("memberCores:upgradeStartsToday")
        }), (0, pk.jsx)(ik.c, {
          notice: gk,
          className: "CreatorPurchaseNotice"
        }), (null === gk || void 0 === gk ? void 0 : gk.offersRestore) && (0, pk.jsx)(em.c, {}), (0, pk.jsx)(Ck, {
          disabled: Uk,
          loading: Xk,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${Qk}:${Lk.cores}`
          },
          onBuy: () => {
            !async function() {
              const kk = function(kk) {
                  return `creatorMembership:${kk}`
                }(Qk),
                mk = await (null === hk ? lk(Lk, kk) : qk(hk.from, Lk, kk));
              "completed" === (null === mk || void 0 === mk ? void 0 : mk.kind) && Jk()
            }()
          },
          children: jk(null === hk ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, Xm.d)() && (0, pk.jsx)(Xm.b, {
          pkg: Lk.pkg
        })]
      })
    }

    function gm(kk) {
      var mk, Gk;
      let {
        cores: Qk,
        appStorePlanChange: hk,
        tooFewSold: ck,
        ...xk
      } = kk;
      const Hk = (0, Mm.e)(Zm.o, !0),
        Jk = (0, jm.h)(Hk),
        dk = null !== (mk = null === (Gk = Hk.subscription) || void 0 === Gk ? void 0 : Gk.storePage) && void 0 !== mk ? mk : null;
      if (Hk.loading) return (0, pk.jsx)(bk, {});
      if (Hk.loadFailed && !Hk.loaded) return (0, pk.jsx)(Kk, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: Hk.reload
      });
      if (null === Jk) {
        const kk = hk && (0, Xm.d)() && "appStore" === (null === dk || void 0 === dk ? void 0 : dk.store) ? dk.url : null;
        return null === kk ? xk.noPlan : (0, pk.jsx)(lm, {
          url: kk,
          cores: Qk,
          sku: xk.sku,
          tooFewSold: ck
        })
      }
      return (0, pk.jsx)(Um, {
        ...xk,
        upgrading: {
          from: Jk,
          cores: Qk
        },
        heldPlan: null,
        tooFewSold: xk.noPlan
      })
    }

    function lm(kk) {
      let {
        url: mk,
        cores: Gk,
        sku: Qk,
        tooFewSold: hk
      } = kk;
      const {
        t: ck
      } = (0, Zk.F)(), {
        plans: xk,
        loadFailed: Jk,
        retry: dk
      } = (0, jm.d)(Hk.d, {
        inPopup: !0
      });
      return Jk ? (0, pk.jsx)(Kk, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: dk
      }) : null === xk ? (0, pk.jsx)(bk, {}) : null === (0, Zm.s)(xk, Gk) ? hk : (0, pk.jsx)(Uk.ab, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: Qk
        },
        onClick: () => {
          (0, nm.g)(mk).catch((() => {}))
        },
        children: ck("memberCores:changePlanInStore", {
          store: dm.r.appStore
        })
      })
    }
    var pm = Gk(10041);
    const qm = {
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

    function Cm(kk) {
      let {
        shortfall: mk,
        plural: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, Zk.F)(), ck = qm.freeFrom[Gk];
      return (0, pk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Qk(ck, {
          memberships: (0, xm.b)(hk.code, ck, mk.toEnd),
          date: (0, Gm.c)(hk.code, ck, mk.until)
        })
      })
    }

    function om(kk) {
      let {
        shortfall: mk,
        price: Gk,
        item: Qk,
        sku: hk,
        onOpenMemberCores: ck,
        onPaid: xk,
        onLogIn: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Zk.F)(), dk = (0, hm.useMemberCorePlansSold)(), jk = 1 === mk.shortBy ? "one" : "other", Mk = qm["ownTooFew" === mk.kind ? "more" : "free"][jk], nk = (0, pk.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Jk(Mk, {
          count: mk.shortBy
        })
      }), ek = (0, pk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Jk("creatorPurchase:coresNotSoldHere")
      }), Xk = dk && (0, pm.g)(mk), gk = kk => (0, pk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Jk("creatorPurchase:noPlanGivesCores", {
          cores: String(kk)
        })
      }), lk = (0, pk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Jk("creatorPurchase:coresRanOutHint")
      }), qk = dk && mk.upgradeTo <= Qm.v[Qm.v.length - 1], Ck = (0, pk.jsx)(Uk.ab, {
        className: "CreatorPurchaseMemberCores",
        href: cm.f,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: hk
        },
        onClick: ck,
        children: Jk("memberCores:title")
      }), Rk = dk && "ownTooFew" === mk.kind && !Xk, Pk = (0, pk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Jk("creatorPurchase:planCantGrow")
      }), Lk = (0, pk.jsxs)(pk.Fragment, {
        children: [!hm.memberCoreUpgradesOffered && Pk, Ck]
      });
      return (0, pm.k)(mk, dk) ? (0, pk.jsx)(Um, {
        item: Qk,
        coresNeeded: Gk,
        sku: hk,
        upgrading: null,
        heldPlan: (0, pk.jsxs)(pk.Fragment, {
          children: [nk, lk, Ck]
        }),
        noPlan: (0, pk.jsxs)(pk.Fragment, {
          children: [nk, ek]
        }),
        tooFewSold: (0, pk.jsxs)(pk.Fragment, {
          children: [nk, gk(Gk)]
        }),
        onPaid: xk,
        onLogIn: Hk
      }) : (0, pk.jsxs)(pk.Fragment, {
        children: [nk, "ownTooFew" === mk.kind && !dk && ek, "locked" === mk.kind && (0, pk.jsx)(Cm, {
          shortfall: mk,
          plural: jk
        }), "freeable" === mk.kind && (0, pk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Jk(qm.freeHint[jk])
        }), Xk && lk, ("freeable" === mk.kind || "locked" === mk.kind || Xk || Rk && !qk) && Ck, qk && (0, pk.jsx)(gm, {
          cores: mk.upgradeTo,
          item: Qk,
          coresNeeded: Gk,
          sku: hk,
          noPlan: Rk ? Lk : null,
          appStorePlanChange: Rk,
          tooFewSold: (0, pk.jsxs)(pk.Fragment, {
            children: [gk(mk.upgradeTo), Ck]
          }),
          onPaid: xk,
          onLogIn: Hk
        })]
      })
    }
    const Rm = {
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
      Pm = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Lm = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function im() {
      return sk.d.refetchWhileShown()
    }

    function Im(kk) {
      let {
        price: mk,
        item: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, Zk.F)(), ck = (0, mm.e)(6e4), xk = 1 === mk ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, pk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Qk(xk, {
          count: mk,
          item: Gk,
          date: (0, Gm.c)(hk.code, xk, ck + rk.e)
        })
      })
    }

    function Tm(kk) {
      return kk.prompt.isTest || rk.h ? (0, pk.jsx)(um, {
        ...kk
      }) : (0, pk.jsx)(Sm, {
        prompt: kk.prompt
      })
    }

    function Sm(kk) {
      let {
        prompt: mk
      } = kk;
      const {
        t: Gk
      } = (0, Zk.F)();
      return (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pk.jsx)(ak, {
          title: Gk("creatorPurchase:titleJoin", {
            item: mk.name
          }),
          aside: null
        }), (0, pk.jsx)(Yk, {
          prompt: mk,
          price: !1
        }), (0, pk.jsx)(tk, {
          ending: Lm,
          item: mk.name
        })]
      })
    }

    function um(kk) {
      var mk;
      let {
        prompt: Gk,
        buy: Qk,
        onOpenMemberCores: hk,
        onLogIn: ck
      } = kk;
      const {
        t: xk
      } = (0, Zk.F)(), Hk = (0, km.h)(sk.d, !1), {
        reading: Jk,
        read: dk
      } = zk(sk.d, {
        skip: Gk.isTest,
        watch: im
      }), jk = (0, nk.useCallback)((() => {
        dk()
      }), [dk]), {
        step: ek,
        purchase: Xk,
        onPaid: Uk
      } = Vk({
        prompt: Gk,
        buy: Qk,
        store: sk.d,
        data: Hk.data,
        spendable: kk => kk.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Rm,
        gaveUp: Pm,
        onShort: jk
      }), gk = Jk || Hk.failed ? null : Hk.data, lk = null === gk && !Gk.isTest, qk = Gk.isTest || null === gk ? null : (0, pm.d)(gk, Gk.price, Date.now()), Rk = "choose" === ek.kind && lk && Hk.failed && !Jk, Pk = Gk.name, Lk = !Gk.isTest && (Jk || !Hk.failed) && "ended" !== ek.kind, ik = "choose" === ek.kind && null === qk && !Rk, Ik = ("choose" === ek.kind || "awaiting" === ek.kind) && !ik;
      return (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, pk.jsx)(ak, {
          title: xk("creatorPurchase:titleJoin", {
            item: Pk
          }),
          aside: Lk && (0, pk.jsx)(Mk.c, {
            amount: null !== (mk = null === gk || void 0 === gk ? void 0 : gk.freeCores) && void 0 !== mk ? mk : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, pk.jsx)("span", {
              children: xk("creatorPurchase:free")
            })
          })
        }), (0, pk.jsx)(Yk, {
          prompt: Gk,
          price: Ik && (0, pk.jsx)(Mk.c, {
            amount: Gk.price,
            className: "CreatorPurchasePrice"
          })
        }), Gk.isTest && (0, pk.jsx)(wk, {
          kind: "membership"
        }), Rk && (0, pk.jsx)(Kk, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            dk()
          }
        }), "choose" === ek.kind && null !== qk && (0, pk.jsx)(om, {
          shortfall: qk,
          price: Gk.price,
          item: Pk,
          sku: Gk.sku,
          onOpenMemberCores: hk,
          onPaid: Uk,
          onLogIn: ck
        }), ik && (0, pk.jsxs)(pk.Fragment, {
          children: [!Gk.isTest && (0, pk.jsx)(Im, {
            price: Gk.price,
            item: Pk
          }), (0, pk.jsx)(Ck, {
            disabled: lk,
            loading: lk,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: Gk.sku
            },
            onBuy: Xk,
            children: (0, pk.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [xk("creatorPurchase:join"), (0, pk.jsx)("span", {
                children: "\xb7"
              }), (0, pk.jsx)(Mk.c, {
                amount: Gk.price
              })]
            })
          }, lk ? "awaitingCores" : "ready")]
        }), ("awaiting" === ek.kind || "buying" === ek.kind) && (0, pk.jsx)(Ok, {
          hint: "awaiting" === ek.kind ? xk("creatorPurchase:awaitingCores") : xk("creatorPurchase:joining", {
            item: Pk
          }),
          label: xk("creatorPurchase:join")
        }), "ended" === ek.kind && (0, pk.jsx)(tk, {
          ending: ek.ending,
          item: Pk
        })]
      })
    }
    const Dm = 600,
      am = [{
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

    function wm(kk) {
      let {
        prompt: mk,
        gate: Gk,
        close: Qk
      } = kk;
      const {
        t: hk
      } = (0, Zk.F)(), {
        wrapperProps: ck
      } = lk(Gk);
      return (0, pk.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Dm}ms`
        },
        children: [(0, pk.jsx)(ak, {
          title: hk("creatorPurchase:got", {
            item: mk.name
          }),
          aside: mk.isTest && (0, pk.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: hk("creatorPurchase:testBadge")
          })
        }), (0, pk.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, pk.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, pk.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, pk.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: am.map(((kk, mk) => {
                let {
                  angle: Gk,
                  reach: Qk,
                  delayMs: hk,
                  colour: ck,
                  size: xk,
                  spin: Hk
                } = kk;
                const Jk = Gk * Math.PI / 180;
                return (0, pk.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${ck}`,
                  style: {
                    "--x": Math.cos(Jk) * Qk,
                    "--y": Math.sin(Jk) * Qk,
                    "--angle": `${Gk}deg`,
                    "--delay": `${hk}ms`,
                    "--size": xk,
                    "--spin": `${Hk}deg`
                  }
                }, mk)
              }))
            }), (0, pk.jsx)(Ek, {
              icon: mk.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, pk.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== mk.description && (0, pk.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: mk.description
            }), (0, pk.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...ck,
              children: (0, pk.jsx)(Uk.k, {
                padDefaultFocus: !0,
                onClick: () => {
                  Gk.takeClick() && Qk()
                },
                children: hk("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Em(kk) {
      const {
        prompt: mk
      } = kk;
      let Gk = !1,
        Qk = !1,
        hk = () => {},
        Zk = null;
      const jk = () => {
          Zk ??= function(kk) {
            const mk = new gk(Dm, (() => performance.now())),
              Gk = ck.NotificationProvider.showCustomPopup({
                body: Gk => (0, pk.jsx)(wm, {
                  prompt: kk,
                  gate: mk,
                  close: Gk
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  mk.isReady() && Gk.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Gk.tearDownNotification
          }(mk)
        },
        Mk = () => {
          Qk || hk()
        };

      function nk(kk) {
        return async mk => {
          Qk = !0;
          try {
            const Qk = await kk(mk);
            return "purchased" === Qk && (Gk = !0, jk(), hk()), Qk
          } finally {
            Qk = !1
          }
        }
      }
      const ek = ck.NotificationProvider.showCustomPopup({
        body: mk => {
          hk = mk;
          const Gk = () => {
            mk(), (0, Hk.d)()
          };
          return "membership" === kk.kind ? (0, pk.jsx)(Tm, {
            prompt: kk.prompt,
            buy: nk(kk.buy),
            onOpenMemberCores: () => {
              mk(), (0, dk.e)(kk.prompt)
            },
            onLogIn: Gk
          }) : (0, pk.jsx)(fk, {
            prompt: kk.prompt,
            buy: nk(kk.buy),
            onLogIn: Gk,
            onOpenStore: () => {
              mk(), (0, Jk.p)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: Mk,
        onExitButton: Mk,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: ek.getResult().then((() => (Gk || (0, xk.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: mk.sku
        }), Gk ? "purchased" : "declined"))),
        showSuccess: jk,
        close: () => {
          var kk;
          ek.tearDownNotification(), null === (kk = Zk) || void 0 === kk || kk()
        }
      }
    }
    const Ym = 24e4;
    let Om = null;

    function Km(kk, mk) {
      const Gk = kk.waitingBuy;
      kk.waitingBuy = null, null === Gk || void 0 === Gk || Gk.settle(mk)
    }

    function bm(kk, mk) {
      Qk.gameBridge.send("answerCreatorPurchase", {
        VH: kk,
        accepted: !0,
        zH: mk
      })
    }

    function tm(kk) {
      Qk.gameBridge.send("answerCreatorPurchase", {
        VH: kk,
        accepted: !1,
        zH: 0
      })
    }

    function Bm(kk) {
      return "notEnoughCores" === kk || "alreadyMember" === kk ? (console.warn(`Creator purchase: a product prompt got the membership state ${kk}`), "failed") : kk
    }

    function Nm(kk) {
      return "notEnough" === kk ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : kk
    }

    function Wm(kk, mk) {
      const Gk = {
          sku: kk.cpSku,
          name: kk.cpName,
          description: kk.cpDescription,
          icon: kk.cpIcon,
          price: kk.cpPrice,
          gameName: kk.cpGameName,
          isTest: kk.cpIsTest
        },
        Qk = kk => Gk => function(kk, mk, Gk) {
          return new Promise((Qk => {
            const hk = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${kk.VH}`), Km(kk, "failed")
            }), Ym);
            kk.waitingBuy = {
              zH: mk,
              settle: kk => {
                clearTimeout(hk), Qk(Gk(kk))
              }
            }, bm(kk.VH, mk)
          }))
        }(mk, Gk, kk);
      return "product" === kk.cpProductKind ? {
        kind: "product",
        prompt: Gk,
        buy: Qk(Bm)
      } : {
        kind: "membership",
        prompt: Gk,
        buy: Qk(Nm)
      }
    }

    function Vm(kk) {
      const mk = kk;
      "prompt" === mk.cpMsg ? function(kk) {
        var mk;
        if ((null === (mk = Om) || void 0 === mk ? void 0 : mk.VH) === kk.cpPromptId) return void(Om.declined ? tm(Om.VH) : null !== Om.waitingBuy && bm(Om.VH, Om.waitingBuy.zH));
        const Gk = {
            VH: kk.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          Qk = Em(Wm(kk, Gk));
        Gk.close = Qk.close, Gk.showSuccess = Qk.showSuccess, Om = Gk, (0, hk.d)((() => {
          Gk.ended = !0, Qk.close(), Km(Gk, "failed"), Om === Gk && (Om = null)
        })), Qk.result.then((kk => {
          "declined" !== kk || Gk.ended || (Gk.declined = !0, tm(Gk.VH))
        }))
      }(mk) : "state" === mk.cpMsg ? function(kk) {
        const {
          cpPromptId: mk,
          cpState: Gk
        } = kk, Qk = Om, hk = "notEnough" === Gk || "notEnoughCores" === Gk;
        (null === Qk || void 0 === Qk ? void 0 : Qk.VH) !== mk || Qk.ended || hk && null === Qk.waitingBuy || (hk || (Qk.ended = !0), "closed" === Gk || null === Qk.waitingBuy ? Qk.close() : "purchased" === Gk && Qk.showSuccess(), Km(Qk, "closed" === Gk ? "failed" : Gk))
      }(mk) : console.warn("Creator purchase: unknown game message", kk)
    }
  },
  10041: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return kk.active.reduce(((kk, mk) => kk + mk.cores), mk)
    }

    function hk(kk, mk, Gk) {
      const hk = mk - kk.freeCores;
      if (hk <= 0) return null;
      const ck = Qk(kk, mk);
      if (kk.ownedCores < mk) return {
        shortBy: hk,
        kind: "ownTooFew",
        owned: kk.ownedCores,
        delegated: ck - mk,
        upgradeTo: ck
      };
      const xk = ck - kk.ownedCores;
      let Hk = 0;
      const Jk = [],
        dk = [];
      for (const Qk of kk.active) Qk.unlocked || Qk.lockedUntil <= Gk ? (Hk += Qk.cores, Jk.push(Qk)) : dk.push(Qk);
      if (Hk >= xk) return {
        shortBy: hk,
        kind: "freeable",
        upgradeTo: ck
      };
      dk.sort(((kk, mk) => kk.lockedUntil - mk.lockedUntil));
      let Zk = Gk;
      for (const Qk of dk) {
        if (Hk >= xk && Qk.lockedUntil > Zk) break;
        Zk = Qk.lockedUntil, Jk.push(Qk), Hk += Qk.cores
      }
      Jk.sort(((kk, mk) => mk.cores - kk.cores));
      const jk = [];
      let Mk = 0,
        nk = 0;
      for (const [Qk, Uk] of Jk.entries()) {
        if (Mk >= xk) break;
        jk.push(Uk), Mk += Uk.cores, nk = Qk
      }
      const ek = jk[jk.length - 1],
        Xk = Jk.findLast(((kk, mk) => mk > nk && Mk - ek.cores + kk.cores >= xk));
      return void 0 !== Xk && (jk[jk.length - 1] = Xk), {
        shortBy: hk,
        kind: "locked",
        until: Zk,
        toEnd: jk,
        upgradeTo: ck
      }
    }

    function ck(kk, mk) {
      return mk && "ownTooFew" === (null === kk || void 0 === kk ? void 0 : kk.kind) && 0 === kk.owned && 0 === kk.delegated
    }

    function xk(kk) {
      return "ownTooFew" === kk.kind && 0 === kk.owned && kk.delegated > 0
    }
    Gk.d(mk, {
      d: () => hk,
      g: () => xk,
      j: () => Qk,
      k: () => ck
    })
  },
  39232: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(68);
    const hk = 2e3,
      ck = 10;

    function xk(kk) {
      let {
        waiting: mk,
        store: Gk,
        data: xk,
        arrived: Hk,
        onArrived: Jk,
        onGaveUp: dk
      } = kk;
      const Zk = (0, Qk.useRef)({
        arrived: Hk,
        onArrived: Jk,
        onGaveUp: dk
      });
      Zk.current = {
        arrived: Hk,
        onArrived: Jk,
        onGaveUp: dk
      }, (0, Qk.useEffect)((() => {
        mk && Zk.current.arrived(xk) && Zk.current.onArrived()
      }), [mk, xk]), (0, Qk.useEffect)((() => {
        if (!mk) return;
        let kk, Qk = !1,
          xk = 0;
        const Hk = () => {
            kk = setTimeout((() => {
              Jk()
            }), hk)
          },
          Jk = async () => {
            xk++, await Gk.refresh(), Qk || Zk.current.arrived(Gk.getState().data) || (xk >= ck ? Zk.current.onGaveUp() : Hk())
          };
        return Hk(), () => {
          Qk = !0, clearTimeout(kk)
        }
      }), [mk, Gk])
    }
  },
  10051: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    var Qk = Gk(1424);

    function hk(kk, mk, Gk) {
      return (0, Qk.e)(kk, mk, function(kk) {
        return 6e4 * Math.ceil(kk / 6e4)
      }(Gk), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10072: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(1424);

    function hk(kk, mk, Gk) {
      const hk = (0, Qk.o)(kk, mk),
        ck = Gk.map((kk => {
          let {
            membershipName: mk,
            game: Gk
          } = kk;
          return null === Gk ? mk : (0, Qk.y)(hk, "memberCores:membershipInGame", {
            membership: mk,
            game: Gk.name
          })
        }));
      return new Intl.ListFormat(hk, {
        type: "conjunction"
      }).format(ck)
    }
  },
  10009: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => Mk,
      j: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(4658),
      ck = Gk(1958),
      xk = Gk(2122),
      Hk = Gk(1355),
      Jk = Gk(1362);
    class dk extends hk.b {
      constructor() {
        super("MemberCore delegations", ((kk, mk) => ck.b.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: mk ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(xk.d, "memberships")
      }
      async end(kk) {
        const mk = {
            delegationId: kk
          },
          Gk = await this.send("/social/membercores/end", mk);
        return "ended" === Gk.outcome && this.refresh(), Gk
      }
      async endLockNow(kk) {
        const mk = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", mk), this.refresh()
      }
      async send(kk, mk) {
        return await ck.b.makeSocialApiRequest(kk, await Jk.userContextManager.getCurrentUserContext(), mk, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Zk = new dk;

    function jk() {
      const {
        userContext: kk
      } = (0, Hk.b)();
      (0, Qk.useEffect)((() => Zk.refetchWhileShown()), []);
      const mk = (0, hk.h)(Zk, !0);
      return mk.accountId === kk.whamm ? mk : {
        ...mk,
        data: null
      }
    }

    function Mk(kk, mk) {
      return null !== kk && 0 === kk.ownedCores && mk.loaded && null === mk.subscription
    }
  },
  10014: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => dk,
      j: () => xk,
      n: () => Zk,
      o: () => Hk,
      s: () => ck
    });
    var Qk = Gk(2711),
      hk = Gk(10016);

    function ck(kk, mk) {
      var Gk;
      return null !== (Gk = kk.find((kk => kk.cores >= mk))) && void 0 !== Gk ? Gk : null
    }

    function xk(kk) {
      return kk.flatMap((kk => {
        const mk = (0, Qk.G)(kk.productId);
        return null === mk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: mk,
          pkg: kk
        }]
      })).sort(((kk, mk) => kk.cores - mk.cores))
    }
    const Hk = {
      entitlementId: Qk.y,
      placementId: Qk.J
    };

    function Jk(kk) {
      return kk.flatMap((kk => {
        const mk = (0, Qk.G)(kk);
        return null === mk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [mk]
      }))
    }

    function dk(kk, mk) {
      return kk.filter((kk => mk.includes(kk.cores)))
    }

    function Zk(kk, mk, Gk) {
      if (null === kk) return new Map;
      let Qk = [];
      return kk.date.renews ? null !== mk && (Qk = (0, hk.b)(Gk, mk)) : Qk = Gk, new Map(Qk.map((mk => {
        let {
          delegationId: Gk
        } = mk;
        return [Gk, kk.date.at]
      })))
    }
  },
  10021: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      e: () => nk,
      h: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(2711),
      ck = Gk(5095),
      xk = Gk(2672),
      Hk = Gk(10009),
      Jk = Gk(10014),
      dk = Gk(5343);

    function Zk(kk) {
      return null !== kk && kk.info.store === (0, xk.getBillingStore)()
    }

    function jk(kk) {
      return (0, Qk.useMemo)((() => null === kk ? [] : (0, Jk.c)(kk)), [kk])
    }

    function Mk(kk) {
      let {
        subscription: mk,
        reload: Gk
      } = kk;
      const Qk = jk(Zk(mk) ? mk.actions.changeTo : null);
      return xk.memberCoreUpgradesOffered && null !== mk && 0 !== Qk.length ? {
        subscription: mk,
        levels: Qk,
        reload: Gk
      } : null
    }

    function nk(kk) {
      let {
        subscription: mk
      } = kk;
      const Gk = Zk(mk),
        Qk = jk(Gk ? mk.actions.changeAtRenewalTo : null),
        ck = Gk ? mk.info.pendingProductId : null,
        xk = null === ck ? null : (0, hk.G)(ck);
      return null === mk || 0 === Qk.length && null === xk ? null : {
        subscription: mk,
        levels: Qk,
        movingTo: xk
      }
    }
    const ek = {
      placementId: hk.J,
      plan: {
        item: hk.J
      },
      loadPreview: null
    };

    function Xk(kk) {
      let {
        inPopup: mk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gk = (0, xk.useMemberCorePlansSold)(),
        {
          offer: Zk,
          purchaseUnderWay: jk,
          notice: Mk,
          subscribeHeld: nk,
          mountedRef: Xk,
          checkOut: Uk,
          retry: gk
        } = (0, dk.i)(ek, kk),
        [lk, pk] = (0, Qk.useState)(!1);
      let qk = null;
      return Gk && "unavailable" !== (null === Zk || void 0 === Zk ? void 0 : Zk.kind) ? "loaded" === (null === Zk || void 0 === Zk ? void 0 : Zk.kind) && (qk = (0, Jk.j)(Zk.packages)) : qk = [], {
        plans: qk,
        loadFailed: Gk && "loadFailed" === (null === Zk || void 0 === Zk ? void 0 : Zk.kind),
        retry: gk,
        purchaseUnderWay: jk || lk,
        subscribeHeld: nk,
        notice: Mk,
        subscribePlan: async function(kk, Gk) {
          if ((0, ck.d)() && !mk) {
            pk(!0);
            const mk = await (0, ck.g)((0, hk.C)(kk.cores), kk.pkg);
            if (!Xk.current) return null;
            if (pk(!1), !mk) return null
          }
          const Qk = await Uk(kk.pkg, Gk);
          return "completed" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && Hk.d.refresh(), Qk
        },
        changePlan: async function(kk, mk, Gk) {
          const Qk = await Uk(mk.pkg, Gk, kk.subscription.key);
          return "completed" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && (Hk.d.refresh(), Xk.current && kk.reload()), Qk
        }
      }
    }
  },
  10023: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => gk,
      e: () => lk
    });
    var Qk = Gk(68),
      hk = Gk(4761),
      ck = Gk(4757),
      xk = Gk(151),
      Hk = Gk(1355),
      Jk = Gk(2122),
      dk = Gk(2672),
      Zk = Gk(4810),
      jk = Gk(5136),
      Mk = Gk(5142),
      nk = Gk(5112),
      ek = Gk(4738),
      Xk = Gk(4747);

    function Uk(kk, mk) {
      let {
        customerInfo: Gk
      } = kk;
      const Qk = (0, xk.e)(Gk.entitlements, mk);
      if (void 0 !== Qk) return Object.entries(Gk.subscriptions).find((kk => {
        let [, mk] = kk;
        return mk.productId === Qk.productId && mk.store === Qk.store && !(0, hk.k)(mk.status)
      }))
    }

    function gk(kk) {
      var mk;
      return null !== (mk = kk.pendingProductId) && void 0 !== mk ? mk : kk.productId
    }

    function lk(kk, mk) {
      var Gk;
      const {
        userContext: hk
      } = (0, Hk.b)(), lk = (0, dk.usePurchasesAllowed)(), pk = mk && lk, qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Gk ? Gk : null, Ck = (0, Qk.useRef)(kk);
      Ck.current = kk;
      const [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(!1), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(0);
      (0, Qk.useEffect)((() => {
        if (!pk) return;
        let kk = !1;
        const mk = () => {
          (async function(kk) {
            var mk, Gk;
            const [Qk, hk] = await Promise.all([(0, Xk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, ek.i)(kk.placementId)]), ck = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Uk(Qk, kk.entitlementId), xk = void 0 === ck ? null : null !== (mk = null === kk || void 0 === kk || null === (Gk = kk.renewalPlacementIdOf) || void 0 === Gk ? void 0 : Gk.call(kk, gk(ck[1]))) && void 0 !== mk ? mk : null;
            return [Qk, null === xk ? hk : await (0, ek.i)(xk)]
          })(Ck.current).then((mk => {
            let [Gk, Qk] = mk;
            kk || (Pk({
              for: hk,
              answer: Gk,
              packages: Qk
            }), ik(!1))
          }), (mk => {
            console.error("Billing: loading the player's subscriptions failed:", mk), kk || ik(!0)
          }))
        };
        mk();
        const Gk = Jk.d.addRefetchListener("billing", mk);
        return () => {
          kk = !0, Gk()
        }
      }), [pk, hk, qk, uk]);
      const ak = pk && null !== kk && null !== Rk && Rk.for === hk,
        wk = ak ? function(kk, mk, Gk, Qk) {
          var hk, Hk;
          const Jk = (0, nk.b)(kk.customerInfo, mk, Qk),
            Zk = null === Jk ? void 0 : Uk(kk, mk);
          if (null === Jk || void 0 === Zk) return null;
          const [Mk, ek] = Zk, Xk = (0, dk.getBillingStore)(), lk = (0, dk.getBillingSurface)(), pk = gk(ek), qk = ek.store === Xk && null !== (hk = Gk.find((kk => kk.productId === pk))) && void 0 !== hk ? hk : null;
          return {
            key: Mk,
            info: ek,
            actions: (0, jk.o)(null !== (Hk = (0, xk.e)(kk.actions, Mk)) && void 0 !== Hk ? Hk : ck.t, ek, lk),
            date: Jk,
            pkg: qk,
            storePage: (0, jk.h)(ek, lk)
          }
        }(Rk.answer, kk.entitlementId, Rk.packages, Date.now()) : null;
      const Ek = pk && null !== kk && Lk;
      return {
        subscription: wk,
        loaded: ak,
        loading: pk && null !== kk && !ak && !Ek,
        loadFailed: Ek,
        busy: Ik,
        errorKey: vk,
        change: async function(kk, mk) {
          if (null === wk || Ik || (0, Mk.d)(hk)) return !1;
          if (void 0 !== mk && !await mk()) return !1;
          Tk(!0), Sk(null);
          try {
            const mk = await
            function(kk, mk) {
              const Gk = (0, Xk.getBillingClient)();
              switch (mk) {
                case "cancel":
                  return Gk.cancelSubscription(kk);
                case "resume":
                  return Gk.resumeSubscription(kk);
                default:
                  return Gk.changeSubscriptionAtRenewal(kk, mk.changeAtRenewalTo)
              }
            }(wk.key, kk);
            return Pk((kk => null === kk ? null : {
              ...kk,
              for: hk,
              answer: mk
            })), (0, Zk.f)(), !1
          } catch (Gk) {
            return (0, Mk.k)(Gk, Sk), !0
          } finally {
            Tk(!1)
          }
        },
        openManagePage: async function() {
          if (null !== wk && !Ik && !(0, Mk.d)(hk)) {
            Tk(!0), Sk(null);
            try {
              await (0, Mk.g)(wk.key)
            } catch (kk) {
              (0, Mk.k)(kk, Sk)
            } finally {
              Tk(!1)
            }
          }
        },
        reload: function() {
          ik(!1), Dk((kk => kk + 1))
        }
      }
    }
  },
  9745: (kk, mk, Gk) => {
    function Qk(kk) {
      let mk = ck[kk];
      const Gk = kk.split(" ");
      if (Gk.splice(Gk.length - 2, 2), Gk.length > 0) {
        const kk = Gk.join(" "),
          Qk = hk[kk];
        Qk && (mk = Qk)
      }
      return mk
    }
    Gk.d(mk, {
      b: () => ck,
      f: () => Qk
    });
    const hk = {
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
      ck = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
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
  9736: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Uk,
      f: () => gk,
      h: () => ek,
      j: () => jk,
      k: () => Mk
    });
    var Qk = Gk(9740),
      hk = Gk(9752),
      ck = Gk(9745),
      xk = Gk(151);
    const Hk = new Set(["Air", "Unloaded", "temp"]),
      Jk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      dk = new Set(Qk.e);

    function Zk(kk) {
      var mk;
      return !Hk.has(kk) && !Jk.test(kk) && (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.name) === kk
    }

    function jk(kk) {
      return dk.has(kk)
    }

    function Mk(kk) {
      return Zk(kk) || jk(kk)
    }
    const nk = ["SuperGem", "MemberCore"];

    function ek(kk) {
      return nk.includes(kk)
    }
    let Xk = null;

    function Uk() {
      return Xk ??= Object.keys(hk.f).filter(Zk).sort(((kk, mk) => Number(void 0 === hk.f[kk].type) - Number(void 0 === hk.f[mk].type))), Xk
    }

    function gk(kk) {
      var mk, Gk;
      return ("GrayscaleArmour" === (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.type) || Object.hasOwn(ck.b, kk)) && null !== (Gk = (0, ck.f)(kk)) && void 0 !== Gk ? Gk : null
    }
  },
  10016: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      let Gk = function(kk) {
        let mk = 0;
        for (const {
            cores: Gk
          }
          of kk) mk += Gk;
        return mk
      }(kk);
      const Qk = [],
        hk = [...kk].sort(((kk, mk) => mk.startedAt - kk.startedAt));
      for (const ck of hk) {
        if (Gk <= mk) break;
        Qk.push(ck), Gk -= ck.cores
      }
      return Qk
    }
    Gk.d(mk, {
      b: () => Qk
    })
  },
  9740: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      e: () => hk
    });
    const Qk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      hk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);