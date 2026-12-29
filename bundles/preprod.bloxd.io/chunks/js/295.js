export const id = 295;
export const ids = [295];
export const modules = {
  42612: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => vb
    });
    var xh = Bh(52),
      Vh = Bh(1986);
    const kh = "newPlayerDeal",
      Oh = 36e5,
      vh = [4, 12, 20, 20, 30];
    const Zh = 12 * Oh;

    function Rh(hh) {
      return hh - Zh
    }

    function nh(hh, bh, Bh) {
      const xh = Rh(Bh);
      return bh >= xh && bh < Bh && (null === hh.lastShownAt || hh.lastShownAt < xh)
    }

    function oh(hh, bh) {
      const {
        arrival: Bh,
        now: xh,
        endsAt: Vh,
        playedOnDevice: kh
      } = bh;
      return !(xh >= Vh || !kh) && (!(!nh(hh, xh, Vh) && 0 !== hh.shownCount && null !== hh.lastShownAt) || "open" === Bh && xh - hh.lastShownAt >= (Zh = hh.shownCount, vh[Math.min(Math.max(Zh, 1), vh.length) - 1] * Oh));
      var Zh
    }
    var Wh = Bh(429),
      Th = Bh(1950),
      Hh = Bh(19),
      th = Bh(2129),
      fh = Bh(2748),
      Xh = Bh(5382),
      Kh = Bh(5390),
      mh = Bh(2669),
      wh = Bh(1473),
      lh = Bh(1391);
    var Ch = Bh(1804),
      ih = Bh(34),
      Yh = Bh(1189),
      Qh = Bh(3215),
      Lh = Bh(5143),
      ph = Bh(1806),
      dh = Bh(5150),
      Ih = Bh(3920),
      Jh = Bh(1388),
      Sh = Bh(7249),
      ah = Bh(5263),
      Nh = Bh(5269),
      gh = Bh(1467),
      Fh = Bh(7109),
      sh = Bh(1924),
      qh = Bh(1569),
      zh = Bh(5643),
      ch = Bh(39917),
      Dh = Bh(5273),
      jh = Bh(39930),
      eh = Bh(1364);

    function Gh(hh) {
      let {
        shownView: bh,
        close: Bh,
        shownAt: Vh
      } = hh;
      const {
        t: kh
      } = (0, gh.D)(), Oh = (0, ah.T)(), {
        purchaseUnderWay: vh,
        notice: Zh,
        needsLogin: Rh,
        buyPack: nh
      } = (0, jh.e)("popup", (() => {
        Bh(!1)
      })), oh = null === Oh;
      (0, xh.useEffect)((() => {
        oh && Bh(!1)
      }), [oh, Bh]);
      const Wh = null !== Oh && void 0 !== Oh ? Oh : bh;
      return (0, jh.f)(Wh, Rh), (0, xh.useLayoutEffect)((() => {
        Vh.current = performance.now()
      }), [Vh]), (0, eh.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, eh.jsx)(qh.e, {
          children: kh("newPlayerDeal:title")
        }), (0, eh.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: kh("newPlayerDeal:samePrice")
        }), (0, eh.jsx)(ch.b, {
          className: "NewPlayerDealClockBig",
          endsAt: Wh.endsAt,
          children: (0, eh.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: kh("newPlayerDeal:limit")
          })
        }), (0, eh.jsx)(ch.d, {
          view: Wh,
          needsLogin: Rh,
          busy: vh,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: hh => {
            (0, Fh.e)(Vh, (() => {
              nh(Wh, hh)
            }))
          }
        }), (0, eh.jsx)(zh.e, {
          notice: Zh,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, eh.jsx)(sh.f, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, Fh.e)(Vh, (() => {
              Bh(!0)
            }))
          },
          children: kh("newPlayerDeal:noThanks")
        })]
      })
    }

    function yh(hh) {
      let {
        arm: bh,
        children: Bh
      } = hh;
      return (0, xh.useEffect)((() => {
        (0, ah.L)(!0)
      }), []), (0, ah.V)(bh, "popup"), Bh
    }

    function Ph(hh) {
      let bh = null;
      const Bh = {
        current: 1 / 0
      };
      let xh = () => {};
      Ch.NotificationProvider.showCustomPopup({
        body: Vh => (xh = Vh, (0, eh.jsx)(yh, {
          arm: hh.arm,
          children: (0, eh.jsx)(Gh, {
            shownView: hh,
            close: hh => {
              bh ??= hh, Vh()
            },
            shownAt: Bh
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Fh.e)(Bh, (() => {
            xh()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Bh => {
        (0, ah.L)(!1), !1 !== bh && "notificationTornDown" !== Bh && (0, ah.F)("new_player_deal.close", (0, Dh.e)(hh.arm, "popup"))
      }))
    }
    const rh = 2500,
      Uh = 6e4;
    const Ah = 500,
      Mh = 6e4;

    function Eh(hh) {
      const bh = Date.now() + Mh;
      return new Promise((Bh => {
        const xh = () => {
          hh() ? (0, dh.d)() || Ch.NotificationProvider.hasPopup() || (0, ph.n)() || (0, ah.s)() || (0, th.u)() ? Date.now() > bh ? Bh(!1) : setTimeout(xh, Ah) : Bh(!0) : Bh(!1)
        };
        xh()
      }))
    }
    const uh = "newPlayerDealPointerDeferred_";
    let hb = !1,
      bb = null;

    function Bb(hh, bh) {
      var Bh;
      return (null === (Bh = bb) || void 0 === Bh ? void 0 : Bh.accountId) === bh && bb.shownCount === hh.shownCount
    }

    function xb(hh, bh, Bh) {
      return !!Bb(bh, Bh) && (bb = null, (0, ah.y)(Bh), Ph(hh), !0)
    }
    async function Vb(hh, bh, Bh, xh) {
      if (hb) return !1;
      let Vh;
      hb = !0;
      try {
        Vh = await async function(hh) {
          const {
            newPlayerDeal: bh,
            counted: Bh
          } = await (0, lh.postJsonWithMetricsCookiesAndJsonResponse)(`${wh.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: hh
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: bh,
            counted: !0 === Bh
          }
        }(bh.shownCount)
      } catch (kh) {
        return console.error("New player deal: counting a showing of its popup failed", kh), !1
      } finally {
        hb = !1
      }
      return (0, ah.M)(Bh, Vh.newPlayerDeal), Vh.counted && null !== Vh.newPlayerDeal && (bb = {
        accountId: xh,
        shownCount: Vh.newPlayerDeal.shownCount
      }, (0, Qh.g)() && xb(hh, Vh.newPlayerDeal, xh)), !0
    }
    let kb = null;

    function Ob(hh, bh, Bh, kh, Oh) {
      var vh;
      const {
        gameState: Zh
      } = (0, Hh.m)(["gameState"]), Th = (0, Qh.b)(Zh, (0, Vh.q)().pathname), {
        pointing: th
      } = (0, Lh.h)(), fh = (0, xh.useRef)(th);
      fh.current = th;
      const Xh = (0, xh.useRef)(hh);
      Xh.current = hh;
      const Kh = (0, xh.useRef)(bh);
      Kh.current = bh;
      const wh = (0, xh.useRef)(Bh);
      wh.current = Bh;
      const [lh, Ch] = (0, xh.useState)(null), ph = (0, xh.useRef)(0), dh = (0, xh.useRef)(0), Ih = (0, xh.useRef)(!1), Jh = (0, xh.useCallback)((hh => {
        "open" === function(hh) {
          const bh = hh ? (0, Yh.m)() : (0, Yh.B)(),
            Bh = null !== bh && bh === kb ? "return" : "open";
          return kb = bh, Bh
        }(hh) && (Ih.current = !0), ph.current++, Ch({
          seq: ph.current,
          kind: Ih.current ? "open" : "return"
        })
      }), []);
      (0, xh.useEffect)((() => {
        if (!Th) return void Ch(null);
        Jh(!0);
        const hh = () => {
          "visible" === document.visibilityState && Jh(!0)
        };
        return document.addEventListener("visibilitychange", hh), () => {
          document.removeEventListener("visibilitychange", hh)
        }
      }), [Th, Jh]);
      const Sh = null !== (vh = null === hh || void 0 === hh ? void 0 : hh.endsAt) && void 0 !== vh ? vh : null;
      (0, xh.useEffect)((() => {
        if (!Th || null === Sh) return;
        const hh = Rh(Sh) - Date.now();
        if (hh <= 0 || hh > mh.c) return;
        const bh = setTimeout((() => {
          Jh(!1)
        }), hh);
        return () => {
          clearTimeout(bh)
        }
      }), [Th, Sh, Jh]);
      const ah = null !== hh && null !== kh && null === Oh;
      (0, xh.useEffect)((() => {
        if (null === lh || !ah || dh.current >= lh.seq) return;
        const hh = () => ph.current === lh.seq && (0, Qh.g)(),
          bh = setTimeout((() => {
            const bh = Xh.current,
              Bh = Kh.current;
            if (null === bh || null === Bh || !hh()) return;
            dh.current = lh.seq;
            const xh = Date.now(),
              Vh = Bb(Bh, kh);
            if (!(Vh || oh(Bh, {
                arrival: lh.kind,
                now: xh,
                endsAt: bh.endsAt,
                playedOnDevice: ih.e.getItem(Wh.rc) > 0
              }))) return void(Ih.current = !1);
            const Oh = nh(Bh, xh, bh.endsAt);
            Eh(hh).then((async hh => {
              const bh = Xh.current;
              hh && null !== bh && Kh.current === Bh && (!fh.current || Oh || function(hh, bh) {
                return ih.e.getItem(uh + hh) === bh
              }(kh, Bh.shownCount) ? Vh ? xb(bh, Bh, kh) && (Ih.current = !1) : await Vb(bh, Bh, wh.current, kh) && (Ih.current = !1) : function(hh, bh) {
                ih.e.setItem(uh + hh, bh)
              }(kh, Bh.shownCount))
            }))
          }), rh);
        return () => {
          clearTimeout(bh)
        }
      }), [lh, ah, kh])
    }

    function vb() {
      const {
        userContext: hh
      } = (0, Jh.e)(), bh = (0, fh.usePurchasesAllowed)(), [Bh, Vh] = (0, xh.useState)(Nh.i);
      (0, xh.useEffect)((() => (Vh((0, Nh.i)()), (0, Nh.l)(Vh))), []);
      const Oh = (0, ah.c)(hh);
      ! function(hh, bh, Bh) {
        const [Vh, Oh] = (0, xh.useState)(0);
        (0, xh.useEffect)((() => {
          if (!bh || null === hh) return;
          if (null !== Bh) return void(0, ah.J)(hh, (0, Nh.e)());
          if (null !== (0, ah.h)(hh)) return;
          let xh, Vh = !1;
          return (0, Kh.getBillingClient)().getOfferings(kh).then((bh => {
            let {
              offering: Bh
            } = bh;
            (0, ah.J)(hh, null === Bh ? [] : Bh.packages.filter(Xh.f))
          }), (hh => {
            console.error("New player deal: loading its prices failed", hh), Vh || (xh = setTimeout((() => {
              Oh((hh => hh + 1))
            }), Uh))
          })), () => {
            Vh = !0, clearTimeout(xh)
          }
        }), [hh, bh, Bh, Vh])
      }(Oh, null !== (0, ah.l)(hh) && (bh || null !== Bh), Bh);
      const vh = (0, ah.T)();
      return Ob(vh, (0, ah.l)(hh), hh, Oh, Bh),
        function() {
          const {
            userContext: hh
          } = (0, Jh.e)(), {
            gameState: bh
          } = (0, Hh.m)(["gameState"]);
          (0, xh.useEffect)((() => {
            if ("landingPage" !== bh || !hh.isLoggedIn()) return;
            const Bh = (0, ah.d)(hh),
              xh = (0, Ih.G)((hh => Bh.includes(hh.item)));
            null !== xh && ((0, Th.reportAnalyticsClick)({
              id: "store.login_resume",
              value: xh.item
            }), (0, Ih.s)({
              mode: "self",
              source: "loginResume",
              highlight: xh.item
            }))
          }), [hh, bh])
        }(),
        function(hh, bh, Bh) {
          const Vh = (0, xh.useRef)(null);
          (0, xh.useEffect)((() => {
            if (null === Bh || null === hh || null === bh || Vh.current === Bh) return;
            Vh.current = Bh;
            const xh = hh.packs[0].pack;
            switch (Bh.show) {
              case "popup":
                (0, ah.y)(bh), Ph(hh);
                break;
              case "store":
                (0, Ih.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Ih.s)({
                  mode: "self",
                  source: "loginResume",
                  highlight: xh.packageId
                });
                break;
              case "bought":
                (0, Ih.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, ah.u)(bh), (0, jh.c)(xh.gems);
                break;
              case "gift":
                (0, Ih.s)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Sh.h)()
            }
          }), [Bh, hh, bh])
        }(vh, Oh, Bh), null
    }
  },
  39917: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      d: () => Xh
    });
    Bh(39926);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1546),
      Zh = Bh(1924),
      Rh = Bh(5287),
      nh = Bh(1835),
      oh = Bh(4803),
      Wh = Bh(5615),
      Th = Bh(3928),
      Hh = Bh(1364);

    function th(hh) {
      let {
        endsAt: bh,
        className: Bh,
        children: xh
      } = hh;
      return (0, Hh.jsxs)(vh.c, {
        level: 2,
        as: "span",
        className: kh()("NewPlayerDealClock", Bh),
        children: [(0, Hh.jsx)(nh.b, {
          name: "hourglass"
        }), (0, Hh.jsx)(Rh.c, {
          toTime: bh
        }), xh]
      })
    }

    function fh(hh) {
      let {
        offered: bh,
        needsLogin: Bh,
        busy: xh,
        highlight: Vh,
        lit: Rh,
        onBuy: nh
      } = hh;
      const {
        t: th
      } = (0, Oh.D)(), {
        pack: fh
      } = bh, Xh = (0, Wh.h)(bh.package), Kh = th("newPlayerDeal:split", {
        usual: fh.usualGems.toLocaleString(),
        bonus: (fh.gems - fh.usualGems).toLocaleString()
      });
      return (0, Hh.jsxs)(vh.c, {
        level: 2,
        className: kh()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Vh
        }),
        children: [(0, Hh.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Rh && (0, Hh.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Hh.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Hh.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Hh.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Hh.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Hh.jsx)("img", {
            src: Th.c[bh.tier],
            alt: "",
            draggable: !1
          }), (0, Hh.jsx)(vh.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: th("newPlayerDeal:tag")
          })]
        }), (0, Hh.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Hh.jsx)(oh.j, {
            className: "NewPlayerDealPackAmount",
            amount: fh.gems
          }), Rh && (0, Hh.jsx)(vh.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Kh
          }), !Rh && (0, Hh.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Kh
          })]
        }), (0, Hh.jsx)(Zh.l, {
          className: "NewPlayerDealBuy",
          loading: xh,
          onClick: nh,
          ariaLabel: th("newPlayerDeal:buyLabel", {
            amount: fh.gems.toLocaleString(),
            price: Xh
          }),
          children: th(Bh ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Xh
          })
        })]
      })
    }

    function Xh(hh) {
      let {
        view: bh,
        needsLogin: Bh,
        busy: Vh,
        highlight: Zh,
        lit: Rh = !1,
        limitBelow: nh = !0,
        onBuy: oh
      } = hh;
      const {
        t: Wh
      } = (0, Oh.D)();
      return (0, Hh.jsxs)("div", {
        className: kh()("NewPlayerDealPacks", bh.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [bh.packs.map(((hh, bh) => (0, Hh.jsxs)(xh.Fragment, {
          children: [bh > 0 && (0, Hh.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Hh.jsx)("i", {})
          }), (0, Hh.jsx)(fh, {
            offered: hh,
            needsLogin: Bh,
            busy: Vh,
            highlight: Zh === hh.pack.packageId,
            lit: Rh,
            onBuy: () => {
              oh(hh)
            }
          })]
        }, hh.pack.packageId))), nh && (0, Hh.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Hh.jsx)(vh.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Wh("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39930: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => ph,
      e: () => Ih,
      f: () => Lh
    });
    Bh(39926);
    var xh = Bh(5363),
      Vh = Bh(1950),
      kh = Bh(5355),
      Oh = Bh(5424),
      vh = Bh(5489),
      Zh = Bh(5473),
      Rh = Bh(5390),
      nh = Bh(1467),
      oh = Bh(1804),
      Wh = Bh(1388),
      Th = Bh(1924),
      Hh = Bh(1835),
      th = Bh(4803),
      fh = Bh(5300),
      Xh = Bh(5433),
      Kh = Bh(5263),
      mh = Bh(5269),
      wh = Bh(5273),
      lh = Bh(1364);
    const Ch = new vh.d(Rh.getBillingClient, Rh.addPurchaseRecordListener);

    function ih(hh, bh) {
      return (null === hh || !(0, Kh.q)(hh)) && ((0, Vh.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${bh.pack.packageId}`
      }), null !== hh && (0, Kh.u)(hh), (0, Xh.t)() || ph(bh.pack.gems), !0)
    }
    const Yh = "newPlayerDeal";

    function Qh(hh, bh) {
      const Bh = hh.packs[bh];
      return void 0 === Bh ? null : {
        pkg: Bh.package,
        hostInput: (0, Zh.b)(Yh, null)
      }
    }

    function Lh(hh, bh) {
      const Bh = null === (0, mh.i)() && !bh;
      (0, Zh.l)(Bh ? Qh(hh, 0) : null), (0, Zh.l)(Bh ? Qh(hh, 1) : null)
    }

    function ph(hh) {
      oh.NotificationProvider.showCustomPopup({
        body: bh => (0, lh.jsx)(dh, {
          gems: hh,
          close: bh
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function dh(hh) {
      let {
        gems: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)();
      return (0, lh.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, lh.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, lh.jsx)(Hh.b, {
            name: "circle-check"
          }), (0, lh.jsx)(th.j, {
            amount: bh
          }), (0, lh.jsx)("span", {
            children: xh("newPlayerDeal:added")
          })]
        }), (0, lh.jsx)(Th.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Bh,
          children: xh("general:ok")
        })]
      })
    }

    function Ih(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Bh
      } = (0, Wh.e)(), Vh = (hh, Bh) => {
        bh(), (0, kh.b)(hh, Bh, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: vh,
        notice: Zh,
        buy: nh
      } = (0, Oh.e)(Vh), oh = (0, Rh.usePageBillingEligible)(Bh), Th = (0, mh.i)(), Hh = null === Th ? !oh : Th.guest && !Bh.isLoggedIn();
      return {
        purchaseUnderWay: vh,
        notice: Zh,
        needsLogin: Hh,
        buyPack: function(bh, kh) {
          (0, Kh.F)("new_player_deal.buy", (0, wh.e)(bh.arm, hh, kh.pack.packageId)), null === Th ? nh(function(hh) {
            return {
              sku: hh.pack.packageId,
              tier: hh.tier,
              amount: hh.pack.gems,
              bonusPercent: 0,
              package: hh.package
            }
          }(kh), null, Yh, {
            followPending: !1
          }).then((hh => {
            ! function(hh, bh, Bh) {
              const Vh = (0, Kh.c)(bh);
              switch (hh.kind) {
                case "completed":
                  ih(Vh, Bh);
                  break;
                case "pending":
                case "blocked":
                  Ch.followForPage(hh.intentId, (() => {
                    fh.premiumCurrencyWalletStore.refresh(), ih(Vh, Bh)
                  }));
                  break;
                case "unknownPackage":
                  (0, Kh.M)(bh, null);
                  break;
                case "failed":
                  hh.errorKey === xh.f.newPlayerDealUnavailable && (0, Kh.M)(bh, null)
              }
            }(hh, Bh, kh)
          })) : Hh ? Vh(kh.pack.packageId, null) : ih((0, Kh.c)(Bh), kh) && (0, Xh.t)() && (0, Xh.C)({
            amount: kh.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: kh.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39926: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);