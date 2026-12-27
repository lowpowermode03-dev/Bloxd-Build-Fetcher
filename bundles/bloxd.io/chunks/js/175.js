export const id = 175;
export const ids = [175];
export const modules = {
  55485: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      onCreatorPurchaseGameMessage: () => Tf
    });
    var aZ = QZ(2637),
      sZ = QZ(42790),
      GZ = QZ(1782),
      pZ = QZ(1937),
      yZ = QZ(5320),
      rZ = QZ(3283),
      NZ = QZ(6082);
    QZ(5034);
    var gZ = QZ(2737),
      IZ = QZ(1509),
      CZ = QZ(4988),
      KZ = QZ(4513),
      vZ = QZ(74),
      uZ = QZ(1360),
      qZ = QZ.n(uZ),
      zZ = QZ(1909);
    class hZ {
      constructor(ZZ, fZ) {
        this.delayMs = ZZ, this.now = fZ, this.readyAt = null, this.pressStartedAt = null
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
        const ZZ = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === ZZ || ZZ >= this.readyAt)
      }
    }

    function oZ(ZZ) {
      const [fZ, QZ] = (0, vZ.useState)(!1);
      return (0, vZ.useEffect)((() => {
        ZZ.open();
        const fZ = setTimeout((() => {
          QZ(!0)
        }), ZZ.delayMs);
        return () => {
          clearTimeout(fZ)
        }
      }), [ZZ]), {
        ready: fZ,
        wrapperProps: {
          "data-pad-arming": fZ ? void 0 : "",
          onPointerDownCapture: () => {
            ZZ.pressStarted()
          },
          onKeyDownCapture: fZ => {
            if ("Enter" === fZ.key || " " === fZ.key) return fZ.repeat || !ZZ.isReady() ? (fZ.preventDefault(), void fZ.stopPropagation()) : void ZZ.pressStarted()
          }
        }
      }
    }
    var nZ = QZ(1395);
    const JZ = 2100;

    function cZ(ZZ) {
      let {
        disabled: fZ = !1,
        loading: QZ = !1,
        onBuy: aZ,
        analyticsClick: sZ,
        children: GZ
      } = ZZ;
      const [yZ] = (0, vZ.useState)((() => new hZ(JZ, (() => performance.now())))), {
        ready: rZ,
        wrapperProps: NZ
      } = oZ(yZ);
      return (0, nZ.jsxs)("div", {
        className: qZ()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !rZ
        }),
        ...NZ,
        children: [(0, nZ.jsx)(zZ.k, {
          disabled: fZ,
          loading: QZ,
          padDefaultFocus: !0,
          onClick: () => {
            yZ.takeClick() && null === document.pointerLockElement && (sZ && (0, pZ.reportAnalyticsClick)(sZ), aZ())
          },
          children: GZ
        }), (0, nZ.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${JZ}ms`
          }
        })]
      })
    }
    var bZ = QZ(5128),
      AZ = QZ(5281),
      WZ = QZ(5414),
      SZ = QZ(5447),
      LZ = QZ(3012),
      eZ = QZ(10249),
      MZ = QZ(1599),
      XZ = QZ(1829),
      dZ = QZ(2820),
      EZ = QZ(1923);

    function tZ(ZZ) {
      let {
        title: fZ,
        aside: QZ
      } = ZZ;
      return (0, nZ.jsxs)(MZ.d, {
        className: "CreatorPurchaseHeader",
        children: [(0, nZ.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: fZ
        }), QZ]
      })
    }

    function iZ(ZZ) {
      let {
        kind: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)();
      return (0, nZ.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, nZ.jsx)("div", {
          children: QZ("creatorPurchase:testFree")
        }), "membership" === fZ && (0, nZ.jsx)("div", {
          children: QZ("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function HZ(ZZ) {
      let {
        icon: fZ,
        className: QZ
      } = ZZ;
      return (0, nZ.jsxs)("div", {
        className: QZ,
        children: [(0, eZ.m)(fZ) && (0, nZ.jsx)(XZ.d, {
          name: fZ
        }), !(0, eZ.m)(fZ) && (0, nZ.jsx)(dZ.d, {
          itemName: fZ,
          amount: 0
        })]
      })
    }

    function PZ(ZZ) {
      let {
        prompt: fZ,
        price: QZ
      } = ZZ;
      return (0, nZ.jsxs)("div", {
        className: qZ()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(QZ)
        }),
        children: [(0, nZ.jsx)(HZ, {
          icon: fZ.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, nZ.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, nZ.jsx)("b", {
            children: fZ.name
          }), "" !== fZ.description && (0, nZ.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: fZ.description
          })]
        }), QZ]
      })
    }

    function UZ(ZZ) {
      let {
        hint: fZ,
        label: QZ
      } = ZZ;
      return (0, nZ.jsxs)(nZ.Fragment, {
        children: [(0, nZ.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: fZ
        }), (0, nZ.jsx)(zZ.k, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: QZ
        })]
      })
    }

    function kZ(ZZ) {
      let {
        messageKey: fZ,
        onRetry: QZ
      } = ZZ;
      return (0, nZ.jsx)(SZ.c, {
        messageKey: fZ,
        retry: QZ,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function VZ() {
      return (0, nZ.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, nZ.jsx)(EZ.d, {})
      })
    }

    function DZ(ZZ) {
      let {
        ending: {
          messageKey: fZ,
          tone: QZ
        },
        item: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, IZ.J)();
      return (0, nZ.jsx)("div", {
        className: qZ()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === QZ
        }),
        children: sZ(fZ, {
          item: aZ
        })
      })
    }

    function YZ(ZZ) {
      var fZ;
      let {
        shortBy: QZ,
        source: aZ,
        onPaid: sZ,
        onLogIn: GZ,
        onOpenStore: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, IZ.J)(), {
        bundles: rZ,
        loadFailed: NZ,
        retry: gZ,
        purchaseUnderWay: CZ,
        notice: uZ,
        buyBundle: zZ
      } = (0, bZ.e)(GZ), [hZ, oZ] = (0, vZ.useState)(null);
      if (NZ) return (0, nZ.jsx)(kZ, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: gZ
      });
      if (!rZ) return (0, nZ.jsx)(VZ, {});
      const {
        suggested: JZ,
        covers: eZ
      } = (0, AZ.e)(rZ, QZ), MZ = null !== (fZ = JZ.find((ZZ => ZZ.sku === hZ))) && void 0 !== fZ ? fZ : JZ[0], XZ = MZ.amount - QZ, dZ = eZ ? MZ === JZ[0] ? "covers" : "upsell" : "short";
      return (0, nZ.jsxs)(nZ.Fragment, {
        children: [(0, nZ.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: JZ.map((ZZ => {
            const fZ = ZZ === MZ;
            return (0, nZ.jsxs)("button", {
              type: "button",
              className: qZ()("CreatorPurchaseBundle", {
                Selected: fZ
              }),
              "aria-pressed": fZ,
              disabled: CZ,
              onClick: () => {
                oZ(ZZ.sku)
              },
              children: [(0, nZ.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, nZ.jsx)(KZ.f, {
                  amount: ZZ.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), eZ && ZZ !== JZ[0] && (0, nZ.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: yZ("creatorPurchase:recommended")
                })]
              }), (0, nZ.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, WZ.e)(ZZ.package)
              })]
            }, ZZ.sku)
          }))
        }), eZ && XZ > 0 && (0, nZ.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: yZ("creatorPurchase:leftOver", {
            amount: XZ.toLocaleString()
          })
        }), !eZ && (0, nZ.jsx)(LZ.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: pZ,
          children: yZ("creatorPurchase:getMoreGems")
        }), (0, nZ.jsx)(SZ.b, {
          notice: uZ,
          className: "CreatorPurchaseNotice"
        }), (0, nZ.jsx)(cZ, {
          loading: CZ,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${MZ.sku}:${dZ}`
          },
          onBuy: () => {
            !async function(ZZ) {
              const fZ = await zZ(ZZ, aZ);
              eZ && "completed" === fZ.kind && sZ()
            }(MZ)
          },
          children: yZ("general:buy")
        })]
      })
    }
    var OZ = QZ(3040),
      FZ = QZ(39908);

    function TZ(ZZ) {
      let {
        prompt: fZ,
        buy: QZ,
        store: aZ,
        data: sZ,
        spendable: GZ,
        shortOutcome: pZ,
        endings: yZ,
        gaveUp: rZ,
        onShort: NZ
      } = ZZ;
      const gZ = (0, OZ.b)(),
        [IZ, CZ] = (0, vZ.useState)({
          kind: "choose"
        }),
        KZ = (0, vZ.useCallback)((() => {
          (async () => {
            let ZZ;
            CZ({
              kind: "buying"
            });
            try {
              ZZ = await QZ(fZ.price)
            } catch (sZ) {
              console.error("Creator purchase: sending failed", fZ.sku, sZ), ZZ = "failed"
            }
            if ("purchased" !== ZZ) {
              if (gZ.current) ZZ === pZ ? (await NZ(), gZ.current && CZ({
                kind: "choose"
              })) : CZ({
                kind: "ended",
                ending: yZ[ZZ]
              })
            } else fZ.isTest || aZ.refresh()
          })()
        }), [QZ, yZ, gZ, NZ, fZ.isTest, fZ.price, fZ.sku, pZ, aZ]);
      (0, FZ.c)({
        waiting: "awaiting" === IZ.kind,
        store: aZ,
        data: sZ,
        arrived: ZZ => null !== ZZ && GZ(ZZ) >= fZ.price,
        onArrived: KZ,
        onGaveUp: () => {
          CZ({
            kind: "ended",
            ending: rZ
          })
        }
      });
      const uZ = (0, vZ.useCallback)((() => {
        CZ((ZZ => "choose" === ZZ.kind ? {
          kind: "awaiting"
        } : ZZ))
      }), []);
      return {
        step: IZ,
        purchase: KZ,
        onPaid: uZ
      }
    }

    function RZ(ZZ) {
      let {
        skip: fZ = !1,
        watch: QZ
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aZ = (0, OZ.b)(),
        [sZ, GZ] = (0, vZ.useState)(!fZ),
        pZ = (0, vZ.useCallback)((async () => {
          GZ(!0), await ZZ.refresh(), aZ.current && GZ(!1)
        }), [aZ, ZZ]);
      return (0, vZ.useEffect)((() => {
        fZ || pZ()
      }), [pZ, fZ]), (0, vZ.useEffect)((() => fZ || null === QZ || void 0 === QZ ? void 0 : QZ()), [fZ, QZ]), {
        reading: sZ,
        read: pZ
      }
    }
    const mZ = {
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
      lZ = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function xZ() {
      return CZ.premiumCurrencyWalletStore.refresh()
    }

    function wZ(ZZ) {
      var fZ, QZ;
      let {
        prompt: aZ,
        buy: sZ,
        onLogIn: GZ,
        onOpenStore: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, IZ.J)(), rZ = (0, gZ.usePurchasesAllowed)(), NZ = (0, CZ.usePremiumCurrencyWalletState)(), vZ = null !== (fZ = null === (QZ = NZ.data) || void 0 === QZ ? void 0 : QZ.balance) && void 0 !== fZ ? fZ : null, uZ = RZ(CZ.premiumCurrencyWalletStore, {
        skip: aZ.isTest
      }), {
        step: qZ,
        purchase: zZ,
        onPaid: hZ
      } = TZ({
        prompt: aZ,
        buy: sZ,
        store: CZ.premiumCurrencyWalletStore,
        data: NZ.data,
        spendable: ZZ => ZZ.balance,
        shortOutcome: "notEnough",
        endings: mZ,
        gaveUp: lZ,
        onShort: xZ
      }), oZ = aZ.isTest || null === vZ ? 0 : aZ.price - vZ, JZ = null === vZ && !aZ.isTest, bZ = "choose" === qZ.kind && JZ && NZ.failed && !uZ.reading, AZ = aZ.name, WZ = "choose" === qZ.kind && oZ <= 0 && !bZ, SZ = ("choose" === qZ.kind || "awaiting" === qZ.kind) && !WZ;
      return (0, nZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, nZ.jsx)(tZ, {
          title: yZ("creatorPurchase:title", {
            item: AZ
          }),
          aside: !aZ.isTest && !bZ && (0, nZ.jsx)(KZ.f, {
            amount: vZ,
            className: "CreatorPurchaseBalance",
            children: (0, nZ.jsx)("span", {
              children: yZ("creatorPurchase:owned")
            })
          })
        }), (0, nZ.jsx)(PZ, {
          prompt: aZ,
          price: SZ && (0, nZ.jsx)(KZ.f, {
            amount: aZ.price,
            className: "CreatorPurchasePrice"
          })
        }), aZ.isTest && (0, nZ.jsx)(iZ, {
          kind: "product"
        }), bZ && (0, nZ.jsx)(kZ, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            uZ.read()
          }
        }), "choose" === qZ.kind && oZ > 0 && (0, nZ.jsxs)(nZ.Fragment, {
          children: [(0, nZ.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: yZ("creatorPurchase:shortBy", {
              amount: oZ.toLocaleString()
            })
          }), rZ && (0, nZ.jsx)(YZ, {
            shortBy: oZ,
            source: (LZ = aZ.sku, `creatorProduct:${LZ}`),
            onPaid: hZ,
            onLogIn: GZ,
            onOpenStore: pZ
          })]
        }), WZ && (0, nZ.jsx)(cZ, {
          disabled: JZ,
          loading: JZ,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: aZ.sku
          },
          onBuy: zZ,
          children: (0, nZ.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [yZ("general:buy"), (0, nZ.jsx)("span", {
              children: "\xb7"
            }), (0, nZ.jsx)(KZ.f, {
              amount: aZ.price
            })]
          })
        }, JZ ? "awaitingBalance" : "ready"), ("awaiting" === qZ.kind || "buying" === qZ.kind) && (0, nZ.jsx)(UZ, {
          hint: "awaiting" === qZ.kind ? yZ("creatorPurchase:awaitingGems") : yZ("creatorPurchase:buying", {
            item: AZ
          }),
          label: yZ("general:buy")
        }), "ended" === qZ.kind && (0, nZ.jsx)(DZ, {
          ending: qZ.ending,
          item: AZ
        })]
      });
      var LZ
    }
    var jZ = QZ(2771),
      BZ = QZ(10487),
      Zf = QZ(4997),
      ff = QZ(6129),
      Qf = QZ(10554),
      af = QZ(2780),
      sf = QZ(3237),
      Gf = QZ(10566),
      pf = QZ(167),
      yf = QZ(5511),
      rf = QZ(5551),
      Nf = QZ(10492),
      gf = QZ(10503),
      If = QZ(10508),
      Cf = QZ(4459),
      Kf = QZ(5749),
      vf = QZ(5502);

    function uf(ZZ) {
      let {
        item: fZ,
        coresNeeded: QZ,
        sku: aZ,
        upgrading: sZ,
        heldPlan: GZ,
        noPlan: pZ,
        tooFewSold: yZ,
        onPaid: rZ,
        onLogIn: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, IZ.J)(), {
        plans: CZ,
        loadFailed: KZ,
        retry: vZ,
        purchaseUnderWay: uZ,
        subscribeHeld: qZ,
        notice: zZ,
        subscribePlan: hZ,
        changePlan: oZ
      } = (0, gf.c)(NZ, {
        inPopup: !0
      }), JZ = (0, If.e)(Nf.m, null !== GZ), bZ = null !== JZ.subscription && JZ.subscription.info.currentPeriodEnd <= Date.now();
      if (KZ) return (0, nZ.jsx)(kZ, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: vZ
      });
      if (null === CZ || JZ.loading) return (0, nZ.jsx)(VZ, {});
      if (null !== GZ && bZ) return GZ;
      const AZ = null === sZ ? (0, Nf.n)(CZ, QZ) : (0, Nf.n)((0, Nf.f)(CZ, sZ.from.levels), sZ.cores);
      if (null === AZ) return 0 === CZ.length ? pZ : yZ;
      const WZ = (0, yf.f)(gZ, AZ.pkg, "long"),
        LZ = 1 === QZ;
      let eZ = "creatorPurchase:planNeedsBigger";
      return AZ.cores === QZ && (eZ = LZ ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, nZ.jsxs)(nZ.Fragment, {
        children: [null === sZ && (0, nZ.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: gZ(eZ, {
            item: fZ,
            count: QZ,
            cores: AZ.cores,
            price: WZ,
            lock: (0, pf.bb)(jZ.h)
          })
        }), (0, nZ.jsx)(SZ.b, {
          notice: zZ,
          className: "CreatorPurchaseNotice"
        }), (null === zZ || void 0 === zZ ? void 0 : zZ.offersRestore) && (0, nZ.jsx)(Kf.g, {}), (0, nZ.jsx)(cZ, {
          disabled: qZ,
          loading: uZ,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${aZ}:${AZ.cores}`
          },
          onBuy: () => {
            !async function() {
              const ZZ = function(ZZ) {
                  return `creatorMembership:${ZZ}`
                }(aZ),
                fZ = await (null === sZ ? hZ(AZ, ZZ) : oZ(sZ.from, AZ, ZZ));
              "completed" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && rZ()
            }()
          },
          children: gZ(null === sZ ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, vf.d)() && (0, nZ.jsx)(vf.c, {
          pkg: AZ.pkg
        })]
      })
    }

    function qf(ZZ) {
      var fZ, QZ;
      let {
        cores: aZ,
        appStorePlanChange: sZ,
        tooFewSold: GZ,
        ...pZ
      } = ZZ;
      const yZ = (0, If.e)(Nf.m, !0),
        rZ = (0, gf.g)(yZ),
        NZ = null !== (fZ = null === (QZ = yZ.subscription) || void 0 === QZ ? void 0 : QZ.storePage) && void 0 !== fZ ? fZ : null;
      if (yZ.loading) return (0, nZ.jsx)(VZ, {});
      if (yZ.loadFailed && !yZ.loaded) return (0, nZ.jsx)(kZ, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: yZ.reload
      });
      if (null === rZ) {
        const ZZ = sZ && (0, vf.d)() && "appStore" === (null === NZ || void 0 === NZ ? void 0 : NZ.store) ? NZ.url : null;
        return null === ZZ ? pZ.noPlan : (0, nZ.jsx)(zf, {
          url: ZZ,
          cores: aZ,
          sku: pZ.sku,
          tooFewSold: GZ
        })
      }
      return (0, nZ.jsx)(uf, {
        ...pZ,
        upgrading: {
          from: rZ,
          cores: aZ
        },
        heldPlan: null,
        tooFewSold: pZ.noPlan
      })
    }

    function zf(ZZ) {
      let {
        url: fZ,
        cores: QZ,
        sku: aZ,
        tooFewSold: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), {
        plans: pZ,
        loadFailed: rZ,
        retry: NZ
      } = (0, gf.c)(yZ.e, {
        inPopup: !0
      });
      return rZ ? (0, nZ.jsx)(kZ, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: NZ
      }) : null === pZ ? (0, nZ.jsx)(VZ, {}) : null === (0, Nf.n)(pZ, QZ) ? sZ : (0, nZ.jsx)(zZ.U, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: aZ
        },
        onClick: () => {
          (0, Cf.i)(fZ).catch((() => {}))
        },
        children: GZ("memberCores:changePlanInStore", {
          store: rf.q.appStore
        })
      })
    }
    var hf = QZ(10530);
    const of = {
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

    function nf(ZZ) {
      let {
        shortfall: fZ,
        plural: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, IZ.J)(), GZ = of.freeFrom[QZ];
      return (0, nZ.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: aZ(GZ, {
          memberships: (0, Gf.c)(sZ.code, GZ, fZ.toEnd),
          date: (0, Qf.b)(sZ.code, GZ, fZ.until)
        })
      })
    }

    function Jf(ZZ) {
      let {
        shortfall: fZ,
        price: QZ,
        item: aZ,
        sku: sZ,
        onOpenMemberCores: GZ,
        onPaid: pZ,
        onLogIn: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, IZ.J)(), NZ = (0, gZ.useMemberCorePlansSold)(), CZ = 1 === fZ.shortBy ? "one" : "other", KZ = of ["ownTooFew" === fZ.kind ? "more" : "free"][CZ], vZ = (0, nZ.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: rZ(KZ, {
          count: fZ.shortBy
        })
      }), uZ = (0, nZ.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rZ("creatorPurchase:coresNotSoldHere")
      }), qZ = NZ && (0, hf.d)(fZ), hZ = ZZ => (0, nZ.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rZ("creatorPurchase:noPlanGivesCores", {
          cores: String(ZZ)
        })
      }), oZ = (0, nZ.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rZ("creatorPurchase:coresRanOutHint")
      }), JZ = NZ && fZ.upgradeTo <= af.y[af.y.length - 1], cZ = (0, nZ.jsx)(zZ.U, {
        className: "CreatorPurchaseMemberCores",
        href: sf.h,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: sZ
        },
        onClick: GZ,
        children: rZ("memberCores:title")
      }), bZ = NZ && "ownTooFew" === fZ.kind && !qZ, AZ = (0, nZ.jsxs)(nZ.Fragment, {
        children: [(0, nZ.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rZ("creatorPurchase:planCantGrow")
        }), cZ]
      }), WZ = (0, nZ.jsxs)(nZ.Fragment, {
        children: ["locked" === fZ.kind && (0, nZ.jsx)(nf, {
          shortfall: fZ,
          plural: CZ
        }), "freeable" === fZ.kind && (0, nZ.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: rZ(of.freeHint[CZ])
        })]
      });
      return (0, hf.i)(fZ, NZ) ? (0, nZ.jsx)(uf, {
        item: aZ,
        coresNeeded: QZ,
        sku: sZ,
        upgrading: null,
        heldPlan: (0, nZ.jsxs)(nZ.Fragment, {
          children: [vZ, oZ, cZ]
        }),
        noPlan: (0, nZ.jsxs)(nZ.Fragment, {
          children: [vZ, uZ]
        }),
        tooFewSold: (0, nZ.jsxs)(nZ.Fragment, {
          children: [vZ, hZ(QZ)]
        }),
        onPaid: pZ,
        onLogIn: yZ
      }) : (0, nZ.jsxs)(nZ.Fragment, {
        children: [vZ, "ownTooFew" === fZ.kind && !NZ && uZ, !JZ && WZ, qZ && oZ, ("freeable" === fZ.kind || "locked" === fZ.kind || qZ || bZ && !JZ) && cZ, JZ && (0, nZ.jsx)(qf, {
          cores: fZ.upgradeTo,
          item: aZ,
          coresNeeded: QZ,
          sku: sZ,
          noPlan: bZ ? AZ : WZ,
          appStorePlanChange: !qZ,
          tooFewSold: (0, nZ.jsxs)(nZ.Fragment, {
            children: [hZ(fZ.upgradeTo), bZ && cZ, !bZ && WZ]
          }),
          onPaid: pZ,
          onLogIn: yZ
        })]
      })
    }
    const bf = {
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
      Af = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Wf = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function Sf() {
      return BZ.c.refetchWhileShown()
    }

    function Lf(ZZ) {
      let {
        price: fZ,
        item: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, IZ.J)(), GZ = (0, ff.b)(6e4), pZ = 1 === fZ ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, nZ.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: aZ(pZ, {
          count: fZ,
          item: QZ,
          date: (0, Qf.b)(sZ.code, pZ, GZ + jZ.h)
        })
      })
    }

    function ef(ZZ) {
      const {
        t: fZ
      } = (0, IZ.J)(), {
        prompt: QZ
      } = ZZ;
      return QZ.isHeld ? (0, nZ.jsx)(Mf, {
        prompt: QZ,
        title: fZ("creatorPurchase:titleMember", {
          item: QZ.name
        }),
        children: (0, nZ.jsx)(zZ.k, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: ZZ.onClose,
          children: fZ("creatorPurchase:ok")
        })
      }) : QZ.isTest || jZ.i ? (0, nZ.jsx)(Xf, {
        ...ZZ
      }) : (0, nZ.jsx)(Mf, {
        prompt: QZ,
        title: fZ("creatorPurchase:titleJoin", {
          item: QZ.name
        }),
        children: (0, nZ.jsx)(DZ, {
          ending: Wf,
          item: QZ.name
        })
      })
    }

    function Mf(ZZ) {
      let {
        prompt: fZ,
        title: QZ,
        children: aZ
      } = ZZ;
      return (0, nZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, nZ.jsx)(tZ, {
          title: QZ,
          aside: null
        }), (0, nZ.jsx)(PZ, {
          prompt: fZ,
          price: !1
        }), aZ]
      })
    }

    function Xf(ZZ) {
      var fZ, QZ;
      let {
        prompt: aZ,
        buy: sZ,
        onOpenMemberCores: GZ,
        onLogIn: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, IZ.J)(), rZ = (0, Zf.i)(BZ.c, !1), {
        reading: NZ,
        read: gZ
      } = RZ(BZ.c, {
        skip: aZ.isTest,
        watch: Sf
      }), CZ = (0, vZ.useCallback)((() => {
        gZ()
      }), [gZ]), {
        step: uZ,
        purchase: qZ,
        onPaid: zZ
      } = TZ({
        prompt: aZ,
        buy: sZ,
        store: BZ.c,
        data: rZ.data,
        spendable: ZZ => ZZ.freeCores,
        shortOutcome: "notEnoughCores",
        endings: bf,
        gaveUp: Af,
        onShort: CZ
      }), hZ = NZ || rZ.failed ? null : rZ.data, oZ = null === hZ && !aZ.isTest, JZ = aZ.isTest || null === hZ ? null : (0, hf.c)(hZ, aZ.price, Date.now()), bZ = "choose" === uZ.kind && oZ && rZ.failed && !NZ, AZ = aZ.name, WZ = aZ.isTest || rZ.failed && !NZ || "ended" === uZ.kind ? 0 : null !== (fZ = null === (QZ = rZ.data) || void 0 === QZ ? void 0 : QZ.freeCores) && void 0 !== fZ ? fZ : 0, SZ = "choose" === uZ.kind && null === JZ && !bZ, LZ = ("choose" === uZ.kind || "awaiting" === uZ.kind) && !SZ;
      return (0, nZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, nZ.jsx)(tZ, {
          title: yZ("creatorPurchase:titleJoin", {
            item: AZ
          }),
          aside: WZ > 0 && (0, nZ.jsx)(KZ.c, {
            amount: WZ,
            className: "CreatorPurchaseBalance"
          })
        }), (0, nZ.jsx)(PZ, {
          prompt: aZ,
          price: LZ && (0, nZ.jsx)(KZ.c, {
            amount: aZ.price,
            className: "CreatorPurchasePrice"
          })
        }), aZ.isTest && (0, nZ.jsx)(iZ, {
          kind: "membership"
        }), bZ && (0, nZ.jsx)(kZ, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            gZ()
          }
        }), "choose" === uZ.kind && null !== JZ && (0, nZ.jsx)(Jf, {
          shortfall: JZ,
          price: aZ.price,
          item: AZ,
          sku: aZ.sku,
          onOpenMemberCores: GZ,
          onPaid: zZ,
          onLogIn: pZ
        }), SZ && (0, nZ.jsxs)(nZ.Fragment, {
          children: [!aZ.isTest && (0, nZ.jsx)(Lf, {
            price: aZ.price,
            item: AZ
          }), (0, nZ.jsx)(cZ, {
            disabled: oZ,
            loading: oZ,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: aZ.sku
            },
            onBuy: qZ,
            children: (0, nZ.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [yZ("creatorPurchase:join"), (0, nZ.jsx)("span", {
                children: "\xb7"
              }), (0, nZ.jsx)(KZ.c, {
                amount: aZ.price
              })]
            })
          }, oZ ? "awaitingCores" : "ready")]
        }), ("awaiting" === uZ.kind || "buying" === uZ.kind) && (0, nZ.jsx)(UZ, {
          hint: "awaiting" === uZ.kind ? yZ("creatorPurchase:awaitingCores") : yZ("creatorPurchase:joining", {
            item: AZ
          }),
          label: yZ("creatorPurchase:join")
        }), "ended" === uZ.kind && (0, nZ.jsx)(DZ, {
          ending: uZ.ending,
          item: AZ
        })]
      })
    }
    const df = 600,
      Ef = [{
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

    function tf(ZZ) {
      let {
        prompt: fZ,
        gate: QZ,
        close: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, IZ.J)(), {
        wrapperProps: GZ
      } = oZ(QZ);
      return (0, nZ.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${df}ms`
        },
        children: [(0, nZ.jsx)(tZ, {
          title: sZ("creatorPurchase:got", {
            item: fZ.name
          }),
          aside: fZ.isTest && (0, nZ.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: sZ("creatorPurchase:testBadge")
          })
        }), (0, nZ.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, nZ.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, nZ.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, nZ.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: Ef.map(((ZZ, fZ) => {
                let {
                  angle: QZ,
                  reach: aZ,
                  delayMs: sZ,
                  colour: GZ,
                  size: pZ,
                  spin: yZ
                } = ZZ;
                const rZ = QZ * Math.PI / 180;
                return (0, nZ.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${GZ}`,
                  style: {
                    "--x": Math.cos(rZ) * aZ,
                    "--y": Math.sin(rZ) * aZ,
                    "--angle": `${QZ}deg`,
                    "--delay": `${sZ}ms`,
                    "--size": pZ,
                    "--spin": `${yZ}deg`
                  }
                }, fZ)
              }))
            }), (0, nZ.jsx)(HZ, {
              icon: fZ.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, nZ.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== fZ.description && (0, nZ.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: fZ.description
            }), (0, nZ.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...GZ,
              children: (0, nZ.jsx)(zZ.k, {
                padDefaultFocus: !0,
                onClick: () => {
                  QZ.takeClick() && aZ()
                },
                children: sZ("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Hf(ZZ) {
      const {
        prompt: fZ
      } = ZZ;
      let QZ = !1,
        aZ = !1,
        sZ = () => {},
        gZ = null;
      const IZ = () => {
          gZ ??= function(ZZ) {
            const fZ = new hZ(df, (() => performance.now())),
              QZ = GZ.NotificationProvider.showCustomPopup({
                body: QZ => (0, nZ.jsx)(tf, {
                  prompt: ZZ,
                  gate: fZ,
                  close: QZ
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  fZ.isReady() && QZ.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return QZ.tearDownNotification
          }(fZ)
        },
        CZ = () => {
          aZ || sZ()
        };

      function KZ(ZZ) {
        return async fZ => {
          aZ = !0;
          try {
            const aZ = await ZZ(fZ);
            return "purchased" === aZ && (QZ = !0, IZ(), sZ()), aZ
          } finally {
            aZ = !1
          }
        }
      }
      const vZ = GZ.NotificationProvider.showCustomPopup({
        body: fZ => {
          sZ = fZ;
          const QZ = () => {
            fZ(), (0, yZ.e)()
          };
          return "membership" === ZZ.kind ? (0, nZ.jsx)(ef, {
            prompt: ZZ.prompt,
            buy: KZ(ZZ.buy),
            onOpenMemberCores: () => {
              fZ(), (0, NZ.c)(ZZ.prompt)
            },
            onLogIn: QZ,
            onClose: fZ
          }) : (0, nZ.jsx)(wZ, {
            prompt: ZZ.prompt,
            buy: KZ(ZZ.buy),
            onLogIn: QZ,
            onOpenStore: () => {
              fZ(), (0, rZ.t)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: CZ,
        onExitButton: CZ,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: vZ.getResult().then((() => (QZ || fZ.isHeld || (0, pZ.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: fZ.sku
        }), QZ ? "purchased" : "declined"))),
        showSuccess: IZ,
        close: () => {
          var ZZ;
          vZ.tearDownNotification(), null === (ZZ = gZ) || void 0 === ZZ || ZZ()
        }
      }
    }
    const Pf = 24e4;
    let Uf = null;

    function kf(ZZ, fZ) {
      const QZ = ZZ.waitingBuy;
      ZZ.waitingBuy = null, null === QZ || void 0 === QZ || QZ.settle(fZ)
    }

    function Vf(ZZ, fZ) {
      aZ.gameBridge.send("answerCreatorPurchase", {
        tp: ZZ,
        accepted: !0,
        Hp: fZ
      })
    }

    function Df(ZZ) {
      aZ.gameBridge.send("answerCreatorPurchase", {
        tp: ZZ,
        accepted: !1,
        Hp: 0
      })
    }

    function Yf(ZZ) {
      return "notEnoughCores" === ZZ || "alreadyMember" === ZZ ? (console.warn(`Creator purchase: a product prompt got the membership state ${ZZ}`), "failed") : ZZ
    }

    function Of(ZZ) {
      return "notEnough" === ZZ ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : ZZ
    }

    function Ff(ZZ, fZ) {
      const QZ = {
          sku: ZZ.cpSku,
          name: ZZ.cpName,
          description: ZZ.cpDescription,
          icon: ZZ.cpIcon,
          price: ZZ.cpPrice,
          gameName: ZZ.cpGameName,
          isTest: ZZ.cpIsTest,
          isHeld: ZZ.cpIsHeld
        },
        aZ = ZZ => QZ => function(ZZ, fZ, QZ) {
          return new Promise((aZ => {
            const sZ = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${ZZ.tp}`), kf(ZZ, "failed")
            }), Pf);
            ZZ.waitingBuy = {
              Hp: fZ,
              settle: ZZ => {
                clearTimeout(sZ), aZ(QZ(ZZ))
              }
            }, Vf(ZZ.tp, fZ)
          }))
        }(fZ, QZ, ZZ);
      return "product" === ZZ.cpProductKind ? {
        kind: "product",
        prompt: QZ,
        buy: aZ(Yf)
      } : {
        kind: "membership",
        prompt: QZ,
        buy: aZ(Of)
      }
    }

    function Tf(ZZ) {
      const fZ = ZZ;
      "prompt" === fZ.cpMsg ? function(ZZ) {
        var fZ;
        if ((null === (fZ = Uf) || void 0 === fZ ? void 0 : fZ.tp) === ZZ.cpPromptId) return void(Uf.declined ? Df(Uf.tp) : null !== Uf.waitingBuy && Vf(Uf.tp, Uf.waitingBuy.Hp));
        const QZ = {
            tp: ZZ.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          aZ = Hf(Ff(ZZ, QZ));
        QZ.close = aZ.close, QZ.showSuccess = aZ.showSuccess, Uf = QZ, (0, sZ.d)((() => {
          QZ.ended = !0, aZ.close(), kf(QZ, "failed"), Uf === QZ && (Uf = null)
        })), aZ.result.then((ZZ => {
          "declined" !== ZZ || QZ.ended || (QZ.declined = !0, Df(QZ.tp))
        }))
      }(fZ) : "state" === fZ.cpMsg ? function(ZZ) {
        const {
          cpPromptId: fZ,
          cpState: QZ
        } = ZZ, aZ = Uf, sZ = "notEnough" === QZ || "notEnoughCores" === QZ;
        (null === aZ || void 0 === aZ ? void 0 : aZ.tp) !== fZ || aZ.ended || sZ && null === aZ.waitingBuy || (sZ || (aZ.ended = !0), "closed" === QZ || null === aZ.waitingBuy ? aZ.close() : "purchased" === QZ && aZ.showSuccess(), kf(aZ, "closed" === QZ ? "failed" : QZ))
      }(fZ) : console.warn("Creator purchase: unknown game message", ZZ)
    }
  },
  10530: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
    }

    function sZ(ZZ, fZ, QZ) {
      const sZ = fZ - ZZ.freeCores;
      if (sZ <= 0) return null;
      const GZ = aZ(ZZ, fZ);
      if (ZZ.ownedCores < fZ) return {
        shortBy: sZ,
        kind: "ownTooFew",
        owned: ZZ.ownedCores,
        delegated: GZ - fZ,
        upgradeTo: GZ
      };
      const pZ = GZ - ZZ.ownedCores;
      let yZ = 0;
      const rZ = [],
        NZ = [];
      for (const aZ of ZZ.active) aZ.unlocked || aZ.lockedUntil <= QZ ? (yZ += aZ.cores, rZ.push(aZ)) : NZ.push(aZ);
      if (yZ >= pZ) return {
        shortBy: sZ,
        kind: "freeable",
        upgradeTo: GZ
      };
      NZ.sort(((ZZ, fZ) => ZZ.lockedUntil - fZ.lockedUntil));
      let gZ = QZ;
      for (const aZ of NZ) {
        if (yZ >= pZ && aZ.lockedUntil > gZ) break;
        gZ = aZ.lockedUntil, rZ.push(aZ), yZ += aZ.cores
      }
      rZ.sort(((ZZ, fZ) => fZ.cores - ZZ.cores));
      const IZ = [];
      let CZ = 0,
        KZ = 0;
      for (const [aZ, qZ] of rZ.entries()) {
        if (CZ >= pZ) break;
        IZ.push(qZ), CZ += qZ.cores, KZ = aZ
      }
      const vZ = IZ[IZ.length - 1],
        uZ = rZ.findLast(((ZZ, fZ) => fZ > KZ && CZ - vZ.cores + ZZ.cores >= pZ));
      return void 0 !== uZ && (IZ[IZ.length - 1] = uZ), {
        shortBy: sZ,
        kind: "locked",
        until: gZ,
        toEnd: IZ,
        upgradeTo: GZ
      }
    }

    function GZ(ZZ, fZ) {
      return fZ && "ownTooFew" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && 0 === ZZ.owned && 0 === ZZ.delegated
    }

    function pZ(ZZ) {
      return "ownTooFew" === ZZ.kind && 0 === ZZ.owned && ZZ.delegated > 0
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => pZ,
      g: () => aZ,
      i: () => GZ
    })
  },
  39908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(74);
    const sZ = 2e3,
      GZ = 10;

    function pZ(ZZ) {
      let {
        waiting: fZ,
        store: QZ,
        data: pZ,
        arrived: yZ,
        onArrived: rZ,
        onGaveUp: NZ
      } = ZZ;
      const gZ = (0, aZ.useRef)({
        arrived: yZ,
        onArrived: rZ,
        onGaveUp: NZ
      });
      gZ.current = {
        arrived: yZ,
        onArrived: rZ,
        onGaveUp: NZ
      }, (0, aZ.useEffect)((() => {
        fZ && gZ.current.arrived(pZ) && gZ.current.onArrived()
      }), [fZ, pZ]), (0, aZ.useEffect)((() => {
        if (!fZ) return;
        let ZZ, aZ = !1,
          pZ = 0;
        const yZ = () => {
            ZZ = setTimeout((() => {
              rZ()
            }), sZ)
          },
          rZ = async () => {
            pZ++, await QZ.refresh(), aZ || gZ.current.arrived(QZ.getState().data) || (pZ >= GZ ? gZ.current.onGaveUp() : yZ())
          };
        return yZ(), () => {
          aZ = !0, clearTimeout(ZZ)
        }
      }), [fZ, QZ])
    }
  },
  10554: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(1509);

    function sZ(ZZ, fZ, QZ) {
      return (0, aZ.i)(ZZ, fZ, function(ZZ) {
        return 6e4 * Math.ceil(ZZ / 6e4)
      }(QZ), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10566: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(1509);

    function sZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.r)(ZZ, fZ),
        GZ = QZ.map((ZZ => {
          let {
            membershipName: fZ,
            game: QZ
          } = ZZ;
          return null === QZ ? fZ : (0, aZ.C)(sZ, "memberCores:membershipInGame", {
            membership: fZ,
            game: QZ.name
          })
        }));
      return new Intl.ListFormat(sZ, {
        type: "conjunction"
      }).format(GZ)
    }
  },
  10487: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      d: () => CZ,
      e: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(4997),
      GZ = QZ(1957),
      pZ = QZ(2143),
      yZ = QZ(1422),
      rZ = QZ(1428);
    class NZ extends sZ.e {
      constructor() {
        super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
          retries: fZ ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
      }
      async end(ZZ) {
        const fZ = {
            delegationId: ZZ
          },
          QZ = await this.send("/social/membercores/end", fZ);
        return "ended" === QZ.outcome && this.refresh(), QZ
      }
      async endLockNow(ZZ) {
        const fZ = {
          delegationId: ZZ
        };
        await this.send("/social/membercores/end-lock-now", fZ), this.refresh()
      }
      async send(ZZ, fZ) {
        return await GZ.c.makeSocialApiRequest(ZZ, await rZ.userContextManager.getCurrentUserContext(), fZ, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const gZ = new NZ;

    function IZ() {
      const {
        userContext: ZZ
      } = (0, yZ.d)();
      (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
      const fZ = (0, sZ.i)(gZ, !0);
      return fZ.accountId === ZZ.whamm ? fZ : {
        ...fZ,
        data: null
      }
    }

    function CZ(ZZ, fZ) {
      return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
    }
  },
  10492: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      f: () => NZ,
      h: () => pZ,
      j: () => gZ,
      m: () => yZ,
      n: () => GZ
    });
    var aZ = QZ(2780),
      sZ = QZ(10501);

    function GZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
    }

    function pZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = (0, aZ.K)(ZZ.productId);
        return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
          cores: fZ,
          pkg: ZZ
        }]
      })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
    }
    const yZ = {
      entitlementId: aZ.E,
      placementId: aZ.O
    };

    function rZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = (0, aZ.K)(ZZ);
        return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
      }))
    }

    function NZ(ZZ, fZ) {
      return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
    }

    function gZ(ZZ, fZ, QZ) {
      if (null === ZZ) return new Map;
      let aZ = [];
      return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
        let {
          delegationId: QZ
        } = fZ;
        return [QZ, ZZ.date.at]
      })))
    }
  },
  10503: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      f: () => KZ,
      g: () => CZ
    });
    var aZ = QZ(74),
      sZ = QZ(2780),
      GZ = QZ(5502),
      pZ = QZ(2737),
      yZ = QZ(10487),
      rZ = QZ(10492),
      NZ = QZ(5742);

    function gZ(ZZ) {
      return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
    }

    function IZ(ZZ) {
      return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
    }

    function CZ(ZZ) {
      let {
        subscription: fZ,
        reload: QZ
      } = ZZ;
      const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
      return null === fZ || 0 === aZ.length ? null : {
        subscription: fZ,
        levels: aZ,
        reload: QZ
      }
    }

    function KZ(ZZ) {
      let {
        subscription: fZ
      } = ZZ;
      const QZ = gZ(fZ),
        aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
        GZ = QZ ? fZ.info.pendingProductId : null,
        pZ = null === GZ ? null : (0, sZ.K)(GZ);
      return null === fZ || 0 === aZ.length && null === pZ ? null : {
        subscription: fZ,
        levels: aZ,
        movingTo: pZ
      }
    }
    const vZ = {
      placementId: sZ.O,
      plan: {
        item: sZ.O
      },
      loadPreview: null
    };

    function uZ(ZZ) {
      let {
        inPopup: fZ = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const QZ = (0, pZ.useMemberCorePlansSold)(),
        {
          offer: gZ,
          purchaseUnderWay: IZ,
          notice: CZ,
          subscribeHeld: KZ,
          mountedRef: uZ,
          checkOut: qZ,
          retry: zZ
        } = (0, NZ.g)(vZ, ZZ),
        [hZ, oZ] = (0, aZ.useState)(!1);
      let nZ = null;
      async function JZ(ZZ) {
        if (!(0, GZ.d)() || fZ) return !0;
        oZ(!0);
        const QZ = await (0, GZ.f)((0, sZ.G)(ZZ.cores), ZZ.pkg);
        return uZ.current && oZ(!1), QZ && uZ.current
      }
      return QZ && "unavailable" !== (null === gZ || void 0 === gZ ? void 0 : gZ.kind) ? "loaded" === (null === gZ || void 0 === gZ ? void 0 : gZ.kind) && (nZ = (0, rZ.h)(gZ.packages)) : nZ = [], {
        plans: nZ,
        loadFailed: QZ && "loadFailed" === (null === gZ || void 0 === gZ ? void 0 : gZ.kind),
        retry: zZ,
        purchaseUnderWay: IZ || hZ,
        subscribeHeld: KZ,
        notice: CZ,
        subscribePlan: async function(ZZ, fZ) {
          if (!await JZ(ZZ)) return null;
          const QZ = await qZ(ZZ.pkg, fZ);
          return "completed" === (null === QZ || void 0 === QZ ? void 0 : QZ.kind) && yZ.c.refresh(), QZ
        },
        changePlan: async function(ZZ, fZ, QZ) {
          if (!await JZ(fZ)) return null;
          const aZ = await qZ(fZ.pkg, QZ, ZZ.subscription.key);
          return "completed" === (null === aZ || void 0 === aZ ? void 0 : aZ.kind) && (yZ.c.refresh(), uZ.current && ZZ.reload()), aZ
        }
      }
    }
  },
  10508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ,
      e: () => hZ
    });
    var aZ = QZ(74),
      sZ = QZ(5159),
      GZ = QZ(5154),
      pZ = QZ(155),
      yZ = QZ(1422),
      rZ = QZ(2143),
      NZ = QZ(2737),
      gZ = QZ(5219),
      IZ = QZ(5551),
      CZ = QZ(5557),
      KZ = QZ(5528),
      vZ = QZ(5137),
      uZ = QZ(5141);

    function qZ(ZZ, fZ) {
      let {
        customerInfo: QZ
      } = ZZ;
      const aZ = (0, pZ.e)(QZ.entitlements, fZ);
      if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
        let [, fZ] = ZZ;
        return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
      }))
    }

    function zZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
    }

    function hZ(ZZ, fZ) {
      var QZ;
      const {
        userContext: sZ
      } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
      JZ.current = ZZ;
      const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
      (0, aZ.useEffect)((() => {
        if (!oZ) return;
        let ZZ = !1;
        const fZ = () => {
          (async function(ZZ) {
            var fZ, QZ;
            const [aZ, sZ] = await Promise.all([(0, uZ.getBillingClient)().getSubscriptions(), null === ZZ ? [] : (0, vZ.g)(ZZ.placementId)]), GZ = void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.renewalPlacementIdOf) ? void 0 : qZ(aZ, ZZ.entitlementId), pZ = void 0 === GZ ? null : null !== (fZ = null === ZZ || void 0 === ZZ || null === (QZ = ZZ.renewalPlacementIdOf) || void 0 === QZ ? void 0 : QZ.call(ZZ, zZ(GZ[1]))) && void 0 !== fZ ? fZ : null;
            return [aZ, null === pZ ? sZ : await (0, vZ.g)(pZ)]
          })(JZ.current).then((fZ => {
            let [QZ, aZ] = fZ;
            ZZ || (bZ({
              for: sZ,
              answer: QZ,
              packages: aZ
            }), WZ(!1))
          }), (fZ => {
            console.error("Billing: loading the player's subscriptions failed:", fZ), ZZ || WZ(!0)
          }))
        };
        fZ();
        const QZ = rZ.e.addRefetchListener("billing", fZ);
        return () => {
          ZZ = !0, QZ()
        }
      }), [oZ, sZ, nZ, XZ]);
      const EZ = oZ && null !== ZZ && null !== cZ && cZ.for === sZ,
        tZ = EZ ? function(ZZ, fZ, QZ, aZ) {
          var sZ, yZ;
          const rZ = (0, KZ.b)(ZZ.customerInfo, fZ, aZ),
            gZ = null === rZ ? void 0 : qZ(ZZ, fZ);
          if (null === rZ || void 0 === gZ) return null;
          const [CZ, vZ] = gZ, uZ = (0, NZ.getBillingStore)(), hZ = (0, NZ.getBillingSurface)(), oZ = zZ(vZ), nZ = vZ.store === uZ && null !== (sZ = QZ.find((ZZ => ZZ.productId === oZ))) && void 0 !== sZ ? sZ : null;
          return {
            key: CZ,
            info: vZ,
            actions: (0, IZ.n)(null !== (yZ = (0, pZ.e)(ZZ.actions, CZ)) && void 0 !== yZ ? yZ : GZ.u, vZ, hZ),
            date: rZ,
            pkg: nZ,
            storePage: (0, IZ.g)(vZ, hZ)
          }
        }(cZ.answer, ZZ.entitlementId, cZ.packages, Date.now()) : null;
      const iZ = oZ && null !== ZZ && AZ;
      return {
        subscription: tZ,
        loaded: EZ,
        loading: oZ && null !== ZZ && !EZ && !iZ,
        loadFailed: iZ,
        busy: SZ,
        errorKey: eZ,
        change: async function(ZZ, fZ) {
          if (null === tZ || SZ || (0, CZ.e)(sZ)) return !1;
          if (void 0 !== fZ && !await fZ()) return !1;
          LZ(!0), MZ(null);
          try {
            const fZ = await
            function(ZZ, fZ) {
              const QZ = (0, uZ.getBillingClient)();
              switch (fZ) {
                case "cancel":
                  return QZ.cancelSubscription(ZZ);
                case "resume":
                  return QZ.resumeSubscription(ZZ);
                default:
                  return QZ.changeSubscriptionAtRenewal(ZZ, fZ.changeAtRenewalTo)
              }
            }(tZ.key, ZZ);
            return bZ((ZZ => null === ZZ ? null : {
              ...ZZ,
              for: sZ,
              answer: fZ
            })), (0, gZ.h)(), !1
          } catch (QZ) {
            return (0, CZ.k)(QZ, MZ), !0
          } finally {
            LZ(!1)
          }
        },
        openManagePage: async function() {
          if (null !== tZ && !SZ && !(0, CZ.e)(sZ)) {
            LZ(!0), MZ(null);
            try {
              await (0, CZ.h)(tZ.key)
            } catch (ZZ) {
              (0, CZ.k)(ZZ, MZ)
            } finally {
              LZ(!1)
            }
          }
        },
        reload: function() {
          WZ(!1), dZ((ZZ => ZZ + 1))
        }
      }
    }
  },
  10258: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      let fZ = GZ[ZZ];
      const QZ = ZZ.split(" ");
      if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
        const ZZ = QZ.join(" "),
          aZ = sZ[ZZ];
        aZ && (fZ = aZ)
      }
      return fZ
    }
    QZ.d(fZ, {
      e: () => GZ,
      i: () => aZ
    });
    const sZ = {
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
      GZ = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
  10249: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qZ,
      i: () => zZ,
      l: () => vZ,
      m: () => IZ,
      q: () => CZ
    });
    var aZ = QZ(10251),
      sZ = QZ(10260),
      GZ = QZ(10258),
      pZ = QZ(155);
    const yZ = new Set(["Air", "Unloaded", "temp"]),
      rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      NZ = new Set(aZ.h);

    function gZ(ZZ) {
      var fZ;
      return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
    }

    function IZ(ZZ) {
      return NZ.has(ZZ)
    }

    function CZ(ZZ) {
      return gZ(ZZ) || IZ(ZZ)
    }
    const KZ = ["SuperGem", "MemberCore"];

    function vZ(ZZ) {
      return KZ.includes(ZZ)
    }
    let uZ = null;

    function qZ() {
      return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
    }

    function zZ(ZZ) {
      var fZ, QZ;
      return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
    }
  },
  10501: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      let QZ = function(ZZ) {
        let fZ = 0;
        for (const {
            cores: QZ
          }
          of ZZ) fZ += QZ;
        return fZ
      }(ZZ);
      const aZ = [],
        sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
      for (const GZ of sZ) {
        if (QZ <= fZ) break;
        aZ.push(GZ), QZ -= GZ.cores
      }
      return aZ
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  },
  10251: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      h: () => sZ
    });
    const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);