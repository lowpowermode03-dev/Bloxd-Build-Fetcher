export const id = 283;
export const ids = [283];
export const modules = {
  39046: (II, LI, eI) => {
    eI.d(LI, {
      d: () => OI
    });
    var AI = eI(73),
      XI = eI(39062),
      aI = eI(26),
      KI = eI(1438),
      SI = eI(4558),
      fI = eI(7074),
      GI = eI(1860),
      uI = eI(2894),
      yI = eI(1864),
      TI = eI(4089),
      HI = eI(1853),
      vI = eI(1559),
      cI = eI(2203),
      JI = eI(2896),
      BI = eI(2940),
      hI = eI(1367),
      pI = eI(707),
      zI = eI(1451),
      dI = eI(1374),
      CI = eI(39052),
      wI = eI(2408);
    const mI = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function UI(II, LI, eI) {
      let AI, XI;
      try {
        AI = await LI()
      } catch (KI) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", KI), KI instanceof wI.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        XI = await II(CI.c, {
          code: eI,
          trafficCode: AI
        })
      } catch (KI) {
        return KI instanceof pI.d && 435 === KI.httpCode && KI.errorMessageForUser === CI.e ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", KI), {
          ok: !1,
          reason: "failed"
        })
      }
      const aI = function(II) {
        if ("object" !== typeof II || null === II) return null;
        const LI = II;
        if (!0 === LI.ok) {
          if ("number" !== typeof LI.gems || "number" !== typeof LI.balance) return null;
          const II = {
            ok: !0,
            gems: LI.gems,
            balance: LI.balance
          };
          return !0 === LI.alreadyRedeemed ? {
            ...II,
            alreadyRedeemed: !0
          } : II
        }
        if (!1 !== LI.ok || "string" !== typeof LI.reason) return null;
        switch (LI.reason) {
          case "notYetRedeemable":
            return "number" === typeof LI.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: LI.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof LI.retryAt ? {
              ok: !1,
              reason: LI.reason,
              retryAt: LI.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: mI.has(LI.reason) ? LI.reason : "unavailable"
        }
      }(XI);
      return null === aI ? (console.error("Redeeming a gift card got an answer it can't read:", XI), {
        ok: !1,
        reason: "failed"
      }) : aI
    }
    var sI = eI(39037),
      WI = eI(39056),
      FI = eI(1336);
    const lI = 6e4,
      nI = 5e3;

    function DI(II) {
      return null === (0, XI.h)(II) && II.replace(/[\s-]/g, "").length >= XI.c
    }

    function OI(II) {
      let {
        initialCode: LI,
        onSpend: eI
      } = II;
      const {
        t: CI
      } = (0, KI.C)(), wI = function() {
        const II = (0, sI.c)(),
          [LI, eI] = (0, AI.useState)(!1);
        return (0, AI.useEffect)((() => {
          if (null !== II) return;
          const LI = setTimeout((() => {
            eI(!0)
          }), nI);
          return () => {
            clearTimeout(LI)
          }
        }), [II]), null !== II && void 0 !== II ? II : LI ? "on" : null
      }(), {
        userContext: mI,
        isUserContextUpdating: OI
      } = (0, hI.d)(), {
        gameState: MI
      } = (0, aI.n)(["gameState"]), NI = (0, BI.c)(), [ZI, jI] = (0, AI.useState)((() => function(II) {
        if (null === II) return "";
        const LI = (0, XI.h)(II);
        return null === LI ? II : (0, XI.d)(LI)
      }(LI))), [QI, iI] = (0, AI.useState)({
        kind: "enter"
      }), [VI, EI] = (0, AI.useState)(!1), [xI, YI] = (0, AI.useState)(null), [rI, RI] = (0, AI.useState)(null), [qI, tI] = (0, AI.useState)(0), gI = (0, AI.useRef)(null), PI = (0, AI.useRef)(new Set), bI = (0, XI.h)(ZI), kI = mI.isLoggedIn();
      (0, AI.useEffect)((() => {
        YI(null)
      }), [kI]), (0, AI.useEffect)((() => {
        if (null === rI) return;
        const II = setTimeout((() => {
          RI(null)
        }), lI);
        return () => {
          clearTimeout(II)
        }
      }), [rI]);
      const oI = null === xI || void 0 === xI ? void 0 : xI.reason;
      if ((0, AI.useEffect)((() => {
          var II, LI;
          "enter" === QI.kind && "invalid" === oI && (null === (II = gI.current) || void 0 === II || II.focus(), null === (LI = gI.current) || void 0 === LI || LI.select())
        }), [QI.kind, oI]), "on" !== wI) return (0, FI.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, FI.jsx)(vI.c, {
          children: CI("giftCardRedeem:title")
        }), null === wI ? (0, FI.jsx)(yI.e, {}) : (0, FI.jsx)("div", {
          className: "GiftCardRedeemText",
          children: CI("offSite" === wI ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function IL() {
        if (null === bI || VI) return;
        EI(!0), YI(null);
        const II = await
        function(II) {
          return UI(((II, LI) => (0, dI.postJsonWithMetricsCookiesAndJsonResponse)(`${zI.clientSideServerUrls.indexUrl}${II}`, LI, {
            retries: 1,
            onFailedAttempt: II => {
              if (!(II instanceof pI.d && 401 === II.httpCode)) throw II
            }
          })), (async () => await (await dI.userContextManager.getCurrentUserContext()).getTrafficCode()), II)
        }(bI), LI = !0 === II.ok ? null : II, eI = "failed" === (null === LI || void 0 === LI ? void 0 : LI.reason) && !0 !== LI.unsent;
        if ((null === LI || eI) && SI.premiumCurrencyWalletStore.refresh(), NI.current) {
          if (EI(!1), eI && PI.current.add(bI), !0 === II.ok) {
            const LI = !0 === II.alreadyRedeemed && !PI.current.has(bI);
            return PI.current.delete(bI), iI({
              kind: "done",
              gems: II.gems,
              balance: II.balance,
              alreadyRedeemed: LI
            }), void(LI || tI((II => II + 1)))
          }
          YI(LI), (0, WI.j)(LI) && (RI(bI), iI({
            kind: "enter"
          }))
        }
      }
      const LL = xI && (0, FI.jsx)("div", {
          className: ("notYetRedeemable" === xI.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, WI.e)(CI, xI)
        }),
        eL = (0, FI.jsx)(JI.b, {
          disabled: VI,
          onClick: () => {
            YI(null), iI({
              kind: "enter"
            })
          },
          children: CI("giftCardRedeem:changeCode")
        });
      if ("done" === QI.kind) return (0, FI.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, FI.jsx)(GI.b, {
          showSignal: qI
        }), QI.alreadyRedeemed ? (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)(vI.c, {
            children: CI("giftCardRedeem:title")
          }), (0, FI.jsx)("div", {
            className: "GiftCardRedeemText",
            children: CI("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)(vI.c, {
            children: CI("giftCardRedeem:doneTitle")
          }), (0, FI.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, FI.jsx)(TI.k, {
              amount: QI.gems
            })]
          })]
        }), (0, FI.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [CI("giftCardRedeem:balance"), " ", (0, FI.jsx)(TI.k, {
            amount: QI.balance
          })]
        }), (0, FI.jsx)(HI.k, {
          className: "GiftCardRedeemPrimary",
          onClick: eI,
          children: CI("giftCardRedeem:spend")
        }), (0, FI.jsx)(JI.b, {
          onClick: () => {
            jI(""), iI({
              kind: "enter"
            })
          },
          children: CI("giftCardRedeem:another")
        })]
      });
      if ("confirm" === QI.kind && (OI || !kI)) return (0, FI.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, FI.jsx)(vI.c, {
          children: CI("giftCardRedeem:loginTitle")
        }), OI ? (0, FI.jsx)(yI.e, {}) : (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)("div", {
            className: "GiftCardRedeemText",
            children: CI("giftCardRedeem:loginText")
          }), (0, FI.jsx)(uI.b, {
            showProgressUpdateMessage: !1
          })]
        }), eL]
      });
      if ("confirm" === QI.kind && null !== bI) {
        const II = mI.getPlayerName();
        return (0, FI.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, FI.jsx)(vI.c, {
            children: CI("giftCardRedeem:title")
          }), (0, FI.jsx)("div", {
            className: "GiftCardRedeemText",
            children: CI("giftCardRedeem:confirmTo", {
              name: II
            })
          }), (0, FI.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, XI.d)(bI)
          }), LL, (0, FI.jsx)(HI.k, {
            className: "GiftCardRedeemPrimary",
            loading: VI,
            padDefaultFocus: !0,
            onClick: () => {
              IL()
            },
            children: CI("giftCardRedeem:redeem")
          }), (0, FI.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [eL, !(0, aI.i)(MI) && (0, FI.jsx)(JI.b, {
              disabled: VI,
              onClick: () => {
                (0, fI.f)(mI.whamm)
              },
              children: CI("giftCardRedeem:switchAccount", {
                name: II
              })
            })]
          })]
        })
      }
      const AL = null !== bI && bI !== rI,
        XL = () => {
          AL && (YI(null), iI({
            kind: "confirm"
          }))
        };
      return (0, FI.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, FI.jsx)(vI.c, {
          children: CI("giftCardRedeem:title")
        }), (0, FI.jsx)(cI.c, {
          className: "GiftCardRedeemInput",
          domRef: gI,
          defaultValue: ZI,
          placeholderText: CI("giftCardRedeem:codePlaceholder"),
          ariaLabel: CI("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: II => {
            jI(II), null === xI || null !== rI && (0, XI.h)(II) === rI || YI(null)
          },
          onEnter: XL
        }), LL, null === xI && DI(ZI) && (0, FI.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: CI("giftCardRedeem:codeShape")
        }), (0, FI.jsx)(HI.k, {
          className: "GiftCardRedeemPrimary",
          disabled: !AL,
          onClick: XL,
          children: CI("general:continue")
        })]
      })
    }
  },
  39037: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      g: () => KI
    });
    var AI = eI(121),
      XI = eI(4065);

    function aI() {
      const II = AI.featureFlags.isOwnTopLevelSite,
        LI = XI.b.useAnswer(II);
      return II ? null === LI ? null : LI ? "on" : "off" : "offSite"
    }

    function KI() {
      return "on" === aI()
    }
  },
  39056: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => XI,
      j: () => SI
    });
    var AI = eI(39052);

    function XI(II) {
      return new Date(II).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function aI(II) {
      const LI = new Date(II);
      return LI.toDateString() === (new Date).toDateString() ? LI.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : XI(II)
    }

    function KI(II, LI) {
      switch (LI.reason) {
        case "notYetRedeemable":
          return II("giftCardRedeem:notYetRedeemable", {
            time: XI(LI.redeemableAt)
          });
        case "verifyHuman":
          return II("accountRecovery:verifyHuman");
        case "tooFast":
          return II(AI.e);
        case "rateLimited":
        case "dailyLimit":
          return II(`giftCardRedeem:${LI.reason}`, {
            time: aI(LI.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return II(`giftCardRedeem:${LI.reason}`)
      }
    }

    function SI(II) {
      return "invalid" === II.reason || "notYetRedeemable" === II.reason
    }
  },
  39052: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => AI,
      e: () => aI,
      g: () => SI,
      j: () => KI
    });
    const AI = "/index/gift-cards/redeem",
      XI = "/index/gift-cards/purchased",
      aI = "giftCardRedeem:tooFast";

    function KI(II) {
      return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
    }
    const SI = {
      cancellationWaiver: "1"
    }
  },
  39062: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => SI,
      h: () => KI
    });
    const AI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      XI = 16,
      aI = 4;

    function KI(II) {
      const LI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (LI.length !== XI) return null;
      for (const eI of LI)
        if (!AI.includes(eI)) return null;
      return LI
    }

    function SI(II) {
      const LI = [];
      for (let eI = 0; eI < II.length; eI += aI) LI.push(II.slice(eI, eI + aI));
      return LI.join("-")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);