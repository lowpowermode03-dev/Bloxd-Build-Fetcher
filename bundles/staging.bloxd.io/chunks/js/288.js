export const id = 288;
export const ids = [288];
export const modules = {
  39723: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Aw
    });
    var sw = xw(66),
      Kw = xw(39737),
      ow = xw(14),
      vw = xw(1567),
      Ow = xw(5410),
      Ww = xw(7842),
      Sw = xw(2055),
      Cw = xw(3166),
      Hw = xw(2059),
      bw = xw(4943),
      mw = xw(2053),
      Dw = xw(1685),
      Yw = xw(2456),
      tw = xw(3179),
      Mw = xw(3215),
      nw = xw(1473),
      Vw = xw(456),
      Iw = xw(1584),
      Nw = xw(1481),
      Pw = xw(39729),
      yw = xw(2697);
    const Ew = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function fw(ww, dw, xw) {
      let sw, Kw;
      try {
        sw = await dw()
      } catch (vw) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", vw), vw instanceof yw.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Kw = await ww(Pw.f, {
          code: xw,
          trafficCode: sw
        })
      } catch (vw) {
        return vw instanceof Vw.d && 435 === vw.httpCode && vw.errorMessageForUser === Pw.h ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", vw), {
          ok: !1,
          reason: "failed"
        })
      }
      const ow = function(ww) {
        if ("object" !== typeof ww || null === ww) return null;
        const dw = ww;
        if (!0 === dw.ok) {
          if ("number" !== typeof dw.gems || "number" !== typeof dw.balance) return null;
          const ww = {
            ok: !0,
            gems: dw.gems,
            balance: dw.balance
          };
          return !0 === dw.alreadyRedeemed ? {
            ...ww,
            alreadyRedeemed: !0
          } : ww
        }
        if (!1 !== dw.ok || "string" !== typeof dw.reason) return null;
        switch (dw.reason) {
          case "notYetRedeemable":
            return "number" === typeof dw.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: dw.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof dw.retryAt ? {
              ok: !1,
              reason: dw.reason,
              retryAt: dw.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: Ew.has(dw.reason) ? dw.reason : "unavailable"
        }
      }(Kw);
      return null === ow ? (console.error("Redeeming a gift card got an answer it can't read:", Kw), {
        ok: !1,
        reason: "failed"
      }) : ow
    }
    var Jw = xw(39720),
      pw = xw(39735),
      Tw = xw(1446);
    const Uw = 6e4,
      iw = 5e3;

    function aw(ww) {
      return null === (0, Kw.g)(ww) && ww.replace(/[\s-]/g, "").length >= Kw.d
    }

    function Aw(ww) {
      let {
        initialCode: dw,
        onSpend: xw
      } = ww;
      const {
        t: Pw
      } = (0, vw.I)(), yw = function() {
        const ww = (0, Jw.b)(),
          [dw, xw] = (0, sw.useState)(!1);
        return (0, sw.useEffect)((() => {
          if (null !== ww) return;
          const dw = setTimeout((() => {
            xw(!0)
          }), iw);
          return () => {
            clearTimeout(dw)
          }
        }), [ww]), null !== ww && void 0 !== ww ? ww : dw ? "on" : null
      }(), {
        userContext: Ew,
        isUserContextUpdating: Aw
      } = (0, nw.b)(), {
        gameState: jw
      } = (0, ow.o)(["gameState"]), hw = (0, Mw.e)(), [qw, uw] = (0, sw.useState)((() => function(ww) {
        if (null === ww) return "";
        const dw = (0, Kw.g)(ww);
        return null === dw ? ww : (0, Kw.e)(dw)
      }(dw))), [rw, lw] = (0, sw.useState)({
        kind: "enter"
      }), [kw, Qw] = (0, sw.useState)(!1), [Rw, zw] = (0, sw.useState)(null), [ew, Gw] = (0, sw.useState)(null), [Fw, Zw] = (0, sw.useState)(0), Xw = (0, sw.useRef)(null), Bw = (0, sw.useRef)(new Set), Lw = (0, Kw.g)(qw), gw = Ew.isLoggedIn();
      (0, sw.useEffect)((() => {
        zw(null)
      }), [gw]), (0, sw.useEffect)((() => {
        if (null === ew) return;
        const ww = setTimeout((() => {
          Gw(null)
        }), Uw);
        return () => {
          clearTimeout(ww)
        }
      }), [ew]);
      const wd = null === Rw || void 0 === Rw ? void 0 : Rw.reason;
      if ((0, sw.useEffect)((() => {
          var ww, dw;
          "enter" === rw.kind && "invalid" === wd && (null === (ww = Xw.current) || void 0 === ww || ww.focus(), null === (dw = Xw.current) || void 0 === dw || dw.select())
        }), [rw.kind, wd]), "on" !== yw) return (0, Tw.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, Tw.jsx)(Dw.d, {
          children: Pw("giftCardRedeem:title")
        }), null === yw ? (0, Tw.jsx)(Hw.b, {}) : (0, Tw.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Pw("offSite" === yw ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function dd() {
        if (null === Lw || kw) return;
        Qw(!0), zw(null);
        const ww = await
        function(ww) {
          return fw(((ww, dw) => (0, Nw.postJsonWithMetricsCookiesAndJsonResponse)(`${Iw.clientSideServerUrls.indexUrl}${ww}`, dw, {
            retries: 1,
            onFailedAttempt: ww => {
              if (!(ww instanceof Vw.d && 401 === ww.httpCode)) throw ww
            }
          })), (async () => await (await Nw.userContextManager.getCurrentUserContext()).getTrafficCode()), ww)
        }(Lw), dw = !0 === ww.ok ? null : ww, xw = "failed" === (null === dw || void 0 === dw ? void 0 : dw.reason) && !0 !== dw.unsent;
        if ((null === dw || xw) && Ow.premiumCurrencyWalletStore.refresh(), hw.current) {
          if (Qw(!1), xw && Bw.current.add(Lw), !0 === ww.ok) {
            const dw = !0 === ww.alreadyRedeemed && !Bw.current.has(Lw);
            return Bw.current.delete(Lw), lw({
              kind: "done",
              gems: ww.gems,
              balance: ww.balance,
              alreadyRedeemed: dw
            }), void(dw || Zw((ww => ww + 1)))
          }
          zw(dw), (0, pw.i)(dw) && (Gw(Lw), lw({
            kind: "enter"
          }))
        }
      }
      const xd = Rw && (0, Tw.jsx)("div", {
          className: ("notYetRedeemable" === Rw.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, pw.d)(Pw, Rw)
        }),
        sd = (0, Tw.jsx)(tw.b, {
          disabled: kw,
          onClick: () => {
            zw(null), lw({
              kind: "enter"
            })
          },
          children: Pw("giftCardRedeem:changeCode")
        });
      if ("done" === rw.kind) return (0, Tw.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, Tw.jsx)(Sw.b, {
          showSignal: Fw
        }), rw.alreadyRedeemed ? (0, Tw.jsxs)(Tw.Fragment, {
          children: [(0, Tw.jsx)(Dw.d, {
            children: Pw("giftCardRedeem:title")
          }), (0, Tw.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Pw("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, Tw.jsxs)(Tw.Fragment, {
          children: [(0, Tw.jsx)(Dw.d, {
            children: Pw("giftCardRedeem:doneTitle")
          }), (0, Tw.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, Tw.jsx)(bw.i, {
              amount: rw.gems
            })]
          })]
        }), (0, Tw.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Pw("giftCardRedeem:balance"), " ", (0, Tw.jsx)(bw.i, {
            amount: rw.balance
          })]
        }), (0, Tw.jsx)(mw.m, {
          className: "GiftCardRedeemPrimary",
          onClick: xw,
          children: Pw("giftCardRedeem:spend")
        }), (0, Tw.jsx)(tw.b, {
          onClick: () => {
            uw(""), lw({
              kind: "enter"
            })
          },
          children: Pw("giftCardRedeem:another")
        })]
      });
      if ("confirm" === rw.kind && (Aw || !gw)) return (0, Tw.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, Tw.jsx)(Dw.d, {
          children: Pw("giftCardRedeem:loginTitle")
        }), Aw ? (0, Tw.jsx)(Hw.b, {}) : (0, Tw.jsxs)(Tw.Fragment, {
          children: [(0, Tw.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Pw("giftCardRedeem:loginText")
          }), (0, Tw.jsx)(Cw.c, {
            showProgressUpdateMessage: !1
          })]
        }), sd]
      });
      if ("confirm" === rw.kind && null !== Lw) {
        const ww = Ew.getPlayerName();
        return (0, Tw.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, Tw.jsx)(Dw.d, {
            children: Pw("giftCardRedeem:title")
          }), (0, Tw.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Pw("giftCardRedeem:confirmTo", {
              name: ww
            })
          }), (0, Tw.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Kw.e)(Lw)
          }), xd, (0, Tw.jsx)(mw.m, {
            className: "GiftCardRedeemPrimary",
            loading: kw,
            padDefaultFocus: !0,
            onClick: () => {
              dd()
            },
            children: Pw("giftCardRedeem:redeem")
          }), (0, Tw.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [sd, !(0, ow.e)(jw) && (0, Tw.jsx)(tw.b, {
              disabled: kw,
              onClick: () => {
                (0, Ww.i)(Ew.whamm)
              },
              children: Pw("giftCardRedeem:switchAccount", {
                name: ww
              })
            })]
          })]
        })
      }
      const Kd = null !== Lw && Lw !== ew,
        od = () => {
          Kd && (zw(null), lw({
            kind: "confirm"
          }))
        };
      return (0, Tw.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, Tw.jsx)(Dw.d, {
          children: Pw("giftCardRedeem:title")
        }), (0, Tw.jsx)(Yw.b, {
          className: "GiftCardRedeemInput",
          domRef: Xw,
          defaultValue: qw,
          placeholderText: Pw("giftCardRedeem:codePlaceholder"),
          ariaLabel: Pw("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: ww => {
            uw(ww), null === Rw || null !== ew && (0, Kw.g)(ww) === ew || zw(null)
          },
          onEnter: od
        }), xd, null === Rw && aw(qw) && (0, Tw.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Pw("giftCardRedeem:codeShape")
        }), (0, Tw.jsx)(mw.m, {
          className: "GiftCardRedeemPrimary",
          disabled: !Kd,
          onClick: od,
          children: Pw("general:continue")
        })]
      })
    }
  },
  39720: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      f: () => vw
    });
    var sw = xw(106),
      Kw = xw(4923);

    function ow() {
      const ww = sw.featureFlags.isOwnTopLevelSite,
        dw = Kw.c.useAnswer(ww);
      return ww ? null === dw ? null : dw ? "on" : "off" : "offSite"
    }

    function vw() {
      return "on" === ow()
    }
  },
  39735: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => Kw,
      i: () => Ow
    });
    var sw = xw(39729);

    function Kw(ww) {
      return new Date(ww).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function ow(ww) {
      const dw = new Date(ww);
      return dw.toDateString() === (new Date).toDateString() ? dw.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Kw(ww)
    }

    function vw(ww, dw) {
      switch (dw.reason) {
        case "notYetRedeemable":
          return ww("giftCardRedeem:notYetRedeemable", {
            time: Kw(dw.redeemableAt)
          });
        case "verifyHuman":
          return ww("accountRecovery:verifyHuman");
        case "tooFast":
          return ww(sw.h);
        case "rateLimited":
        case "dailyLimit":
          return ww(`giftCardRedeem:${dw.reason}`, {
            time: ow(dw.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ww(`giftCardRedeem:${dw.reason}`)
      }
    }

    function Ow(ww) {
      return "invalid" === ww.reason || "notYetRedeemable" === ww.reason
    }
  },
  39729: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => sw,
      h: () => ow,
      j: () => Ow,
      l: () => vw
    });
    const sw = "/index/gift-cards/redeem",
      Kw = "/index/gift-cards/purchased",
      ow = "giftCardRedeem:tooFast";

    function vw(ww) {
      return "notRequired" !== (null === ww || void 0 === ww ? void 0 : ww.cancellationWaiver)
    }
    const Ow = {
      cancellationWaiver: "1"
    }
  },
  39737: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      e: () => Ow,
      g: () => vw
    });
    const sw = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Kw = 16,
      ow = 4;

    function vw(ww) {
      const dw = ww.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (dw.length !== Kw) return null;
      for (const xw of dw)
        if (!sw.includes(xw)) return null;
      return dw
    }

    function Ow(ww) {
      const dw = [];
      for (let xw = 0; xw < ww.length; xw += ow) dw.push(ww.slice(xw, xw + ow));
      return dw.join("-")
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);