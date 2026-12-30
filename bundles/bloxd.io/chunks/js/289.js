export const id = 289;
export const ids = [289];
export const modules = {
  43500: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => tH
    });
    Um(43508);
    var dm = Um(2119),
      xm = Um(1471),
      Am = Um(5218),
      Dm = Um(6741),
      Bm = Um(7884),
      Pm = Um(1997),
      Lm = Um(40150),
      Fm = Um(1544),
      hm = (Um(5712), Um(50)),
      bm = Um(1319),
      am = Um.n(bm),
      km = Um(5727),
      Rm = Um(5738),
      lm = Um(1946),
      Im = Um(7428),
      Nm = Um(1585),
      sm = Um(65),
      pm = Um(1820),
      Mm = Um(1943),
      Km = Um(1361);

    function Qm(mm) {
      let {
        close: Hm,
        children: Um
      } = mm;
      return (0, sm.createPortal)((0, Km.jsx)(pm.e, {
        close: Hm,
        body: Um
      }), (0, Mm.e)())
    }

    function qm(mm) {
      let {
        title: Hm,
        close: Um,
        onContinue: dm
      } = mm;
      const {
        t: Am
      } = (0, xm.I)(), [Dm, Bm] = (0, hm.useState)(!1);
      return (0, Km.jsx)(Qm, {
        close: Um,
        children: (0, Km.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Km.jsx)(Nm.b, {
            children: Hm
          }), (0, Km.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Km.jsx)(Im.b, {
              checked: Dm,
              onChange: mm => {
                Bm(mm.target.checked)
              }
            }), Am("giftCard:consent")]
          }), (0, Km.jsx)(lm.h, {
            className: "GiftCardCheckoutContinue",
            disabled: !Dm,
            onClick: dm,
            children: Am("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var cm = Um(39889),
      Xm = Um(39901),
      tm = Um(2339),
      jm = Um(5958),
      Zm = Um(2317),
      Cm = Um(40253);
    const nm = 40,
      om = 200,
      zm = "GiftCardPrinting";

    function Jm(mm) {
      let {
        card: Hm,
        to: Um,
        from: dm,
        message: Am
      } = mm;
      const {
        t: Dm
      } = (0, xm.I)();
      return (0, Km.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Km.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Um && (0, Km.jsx)("div", {
          children: Dm("giftCard:printCardTo", {
            name: Um
          })
        }), (0, Km.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: Dm("giftCard:codeGems", {
            gems: Hm.gems.toLocaleString()
          })
        }), "" !== Am && (0, Km.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: Am
        }), "" !== dm && (0, Km.jsx)("div", {
          children: Dm("giftCard:printCardFrom", {
            name: dm
          })
        }), (0, Km.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, cm.g)(Hm.code)
        }), (0, Km.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: Dm("giftCard:printCardRedeem")
        })]
      })
    }

    function um(mm) {
      var Hm;
      let {
        cards: Um
      } = mm;
      const {
        t: dm
      } = (0, xm.I)(), [Am, Dm] = (0, hm.useState)(Um[0].code), [Bm, Pm] = (0, hm.useState)(""), [Lm, Fm] = (0, hm.useState)(""), [bm, am] = (0, hm.useState)(""), km = null !== (Hm = Um.find((mm => mm.code === Am))) && void 0 !== Hm ? Hm : Um[0];
      (0, Cm.c)(zm, !0);
      const Rm = mm => `${dm("giftCard:codeGems",{gems:mm.gems.toLocaleString()})} \xb7 ${(0,cm.g)(mm.code)}`,
        Im = {
          card: km,
          to: Bm,
          from: Lm,
          message: bm
        };
      return (0, Km.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Km.jsx)("h2", {
          children: dm("giftCard:printTitle")
        }), (0, Km.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Um.length > 1 && (0, Km.jsx)(jm.d, {
            options: Um.map((mm => ({
              value: mm.code,
              label: Rm(mm)
            }))),
            value: km.code,
            onChange: mm => {
              Dm(mm.value)
            },
            keyboard: !0,
            ariaLabel: `${dm("giftCard:printPick")}: ${Rm(km)}`
          }), (0, Km.jsx)(Zm.b, {
            placeholderText: dm("giftCard:printTo"),
            ariaLabel: dm("giftCard:printTo"),
            maxLength: nm,
            onValueChange: Pm
          }), (0, Km.jsx)(Zm.b, {
            placeholderText: dm("giftCard:printFrom"),
            ariaLabel: dm("giftCard:printFrom"),
            maxLength: nm,
            onValueChange: Fm
          }), (0, Km.jsx)(Zm.b, {
            placeholderText: dm("giftCard:printMessage"),
            ariaLabel: dm("giftCard:printMessage"),
            maxLength: om,
            useTextarea: !0,
            onValueChange: am
          })]
        }), (0, Km.jsx)(Jm, {
          ...Im
        }), (0, Km.jsx)(tm.e, {
          className: "GiftCardPrintRoot",
          children: (0, Km.jsx)(Jm, {
            ...Im
          })
        }), (0, Km.jsx)(lm.h, {
          onClick: () => {
            window.print()
          },
          children: dm("giftCard:print")
        })]
      })
    }
    var Tm = Um(39882),
      em = Um(39878),
      Sm = Um(1478),
      rm = Um(1385);
    const gm = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      ym = [3e3, 6e3, 12e3, 24e3];

    function Em(mm, Hm) {
      const Um = Hm.filter((Hm => void 0 !== Hm.intentId && mm.includes(Hm.intentId))),
        dm = new Set(Um.map((mm => mm.intentId)));
      return {
        bought: Um,
        unlisted: mm.filter((mm => !dm.has(mm)))
      }
    }

    function Vm(mm) {
      let {
        card: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), dm = Hm.gems.toLocaleString();
      return (0, Km.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Km.jsx)("span", {
          className: "SmallTextBold",
          children: Um("giftCard:codeGems", {
            gems: dm
          })
        }), "active" === Hm.status ? (0, Km.jsx)(Xm.d, {
          text: (0, cm.g)(Hm.code)
        }) : (0, Km.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Um(gm[Hm.status])
        }), "active" === Hm.status && Hm.redeemableAt > Date.now() && (0, Km.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Um("giftCard:redeemableFrom", {
            time: (0, Tm.i)(Hm.redeemableAt)
          })
        })]
      })
    }

    function Wm(mm) {
      let {
        intentIds: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), [dm, Am] = (0, hm.useState)(null), [Dm, Bm] = (0, hm.useState)(!1), [Pm, Lm] = (0, hm.useState)(!0), [Fm, bm] = (0, hm.useState)(0), [am, km] = (0, hm.useState)(Hm);
      am !== Hm && (km(Hm), bm(0)), (0, hm.useEffect)((() => {
        let mm, Um = !1;
        Lm(!0);
        const dm = Hm => {
          Lm(!1);
          const Um = ym[Fm];
          Hm || void 0 === Um || (mm = setTimeout((() => {
            bm(Fm + 1)
          }), Um))
        };
        return async function() {
          return (await (0, rm.postJsonWithMetricsCookiesAndJsonResponse)(`${Sm.clientSideServerUrls.indexUrl}${em.e}`, {}, {
            retries: 1
          })).cards
        }().then((mm => {
          Um || (Am(mm), Bm(!1), dm(0 === Em(Hm, mm).unlisted.length))
        }), (mm => {
          console.warn("Gift cards: loading the codes bought failed:", mm), Um || (Bm(!0), dm(!1))
        })), () => {
          Um = !0, clearTimeout(mm)
        }
      }), [Fm, Hm]);
      const {
        bought: Im,
        unlisted: Nm
      } = Em(Hm, null !== dm && void 0 !== dm ? dm : []), sm = Im.filter((mm => "active" === mm.status)).sort(((mm, Hm) => Hm.purchasedAt - mm.purchasedAt)), pm = (Dm ? Hm : null === dm ? [] : Nm).at(-1);
      return (0, Km.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Km.jsx)("h2", {
          children: Um("giftCard:codesTitle")
        }), sm.length > 0 && (0, Km.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Um("giftCard:codesLead")
        }), void 0 !== pm && (0, Km.jsxs)(Km.Fragment, {
          children: [(0, Km.jsx)(Rm.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Km.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Km.jsx)("span", {
              className: "SmallTextBold",
              children: Um("giftCard:orderReference")
            }), (0, Km.jsx)(Xm.d, {
              text: pm
            })]
          }), (0, Km.jsx)(lm.d, {
            loading: Pm,
            onClick: () => {
              bm(Fm + 1)
            },
            children: Um("giftCard:checkAgain")
          })]
        }), Im.length > 0 && (0, Km.jsx)("ul", {
          className: "GiftCardCodeList",
          children: Im.map((mm => (0, Km.jsx)(Vm, {
            card: mm
          }, mm.code)))
        }), sm.length > 0 && (0, Km.jsx)(um, {
          cards: sm
        })]
      })
    }
    var Om = Um(40154),
      fm = Um(2115),
      Gm = Um(2846),
      wm = Um(4064),
      Ym = Um(5445),
      im = Um(5438),
      mH = Um(5447),
      HH = Um(5708);
    const UH = 15e3,
      dH = new Map(fm.b.map((mm => {
        const Hm = Gm.n.findIndex((Hm => {
          let {
            usdPrice: Um,
            amount: dm
          } = Hm;
          return Um === mm.usdPrice && dm === mm.gems
        }));
        return -1 === Hm && console.error(`Gift card ${mm.sku} matches no Store bundle, so draws the smallest's tile`), [mm.sku, Math.max(0, Hm)]
      })));
    let xH = null;

    function AH() {
      return xH ??= async function() {
        var mm;
        await rm.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: Hm
        } = await (0, mH.getBillingClient)().getOfferings(fm.d);
        return {
          packages: new Map((null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.packages) && void 0 !== mm ? mm : []).filter(im.h).map((mm => [mm.productId, mm]))),
          waiverRequired: (0, em.n)(null === Hm || void 0 === Hm ? void 0 : Hm.hostDetails)
        }
      }().catch((mm => {
        throw xH = null, mm
      })), xH
    }

    function DH(mm, Hm, Um, dm) {
      var xm;
      return {
        definition: mm,
        tier: null !== (xm = dH.get(mm.sku)) && void 0 !== xm ? xm : 0,
        bonusPercent: (0, wm.e)({
          usdPrice: mm.usdPrice,
          amount: mm.gems
        }, dm),
        package: Hm,
        price: Um
      }
    }
    var BH = Um(5421),
      PH = Um(151);
    const LH = {
      day: PH.g,
      week: 7 * PH.g
    };
    PH.j;

    function FH(mm, Hm) {
      const Um = LH[mm];
      return (Math.floor(Hm / Um) + 1) * Um
    }
    var hH = Um(5552),
      bH = Um(5497),
      aH = Um(5573),
      kH = Um(17),
      RH = Um(1511);
    const lH = 6e5;
    let IH = !1;

    function NH(mm) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: mm
        }
      }
    }

    function sH() {
      const mm = (0, aH.b)(),
        [Hm, Um] = (0, hm.useState)(null),
        [dm, xm] = (0, hm.useState)([]),
        [Am, Dm] = (0, hm.useState)((() => IH)),
        [Bm] = (0, hm.useState)((() => new hH.c(mH.getBillingClient, mH.addPurchaseRecordOrTimerListener))),
        Pm = (0, hm.useRef)(new Set),
        Lm = (0, hm.useRef)(!1);

      function Fm(mm) {
        xm((Hm => Hm.includes(mm) ? Hm : [...Hm, mm]))
      }(0, hm.useEffect)((() => {
        Lm.current = !0;
        const mm = Bm.listen(),
          Hm = Pm.current;
        return () => {
          Lm.current = !1, mm();
          for (const mm of Hm) clearTimeout(mm);
          Hm.clear()
        }
      }), [Bm]);
      const bm = void 0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.pendingIntentId);
      return {
        buyHeld: mm || bm,
        notice: Hm,
        boughtIntentIds: dm,
        waiverRefused: Am,
        buy: async function(mm, Hm) {
          Um(null), kH.l.Oh("purchaseStarted", {
            product: mm.productId
          });
          const dm = await async function(mm, Hm, Um, dm) {
            try {
              const {
                intentId: xm
              } = await mm.purchasePackage(Hm, {
                hostInput: {
                  source: "giftCardPage",
                  ...Um ? em.k : {}
                },
                language: RH.f.get().getCurrentLanguageCode(),
                onConfirmingPayment: dm
              });
              return {
                kind: "completed",
                intentId: xm
              }
            } catch (xm) {
              return (0, bH.n)(xm, null)
            }
          }((0, mH.getBillingClient)(), mm, Hm, (() => {
            Um(bH.f)
          }));
          switch (kH.l.Oh("purchaseEnded", {
              outcome: dm.kind
            }), Um((0, bH.q)(dm, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: bH.c
              }
            })), dm.kind) {
            case "completed":
              Fm(dm.intentId);
              break;
            case "loginRequired":
              Um({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: mm
              } = dm, Hm = "pending" === dm.kind;
              if (Bm.follow(mm, (() => {
                  Um((0, bH.w)(mm, null)), Fm(mm)
                }), (() => {
                  Hm && Um((0, bH.w)(mm, NH(mm)))
                })), Hm && Lm.current) {
                const Hm = setTimeout((() => {
                  Pm.current.delete(Hm), Um((0, bH.w)(mm, NH(mm)))
                }), lH);
                Pm.current.add(Hm)
              }
              break
            }
            case "failed": {
              if (dm.errorKey === BH.d.giftCardWaiverRequired) return IH = !0, Dm(!0), Um(null), !0;
              const mm = function(mm) {
                const Hm = (0, BH.b)(mm);
                if (void 0 === Hm) return null;
                const {
                  window: Um,
                  openCheckouts: dm
                } = Hm;
                return dm ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, Tm.i)(FH(Um, Date.now()))
                  }
                }
              }(dm.errorKey);
              null !== mm && Um(mm);
              break
            }
          }
          return !1
        }
      }
    }

    function pH(mm) {
      const Hm = Math.max(1, mm);
      return {
        "--gift-card-columns": Hm,
        "--gift-card-phone-columns": 4 === Hm ? 2 : Hm
      }
    }

    function MH() {
      const {
        t: mm
      } = (0, xm.I)(), {
        onSale: Hm,
        cards: Um,
        waiverRequired: dm
      } = function() {
        var mm, Hm, Um;
        const dm = null !== (mm = (0, Ym.e)().hidden) && void 0 !== mm && mm,
          [xm, Am] = (0, hm.useState)(null),
          [Dm, Bm] = (0, hm.useState)(!0),
          [Pm, Lm] = (0, hm.useState)(0);
        (0, hm.useEffect)((() => {
          let mm, Hm = !1;
          return AH().then((mm => {
            Hm || (Am(mm), Bm(!1))
          }), (Um => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Um), Hm || (Bm(!1), mm = setTimeout((() => {
              Lm((mm => mm + 1))
            }), UH))
          })), () => {
            Hm = !0, clearTimeout(mm)
          }
        }), [Pm]);
        const Fm = null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.packages) && void 0 !== Hm ? Hm : null,
          bm = null !== Fm && Fm.size > 0;
        let am;
        return am = bm ? fm.b.flatMap((mm => {
          const Hm = Fm.get(mm.sku);
          return Hm ? [DH(mm, Hm, (0, HH.e)(Hm), dm)] : []
        })) : fm.b.map((mm => DH(mm, null, Dm ? null : (0, HH.f)(mm.usdPrice, "USD"), dm))), {
          onSale: bm,
          cards: am,
          waiverRequired: null === (Um = null === xm || void 0 === xm ? void 0 : xm.waiverRequired) || void 0 === Um || Um
        }
      }(), {
        buyHeld: Am,
        notice: Dm,
        boughtIntentIds: Bm,
        waiverRefused: Pm,
        buy: Lm
      } = sH(), Fm = dm || Pm, [bm, Im] = (0, hm.useState)(null);
      if (Bm.length > 0) return (0, Km.jsx)(Wm, {
        intentIds: Bm
      });
      return (0, Km.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!Hm && (0, Km.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: mm("giftCard:comingSoon")
        }), (0, Km.jsx)(Rm.b, {
          notice: Dm,
          className: "SmallTextBold"
        }), (0, Km.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: pH(Um.length),
          children: Um.map((Hm => {
            var Um, dm;
            const xm = Hm.definition.gems.toLocaleString(),
              Dm = Hm.package,
              Bm = mm("giftCard:buyLabel", {
                amount: xm,
                price: null !== (Um = Hm.price) && void 0 !== Um ? Um : "\u2026"
              }),
              Pm = null === Dm || Am ? void 0 : () => {
                (mm => {
                  Fm ? Im(mm) : Lm(mm.pkg, !1).then((Hm => {
                    Hm && Im(mm)
                  }))
                })({
                  pkg: Dm,
                  title: Bm
                })
              };
            return (0, Km.jsx)(km.e, {
              bundle: {
                tier: Hm.tier,
                amount: Hm.definition.gems
              },
              bonusPercent: Hm.bonusPercent,
              artUrl: (0, Om.b)(Hm.definition.gems),
              className: am()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Pm
              }),
              onClick: Pm,
              children: (0, Km.jsx)(lm.h, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === Dm,
                loading: Am,
                ariaLabel: Bm,
                onClick: mm => {
                  mm.stopPropagation(), null === Pm || void 0 === Pm || Pm()
                },
                children: null !== (dm = Hm.price) && void 0 !== dm ? dm : (0, Km.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, Hm.definition.sku)
          }))
        }), null !== bm && (0, Km.jsx)(qm, {
          title: bm.title,
          close: () => {
            Im(null)
          },
          onContinue: () => {
            Im(null), Lm(bm.pkg, !0)
          }
        }, bm.pkg.productId)]
      })
    }
    var KH = Um(4893),
      QH = Um(3097);
    const qH = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function cH() {
      const {
        t: mm
      } = (0, xm.I)(), [Hm, Um] = (0, hm.useState)(!1);
      return (0, Km.jsxs)(Km.Fragment, {
        children: [(0, Km.jsx)(QH.b, {
          onClick: () => {
            Um(!0)
          },
          children: mm("giftCard:termsTitle")
        }), Hm && (0, Km.jsx)(Qm, {
          close: () => {
            Um(!1)
          },
          children: (0, Km.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Km.jsx)(Nm.b, {
              children: mm("giftCard:termsTitle")
            }), (0, Km.jsx)("ul", {
              children: qH.map((Hm => (0, Km.jsx)("li", {
                children: mm(Hm)
              }, Hm)))
            })]
          })
        })]
      })
    }
    const vH = ["giftCard:what1", "giftCard:what2"],
      XH = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function tH() {
      const {
        t: mm
      } = (0, xm.I)();
      return (0, KH.r)() ? (0, Km.jsxs)(Bm.g, {
        children: [(0, Km.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Km.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Km.jsx)("h1", {
              className: "FullyFancyText",
              children: mm("giftCard:heading")
            }), (0, Km.jsx)("p", {
              className: "SmallTextBold",
              children: mm("giftCard:subline")
            })]
          }), (0, Km.jsx)(MH, {}), (0, Km.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Km.jsxs)("section", {
              children: [(0, Km.jsx)(Lm.d, {
                title: mm("giftCard:whatTitle")
              }), (0, Km.jsx)("p", {
                className: "GiftCardPageLead",
                children: mm("giftCard:whatLead")
              }), (0, Km.jsxs)("ul", {
                children: [vH.map((Hm => (0, Km.jsx)("li", {
                  children: mm(Hm)
                }, Hm))), (0, Km.jsx)(jH, {})]
              })]
            }), (0, Km.jsxs)("section", {
              children: [(0, Km.jsx)(Lm.d, {
                title: mm("giftCard:redeemTitle")
              }), (0, Km.jsx)("ol", {
                children: XH.map((Hm => (0, Km.jsx)("li", {
                  children: mm(Hm)
                }, Hm)))
              }), (0, Km.jsx)(Pm.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: dm.g,
                children: mm("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Km.jsxs)("section", {
            children: [(0, Km.jsx)(Lm.d, {
              title: mm("giftCard:missingCodeTitle")
            }), (0, Km.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: mm("giftCard:missingCodeText")
            })]
          }), (0, Km.jsxs)(Fm.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Km.jsx)("h2", {
              children: mm("giftCard:scamTitle")
            }), (0, Km.jsx)("p", {
              children: mm("giftCard:scamText")
            })]
          }), (0, Km.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Km.jsx)(cH, {}), (0, Km.jsx)(Pm.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: mm("homePage:termsOfService")
            }), (0, Km.jsx)(Pm.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: mm("homePage:privacyPolicy")
            })]
          })]
        }), (0, Km.jsx)(Dm.e, {})]
      }) : (0, Km.jsx)(Bm.g, {
        children: (0, Km.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Km.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Km.jsx)("h1", {
              className: "FullyFancyText",
              children: mm("giftCard:heading")
            }), (0, Km.jsx)("p", {
              className: "SmallTextBold",
              children: mm("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function jH() {
      const {
        t: mm
      } = (0, xm.I)();
      return null === (0, Am.e)() ? null : (0, Km.jsx)("li", {
        children: mm("giftCard:what3")
      })
    }
  },
  40154: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      d: () => Fm
    });
    const dm = Um.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      xm = Um.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Am = Um.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      Dm = Um.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Bm = Um.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Pm = new Map([
        [2100, dm],
        [5250, Am],
        [11e3, Dm],
        [22e3, Bm]
      ]);

    function Lm(mm) {
      return Pm.get(mm)
    }
    const Fm = xm
  },
  39882: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => xm,
      m: () => Bm
    });
    var dm = Um(39878);

    function xm(mm) {
      return new Date(mm).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Am(mm) {
      const Hm = new Date(mm);
      return Hm.toDateString() === (new Date).toDateString() ? Hm.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : xm(mm)
    }

    function Dm(mm, Hm) {
      switch (Hm.reason) {
        case "notYetRedeemable":
          return mm("giftCardRedeem:notYetRedeemable", {
            time: xm(Hm.redeemableAt)
          });
        case "verifyHuman":
          return mm("accountRecovery:verifyHuman");
        case "tooFast":
          return mm(dm.i);
        case "rateLimited":
        case "dailyLimit":
          return mm(`giftCardRedeem:${Hm.reason}`, {
            time: Am(Hm.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return mm(`giftCardRedeem:${Hm.reason}`)
      }
    }

    function Bm(mm) {
      return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
    }
  },
  40150: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(1361);

    function xm(mm) {
      let {
        title: Hm
      } = mm;
      return (0, dm.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, dm.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Hm
        })
      })
    }
  },
  39901: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(6100),
      xm = Um(1471),
      Am = Um(6127),
      Dm = Um(1946),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        text: Hm,
        shareLabel: Um
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)(), [Lm, Fm] = (0, Am.k)(), hm = void 0 !== Um && (0, Am.e)();
      return (0, Bm.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Bm.jsx)("div", {
          className: "CopyTextRowText",
          children: Hm
        }), (0, Bm.jsx)(Dm.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            hm ? (0, Am.g)(Hm, {
              useShareSheet: !0,
              onOutcome: mm => {
                "copied" === mm && Fm()
              }
            }) : (0, dm.g)(Hm).then(Fm, (mm => {
              console.error("Failed to copy text:", mm)
            }))
          },
          disabled: Lm,
          children: Lm ? Pm("general:copied") : hm ? Um : Pm("general:copy")
        })]
      })
    }
  },
  40253: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(50);

    function xm(mm, Hm) {
      (0, dm.useLayoutEffect)((() => {
        if (!Hm) return;
        const Um = document.documentElement.classList;
        return Um.add(mm), () => {
          Um.remove(mm)
        }
      }), [mm, Hm])
    }
  },
  39878: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => dm,
      i: () => Am,
      k: () => Bm,
      n: () => Dm
    });
    const dm = "/index/gift-cards/redeem",
      xm = "/index/gift-cards/purchased",
      Am = "giftCardRedeem:tooFast";

    function Dm(mm) {
      return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
    }
    const Bm = {
      cancellationWaiver: "1"
    }
  },
  39889: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => Bm,
      j: () => Dm
    });
    const dm = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      xm = 16,
      Am = 4;

    function Dm(mm) {
      const Hm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (Hm.length !== xm) return null;
      for (const Um of Hm)
        if (!dm.includes(Um)) return null;
      return Hm
    }

    function Bm(mm) {
      const Hm = [];
      for (let Um = 0; Um < mm.length; Um += Am) Hm.push(mm.slice(Um, Um + Am));
      return Hm.join("-")
    }
  },
  43508: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);