export const id = 292;
export const ids = [292];
export const modules = {
  42186: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Lr
    });
    var kt = Bt(69),
      St = Bt(1989);
    const Nt = "newPlayerDeal",
      gt = 36e5,
      Lt = [4, 12, 20, 20, 30];
    const Yt = 12 * gt;

    function Dt(tt) {
      return tt - Yt
    }

    function dt(tt, rt, Bt) {
      const kt = Dt(Bt);
      return rt >= kt && rt < Bt && (null === tt.lastShownAt || tt.lastShownAt < kt)
    }

    function xt(tt, rt) {
      const {
        arrival: Bt,
        now: kt,
        endsAt: St,
        playedOnDevice: Nt
      } = rt;
      return !(kt >= St || !Nt) && (!(!dt(tt, kt, St) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === Bt && kt - tt.lastShownAt >= (Yt = tt.shownCount, Lt[Math.min(Math.max(Yt, 1), Lt.length) - 1] * gt));
      var Yt
    }
    var nt = Bt(471),
      Ut = Bt(1938),
      Mt = Bt(13),
      it = Bt(2127),
      Wt = Bt(2662),
      ft = Bt(4904),
      Kt = Bt(4913),
      Zt = Bt(2591),
      Xt = Bt(1465),
      Qt = Bt(1375);
    var wt = Bt(1781),
      ht = Bt(31),
      Ot = Bt(1187),
      jt = Bt(3133),
      Pt = Bt(4733),
      ct = Bt(1784),
      bt = Bt(4737),
      mt = Bt(3180),
      yt = Bt(1366),
      Ft = Bt(6871),
      pt = Bt(4794),
      st = Bt(4796),
      Ct = Bt(1452),
      Vt = Bt(1902),
      Tt = Bt(1577),
      ut = Bt(5187),
      Jt = Bt(39478),
      At = Bt(4801),
      qt = Bt(39488),
      zt = Bt(1338);

    function lt(tt) {
      let {
        shownView: rt,
        close: Bt,
        shownAt: St
      } = tt;
      const {
        t: Nt
      } = (0, Ct.B)(), gt = (0, pt.O)(), {
        purchaseUnderWay: Lt,
        notice: Yt,
        needsLogin: Dt,
        buyPack: dt
      } = (0, qt.f)("popup", (() => {
        Bt(!1)
      })), xt = null === gt;
      (0, kt.useEffect)((() => {
        xt && Bt(!1)
      }), [xt, Bt]);
      const nt = null !== gt && void 0 !== gt ? gt : rt;
      (0, qt.g)(nt, Dt), (0, kt.useLayoutEffect)((() => {
        St.current = performance.now()
      }), [St]);
      const Ut = tt => {
        (0, At.k)(St.current, performance.now()) || tt()
      };
      return (0, zt.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, zt.jsx)(Tt.e, {
          children: Nt("newPlayerDeal:title")
        }), (0, zt.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Nt("newPlayerDeal:samePrice")
        }), (0, zt.jsx)(Jt.d, {
          className: "NewPlayerDealClockBig",
          endsAt: nt.endsAt,
          children: (0, zt.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Nt("newPlayerDeal:limit")
          })
        }), (0, zt.jsx)(Jt.h, {
          view: nt,
          needsLogin: Dt,
          busy: Lt,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: tt => {
            Ut((() => {
              dt(nt, tt)
            }))
          }
        }), (0, zt.jsx)(ut.d, {
          notice: Yt,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, zt.jsx)(Vt.j, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Ut((() => {
              Bt(!0)
            }))
          },
          children: Nt("newPlayerDeal:noThanks")
        })]
      })
    }

    function ot(tt) {
      let {
        arm: rt,
        children: Bt
      } = tt;
      return (0, kt.useEffect)((() => {
        (0, pt.I)(!0)
      }), []), (0, pt.S)(rt, "popup"), Bt
    }

    function et(tt) {
      let rt = null;
      const Bt = {
        current: 1 / 0
      };
      let kt = () => {};
      wt.NotificationProvider.showCustomPopup({
        body: St => (kt = St, (0, zt.jsx)(ot, {
          arm: tt.arm,
          children: (0, zt.jsx)(lt, {
            shownView: tt,
            close: tt => {
              rt ??= tt, St()
            },
            shownAt: Bt
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, At.k)(Bt.current, performance.now()) || kt()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Bt => {
        (0, pt.I)(!1), !1 !== rt && "notificationTornDown" !== Bt && (0, pt.F)("new_player_deal.close", (0, At.c)(tt.arm, "popup"))
      }))
    }
    const Ht = 2500,
      vt = 6e4;
    const It = 500,
      Gt = 6e4;

    function Rt(tt) {
      const rt = Date.now() + Gt;
      return new Promise((Bt => {
        const kt = () => {
          tt() ? (0, bt.e)() || wt.NotificationProvider.hasPopup() || (0, ct.l)() || (0, pt.w)() || (0, it.u)() ? Date.now() > rt ? Bt(!1) : setTimeout(kt, It) : Bt(!0) : Bt(!1)
        };
        kt()
      }))
    }
    const Et = "newPlayerDealPointerDeferred_";
    let tr = !1,
      rr = null;

    function Br(tt, rt) {
      var Bt;
      return (null === (Bt = rr) || void 0 === Bt ? void 0 : Bt.accountId) === rt && rr.shownCount === tt.shownCount
    }

    function kr(tt, rt, Bt) {
      return !!Br(rt, Bt) && (rr = null, (0, pt.B)(Bt), et(tt), !0)
    }
    async function Sr(tt, rt, Bt, kt) {
      if (tr) return !1;
      let St;
      tr = !0;
      try {
        St = await async function(tt) {
          const {
            newPlayerDeal: rt,
            counted: Bt
          } = await (0, Qt.postJsonWithMetricsCookiesAndJsonResponse)(`${Xt.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: tt
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: rt,
            counted: !0 === Bt
          }
        }(rt.shownCount)
      } catch (Nt) {
        return console.error("New player deal: counting a showing of its popup failed", Nt), !1
      } finally {
        tr = !1
      }
      return (0, pt.J)(Bt, St.newPlayerDeal), St.counted && null !== St.newPlayerDeal && (rr = {
        accountId: kt,
        shownCount: St.newPlayerDeal.shownCount
      }, (0, jt.j)() && kr(tt, St.newPlayerDeal, kt)), !0
    }
    let Nr = null;

    function gr(tt, rt, Bt, Nt, gt) {
      var Lt;
      const {
        gameState: Yt
      } = (0, Mt.j)(["gameState"]), Ut = (0, jt.e)(Yt, (0, St.q)().pathname), {
        pointing: it
      } = (0, Pt.i)(), Wt = (0, kt.useRef)(it);
      Wt.current = it;
      const ft = (0, kt.useRef)(tt);
      ft.current = tt;
      const Kt = (0, kt.useRef)(rt);
      Kt.current = rt;
      const Xt = (0, kt.useRef)(Bt);
      Xt.current = Bt;
      const [Qt, wt] = (0, kt.useState)(null), ct = (0, kt.useRef)(0), bt = (0, kt.useRef)(0), mt = (0, kt.useRef)(!1), yt = (0, kt.useCallback)((tt => {
        "open" === function(tt) {
          const rt = tt ? (0, Ot.getVisitSessionId)() : (0, Ot.peekVisitSessionId)(),
            Bt = null !== rt && rt === Nr ? "return" : "open";
          return Nr = rt, Bt
        }(tt) && (mt.current = !0), ct.current++, wt({
          seq: ct.current,
          kind: mt.current ? "open" : "return"
        })
      }), []);
      (0, kt.useEffect)((() => {
        if (!Ut) return void wt(null);
        yt(!0);
        const tt = () => {
          "visible" === document.visibilityState && yt(!0)
        };
        return document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        }
      }), [Ut, yt]);
      const Ft = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.endsAt) && void 0 !== Lt ? Lt : null;
      (0, kt.useEffect)((() => {
        if (!Ut || null === Ft) return;
        const tt = Dt(Ft) - Date.now();
        if (tt <= 0 || tt > Zt.e) return;
        const rt = setTimeout((() => {
          yt(!1)
        }), tt);
        return () => {
          clearTimeout(rt)
        }
      }), [Ut, Ft, yt]);
      const pt = null !== tt && null !== Nt && null === gt;
      (0, kt.useEffect)((() => {
        if (null === Qt || !pt || bt.current >= Qt.seq) return;
        const tt = () => ct.current === Qt.seq && (0, jt.j)(),
          rt = setTimeout((() => {
            const rt = ft.current,
              Bt = Kt.current;
            if (null === rt || null === Bt || !tt()) return;
            bt.current = Qt.seq;
            const kt = Date.now(),
              St = Br(Bt, Nt);
            if (!(St || xt(Bt, {
                arrival: Qt.kind,
                now: kt,
                endsAt: rt.endsAt,
                playedOnDevice: ht.i.getItem(nt.mc) > 0
              }))) return void(mt.current = !1);
            const gt = dt(Bt, kt, rt.endsAt);
            Rt(tt).then((async tt => {
              const rt = ft.current;
              tt && null !== rt && Kt.current === Bt && (!Wt.current || gt || function(tt, rt) {
                return ht.i.getItem(Et + tt) === rt
              }(Nt, Bt.shownCount) ? St ? kr(rt, Bt, Nt) && (mt.current = !1) : await Sr(rt, Bt, Xt.current, Nt) && (mt.current = !1) : function(tt, rt) {
                ht.i.setItem(Et + tt, rt)
              }(Nt, Bt.shownCount))
            }))
          }), Ht);
        return () => {
          clearTimeout(rt)
        }
      }), [Qt, pt, Nt])
    }

    function Lr() {
      const {
        userContext: tt
      } = (0, yt.e)(), rt = (0, Wt.usePurchasesAllowed)(), [Bt, St] = (0, kt.useState)(st.m);
      (0, kt.useEffect)((() => (St((0, st.m)()), (0, st.p)(St))), []);
      const gt = (0, pt.e)(tt);
      ! function(tt, rt, Bt) {
        const [St, gt] = (0, kt.useState)(0);
        (0, kt.useEffect)((() => {
          if (!rt || null === tt) return;
          if (null !== Bt) return void(0, pt.H)(tt, (0, st.g)());
          if (null !== (0, pt.j)(tt)) return;
          let kt, St = !1;
          return (0, Kt.getBillingClient)().getOfferings(Nt).then((rt => {
            let {
              offering: Bt
            } = rt;
            (0, pt.H)(tt, null === Bt ? [] : Bt.packages.filter(ft.e))
          }), (tt => {
            console.error("New player deal: loading its prices failed", tt), St || (kt = setTimeout((() => {
              gt((tt => tt + 1))
            }), vt))
          })), () => {
            St = !0, clearTimeout(kt)
          }
        }), [tt, rt, Bt, St])
      }(gt, null !== (0, pt.m)(tt) && (rt || null !== Bt), Bt);
      const Lt = (0, pt.O)();
      return gr(Lt, (0, pt.m)(tt), tt, gt, Bt),
        function() {
          const {
            userContext: tt
          } = (0, yt.e)(), {
            gameState: rt
          } = (0, Mt.j)(["gameState"]);
          (0, kt.useEffect)((() => {
            if ("landingPage" !== rt || !tt.isLoggedIn()) return;
            const Bt = (0, pt.f)(tt),
              kt = (0, mt.C)((tt => Bt.includes(tt.item)));
            null !== kt && ((0, Ut.reportAnalyticsClick)({
              id: "store.login_resume",
              value: kt.item
            }), (0, mt.m)({
              mode: "self",
              source: "loginResume",
              highlight: kt.item
            }))
          }), [tt, rt])
        }(),
        function(tt, rt, Bt) {
          const St = (0, kt.useRef)(null);
          (0, kt.useEffect)((() => {
            if (null === Bt || null === tt || null === rt || St.current === Bt) return;
            St.current = Bt;
            const kt = tt.packs[0].pack;
            switch (Bt.show) {
              case "popup":
                (0, pt.B)(rt), et(tt);
                break;
              case "store":
                (0, mt.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, mt.m)({
                  mode: "self",
                  source: "loginResume",
                  highlight: kt.packageId
                });
                break;
              case "bought":
                (0, mt.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, pt.A)(rt), (0, qt.b)(kt.gems);
                break;
              case "gift":
                (0, mt.m)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Ft.g)()
            }
          }), [Bt, tt, rt])
        }(Lt, gt, Bt), null
    }
  },
  39478: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      h: () => ft
    });
    Bt(39485);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1540),
      Yt = Bt(1902),
      Dt = Bt(4815),
      dt = Bt(1815),
      xt = Bt(4354),
      nt = Bt(5162),
      Ut = Bt(3188),
      Mt = Bt(1338);

    function it(tt) {
      let {
        endsAt: rt,
        className: Bt,
        children: kt
      } = tt;
      return (0, Mt.jsxs)(Lt.d, {
        level: 2,
        as: "span",
        className: Nt()("NewPlayerDealClock", Bt),
        children: [(0, Mt.jsx)(dt.b, {
          name: "hourglass"
        }), (0, Mt.jsx)(Dt.e, {
          toTime: rt
        }), kt]
      })
    }

    function Wt(tt) {
      let {
        offered: rt,
        needsLogin: Bt,
        busy: kt,
        highlight: St,
        lit: Dt,
        onBuy: dt
      } = tt;
      const {
        t: it
      } = (0, gt.B)(), {
        pack: Wt
      } = rt, ft = (0, nt.i)(rt.package), Kt = it("newPlayerDeal:split", {
        usual: Wt.usualGems.toLocaleString(),
        bonus: (Wt.gems - Wt.usualGems).toLocaleString()
      });
      return (0, Mt.jsxs)(Lt.d, {
        level: 2,
        className: Nt()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: St
        }),
        children: [(0, Mt.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Dt && (0, Mt.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Mt.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Mt.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Mt.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Mt.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Mt.jsx)("img", {
            src: Ut.c[rt.tier],
            alt: "",
            draggable: !1
          }), (0, Mt.jsx)(Lt.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: it("newPlayerDeal:tag")
          })]
        }), (0, Mt.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Mt.jsx)(xt.h, {
            className: "NewPlayerDealPackAmount",
            amount: Wt.gems
          }), Dt && (0, Mt.jsx)(Lt.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Kt
          }), !Dt && (0, Mt.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Kt
          })]
        }), (0, Mt.jsx)(Yt.l, {
          className: "NewPlayerDealBuy",
          loading: kt,
          onClick: dt,
          ariaLabel: it("newPlayerDeal:buyLabel", {
            amount: Wt.gems.toLocaleString(),
            price: ft
          }),
          children: it(Bt ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: ft
          })
        })]
      })
    }

    function ft(tt) {
      let {
        view: rt,
        needsLogin: Bt,
        busy: St,
        highlight: Yt,
        lit: Dt = !1,
        limitBelow: dt = !0,
        onBuy: xt
      } = tt;
      const {
        t: nt
      } = (0, gt.B)();
      return (0, Mt.jsxs)("div", {
        className: Nt()("NewPlayerDealPacks", rt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [rt.packs.map(((tt, rt) => (0, Mt.jsxs)(kt.Fragment, {
          children: [rt > 0 && (0, Mt.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Mt.jsx)("i", {})
          }), (0, Mt.jsx)(Wt, {
            offered: tt,
            needsLogin: Bt,
            busy: St,
            highlight: Yt === tt.pack.packageId,
            lit: Dt,
            onBuy: () => {
              xt(tt)
            }
          })]
        }, tt.pack.packageId))), dt && (0, Mt.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Mt.jsx)(Lt.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: nt("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39488: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ct,
      f: () => mt,
      g: () => Pt
    });
    Bt(39485);
    var kt = Bt(4891),
      St = Bt(1938),
      Nt = Bt(4881),
      gt = Bt(4940),
      Lt = Bt(5002),
      Yt = Bt(4992),
      Dt = Bt(4913),
      dt = Bt(1452),
      xt = Bt(1781),
      nt = Bt(1366),
      Ut = Bt(1902),
      Mt = Bt(1815),
      it = Bt(4354),
      Wt = Bt(4825),
      ft = Bt(4950),
      Kt = Bt(4794),
      Zt = Bt(4796),
      Xt = Bt(4801),
      Qt = Bt(1338);
    const wt = new Lt.b(Dt.getBillingClient, Dt.addPurchaseRecordListener);

    function ht(tt, rt) {
      return (null === tt || !(0, Kt.s)(tt)) && ((0, St.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${rt.pack.packageId}`
      }), null !== tt && (0, Kt.A)(tt), (0, ft.v)() || ct(rt.pack.gems), !0)
    }
    const Ot = "newPlayerDeal";

    function jt(tt, rt) {
      const Bt = tt.packs[rt];
      return void 0 === Bt ? null : {
        pkg: Bt.package,
        hostInput: (0, Yt.c)(Ot, null)
      }
    }

    function Pt(tt, rt) {
      const Bt = null === (0, Zt.m)() && !rt;
      (0, Yt.k)(Bt ? jt(tt, 0) : null), (0, Yt.k)(Bt ? jt(tt, 1) : null)
    }

    function ct(tt) {
      xt.NotificationProvider.showCustomPopup({
        body: rt => (0, Qt.jsx)(bt, {
          gems: tt,
          close: rt
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function bt(tt) {
      let {
        gems: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)();
      return (0, Qt.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Qt.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Qt.jsx)(Mt.b, {
            name: "circle-check"
          }), (0, Qt.jsx)(it.h, {
            amount: rt
          }), (0, Qt.jsx)("span", {
            children: kt("newPlayerDeal:added")
          })]
        }), (0, Qt.jsx)(Ut.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Bt,
          children: kt("general:ok")
        })]
      })
    }

    function mt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Bt
      } = (0, nt.e)(), St = (tt, Bt) => {
        rt(), (0, Nt.c)(tt, Bt, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Lt,
        notice: Yt,
        buy: dt
      } = (0, gt.c)(St), xt = (0, Dt.usePageBillingEligible)(Bt), Ut = (0, Zt.m)(), Mt = null === Ut ? !xt : Ut.guest && !Bt.isLoggedIn();
      return {
        purchaseUnderWay: Lt,
        notice: Yt,
        needsLogin: Mt,
        buyPack: function(rt, Nt) {
          (0, Kt.F)("new_player_deal.buy", (0, Xt.c)(rt.arm, tt, Nt.pack.packageId)), null === Ut ? dt(function(tt) {
            return {
              sku: tt.pack.packageId,
              tier: tt.tier,
              amount: tt.pack.gems,
              bonusPercent: 0,
              package: tt.package
            }
          }(Nt), null, Ot, {
            followPending: !1
          }).then((tt => {
            ! function(tt, rt, Bt) {
              const St = (0, Kt.e)(rt);
              switch (tt.kind) {
                case "completed":
                  ht(St, Bt);
                  break;
                case "pending":
                case "blocked":
                  wt.followForPage(tt.intentId, (() => {
                    Wt.premiumCurrencyWalletStore.refresh(), ht(St, Bt)
                  }));
                  break;
                case "unknownPackage":
                  (0, Kt.J)(rt, null);
                  break;
                case "failed":
                  tt.errorKey === kt.h.newPlayerDealUnavailable && (0, Kt.J)(rt, null)
              }
            }(tt, Bt, Nt)
          })) : Mt ? St(Nt.pack.packageId, null) : ht((0, Kt.e)(Bt), Nt) && (0, ft.v)() && (0, ft.J)({
            amount: Nt.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Nt.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39485: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);