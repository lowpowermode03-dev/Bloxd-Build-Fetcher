export const id = 289;
export const ids = [289];
export const modules = {
  43171: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => pb
    });
    Bh(43173);
    var xh = Bh(2076),
      Vh = Bh(1467),
      kh = Bh(5160),
      Oh = Bh(6647),
      vh = Bh(7714),
      Zh = Bh(1974),
      Rh = Bh(39879),
      nh = Bh(1546),
      oh = (Bh(5622), Bh(52)),
      Wh = Bh(1326),
      Th = Bh.n(Wh),
      Hh = Bh(5634),
      th = Bh(5643),
      fh = Bh(1924),
      Xh = Bh(7290),
      Kh = Bh(1569),
      mh = Bh(66),
      wh = Bh(1806),
      lh = Bh(1916),
      Ch = Bh(1364);

    function ih(hh) {
      let {
        close: bh,
        children: Bh
      } = hh;
      return (0, mh.createPortal)((0, Ch.jsx)(wh.d, {
        close: bh,
        body: Bh
      }), (0, lh.e)())
    }

    function Yh(hh) {
      let {
        title: bh,
        close: Bh,
        onContinue: xh
      } = hh;
      const {
        t: kh
      } = (0, Vh.D)(), [Oh, vh] = (0, oh.useState)(!1);
      return (0, Ch.jsx)(ih, {
        close: Bh,
        children: (0, Ch.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Ch.jsx)(Kh.e, {
            children: bh
          }), (0, Ch.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Ch.jsx)(Xh.c, {
              checked: Oh,
              onChange: hh => {
                vh(hh.target.checked)
              }
            }), kh("giftCard:consent")]
          }), (0, Ch.jsx)(fh.l, {
            className: "GiftCardCheckoutContinue",
            disabled: !Oh,
            onClick: xh,
            children: kh("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var Qh = Bh(39606),
      Lh = Bh(39618),
      ph = Bh(2267),
      dh = Bh(5858),
      Ih = Bh(2240),
      Jh = Bh(39978);
    const Sh = 40,
      ah = 200,
      Nh = "GiftCardPrinting";

    function gh(hh) {
      let {
        card: bh,
        to: Bh,
        from: xh,
        message: kh
      } = hh;
      const {
        t: Oh
      } = (0, Vh.D)();
      return (0, Ch.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Ch.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Bh && (0, Ch.jsx)("div", {
          children: Oh("giftCard:printCardTo", {
            name: Bh
          })
        }), (0, Ch.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: Oh("giftCard:codeGems", {
            gems: bh.gems.toLocaleString()
          })
        }), "" !== kh && (0, Ch.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: kh
        }), "" !== xh && (0, Ch.jsx)("div", {
          children: Oh("giftCard:printCardFrom", {
            name: xh
          })
        }), (0, Ch.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, Qh.c)(bh.code)
        }), (0, Ch.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: Oh("giftCard:printCardRedeem")
        })]
      })
    }

    function Fh(hh) {
      var bh;
      let {
        cards: Bh
      } = hh;
      const {
        t: xh
      } = (0, Vh.D)(), [kh, Oh] = (0, oh.useState)(Bh[0].code), [vh, Zh] = (0, oh.useState)(""), [Rh, nh] = (0, oh.useState)(""), [Wh, Th] = (0, oh.useState)(""), Hh = null !== (bh = Bh.find((hh => hh.code === kh))) && void 0 !== bh ? bh : Bh[0];
      (0, Jh.b)(Nh, !0);
      const th = hh => `${xh("giftCard:codeGems",{gems:hh.gems.toLocaleString()})} \xb7 ${(0,Qh.c)(hh.code)}`,
        Xh = {
          card: Hh,
          to: vh,
          from: Rh,
          message: Wh
        };
      return (0, Ch.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Ch.jsx)("h2", {
          children: xh("giftCard:printTitle")
        }), (0, Ch.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Bh.length > 1 && (0, Ch.jsx)(dh.e, {
            options: Bh.map((hh => ({
              value: hh.code,
              label: th(hh)
            }))),
            value: Hh.code,
            onChange: hh => {
              Oh(hh.value)
            },
            keyboard: !0,
            ariaLabel: `${xh("giftCard:printPick")}: ${th(Hh)}`
          }), (0, Ch.jsx)(Ih.b, {
            placeholderText: xh("giftCard:printTo"),
            ariaLabel: xh("giftCard:printTo"),
            maxLength: Sh,
            onValueChange: Zh
          }), (0, Ch.jsx)(Ih.b, {
            placeholderText: xh("giftCard:printFrom"),
            ariaLabel: xh("giftCard:printFrom"),
            maxLength: Sh,
            onValueChange: nh
          }), (0, Ch.jsx)(Ih.b, {
            placeholderText: xh("giftCard:printMessage"),
            ariaLabel: xh("giftCard:printMessage"),
            maxLength: ah,
            useTextarea: !0,
            onValueChange: Th
          })]
        }), (0, Ch.jsx)(gh, {
          ...Xh
        }), (0, Ch.jsx)(ph.e, {
          className: "GiftCardPrintRoot",
          children: (0, Ch.jsx)(gh, {
            ...Xh
          })
        }), (0, Ch.jsx)(fh.l, {
          onClick: () => {
            window.print()
          },
          children: xh("giftCard:print")
        })]
      })
    }
    var sh = Bh(39604),
      qh = Bh(39602),
      zh = Bh(1473),
      ch = Bh(1391);
    const Dh = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      jh = [3e3, 6e3, 12e3, 24e3];

    function eh(hh, bh) {
      const Bh = bh.filter((bh => void 0 !== bh.intentId && hh.includes(bh.intentId))),
        xh = new Set(Bh.map((hh => hh.intentId)));
      return {
        bought: Bh,
        unlisted: hh.filter((hh => !xh.has(hh)))
      }
    }

    function Gh(hh) {
      let {
        card: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), xh = bh.gems.toLocaleString();
      return (0, Ch.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Ch.jsx)("span", {
          className: "SmallTextBold",
          children: Bh("giftCard:codeGems", {
            gems: xh
          })
        }), "active" === bh.status ? (0, Ch.jsx)(Lh.e, {
          text: (0, Qh.c)(bh.code)
        }) : (0, Ch.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Bh(Dh[bh.status])
        }), "active" === bh.status && bh.redeemableAt > Date.now() && (0, Ch.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Bh("giftCard:redeemableFrom", {
            time: (0, sh.h)(bh.redeemableAt)
          })
        })]
      })
    }

    function yh(hh) {
      let {
        intentIds: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), [xh, kh] = (0, oh.useState)(null), [Oh, vh] = (0, oh.useState)(!1), [Zh, Rh] = (0, oh.useState)(!0), [nh, Wh] = (0, oh.useState)(0), [Th, Hh] = (0, oh.useState)(bh);
      Th !== bh && (Hh(bh), Wh(0)), (0, oh.useEffect)((() => {
        let hh, Bh = !1;
        Rh(!0);
        const xh = bh => {
          Rh(!1);
          const Bh = jh[nh];
          bh || void 0 === Bh || (hh = setTimeout((() => {
            Wh(nh + 1)
          }), Bh))
        };
        return async function() {
          return (await (0, ch.postJsonWithMetricsCookiesAndJsonResponse)(`${zh.clientSideServerUrls.indexUrl}${qh.c}`, {}, {
            retries: 1
          })).cards
        }().then((hh => {
          Bh || (kh(hh), vh(!1), xh(0 === eh(bh, hh).unlisted.length))
        }), (hh => {
          console.warn("Gift cards: loading the codes bought failed:", hh), Bh || (vh(!0), xh(!1))
        })), () => {
          Bh = !0, clearTimeout(hh)
        }
      }), [nh, bh]);
      const {
        bought: Xh,
        unlisted: Kh
      } = eh(bh, null !== xh && void 0 !== xh ? xh : []), mh = Xh.filter((hh => "active" === hh.status)).sort(((hh, bh) => bh.purchasedAt - hh.purchasedAt)), wh = (Oh ? bh : null === xh ? [] : Kh).at(-1);
      return (0, Ch.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Ch.jsx)("h2", {
          children: Bh("giftCard:codesTitle")
        }), mh.length > 0 && (0, Ch.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Bh("giftCard:codesLead")
        }), void 0 !== wh && (0, Ch.jsxs)(Ch.Fragment, {
          children: [(0, Ch.jsx)(th.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Ch.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Ch.jsx)("span", {
              className: "SmallTextBold",
              children: Bh("giftCard:orderReference")
            }), (0, Ch.jsx)(Lh.e, {
              text: wh
            })]
          }), (0, Ch.jsx)(fh.c, {
            loading: Zh,
            onClick: () => {
              Wh(nh + 1)
            },
            children: Bh("giftCard:checkAgain")
          })]
        }), Xh.length > 0 && (0, Ch.jsx)("ul", {
          className: "GiftCardCodeList",
          children: Xh.map((hh => (0, Ch.jsx)(Gh, {
            card: hh
          }, hh.code)))
        }), mh.length > 0 && (0, Ch.jsx)(Fh, {
          cards: mh
        })]
      })
    }
    var Ph = Bh(39884),
      rh = Bh(2074),
      Uh = Bh(2780),
      Ah = Bh(3941),
      Mh = Bh(5386),
      Eh = Bh(5382),
      uh = Bh(5390),
      hb = Bh(5615);
    const bb = 15e3,
      Bb = new Map(rh.e.map((hh => {
        const bh = Uh.k.findIndex((bh => {
          let {
            usdPrice: Bh,
            amount: xh
          } = bh;
          return Bh === hh.usdPrice && xh === hh.gems
        }));
        return -1 === bh && console.error(`Gift card ${hh.sku} matches no Store bundle, so draws the smallest's tile`), [hh.sku, Math.max(0, bh)]
      })));
    let xb = null;

    function Vb() {
      return xb ??= async function() {
        var hh;
        await ch.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: bh
        } = await (0, uh.getBillingClient)().getOfferings(rh.h);
        return {
          packages: new Map((null !== (hh = null === bh || void 0 === bh ? void 0 : bh.packages) && void 0 !== hh ? hh : []).filter(Eh.f).map((hh => [hh.productId, hh]))),
          waiverRequired: (0, qh.k)(null === bh || void 0 === bh ? void 0 : bh.hostDetails)
        }
      }().catch((hh => {
        throw xb = null, hh
      })), xb
    }

    function kb(hh, bh, Bh, xh) {
      var Vh;
      return {
        definition: hh,
        tier: null !== (Vh = Bb.get(hh.sku)) && void 0 !== Vh ? Vh : 0,
        bonusPercent: (0, Ah.c)({
          usdPrice: hh.usdPrice,
          amount: hh.gems
        }, xh),
        package: bh,
        price: Bh
      }
    }
    var Ob = Bh(5363),
      vb = Bh(133);
    const Zb = {
      day: vb.g,
      week: 7 * vb.g
    };
    vb.j;

    function Rb(hh, bh) {
      const Bh = Zb[hh];
      return (Math.floor(bh / Bh) + 1) * Bh
    }
    var nb = Bh(5489),
      ob = Bh(5452),
      Wb = Bh(5503),
      Tb = Bh(23),
      Hb = Bh(1514);
    const tb = 6e5;
    let fb = !1;

    function Xb(hh) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: hh
        }
      }
    }

    function Kb() {
      const hh = (0, Wb.c)(),
        [bh, Bh] = (0, oh.useState)(null),
        [xh, Vh] = (0, oh.useState)([]),
        [kh, Oh] = (0, oh.useState)((() => fb)),
        [vh] = (0, oh.useState)((() => new nb.d(uh.getBillingClient, uh.addPurchaseRecordOrTimerListener))),
        Zh = (0, oh.useRef)(new Set),
        Rh = (0, oh.useRef)(!1);

      function nh(hh) {
        Vh((bh => bh.includes(hh) ? bh : [...bh, hh]))
      }(0, oh.useEffect)((() => {
        Rh.current = !0;
        const hh = vh.listen(),
          bh = Zh.current;
        return () => {
          Rh.current = !1, hh();
          for (const hh of bh) clearTimeout(hh);
          bh.clear()
        }
      }), [vh]);
      const Wh = void 0 !== (null === bh || void 0 === bh ? void 0 : bh.pendingIntentId);
      return {
        buyHeld: hh || Wh,
        notice: bh,
        boughtIntentIds: xh,
        waiverRefused: kh,
        buy: async function(hh, bh) {
          Bh(null), Tb.i.OW("purchaseStarted", {
            product: hh.productId
          });
          const xh = await async function(hh, bh, Bh, xh) {
            try {
              const {
                intentId: Vh
              } = await hh.purchasePackage(bh, {
                hostInput: {
                  source: "giftCardPage",
                  ...Bh ? qh.i : {}
                },
                language: Hb.f.get().getCurrentLanguageCode(),
                onConfirmingPayment: xh
              });
              return {
                kind: "completed",
                intentId: Vh
              }
            } catch (Vh) {
              return (0, ob.k)(Vh, null)
            }
          }((0, uh.getBillingClient)(), hh, bh, (() => {
            Bh(ob.f)
          }));
          switch (Tb.i.OW("purchaseEnded", {
              outcome: xh.kind
            }), Bh((0, ob.l)(xh, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: ob.e
              }
            })), xh.kind) {
            case "completed":
              nh(xh.intentId);
              break;
            case "loginRequired":
              Bh({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: hh
              } = xh, bh = "pending" === xh.kind;
              if (vh.follow(hh, (() => {
                  Bh((0, ob.t)(hh, null)), nh(hh)
                }), (() => {
                  bh && Bh((0, ob.t)(hh, Xb(hh)))
                })), bh && Rh.current) {
                const bh = setTimeout((() => {
                  Zh.current.delete(bh), Bh((0, ob.t)(hh, Xb(hh)))
                }), tb);
                Zh.current.add(bh)
              }
              break
            }
            case "failed": {
              if (xh.errorKey === Ob.f.giftCardWaiverRequired) return fb = !0, Oh(!0), Bh(null), !0;
              const hh = function(hh) {
                const bh = (0, Ob.c)(hh);
                if (void 0 === bh) return null;
                const {
                  window: Bh,
                  openCheckouts: xh
                } = bh;
                return xh ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, sh.h)(Rb(Bh, Date.now()))
                  }
                }
              }(xh.errorKey);
              null !== hh && Bh(hh);
              break
            }
          }
          return !1
        }
      }
    }

    function mb(hh) {
      const bh = Math.max(1, hh);
      return {
        "--gift-card-columns": bh,
        "--gift-card-phone-columns": 4 === bh ? 2 : bh
      }
    }

    function wb() {
      const {
        t: hh
      } = (0, Vh.D)(), {
        onSale: bh,
        cards: Bh,
        waiverRequired: xh
      } = function() {
        var hh, bh, Bh;
        const xh = null !== (hh = (0, Mh.f)().hidden) && void 0 !== hh && hh,
          [Vh, kh] = (0, oh.useState)(null),
          [Oh, vh] = (0, oh.useState)(!0),
          [Zh, Rh] = (0, oh.useState)(0);
        (0, oh.useEffect)((() => {
          let hh, bh = !1;
          return Vb().then((hh => {
            bh || (kh(hh), vh(!1))
          }), (Bh => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Bh), bh || (vh(!1), hh = setTimeout((() => {
              Rh((hh => hh + 1))
            }), bb))
          })), () => {
            bh = !0, clearTimeout(hh)
          }
        }), [Zh]);
        const nh = null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.packages) && void 0 !== bh ? bh : null,
          Wh = null !== nh && nh.size > 0;
        let Th;
        return Th = Wh ? rh.e.flatMap((hh => {
          const bh = nh.get(hh.sku);
          return bh ? [kb(hh, bh, (0, hb.h)(bh), xh)] : []
        })) : rh.e.map((hh => kb(hh, null, Oh ? null : (0, hb.i)(hh.usdPrice, "USD"), xh))), {
          onSale: Wh,
          cards: Th,
          waiverRequired: null === (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.waiverRequired) || void 0 === Bh || Bh
        }
      }(), {
        buyHeld: kh,
        notice: Oh,
        boughtIntentIds: vh,
        waiverRefused: Zh,
        buy: Rh
      } = Kb(), nh = xh || Zh, [Wh, Xh] = (0, oh.useState)(null);
      if (vh.length > 0) return (0, Ch.jsx)(yh, {
        intentIds: vh
      });
      return (0, Ch.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!bh && (0, Ch.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: hh("giftCard:comingSoon")
        }), (0, Ch.jsx)(th.e, {
          notice: Oh,
          className: "SmallTextBold"
        }), (0, Ch.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: mb(Bh.length),
          children: Bh.map((bh => {
            var Bh, xh;
            const Vh = bh.definition.gems.toLocaleString(),
              Oh = bh.package,
              vh = hh("giftCard:buyLabel", {
                amount: Vh,
                price: null !== (Bh = bh.price) && void 0 !== Bh ? Bh : "\u2026"
              }),
              Zh = null === Oh || kh ? void 0 : () => {
                (hh => {
                  nh ? Xh(hh) : Rh(hh.pkg, !1).then((bh => {
                    bh && Xh(hh)
                  }))
                })({
                  pkg: Oh,
                  title: vh
                })
              };
            return (0, Ch.jsx)(Hh.d, {
              bundle: {
                tier: bh.tier,
                amount: bh.definition.gems
              },
              bonusPercent: bh.bonusPercent,
              artUrl: (0, Ph.d)(bh.definition.gems),
              className: Th()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Zh
              }),
              onClick: Zh,
              children: (0, Ch.jsx)(fh.l, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === Oh,
                loading: kh,
                ariaLabel: vh,
                onClick: hh => {
                  hh.stopPropagation(), null === Zh || void 0 === Zh || Zh()
                },
                children: null !== (xh = bh.price) && void 0 !== xh ? xh : (0, Ch.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, bh.definition.sku)
          }))
        }), null !== Wh && (0, Ch.jsx)(Yh, {
          title: Wh.title,
          close: () => {
            Xh(null)
          },
          onContinue: () => {
            Xh(null), Rh(Wh.pkg, !0)
          }
        }, Wh.pkg.productId)]
      })
    }
    var lb = Bh(4793),
      Cb = Bh(2989);
    const ib = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Yb() {
      const {
        t: hh
      } = (0, Vh.D)(), [bh, Bh] = (0, oh.useState)(!1);
      return (0, Ch.jsxs)(Ch.Fragment, {
        children: [(0, Ch.jsx)(Cb.b, {
          onClick: () => {
            Bh(!0)
          },
          children: hh("giftCard:termsTitle")
        }), bh && (0, Ch.jsx)(ih, {
          close: () => {
            Bh(!1)
          },
          children: (0, Ch.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Ch.jsx)(Kh.e, {
              children: hh("giftCard:termsTitle")
            }), (0, Ch.jsx)("ul", {
              children: ib.map((bh => (0, Ch.jsx)("li", {
                children: hh(bh)
              }, bh)))
            })]
          })
        })]
      })
    }
    const Qb = ["giftCard:what1", "giftCard:what2"],
      Lb = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function pb() {
      const {
        t: hh
      } = (0, Vh.D)();
      return (0, lb.p)() ? (0, Ch.jsxs)(vh.f, {
        children: [(0, Ch.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Ch.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Ch.jsx)("h1", {
              className: "FullyFancyText",
              children: hh("giftCard:heading")
            }), (0, Ch.jsx)("p", {
              className: "SmallTextBold",
              children: hh("giftCard:subline")
            })]
          }), (0, Ch.jsx)(wb, {}), (0, Ch.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Ch.jsxs)("section", {
              children: [(0, Ch.jsx)(Rh.c, {
                title: hh("giftCard:whatTitle")
              }), (0, Ch.jsx)("p", {
                className: "GiftCardPageLead",
                children: hh("giftCard:whatLead")
              }), (0, Ch.jsxs)("ul", {
                children: [Qb.map((bh => (0, Ch.jsx)("li", {
                  children: hh(bh)
                }, bh))), (0, Ch.jsx)(db, {})]
              })]
            }), (0, Ch.jsxs)("section", {
              children: [(0, Ch.jsx)(Rh.c, {
                title: hh("giftCard:redeemTitle")
              }), (0, Ch.jsx)("ol", {
                children: Lb.map((bh => (0, Ch.jsx)("li", {
                  children: hh(bh)
                }, bh)))
              }), (0, Ch.jsx)(Zh.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: xh.k,
                children: hh("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Ch.jsxs)("section", {
            children: [(0, Ch.jsx)(Rh.c, {
              title: hh("giftCard:missingCodeTitle")
            }), (0, Ch.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: hh("giftCard:missingCodeText")
            })]
          }), (0, Ch.jsxs)(nh.c, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Ch.jsx)("h2", {
              children: hh("giftCard:scamTitle")
            }), (0, Ch.jsx)("p", {
              children: hh("giftCard:scamText")
            })]
          }), (0, Ch.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Ch.jsx)(Yb, {}), (0, Ch.jsx)(Zh.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: hh("homePage:termsOfService")
            }), (0, Ch.jsx)(Zh.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: hh("homePage:privacyPolicy")
            })]
          })]
        }), (0, Ch.jsx)(Oh.d, {})]
      }) : (0, Ch.jsx)(vh.f, {
        children: (0, Ch.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Ch.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Ch.jsx)("h1", {
              className: "FullyFancyText",
              children: hh("giftCard:heading")
            }), (0, Ch.jsx)("p", {
              className: "SmallTextBold",
              children: hh("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function db() {
      const {
        t: hh
      } = (0, Vh.D)();
      return null === (0, kh.e)() ? null : (0, Ch.jsx)("li", {
        children: hh("giftCard:what3")
      })
    }
  },
  39884: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh,
      e: () => nh
    });
    const xh = Bh.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Vh = Bh.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      kh = Bh.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      Oh = Bh.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      vh = Bh.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Zh = new Map([
        [2100, xh],
        [5250, kh],
        [11e3, Oh],
        [22e3, vh]
      ]);

    function Rh(hh) {
      return Zh.get(hh)
    }
    const nh = Vh
  },
  39604: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      h: () => Vh,
      k: () => vh
    });
    var xh = Bh(39602);

    function Vh(hh) {
      return new Date(hh).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function kh(hh) {
      const bh = new Date(hh);
      return bh.toDateString() === (new Date).toDateString() ? bh.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Vh(hh)
    }

    function Oh(hh, bh) {
      switch (bh.reason) {
        case "notYetRedeemable":
          return hh("giftCardRedeem:notYetRedeemable", {
            time: Vh(bh.redeemableAt)
          });
        case "verifyHuman":
          return hh("accountRecovery:verifyHuman");
        case "tooFast":
          return hh(xh.h);
        case "rateLimited":
        case "dailyLimit":
          return hh(`giftCardRedeem:${bh.reason}`, {
            time: kh(bh.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return hh(`giftCardRedeem:${bh.reason}`)
      }
    }

    function vh(hh) {
      return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
    }
  },
  39879: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(1364);

    function Vh(hh) {
      let {
        title: bh
      } = hh;
      return (0, xh.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, xh.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: bh
        })
      })
    }
  },
  39618: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(5993),
      Vh = Bh(1467),
      kh = Bh(6017),
      Oh = Bh(1924),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        text: bh,
        shareLabel: Bh
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)(), [Rh, nh] = (0, kh.k)(), oh = void 0 !== Bh && (0, kh.d)();
      return (0, vh.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, vh.jsx)("div", {
          className: "CopyTextRowText",
          children: bh
        }), (0, vh.jsx)(Oh.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            oh ? (0, kh.g)(bh, {
              useShareSheet: !0,
              onOutcome: hh => {
                "copied" === hh && nh()
              }
            }) : (0, xh.j)(bh).then(nh, (hh => {
              console.error("Failed to copy text:", hh)
            }))
          },
          disabled: Rh,
          children: Rh ? Zh("general:copied") : oh ? Bh : Zh("general:copy")
        })]
      })
    }
  },
  39978: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh, bh) {
      (0, xh.useLayoutEffect)((() => {
        if (!bh) return;
        const Bh = document.documentElement.classList;
        return Bh.add(hh), () => {
          Bh.remove(hh)
        }
      }), [hh, bh])
    }
  },
  39602: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => xh,
      h: () => kh,
      i: () => vh,
      k: () => Oh
    });
    const xh = "/index/gift-cards/redeem",
      Vh = "/index/gift-cards/purchased",
      kh = "giftCardRedeem:tooFast";

    function Oh(hh) {
      return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
    }
    const vh = {
      cancellationWaiver: "1"
    }
  },
  39606: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      c: () => vh,
      e: () => Oh
    });
    const xh = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Vh = 16,
      kh = 4;

    function Oh(hh) {
      const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (bh.length !== Vh) return null;
      for (const Bh of bh)
        if (!xh.includes(Bh)) return null;
      return bh
    }

    function vh(hh) {
      const bh = [];
      for (let Bh = 0; Bh < hh.length; Bh += kh) bh.push(hh.slice(Bh, Bh + kh));
      return bh.join("-")
    }
  },
  43173: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);