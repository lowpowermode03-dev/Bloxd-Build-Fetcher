export const id = 167;
export const ids = [167];
export const modules = {
  54377: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      onCreatorPurchaseGameMessage: () => Bm
    });
    var uE = XE(2630),
      OE = XE(3406),
      pE = XE(1850),
      lE = XE(2018),
      UE = XE(4904),
      DE = XE(3223),
      qE = XE(5605),
      CE = (XE(4690), XE(1530)),
      IE = XE(4636),
      cE = XE(4216),
      LE = XE(86),
      ME = XE(1392),
      eE = XE.n(ME),
      AE = XE(1991);
    class PE {
      constructor(EE, mE) {
        this.delayMs = EE, this.now = mE, this.readyAt = null, this.pressStartedAt = null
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
        const EE = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === EE || EE >= this.readyAt)
      }
    }

    function oE(EE) {
      const [mE, XE] = (0, LE.useState)(!1);
      return (0, LE.useEffect)((() => {
        EE.open();
        const mE = setTimeout((() => {
          XE(!0)
        }), EE.delayMs);
        return () => {
          clearTimeout(mE)
        }
      }), [EE]), {
        ready: mE,
        wrapperProps: {
          "data-pad-arming": mE ? void 0 : "",
          onPointerDownCapture: () => {
            EE.pressStarted()
          },
          onKeyDownCapture: mE => {
            if ("Enter" === mE.key || " " === mE.key) return mE.repeat || !EE.isReady() ? (mE.preventDefault(), void mE.stopPropagation()) : void EE.pressStarted()
          }
        }
      }
    }
    var JE = XE(1412);
    const TE = 3e3;

    function yE(EE) {
      let {
        disabled: mE = !1,
        loading: XE = !1,
        onBuy: uE,
        analyticsClick: OE,
        children: pE
      } = EE;
      const [UE] = (0, LE.useState)((() => new PE(TE, (() => performance.now())))), {
        ready: DE,
        wrapperProps: qE
      } = oE(UE);
      return (0, JE.jsxs)("div", {
        className: eE()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !DE
        }),
        ...qE,
        children: [(0, JE.jsx)(AE.o, {
          disabled: mE,
          loading: XE,
          padDefaultFocus: !0,
          onClick: () => {
            UE.takeClick() && null === document.pointerLockElement && (OE && (0, lE.reportAnalyticsClick)(OE), uE())
          },
          children: pE
        }), (0, JE.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${TE}ms`
          }
        })]
      })
    }
    var bE = XE(4721),
      HE = XE(4866),
      hE = XE(4998),
      jE = XE(5026),
      zE = XE(2936),
      QE = XE(9682),
      SE = XE(1640),
      iE = XE(1897),
      sE = XE(2778),
      RE = XE(2001);

    function BE(EE) {
      let {
        title: mE,
        aside: XE
      } = EE;
      return (0, JE.jsxs)(SE.b, {
        className: "CreatorPurchaseHeader",
        children: [(0, JE.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: mE
        }), XE]
      })
    }

    function fE(EE) {
      let {
        kind: mE
      } = EE;
      const {
        t: XE
      } = (0, CE.F)();
      return (0, JE.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, JE.jsx)("div", {
          children: XE("creatorPurchase:testFree")
        }), "membership" === mE && (0, JE.jsx)("div", {
          children: XE("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function KE(EE) {
      let {
        icon: mE,
        className: XE
      } = EE;
      return (0, JE.jsxs)("div", {
        className: XE,
        children: [(0, QE.k)(mE) && (0, JE.jsx)(iE.d, {
          name: mE
        }), !(0, QE.k)(mE) && (0, JE.jsx)(sE.e, {
          itemName: mE,
          amount: 0
        })]
      })
    }

    function gE(EE) {
      let {
        prompt: mE,
        price: XE
      } = EE;
      return (0, JE.jsxs)("div", {
        className: eE()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(XE)
        }),
        children: [(0, JE.jsx)(KE, {
          icon: mE.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, JE.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, JE.jsx)("b", {
            children: mE.name
          }), "" !== mE.description && (0, JE.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: mE.description
          })]
        }), XE]
      })
    }

    function WE(EE) {
      let {
        hint: mE,
        label: XE
      } = EE;
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: mE
        }), (0, JE.jsx)(AE.o, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: XE
        })]
      })
    }

    function xE(EE) {
      let {
        messageKey: mE,
        onRetry: XE
      } = EE;
      return (0, JE.jsx)(jE.i, {
        messageKey: mE,
        retry: XE,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function NE() {
      return (0, JE.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, JE.jsx)(RE.b, {})
      })
    }

    function FE(EE) {
      let {
        ending: {
          messageKey: mE,
          tone: XE
        },
        item: uE
      } = EE;
      const {
        t: OE
      } = (0, CE.F)();
      return (0, JE.jsx)("div", {
        className: eE()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === XE
        }),
        children: OE(mE, {
          item: uE
        })
      })
    }

    function wE(EE) {
      var mE;
      let {
        shortBy: XE,
        source: uE,
        onPaid: OE,
        onLogIn: pE,
        onOpenStore: lE
      } = EE;
      const {
        t: UE
      } = (0, CE.F)(), {
        bundles: DE,
        loadFailed: qE,
        retry: IE,
        purchaseUnderWay: ME,
        notice: AE,
        buyBundle: PE
      } = (0, bE.c)(pE), [oE, TE] = (0, LE.useState)(null), QE = (0, JE.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: UE("creatorPurchase:shortBy", {
          amount: XE.toLocaleString()
        })
      });
      if (qE) return (0, JE.jsxs)(JE.Fragment, {
        children: [QE, (0, JE.jsx)(xE, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: IE
        })]
      });
      if (!DE) return (0, JE.jsxs)(JE.Fragment, {
        children: [QE, (0, JE.jsx)(NE, {})]
      });
      const {
        suggested: SE,
        covers: iE
      } = (0, HE.d)(DE, XE), sE = null !== (mE = SE.find((EE => EE.sku === oE))) && void 0 !== mE ? mE : SE[0], RE = sE.amount - XE, BE = iE ? sE === SE[0] ? "covers" : "upsell" : "short";
      return (0, JE.jsxs)(JE.Fragment, {
        children: [QE, (0, JE.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: SE.map((EE => {
            const mE = EE === sE;
            return (0, JE.jsxs)("button", {
              type: "button",
              className: eE()("CreatorPurchaseBundle", {
                Selected: mE
              }),
              "aria-pressed": mE,
              disabled: ME,
              onClick: () => {
                TE(EE.sku)
              },
              children: [(0, JE.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, JE.jsx)(cE.f, {
                  amount: EE.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), iE && EE !== SE[0] && (0, JE.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: UE("creatorPurchase:recommended")
                })]
              }), (0, JE.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, hE.g)(EE.package)
              })]
            }, EE.sku)
          }))
        }), iE && RE > 0 && (0, JE.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: UE("creatorPurchase:leftOver", {
            amount: RE.toLocaleString()
          })
        }), !iE && (0, JE.jsx)(zE.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: lE,
          children: UE("creatorPurchase:getMoreGems")
        }), (0, JE.jsx)(jE.e, {
          notice: AE,
          className: "CreatorPurchaseNotice"
        }), (0, JE.jsx)(yE, {
          loading: ME,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${sE.sku}:${BE}`
          },
          onBuy: () => {
            !async function(EE) {
              const mE = await PE(EE, uE);
              iE && "completed" === mE.kind && OE()
            }(sE)
          },
          children: UE("general:buy")
        })]
      })
    }
    var GE = XE(2978);
    const vE = 2e3,
      nE = 10;

    function VE(EE) {
      let {
        prompt: mE,
        buy: XE,
        store: uE,
        data: OE,
        spendable: pE,
        shortOutcome: lE,
        endings: UE,
        gaveUp: DE,
        onShort: qE
      } = EE;
      const CE = (0, GE.c)(),
        [IE, cE] = (0, LE.useState)({
          kind: "choose"
        }),
        ME = (0, LE.useCallback)((() => {
          (async () => {
            let EE;
            cE({
              kind: "buying"
            });
            try {
              EE = await XE(mE.price)
            } catch (OE) {
              console.error("Creator purchase: sending failed", mE.sku, OE), EE = "failed"
            }
            if ("purchased" !== EE) {
              if (CE.current) EE === lE ? (await qE(), CE.current && cE({
                kind: "choose"
              })) : cE({
                kind: "ended",
                ending: UE[EE]
              })
            } else mE.isTest || uE.refresh()
          })()
        }), [XE, UE, CE, qE, mE.isTest, mE.price, mE.sku, lE, uE]);
      ! function(EE) {
        let {
          waiting: mE,
          store: XE,
          data: uE,
          arrived: OE,
          onArrived: pE,
          onGaveUp: lE
        } = EE;
        const UE = (0, LE.useRef)({
          arrived: OE,
          onArrived: pE,
          onGaveUp: lE
        });
        UE.current = {
          arrived: OE,
          onArrived: pE,
          onGaveUp: lE
        }, (0, LE.useEffect)((() => {
          mE && UE.current.arrived(uE) && UE.current.onArrived()
        }), [mE, uE]), (0, LE.useEffect)((() => {
          if (!mE) return;
          let EE, uE = !1,
            OE = 0;
          const pE = () => {
              EE = setTimeout((() => {
                lE()
              }), vE)
            },
            lE = async () => {
              OE++, await XE.refresh(), uE || UE.current.arrived(XE.getState().data) || (OE >= nE ? UE.current.onGaveUp() : pE())
            };
          return pE(), () => {
            uE = !0, clearTimeout(EE)
          }
        }), [mE, XE])
      }({
        waiting: "awaiting" === IE.kind,
        store: uE,
        data: OE,
        arrived: EE => null !== EE && pE(EE) >= mE.price,
        onArrived: ME,
        onGaveUp: () => {
          cE({
            kind: "ended",
            ending: DE
          })
        }
      });
      const eE = (0, LE.useCallback)((() => {
        cE((EE => "choose" === EE.kind ? {
          kind: "awaiting"
        } : EE))
      }), []);
      return {
        step: IE,
        purchase: ME,
        onPaid: eE
      }
    }

    function YE(EE) {
      let {
        skip: mE = !1,
        watch: XE
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const uE = (0, GE.c)(),
        [OE, pE] = (0, LE.useState)(!mE),
        lE = (0, LE.useCallback)((async () => {
          pE(!0), await EE.refresh(), uE.current && pE(!1)
        }), [uE, EE]);
      return (0, LE.useEffect)((() => {
        mE || lE()
      }), [lE, mE]), (0, LE.useEffect)((() => mE || null === XE || void 0 === XE ? void 0 : XE()), [mE, XE]), {
        reading: OE,
        read: lE
      }
    }
    const kE = {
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
      rE = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function ZE() {
      return IE.premiumCurrencyWalletStore.refresh()
    }

    function dE(EE) {
      var mE, XE;
      let {
        prompt: uE,
        buy: OE,
        onLogIn: pE,
        onOpenStore: lE
      } = EE;
      const {
        t: UE
      } = (0, CE.F)(), DE = (0, IE.usePremiumCurrencyWalletState)(), qE = null !== (mE = null === (XE = DE.data) || void 0 === XE ? void 0 : XE.balance) && void 0 !== mE ? mE : null, LE = YE(IE.premiumCurrencyWalletStore, {
        skip: uE.isTest
      }), {
        step: ME,
        purchase: eE,
        onPaid: AE
      } = VE({
        prompt: uE,
        buy: OE,
        store: IE.premiumCurrencyWalletStore,
        data: DE.data,
        spendable: EE => EE.balance,
        shortOutcome: "notEnough",
        endings: kE,
        gaveUp: rE,
        onShort: ZE
      }), PE = uE.isTest || null === qE ? 0 : uE.price - qE, oE = null === qE && !uE.isTest, TE = "choose" === ME.kind && oE && DE.failed && !LE.reading, bE = uE.name, HE = "choose" === ME.kind && PE <= 0 && !TE, hE = ("choose" === ME.kind || "awaiting" === ME.kind) && !HE;
      return (0, JE.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, JE.jsx)(BE, {
          title: UE("creatorPurchase:title", {
            item: bE
          }),
          aside: !uE.isTest && (0, JE.jsx)(cE.f, {
            amount: qE,
            className: "CreatorPurchaseBalance"
          })
        }), (0, JE.jsx)(gE, {
          prompt: uE,
          price: hE && (0, JE.jsx)(cE.f, {
            amount: uE.price,
            className: "CreatorPurchasePrice"
          })
        }), uE.isTest && (0, JE.jsx)(fE, {
          kind: "product"
        }), TE && (0, JE.jsx)(xE, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            LE.read()
          }
        }), "choose" === ME.kind && PE > 0 && (0, JE.jsx)(wE, {
          shortBy: PE,
          source: `creatorProduct:${uE.sku}`,
          onPaid: AE,
          onLogIn: pE,
          onOpenStore: lE
        }), HE && (0, JE.jsx)(yE, {
          disabled: oE,
          loading: oE,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: uE.sku
          },
          onBuy: eE,
          children: (0, JE.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [UE("general:buy"), (0, JE.jsx)("span", {
              children: "\xb7"
            }), (0, JE.jsx)(cE.f, {
              amount: uE.price
            })]
          })
        }, oE ? "awaitingBalance" : "ready"), ("awaiting" === ME.kind || "buying" === ME.kind) && (0, JE.jsx)(WE, {
          hint: "awaiting" === ME.kind ? UE("creatorPurchase:awaitingGems") : UE("creatorPurchase:buying", {
            item: bE
          }),
          label: UE("general:buy")
        }), "ended" === ME.kind && (0, JE.jsx)(FE, {
          ending: ME.ending,
          item: bE
        })]
      })
    }
    var aE = XE(2739),
      tE = XE(9945),
      Em = XE(4642),
      mm = XE(5663),
      Xm = XE(9980),
      um = XE(3162),
      Om = XE(9950),
      pm = XE(9956),
      lm = XE(9958),
      Um = XE(5295);

    function Dm(EE) {
      let {
        item: mE,
        coresNeeded: XE,
        sku: uE,
        upgrading: OE,
        onPaid: pE,
        onLogIn: lE
      } = EE;
      const {
        t: UE
      } = (0, CE.F)(), {
        plans: DE,
        loadFailed: qE,
        retry: IE,
        purchaseUnderWay: cE,
        notice: LE,
        subscribePlan: ME,
        changePlan: eE
      } = (0, pm.e)(lE);
      if (qE) return (0, JE.jsx)(xE, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: IE
      });
      if (null === DE) return (0, JE.jsx)(NE, {});
      const AE = null === OE ? (0, Om.p)(DE, XE) : (0, Om.p)((0, Om.h)(DE, OE.from.levels), OE.cores);
      if (null === AE) return null;
      const PE = (0, hE.g)(AE.pkg),
        oE = 1 === XE ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other";
      return (0, JE.jsxs)(JE.Fragment, {
        children: [null === OE && (0, JE.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: UE(AE.cores === XE ? oE : "creatorPurchase:planNeedsBigger", {
            item: mE,
            count: XE,
            cores: AE.cores,
            price: PE
          })
        }), null !== OE && (0, JE.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: UE("creatorPurchase:planUpgrade", {
            cores: AE.cores,
            price: PE
          })
        }), (0, JE.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: UE(1 === XE ? "creatorPurchase:planCoresStay_one" : "creatorPurchase:planCoresStay_other", {
            item: mE
          })
        }), (0, JE.jsx)(jE.e, {
          notice: LE,
          className: "CreatorPurchaseNotice"
        }), (0, JE.jsx)(yE, {
          loading: cE,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${uE}:${AE.cores}`
          },
          onBuy: () => {
            !async function() {
              const EE = `creatorMembership:${uE}`,
                mE = await (null === OE ? ME(AE, EE) : eE(OE.from, AE, EE));
              "completed" === (null === mE || void 0 === mE ? void 0 : mE.kind) && pE()
            }()
          },
          children: (0, JE.jsx)("span", {
            className: "CreatorPurchaseSubscribe",
            children: (0, JE.jsx)(Um.b, {
              label: UE(null === OE ? "payments:subscribe" : "payments:upgrade", {
                price: PE
              }),
              price: PE
            })
          })
        })]
      })
    }

    function qm(EE) {
      let {
        cores: mE,
        ...XE
      } = EE;
      const uE = (0, lm.f)(Om.m, !0),
        OE = (0, pm.m)(uE);
      return uE.loading ? (0, JE.jsx)(NE, {}) : uE.loadFailed && !uE.loaded ? (0, JE.jsx)(xE, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: uE.reload
      }) : null === OE ? null : (0, JE.jsx)(Dm, {
        ...XE,
        upgrading: {
          from: OE,
          cores: mE
        }
      })
    }
    const Cm = {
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
      }
    };

    function Im(EE) {
      let {
        shortfall: mE,
        price: XE,
        item: uE,
        sku: OE,
        onOpenMemberCores: pE,
        onPaid: lE,
        onLogIn: UE
      } = EE;
      const {
        t: DE,
        selectedLanguage: qE
      } = (0, CE.F)();
      if (function(EE) {
          return "ownTooFew" === (null === EE || void 0 === EE ? void 0 : EE.kind) && 0 === EE.owned && 0 === EE.delegated
        }(mE)) return (0, JE.jsx)(Dm, {
        item: uE,
        coresNeeded: XE,
        sku: OE,
        upgrading: null,
        onPaid: lE,
        onLogIn: UE
      });
      const IE = 1 === mE.shortBy ? "one" : "other",
        cE = Cm["ownTooFew" === mE.kind ? "more" : "free"][IE];
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsx)("div", {
          className: "CreatorPurchaseShort SmallTextBold",
          children: DE(cE, {
            count: mE.shortBy
          })
        }), "ownTooFew" === mE.kind && (0, JE.jsx)(qm, {
          cores: mE.upgradeTo,
          item: uE,
          coresNeeded: XE,
          sku: OE,
          onPaid: lE,
          onLogIn: UE
        }), "locked" === mE.kind && (0, JE.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: DE("creatorPurchase:coresLockedUntil", {
            date: (0, Xm.d)(qE.code, "creatorPurchase:coresLockedUntil", mE.until)
          })
        }), "freeable" === mE.kind && (0, JE.jsxs)(JE.Fragment, {
          children: [(0, JE.jsx)("div", {
            className: "CreatorPurchaseHint",
            children: DE(Cm.freeHint[IE])
          }), (0, JE.jsx)(AE.V, {
            className: "CreatorPurchaseMemberCores",
            href: um.f,
            showPress: !0,
            analyticsClick: {
              id: "creator_purchase.open_membercores",
              value: OE
            },
            onClick: pE,
            children: DE("memberCores:title")
          })]
        })]
      })
    }
    const cm = {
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
      Lm = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Mm = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function em() {
      return tE.e.refetchWhileShown()
    }

    function Am(EE) {
      let {
        price: mE,
        item: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, CE.F)(), pE = (0, mm.b)(6e4), lE = 1 === mE ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, JE.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: uE(lE, {
          count: mE,
          item: XE,
          date: (0, Xm.d)(OE.code, lE, pE + aE.c)
        })
      })
    }

    function Pm(EE) {
      return EE.prompt.isTest || aE.e ? (0, JE.jsx)(Jm, {
        ...EE
      }) : (0, JE.jsx)(om, {
        prompt: EE.prompt
      })
    }

    function om(EE) {
      let {
        prompt: mE
      } = EE;
      const {
        t: XE
      } = (0, CE.F)();
      return (0, JE.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, JE.jsx)(BE, {
          title: XE("creatorPurchase:titleJoin", {
            item: mE.name
          }),
          aside: null
        }), (0, JE.jsx)(gE, {
          prompt: mE,
          price: !1
        }), (0, JE.jsx)(FE, {
          ending: Mm,
          item: mE.name
        })]
      })
    }

    function Jm(EE) {
      var mE;
      let {
        prompt: XE,
        buy: uE,
        onOpenMemberCores: OE,
        onLogIn: pE
      } = EE;
      const {
        t: lE
      } = (0, CE.F)(), UE = (0, Em.h)(tE.e, !1), {
        reading: DE,
        read: qE
      } = YE(tE.e, {
        skip: XE.isTest,
        watch: em
      }), IE = (0, LE.useCallback)((() => {
        qE()
      }), [qE]), {
        step: ME,
        purchase: eE,
        onPaid: AE
      } = VE({
        prompt: XE,
        buy: uE,
        store: tE.e,
        data: UE.data,
        spendable: EE => EE.freeCores,
        shortOutcome: "notEnoughCores",
        endings: cm,
        gaveUp: Lm,
        onShort: IE
      }), PE = DE || UE.failed ? null : UE.data, oE = null === PE && !XE.isTest, TE = XE.isTest || null === PE ? null : function(EE, mE, XE) {
        const uE = mE - EE.freeCores;
        if (uE <= 0) return null;
        if (EE.ownedCores < mE) {
          const XE = EE.active.reduce(((EE, mE) => EE + mE.cores), 0);
          return {
            shortBy: uE,
            kind: "ownTooFew",
            owned: EE.ownedCores,
            delegated: XE,
            upgradeTo: mE + XE
          }
        }
        let OE = mE - EE.ownedCores,
          pE = 0;
        const lE = [];
        for (const DE of EE.active) OE += DE.cores, DE.unlocked || DE.lockedUntil <= XE ? pE += DE.cores : lE.push(DE);
        if (pE >= OE) return {
          shortBy: uE,
          kind: "freeable"
        };
        lE.sort(((EE, mE) => EE.lockedUntil - mE.lockedUntil));
        let UE = XE;
        for (const DE of lE)
          if (UE = DE.lockedUntil, pE += DE.cores, pE >= OE) break;
        return {
          shortBy: uE,
          kind: "locked",
          until: UE
        }
      }(PE, XE.price, Date.now()), bE = "choose" === ME.kind && oE && UE.failed && !DE, HE = XE.name, hE = !XE.isTest && (DE || !UE.failed) && "ended" !== ME.kind, jE = "choose" === ME.kind && null === TE && !bE, zE = ("choose" === ME.kind || "awaiting" === ME.kind) && !jE;
      return (0, JE.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, JE.jsx)(BE, {
          title: lE("creatorPurchase:titleJoin", {
            item: HE
          }),
          aside: hE && (0, JE.jsx)(cE.b, {
            amount: null !== (mE = null === PE || void 0 === PE ? void 0 : PE.freeCores) && void 0 !== mE ? mE : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, JE.jsx)("span", {
              children: lE("creatorPurchase:free")
            })
          })
        }), (0, JE.jsx)(gE, {
          prompt: XE,
          price: zE && (0, JE.jsx)(cE.b, {
            amount: XE.price,
            className: "CreatorPurchasePrice"
          })
        }), XE.isTest && (0, JE.jsx)(fE, {
          kind: "membership"
        }), bE && (0, JE.jsx)(xE, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            qE()
          }
        }), "choose" === ME.kind && null !== TE && (0, JE.jsx)(Im, {
          shortfall: TE,
          price: XE.price,
          item: HE,
          sku: XE.sku,
          onOpenMemberCores: OE,
          onPaid: AE,
          onLogIn: pE
        }), jE && (0, JE.jsxs)(JE.Fragment, {
          children: [!XE.isTest && (0, JE.jsx)(Am, {
            price: XE.price,
            item: HE
          }), (0, JE.jsx)(yE, {
            disabled: oE,
            loading: oE,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: XE.sku
            },
            onBuy: eE,
            children: (0, JE.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [lE("creatorPurchase:join"), (0, JE.jsx)("span", {
                children: "\xb7"
              }), (0, JE.jsx)(cE.b, {
                amount: XE.price
              })]
            })
          }, oE ? "awaitingCores" : "ready")]
        }), ("awaiting" === ME.kind || "buying" === ME.kind) && (0, JE.jsx)(WE, {
          hint: "awaiting" === ME.kind ? lE("creatorPurchase:awaitingCores") : lE("creatorPurchase:joining", {
            item: HE
          }),
          label: lE("creatorPurchase:join")
        }), "ended" === ME.kind && (0, JE.jsx)(FE, {
          ending: ME.ending,
          item: HE
        })]
      })
    }
    const Tm = 600,
      ym = [{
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

    function bm(EE) {
      let {
        prompt: mE,
        gate: XE,
        close: uE
      } = EE;
      const {
        t: OE
      } = (0, CE.F)(), {
        wrapperProps: pE
      } = oE(XE);
      return (0, JE.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Tm}ms`
        },
        children: [(0, JE.jsx)(BE, {
          title: OE("creatorPurchase:got", {
            item: mE.name
          }),
          aside: mE.isTest && (0, JE.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: OE("creatorPurchase:testBadge")
          })
        }), (0, JE.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, JE.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, JE.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, JE.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: ym.map(((EE, mE) => {
                let {
                  angle: XE,
                  reach: uE,
                  delayMs: OE,
                  colour: pE,
                  size: lE,
                  spin: UE
                } = EE;
                const DE = XE * Math.PI / 180;
                return (0, JE.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${pE}`,
                  style: {
                    "--x": Math.cos(DE) * uE,
                    "--y": Math.sin(DE) * uE,
                    "--angle": `${XE}deg`,
                    "--delay": `${OE}ms`,
                    "--size": lE,
                    "--spin": `${UE}deg`
                  }
                }, mE)
              }))
            }), (0, JE.jsx)(KE, {
              icon: mE.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, JE.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== mE.description && (0, JE.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: mE.description
            }), (0, JE.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...pE,
              children: (0, JE.jsx)(AE.o, {
                padDefaultFocus: !0,
                onClick: () => {
                  XE.takeClick() && uE()
                },
                children: OE("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Hm(EE) {
      const {
        prompt: mE
      } = EE;
      let XE = !1,
        uE = !1,
        OE = () => {},
        CE = null;
      const IE = () => {
          CE ??= function(EE) {
            const mE = new PE(Tm, (() => performance.now())),
              XE = pE.NotificationProvider.showCustomPopup({
                body: XE => (0, JE.jsx)(bm, {
                  prompt: EE,
                  gate: mE,
                  close: XE
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  mE.isReady() && XE.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return XE.tearDownNotification
          }(mE)
        },
        cE = () => {
          uE || OE()
        };

      function LE(EE) {
        return async mE => {
          uE = !0;
          try {
            const uE = await EE(mE);
            return "purchased" === uE && (XE = !0, IE(), OE()), uE
          } finally {
            uE = !1
          }
        }
      }
      const ME = pE.NotificationProvider.showCustomPopup({
        body: mE => {
          OE = mE;
          const XE = () => {
            mE(), (0, UE.b)()
          };
          return "membership" === EE.kind ? (0, JE.jsx)(Pm, {
            prompt: EE.prompt,
            buy: LE(EE.buy),
            onOpenMemberCores: () => {
              mE(), (0, qE.b)(EE.prompt)
            },
            onLogIn: XE
          }) : (0, JE.jsx)(dE, {
            prompt: EE.prompt,
            buy: LE(EE.buy),
            onLogIn: XE,
            onOpenStore: () => {
              mE(), (0, DE.i)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: cE,
        onExitButton: cE,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: ME.getResult().then((() => (XE || (0, lE.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: mE.sku
        }), XE ? "purchased" : "declined"))),
        showSuccess: IE,
        close: () => {
          var EE;
          ME.tearDownNotification(), null === (EE = CE) || void 0 === EE || EE()
        }
      }
    }
    const hm = 24e4;
    let jm = null;

    function zm(EE, mE) {
      const XE = EE.waitingBuy;
      EE.waitingBuy = null, null === XE || void 0 === XE || XE.settle(mE)
    }

    function Qm(EE, mE) {
      uE.gameBridge.send("answerCreatorPurchase", {
        mC: EE,
        accepted: !0,
        XC: mE
      })
    }

    function Sm(EE) {
      uE.gameBridge.send("answerCreatorPurchase", {
        mC: EE,
        accepted: !1,
        XC: 0
      })
    }

    function im(EE) {
      return "notEnoughCores" === EE || "alreadyMember" === EE ? (console.warn(`Creator purchase: a product prompt got the membership state ${EE}`), "failed") : EE
    }

    function sm(EE) {
      return "notEnough" === EE ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : EE
    }

    function Rm(EE, mE) {
      const XE = {
          sku: EE.cpSku,
          name: EE.cpName,
          description: EE.cpDescription,
          icon: EE.cpIcon,
          price: EE.cpPrice,
          gameName: EE.cpGameName,
          isTest: EE.cpIsTest
        },
        uE = EE => XE => function(EE, mE, XE) {
          return new Promise((uE => {
            const OE = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${EE.mC}`), zm(EE, "failed")
            }), hm);
            EE.waitingBuy = {
              XC: mE,
              settle: EE => {
                clearTimeout(OE), uE(XE(EE))
              }
            }, Qm(EE.mC, mE)
          }))
        }(mE, XE, EE);
      return "product" === EE.cpProductKind ? {
        kind: "product",
        prompt: XE,
        buy: uE(im)
      } : {
        kind: "membership",
        prompt: XE,
        buy: uE(sm)
      }
    }

    function Bm(EE) {
      const mE = EE;
      "prompt" === mE.cpMsg ? function(EE) {
        var mE;
        if ((null === (mE = jm) || void 0 === mE ? void 0 : mE.mC) === EE.cpPromptId) return void(jm.declined ? Sm(jm.mC) : null !== jm.waitingBuy && Qm(jm.mC, jm.waitingBuy.XC));
        const XE = {
            mC: EE.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          uE = Hm(Rm(EE, XE));
        XE.close = uE.close, XE.showSuccess = uE.showSuccess, jm = XE, (0, OE.e)((() => {
          XE.ended = !0, uE.close(), zm(XE, "failed"), jm === XE && (jm = null)
        })), uE.result.then((EE => {
          "declined" !== EE || XE.ended || (XE.declined = !0, Sm(XE.mC))
        }))
      }(mE) : "state" === mE.cpMsg ? function(EE) {
        const {
          cpPromptId: mE,
          cpState: XE
        } = EE, uE = jm, OE = "notEnough" === XE || "notEnoughCores" === XE;
        (null === uE || void 0 === uE ? void 0 : uE.mC) !== mE || uE.ended || OE && null === uE.waitingBuy || (OE || (uE.ended = !0), "closed" === XE || null === uE.waitingBuy ? uE.close() : "purchased" === XE && uE.showSuccess(), zm(uE, "closed" === XE ? "failed" : XE))
      }(mE) : console.warn("Creator purchase: unknown game message", EE)
    }
  },
  9980: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(1530);

    function OE(EE, mE, XE) {
      return (0, uE.e)(EE, mE, function(EE) {
        return 6e4 * Math.ceil(EE / 6e4)
      }(XE), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9945: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => cE,
      j: () => IE
    });
    var uE = XE(86),
      OE = XE(4642),
      pE = XE(2032),
      lE = XE(2210),
      UE = XE(1441),
      DE = XE(1448);
    class qE extends OE.e {
      constructor() {
        super("MemberCore delegations", ((EE, mE) => pE.b.makeSocialApiRequest("/social/membercores/mine", EE, {}, {
          retries: mE ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
      }
      async end(EE) {
        const mE = {
            delegationId: EE
          },
          XE = await this.send("/social/membercores/end", mE);
        return "ended" === XE.outcome && this.refresh(), XE
      }
      async endLockNow(EE) {
        const mE = {
          delegationId: EE
        };
        await this.send("/social/membercores/end-lock-now", mE), this.refresh()
      }
      async send(EE, mE) {
        return await pE.b.makeSocialApiRequest(EE, await DE.userContextManager.getCurrentUserContext(), mE, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const CE = new qE;

    function IE() {
      const {
        userContext: EE
      } = (0, UE.d)();
      (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
      const mE = (0, OE.h)(CE, !0);
      return mE.accountId === EE.whamm ? mE : {
        ...mE,
        data: null
      }
    }

    function cE(EE, mE) {
      return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
    }
  },
  9950: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      h: () => DE,
      j: () => pE,
      m: () => lE,
      p: () => OE
    });
    var uE = XE(2742);

    function OE(EE, mE) {
      var XE;
      return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
    }

    function pE(EE) {
      return EE.flatMap((EE => {
        const mE = (0, uE.K)(EE.productId);
        return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
          cores: mE,
          pkg: EE
        }]
      })).sort(((EE, mE) => EE.cores - mE.cores))
    }
    const lE = {
      entitlementId: uE.F,
      placementId: uE.N
    };

    function UE(EE) {
      return EE.flatMap((EE => {
        const mE = (0, uE.K)(EE);
        return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
      }))
    }

    function DE(EE, mE) {
      return EE.filter((EE => mE.includes(EE.cores)))
    }
  },
  9956: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => LE,
      i: () => IE,
      m: () => CE
    });
    var uE = XE(86),
      OE = XE(2742),
      pE = XE(2714),
      lE = XE(9950),
      UE = XE(5285);

    function DE(EE) {
      return null !== EE && EE.info.store === (0, pE.getBillingStore)()
    }

    function qE(EE) {
      return (0, uE.useMemo)((() => null === EE ? [] : (0, lE.d)(EE)), [EE])
    }

    function CE(EE) {
      let {
        subscription: mE,
        reload: XE
      } = EE;
      const uE = qE(DE(mE) ? mE.actions.changeTo : null);
      return null === mE || 0 === uE.length ? null : {
        subscription: mE,
        levels: uE,
        reload: XE
      }
    }

    function IE(EE) {
      var mE;
      let {
        subscription: XE
      } = EE;
      const uE = DE(XE),
        pE = qE(uE ? XE.actions.changeAtRenewalTo : null),
        lE = uE ? XE.info.pendingProductId : null,
        UE = null === lE ? null : null !== (mE = (0, OE.K)(lE)) && void 0 !== mE ? mE : null;
      return null === XE || 0 === pE.length && null === UE ? null : {
        subscription: XE,
        levels: pE,
        movingTo: UE
      }
    }
    const cE = {
      placementId: OE.N,
      plan: {
        item: OE.N
      },
      loadPreview: null
    };

    function LE(EE) {
      const mE = (0, pE.useMemberCorePlansSold)(),
        {
          offer: XE,
          purchaseUnderWay: uE,
          notice: OE,
          subscribeHeld: DE,
          mountedRef: qE,
          checkOut: CE,
          retry: IE
        } = (0, UE.h)(cE, EE);
      let LE = null;
      return mE && "unavailable" !== (null === XE || void 0 === XE ? void 0 : XE.kind) ? "loaded" === (null === XE || void 0 === XE ? void 0 : XE.kind) && (LE = (0, lE.j)(XE.packages)) : LE = [], {
        plans: LE,
        loadFailed: mE && "loadFailed" === (null === XE || void 0 === XE ? void 0 : XE.kind),
        retry: IE,
        purchaseUnderWay: uE || DE,
        notice: OE,
        subscribePlan: function(EE, mE) {
          return CE(EE.pkg, mE)
        },
        changePlan: async function(EE, mE, XE) {
          const uE = await CE(mE.pkg, XE, EE.subscription.key);
          return qE.current && "completed" === (null === uE || void 0 === uE ? void 0 : uE.kind) && EE.reload(), uE
        }
      }
    }
  },
  9958: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => PE,
      f: () => oE
    });
    var uE = XE(86),
      OE = XE(4753),
      pE = XE(4745),
      lE = XE(170),
      UE = XE(1441),
      DE = XE(2210),
      qE = XE(2714),
      CE = XE(4803),
      IE = XE(5088),
      cE = XE(5096),
      LE = XE(5080),
      ME = XE(4731),
      eE = XE(4735);

    function AE(EE, mE) {
      let {
        customerInfo: XE
      } = EE;
      const uE = (0, lE.e)(XE.entitlements, mE);
      if (void 0 !== uE) return Object.entries(XE.subscriptions).find((EE => {
        let [, mE] = EE;
        return mE.productId === uE.productId && mE.store === uE.store && !(0, OE.p)(mE.status)
      }))
    }

    function PE(EE) {
      var mE;
      return null !== (mE = EE.pendingProductId) && void 0 !== mE ? mE : EE.productId
    }

    function oE(EE, mE) {
      var XE;
      const {
        userContext: OE
      } = (0, UE.d)(), oE = (0, qE.usePurchasesAllowed)(), JE = mE && oE, TE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.placementId) && void 0 !== XE ? XE : null, yE = (0, uE.useRef)(EE);
      yE.current = EE;
      const [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(!1), [SE, iE] = (0, uE.useState)(null), [sE, RE] = (0, uE.useState)(0);
      (0, uE.useEffect)((() => {
        if (!JE) return;
        let EE = !1;
        const mE = () => {
          (async function(EE) {
            var mE, XE;
            const [uE, OE] = await Promise.all([(0, eE.getBillingClient)().getSubscriptions(), null === EE ? [] : (0, ME.h)(EE.placementId)]), pE = void 0 === (null === EE || void 0 === EE ? void 0 : EE.renewalPlacementIdOf) ? void 0 : AE(uE, EE.entitlementId), lE = void 0 === pE ? null : null !== (mE = null === EE || void 0 === EE || null === (XE = EE.renewalPlacementIdOf) || void 0 === XE ? void 0 : XE.call(EE, PE(pE[1]))) && void 0 !== mE ? mE : null;
            return [uE, null === lE ? OE : await (0, ME.h)(lE)]
          })(yE.current).then((mE => {
            let [XE, uE] = mE;
            EE || (HE({
              for: OE,
              answer: XE,
              packages: uE
            }), jE(!1))
          }), (mE => {
            console.error("Billing: loading the player's subscriptions failed:", mE), EE || jE(!0)
          }))
        };
        mE();
        const XE = DE.e.addRefetchListener("billing", mE);
        return () => {
          EE = !0, XE()
        }
      }), [JE, OE, TE, sE]);
      const BE = JE && null !== EE && null !== bE && bE.for === OE,
        fE = BE ? function(EE, mE, XE, uE) {
          var OE, UE;
          const DE = (0, LE.e)(EE.customerInfo, mE, uE),
            CE = null === DE ? void 0 : AE(EE, mE);
          if (null === DE || void 0 === CE) return null;
          const [cE, ME] = CE, eE = (0, qE.getBillingStore)(), oE = PE(ME), JE = ME.store === eE && null !== (OE = XE.find((EE => EE.productId === oE))) && void 0 !== OE ? OE : null;
          return {
            key: cE,
            info: ME,
            actions: null !== (UE = (0, lE.e)(EE.actions, cE)) && void 0 !== UE ? UE : pE.q,
            date: DE,
            pkg: JE,
            storePage: (0, IE.d)(ME, eE)
          }
        }(bE.answer, EE.entitlementId, bE.packages, Date.now()) : null;
      const KE = JE && null !== EE && hE;
      return {
        subscription: fE,
        loaded: BE,
        loading: JE && null !== EE && !BE && !KE,
        loadFailed: KE,
        busy: zE,
        errorKey: SE,
        change: async function(EE, mE) {
          if (null === fE || zE || (0, cE.e)(OE)) return !1;
          if (void 0 !== mE && !await mE()) return !1;
          QE(!0), iE(null);
          try {
            const mE = await
            function(EE, mE) {
              const XE = (0, eE.getBillingClient)();
              switch (mE) {
                case "cancel":
                  return XE.cancelSubscription(EE);
                case "resume":
                  return XE.resumeSubscription(EE);
                default:
                  return XE.changeSubscriptionAtRenewal(EE, mE.changeAtRenewalTo)
              }
            }(fE.key, EE);
            return HE((EE => null === EE ? null : {
              ...EE,
              for: OE,
              answer: mE
            })), (0, CE.h)(), !1
          } catch (XE) {
            return (0, cE.j)(XE, iE), !0
          } finally {
            QE(!1)
          }
        },
        openManagePage: async function() {
          if (null !== fE && !zE && !(0, cE.e)(OE)) {
            QE(!0), iE(null);
            try {
              await (0, cE.i)(fE.key)
            } catch (EE) {
              (0, cE.j)(EE, iE)
            } finally {
              QE(!1)
            }
          }
        },
        reload: function() {
          jE(!1), RE((EE => EE + 1))
        }
      }
    }
  },
  9696: (EE, mE, XE) => {
    function uE(EE) {
      let mE = pE[EE];
      const XE = EE.split(" ");
      if (XE.splice(XE.length - 2, 2), XE.length > 0) {
        const EE = XE.join(" "),
          uE = OE[EE];
        uE && (mE = uE)
      }
      return mE
    }
    XE.d(mE, {
      d: () => pE,
      f: () => uE
    });
    const OE = {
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
      pE = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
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
  9682: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => AE,
      f: () => PE,
      h: () => ME,
      k: () => IE,
      l: () => cE
    });
    var uE = XE(9691),
      OE = XE(9701),
      pE = XE(9696),
      lE = XE(170);
    const UE = new Set(["Air", "Unloaded", "temp"]),
      DE = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      qE = new Set(uE.f);

    function CE(EE) {
      var mE;
      return !UE.has(EE) && !DE.test(EE) && (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.name) === EE
    }

    function IE(EE) {
      return qE.has(EE)
    }

    function cE(EE) {
      return CE(EE) || IE(EE)
    }
    const LE = ["SuperGem", "MemberCore"];

    function ME(EE) {
      return LE.includes(EE)
    }
    let eE = null;

    function AE() {
      return eE ??= Object.keys(OE.f).filter(CE).sort(((EE, mE) => Number(void 0 === OE.f[EE].type) - Number(void 0 === OE.f[mE].type))), eE
    }

    function PE(EE) {
      var mE, XE;
      return ("GrayscaleArmour" === (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.type) || Object.hasOwn(pE.d, EE)) && null !== (XE = (0, pE.f)(EE)) && void 0 !== XE ? XE : null
    }
  },
  9691: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE
    });
    const uE = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      OE = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);