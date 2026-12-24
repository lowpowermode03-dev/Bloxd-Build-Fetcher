export const id = 285;
export const ids = [285];
export const modules = {
  39153: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ei
    });
    var ei = Ui(80),
      Ri = Ui(39166),
      Wi = Ui(22),
      mi = Ui(1470),
      li = Ui(4941),
      Gi = Ui(7500),
      Ii = Ui(1948),
      vi = Ui(2975),
      Si = Ui(1956),
      Pi = Ui(4469),
      Di = Ui(1939),
      Zi = Ui(1590),
      Xi = Ui(2304),
      Qi = Ui(2990),
      zi = Ui(3028),
      Yi = Ui(1397),
      di = Ui(433),
      si = Ui(1478),
      Oi = Ui(1399),
      ti = Ui(39156),
      Ti = Ui(2473);
    const qi = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function gi(ii, ui, Ui) {
      let ei, Ri;
      try {
        ei = await ui()
      } catch (mi) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", mi), mi instanceof Ti.c ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Ri = await ii(ti.h, {
          code: Ui,
          trafficCode: ei
        })
      } catch (mi) {
        return mi instanceof di.d && 435 === mi.httpCode && mi.errorMessageForUser === ti.i ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", mi), {
          ok: !1,
          reason: "failed"
        })
      }
      const Wi = function(ii) {
        if ("object" !== typeof ii || null === ii) return null;
        const ui = ii;
        if (!0 === ui.ok) {
          if ("number" !== typeof ui.gems || "number" !== typeof ui.balance) return null;
          const ii = {
            ok: !0,
            gems: ui.gems,
            balance: ui.balance
          };
          return !0 === ui.alreadyRedeemed ? {
            ...ii,
            alreadyRedeemed: !0
          } : ii
        }
        if (!1 !== ui.ok || "string" !== typeof ui.reason) return null;
        switch (ui.reason) {
          case "notYetRedeemable":
            return "number" === typeof ui.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: ui.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof ui.retryAt ? {
              ok: !1,
              reason: ui.reason,
              retryAt: ui.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: qi.has(ui.reason) ? ui.reason : "unavailable"
        }
      }(Ri);
      return null === Wi ? (console.error("Redeeming a gift card got an answer it can't read:", Ri), {
        ok: !1,
        reason: "failed"
      }) : Wi
    }
    var ri = Ui(39145),
      ki = Ui(39163),
      ji = Ui(1366);
    const ni = 6e4,
      Vi = 5e3;

    function Hi(ii) {
      return null === (0, Ri.i)(ii) && ii.replace(/[\s-]/g, "").length >= Ri.c
    }

    function Ei(ii) {
      let {
        initialCode: ui,
        onSpend: Ui
      } = ii;
      const {
        t: ti
      } = (0, mi.H)(), Ti = function() {
        const ii = (0, ri.e)(),
          [ui, Ui] = (0, ei.useState)(!1);
        return (0, ei.useEffect)((() => {
          if (null !== ii) return;
          const ui = setTimeout((() => {
            Ui(!0)
          }), Vi);
          return () => {
            clearTimeout(ui)
          }
        }), [ii]), null !== ii && void 0 !== ii ? ii : ui ? "on" : null
      }(), {
        userContext: qi,
        isUserContextUpdating: Ei
      } = (0, Yi.d)(), {
        gameState: fi
      } = (0, Wi.j)(["gameState"]), Ni = (0, zi.d)(), [yi, Ki] = (0, ei.useState)((() => function(ii) {
        if (null === ii) return "";
        const ui = (0, Ri.i)(ii);
        return null === ui ? ii : (0, Ri.f)(ui)
      }(ui))), [ci, oi] = (0, ei.useState)({
        kind: "enter"
      }), [Fi, xi] = (0, ei.useState)(!1), [ai, Ai] = (0, ei.useState)(null), [Mi, bi] = (0, ei.useState)(null), [Ji, wi] = (0, ei.useState)(0), Bi = (0, ei.useRef)(null), Li = (0, ei.useRef)(new Set), Ci = (0, Ri.i)(yi), iu = qi.isLoggedIn();
      (0, ei.useEffect)((() => {
        Ai(null)
      }), [iu]), (0, ei.useEffect)((() => {
        if (null === Mi) return;
        const ii = setTimeout((() => {
          bi(null)
        }), ni);
        return () => {
          clearTimeout(ii)
        }
      }), [Mi]);
      const uu = null === ai || void 0 === ai ? void 0 : ai.reason;
      if ((0, ei.useEffect)((() => {
          var ii, ui;
          "enter" === ci.kind && "invalid" === uu && (null === (ii = Bi.current) || void 0 === ii || ii.focus(), null === (ui = Bi.current) || void 0 === ui || ui.select())
        }), [ci.kind, uu]), "on" !== Ti) return (0, ji.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ji.jsx)(Zi.c, {
          children: ti("giftCardRedeem:title")
        }), null === Ti ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsx)("div", {
          className: "GiftCardRedeemText",
          children: ti("offSite" === Ti ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function Uu() {
        if (null === Ci || Fi) return;
        xi(!0), Ai(null);
        const ii = await
        function(ii) {
          return gi(((ii, ui) => (0, Oi.postJsonWithMetricsCookiesAndJsonResponse)(`${si.clientSideServerUrls.indexUrl}${ii}`, ui, {
            retries: 1,
            onFailedAttempt: ii => {
              if (!(ii instanceof di.d && 401 === ii.httpCode)) throw ii
            }
          })), (async () => await (await Oi.userContextManager.getCurrentUserContext()).getTrafficCode()), ii)
        }(Ci), ui = !0 === ii.ok ? null : ii, Ui = "failed" === (null === ui || void 0 === ui ? void 0 : ui.reason) && !0 !== ui.unsent;
        if ((null === ui || Ui) && li.premiumCurrencyWalletStore.refresh(), Ni.current) {
          if (xi(!1), Ui && Li.current.add(Ci), !0 === ii.ok) {
            const ui = !0 === ii.alreadyRedeemed && !Li.current.has(Ci);
            return Li.current.delete(Ci), oi({
              kind: "done",
              gems: ii.gems,
              balance: ii.balance,
              alreadyRedeemed: ui
            }), void(ui || wi((ii => ii + 1)))
          }
          Ai(ui), (0, ki.f)(ui) && (bi(Ci), oi({
            kind: "enter"
          }))
        }
      }
      const eu = ai && (0, ji.jsx)("div", {
          className: ("notYetRedeemable" === ai.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, ki.d)(ti, ai)
        }),
        Ru = (0, ji.jsx)(Qi.d, {
          disabled: Fi,
          onClick: () => {
            Ai(null), oi({
              kind: "enter"
            })
          },
          children: ti("giftCardRedeem:changeCode")
        });
      if ("done" === ci.kind) return (0, ji.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, ji.jsx)(Ii.c, {
          showSignal: Ji
        }), ci.alreadyRedeemed ? (0, ji.jsxs)(ji.Fragment, {
          children: [(0, ji.jsx)(Zi.c, {
            children: ti("giftCardRedeem:title")
          }), (0, ji.jsx)("div", {
            className: "GiftCardRedeemText",
            children: ti("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, ji.jsxs)(ji.Fragment, {
          children: [(0, ji.jsx)(Zi.c, {
            children: ti("giftCardRedeem:doneTitle")
          }), (0, ji.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, ji.jsx)(Pi.h, {
              amount: ci.gems
            })]
          })]
        }), (0, ji.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [ti("giftCardRedeem:balance"), " ", (0, ji.jsx)(Pi.h, {
            amount: ci.balance
          })]
        }), (0, ji.jsx)(Di.j, {
          className: "GiftCardRedeemPrimary",
          onClick: Ui,
          children: ti("giftCardRedeem:spend")
        }), (0, ji.jsx)(Qi.d, {
          onClick: () => {
            Ki(""), oi({
              kind: "enter"
            })
          },
          children: ti("giftCardRedeem:another")
        })]
      });
      if ("confirm" === ci.kind && (Ei || !iu)) return (0, ji.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ji.jsx)(Zi.c, {
          children: ti("giftCardRedeem:loginTitle")
        }), Ei ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsxs)(ji.Fragment, {
          children: [(0, ji.jsx)("div", {
            className: "GiftCardRedeemText",
            children: ti("giftCardRedeem:loginText")
          }), (0, ji.jsx)(vi.e, {
            showProgressUpdateMessage: !1
          })]
        }), Ru]
      });
      if ("confirm" === ci.kind && null !== Ci) {
        const ii = qi.getPlayerName();
        return (0, ji.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, ji.jsx)(Zi.c, {
            children: ti("giftCardRedeem:title")
          }), (0, ji.jsx)("div", {
            className: "GiftCardRedeemText",
            children: ti("giftCardRedeem:confirmTo", {
              name: ii
            })
          }), (0, ji.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Ri.f)(Ci)
          }), eu, (0, ji.jsx)(Di.j, {
            className: "GiftCardRedeemPrimary",
            loading: Fi,
            padDefaultFocus: !0,
            onClick: () => {
              Uu()
            },
            children: ti("giftCardRedeem:redeem")
          }), (0, ji.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [Ru, !(0, Wi.e)(fi) && (0, ji.jsx)(Qi.d, {
              disabled: Fi,
              onClick: () => {
                (0, Gi.f)(qi.whamm)
              },
              children: ti("giftCardRedeem:switchAccount", {
                name: ii
              })
            })]
          })]
        })
      }
      const Wu = null !== Ci && Ci !== Mi,
        mu = () => {
          Wu && (Ai(null), oi({
            kind: "confirm"
          }))
        };
      return (0, ji.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, ji.jsx)(Zi.c, {
          children: ti("giftCardRedeem:title")
        }), (0, ji.jsx)(Xi.c, {
          className: "GiftCardRedeemInput",
          domRef: Bi,
          defaultValue: yi,
          placeholderText: ti("giftCardRedeem:codePlaceholder"),
          ariaLabel: ti("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: ii => {
            Ki(ii), null === ai || null !== Mi && (0, Ri.i)(ii) === Mi || Ai(null)
          },
          onEnter: mu
        }), eu, null === ai && Hi(yi) && (0, ji.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: ti("giftCardRedeem:codeShape")
        }), (0, ji.jsx)(Di.j, {
          className: "GiftCardRedeemPrimary",
          disabled: !Wu,
          onClick: mu,
          children: ti("general:continue")
        })]
      })
    }
  },
  39145: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      g: () => mi
    });
    var ei = Ui(121),
      Ri = Ui(4439);

    function Wi() {
      const ii = ei.featureFlags.isOwnTopLevelSite,
        ui = Ri.c.useAnswer(ii);
      return ii ? null === ui ? null : ui ? "on" : "off" : "offSite"
    }

    function mi() {
      return "on" === Wi()
    }
  },
  39163: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      e: () => Ri,
      f: () => li
    });
    var ei = Ui(39156);

    function Ri(ii) {
      return new Date(ii).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Wi(ii) {
      const ui = new Date(ii);
      return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Ri(ii)
    }

    function mi(ii, ui) {
      switch (ui.reason) {
        case "notYetRedeemable":
          return ii("giftCardRedeem:notYetRedeemable", {
            time: Ri(ui.redeemableAt)
          });
        case "verifyHuman":
          return ii("accountRecovery:verifyHuman");
        case "tooFast":
          return ii(ei.i);
        case "rateLimited":
        case "dailyLimit":
          return ii(`giftCardRedeem:${ui.reason}`, {
            time: Wi(ui.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ii(`giftCardRedeem:${ui.reason}`)
      }
    }

    function li(ii) {
      return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
    }
  },
  39156: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      h: () => ei,
      i: () => Wi,
      k: () => li,
      n: () => mi
    });
    const ei = "/index/gift-cards/redeem",
      Ri = "/index/gift-cards/purchased",
      Wi = "giftCardRedeem:tooFast";

    function mi(ii) {
      return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
    }
    const li = {
      cancellationWaiver: "1"
    }
  },
  39166: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => li,
      i: () => mi
    });
    const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Ri = 16,
      Wi = 4;

    function mi(ii) {
      const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (ui.length !== Ri) return null;
      for (const Ui of ui)
        if (!ei.includes(Ui)) return null;
      return ui
    }

    function li(ii) {
      const ui = [];
      for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
      return ui.join("-")
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);