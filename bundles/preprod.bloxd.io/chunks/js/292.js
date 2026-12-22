export const id = 292;
export const ids = [292];
export const modules = {
  41992: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Hm
    });
    var Qk = Gk(68),
      hk = Gk(1991);
    const ck = "newPlayerDeal",
      xk = 36e5,
      Hk = [4, 12, 20, 20, 30];
    const Jk = 12 * xk;

    function dk(kk) {
      return kk - Jk
    }

    function Zk(kk, mk, Gk) {
      const Qk = dk(Gk);
      return mk >= Qk && mk < Gk && (null === kk.lastShownAt || kk.lastShownAt < Qk)
    }

    function jk(kk, mk) {
      const {
        arrival: Gk,
        now: Qk,
        endsAt: hk,
        playedOnDevice: ck
      } = mk;
      return !(Qk >= hk || !ck) && (!(!Zk(kk, Qk, hk) && 0 !== kk.shownCount && null !== kk.lastShownAt) || "open" === Gk && Qk - kk.lastShownAt >= (Jk = kk.shownCount, Hk[Math.min(Math.max(Jk, 1), Hk.length) - 1] * xk));
      var Jk
    }
    var Mk = Gk(439),
      nk = Gk(1935),
      ek = Gk(19),
      Xk = Gk(2113),
      Uk = Gk(2672),
      gk = Gk(4738),
      lk = Gk(4747),
      pk = Gk(2598),
      qk = Gk(1439),
      Ck = Gk(1362);
    var Rk = Gk(1757),
      Pk = Gk(39),
      Lk = Gk(1164),
      ik = Gk(3176),
      Ik = Gk(4557),
      Tk = Gk(1762),
      vk = Gk(4565),
      Sk = Gk(3231),
      uk = Gk(1355),
      Dk = Gk(6729),
      ak = Gk(4623),
      wk = Gk(4626),
      Ek = Gk(1424),
      Yk = Gk(1913),
      Ok = Gk(1533),
      Kk = Gk(5044),
      bk = Gk(39269),
      tk = Gk(4633),
      Bk = Gk(39279),
      Nk = Gk(1322);

    function Wk(kk) {
      let {
        shownView: mk,
        close: Gk,
        shownAt: hk
      } = kk;
      const {
        t: ck
      } = (0, Ek.F)(), xk = (0, ak.P)(), {
        purchaseUnderWay: Hk,
        notice: Jk,
        needsLogin: dk,
        buyPack: Zk
      } = (0, Bk.h)("popup", (() => {
        Gk(!1)
      })), jk = null === xk;
      (0, Qk.useEffect)((() => {
        jk && Gk(!1)
      }), [jk, Gk]);
      const Mk = null !== xk && void 0 !== xk ? xk : mk;
      (0, Bk.i)(Mk, dk), (0, Qk.useLayoutEffect)((() => {
        hk.current = performance.now()
      }), [hk]);
      const nk = kk => {
        (0, tk.e)(hk.current, performance.now()) || kk()
      };
      return (0, Nk.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Nk.jsx)(Ok.d, {
          children: ck("newPlayerDeal:title")
        }), (0, Nk.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: ck("newPlayerDeal:samePrice")
        }), (0, Nk.jsx)(bk.c, {
          className: "NewPlayerDealClockBig",
          endsAt: Mk.endsAt,
          children: (0, Nk.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: ck("newPlayerDeal:limit")
          })
        }), (0, Nk.jsx)(bk.f, {
          view: Mk,
          needsLogin: dk,
          busy: Hk,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: kk => {
            nk((() => {
              Zk(Mk, kk)
            }))
          }
        }), (0, Nk.jsx)(Kk.c, {
          notice: Jk,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Nk.jsx)(Yk.f, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            nk((() => {
              Gk(!0)
            }))
          },
          children: ck("newPlayerDeal:noThanks")
        })]
      })
    }

    function Vk(kk) {
      let {
        arm: mk,
        children: Gk
      } = kk;
      return (0, Qk.useEffect)((() => {
        (0, ak.F)(!0)
      }), []), (0, ak.S)(mk, "popup"), Gk
    }

    function zk(kk) {
      let mk = null;
      const Gk = {
        current: 1 / 0
      };
      let Qk = () => {};
      Rk.NotificationProvider.showCustomPopup({
        body: hk => (Qk = hk, (0, Nk.jsx)(Vk, {
          arm: kk.arm,
          children: (0, Nk.jsx)(Wk, {
            shownView: kk,
            close: kk => {
              mk ??= kk, hk()
            },
            shownAt: Gk
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, tk.e)(Gk.current, performance.now()) || Qk()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Gk => {
        (0, ak.F)(!1), !1 !== mk && "notificationTornDown" !== Gk && (0, ak.A)("new_player_deal.close", (0, tk.b)(kk.arm, "popup"))
      }))
    }
    const Ak = 2500,
      yk = 6e4;
    const Fk = 500,
      fk = 6e4;

    function rk(kk) {
      const mk = Date.now() + fk;
      return new Promise((Gk => {
        const Qk = () => {
          kk() ? (0, vk.f)() || Rk.NotificationProvider.hasPopup() || (0, Tk.o)() || (0, ak.q)() || (0, Xk.s)() ? Date.now() > mk ? Gk(!1) : setTimeout(Qk, Fk) : Gk(!0) : Gk(!1)
        };
        Qk()
      }))
    }
    const sk = "newPlayerDealPointerDeferred_";
    let km = !1,
      mm = null;

    function Gm(kk, mk) {
      var Gk;
      return (null === (Gk = mm) || void 0 === Gk ? void 0 : Gk.accountId) === mk && mm.shownCount === kk.shownCount
    }

    function Qm(kk, mk, Gk) {
      return !!Gm(mk, Gk) && (mm = null, (0, ak.u)(Gk), zk(kk), !0)
    }
    async function hm(kk, mk, Gk, Qk) {
      if (km) return !1;
      let hk;
      km = !0;
      try {
        hk = await async function(kk) {
          const {
            newPlayerDeal: mk,
            counted: Gk
          } = await (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${qk.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: kk
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: mk,
            counted: !0 === Gk
          }
        }(mk.shownCount)
      } catch (ck) {
        return console.error("New player deal: counting a showing of its popup failed", ck), !1
      } finally {
        km = !1
      }
      return (0, ak.J)(Gk, hk.newPlayerDeal), hk.counted && null !== hk.newPlayerDeal && (mm = {
        accountId: Qk,
        shownCount: hk.newPlayerDeal.shownCount
      }, (0, ik.e)() && Qm(kk, hk.newPlayerDeal, Qk)), !0
    }
    let cm = null;

    function xm(kk, mk, Gk, ck, xk) {
      var Hk;
      const {
        gameState: Jk
      } = (0, ek.o)(["gameState"]), nk = (0, ik.b)(Jk, (0, hk.n)().pathname), {
        pointing: Xk
      } = (0, Ik.h)(), Uk = (0, Qk.useRef)(Xk);
      Uk.current = Xk;
      const gk = (0, Qk.useRef)(kk);
      gk.current = kk;
      const lk = (0, Qk.useRef)(mk);
      lk.current = mk;
      const qk = (0, Qk.useRef)(Gk);
      qk.current = Gk;
      const [Ck, Rk] = (0, Qk.useState)(null), Tk = (0, Qk.useRef)(0), vk = (0, Qk.useRef)(0), Sk = (0, Qk.useRef)(!1), uk = (0, Qk.useCallback)((kk => {
        "open" === function(kk) {
          const mk = kk ? (0, Lk.getVisitSessionId)() : (0, Lk.peekVisitSessionId)(),
            Gk = null !== mk && mk === cm ? "return" : "open";
          return cm = mk, Gk
        }(kk) && (Sk.current = !0), Tk.current++, Rk({
          seq: Tk.current,
          kind: Sk.current ? "open" : "return"
        })
      }), []);
      (0, Qk.useEffect)((() => {
        if (!nk) return void Rk(null);
        uk(!0);
        const kk = () => {
          "visible" === document.visibilityState && uk(!0)
        };
        return document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        }
      }), [nk, uk]);
      const Dk = null !== (Hk = null === kk || void 0 === kk ? void 0 : kk.endsAt) && void 0 !== Hk ? Hk : null;
      (0, Qk.useEffect)((() => {
        if (!nk || null === Dk) return;
        const kk = dk(Dk) - Date.now();
        if (kk <= 0 || kk > pk.c) return;
        const mk = setTimeout((() => {
          uk(!1)
        }), kk);
        return () => {
          clearTimeout(mk)
        }
      }), [nk, Dk, uk]);
      const ak = null !== kk && null !== ck && null === xk;
      (0, Qk.useEffect)((() => {
        if (null === Ck || !ak || vk.current >= Ck.seq) return;
        const kk = () => Tk.current === Ck.seq && (0, ik.e)(),
          mk = setTimeout((() => {
            const mk = gk.current,
              Gk = lk.current;
            if (null === mk || null === Gk || !kk()) return;
            vk.current = Ck.seq;
            const Qk = Date.now(),
              hk = Gm(Gk, ck);
            if (!(hk || jk(Gk, {
                arrival: Ck.kind,
                now: Qk,
                endsAt: mk.endsAt,
                playedOnDevice: Pk.j.getItem(Mk.fc) > 0
              }))) return void(Sk.current = !1);
            const xk = Zk(Gk, Qk, mk.endsAt);
            rk(kk).then((async kk => {
              const mk = gk.current;
              kk && null !== mk && lk.current === Gk && (!Uk.current || xk || function(kk, mk) {
                return Pk.j.getItem(sk + kk) === mk
              }(ck, Gk.shownCount) ? hk ? Qm(mk, Gk, ck) && (Sk.current = !1) : await hm(mk, Gk, qk.current, ck) && (Sk.current = !1) : function(kk, mk) {
                Pk.j.setItem(sk + kk, mk)
              }(ck, Gk.shownCount))
            }))
          }), Ak);
        return () => {
          clearTimeout(mk)
        }
      }), [Ck, ak, ck])
    }

    function Hm() {
      const {
        userContext: kk
      } = (0, uk.b)(), mk = (0, Uk.usePurchasesAllowed)(), [Gk, hk] = (0, Qk.useState)(wk.p);
      (0, Qk.useEffect)((() => (hk((0, wk.p)()), (0, wk.r)(hk))), []);
      const xk = (0, ak.e)(kk);
      ! function(kk, mk, Gk) {
        const [hk, xk] = (0, Qk.useState)(0);
        (0, Qk.useEffect)((() => {
          if (!mk || null === kk) return;
          if (null !== Gk) return void(0, ak.D)(kk, (0, wk.h)());
          if (null !== (0, ak.k)(kk)) return;
          let Qk, hk = !1;
          return (0, lk.getBillingClient)().getOfferings(ck).then((mk => {
            let {
              offering: Gk
            } = mk;
            (0, ak.D)(kk, null === Gk ? [] : Gk.packages.filter(gk.f))
          }), (kk => {
            console.error("New player deal: loading its prices failed", kk), hk || (Qk = setTimeout((() => {
              xk((kk => kk + 1))
            }), yk))
          })), () => {
            hk = !0, clearTimeout(Qk)
          }
        }), [kk, mk, Gk, hk])
      }(xk, null !== (0, ak.m)(kk) && (mk || null !== Gk), Gk);
      const Hk = (0, ak.P)();
      return xm(Hk, (0, ak.m)(kk), kk, xk, Gk),
        function() {
          const {
            userContext: kk
          } = (0, uk.b)(), {
            gameState: mk
          } = (0, ek.o)(["gameState"]);
          (0, Qk.useEffect)((() => {
            if ("landingPage" !== mk || !kk.isLoggedIn()) return;
            const Gk = (0, ak.h)(kk),
              Qk = (0, Sk.A)((kk => Gk.includes(kk.item)));
            null !== Qk && ((0, nk.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Qk.item
            }), (0, Sk.p)({
              mode: "self",
              source: "loginResume",
              highlight: Qk.item
            }))
          }), [kk, mk])
        }(),
        function(kk, mk, Gk) {
          const hk = (0, Qk.useRef)(null);
          (0, Qk.useEffect)((() => {
            if (null === Gk || null === kk || null === mk || hk.current === Gk) return;
            hk.current = Gk;
            const Qk = kk.packs[0].pack;
            switch (Gk.show) {
              case "popup":
                (0, ak.u)(mk), zk(kk);
                break;
              case "store":
                (0, Sk.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Sk.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Qk.packageId
                });
                break;
              case "bought":
                (0, Sk.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, ak.r)(mk), (0, Bk.d)(Qk.gems);
                break;
              case "gift":
                (0, Sk.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Dk.h)()
            }
          }), [Gk, kk, mk])
        }(Hk, xk, Gk), null
    }
  },
  39269: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Xk,
      f: () => gk
    });
    Gk(39274);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1500),
      Jk = Gk(1913),
      dk = Gk(4639),
      Zk = Gk(1807),
      jk = Gk(4204),
      Mk = Gk(5012),
      nk = Gk(3240),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        endsAt: mk,
        className: Gk,
        children: Qk
      } = kk;
      return (0, ek.jsxs)(Hk.c, {
        level: 2,
        as: "span",
        className: ck()("NewPlayerDealClock", Gk),
        children: [(0, ek.jsx)(Zk.c, {
          name: "hourglass"
        }), (0, ek.jsx)(dk.d, {
          toTime: mk
        }), Qk]
      })
    }

    function Uk(kk) {
      let {
        offered: mk,
        needsLogin: Gk,
        busy: Qk,
        highlight: hk,
        lit: dk,
        onBuy: Zk
      } = kk;
      const {
        t: Xk
      } = (0, xk.F)(), {
        pack: Uk
      } = mk, gk = (0, Mk.i)(mk.package), lk = Xk("newPlayerDeal:split", {
        usual: Uk.usualGems.toLocaleString(),
        bonus: (Uk.gems - Uk.usualGems).toLocaleString()
      });
      return (0, ek.jsxs)(Hk.c, {
        level: 2,
        className: ck()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: hk
        }),
        children: [(0, ek.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [dk && (0, ek.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, ek.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, ek.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ek.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ek.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, ek.jsx)("img", {
            src: nk.c[mk.tier],
            alt: "",
            draggable: !1
          }), (0, ek.jsx)(Hk.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Xk("newPlayerDeal:tag")
          })]
        }), (0, ek.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ek.jsx)(jk.f, {
            className: "NewPlayerDealPackAmount",
            amount: Uk.gems
          }), dk && (0, ek.jsx)(Hk.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: lk
          }), !dk && (0, ek.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: lk
          })]
        }), (0, ek.jsx)(Jk.k, {
          className: "NewPlayerDealBuy",
          loading: Qk,
          onClick: Zk,
          ariaLabel: Xk("newPlayerDeal:buyLabel", {
            amount: Uk.gems.toLocaleString(),
            price: gk
          }),
          children: Xk(Gk ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: gk
          })
        })]
      })
    }

    function gk(kk) {
      let {
        view: mk,
        needsLogin: Gk,
        busy: hk,
        highlight: Jk,
        lit: dk = !1,
        limitBelow: Zk = !0,
        onBuy: jk
      } = kk;
      const {
        t: Mk
      } = (0, xk.F)();
      return (0, ek.jsxs)("div", {
        className: ck()("NewPlayerDealPacks", mk.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [mk.packs.map(((kk, mk) => (0, ek.jsxs)(Qk.Fragment, {
          children: [mk > 0 && (0, ek.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ek.jsx)("i", {})
          }), (0, ek.jsx)(Uk, {
            offered: kk,
            needsLogin: Gk,
            busy: hk,
            highlight: Jk === kk.pack.packageId,
            lit: dk,
            onBuy: () => {
              jk(kk)
            }
          })]
        }, kk.pack.packageId))), Zk && (0, ek.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ek.jsx)(Hk.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Mk("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39279: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Tk,
      h: () => Sk,
      i: () => Ik
    });
    Gk(39274);
    var Qk = Gk(4719),
      hk = Gk(1935),
      ck = Gk(4704),
      xk = Gk(4770),
      Hk = Gk(4845),
      Jk = Gk(4829),
      dk = Gk(4747),
      Zk = Gk(1424),
      jk = Gk(1757),
      Mk = Gk(1355),
      nk = Gk(1913),
      ek = Gk(1807),
      Xk = Gk(4204),
      Uk = Gk(4650),
      gk = Gk(4784),
      lk = Gk(4623),
      pk = Gk(4626),
      qk = Gk(4633),
      Ck = Gk(1322);
    const Rk = new Hk.c(dk.getBillingClient, dk.addPurchaseRecordListener);

    function Pk(kk, mk) {
      return (null === kk || !(0, lk.p)(kk)) && ((0, hk.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${mk.pack.packageId}`
      }), null !== kk && (0, lk.r)(kk), (0, gk.q)() || Tk(mk.pack.gems), !0)
    }
    const Lk = "newPlayerDeal";

    function ik(kk, mk) {
      const Gk = kk.packs[mk];
      return void 0 === Gk ? null : {
        pkg: Gk.package,
        hostInput: (0, Jk.e)(Lk, null)
      }
    }

    function Ik(kk, mk) {
      const Gk = null === (0, pk.p)() && !mk;
      (0, Jk.k)(Gk ? ik(kk, 0) : null), (0, Jk.k)(Gk ? ik(kk, 1) : null)
    }

    function Tk(kk) {
      jk.NotificationProvider.showCustomPopup({
        body: mk => (0, Ck.jsx)(vk, {
          gems: kk,
          close: mk
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function vk(kk) {
      let {
        gems: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)();
      return (0, Ck.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Ck.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Ck.jsx)(ek.c, {
            name: "circle-check"
          }), (0, Ck.jsx)(Xk.f, {
            amount: mk
          }), (0, Ck.jsx)("span", {
            children: Qk("newPlayerDeal:added")
          })]
        }), (0, Ck.jsx)(nk.k, {
          className: "NewPlayerDealAddedOk",
          onClick: Gk,
          children: Qk("general:ok")
        })]
      })
    }

    function Sk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Gk
      } = (0, Mk.b)(), hk = (kk, Gk) => {
        mk(), (0, ck.c)(kk, Gk, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Hk,
        notice: Jk,
        buy: Zk
      } = (0, xk.d)(hk), jk = (0, dk.usePageBillingEligible)(Gk), nk = (0, pk.p)(), ek = null === nk ? !jk : nk.guest && !Gk.isLoggedIn();
      return {
        purchaseUnderWay: Hk,
        notice: Jk,
        needsLogin: ek,
        buyPack: function(mk, ck) {
          (0, lk.A)("new_player_deal.buy", (0, qk.b)(mk.arm, kk, ck.pack.packageId)), null === nk ? Zk(function(kk) {
            return {
              sku: kk.pack.packageId,
              tier: kk.tier,
              amount: kk.pack.gems,
              bonusPercent: 0,
              package: kk.package
            }
          }(ck), null, Lk, {
            followPending: !1
          }).then((kk => {
            ! function(kk, mk, Gk) {
              const hk = (0, lk.e)(mk);
              switch (kk.kind) {
                case "completed":
                  Pk(hk, Gk);
                  break;
                case "pending":
                case "blocked":
                  Rk.followForPage(kk.intentId, (() => {
                    Uk.premiumCurrencyWalletStore.refresh(), Pk(hk, Gk)
                  }));
                  break;
                case "unknownPackage":
                  (0, lk.J)(mk, null);
                  break;
                case "failed":
                  kk.errorKey === Qk.g.newPlayerDealUnavailable && (0, lk.J)(mk, null)
              }
            }(kk, Gk, ck)
          })) : ek ? hk(ck.pack.packageId, null) : Pk((0, lk.e)(Gk), ck) && (0, gk.q)() && (0, gk.w)({
            amount: ck.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: ck.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39274: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);