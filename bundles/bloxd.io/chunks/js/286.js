export const id = 286;
export const ids = [286];
export const modules = {
  42783: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Or
    });
    Bt(42788);
    var kt = Bt(2066),
      St = Bt(1452),
      Nt = Bt(5359),
      gt = Bt(6293),
      Lt = Bt(7472),
      Yt = Bt(1977),
      Dt = Bt(39443),
      dt = Bt(1540),
      xt = (Bt(5167), Bt(69)),
      nt = Bt(1313),
      Ut = Bt.n(nt),
      Mt = Bt(5174),
      it = Bt(5187),
      Wt = Bt(1902),
      ft = Bt(6920),
      Kt = Bt(1577),
      Zt = Bt(91),
      Xt = Bt(1784),
      Qt = Bt(1338);

    function wt(tt) {
      let {
        close: rt,
        children: Bt
      } = tt;
      return (0, Zt.createPortal)((0, Qt.jsx)(Xt.b, {
        close: rt,
        body: Bt
      }), document.body)
    }

    function ht(tt) {
      let {
        title: rt,
        close: Bt,
        onContinue: kt
      } = tt;
      const {
        t: Nt
      } = (0, St.B)(), [gt, Lt] = (0, xt.useState)(!1);
      return (0, Qt.jsx)(wt, {
        close: Bt,
        children: (0, Qt.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Qt.jsx)(Kt.e, {
            children: rt
          }), (0, Qt.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Qt.jsx)(ft.e, {
              checked: gt,
              onChange: tt => {
                Lt(tt.target.checked)
              }
            }), Nt("giftCard:consent")]
          }), (0, Qt.jsx)(Wt.l, {
            className: "GiftCardCheckoutContinue",
            disabled: !gt,
            onClick: kt,
            children: Nt("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var Ot = Bt(39221),
      jt = Bt(39236),
      Pt = Bt(5453),
      ct = Bt(2241),
      bt = Bt(39546);
    const mt = 40,
      yt = 200,
      Ft = "GiftCardPrinting";

    function pt(tt) {
      let {
        card: rt,
        to: Bt,
        from: kt,
        message: Nt
      } = tt;
      const {
        t: gt
      } = (0, St.B)();
      return (0, Qt.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Qt.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Bt && (0, Qt.jsx)("div", {
          children: gt("giftCard:printCardTo", {
            name: Bt
          })
        }), (0, Qt.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: gt("giftCard:codeGems", {
            gems: rt.gems.toLocaleString()
          })
        }), "" !== Nt && (0, Qt.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: Nt
        }), "" !== kt && (0, Qt.jsx)("div", {
          children: gt("giftCard:printCardFrom", {
            name: kt
          })
        }), (0, Qt.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, Ot.d)(rt.code)
        }), (0, Qt.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: gt("giftCard:printCardRedeem")
        })]
      })
    }

    function st(tt) {
      var rt;
      let {
        cards: Bt
      } = tt;
      const {
        t: kt
      } = (0, St.B)(), [Nt, gt] = (0, xt.useState)(Bt[0].code), [Lt, Yt] = (0, xt.useState)(""), [Dt, dt] = (0, xt.useState)(""), [nt, Ut] = (0, xt.useState)(""), Mt = null !== (rt = Bt.find((tt => tt.code === Nt))) && void 0 !== rt ? rt : Bt[0];
      (0, bt.b)(Ft, !0);
      const it = tt => `${kt("giftCard:codeGems",{gems:tt.gems.toLocaleString()})} \xb7 ${(0,Ot.d)(tt.code)}`,
        ft = {
          card: Mt,
          to: Lt,
          from: Dt,
          message: nt
        };
      return (0, Qt.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Qt.jsx)("h2", {
          children: kt("giftCard:printTitle")
        }), (0, Qt.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Bt.length > 1 && (0, Qt.jsx)(Pt.e, {
            options: Bt.map((tt => ({
              value: tt.code,
              label: it(tt)
            }))),
            value: Mt.code,
            onChange: tt => {
              gt(tt.value)
            },
            keyboard: !0,
            ariaLabel: `${kt("giftCard:printPick")}: ${it(Mt)}`
          }), (0, Qt.jsx)(ct.e, {
            placeholderText: kt("giftCard:printTo"),
            ariaLabel: kt("giftCard:printTo"),
            maxLength: mt,
            onValueChange: Yt
          }), (0, Qt.jsx)(ct.e, {
            placeholderText: kt("giftCard:printFrom"),
            ariaLabel: kt("giftCard:printFrom"),
            maxLength: mt,
            onValueChange: dt
          }), (0, Qt.jsx)(ct.e, {
            placeholderText: kt("giftCard:printMessage"),
            ariaLabel: kt("giftCard:printMessage"),
            maxLength: yt,
            useTextarea: !0,
            onValueChange: Ut
          })]
        }), (0, Qt.jsx)(pt, {
          ...ft
        }), (0, Zt.createPortal)((0, Qt.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, Qt.jsx)(pt, {
            ...ft
          })
        }), document.body), (0, Qt.jsx)(Wt.l, {
          onClick: () => {
            window.print()
          },
          children: kt("giftCard:print")
        })]
      })
    }
    var Ct = Bt(39213),
      Vt = Bt(39210),
      Tt = Bt(1465),
      ut = Bt(1375);
    const Jt = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      At = [3e3, 6e3, 12e3, 24e3];

    function qt(tt, rt) {
      const Bt = rt.filter((rt => void 0 !== rt.intentId && tt.includes(rt.intentId))),
        kt = new Set(Bt.map((tt => tt.intentId)));
      return {
        bought: Bt,
        unlisted: tt.filter((tt => !kt.has(tt)))
      }
    }

    function zt(tt) {
      let {
        card: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)(), kt = rt.gems.toLocaleString();
      return (0, Qt.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Qt.jsx)("span", {
          className: "SmallTextBold",
          children: Bt("giftCard:codeGems", {
            gems: kt
          })
        }), "active" === rt.status ? (0, Qt.jsx)(jt.c, {
          text: (0, Ot.d)(rt.code)
        }) : (0, Qt.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Bt(Jt[rt.status])
        }), "active" === rt.status && rt.redeemableAt > Date.now() && (0, Qt.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Bt("giftCard:redeemableFrom", {
            time: (0, Ct.h)(rt.redeemableAt)
          })
        })]
      })
    }

    function lt(tt) {
      let {
        intentIds: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)(), [kt, Nt] = (0, xt.useState)(null), [gt, Lt] = (0, xt.useState)(!1), [Yt, Dt] = (0, xt.useState)(!0), [dt, nt] = (0, xt.useState)(0), [Ut, Mt] = (0, xt.useState)(rt);
      Ut !== rt && (Mt(rt), nt(0)), (0, xt.useEffect)((() => {
        let tt, Bt = !1;
        Dt(!0);
        const kt = rt => {
          Dt(!1);
          const Bt = At[dt];
          rt || void 0 === Bt || (tt = setTimeout((() => {
            nt(dt + 1)
          }), Bt))
        };
        return async function() {
          return (await (0, ut.postJsonWithMetricsCookiesAndJsonResponse)(`${Tt.clientSideServerUrls.indexUrl}${Vt.d}`, {}, {
            retries: 1
          })).cards
        }().then((tt => {
          Bt || (Nt(tt), Lt(!1), kt(0 === qt(rt, tt).unlisted.length))
        }), (tt => {
          console.warn("Gift cards: loading the codes bought failed:", tt), Bt || (Lt(!0), kt(!1))
        })), () => {
          Bt = !0, clearTimeout(tt)
        }
      }), [dt, rt]);
      const {
        bought: ft,
        unlisted: Kt
      } = qt(rt, null !== kt && void 0 !== kt ? kt : []), Zt = ft.filter((tt => "active" === tt.status)).sort(((tt, rt) => rt.purchasedAt - tt.purchasedAt)), Xt = (gt ? rt : null === kt ? [] : Kt).at(-1);
      return (0, Qt.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Qt.jsx)("h2", {
          children: Bt("giftCard:codesTitle")
        }), Zt.length > 0 && (0, Qt.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Bt("giftCard:codesLead")
        }), void 0 !== Xt && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)(it.d, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Qt.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Qt.jsx)("span", {
              className: "SmallTextBold",
              children: Bt("giftCard:orderReference")
            }), (0, Qt.jsx)(jt.c, {
              text: Xt
            })]
          }), (0, Qt.jsx)(Wt.g, {
            loading: Yt,
            onClick: () => {
              nt(dt + 1)
            },
            children: Bt("giftCard:checkAgain")
          })]
        }), ft.length > 0 && (0, Qt.jsx)("ul", {
          className: "GiftCardCodeList",
          children: ft.map((tt => (0, Qt.jsx)(zt, {
            card: tt
          }, tt.code)))
        }), Zt.length > 0 && (0, Qt.jsx)(st, {
          cards: Zt
        })]
      })
    }
    var ot = Bt(39447),
      et = Bt(2064),
      Ht = Bt(2714),
      vt = Bt(4904),
      It = Bt(4913),
      Gt = Bt(5162);
    const Rt = 15e3,
      Et = new Map(et.e.map((tt => {
        const rt = Ht.o.findIndex((rt => {
          let {
            usdPrice: Bt,
            amount: kt
          } = rt;
          return Bt === tt.usdPrice && kt === tt.gems
        }));
        return -1 === rt && console.error(`Gift card ${tt.sku} matches no Store bundle, so draws the smallest's tile`), [tt.sku, Math.max(0, rt)]
      })));
    let tr = null;

    function rr() {
      return tr ??= async function() {
        var tt;
        await ut.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: rt
        } = await (0, It.getBillingClient)().getOfferings(et.i);
        return {
          packages: new Map((null !== (tt = null === rt || void 0 === rt ? void 0 : rt.packages) && void 0 !== tt ? tt : []).filter(vt.e).map((tt => [tt.productId, tt]))),
          waiverRequired: (0, Vt.l)(null === rt || void 0 === rt ? void 0 : rt.hostDetails)
        }
      }().catch((tt => {
        throw tr = null, tt
      })), tr
    }

    function Br(tt, rt, Bt) {
      var kt;
      return {
        definition: tt,
        tier: null !== (kt = Et.get(tt.sku)) && void 0 !== kt ? kt : 0,
        bonusPercent: (0, Ht.g)(tt.usdPrice, tt.gems),
        package: rt,
        price: Bt
      }
    }
    var kr = Bt(4891),
      Sr = Bt(155);
    const Nr = {
      day: Sr.d,
      week: 7 * Sr.d
    };
    Sr.h;

    function gr(tt, rt) {
      const Bt = Nr[tt];
      return (Math.floor(rt / Bt) + 1) * Bt
    }
    var Lr = Bt(5002),
      Yr = Bt(4966),
      Dr = Bt(5020),
      dr = Bt(19),
      xr = Bt(1503);
    const nr = 6e5;
    let Ur = !1;

    function Mr(tt) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: tt
        }
      }
    }

    function ir() {
      const tt = (0, Dr.e)(),
        [rt, Bt] = (0, xt.useState)(null),
        [kt, St] = (0, xt.useState)([]),
        [Nt, gt] = (0, xt.useState)((() => Ur)),
        [Lt] = (0, xt.useState)((() => new Lr.b(It.getBillingClient, It.addPurchaseRecordOrTimerListener))),
        Yt = (0, xt.useRef)(new Set),
        Dt = (0, xt.useRef)(!1);

      function dt(tt) {
        St((rt => rt.includes(tt) ? rt : [...rt, tt]))
      }(0, xt.useEffect)((() => {
        Dt.current = !0;
        const tt = Lt.listen(),
          rt = Yt.current;
        return () => {
          Dt.current = !1, tt();
          for (const tt of rt) clearTimeout(tt);
          rt.clear()
        }
      }), [Lt]);
      const nt = void 0 !== (null === rt || void 0 === rt ? void 0 : rt.pendingIntentId);
      return {
        buyHeld: tt || nt,
        notice: rt,
        boughtIntentIds: kt,
        waiverRefused: Nt,
        buy: async function(tt, rt) {
          Bt(null), dr.g.Fx("purchaseStarted", {
            product: tt.productId
          });
          const kt = await async function(tt, rt, Bt, kt) {
            try {
              const {
                intentId: St
              } = await tt.purchasePackage(rt, {
                hostInput: {
                  source: "giftCardPage",
                  ...Bt ? Vt.j : {}
                },
                language: xr.d.get().getCurrentLanguageCode(),
                onConfirmingPayment: kt
              });
              return {
                kind: "completed",
                intentId: St
              }
            } catch (St) {
              return (0, Yr.j)(St, null)
            }
          }((0, It.getBillingClient)(), tt, rt, (() => {
            Bt(Yr.h)
          }));
          switch (dr.g.Fx("purchaseEnded", {
              outcome: kt.kind
            }), Bt((0, Yr.m)(kt, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Yr.d
              }
            })), kt.kind) {
            case "completed":
              dt(kt.intentId);
              break;
            case "loginRequired":
              Bt({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: tt
              } = kt, rt = "pending" === kt.kind;
              if (Lt.follow(tt, (() => {
                  Bt((0, Yr.r)(tt, null)), dt(tt)
                }), (() => {
                  rt && Bt((0, Yr.r)(tt, Mr(tt)))
                })), rt && Dt.current) {
                const rt = setTimeout((() => {
                  Yt.current.delete(rt), Bt((0, Yr.r)(tt, Mr(tt)))
                }), nr);
                Yt.current.add(rt)
              }
              break
            }
            case "failed": {
              if (kt.errorKey === kr.h.giftCardWaiverRequired) return Ur = !0, gt(!0), Bt(null), !0;
              const tt = function(tt) {
                const rt = (0, kr.e)(tt);
                if (void 0 === rt) return null;
                const {
                  window: Bt,
                  openCheckouts: kt
                } = rt;
                return kt ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, Ct.h)(gr(Bt, Date.now()))
                  }
                }
              }(kt.errorKey);
              null !== tt && Bt(tt);
              break
            }
          }
          return !1
        }
      }
    }

    function Wr(tt) {
      const rt = Math.max(1, tt);
      return {
        "--gift-card-columns": rt,
        "--gift-card-phone-columns": 4 === rt ? 2 : rt
      }
    }

    function fr() {
      const {
        t: tt
      } = (0, St.B)(), {
        onSale: rt,
        cards: Bt,
        waiverRequired: kt
      } = function() {
        var tt, rt;
        const [Bt, kt] = (0, xt.useState)(null), [St, Nt] = (0, xt.useState)(!0), [gt, Lt] = (0, xt.useState)(0);
        (0, xt.useEffect)((() => {
          let tt, rt = !1;
          return rr().then((tt => {
            rt || (kt(tt), Nt(!1))
          }), (Bt => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Bt), rt || (Nt(!1), tt = setTimeout((() => {
              Lt((tt => tt + 1))
            }), Rt))
          })), () => {
            rt = !0, clearTimeout(tt)
          }
        }), [gt]);
        const Yt = null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.packages) && void 0 !== tt ? tt : null,
          Dt = null !== Yt && Yt.size > 0;
        let dt;
        return dt = Dt ? et.e.flatMap((tt => {
          const rt = Yt.get(tt.sku);
          return rt ? [Br(tt, rt, (0, Gt.i)(rt))] : []
        })) : et.e.map((tt => Br(tt, null, St ? null : (0, Gt.l)(tt.usdPrice, "USD")))), {
          onSale: Dt,
          cards: dt,
          waiverRequired: null === (rt = null === Bt || void 0 === Bt ? void 0 : Bt.waiverRequired) || void 0 === rt || rt
        }
      }(), {
        buyHeld: Nt,
        notice: gt,
        boughtIntentIds: Lt,
        waiverRefused: Yt,
        buy: Dt
      } = ir(), dt = kt || Yt, [nt, ft] = (0, xt.useState)(null);
      if (Lt.length > 0) return (0, Qt.jsx)(lt, {
        intentIds: Lt
      });
      return (0, Qt.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!rt && (0, Qt.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: tt("giftCard:comingSoon")
        }), (0, Qt.jsx)(it.d, {
          notice: gt,
          className: "SmallTextBold"
        }), (0, Qt.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: Wr(Bt.length),
          children: Bt.map((rt => {
            var Bt, kt;
            const St = rt.definition.gems.toLocaleString(),
              gt = rt.package,
              Lt = tt("giftCard:buyLabel", {
                amount: St,
                price: null !== (Bt = rt.price) && void 0 !== Bt ? Bt : "\u2026"
              }),
              Yt = null === gt || Nt ? void 0 : () => {
                (tt => {
                  dt ? ft(tt) : Dt(tt.pkg, !1).then((rt => {
                    rt && ft(tt)
                  }))
                })({
                  pkg: gt,
                  title: Lt
                })
              };
            return (0, Qt.jsx)(Mt.d, {
              bundle: {
                tier: rt.tier,
                amount: rt.definition.gems
              },
              bonusPercent: rt.bonusPercent,
              artUrl: (0, ot.e)(rt.definition.gems),
              className: Ut()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Yt
              }),
              onClick: Yt,
              children: (0, Qt.jsx)(Wt.l, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === gt,
                loading: Nt,
                ariaLabel: Lt,
                onClick: tt => {
                  tt.stopPropagation(), null === Yt || void 0 === Yt || Yt()
                },
                children: null !== (kt = rt.price) && void 0 !== kt ? kt : (0, Qt.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, rt.definition.sku)
          }))
        }), null !== nt && (0, Qt.jsx)(ht, {
          title: nt.title,
          close: () => {
            ft(null)
          },
          onContinue: () => {
            ft(null), Dt(nt.pkg, !0)
          }
        }, nt.pkg.productId)]
      })
    }
    var Kr = Bt(4325),
      Zr = Bt(2939);
    const Xr = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Qr() {
      const {
        t: tt
      } = (0, St.B)(), [rt, Bt] = (0, xt.useState)(!1);
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(Zr.e, {
          onClick: () => {
            Bt(!0)
          },
          children: tt("giftCard:termsTitle")
        }), rt && (0, Qt.jsx)(wt, {
          close: () => {
            Bt(!1)
          },
          children: (0, Qt.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Qt.jsx)(Kt.e, {
              children: tt("giftCard:termsTitle")
            }), (0, Qt.jsx)("ul", {
              children: Xr.map((rt => (0, Qt.jsx)("li", {
                children: tt(rt)
              }, rt)))
            })]
          })
        })]
      })
    }
    const wr = ["giftCard:what1", "giftCard:what2"],
      hr = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function Or() {
      const {
        t: tt
      } = (0, St.B)();
      return (0, Kr.o)() ? (0, Qt.jsxs)(Lt.b, {
        children: [(0, Qt.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Qt.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Qt.jsx)("h1", {
              className: "FullyFancyText",
              children: tt("giftCard:heading")
            }), (0, Qt.jsx)("p", {
              className: "SmallTextBold",
              children: tt("giftCard:subline")
            })]
          }), (0, Qt.jsx)(fr, {}), (0, Qt.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Qt.jsxs)("section", {
              children: [(0, Qt.jsx)(Dt.e, {
                title: tt("giftCard:whatTitle")
              }), (0, Qt.jsx)("p", {
                className: "GiftCardPageLead",
                children: tt("giftCard:whatLead")
              }), (0, Qt.jsxs)("ul", {
                children: [wr.map((rt => (0, Qt.jsx)("li", {
                  children: tt(rt)
                }, rt))), (0, Qt.jsx)(jr, {})]
              })]
            }), (0, Qt.jsxs)("section", {
              children: [(0, Qt.jsx)(Dt.e, {
                title: tt("giftCard:redeemTitle")
              }), (0, Qt.jsx)("ol", {
                children: hr.map((rt => (0, Qt.jsx)("li", {
                  children: tt(rt)
                }, rt)))
              }), (0, Qt.jsx)(Yt.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: kt.j,
                children: tt("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Qt.jsxs)("section", {
            children: [(0, Qt.jsx)(Dt.e, {
              title: tt("giftCard:missingCodeTitle")
            }), (0, Qt.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: tt("giftCard:missingCodeText")
            })]
          }), (0, Qt.jsxs)(dt.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Qt.jsx)("h2", {
              children: tt("giftCard:scamTitle")
            }), (0, Qt.jsx)("p", {
              children: tt("giftCard:scamText")
            })]
          }), (0, Qt.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Qt.jsx)(Qr, {}), (0, Qt.jsx)(Yt.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: tt("homePage:termsOfService")
            }), (0, Qt.jsx)(Yt.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: tt("homePage:privacyPolicy")
            })]
          })]
        }), (0, Qt.jsx)(gt.b, {})]
      }) : (0, Qt.jsx)(Lt.b, {
        children: (0, Qt.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Qt.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Qt.jsx)("h1", {
              className: "FullyFancyText",
              children: tt("giftCard:heading")
            }), (0, Qt.jsx)("p", {
              className: "SmallTextBold",
              children: tt("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function jr() {
      const {
        t: tt
      } = (0, St.B)();
      return null === (0, Nt.g)() ? null : (0, Qt.jsx)("li", {
        children: tt("giftCard:what3")
      })
    }
  },
  39447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      f: () => dt
    });
    const kt = Bt.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      St = Bt.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Nt = Bt.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      gt = Bt.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Lt = Bt.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Yt = new Map([
        [2100, kt],
        [5250, Nt],
        [11e3, gt],
        [22e3, Lt]
      ]);

    function Dt(tt) {
      return Yt.get(tt)
    }
    const dt = St
  },
  39213: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => St,
      j: () => Lt
    });
    var kt = Bt(39210);

    function St(tt) {
      return new Date(tt).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Nt(tt) {
      const rt = new Date(tt);
      return rt.toDateString() === (new Date).toDateString() ? rt.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : St(tt)
    }

    function gt(tt, rt) {
      switch (rt.reason) {
        case "notYetRedeemable":
          return tt("giftCardRedeem:notYetRedeemable", {
            time: St(rt.redeemableAt)
          });
        case "verifyHuman":
          return tt("accountRecovery:verifyHuman");
        case "tooFast":
          return tt(kt.i);
        case "rateLimited":
        case "dailyLimit":
          return tt(`giftCardRedeem:${rt.reason}`, {
            time: Nt(rt.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return tt(`giftCardRedeem:${rt.reason}`)
      }
    }

    function Lt(tt) {
      return "invalid" === tt.reason || "notYetRedeemable" === tt.reason
    }
  },
  39443: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(1338);

    function St(tt) {
      let {
        title: rt
      } = tt;
      return (0, kt.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kt.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: rt
        })
      })
    }
  },
  39236: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt
    });
    var kt = Bt(5585),
      St = Bt(1452),
      Nt = Bt(5620),
      gt = Bt(1902),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        text: rt,
        shareLabel: Bt
      } = tt;
      const {
        t: Yt
      } = (0, St.B)(), [Dt, dt] = (0, Nt.l)(), xt = void 0 !== Bt && (0, Nt.f)();
      return (0, Lt.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Lt.jsx)("div", {
          className: "CopyTextRowText",
          children: rt
        }), (0, Lt.jsx)(gt.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            xt ? (0, Nt.h)(rt, {
              useShareSheet: !0,
              onOutcome: tt => {
                "copied" === tt && dt()
              }
            }) : ((0, kt.l)(rt).catch((tt => {
              console.error("Failed to copy text:", tt)
            })), dt())
          },
          disabled: Dt,
          children: Dt ? Yt("general:copied") : xt ? Bt : Yt("general:copy")
        })]
      })
    }
  },
  39546: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(69);

    function St(tt, rt) {
      (0, kt.useLayoutEffect)((() => {
        if (!rt) return;
        const Bt = document.documentElement.classList;
        return Bt.add(tt), () => {
          Bt.remove(tt)
        }
      }), [tt, rt])
    }
  },
  39210: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      h: () => kt,
      i: () => Nt,
      j: () => Lt,
      l: () => gt
    });
    const kt = "/index/gift-cards/redeem",
      St = "/index/gift-cards/purchased",
      Nt = "giftCardRedeem:tooFast";

    function gt(tt) {
      return "notRequired" !== (null === tt || void 0 === tt ? void 0 : tt.cancellationWaiver)
    }
    const Lt = {
      cancellationWaiver: "1"
    }
  },
  39221: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      d: () => Lt,
      h: () => gt
    });
    const kt = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      St = 16,
      Nt = 4;

    function gt(tt) {
      const rt = tt.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (rt.length !== St) return null;
      for (const Bt of rt)
        if (!kt.includes(Bt)) return null;
      return rt
    }

    function Lt(tt) {
      const rt = [];
      for (let Bt = 0; Bt < tt.length; Bt += Nt) rt.push(tt.slice(Bt, Bt + Nt));
      return rt.join("-")
    }
  },
  42788: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);