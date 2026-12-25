export const id = 285;
export const ids = [285];
export const modules = {
  39206: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => pt
    });
    var kt = Bt(69),
      St = Bt(39221),
      Nt = Bt(13),
      gt = Bt(1452),
      Lt = Bt(4825),
      Yt = Bt(7387),
      Dt = Bt(1908),
      dt = Bt(2923),
      xt = Bt(1912),
      nt = Bt(4354),
      Ut = Bt(1902),
      Mt = Bt(1577),
      it = Bt(2241),
      Wt = Bt(2939),
      ft = Bt(2976),
      Kt = Bt(1366),
      Zt = Bt(459),
      Xt = Bt(1465),
      Qt = Bt(1375),
      wt = Bt(39210),
      ht = Bt(2431);
    const Ot = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function jt(tt, rt, Bt) {
      let kt, St;
      try {
        kt = await rt()
      } catch (gt) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", gt), gt instanceof ht.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        St = await tt(wt.h, {
          code: Bt,
          trafficCode: kt
        })
      } catch (gt) {
        return gt instanceof Zt.c && 435 === gt.httpCode && gt.errorMessageForUser === wt.i ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", gt), {
          ok: !1,
          reason: "failed"
        })
      }
      const Nt = function(tt) {
        if ("object" !== typeof tt || null === tt) return null;
        const rt = tt;
        if (!0 === rt.ok) {
          if ("number" !== typeof rt.gems || "number" !== typeof rt.balance) return null;
          const tt = {
            ok: !0,
            gems: rt.gems,
            balance: rt.balance
          };
          return !0 === rt.alreadyRedeemed ? {
            ...tt,
            alreadyRedeemed: !0
          } : tt
        }
        if (!1 !== rt.ok || "string" !== typeof rt.reason) return null;
        switch (rt.reason) {
          case "notYetRedeemable":
            return "number" === typeof rt.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: rt.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof rt.retryAt ? {
              ok: !1,
              reason: rt.reason,
              retryAt: rt.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: Ot.has(rt.reason) ? rt.reason : "unavailable"
        }
      }(St);
      return null === Nt ? (console.error("Redeeming a gift card got an answer it can't read:", St), {
        ok: !1,
        reason: "failed"
      }) : Nt
    }
    var Pt = Bt(39202),
      ct = Bt(39213),
      bt = Bt(1338);
    const mt = 6e4,
      yt = 5e3;

    function Ft(tt) {
      return null === (0, St.h)(tt) && tt.replace(/[\s-]/g, "").length >= St.b
    }

    function pt(tt) {
      let {
        initialCode: rt,
        onSpend: Bt
      } = tt;
      const {
        t: wt
      } = (0, gt.B)(), ht = function() {
        const tt = (0, Pt.d)(),
          [rt, Bt] = (0, kt.useState)(!1);
        return (0, kt.useEffect)((() => {
          if (null !== tt) return;
          const rt = setTimeout((() => {
            Bt(!0)
          }), yt);
          return () => {
            clearTimeout(rt)
          }
        }), [tt]), null !== tt && void 0 !== tt ? tt : rt ? "on" : null
      }(), {
        userContext: Ot,
        isUserContextUpdating: pt
      } = (0, Kt.e)(), {
        gameState: st
      } = (0, Nt.j)(["gameState"]), Ct = (0, ft.d)(), [Vt, Tt] = (0, kt.useState)((() => function(tt) {
        if (null === tt) return "";
        const rt = (0, St.h)(tt);
        return null === rt ? tt : (0, St.d)(rt)
      }(rt))), [ut, Jt] = (0, kt.useState)({
        kind: "enter"
      }), [At, qt] = (0, kt.useState)(!1), [zt, lt] = (0, kt.useState)(null), [ot, et] = (0, kt.useState)(null), [Ht, vt] = (0, kt.useState)(0), It = (0, kt.useRef)(null), Gt = (0, kt.useRef)(new Set), Rt = (0, St.h)(Vt), Et = Ot.isLoggedIn();
      (0, kt.useEffect)((() => {
        lt(null)
      }), [Et]), (0, kt.useEffect)((() => {
        if (null === ot) return;
        const tt = setTimeout((() => {
          et(null)
        }), mt);
        return () => {
          clearTimeout(tt)
        }
      }), [ot]);
      const tr = null === zt || void 0 === zt ? void 0 : zt.reason;
      if ((0, kt.useEffect)((() => {
          var tt, rt;
          "enter" === ut.kind && "invalid" === tr && (null === (tt = It.current) || void 0 === tt || tt.focus(), null === (rt = It.current) || void 0 === rt || rt.select())
        }), [ut.kind, tr]), "on" !== ht) return (0, bt.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, bt.jsx)(Mt.e, {
          children: wt("giftCardRedeem:title")
        }), null === ht ? (0, bt.jsx)(xt.c, {}) : (0, bt.jsx)("div", {
          className: "GiftCardRedeemText",
          children: wt("offSite" === ht ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function rr() {
        if (null === Rt || At) return;
        qt(!0), lt(null);
        const tt = await
        function(tt) {
          return jt(((tt, rt) => (0, Qt.postJsonWithMetricsCookiesAndJsonResponse)(`${Xt.clientSideServerUrls.indexUrl}${tt}`, rt, {
            retries: 1,
            onFailedAttempt: tt => {
              if (!(tt instanceof Zt.c && 401 === tt.httpCode)) throw tt
            }
          })), (async () => await (await Qt.userContextManager.getCurrentUserContext()).getTrafficCode()), tt)
        }(Rt), rt = !0 === tt.ok ? null : tt, Bt = "failed" === (null === rt || void 0 === rt ? void 0 : rt.reason) && !0 !== rt.unsent;
        if ((null === rt || Bt) && Lt.premiumCurrencyWalletStore.refresh(), Ct.current) {
          if (qt(!1), Bt && Gt.current.add(Rt), !0 === tt.ok) {
            const rt = !0 === tt.alreadyRedeemed && !Gt.current.has(Rt);
            return Gt.current.delete(Rt), Jt({
              kind: "done",
              gems: tt.gems,
              balance: tt.balance,
              alreadyRedeemed: rt
            }), void(rt || vt((tt => tt + 1)))
          }
          lt(rt), (0, ct.j)(rt) && (et(Rt), Jt({
            kind: "enter"
          }))
        }
      }
      const Br = zt && (0, bt.jsx)("div", {
          className: ("notYetRedeemable" === zt.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, ct.e)(wt, zt)
        }),
        kr = (0, bt.jsx)(Wt.e, {
          disabled: At,
          onClick: () => {
            lt(null), Jt({
              kind: "enter"
            })
          },
          children: wt("giftCardRedeem:changeCode")
        });
      if ("done" === ut.kind) return (0, bt.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, bt.jsx)(Dt.e, {
          showSignal: Ht
        }), ut.alreadyRedeemed ? (0, bt.jsxs)(bt.Fragment, {
          children: [(0, bt.jsx)(Mt.e, {
            children: wt("giftCardRedeem:title")
          }), (0, bt.jsx)("div", {
            className: "GiftCardRedeemText",
            children: wt("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, bt.jsxs)(bt.Fragment, {
          children: [(0, bt.jsx)(Mt.e, {
            children: wt("giftCardRedeem:doneTitle")
          }), (0, bt.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, bt.jsx)(nt.h, {
              amount: ut.gems
            })]
          })]
        }), (0, bt.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [wt("giftCardRedeem:balance"), " ", (0, bt.jsx)(nt.h, {
            amount: ut.balance
          })]
        }), (0, bt.jsx)(Ut.l, {
          className: "GiftCardRedeemPrimary",
          onClick: Bt,
          children: wt("giftCardRedeem:spend")
        }), (0, bt.jsx)(Wt.e, {
          onClick: () => {
            Tt(""), Jt({
              kind: "enter"
            })
          },
          children: wt("giftCardRedeem:another")
        })]
      });
      if ("confirm" === ut.kind && (pt || !Et)) return (0, bt.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, bt.jsx)(Mt.e, {
          children: wt("giftCardRedeem:loginTitle")
        }), pt ? (0, bt.jsx)(xt.c, {}) : (0, bt.jsxs)(bt.Fragment, {
          children: [(0, bt.jsx)("div", {
            className: "GiftCardRedeemText",
            children: wt("giftCardRedeem:loginText")
          }), (0, bt.jsx)(dt.e, {
            showProgressUpdateMessage: !1
          })]
        }), kr]
      });
      if ("confirm" === ut.kind && null !== Rt) {
        const tt = Ot.getPlayerName();
        return (0, bt.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, bt.jsx)(Mt.e, {
            children: wt("giftCardRedeem:title")
          }), (0, bt.jsx)("div", {
            className: "GiftCardRedeemText",
            children: wt("giftCardRedeem:confirmTo", {
              name: tt
            })
          }), (0, bt.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, St.d)(Rt)
          }), Br, (0, bt.jsx)(Ut.l, {
            className: "GiftCardRedeemPrimary",
            loading: At,
            padDefaultFocus: !0,
            onClick: () => {
              rr()
            },
            children: wt("giftCardRedeem:redeem")
          }), (0, bt.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [kr, !(0, Nt.g)(st) && (0, bt.jsx)(Wt.e, {
              disabled: At,
              onClick: () => {
                (0, Yt.f)(Ot.whamm)
              },
              children: wt("giftCardRedeem:switchAccount", {
                name: tt
              })
            })]
          })]
        })
      }
      const Sr = null !== Rt && Rt !== ot,
        Nr = () => {
          Sr && (lt(null), Jt({
            kind: "confirm"
          }))
        };
      return (0, bt.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, bt.jsx)(Mt.e, {
          children: wt("giftCardRedeem:title")
        }), (0, bt.jsx)(it.e, {
          className: "GiftCardRedeemInput",
          domRef: It,
          defaultValue: Vt,
          placeholderText: wt("giftCardRedeem:codePlaceholder"),
          ariaLabel: wt("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: tt => {
            Tt(tt), null === zt || null !== ot && (0, St.h)(tt) === ot || lt(null)
          },
          onEnter: Nr
        }), Br, null === zt && Ft(Vt) && (0, bt.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: wt("giftCardRedeem:codeShape")
        }), (0, bt.jsx)(Ut.l, {
          className: "GiftCardRedeemPrimary",
          disabled: !Sr,
          onClick: Nr,
          children: wt("general:continue")
        })]
      })
    }
  },
  39202: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => gt
    });
    var kt = Bt(112),
      St = Bt(4325);

    function Nt() {
      const tt = kt.featureFlags.isOwnTopLevelSite,
        rt = St.d.useAnswer(tt);
      return tt ? null === rt ? null : rt ? "on" : "off" : "offSite"
    }

    function gt() {
      return "on" === Nt()
    }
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
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);