export const id = 290;
export const ids = [290];
export const modules = {
  39903: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => qD
    });
    var cD = aD(70),
      mD = aD(39917),
      kD = aD(25),
      TD = aD(1522),
      vD = aD(5435),
      nD = aD(7898),
      sD = aD(2017),
      ID = aD(3118),
      uD = aD(2025),
      yD = aD(4904),
      SD = aD(2012),
      CD = aD(1642),
      FD = aD(2361),
      jD = aD(3132),
      VD = aD(3166),
      eD = aD(1454),
      bD = aD(412),
      WD = aD(1530),
      wD = aD(1456),
      MD = aD(39906),
      AD = aD(2629);
    const PD = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function ND(DD, ED, aD) {
      let cD, mD;
      try {
        cD = await ED()
      } catch (TD) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", TD), TD instanceof AD.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        mD = await DD(MD.f, {
          code: aD,
          trafficCode: cD
        })
      } catch (TD) {
        return TD instanceof bD.e && 435 === TD.httpCode && TD.errorMessageForUser === MD.g ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", TD), {
          ok: !1,
          reason: "failed"
        })
      }
      const kD = function(DD) {
        if ("object" !== typeof DD || null === DD) return null;
        const ED = DD;
        if (!0 === ED.ok) {
          if ("number" !== typeof ED.gems || "number" !== typeof ED.balance) return null;
          const DD = {
            ok: !0,
            gems: ED.gems,
            balance: ED.balance
          };
          return !0 === ED.alreadyRedeemed ? {
            ...DD,
            alreadyRedeemed: !0
          } : DD
        }
        if (!1 !== ED.ok || "string" !== typeof ED.reason) return null;
        switch (ED.reason) {
          case "notYetRedeemable":
            return "number" === typeof ED.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: ED.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof ED.retryAt ? {
              ok: !1,
              reason: ED.reason,
              retryAt: ED.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: PD.has(ED.reason) ? ED.reason : "unavailable"
        }
      }(mD);
      return null === kD ? (console.error("Redeeming a gift card got an answer it can't read:", mD), {
        ok: !1,
        reason: "failed"
      }) : kD
    }
    var GD = aD(39897),
      tD = aD(39910),
      KD = aD(1435);
    const HD = 6e4,
      QD = 5e3;

    function rD(DD) {
      return null === (0, mD.f)(DD) && DD.replace(/[\s-]/g, "").length >= mD.b
    }

    function qD(DD) {
      let {
        initialCode: ED,
        onSpend: aD
      } = DD;
      const {
        t: MD
      } = (0, TD.H)(), AD = function() {
        const DD = (0, GD.d)(),
          [ED, aD] = (0, cD.useState)(!1);
        return (0, cD.useEffect)((() => {
          if (null !== DD) return;
          const ED = setTimeout((() => {
            aD(!0)
          }), QD);
          return () => {
            clearTimeout(ED)
          }
        }), [DD]), null !== DD && void 0 !== DD ? DD : ED ? "on" : null
      }(), {
        userContext: PD,
        isUserContextUpdating: qD
      } = (0, eD.d)(), {
        gameState: BD
      } = (0, kD.n)(["gameState"]), JD = (0, VD.e)(), [RD, XD] = (0, cD.useState)((() => function(DD) {
        if (null === DD) return "";
        const ED = (0, mD.f)(DD);
        return null === ED ? DD : (0, mD.e)(ED)
      }(ED))), [oD, LD] = (0, cD.useState)({
        kind: "enter"
      }), [xD, iD] = (0, cD.useState)(!1), [zD, fD] = (0, cD.useState)(null), [lD, hD] = (0, cD.useState)(null), [YD, UD] = (0, cD.useState)(0), pD = (0, cD.useRef)(null), gD = (0, cD.useRef)(new Set), ZD = (0, mD.f)(RD), OD = PD.isLoggedIn();
      (0, cD.useEffect)((() => {
        fD(null)
      }), [OD]), (0, cD.useEffect)((() => {
        if (null === lD) return;
        const DD = setTimeout((() => {
          hD(null)
        }), HD);
        return () => {
          clearTimeout(DD)
        }
      }), [lD]);
      const dD = null === zD || void 0 === zD ? void 0 : zD.reason;
      if ((0, cD.useEffect)((() => {
          var DD, ED;
          "enter" === oD.kind && "invalid" === dD && (null === (DD = pD.current) || void 0 === DD || DD.focus(), null === (ED = pD.current) || void 0 === ED || ED.select())
        }), [oD.kind, dD]), "on" !== AD) return (0, KD.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, KD.jsx)(CD.e, {
          children: MD("giftCardRedeem:title")
        }), null === AD ? (0, KD.jsx)(uD.c, {}) : (0, KD.jsx)("div", {
          className: "GiftCardRedeemText",
          children: MD("offSite" === AD ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function DE() {
        if (null === ZD || xD) return;
        iD(!0), fD(null);
        const DD = await
        function(DD) {
          return ND(((DD, ED) => (0, wD.postJsonWithMetricsCookiesAndJsonResponse)(`${WD.clientSideServerUrls.indexUrl}${DD}`, ED, {
            retries: 1,
            onFailedAttempt: DD => {
              if (!(DD instanceof bD.e && 401 === DD.httpCode)) throw DD
            }
          })), (async () => await (await wD.userContextManager.getCurrentUserContext()).getTrafficCode()), DD)
        }(ZD), ED = !0 === DD.ok ? null : DD, aD = "failed" === (null === ED || void 0 === ED ? void 0 : ED.reason) && !0 !== ED.unsent;
        if ((null === ED || aD) && vD.premiumCurrencyWalletStore.refresh(), JD.current) {
          if (iD(!1), aD && gD.current.add(ZD), !0 === DD.ok) {
            const ED = !0 === DD.alreadyRedeemed && !gD.current.has(ZD);
            return gD.current.delete(ZD), LD({
              kind: "done",
              gems: DD.gems,
              balance: DD.balance,
              alreadyRedeemed: ED
            }), void(ED || UD((DD => DD + 1)))
          }
          fD(ED), (0, tD.i)(ED) && (hD(ZD), LD({
            kind: "enter"
          }))
        }
      }
      const EE = zD && (0, KD.jsx)("div", {
          className: ("notYetRedeemable" === zD.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, tD.b)(MD, zD)
        }),
        aE = (0, KD.jsx)(jD.e, {
          disabled: xD,
          onClick: () => {
            fD(null), LD({
              kind: "enter"
            })
          },
          children: MD("giftCardRedeem:changeCode")
        });
      if ("done" === oD.kind) return (0, KD.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, KD.jsx)(sD.c, {
          showSignal: YD
        }), oD.alreadyRedeemed ? (0, KD.jsxs)(KD.Fragment, {
          children: [(0, KD.jsx)(CD.e, {
            children: MD("giftCardRedeem:title")
          }), (0, KD.jsx)("div", {
            className: "GiftCardRedeemText",
            children: MD("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, KD.jsxs)(KD.Fragment, {
          children: [(0, KD.jsx)(CD.e, {
            children: MD("giftCardRedeem:doneTitle")
          }), (0, KD.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, KD.jsx)(yD.f, {
              amount: oD.gems
            })]
          })]
        }), (0, KD.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [MD("giftCardRedeem:balance"), " ", (0, KD.jsx)(yD.f, {
            amount: oD.balance
          })]
        }), (0, KD.jsx)(SD.m, {
          className: "GiftCardRedeemPrimary",
          onClick: aD,
          children: MD("giftCardRedeem:spend")
        }), (0, KD.jsx)(jD.e, {
          onClick: () => {
            XD(""), LD({
              kind: "enter"
            })
          },
          children: MD("giftCardRedeem:another")
        })]
      });
      if ("confirm" === oD.kind && (qD || !OD)) return (0, KD.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, KD.jsx)(CD.e, {
          children: MD("giftCardRedeem:loginTitle")
        }), qD ? (0, KD.jsx)(uD.c, {}) : (0, KD.jsxs)(KD.Fragment, {
          children: [(0, KD.jsx)("div", {
            className: "GiftCardRedeemText",
            children: MD("giftCardRedeem:loginText")
          }), (0, KD.jsx)(ID.e, {
            showProgressUpdateMessage: !1
          })]
        }), aE]
      });
      if ("confirm" === oD.kind && null !== ZD) {
        const DD = PD.getPlayerName();
        return (0, KD.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, KD.jsx)(CD.e, {
            children: MD("giftCardRedeem:title")
          }), (0, KD.jsx)("div", {
            className: "GiftCardRedeemText",
            children: MD("giftCardRedeem:confirmTo", {
              name: DD
            })
          }), (0, KD.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, mD.e)(ZD)
          }), EE, (0, KD.jsx)(SD.m, {
            className: "GiftCardRedeemPrimary",
            loading: xD,
            padDefaultFocus: !0,
            onClick: () => {
              DE()
            },
            children: MD("giftCardRedeem:redeem")
          }), (0, KD.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [aE, !(0, kD.g)(BD) && (0, KD.jsx)(jD.e, {
              disabled: xD,
              onClick: () => {
                (0, nD.c)(PD.whamm)
              },
              children: MD("giftCardRedeem:switchAccount", {
                name: DD
              })
            })]
          })]
        })
      }
      const cE = null !== ZD && ZD !== lD,
        mE = () => {
          cE && (fD(null), LD({
            kind: "confirm"
          }))
        };
      return (0, KD.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, KD.jsx)(CD.e, {
          children: MD("giftCardRedeem:title")
        }), (0, KD.jsx)(FD.c, {
          className: "GiftCardRedeemInput",
          domRef: pD,
          defaultValue: RD,
          placeholderText: MD("giftCardRedeem:codePlaceholder"),
          ariaLabel: MD("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: DD => {
            XD(DD), null === zD || null !== lD && (0, mD.f)(DD) === lD || fD(null)
          },
          onEnter: mE
        }), EE, null === zD && rD(RD) && (0, KD.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: MD("giftCardRedeem:codeShape")
        }), (0, KD.jsx)(SD.m, {
          className: "GiftCardRedeemPrimary",
          disabled: !cE,
          onClick: mE,
          children: MD("general:continue")
        })]
      })
    }
  },
  39897: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => TD
    });
    var cD = aD(104),
      mD = aD(4887);

    function kD() {
      const DD = cD.featureFlags.isOwnTopLevelSite,
        ED = mD.c.useAnswer(DD);
      return DD ? null === ED ? null : ED ? "on" : "off" : "offSite"
    }

    function TD() {
      return "on" === kD()
    }
  },
  39910: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => mD,
      i: () => vD
    });
    var cD = aD(39906);

    function mD(DD) {
      return new Date(DD).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function kD(DD) {
      const ED = new Date(DD);
      return ED.toDateString() === (new Date).toDateString() ? ED.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : mD(DD)
    }

    function TD(DD, ED) {
      switch (ED.reason) {
        case "notYetRedeemable":
          return DD("giftCardRedeem:notYetRedeemable", {
            time: mD(ED.redeemableAt)
          });
        case "verifyHuman":
          return DD("accountRecovery:verifyHuman");
        case "tooFast":
          return DD(cD.g);
        case "rateLimited":
        case "dailyLimit":
          return DD(`giftCardRedeem:${ED.reason}`, {
            time: kD(ED.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return DD(`giftCardRedeem:${ED.reason}`)
      }
    }

    function vD(DD) {
      return "invalid" === DD.reason || "notYetRedeemable" === DD.reason
    }
  },
  39906: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      f: () => cD,
      g: () => kD,
      h: () => vD,
      i: () => TD
    });
    const cD = "/index/gift-cards/redeem",
      mD = "/index/gift-cards/purchased",
      kD = "giftCardRedeem:tooFast";

    function TD(DD) {
      return "notRequired" !== (null === DD || void 0 === DD ? void 0 : DD.cancellationWaiver)
    }
    const vD = {
      cancellationWaiver: "1"
    }
  },
  39917: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => vD,
      f: () => TD
    });
    const cD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      mD = 16,
      kD = 4;

    function TD(DD) {
      const ED = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (ED.length !== mD) return null;
      for (const aD of ED)
        if (!cD.includes(aD)) return null;
      return ED
    }

    function vD(DD) {
      const ED = [];
      for (let aD = 0; aD < DD.length; aD += kD) ED.push(DD.slice(aD, aD + kD));
      return ED.join("-")
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);