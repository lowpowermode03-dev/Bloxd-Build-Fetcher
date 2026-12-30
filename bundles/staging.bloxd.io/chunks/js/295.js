export const id = 295;
export const ids = [295];
export const modules = {
  42664: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Wd
    });
    var sw = xw(66),
      Kw = xw(2138);
    const ow = "newPlayerDeal",
      vw = 36e5,
      Ow = [4, 12, 20, 20, 30];
    const Ww = 12 * vw;

    function Sw(ww) {
      return ww - Ww
    }

    function Cw(ww, dw, xw) {
      const sw = Sw(xw);
      return dw >= sw && dw < xw && (null === ww.lastShownAt || ww.lastShownAt < sw)
    }

    function Hw(ww, dw) {
      const {
        arrival: xw,
        now: sw,
        endsAt: Kw,
        playedOnDevice: ow
      } = dw;
      return !(sw >= Kw || !ow) && (!(!Cw(ww, sw, Kw) && 0 !== ww.shownCount && null !== ww.lastShownAt) || "open" === xw && sw - ww.lastShownAt >= (Ww = ww.shownCount, Ow[Math.min(Math.max(Ww, 1), Ow.length) - 1] * vw));
      var Ww
    }
    var bw = xw(486),
      mw = xw(2073),
      Dw = xw(14),
      Yw = xw(2303),
      tw = xw(2911),
      Mw = xw(5493),
      nw = xw(5499),
      Vw = xw(2846),
      Iw = xw(1584),
      Nw = xw(1481);
    var Pw = xw(1897),
      yw = xw(30),
      Ew = xw(1263),
      fw = xw(3360),
      Jw = xw(5251),
      pw = xw(1904),
      Tw = xw(5260),
      Uw = xw(4065),
      iw = xw(1473),
      aw = xw(7366),
      Aw = xw(5376),
      jw = xw(5383),
      hw = xw(1567),
      qw = xw(7228),
      uw = xw(2053),
      rw = xw(1685),
      lw = xw(5743),
      kw = xw(40035),
      Qw = xw(5388),
      Rw = xw(40042),
      zw = xw(1446);

    function ew(ww) {
      let {
        shownView: dw,
        close: xw,
        shownAt: Kw
      } = ww;
      const {
        t: ow
      } = (0, hw.I)(), vw = (0, Aw.Q)(), {
        purchaseUnderWay: Ow,
        notice: Ww,
        needsLogin: Sw,
        buyPack: Cw
      } = (0, Rw.i)("popup", (() => {
        xw(!1)
      })), Hw = null === vw;
      (0, sw.useEffect)((() => {
        Hw && xw(!1)
      }), [Hw, xw]);
      const bw = null !== vw && void 0 !== vw ? vw : dw;
      return (0, Rw.j)(bw, Sw), (0, sw.useLayoutEffect)((() => {
        Kw.current = performance.now()
      }), [Kw]), (0, zw.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, zw.jsx)(rw.d, {
          children: ow("newPlayerDeal:title")
        }), (0, zw.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: ow("newPlayerDeal:samePrice")
        }), (0, zw.jsx)(kw.e, {
          className: "NewPlayerDealClockBig",
          endsAt: bw.endsAt,
          children: (0, zw.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: ow("newPlayerDeal:limit")
          })
        }), (0, zw.jsx)(kw.f, {
          view: bw,
          needsLogin: Sw,
          busy: Ow,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ww => {
            (0, qw.e)(Kw, (() => {
              Cw(bw, ww)
            }))
          }
        }), (0, zw.jsx)(lw.b, {
          notice: Ww,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, zw.jsx)(uw.h, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, qw.e)(Kw, (() => {
              xw(!0)
            }))
          },
          children: ow("newPlayerDeal:noThanks")
        })]
      })
    }

    function Gw(ww) {
      let {
        arm: dw,
        children: xw
      } = ww;
      return (0, sw.useEffect)((() => {
        (0, Aw.I)(!0)
      }), []), (0, Aw.R)(dw, "popup"), xw
    }

    function Fw(ww) {
      let dw = null;
      const xw = {
        current: 1 / 0
      };
      let sw = () => {};
      Pw.NotificationProvider.showCustomPopup({
        body: Kw => (sw = Kw, (0, zw.jsx)(Gw, {
          arm: ww.arm,
          children: (0, zw.jsx)(ew, {
            shownView: ww,
            close: ww => {
              dw ??= ww, Kw()
            },
            shownAt: xw
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, qw.e)(xw, (() => {
            sw()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((xw => {
        (0, Aw.I)(!1), !1 !== dw && "notificationTornDown" !== xw && (0, Aw.B)("new_player_deal.close", (0, Qw.b)(ww.arm, "popup"))
      }))
    }
    const Zw = 2500,
      Xw = 6e4;
    const Bw = 500,
      Lw = 6e4;

    function gw(ww) {
      const dw = Date.now() + Lw;
      return new Promise((xw => {
        const sw = () => {
          ww() ? (0, Tw.f)() || Pw.NotificationProvider.hasPopup() || (0, pw.n)() || (0, Aw.p)() || (0, Yw.s)() ? Date.now() > dw ? xw(!1) : setTimeout(sw, Bw) : xw(!0) : xw(!1)
        };
        sw()
      }))
    }
    const wd = "newPlayerDealPointerDeferred_";
    let dd = !1,
      xd = null;

    function sd(ww, dw) {
      var xw;
      return (null === (xw = xd) || void 0 === xw ? void 0 : xw.accountId) === dw && xd.shownCount === ww.shownCount
    }

    function Kd(ww, dw, xw) {
      return !!sd(dw, xw) && (xd = null, (0, Aw.v)(xw), Fw(ww), !0)
    }
    async function od(ww, dw, xw, sw) {
      if (dd) return !1;
      let Kw;
      dd = !0;
      try {
        Kw = await async function(ww) {
          const {
            newPlayerDeal: dw,
            counted: xw
          } = await (0, Nw.postJsonWithMetricsCookiesAndJsonResponse)(`${Iw.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ww
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: dw,
            counted: !0 === xw
          }
        }(dw.shownCount)
      } catch (ow) {
        return console.error("New player deal: counting a showing of its popup failed", ow), !1
      } finally {
        dd = !1
      }
      return (0, Aw.L)(xw, Kw.newPlayerDeal), Kw.counted && null !== Kw.newPlayerDeal && (xd = {
        accountId: sw,
        shownCount: Kw.newPlayerDeal.shownCount
      }, (0, fw.k)() && Kd(ww, Kw.newPlayerDeal, sw)), !0
    }
    let vd = null;

    function Od(ww, dw, xw, ow, vw) {
      var Ow;
      const {
        gameState: Ww
      } = (0, Dw.o)(["gameState"]), mw = (0, fw.c)(Ww, (0, Kw.s)().pathname), {
        pointing: Yw
      } = (0, Jw.l)(), tw = (0, sw.useRef)(Yw);
      tw.current = Yw;
      const Mw = (0, sw.useRef)(ww);
      Mw.current = ww;
      const nw = (0, sw.useRef)(dw);
      nw.current = dw;
      const Iw = (0, sw.useRef)(xw);
      Iw.current = xw;
      const [Nw, Pw] = (0, sw.useState)(null), pw = (0, sw.useRef)(0), Tw = (0, sw.useRef)(0), Uw = (0, sw.useRef)(!1), iw = (0, sw.useCallback)((ww => {
        "open" === function(ww) {
          const dw = ww ? (0, Ew.h)() : (0, Ew.v)(),
            xw = null !== dw && dw === vd ? "return" : "open";
          return vd = dw, xw
        }(ww) && (Uw.current = !0), pw.current++, Pw({
          seq: pw.current,
          kind: Uw.current ? "open" : "return"
        })
      }), []);
      (0, sw.useEffect)((() => {
        if (!mw) return void Pw(null);
        iw(!0);
        const ww = () => {
          "visible" === document.visibilityState && iw(!0)
        };
        return document.addEventListener("visibilitychange", ww), () => {
          document.removeEventListener("visibilitychange", ww)
        }
      }), [mw, iw]);
      const aw = null !== (Ow = null === ww || void 0 === ww ? void 0 : ww.endsAt) && void 0 !== Ow ? Ow : null;
      (0, sw.useEffect)((() => {
        if (!mw || null === aw) return;
        const ww = Sw(aw) - Date.now();
        if (ww <= 0 || ww > Vw.c) return;
        const dw = setTimeout((() => {
          iw(!1)
        }), ww);
        return () => {
          clearTimeout(dw)
        }
      }), [mw, aw, iw]);
      const Aw = null !== ww && null !== ow && null === vw;
      (0, sw.useEffect)((() => {
        if (null === Nw || !Aw || Tw.current >= Nw.seq) return;
        const ww = () => pw.current === Nw.seq && (0, fw.k)(),
          dw = setTimeout((() => {
            const dw = Mw.current,
              xw = nw.current;
            if (null === dw || null === xw || !ww()) return;
            Tw.current = Nw.seq;
            const sw = Date.now(),
              Kw = sd(xw, ow);
            if (!(Kw || Hw(xw, {
                arrival: Nw.kind,
                now: sw,
                endsAt: dw.endsAt,
                playedOnDevice: yw.k.getItem(bw.rc) > 0
              }))) return void(Uw.current = !1);
            const vw = Cw(xw, sw, dw.endsAt);
            gw(ww).then((async ww => {
              const dw = Mw.current;
              ww && null !== dw && nw.current === xw && (!tw.current || vw || function(ww, dw) {
                return yw.k.getItem(wd + ww) === dw
              }(ow, xw.shownCount) ? Kw ? Kd(dw, xw, ow) && (Uw.current = !1) : await od(dw, xw, Iw.current, ow) && (Uw.current = !1) : function(ww, dw) {
                yw.k.setItem(wd + ww, dw)
              }(ow, xw.shownCount))
            }))
          }), Zw);
        return () => {
          clearTimeout(dw)
        }
      }), [Nw, Aw, ow])
    }

    function Wd() {
      const {
        userContext: ww
      } = (0, iw.b)(), dw = (0, tw.usePurchasesAllowed)(), [xw, Kw] = (0, sw.useState)(jw.g);
      (0, sw.useEffect)((() => (Kw((0, jw.g)()), (0, jw.j)(Kw))), []);
      const vw = (0, Aw.c)(ww);
      ! function(ww, dw, xw) {
        const [Kw, vw] = (0, sw.useState)(0);
        (0, sw.useEffect)((() => {
          if (!dw || null === ww) return;
          if (null !== xw) return void(0, Aw.E)(ww, (0, jw.c)());
          if (null !== (0, Aw.f)(ww)) return;
          let sw, Kw = !1;
          return (0, nw.getBillingClient)().getOfferings(ow).then((dw => {
            let {
              offering: xw
            } = dw;
            (0, Aw.E)(ww, null === xw ? [] : xw.packages.filter(Mw.d))
          }), (ww => {
            console.error("New player deal: loading its prices failed", ww), Kw || (sw = setTimeout((() => {
              vw((ww => ww + 1))
            }), Xw))
          })), () => {
            Kw = !0, clearTimeout(sw)
          }
        }), [ww, dw, xw, Kw])
      }(vw, null !== (0, Aw.h)(ww) && (dw || null !== xw), xw);
      const Ow = (0, Aw.Q)();
      return Od(Ow, (0, Aw.h)(ww), ww, vw, xw),
        function() {
          const {
            userContext: ww
          } = (0, iw.b)(), {
            gameState: dw
          } = (0, Dw.o)(["gameState"]);
          (0, sw.useEffect)((() => {
            if ("landingPage" !== dw || !ww.isLoggedIn()) return;
            const xw = (0, Aw.d)(ww),
              sw = (0, Uw.C)((ww => xw.includes(ww.item)));
            null !== sw && ((0, mw.reportAnalyticsClick)({
              id: "store.login_resume",
              value: sw.item
            }), (0, Uw.t)({
              mode: "self",
              source: "loginResume",
              highlight: sw.item
            }))
          }), [ww, dw])
        }(),
        function(ww, dw, xw) {
          const Kw = (0, sw.useRef)(null);
          (0, sw.useEffect)((() => {
            if (null === xw || null === ww || null === dw || Kw.current === xw) return;
            Kw.current = xw;
            const sw = ww.packs[0].pack;
            switch (xw.show) {
              case "popup":
                (0, Aw.v)(dw), Fw(ww);
                break;
              case "store":
                (0, Uw.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Uw.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: sw.packageId
                });
                break;
              case "bought":
                (0, Uw.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Aw.t)(dw), (0, Rw.e)(sw.gems);
                break;
              case "gift":
                (0, Uw.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, aw.h)()
            }
          }), [xw, ww, dw])
        }(Ow, vw, xw), null
    }
  },
  40035: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      f: () => Mw
    });
    xw(40037);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1649),
      Ww = xw(2053),
      Sw = xw(5395),
      Cw = xw(1943),
      Hw = xw(4943),
      bw = xw(5718),
      mw = xw(4069),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        endsAt: dw,
        className: xw,
        children: sw
      } = ww;
      return (0, Dw.jsxs)(Ow.e, {
        level: 2,
        as: "span",
        className: ow()("NewPlayerDealClock", xw),
        children: [(0, Dw.jsx)(Cw.b, {
          name: "hourglass"
        }), (0, Dw.jsx)(Sw.g, {
          toTime: dw
        }), sw]
      })
    }

    function tw(ww) {
      let {
        offered: dw,
        needsLogin: xw,
        busy: sw,
        highlight: Kw,
        lit: Sw,
        onBuy: Cw
      } = ww;
      const {
        t: Yw
      } = (0, vw.I)(), {
        pack: tw
      } = dw, Mw = (0, bw.e)(dw.package), nw = Yw("newPlayerDeal:split", {
        usual: tw.usualGems.toLocaleString(),
        bonus: (tw.gems - tw.usualGems).toLocaleString()
      });
      return (0, Dw.jsxs)(Ow.e, {
        level: 2,
        className: ow()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Kw
        }),
        children: [(0, Dw.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Sw && (0, Dw.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Dw.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Dw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Dw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Dw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Dw.jsx)("img", {
            src: mw.b[dw.tier],
            alt: "",
            draggable: !1
          }), (0, Dw.jsx)(Ow.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Yw("newPlayerDeal:tag")
          })]
        }), (0, Dw.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Dw.jsx)(Hw.i, {
            className: "NewPlayerDealPackAmount",
            amount: tw.gems
          }), Sw && (0, Dw.jsx)(Ow.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: nw
          }), !Sw && (0, Dw.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: nw
          })]
        }), (0, Dw.jsx)(Ww.m, {
          className: "NewPlayerDealBuy",
          loading: sw,
          onClick: Cw,
          ariaLabel: Yw("newPlayerDeal:buyLabel", {
            amount: tw.gems.toLocaleString(),
            price: Mw
          }),
          children: Yw(xw ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Mw
          })
        })]
      })
    }

    function Mw(ww) {
      let {
        view: dw,
        needsLogin: xw,
        busy: Kw,
        highlight: Ww,
        lit: Sw = !1,
        limitBelow: Cw = !0,
        onBuy: Hw
      } = ww;
      const {
        t: bw
      } = (0, vw.I)();
      return (0, Dw.jsxs)("div", {
        className: ow()("NewPlayerDealPacks", dw.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [dw.packs.map(((ww, dw) => (0, Dw.jsxs)(sw.Fragment, {
          children: [dw > 0 && (0, Dw.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Dw.jsx)("i", {})
          }), (0, Dw.jsx)(tw, {
            offered: ww,
            needsLogin: xw,
            busy: Kw,
            highlight: Ww === ww.pack.packageId,
            lit: Sw,
            onBuy: () => {
              Hw(ww)
            }
          })]
        }, ww.pack.packageId))), Cw && (0, Dw.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Dw.jsx)(Ow.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: bw("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40042: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => pw,
      i: () => Uw,
      j: () => Jw
    });
    xw(40037);
    var sw = xw(5461),
      Kw = xw(2073),
      ow = xw(5454),
      vw = xw(5528),
      Ow = xw(5599),
      Ww = xw(5584),
      Sw = xw(5499),
      Cw = xw(1567),
      Hw = xw(1897),
      bw = xw(1473),
      mw = xw(2053),
      Dw = xw(1943),
      Yw = xw(4943),
      tw = xw(5410),
      Mw = xw(5536),
      nw = xw(5376),
      Vw = xw(5383),
      Iw = xw(5388),
      Nw = xw(1446);
    const Pw = new Ow.e(Sw.getBillingClient, Sw.addPurchaseRecordListener);

    function yw(ww, dw) {
      return (null === ww || !(0, nw.o)(ww)) && ((0, Kw.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${dw.pack.packageId}`
      }), null !== ww && (0, nw.t)(ww), (0, Mw.v)() || pw(dw.pack.gems), !0)
    }
    const Ew = "newPlayerDeal";

    function fw(ww, dw) {
      const xw = ww.packs[dw];
      return void 0 === xw ? null : {
        pkg: xw.package,
        hostInput: (0, Ww.b)(Ew, null)
      }
    }

    function Jw(ww, dw) {
      const xw = null === (0, Vw.g)() && !dw;
      (0, Ww.l)(xw ? fw(ww, 0) : null), (0, Ww.l)(xw ? fw(ww, 1) : null)
    }

    function pw(ww) {
      Hw.NotificationProvider.showCustomPopup({
        body: dw => (0, Nw.jsx)(Tw, {
          gems: ww,
          close: dw
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Tw(ww) {
      let {
        gems: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)();
      return (0, Nw.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Nw.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Nw.jsx)(Dw.b, {
            name: "circle-check"
          }), (0, Nw.jsx)(Yw.i, {
            amount: dw
          }), (0, Nw.jsx)("span", {
            children: sw("newPlayerDeal:added")
          })]
        }), (0, Nw.jsx)(mw.m, {
          className: "NewPlayerDealAddedOk",
          onClick: xw,
          children: sw("general:ok")
        })]
      })
    }

    function Uw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: xw
      } = (0, bw.b)(), Kw = (ww, xw) => {
        dw(), (0, ow.c)(ww, xw, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ow,
        notice: Ww,
        buy: Cw
      } = (0, vw.b)(Kw), Hw = (0, Sw.usePageBillingEligible)(xw), mw = (0, Vw.g)(), Dw = null === mw ? !Hw : mw.guest && !xw.isLoggedIn();
      return {
        purchaseUnderWay: Ow,
        notice: Ww,
        needsLogin: Dw,
        buyPack: function(dw, ow) {
          (0, nw.B)("new_player_deal.buy", (0, Iw.b)(dw.arm, ww, ow.pack.packageId)), null === mw ? Cw(function(ww) {
            return {
              sku: ww.pack.packageId,
              tier: ww.tier,
              amount: ww.pack.gems,
              bonusPercent: 0,
              package: ww.package
            }
          }(ow), null, Ew, {
            followPending: !1
          }).then((ww => {
            ! function(ww, dw, xw) {
              const Kw = (0, nw.c)(dw);
              switch (ww.kind) {
                case "completed":
                  yw(Kw, xw);
                  break;
                case "pending":
                case "blocked":
                  Pw.followForPage(ww.intentId, (() => {
                    tw.premiumCurrencyWalletStore.refresh(), yw(Kw, xw)
                  }));
                  break;
                case "unknownPackage":
                  (0, nw.L)(dw, null);
                  break;
                case "failed":
                  ww.errorKey === sw.d.newPlayerDealUnavailable && (0, nw.L)(dw, null)
              }
            }(ww, xw, ow)
          })) : Dw ? Kw(ow.pack.packageId, null) : yw((0, nw.c)(xw), ow) && (0, Mw.v)() && (0, Mw.D)({
            amount: ow.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: ow.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40037: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);