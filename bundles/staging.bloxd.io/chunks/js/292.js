export const id = 292;
export const ids = [292];
export const modules = {
  43714: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => zp
    });
    aU(43717);
    var EU = aU(2185),
      cU = aU(1609),
      XU = aU(5414),
      dU = aU(6948),
      HU = aU(8047),
      sU = aU(2071),
      hU = aU(40449),
      DU = aU(1651),
      vU = (aU(5949), aU(76)),
      AU = aU(1423),
      nU = aU.n(AU),
      MU = aU(5955),
      KU = aU(5962),
      VU = aU(2018),
      bU = aU(7609),
      CU = aU(1702),
      rU = aU(89),
      TU = aU(1901),
      fU = aU(2016),
      WU = aU(1455);

    function qU(UU) {
      let {
        close: pU,
        children: aU
      } = UU;
      return (0, rU.createPortal)((0, WU.jsx)(TU.b, {
        close: pU,
        body: aU
      }), (0, fU.d)())
    }

    function lU(UU) {
      let {
        title: pU,
        close: aU,
        onContinue: EU
      } = UU;
      const {
        t: XU
      } = (0, cU.J)(), [dU, HU] = (0, vU.useState)(!1);
      return (0, WU.jsx)(qU, {
        close: aU,
        children: (0, WU.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, WU.jsx)(CU.c, {
            children: pU
          }), (0, WU.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, WU.jsx)(bU.b, {
              checked: dU,
              onChange: UU => {
                HU(UU.target.checked)
              }
            }), XU("giftCard:consent")]
          }), (0, WU.jsx)(VU.j, {
            className: "GiftCardCheckoutContinue",
            disabled: !dU,
            onClick: EU,
            children: XU("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var RU = aU(40178),
      FU = aU(40578),
      PU = aU(2380),
      IU = aU(6170),
      ZU = aU(2370),
      xU = aU(40545);
    const zU = 40,
      BU = 200,
      uU = "GiftCardPrinting";

    function YU(UU) {
      let {
        card: pU,
        to: aU,
        from: EU,
        message: XU
      } = UU;
      const {
        t: dU
      } = (0, cU.J)();
      return (0, WU.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, WU.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== aU && (0, WU.jsx)("div", {
          children: dU("giftCard:printCardTo", {
            name: aU
          })
        }), (0, WU.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: dU("giftCard:codeGems", {
            gems: pU.gems.toLocaleString()
          })
        }), "" !== XU && (0, WU.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: XU
        }), "" !== EU && (0, WU.jsx)("div", {
          children: dU("giftCard:printCardFrom", {
            name: EU
          })
        }), (0, WU.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, RU.e)(pU.code)
        }), (0, WU.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: dU("giftCard:printCardRedeem")
        })]
      })
    }

    function NU(UU) {
      var pU;
      let {
        cards: aU
      } = UU;
      const {
        t: EU
      } = (0, cU.J)(), [XU, dU] = (0, vU.useState)(aU[0].code), [HU, sU] = (0, vU.useState)(""), [hU, DU] = (0, vU.useState)(""), [AU, nU] = (0, vU.useState)(""), MU = null !== (pU = aU.find((UU => UU.code === XU))) && void 0 !== pU ? pU : aU[0];
      (0, xU.b)(uU, !0);
      const KU = UU => `${EU("giftCard:codeGems",{gems:UU.gems.toLocaleString()})} \xb7 ${(0,RU.e)(UU.code)}`,
        bU = {
          card: MU,
          to: HU,
          from: hU,
          message: AU
        };
      return (0, WU.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, WU.jsx)("h2", {
          children: EU("giftCard:printTitle")
        }), (0, WU.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [aU.length > 1 && (0, WU.jsx)(IU.d, {
            options: aU.map((UU => ({
              value: UU.code,
              label: KU(UU)
            }))),
            value: MU.code,
            onChange: UU => {
              dU(UU.value)
            },
            keyboard: !0,
            ariaLabel: `${EU("giftCard:printPick")}: ${KU(MU)}`
          }), (0, WU.jsx)(ZU.e, {
            placeholderText: EU("giftCard:printTo"),
            ariaLabel: EU("giftCard:printTo"),
            maxLength: zU,
            onValueChange: sU
          }), (0, WU.jsx)(ZU.e, {
            placeholderText: EU("giftCard:printFrom"),
            ariaLabel: EU("giftCard:printFrom"),
            maxLength: zU,
            onValueChange: DU
          }), (0, WU.jsx)(ZU.e, {
            placeholderText: EU("giftCard:printMessage"),
            ariaLabel: EU("giftCard:printMessage"),
            maxLength: BU,
            useTextarea: !0,
            onValueChange: nU
          })]
        }), (0, WU.jsx)(YU, {
          ...bU
        }), (0, WU.jsx)(PU.b, {
          className: "GiftCardPrintRoot",
          children: (0, WU.jsx)(YU, {
            ...bU
          })
        }), (0, WU.jsx)(VU.j, {
          onClick: () => {
            window.print()
          },
          children: EU("giftCard:print")
        })]
      })
    }
    var LU = aU(40174),
      GU = aU(40166),
      SU = aU(1577),
      iU = aU(1484);
    async function jU() {
      return (await (0, iU.postJsonWithMetricsCookiesAndJsonResponse)(`${SU.clientSideServerUrls.indexUrl}${GU.e}`, {}, {
        retries: 1
      })).cards
    }
    const eU = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      QU = [3e3, 6e3, 12e3, 24e3];

    function tU(UU, pU) {
      const aU = pU.filter((pU => void 0 !== pU.intentId && UU.includes(pU.intentId))),
        EU = new Set(aU.map((UU => UU.intentId)));
      return {
        bought: aU,
        unlisted: UU.filter((UU => !EU.has(UU)))
      }
    }

    function JU(UU) {
      let {
        card: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), EU = pU.gems.toLocaleString();
      return (0, WU.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, WU.jsx)("span", {
          className: "SmallTextBold",
          children: aU("giftCard:codeGems", {
            gems: EU
          })
        }), "active" === pU.status ? (0, WU.jsx)(FU.c, {
          text: (0, RU.e)(pU.code)
        }) : (0, WU.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: aU(eU[pU.status])
        }), "active" === pU.status && pU.redeemableAt > Date.now() && (0, WU.jsx)("span", {
          className: "GiftCardCodeWait",
          children: aU("giftCard:redeemableFrom", {
            time: (0, LU.f)(pU.redeemableAt)
          })
        })]
      })
    }

    function yU(UU) {
      let {
        intentIds: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), [EU, XU] = (0, vU.useState)(null), [dU, HU] = (0, vU.useState)(!1), [sU, hU] = (0, vU.useState)(!0), [DU, AU] = (0, vU.useState)(0), [nU, MU] = (0, vU.useState)(pU);
      nU !== pU && (MU(pU), AU(0)), (0, vU.useEffect)((() => {
        let UU, aU = !1;
        hU(!0);
        const EU = pU => {
          hU(!1);
          const aU = QU[DU];
          pU || void 0 === aU || (UU = setTimeout((() => {
            AU(DU + 1)
          }), aU))
        };
        return jU().then((UU => {
          aU || (XU(UU), HU(!1), EU(0 === tU(pU, UU).unlisted.length))
        }), (UU => {
          console.warn("Gift cards: loading the codes bought failed:", UU), aU || (HU(!0), EU(!1))
        })), () => {
          aU = !0, clearTimeout(UU)
        }
      }), [DU, pU]);
      const {
        bought: bU,
        unlisted: CU
      } = tU(pU, null !== EU && void 0 !== EU ? EU : []), rU = bU.filter((UU => "active" === UU.status)).sort(((UU, pU) => pU.purchasedAt - UU.purchasedAt)), TU = (dU ? pU : null === EU ? [] : CU).at(-1);
      return (0, WU.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, WU.jsx)("h2", {
          children: aU("giftCard:codesTitle")
        }), rU.length > 0 && (0, WU.jsx)("p", {
          className: "GiftCardCodesLead",
          children: aU("giftCard:codesLead")
        }), void 0 !== TU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(KU.c, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, WU.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, WU.jsx)("span", {
              className: "SmallTextBold",
              children: aU("giftCard:orderReference")
            }), (0, WU.jsx)(FU.c, {
              text: TU
            })]
          }), (0, WU.jsx)(VU.c, {
            loading: sU,
            onClick: () => {
              AU(DU + 1)
            },
            children: aU("giftCard:checkAgain")
          })]
        }), bU.length > 0 && (0, WU.jsx)("ul", {
          className: "GiftCardCodeList",
          children: bU.map((UU => (0, WU.jsx)(JU, {
            card: UU
          }, UU.code)))
        }), rU.length > 0 && (0, WU.jsx)(NU, {
          cards: rU
        })]
      })
    }
    var kU = aU(40451),
      oU = aU(2180),
      gU = aU(2896),
      mU = aU(4144),
      wU = aU(5669),
      OU = aU(5660),
      Up = aU(5676),
      pp = aU(5941);
    const ap = 15e3,
      Ep = new Map(oU.d.map((UU => {
        const pU = gU.o.findIndex((pU => {
          let {
            usdPrice: aU,
            amount: EU
          } = pU;
          return aU === UU.usdPrice && EU === UU.gems
        }));
        return -1 === pU && console.error(`Gift card ${UU.sku} matches no Store bundle, so draws the smallest's tile`), [UU.sku, Math.max(0, pU)]
      })));
    let cp = null;
    async function Xp() {
      var UU;
      await iU.userContextManager.getCurrentUserContext().catch((() => {}));
      const {
        offering: pU
      } = await (0, Up.getBillingClient)().getOfferings(oU.e);
      return {
        packages: new Map((null !== (UU = null === pU || void 0 === pU ? void 0 : pU.packages) && void 0 !== UU ? UU : []).filter(OU.d).map((UU => [UU.productId, UU]))),
        waiverRequired: (0, GU.m)(null === pU || void 0 === pU ? void 0 : pU.hostDetails)
      }
    }

    function dp(UU, pU, aU, EU) {
      var cU;
      return {
        definition: UU,
        tier: null !== (cU = Ep.get(UU.sku)) && void 0 !== cU ? cU : 0,
        bonusPercent: (0, mU.b)({
          usdPrice: UU.usdPrice,
          amount: UU.gems
        }, EU),
        package: pU,
        price: aU
      }
    }

    function Hp() {
      var UU, pU, aU;
      const EU = null !== (UU = (0, wU.h)().hidden) && void 0 !== UU && UU,
        [cU, XU] = (0, vU.useState)(null),
        [dU, HU] = (0, vU.useState)(!0),
        [sU, hU] = (0, vU.useState)(0);
      (0, vU.useEffect)((() => {
        let UU, pU = !1;
        return (cp ??= Xp().catch((UU => {
          throw cp = null, UU
        })), cp).then((UU => {
          pU || (XU(UU), HU(!1))
        }), (aU => {
          console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", aU), pU || (HU(!1), UU = setTimeout((() => {
            hU((UU => UU + 1))
          }), ap))
        })), () => {
          pU = !0, clearTimeout(UU)
        }
      }), [sU]);
      const DU = null !== (pU = null === cU || void 0 === cU ? void 0 : cU.packages) && void 0 !== pU ? pU : null,
        AU = null !== DU && DU.size > 0;
      let nU;
      return nU = AU ? oU.d.flatMap((UU => {
        const pU = DU.get(UU.sku);
        return pU ? [dp(UU, pU, (0, pp.f)(pU), EU)] : []
      })) : oU.d.map((UU => dp(UU, null, dU ? null : (0, pp.j)(UU.usdPrice, "USD"), EU))), {
        onSale: AU,
        cards: nU,
        waiverRequired: null === (aU = null === cU || void 0 === cU ? void 0 : cU.waiverRequired) || void 0 === aU || aU
      }
    }
    var sp = aU(5641),
      hp = aU(153);
    const Dp = {
      day: hp.h,
      week: 7 * hp.h
    };
    hp.i;

    function vp(UU, pU) {
      const aU = Dp[UU];
      return (Math.floor(pU / aU) + 1) * aU
    }
    var Ap = aU(5808),
      np = aU(5761),
      Mp = aU(5825),
      Kp = aU(31),
      Vp = aU(1628);
    async function bp(UU, pU, aU, EU) {
      try {
        const {
          intentId: cU
        } = await UU.purchasePackage(pU, {
          hostInput: {
            source: "giftCardPage",
            ...aU ? GU.k : {}
          },
          language: Vp.f.get().getCurrentLanguageCode(),
          onConfirmingPayment: EU
        });
        return {
          kind: "completed",
          intentId: cU
        }
      } catch (cU) {
        return (0, np.k)(cU, null)
      }
    }
    const Cp = 6e5;
    let rp = !1;

    function Tp(UU) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: UU
        }
      }
    }

    function fp(UU) {
      const pU = (0, sp.e)(UU);
      if (void 0 === pU) return null;
      const {
        window: aU,
        openCheckouts: EU
      } = pU;
      return EU ? {
        kind: "error",
        key: "giftCard:capOpenCheckouts"
      } : {
        kind: "error",
        key: "giftCard:capReached",
        values: {
          time: (0, LU.f)(vp(aU, Date.now()))
        }
      }
    }

    function Wp() {
      const UU = (0, Mp.b)(),
        [pU, aU] = (0, vU.useState)(null),
        [EU, cU] = (0, vU.useState)([]),
        [XU, dU] = (0, vU.useState)((() => rp)),
        [HU] = (0, vU.useState)((() => new Ap.c(Up.getBillingClient, Up.addPurchaseRecordOrTimerListener))),
        sU = (0, vU.useRef)(new Set),
        hU = (0, vU.useRef)(!1);

      function DU(UU) {
        cU((pU => pU.includes(UU) ? pU : [...pU, UU]))
      }(0, vU.useEffect)((() => {
        hU.current = !0;
        const UU = HU.listen(),
          pU = sU.current;
        return () => {
          hU.current = !1, UU();
          for (const UU of pU) clearTimeout(UU);
          pU.clear()
        }
      }), [HU]);
      const AU = void 0 !== (null === pU || void 0 === pU ? void 0 : pU.pendingIntentId);
      return {
        buyHeld: UU || AU,
        notice: pU,
        boughtIntentIds: EU,
        waiverRefused: XU,
        buy: async function(UU, pU) {
          aU(null), Kp.n.Ov("purchaseStarted", {
            product: UU.productId
          });
          const EU = await bp((0, Up.getBillingClient)(), UU, pU, (() => {
            aU(np.d)
          }));
          switch (Kp.n.Ov("purchaseEnded", {
              outcome: EU.kind
            }), aU((0, np.o)(EU, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: np.b
              }
            })), EU.kind) {
            case "completed":
              DU(EU.intentId);
              break;
            case "loginRequired":
              aU({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: UU
              } = EU, pU = "pending" === EU.kind;
              if (HU.follow(UU, (() => {
                  aU((0, np.z)(UU, null)), DU(UU)
                }), (() => {
                  pU && aU((0, np.z)(UU, Tp(UU)))
                })), pU && hU.current) {
                const pU = setTimeout((() => {
                  sU.current.delete(pU), aU((0, np.z)(UU, Tp(UU)))
                }), Cp);
                sU.current.add(pU)
              }
              break
            }
            case "failed": {
              if (EU.errorKey === sp.h.giftCardWaiverRequired) return rp = !0, dU(!0), aU(null), !0;
              const UU = fp(EU.errorKey);
              null !== UU && aU(UU);
              break
            }
          }
          return !1
        }
      }
    }

    function qp(UU) {
      const pU = Math.max(1, UU);
      return {
        "--gift-card-columns": pU,
        "--gift-card-phone-columns": 4 === pU ? 2 : pU
      }
    }

    function lp() {
      const {
        t: UU
      } = (0, cU.J)(), {
        onSale: pU,
        cards: aU,
        waiverRequired: EU
      } = Hp(), {
        buyHeld: XU,
        notice: dU,
        boughtIntentIds: HU,
        waiverRefused: sU,
        buy: hU
      } = Wp(), DU = EU || sU, [AU, bU] = (0, vU.useState)(null);
      if (HU.length > 0) return (0, WU.jsx)(yU, {
        intentIds: HU
      });
      const CU = UU => {
        DU ? bU(UU) : hU(UU.pkg, !1).then((pU => {
          pU && bU(UU)
        }))
      };
      return (0, WU.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!pU && (0, WU.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: UU("giftCard:comingSoon")
        }), (0, WU.jsx)(KU.c, {
          notice: dU,
          className: "SmallTextBold"
        }), (0, WU.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: qp(aU.length),
          children: aU.map((pU => {
            var aU, EU;
            const cU = pU.definition.gems.toLocaleString(),
              dU = pU.package,
              HU = UU("giftCard:buyLabel", {
                amount: cU,
                price: null !== (aU = pU.price) && void 0 !== aU ? aU : "\u2026"
              }),
              sU = null === dU || XU ? void 0 : () => {
                CU({
                  pkg: dU,
                  title: HU
                })
              };
            return (0, WU.jsx)(MU.b, {
              bundle: {
                tier: pU.tier,
                amount: pU.definition.gems
              },
              bonusPercent: pU.bonusPercent,
              artUrl: (0, kU.e)(pU.definition.gems),
              className: nU()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== sU
              }),
              onClick: sU,
              children: (0, WU.jsx)(VU.j, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === dU,
                loading: XU,
                ariaLabel: HU,
                onClick: UU => {
                  UU.stopPropagation(), null === sU || void 0 === sU || sU()
                },
                children: null !== (EU = pU.price) && void 0 !== EU ? EU : (0, WU.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, pU.definition.sku)
          }))
        }), null !== AU && (0, WU.jsx)(lU, {
          title: AU.title,
          close: () => {
            bU(null)
          },
          onContinue: () => {
            bU(null), hU(AU.pkg, !0)
          }
        }, AU.pkg.productId)]
      })
    }
    var Rp = aU(5026),
      Fp = aU(3166);
    const Pp = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Ip() {
      const {
        t: UU
      } = (0, cU.J)(), [pU, aU] = (0, vU.useState)(!1);
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)(Fp.d, {
          onClick: () => {
            aU(!0)
          },
          children: UU("giftCard:termsTitle")
        }), pU && (0, WU.jsx)(qU, {
          close: () => {
            aU(!1)
          },
          children: (0, WU.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, WU.jsx)(CU.c, {
              children: UU("giftCard:termsTitle")
            }), (0, WU.jsx)("ul", {
              children: Pp.map((pU => (0, WU.jsx)("li", {
                children: UU(pU)
              }, pU)))
            })]
          })
        })]
      })
    }
    const Zp = ["giftCard:what1", "giftCard:what2"],
      xp = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function zp() {
      const {
        t: UU
      } = (0, cU.J)();
      return (0, Rp.o)() ? (0, WU.jsxs)(HU.h, {
        children: [(0, WU.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, WU.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, WU.jsx)("h1", {
              className: "FullyFancyText",
              children: UU("giftCard:heading")
            }), (0, WU.jsx)("p", {
              className: "SmallTextBold",
              children: UU("giftCard:subline")
            })]
          }), (0, WU.jsx)(lp, {}), (0, WU.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, WU.jsxs)("section", {
              children: [(0, WU.jsx)(hU.c, {
                title: UU("giftCard:whatTitle")
              }), (0, WU.jsx)("p", {
                className: "GiftCardPageLead",
                children: UU("giftCard:whatLead")
              }), (0, WU.jsxs)("ul", {
                children: [Zp.map((pU => (0, WU.jsx)("li", {
                  children: UU(pU)
                }, pU))), (0, WU.jsx)(Bp, {})]
              })]
            }), (0, WU.jsxs)("section", {
              children: [(0, WU.jsx)(hU.c, {
                title: UU("giftCard:redeemTitle")
              }), (0, WU.jsx)("ol", {
                children: xp.map((pU => (0, WU.jsx)("li", {
                  children: UU(pU)
                }, pU)))
              }), (0, WU.jsx)(sU.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: EU.l,
                children: UU("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, WU.jsxs)("section", {
            children: [(0, WU.jsx)(hU.c, {
              title: UU("giftCard:missingCodeTitle")
            }), (0, WU.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: UU("giftCard:missingCodeText")
            })]
          }), (0, WU.jsxs)(DU.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, WU.jsx)("h2", {
              children: UU("giftCard:scamTitle")
            }), (0, WU.jsx)("p", {
              children: UU("giftCard:scamText")
            })]
          }), (0, WU.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, WU.jsx)(Ip, {}), (0, WU.jsx)(sU.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: UU("homePage:termsOfService")
            }), (0, WU.jsx)(sU.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: UU("homePage:privacyPolicy")
            })]
          })]
        }), (0, WU.jsx)(dU.d, {})]
      }) : (0, WU.jsx)(HU.h, {
        children: (0, WU.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, WU.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, WU.jsx)("h1", {
              className: "FullyFancyText",
              children: UU("giftCard:heading")
            }), (0, WU.jsx)("p", {
              className: "SmallTextBold",
              children: UU("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function Bp() {
      const {
        t: UU
      } = (0, cU.J)();
      return null === (0, XU.d)() ? null : (0, WU.jsx)("li", {
        children: UU("giftCard:what3")
      })
    }
  },
  40451: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => DU
    });
    const EU = aU.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      cU = aU.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      XU = aU.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      dU = aU.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      HU = aU.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      sU = new Map([
        [2100, EU],
        [5250, XU],
        [11e3, dU],
        [22e3, HU]
      ]);

    function hU(UU) {
      return sU.get(UU)
    }
    const DU = cU
  },
  40174: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => cU,
      h: () => HU
    });
    var EU = aU(40166);

    function cU(UU) {
      return new Date(UU).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function XU(UU) {
      const pU = new Date(UU);
      return pU.toDateString() === (new Date).toDateString() ? pU.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : cU(UU)
    }

    function dU(UU, pU) {
      switch (pU.reason) {
        case "notYetRedeemable":
          return UU("giftCardRedeem:notYetRedeemable", {
            time: cU(pU.redeemableAt)
          });
        case "verifyHuman":
          return UU("accountRecovery:verifyHuman");
        case "tooFast":
          return UU(EU.j);
        case "rateLimited":
        case "dailyLimit":
          return UU(`giftCardRedeem:${pU.reason}`, {
            time: XU(pU.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return UU(`giftCardRedeem:${pU.reason}`)
      }
    }

    function HU(UU) {
      return "invalid" === UU.reason || "notYetRedeemable" === UU.reason
    }
  },
  40449: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    var EU = aU(1455);

    function cU(UU) {
      let {
        title: pU
      } = UU;
      return (0, EU.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, EU.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: pU
        })
      })
    }
  },
  40578: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU
    });
    var EU = aU(5157),
      cU = aU(1609),
      XU = aU(5155),
      dU = aU(2018),
      HU = aU(1455);

    function sU(UU) {
      let {
        text: pU,
        shareLabel: aU
      } = UU;
      const {
        t: sU
      } = (0, cU.J)(), [hU, DU] = (0, XU.l)(), vU = void 0 !== aU && (0, XU.f)();
      return (0, HU.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, HU.jsx)("div", {
          className: "CopyTextRowText",
          children: pU
        }), (0, HU.jsx)(dU.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            vU ? (0, XU.j)(pU, {
              useShareSheet: !0,
              onOutcome: UU => {
                "copied" === UU && DU()
              }
            }) : (0, EU.h)(pU).then(DU, (UU => {
              console.error("Failed to copy text:", UU)
            }))
          },
          disabled: hU,
          children: hU ? sU("general:copied") : vU ? aU : sU("general:copy")
        })]
      })
    }
  },
  40545: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU, pU) {
      (0, EU.useLayoutEffect)((() => {
        if (!pU) return;
        const aU = document.documentElement.classList;
        return aU.add(UU), () => {
          aU.remove(UU)
        }
      }), [UU, pU])
    }
  },
  40166: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      i: () => EU,
      j: () => XU,
      k: () => HU,
      m: () => dU
    });
    const EU = "/index/gift-cards/redeem",
      cU = "/index/gift-cards/purchased",
      XU = "giftCardRedeem:tooFast";

    function dU(UU) {
      return "notRequired" !== (null === UU || void 0 === UU ? void 0 : UU.cancellationWaiver)
    }
    const HU = {
      cancellationWaiver: "1"
    }
  },
  40178: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => HU,
      h: () => dU
    });
    const EU = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      cU = 16,
      XU = 4;

    function dU(UU) {
      const pU = UU.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (pU.length !== cU) return null;
      for (const aU of pU)
        if (!EU.includes(aU)) return null;
      return pU
    }

    function HU(UU) {
      const pU = [];
      for (let aU = 0; aU < UU.length; aU += XU) pU.push(UU.slice(aU, aU + XU));
      return pU.join("-")
    }
  },
  43717: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);