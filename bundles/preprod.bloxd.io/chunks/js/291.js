export const id = 291;
export const ids = [291];
export const modules = {
  43147: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => rx
    });
    Qm(43151);
    var am = Qm(2109),
      Xm = Qm(1469),
      Om = Qm(5364),
      nm = Qm(6794),
      gm = Qm(7894),
      Ym = Qm(2007),
      cm = Qm(39849),
      Km = Qm(1523),
      ym = (Qm(5877), Qm(54)),
      em = Qm(1349),
      Fm = Qm.n(em),
      bm = Qm(5891),
      Vm = Qm(5899),
      Dm = Qm(1934),
      um = Qm(7469),
      Pm = Qm(1577),
      tm = Qm(63),
      Jm = Qm(1807),
      Am = Qm(1929),
      Zm = Qm(1375);

    function km(mm) {
      let {
        close: xm,
        children: Qm
      } = mm;
      return (0, tm.createPortal)((0, Zm.jsx)(Jm.b, {
        close: xm,
        body: Qm
      }), (0, Am.g)())
    }

    function om(mm) {
      let {
        title: xm,
        close: Qm,
        onContinue: am
      } = mm;
      const {
        t: Om
      } = (0, Xm.A)(), [nm, gm] = (0, ym.useState)(!1);
      return (0, Zm.jsx)(km, {
        close: Qm,
        children: (0, Zm.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Zm.jsx)(Pm.c, {
            children: xm
          }), (0, Zm.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Zm.jsx)(um.c, {
              checked: nm,
              onChange: mm => {
                gm(mm.target.checked)
              }
            }), Om("giftCard:consent")]
          }), (0, Zm.jsx)(Dm.l, {
            className: "GiftCardCheckoutContinue",
            disabled: !nm,
            onClick: am,
            children: Om("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var Sm = Qm(39605),
      Tm = Qm(39980),
      rm = Qm(2333),
      dm = Qm(6111),
      sm = Qm(2307),
      Gm = Qm(39955);
    const fm = 40,
      hm = 200,
      Um = "GiftCardPrinting";

    function Nm(mm) {
      let {
        card: xm,
        to: Qm,
        from: am,
        message: Om
      } = mm;
      const {
        t: nm
      } = (0, Xm.A)();
      return (0, Zm.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Zm.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Qm && (0, Zm.jsx)("div", {
          children: nm("giftCard:printCardTo", {
            name: Qm
          })
        }), (0, Zm.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: nm("giftCard:codeGems", {
            gems: xm.gems.toLocaleString()
          })
        }), "" !== Om && (0, Zm.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: Om
        }), "" !== am && (0, Zm.jsx)("div", {
          children: nm("giftCard:printCardFrom", {
            name: am
          })
        }), (0, Zm.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, Sm.f)(xm.code)
        }), (0, Zm.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: nm("giftCard:printCardRedeem")
        })]
      })
    }

    function wm(mm) {
      var xm;
      let {
        cards: Qm
      } = mm;
      const {
        t: am
      } = (0, Xm.A)(), [Om, nm] = (0, ym.useState)(Qm[0].code), [gm, Ym] = (0, ym.useState)(""), [cm, Km] = (0, ym.useState)(""), [em, Fm] = (0, ym.useState)(""), bm = null !== (xm = Qm.find((mm => mm.code === Om))) && void 0 !== xm ? xm : Qm[0];
      (0, Gm.b)(Um, !0);
      const Vm = mm => `${am("giftCard:codeGems",{gems:mm.gems.toLocaleString()})} \xb7 ${(0,Sm.f)(mm.code)}`,
        um = {
          card: bm,
          to: gm,
          from: cm,
          message: em
        };
      return (0, Zm.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Zm.jsx)("h2", {
          children: am("giftCard:printTitle")
        }), (0, Zm.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Qm.length > 1 && (0, Zm.jsx)(dm.c, {
            options: Qm.map((mm => ({
              value: mm.code,
              label: Vm(mm)
            }))),
            value: bm.code,
            onChange: mm => {
              nm(mm.value)
            },
            keyboard: !0,
            ariaLabel: `${am("giftCard:printPick")}: ${Vm(bm)}`
          }), (0, Zm.jsx)(sm.b, {
            placeholderText: am("giftCard:printTo"),
            ariaLabel: am("giftCard:printTo"),
            maxLength: fm,
            onValueChange: Ym
          }), (0, Zm.jsx)(sm.b, {
            placeholderText: am("giftCard:printFrom"),
            ariaLabel: am("giftCard:printFrom"),
            maxLength: fm,
            onValueChange: Km
          }), (0, Zm.jsx)(sm.b, {
            placeholderText: am("giftCard:printMessage"),
            ariaLabel: am("giftCard:printMessage"),
            maxLength: hm,
            useTextarea: !0,
            onValueChange: Fm
          })]
        }), (0, Zm.jsx)(Nm, {
          ...um
        }), (0, Zm.jsx)(rm.b, {
          className: "GiftCardPrintRoot",
          children: (0, Zm.jsx)(Nm, {
            ...um
          })
        }), (0, Zm.jsx)(Dm.l, {
          onClick: () => {
            window.print()
          },
          children: am("giftCard:print")
        })]
      })
    }
    var Im = Qm(39597),
      Em = Qm(39594),
      Bm = Qm(1485),
      pm = Qm(1397);
    const lm = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      Mm = [3e3, 6e3, 12e3, 24e3];

    function im(mm, xm) {
      const Qm = xm.filter((xm => void 0 !== xm.intentId && mm.includes(xm.intentId))),
        am = new Set(Qm.map((mm => mm.intentId)));
      return {
        bought: Qm,
        unlisted: mm.filter((mm => !am.has(mm)))
      }
    }

    function Wm(mm) {
      let {
        card: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), am = xm.gems.toLocaleString();
      return (0, Zm.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Zm.jsx)("span", {
          className: "SmallTextBold",
          children: Qm("giftCard:codeGems", {
            gems: am
          })
        }), "active" === xm.status ? (0, Zm.jsx)(Tm.e, {
          text: (0, Sm.f)(xm.code)
        }) : (0, Zm.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Qm(lm[xm.status])
        }), "active" === xm.status && xm.redeemableAt > Date.now() && (0, Zm.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Qm("giftCard:redeemableFrom", {
            time: (0, Im.e)(xm.redeemableAt)
          })
        })]
      })
    }

    function jm(mm) {
      let {
        intentIds: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), [am, Om] = (0, ym.useState)(null), [nm, gm] = (0, ym.useState)(!1), [Ym, cm] = (0, ym.useState)(!0), [Km, em] = (0, ym.useState)(0), [Fm, bm] = (0, ym.useState)(xm);
      Fm !== xm && (bm(xm), em(0)), (0, ym.useEffect)((() => {
        let mm, Qm = !1;
        cm(!0);
        const am = xm => {
          cm(!1);
          const Qm = Mm[Km];
          xm || void 0 === Qm || (mm = setTimeout((() => {
            em(Km + 1)
          }), Qm))
        };
        return async function() {
          return (await (0, pm.postJsonWithMetricsCookiesAndJsonResponse)(`${Bm.clientSideServerUrls.indexUrl}${Em.e}`, {}, {
            retries: 1
          })).cards
        }().then((mm => {
          Qm || (Om(mm), gm(!1), am(0 === im(xm, mm).unlisted.length))
        }), (mm => {
          console.warn("Gift cards: loading the codes bought failed:", mm), Qm || (gm(!0), am(!1))
        })), () => {
          Qm = !0, clearTimeout(mm)
        }
      }), [Km, xm]);
      const {
        bought: um,
        unlisted: Pm
      } = im(xm, null !== am && void 0 !== am ? am : []), tm = um.filter((mm => "active" === mm.status)).sort(((mm, xm) => xm.purchasedAt - mm.purchasedAt)), Jm = (nm ? xm : null === am ? [] : Pm).at(-1);
      return (0, Zm.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Zm.jsx)("h2", {
          children: Qm("giftCard:codesTitle")
        }), tm.length > 0 && (0, Zm.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Qm("giftCard:codesLead")
        }), void 0 !== Jm && (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)(Vm.c, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Zm.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Zm.jsx)("span", {
              className: "SmallTextBold",
              children: Qm("giftCard:orderReference")
            }), (0, Zm.jsx)(Tm.e, {
              text: Jm
            })]
          }), (0, Zm.jsx)(Dm.f, {
            loading: Ym,
            onClick: () => {
              em(Km + 1)
            },
            children: Qm("giftCard:checkAgain")
          })]
        }), um.length > 0 && (0, Zm.jsx)("ul", {
          className: "GiftCardCodeList",
          children: um.map((mm => (0, Zm.jsx)(Wm, {
            card: mm
          }, mm.code)))
        }), tm.length > 0 && (0, Zm.jsx)(wm, {
          cards: tm
        })]
      })
    }
    var qm = Qm(39858),
      zm = Qm(2102),
      Lm = Qm(2835),
      Cm = Qm(4082),
      Rm = Qm(5622),
      Hm = Qm(5615),
      mx = Qm(5624),
      xx = Qm(5875);
    const Qx = 15e3,
      ax = new Map(zm.c.map((mm => {
        const xm = Lm.k.findIndex((xm => {
          let {
            usdPrice: Qm,
            amount: am
          } = xm;
          return Qm === mm.usdPrice && am === mm.gems
        }));
        return -1 === xm && console.error(`Gift card ${mm.sku} matches no Store bundle, so draws the smallest's tile`), [mm.sku, Math.max(0, xm)]
      })));
    let Xx = null;

    function Ox() {
      return Xx ??= async function() {
        var mm;
        await pm.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: xm
        } = await (0, mx.getBillingClient)().getOfferings(zm.g);
        return {
          packages: new Map((null !== (mm = null === xm || void 0 === xm ? void 0 : xm.packages) && void 0 !== mm ? mm : []).filter(Hm.g).map((mm => [mm.productId, mm]))),
          waiverRequired: (0, Em.p)(null === xm || void 0 === xm ? void 0 : xm.hostDetails)
        }
      }().catch((mm => {
        throw Xx = null, mm
      })), Xx
    }

    function nx(mm, xm, Qm, am) {
      var Xm;
      return {
        definition: mm,
        tier: null !== (Xm = ax.get(mm.sku)) && void 0 !== Xm ? Xm : 0,
        bonusPercent: (0, Cm.e)({
          usdPrice: mm.usdPrice,
          amount: mm.gems
        }, am),
        package: xm,
        price: Qm
      }
    }
    var gx = Qm(5591),
      Yx = Qm(135);
    const vx = {
      day: Yx.e,
      week: 7 * Yx.e
    };
    Yx.f;

    function cx(mm, xm) {
      const Qm = vx[mm];
      return (Math.floor(xm / Qm) + 1) * Qm
    }
    var Kx = Qm(5755),
      yx = Qm(5715),
      ex = Qm(5771),
      Fx = Qm(23),
      bx = Qm(1501);
    const Vx = 6e5;
    let Dx = !1;

    function ux(mm) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: mm
        }
      }
    }

    function Px() {
      const mm = (0, ex.e)(),
        [xm, Qm] = (0, ym.useState)(null),
        [am, Xm] = (0, ym.useState)([]),
        [Om, nm] = (0, ym.useState)((() => Dx)),
        [gm] = (0, ym.useState)((() => new Kx.c(mx.getBillingClient, mx.addPurchaseRecordOrTimerListener))),
        Ym = (0, ym.useRef)(new Set),
        cm = (0, ym.useRef)(!1);

      function Km(mm) {
        Xm((xm => xm.includes(mm) ? xm : [...xm, mm]))
      }(0, ym.useEffect)((() => {
        cm.current = !0;
        const mm = gm.listen(),
          xm = Ym.current;
        return () => {
          cm.current = !1, mm();
          for (const mm of xm) clearTimeout(mm);
          xm.clear()
        }
      }), [gm]);
      const em = void 0 !== (null === xm || void 0 === xm ? void 0 : xm.pendingIntentId);
      return {
        buyHeld: mm || em,
        notice: xm,
        boughtIntentIds: am,
        waiverRefused: Om,
        buy: async function(mm, xm) {
          Qm(null), Fx.k.LK("purchaseStarted", {
            product: mm.productId
          });
          const am = await async function(mm, xm, Qm, am) {
            try {
              const {
                intentId: Xm
              } = await mm.purchasePackage(xm, {
                hostInput: {
                  source: "giftCardPage",
                  ...Qm ? Em.m : {}
                },
                language: bx.g.get().getCurrentLanguageCode(),
                onConfirmingPayment: am
              });
              return {
                kind: "completed",
                intentId: Xm
              }
            } catch (Xm) {
              return (0, yx.n)(Xm, null)
            }
          }((0, mx.getBillingClient)(), mm, xm, (() => {
            Qm(yx.g)
          }));
          switch (Fx.k.LK("purchaseEnded", {
              outcome: am.kind
            }), Qm((0, yx.q)(am, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: yx.d
              }
            })), am.kind) {
            case "completed":
              Km(am.intentId);
              break;
            case "loginRequired":
              Qm({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: mm
              } = am, xm = "pending" === am.kind;
              if (gm.follow(mm, (() => {
                  Qm((0, yx.z)(mm, null)), Km(mm)
                }), (() => {
                  xm && Qm((0, yx.z)(mm, ux(mm)))
                })), xm && cm.current) {
                const xm = setTimeout((() => {
                  Ym.current.delete(xm), Qm((0, yx.z)(mm, ux(mm)))
                }), Vx);
                Ym.current.add(xm)
              }
              break
            }
            case "failed": {
              if (am.errorKey === gx.h.giftCardWaiverRequired) return Dx = !0, nm(!0), Qm(null), !0;
              const mm = function(mm) {
                const xm = (0, gx.e)(mm);
                if (void 0 === xm) return null;
                const {
                  window: Qm,
                  openCheckouts: am
                } = xm;
                return am ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, Im.e)(cx(Qm, Date.now()))
                  }
                }
              }(am.errorKey);
              null !== mm && Qm(mm);
              break
            }
          }
          return !1
        }
      }
    }

    function tx(mm) {
      const xm = Math.max(1, mm);
      return {
        "--gift-card-columns": xm,
        "--gift-card-phone-columns": 4 === xm ? 2 : xm
      }
    }

    function Jx() {
      const {
        t: mm
      } = (0, Xm.A)(), {
        onSale: xm,
        cards: Qm,
        waiverRequired: am
      } = function() {
        var mm, xm, Qm;
        const am = null !== (mm = (0, Rm.f)().hidden) && void 0 !== mm && mm,
          [Xm, Om] = (0, ym.useState)(null),
          [nm, gm] = (0, ym.useState)(!0),
          [Ym, cm] = (0, ym.useState)(0);
        (0, ym.useEffect)((() => {
          let mm, xm = !1;
          return Ox().then((mm => {
            xm || (Om(mm), gm(!1))
          }), (Qm => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Qm), xm || (gm(!1), mm = setTimeout((() => {
              cm((mm => mm + 1))
            }), Qx))
          })), () => {
            xm = !0, clearTimeout(mm)
          }
        }), [Ym]);
        const Km = null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.packages) && void 0 !== xm ? xm : null,
          em = null !== Km && Km.size > 0;
        let Fm;
        return Fm = em ? zm.c.flatMap((mm => {
          const xm = Km.get(mm.sku);
          return xm ? [nx(mm, xm, (0, xx.e)(xm), am)] : []
        })) : zm.c.map((mm => nx(mm, null, nm ? null : (0, xx.g)(mm.usdPrice, "USD"), am))), {
          onSale: em,
          cards: Fm,
          waiverRequired: null === (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.waiverRequired) || void 0 === Qm || Qm
        }
      }(), {
        buyHeld: Om,
        notice: nm,
        boughtIntentIds: gm,
        waiverRefused: Ym,
        buy: cm
      } = Px(), Km = am || Ym, [em, um] = (0, ym.useState)(null);
      if (gm.length > 0) return (0, Zm.jsx)(jm, {
        intentIds: gm
      });
      return (0, Zm.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!xm && (0, Zm.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: mm("giftCard:comingSoon")
        }), (0, Zm.jsx)(Vm.c, {
          notice: nm,
          className: "SmallTextBold"
        }), (0, Zm.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: tx(Qm.length),
          children: Qm.map((xm => {
            var Qm, am;
            const Xm = xm.definition.gems.toLocaleString(),
              nm = xm.package,
              gm = mm("giftCard:buyLabel", {
                amount: Xm,
                price: null !== (Qm = xm.price) && void 0 !== Qm ? Qm : "\u2026"
              }),
              Ym = null === nm || Om ? void 0 : () => {
                (mm => {
                  Km ? um(mm) : cm(mm.pkg, !1).then((xm => {
                    xm && um(mm)
                  }))
                })({
                  pkg: nm,
                  title: gm
                })
              };
            return (0, Zm.jsx)(bm.b, {
              bundle: {
                tier: xm.tier,
                amount: xm.definition.gems
              },
              bonusPercent: xm.bonusPercent,
              artUrl: (0, qm.b)(xm.definition.gems),
              className: Fm()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Ym
              }),
              onClick: Ym,
              children: (0, Zm.jsx)(Dm.l, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === nm,
                loading: Om,
                ariaLabel: gm,
                onClick: mm => {
                  mm.stopPropagation(), null === Ym || void 0 === Ym || Ym()
                },
                children: null !== (am = xm.price) && void 0 !== am ? am : (0, Zm.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, xm.definition.sku)
          }))
        }), null !== em && (0, Zm.jsx)(om, {
          title: em.title,
          close: () => {
            um(null)
          },
          onContinue: () => {
            um(null), cm(em.pkg, !0)
          }
        }, em.pkg.productId)]
      })
    }
    var Ax = Qm(4985),
      Zx = Qm(3062);
    const kx = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function ox() {
      const {
        t: mm
      } = (0, Xm.A)(), [xm, Qm] = (0, ym.useState)(!1);
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(Zx.e, {
          onClick: () => {
            Qm(!0)
          },
          children: mm("giftCard:termsTitle")
        }), xm && (0, Zm.jsx)(km, {
          close: () => {
            Qm(!1)
          },
          children: (0, Zm.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Zm.jsx)(Pm.c, {
              children: mm("giftCard:termsTitle")
            }), (0, Zm.jsx)("ul", {
              children: kx.map((xm => (0, Zm.jsx)("li", {
                children: mm(xm)
              }, xm)))
            })]
          })
        })]
      })
    }
    const Sx = ["giftCard:what1", "giftCard:what2"],
      Tx = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function rx() {
      const {
        t: mm
      } = (0, Xm.A)();
      return (0, Ax.n)() ? (0, Zm.jsxs)(gm.d, {
        children: [(0, Zm.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Zm.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Zm.jsx)("h1", {
              className: "FullyFancyText",
              children: mm("giftCard:heading")
            }), (0, Zm.jsx)("p", {
              className: "SmallTextBold",
              children: mm("giftCard:subline")
            })]
          }), (0, Zm.jsx)(Jx, {}), (0, Zm.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Zm.jsxs)("section", {
              children: [(0, Zm.jsx)(cm.c, {
                title: mm("giftCard:whatTitle")
              }), (0, Zm.jsx)("p", {
                className: "GiftCardPageLead",
                children: mm("giftCard:whatLead")
              }), (0, Zm.jsxs)("ul", {
                children: [Sx.map((xm => (0, Zm.jsx)("li", {
                  children: mm(xm)
                }, xm))), (0, Zm.jsx)(dx, {})]
              })]
            }), (0, Zm.jsxs)("section", {
              children: [(0, Zm.jsx)(cm.c, {
                title: mm("giftCard:redeemTitle")
              }), (0, Zm.jsx)("ol", {
                children: Tx.map((xm => (0, Zm.jsx)("li", {
                  children: mm(xm)
                }, xm)))
              }), (0, Zm.jsx)(Ym.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: am.h,
                children: mm("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Zm.jsxs)("section", {
            children: [(0, Zm.jsx)(cm.c, {
              title: mm("giftCard:missingCodeTitle")
            }), (0, Zm.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: mm("giftCard:missingCodeText")
            })]
          }), (0, Zm.jsxs)(Km.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Zm.jsx)("h2", {
              children: mm("giftCard:scamTitle")
            }), (0, Zm.jsx)("p", {
              children: mm("giftCard:scamText")
            })]
          }), (0, Zm.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Zm.jsx)(ox, {}), (0, Zm.jsx)(Ym.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: mm("homePage:termsOfService")
            }), (0, Zm.jsx)(Ym.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: mm("homePage:privacyPolicy")
            })]
          })]
        }), (0, Zm.jsx)(nm.c, {})]
      }) : (0, Zm.jsx)(gm.d, {
        children: (0, Zm.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Zm.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Zm.jsx)("h1", {
              className: "FullyFancyText",
              children: mm("giftCard:heading")
            }), (0, Zm.jsx)("p", {
              className: "SmallTextBold",
              children: mm("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function dx() {
      const {
        t: mm
      } = (0, Xm.A)();
      return null === (0, Om.c)() ? null : (0, Zm.jsx)("li", {
        children: mm("giftCard:what3")
      })
    }
  },
  39858: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      e: () => Km
    });
    const am = Qm.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Xm = Qm.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Om = Qm.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      nm = Qm.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      gm = Qm.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Ym = new Map([
        [2100, am],
        [5250, Om],
        [11e3, nm],
        [22e3, gm]
      ]);

    function cm(mm) {
      return Ym.get(mm)
    }
    const Km = Xm
  },
  39597: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      e: () => Xm,
      i: () => gm
    });
    var am = Qm(39594);

    function Xm(mm) {
      return new Date(mm).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Om(mm) {
      const xm = new Date(mm);
      return xm.toDateString() === (new Date).toDateString() ? xm.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Xm(mm)
    }

    function nm(mm, xm) {
      switch (xm.reason) {
        case "notYetRedeemable":
          return mm("giftCardRedeem:notYetRedeemable", {
            time: Xm(xm.redeemableAt)
          });
        case "verifyHuman":
          return mm("accountRecovery:verifyHuman");
        case "tooFast":
          return mm(am.l);
        case "rateLimited":
        case "dailyLimit":
          return mm(`giftCardRedeem:${xm.reason}`, {
            time: Om(xm.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return mm(`giftCardRedeem:${xm.reason}`)
      }
    }

    function gm(mm) {
      return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
    }
  },
  39849: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(1375);

    function Xm(mm) {
      let {
        title: xm
      } = mm;
      return (0, am.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, am.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: xm
        })
      })
    }
  },
  39980: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    var am = Qm(5129),
      Xm = Qm(1469),
      Om = Qm(5124),
      nm = Qm(1934),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        text: xm,
        shareLabel: Qm
      } = mm;
      const {
        t: Ym
      } = (0, Xm.A)(), [cm, Km] = (0, Om.m)(), ym = void 0 !== Qm && (0, Om.i)();
      return (0, gm.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, gm.jsx)("div", {
          className: "CopyTextRowText",
          children: xm
        }), (0, gm.jsx)(nm.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            ym ? (0, Om.l)(xm, {
              useShareSheet: !0,
              onOutcome: mm => {
                "copied" === mm && Km()
              }
            }) : (0, am.i)(xm).then(Km, (mm => {
              console.error("Failed to copy text:", mm)
            }))
          },
          disabled: cm,
          children: cm ? Ym("general:copied") : ym ? Qm : Ym("general:copy")
        })]
      })
    }
  },
  39955: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(54);

    function Xm(mm, xm) {
      (0, am.useLayoutEffect)((() => {
        if (!xm) return;
        const Qm = document.documentElement.classList;
        return Qm.add(mm), () => {
          Qm.remove(mm)
        }
      }), [mm, xm])
    }
  },
  39594: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => am,
      l: () => Om,
      m: () => gm,
      p: () => nm
    });
    const am = "/index/gift-cards/redeem",
      Xm = "/index/gift-cards/purchased",
      Om = "giftCardRedeem:tooFast";

    function nm(mm) {
      return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
    }
    const gm = {
      cancellationWaiver: "1"
    }
  },
  39605: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      f: () => gm,
      g: () => nm
    });
    const am = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Xm = 16,
      Om = 4;

    function nm(mm) {
      const xm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (xm.length !== Xm) return null;
      for (const Qm of xm)
        if (!am.includes(Qm)) return null;
      return xm
    }

    function gm(mm) {
      const xm = [];
      for (let Qm = 0; Qm < mm.length; Qm += Om) xm.push(mm.slice(Qm, Qm + Om));
      return xm.join("-")
    }
  },
  43151: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);