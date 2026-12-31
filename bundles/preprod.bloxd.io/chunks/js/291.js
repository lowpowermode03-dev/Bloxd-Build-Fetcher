export const id = 291;
export const ids = [291];
export const modules = {
  40164: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => LU
    });
    var EU = aU(76),
      cU = aU(40178),
      XU = aU(28),
      dU = aU(1609),
      HU = aU(5559),
      sU = aU(8025),
      hU = aU(2020),
      DU = aU(3149),
      vU = aU(2027),
      AU = aU(5038),
      nU = aU(2018),
      MU = aU(1702),
      KU = aU(2370),
      VU = aU(3166),
      bU = aU(3212),
      CU = aU(1482),
      rU = aU(434),
      TU = aU(1577),
      fU = aU(1484),
      WU = aU(40166),
      qU = aU(2618);
    const lU = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));

    function RU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const pU = UU;
      if (!0 === pU.ok) {
        if ("number" !== typeof pU.gems || "number" !== typeof pU.balance) return null;
        const UU = {
          ok: !0,
          gems: pU.gems,
          balance: pU.balance
        };
        return !0 === pU.alreadyRedeemed ? {
          ...UU,
          alreadyRedeemed: !0
        } : UU
      }
      if (!1 !== pU.ok || "string" !== typeof pU.reason) return null;
      switch (pU.reason) {
        case "notYetRedeemable":
          return "number" === typeof pU.redeemableAt ? {
            ok: !1,
            reason: "notYetRedeemable",
            redeemableAt: pU.redeemableAt
          } : null;
        case "rateLimited":
        case "dailyLimit":
          return "number" === typeof pU.retryAt ? {
            ok: !1,
            reason: pU.reason,
            retryAt: pU.retryAt
          } : null
      }
      return {
        ok: !1,
        reason: lU.has(pU.reason) ? pU.reason : "unavailable"
      }
    }
    async function FU(UU, pU, aU) {
      let EU, cU;
      try {
        EU = await pU()
      } catch (dU) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", dU), dU instanceof qU.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        cU = await UU(WU.i, {
          code: aU,
          trafficCode: EU
        })
      } catch (dU) {
        return dU instanceof rU.c && 435 === dU.httpCode && dU.errorMessageForUser === WU.j ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", dU), {
          ok: !1,
          reason: "failed"
        })
      }
      const XU = RU(cU);
      return null === XU ? (console.error("Redeeming a gift card got an answer it can't read:", cU), {
        ok: !1,
        reason: "failed"
      }) : XU
    }

    function PU(UU) {
      return FU(((UU, pU) => (0, fU.postJsonWithMetricsCookiesAndJsonResponse)(`${TU.clientSideServerUrls.indexUrl}${UU}`, pU, {
        retries: 1,
        onFailedAttempt: UU => {
          if (!(UU instanceof rU.c && 401 === UU.httpCode)) throw UU
        }
      })), (async () => await (await fU.userContextManager.getCurrentUserContext()).getTrafficCode()), UU)
    }
    var IU = aU(40157),
      ZU = aU(40174),
      xU = aU(1455);
    const zU = 6e4,
      BU = 5e3;

    function uU(UU) {
      if (null === UU) return "";
      const pU = (0, cU.h)(UU);
      return null === pU ? UU : (0, cU.e)(pU)
    }

    function YU(UU) {
      return null === (0, cU.h)(UU) && UU.replace(/[\s-]/g, "").length >= cU.c
    }

    function NU() {
      const UU = (0, IU.d)(),
        [pU, aU] = (0, EU.useState)(!1);
      return (0, EU.useEffect)((() => {
        if (null !== UU) return;
        const pU = setTimeout((() => {
          aU(!0)
        }), BU);
        return () => {
          clearTimeout(pU)
        }
      }), [UU]), null !== UU && void 0 !== UU ? UU : pU ? "on" : null
    }

    function LU(UU) {
      let {
        initialCode: pU,
        onSpend: aU
      } = UU;
      const {
        t: rU
      } = (0, dU.J)(), TU = NU(), {
        userContext: fU,
        isUserContextUpdating: WU
      } = (0, CU.d)(), {
        gameState: qU
      } = (0, XU.o)(["gameState"]), lU = (0, bU.b)(), [RU, FU] = (0, EU.useState)((() => uU(pU))), [IU, BU] = (0, EU.useState)({
        kind: "enter"
      }), [LU, GU] = (0, EU.useState)(!1), [SU, iU] = (0, EU.useState)(null), [jU, eU] = (0, EU.useState)(null), [QU, tU] = (0, EU.useState)(0), JU = (0, EU.useRef)(null), yU = (0, EU.useRef)(new Set), kU = (0, cU.h)(RU), oU = fU.isLoggedIn();
      (0, EU.useEffect)((() => {
        iU(null)
      }), [oU]), (0, EU.useEffect)((() => {
        if (null === jU) return;
        const UU = setTimeout((() => {
          eU(null)
        }), zU);
        return () => {
          clearTimeout(UU)
        }
      }), [jU]);
      const gU = null === SU || void 0 === SU ? void 0 : SU.reason;
      if ((0, EU.useEffect)((() => {
          var UU, pU;
          "enter" === IU.kind && "invalid" === gU && (null === (UU = JU.current) || void 0 === UU || UU.focus(), null === (pU = JU.current) || void 0 === pU || pU.select())
        }), [IU.kind, gU]), "on" !== TU) return (0, xU.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, xU.jsx)(MU.c, {
          children: rU("giftCardRedeem:title")
        }), null === TU ? (0, xU.jsx)(vU.c, {}) : (0, xU.jsx)("div", {
          className: "GiftCardRedeemText",
          children: rU("offSite" === TU ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function mU() {
        if (null === kU || LU) return;
        GU(!0), iU(null);
        const UU = await PU(kU),
          pU = !0 === UU.ok ? null : UU,
          aU = "failed" === (null === pU || void 0 === pU ? void 0 : pU.reason) && !0 !== pU.unsent;
        if ((null === pU || aU) && HU.premiumCurrencyWalletStore.refresh(), lU.current) {
          if (GU(!1), aU && yU.current.add(kU), !0 === UU.ok) {
            const pU = !0 === UU.alreadyRedeemed && !yU.current.has(kU);
            return yU.current.delete(kU), BU({
              kind: "done",
              gems: UU.gems,
              balance: UU.balance,
              alreadyRedeemed: pU
            }), void(pU || tU((UU => UU + 1)))
          }
          iU(pU), (0, ZU.h)(pU) && (eU(kU), BU({
            kind: "enter"
          }))
        }
      }
      const wU = SU && (0, xU.jsx)("div", {
          className: ("notYetRedeemable" === SU.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, ZU.e)(rU, SU)
        }),
        OU = (0, xU.jsx)(VU.d, {
          disabled: LU,
          onClick: () => {
            iU(null), BU({
              kind: "enter"
            })
          },
          children: rU("giftCardRedeem:changeCode")
        });
      if ("done" === IU.kind) return (0, xU.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, xU.jsx)(hU.b, {
          showSignal: QU
        }), IU.alreadyRedeemed ? (0, xU.jsxs)(xU.Fragment, {
          children: [(0, xU.jsx)(MU.c, {
            children: rU("giftCardRedeem:title")
          }), (0, xU.jsx)("div", {
            className: "GiftCardRedeemText",
            children: rU("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, xU.jsxs)(xU.Fragment, {
          children: [(0, xU.jsx)(MU.c, {
            children: rU("giftCardRedeem:doneTitle")
          }), (0, xU.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, xU.jsx)(AU.j, {
              amount: IU.gems
            })]
          })]
        }), (0, xU.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [rU("giftCardRedeem:balance"), " ", (0, xU.jsx)(AU.j, {
            amount: IU.balance
          })]
        }), (0, xU.jsx)(nU.j, {
          className: "GiftCardRedeemPrimary",
          onClick: aU,
          children: rU("giftCardRedeem:spend")
        }), (0, xU.jsx)(VU.d, {
          onClick: () => {
            FU(""), BU({
              kind: "enter"
            })
          },
          children: rU("giftCardRedeem:another")
        })]
      });
      if ("confirm" === IU.kind && (WU || !oU)) return (0, xU.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, xU.jsx)(MU.c, {
          children: rU("giftCardRedeem:loginTitle")
        }), WU ? (0, xU.jsx)(vU.c, {}) : (0, xU.jsxs)(xU.Fragment, {
          children: [(0, xU.jsx)("div", {
            className: "GiftCardRedeemText",
            children: rU("giftCardRedeem:loginText")
          }), (0, xU.jsx)(DU.b, {
            showProgressUpdateMessage: !1
          })]
        }), OU]
      });
      if ("confirm" === IU.kind && null !== kU) {
        const UU = fU.getPlayerName();
        return (0, xU.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, xU.jsx)(MU.c, {
            children: rU("giftCardRedeem:title")
          }), (0, xU.jsx)("div", {
            className: "GiftCardRedeemText",
            children: rU("giftCardRedeem:confirmTo", {
              name: UU
            })
          }), (0, xU.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, cU.e)(kU)
          }), wU, (0, xU.jsx)(nU.j, {
            className: "GiftCardRedeemPrimary",
            loading: LU,
            padDefaultFocus: !0,
            onClick: () => {
              mU()
            },
            children: rU("giftCardRedeem:redeem")
          }), (0, xU.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [OU, !(0, XU.h)(qU) && (0, xU.jsx)(VU.d, {
              disabled: LU,
              onClick: () => {
                (0, sU.g)(fU.whamm)
              },
              children: rU("giftCardRedeem:switchAccount", {
                name: UU
              })
            })]
          })]
        })
      }
      const Up = null !== kU && kU !== jU,
        pp = () => {
          Up && (iU(null), BU({
            kind: "confirm"
          }))
        };
      return (0, xU.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, xU.jsx)(MU.c, {
          children: rU("giftCardRedeem:title")
        }), (0, xU.jsx)(KU.e, {
          className: "GiftCardRedeemInput",
          domRef: JU,
          defaultValue: RU,
          placeholderText: rU("giftCardRedeem:codePlaceholder"),
          ariaLabel: rU("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: UU => {
            FU(UU), null === SU || null !== jU && (0, cU.h)(UU) === jU || iU(null)
          },
          onEnter: pp
        }), wU, null === SU && YU(RU) && (0, xU.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: rU("giftCardRedeem:codeShape")
        }), (0, xU.jsx)(nU.j, {
          className: "GiftCardRedeemPrimary",
          disabled: !Up,
          onClick: pp,
          children: rU("general:continue")
        })]
      })
    }
  },
  40157: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      e: () => dU
    });
    var EU = aU(106),
      cU = aU(5026);

    function XU() {
      const UU = EU.featureFlags.isOwnTopLevelSite,
        pU = cU.d.useAnswer(UU);
      return UU ? null === pU ? null : pU ? "on" : "off" : "offSite"
    }

    function dU() {
      return "on" === XU()
    }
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);