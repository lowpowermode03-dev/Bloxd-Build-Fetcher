export const id = 277;
export const ids = [277];
export const modules = {
  38639: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => BE
    });
    var uE = XE(86),
      OE = XE(38664),
      pE = XE(25),
      lE = XE(1530),
      UE = XE(4636),
      DE = XE(7252),
      qE = XE(1993),
      CE = XE(2930),
      IE = XE(2001),
      cE = XE(4216),
      LE = XE(1991),
      ME = XE(1640),
      eE = XE(2306),
      AE = XE(2936),
      PE = XE(2978),
      oE = XE(1441),
      JE = XE(739),
      TE = XE(1547),
      yE = XE(1448),
      bE = XE(38648),
      HE = XE(2512);
    const hE = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function jE(EE, mE, XE) {
      let uE, OE;
      try {
        uE = await mE()
      } catch (lE) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", lE), lE instanceof HE.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        OE = await EE(bE.g, {
          code: XE,
          trafficCode: uE
        })
      } catch (lE) {
        return lE instanceof JE.d && 435 === lE.httpCode && lE.errorMessageForUser === bE.i ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", lE), {
          ok: !1,
          reason: "failed"
        })
      }
      const pE = function(EE) {
        if ("object" !== typeof EE || null === EE) return null;
        const mE = EE;
        if (!0 === mE.ok) {
          if ("number" !== typeof mE.gems || "number" !== typeof mE.balance) return null;
          const EE = {
            ok: !0,
            gems: mE.gems,
            balance: mE.balance
          };
          return !0 === mE.alreadyRedeemed ? {
            ...EE,
            alreadyRedeemed: !0
          } : EE
        }
        if (!1 !== mE.ok || "string" !== typeof mE.reason) return null;
        switch (mE.reason) {
          case "notYetRedeemable":
            return "number" === typeof mE.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: mE.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof mE.retryAt ? {
              ok: !1,
              reason: mE.reason,
              retryAt: mE.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: hE.has(mE.reason) ? mE.reason : "unavailable"
        }
      }(OE);
      return null === pE ? (console.error("Redeeming a gift card got an answer it can't read:", OE), {
        ok: !1,
        reason: "failed"
      }) : pE
    }
    var zE = XE(38634),
      QE = XE(38656),
      SE = XE(1412);
    const iE = 6e4,
      sE = 5e3;

    function RE(EE) {
      return null === (0, OE.j)(EE) && EE.replace(/[\s-]/g, "").length >= OE.b
    }

    function BE(EE) {
      let {
        initialCode: mE,
        onSpend: XE
      } = EE;
      const {
        t: bE
      } = (0, lE.F)(), HE = function() {
        const EE = (0, zE.c)(),
          [mE, XE] = (0, uE.useState)(!1);
        return (0, uE.useEffect)((() => {
          if (null !== EE) return;
          const mE = setTimeout((() => {
            XE(!0)
          }), sE);
          return () => {
            clearTimeout(mE)
          }
        }), [EE]), null !== EE && void 0 !== EE ? EE : mE ? "on" : null
      }(), {
        userContext: hE,
        isUserContextUpdating: BE
      } = (0, oE.d)(), {
        gameState: fE
      } = (0, pE.m)(["gameState"]), KE = (0, PE.c)(), [gE, WE] = (0, uE.useState)((() => function(EE) {
        if (null === EE) return "";
        const mE = (0, OE.j)(EE);
        return null === mE ? EE : (0, OE.f)(mE)
      }(mE))), [xE, NE] = (0, uE.useState)({
        kind: "enter"
      }), [FE, wE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(null), [nE, VE] = (0, uE.useState)(null), [YE, kE] = (0, uE.useState)(0), rE = (0, uE.useRef)(null), ZE = (0, uE.useRef)(new Set), dE = (0, OE.j)(gE), aE = hE.isLoggedIn();
      (0, uE.useEffect)((() => {
        vE(null)
      }), [aE]), (0, uE.useEffect)((() => {
        if (null === nE) return;
        const EE = setTimeout((() => {
          VE(null)
        }), iE);
        return () => {
          clearTimeout(EE)
        }
      }), [nE]);
      const tE = null === GE || void 0 === GE ? void 0 : GE.reason;
      if ((0, uE.useEffect)((() => {
          var EE, mE;
          "enter" === xE.kind && "invalid" === tE && (null === (EE = rE.current) || void 0 === EE || EE.focus(), null === (mE = rE.current) || void 0 === mE || mE.select())
        }), [xE.kind, tE]), "on" !== HE) return (0, SE.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, SE.jsx)(ME.b, {
          children: bE("giftCardRedeem:title")
        }), null === HE ? (0, SE.jsx)(IE.b, {}) : (0, SE.jsx)("div", {
          className: "GiftCardRedeemText",
          children: bE("offSite" === HE ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function Em() {
        if (null === dE || FE) return;
        wE(!0), vE(null);
        const EE = await
        function(EE) {
          return jE(((EE, mE) => (0, yE.postJsonWithMetricsCookiesAndJsonResponse)(`${TE.clientSideServerUrls.indexUrl}${EE}`, mE, {
            retries: 1,
            onFailedAttempt: EE => {
              if (!(EE instanceof JE.d && 401 === EE.httpCode)) throw EE
            }
          })), (async () => await (await yE.userContextManager.getCurrentUserContext()).getTrafficCode()), EE)
        }(dE), mE = !0 === EE.ok ? null : EE, XE = "failed" === (null === mE || void 0 === mE ? void 0 : mE.reason) && !0 !== mE.unsent;
        if ((null === mE || XE) && UE.premiumCurrencyWalletStore.refresh(), KE.current) {
          if (wE(!1), XE && ZE.current.add(dE), !0 === EE.ok) {
            const mE = !0 === EE.alreadyRedeemed && !ZE.current.has(dE);
            return ZE.current.delete(dE), NE({
              kind: "done",
              gems: EE.gems,
              balance: EE.balance,
              alreadyRedeemed: mE
            }), void(mE || kE((EE => EE + 1)))
          }
          vE(mE), (0, QE.h)(mE) && (VE(dE), NE({
            kind: "enter"
          }))
        }
      }
      const mm = GE && (0, SE.jsx)("div", {
          className: ("notYetRedeemable" === GE.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, QE.d)(bE, GE)
        }),
        Xm = (0, SE.jsx)(AE.e, {
          disabled: FE,
          onClick: () => {
            vE(null), NE({
              kind: "enter"
            })
          },
          children: bE("giftCardRedeem:changeCode")
        });
      if ("done" === xE.kind) return (0, SE.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, SE.jsx)(qE.b, {
          showSignal: YE
        }), xE.alreadyRedeemed ? (0, SE.jsxs)(SE.Fragment, {
          children: [(0, SE.jsx)(ME.b, {
            children: bE("giftCardRedeem:title")
          }), (0, SE.jsx)("div", {
            className: "GiftCardRedeemText",
            children: bE("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, SE.jsxs)(SE.Fragment, {
          children: [(0, SE.jsx)(ME.b, {
            children: bE("giftCardRedeem:doneTitle")
          }), (0, SE.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, SE.jsx)(cE.f, {
              amount: xE.gems
            })]
          })]
        }), (0, SE.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [bE("giftCardRedeem:balance"), " ", (0, SE.jsx)(cE.f, {
            amount: xE.balance
          })]
        }), (0, SE.jsx)(LE.o, {
          className: "GiftCardRedeemPrimary",
          onClick: XE,
          children: bE("giftCardRedeem:spend")
        }), (0, SE.jsx)(AE.e, {
          onClick: () => {
            WE(""), NE({
              kind: "enter"
            })
          },
          children: bE("giftCardRedeem:another")
        })]
      });
      if ("confirm" === xE.kind && (BE || !aE)) return (0, SE.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, SE.jsx)(ME.b, {
          children: bE("giftCardRedeem:loginTitle")
        }), BE ? (0, SE.jsx)(IE.b, {}) : (0, SE.jsxs)(SE.Fragment, {
          children: [(0, SE.jsx)("div", {
            className: "GiftCardRedeemText",
            children: bE("giftCardRedeem:loginText")
          }), (0, SE.jsx)(CE.e, {
            showProgressUpdateMessage: !1
          })]
        }), Xm]
      });
      if ("confirm" === xE.kind && null !== dE) {
        const EE = hE.getPlayerName();
        return (0, SE.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, SE.jsx)(ME.b, {
            children: bE("giftCardRedeem:title")
          }), (0, SE.jsx)("div", {
            className: "GiftCardRedeemText",
            children: bE("giftCardRedeem:confirmTo", {
              name: EE
            })
          }), (0, SE.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, OE.f)(dE)
          }), mm, (0, SE.jsx)(LE.o, {
            className: "GiftCardRedeemPrimary",
            loading: FE,
            padDefaultFocus: !0,
            onClick: () => {
              Em()
            },
            children: bE("giftCardRedeem:redeem")
          }), (0, SE.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [Xm, !(0, pE.h)(fE) && (0, SE.jsx)(AE.e, {
              disabled: FE,
              onClick: () => {
                (0, DE.d)(hE.whamm)
              },
              children: bE("giftCardRedeem:switchAccount", {
                name: EE
              })
            })]
          })]
        })
      }
      const um = null !== dE && dE !== nE,
        Om = () => {
          um && (vE(null), NE({
            kind: "confirm"
          }))
        };
      return (0, SE.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, SE.jsx)(ME.b, {
          children: bE("giftCardRedeem:title")
        }), (0, SE.jsx)(eE.e, {
          className: "GiftCardRedeemInput",
          domRef: rE,
          defaultValue: gE,
          placeholderText: bE("giftCardRedeem:codePlaceholder"),
          ariaLabel: bE("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: EE => {
            WE(EE), null === GE || null !== nE && (0, OE.j)(EE) === nE || vE(null)
          },
          onEnter: Om
        }), mm, null === GE && RE(gE) && (0, SE.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: bE("giftCardRedeem:codeShape")
        }), (0, SE.jsx)(LE.o, {
          className: "GiftCardRedeemPrimary",
          disabled: !um,
          onClick: Om,
          children: bE("general:continue")
        })]
      })
    }
  },
  38634: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      d: () => lE
    });
    var uE = XE(129),
      OE = XE(4188);

    function pE() {
      const EE = uE.featureFlags.isOwnTopLevelSite,
        mE = OE.c.useAnswer(EE);
      return EE ? null === mE ? null : mE ? "on" : "off" : "offSite"
    }

    function lE() {
      return "on" === pE()
    }
  },
  38656: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      e: () => OE,
      h: () => UE
    });
    var uE = XE(38648);

    function OE(EE) {
      return new Date(EE).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function pE(EE) {
      const mE = new Date(EE);
      return mE.toDateString() === (new Date).toDateString() ? mE.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : OE(EE)
    }

    function lE(EE, mE) {
      switch (mE.reason) {
        case "notYetRedeemable":
          return EE("giftCardRedeem:notYetRedeemable", {
            time: OE(mE.redeemableAt)
          });
        case "verifyHuman":
          return EE("accountRecovery:verifyHuman");
        case "tooFast":
          return EE(uE.i);
        case "rateLimited":
        case "dailyLimit":
          return EE(`giftCardRedeem:${mE.reason}`, {
            time: pE(mE.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return EE(`giftCardRedeem:${mE.reason}`)
      }
    }

    function UE(EE) {
      return "invalid" === EE.reason || "notYetRedeemable" === EE.reason
    }
  },
  38648: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      g: () => uE,
      i: () => pE,
      m: () => UE,
      n: () => lE
    });
    const uE = "/index/gift-cards/redeem",
      OE = "/index/gift-cards/purchased",
      pE = "giftCardRedeem:tooFast";

    function lE(EE) {
      return "notRequired" !== (null === EE || void 0 === EE ? void 0 : EE.cancellationWaiver)
    }
    const UE = {
      cancellationWaiver: "1"
    }
  },
  38664: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      f: () => UE,
      j: () => lE
    });
    const uE = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      OE = 16,
      pE = 4;

    function lE(EE) {
      const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (mE.length !== OE) return null;
      for (const XE of mE)
        if (!uE.includes(XE)) return null;
      return mE
    }

    function UE(EE) {
      const mE = [];
      for (let XE = 0; XE < EE.length; XE += pE) mE.push(EE.slice(XE, XE + pE));
      return mE.join("-")
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);