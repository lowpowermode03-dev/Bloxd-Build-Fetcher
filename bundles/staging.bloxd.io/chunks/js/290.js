export const id = 290;
export const ids = [290];
export const modules = {
  39589: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => hm
    });
    var am = Qm(54),
      Xm = Qm(39605),
      Om = Qm(16),
      nm = Qm(1469),
      gm = Qm(5522),
      Ym = Qm(7863),
      cm = Qm(1940),
      Km = Qm(3041),
      ym = Qm(1949),
      em = Qm(4998),
      Fm = Qm(1934),
      bm = Qm(1577),
      Vm = Qm(2307),
      Dm = Qm(3062),
      um = Qm(3112),
      Pm = Qm(1394),
      tm = Qm(433),
      Jm = Qm(1485),
      Am = Qm(1397),
      Zm = Qm(39594),
      km = Qm(2567);
    const om = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function Sm(mm, xm, Qm) {
      let am, Xm;
      try {
        am = await xm()
      } catch (nm) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", nm), nm instanceof km.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Xm = await mm(Zm.i, {
          code: Qm,
          trafficCode: am
        })
      } catch (nm) {
        return nm instanceof tm.d && 435 === nm.httpCode && nm.errorMessageForUser === Zm.l ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", nm), {
          ok: !1,
          reason: "failed"
        })
      }
      const Om = function(mm) {
        if ("object" !== typeof mm || null === mm) return null;
        const xm = mm;
        if (!0 === xm.ok) {
          if ("number" !== typeof xm.gems || "number" !== typeof xm.balance) return null;
          const mm = {
            ok: !0,
            gems: xm.gems,
            balance: xm.balance
          };
          return !0 === xm.alreadyRedeemed ? {
            ...mm,
            alreadyRedeemed: !0
          } : mm
        }
        if (!1 !== xm.ok || "string" !== typeof xm.reason) return null;
        switch (xm.reason) {
          case "notYetRedeemable":
            return "number" === typeof xm.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: xm.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof xm.retryAt ? {
              ok: !1,
              reason: xm.reason,
              retryAt: xm.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: om.has(xm.reason) ? xm.reason : "unavailable"
        }
      }(Xm);
      return null === Om ? (console.error("Redeeming a gift card got an answer it can't read:", Xm), {
        ok: !1,
        reason: "failed"
      }) : Om
    }
    var Tm = Qm(39586),
      rm = Qm(39597),
      dm = Qm(1375);
    const sm = 6e4,
      Gm = 5e3;

    function fm(mm) {
      return null === (0, Xm.g)(mm) && mm.replace(/[\s-]/g, "").length >= Xm.b
    }

    function hm(mm) {
      let {
        initialCode: xm,
        onSpend: Qm
      } = mm;
      const {
        t: Zm
      } = (0, nm.A)(), km = function() {
        const mm = (0, Tm.b)(),
          [xm, Qm] = (0, am.useState)(!1);
        return (0, am.useEffect)((() => {
          if (null !== mm) return;
          const xm = setTimeout((() => {
            Qm(!0)
          }), Gm);
          return () => {
            clearTimeout(xm)
          }
        }), [mm]), null !== mm && void 0 !== mm ? mm : xm ? "on" : null
      }(), {
        userContext: om,
        isUserContextUpdating: hm
      } = (0, Pm.d)(), {
        gameState: Um
      } = (0, Om.s)(["gameState"]), Nm = (0, um.d)(), [wm, Im] = (0, am.useState)((() => function(mm) {
        if (null === mm) return "";
        const xm = (0, Xm.g)(mm);
        return null === xm ? mm : (0, Xm.f)(xm)
      }(xm))), [Em, Bm] = (0, am.useState)({
        kind: "enter"
      }), [pm, lm] = (0, am.useState)(!1), [Mm, im] = (0, am.useState)(null), [Wm, jm] = (0, am.useState)(null), [qm, zm] = (0, am.useState)(0), Lm = (0, am.useRef)(null), Cm = (0, am.useRef)(new Set), Rm = (0, Xm.g)(wm), Hm = om.isLoggedIn();
      (0, am.useEffect)((() => {
        im(null)
      }), [Hm]), (0, am.useEffect)((() => {
        if (null === Wm) return;
        const mm = setTimeout((() => {
          jm(null)
        }), sm);
        return () => {
          clearTimeout(mm)
        }
      }), [Wm]);
      const mx = null === Mm || void 0 === Mm ? void 0 : Mm.reason;
      if ((0, am.useEffect)((() => {
          var mm, xm;
          "enter" === Em.kind && "invalid" === mx && (null === (mm = Lm.current) || void 0 === mm || mm.focus(), null === (xm = Lm.current) || void 0 === xm || xm.select())
        }), [Em.kind, mx]), "on" !== km) return (0, dm.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, dm.jsx)(bm.c, {
          children: Zm("giftCardRedeem:title")
        }), null === km ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Zm("offSite" === km ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function xx() {
        if (null === Rm || pm) return;
        lm(!0), im(null);
        const mm = await
        function(mm) {
          return Sm(((mm, xm) => (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Jm.clientSideServerUrls.indexUrl}${mm}`, xm, {
            retries: 1,
            onFailedAttempt: mm => {
              if (!(mm instanceof tm.d && 401 === mm.httpCode)) throw mm
            }
          })), (async () => await (await Am.userContextManager.getCurrentUserContext()).getTrafficCode()), mm)
        }(Rm), xm = !0 === mm.ok ? null : mm, Qm = "failed" === (null === xm || void 0 === xm ? void 0 : xm.reason) && !0 !== xm.unsent;
        if ((null === xm || Qm) && gm.premiumCurrencyWalletStore.refresh(), Nm.current) {
          if (lm(!1), Qm && Cm.current.add(Rm), !0 === mm.ok) {
            const xm = !0 === mm.alreadyRedeemed && !Cm.current.has(Rm);
            return Cm.current.delete(Rm), Bm({
              kind: "done",
              gems: mm.gems,
              balance: mm.balance,
              alreadyRedeemed: xm
            }), void(xm || zm((mm => mm + 1)))
          }
          im(xm), (0, rm.i)(xm) && (jm(Rm), Bm({
            kind: "enter"
          }))
        }
      }
      const Qx = Mm && (0, dm.jsx)("div", {
          className: ("notYetRedeemable" === Mm.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, rm.c)(Zm, Mm)
        }),
        ax = (0, dm.jsx)(Dm.e, {
          disabled: pm,
          onClick: () => {
            im(null), Bm({
              kind: "enter"
            })
          },
          children: Zm("giftCardRedeem:changeCode")
        });
      if ("done" === Em.kind) return (0, dm.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, dm.jsx)(cm.d, {
          showSignal: qm
        }), Em.alreadyRedeemed ? (0, dm.jsxs)(dm.Fragment, {
          children: [(0, dm.jsx)(bm.c, {
            children: Zm("giftCardRedeem:title")
          }), (0, dm.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Zm("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, dm.jsxs)(dm.Fragment, {
          children: [(0, dm.jsx)(bm.c, {
            children: Zm("giftCardRedeem:doneTitle")
          }), (0, dm.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, dm.jsx)(em.j, {
              amount: Em.gems
            })]
          })]
        }), (0, dm.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Zm("giftCardRedeem:balance"), " ", (0, dm.jsx)(em.j, {
            amount: Em.balance
          })]
        }), (0, dm.jsx)(Fm.l, {
          className: "GiftCardRedeemPrimary",
          onClick: Qm,
          children: Zm("giftCardRedeem:spend")
        }), (0, dm.jsx)(Dm.e, {
          onClick: () => {
            Im(""), Bm({
              kind: "enter"
            })
          },
          children: Zm("giftCardRedeem:another")
        })]
      });
      if ("confirm" === Em.kind && (hm || !Hm)) return (0, dm.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, dm.jsx)(bm.c, {
          children: Zm("giftCardRedeem:loginTitle")
        }), hm ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsxs)(dm.Fragment, {
          children: [(0, dm.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Zm("giftCardRedeem:loginText")
          }), (0, dm.jsx)(Km.b, {
            showProgressUpdateMessage: !1
          })]
        }), ax]
      });
      if ("confirm" === Em.kind && null !== Rm) {
        const mm = om.getPlayerName();
        return (0, dm.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, dm.jsx)(bm.c, {
            children: Zm("giftCardRedeem:title")
          }), (0, dm.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Zm("giftCardRedeem:confirmTo", {
              name: mm
            })
          }), (0, dm.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Xm.f)(Rm)
          }), Qx, (0, dm.jsx)(Fm.l, {
            className: "GiftCardRedeemPrimary",
            loading: pm,
            padDefaultFocus: !0,
            onClick: () => {
              xx()
            },
            children: Zm("giftCardRedeem:redeem")
          }), (0, dm.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [ax, !(0, Om.i)(Um) && (0, dm.jsx)(Dm.e, {
              disabled: pm,
              onClick: () => {
                (0, Ym.f)(om.whamm)
              },
              children: Zm("giftCardRedeem:switchAccount", {
                name: mm
              })
            })]
          })]
        })
      }
      const Xx = null !== Rm && Rm !== Wm,
        Ox = () => {
          Xx && (im(null), Bm({
            kind: "confirm"
          }))
        };
      return (0, dm.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, dm.jsx)(bm.c, {
          children: Zm("giftCardRedeem:title")
        }), (0, dm.jsx)(Vm.b, {
          className: "GiftCardRedeemInput",
          domRef: Lm,
          defaultValue: wm,
          placeholderText: Zm("giftCardRedeem:codePlaceholder"),
          ariaLabel: Zm("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: mm => {
            Im(mm), null === Mm || null !== Wm && (0, Xm.g)(mm) === Wm || im(null)
          },
          onEnter: Ox
        }), Qx, null === Mm && fm(wm) && (0, dm.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Zm("giftCardRedeem:codeShape")
        }), (0, dm.jsx)(Fm.l, {
          className: "GiftCardRedeemPrimary",
          disabled: !Xx,
          onClick: Ox,
          children: Zm("general:continue")
        })]
      })
    }
  },
  39586: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      e: () => nm
    });
    var am = Qm(89),
      Xm = Qm(4985);

    function Om() {
      const mm = am.featureFlags.isOwnTopLevelSite,
        xm = Xm.b.useAnswer(mm);
      return mm ? null === xm ? null : xm ? "on" : "off" : "offSite"
    }

    function nm() {
      return "on" === Om()
    }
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
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);