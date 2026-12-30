export const id = 297;
export const ids = [297];
export const modules = {
  42510: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Yx
    });
    var am = Qm(54),
      Xm = Qm(2014);
    const Om = "newPlayerDeal",
      nm = 36e5,
      gm = [4, 12, 20, 20, 30];
    const Ym = 12 * nm;

    function cm(mm) {
      return mm - Ym
    }

    function Km(mm, xm, Qm) {
      const am = cm(Qm);
      return xm >= am && xm < Qm && (null === mm.lastShownAt || mm.lastShownAt < am)
    }

    function ym(mm, xm) {
      const {
        arrival: Qm,
        now: am,
        endsAt: Xm,
        playedOnDevice: Om
      } = xm;
      return !(am >= Xm || !Om) && (!(!Km(mm, am, Xm) && 0 !== mm.shownCount && null !== mm.lastShownAt) || "open" === Qm && am - mm.lastShownAt >= (Ym = mm.shownCount, gm[Math.min(Math.max(Ym, 1), gm.length) - 1] * nm));
      var Ym
    }
    var em = Qm(454),
      Fm = Qm(1969),
      bm = Qm(16),
      Vm = Qm(2162),
      Dm = Qm(2798),
      um = Qm(5615),
      Pm = Qm(5624),
      tm = Qm(2720),
      Jm = Qm(1485),
      Am = Qm(1397);
    var Zm = Qm(1805),
      km = Qm(32),
      om = Qm(1189),
      Sm = Qm(3307),
      Tm = Qm(5338),
      rm = Qm(1807),
      dm = Qm(5342),
      sm = Qm(4068),
      Gm = Qm(1394),
      fm = Qm(7403),
      hm = Qm(5487),
      Um = Qm(5490),
      Nm = Qm(1469),
      wm = Qm(7280),
      Im = Qm(1934),
      Em = Qm(1577),
      Bm = Qm(5899),
      pm = Qm(39890),
      lm = Qm(5497),
      Mm = Qm(39903),
      im = Qm(1375);

    function Wm(mm) {
      let {
        shownView: xm,
        close: Qm,
        shownAt: Xm
      } = mm;
      const {
        t: Om
      } = (0, Nm.A)(), nm = (0, hm.Q)(), {
        purchaseUnderWay: gm,
        notice: Ym,
        needsLogin: cm,
        buyPack: Km
      } = (0, Mm.f)("popup", (() => {
        Qm(!1)
      })), ym = null === nm;
      (0, am.useEffect)((() => {
        ym && Qm(!1)
      }), [ym, Qm]);
      const em = null !== nm && void 0 !== nm ? nm : xm;
      return (0, Mm.j)(em, cm), (0, am.useLayoutEffect)((() => {
        Xm.current = performance.now()
      }), [Xm]), (0, im.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, im.jsx)(Em.c, {
          children: Om("newPlayerDeal:title")
        }), (0, im.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Om("newPlayerDeal:samePrice")
        }), (0, im.jsx)(pm.d, {
          className: "NewPlayerDealClockBig",
          endsAt: em.endsAt,
          children: (0, im.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Om("newPlayerDeal:limit")
          })
        }), (0, im.jsx)(pm.h, {
          view: em,
          needsLogin: cm,
          busy: gm,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: mm => {
            (0, wm.d)(Xm, (() => {
              Km(em, mm)
            }))
          }
        }), (0, im.jsx)(Bm.c, {
          notice: Ym,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, im.jsx)(Im.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, wm.d)(Xm, (() => {
              Qm(!0)
            }))
          },
          children: Om("newPlayerDeal:noThanks")
        })]
      })
    }

    function jm(mm) {
      let {
        arm: xm,
        children: Qm
      } = mm;
      return (0, am.useEffect)((() => {
        (0, hm.F)(!0)
      }), []), (0, hm.R)(xm, "popup"), Qm
    }

    function qm(mm) {
      let xm = null;
      const Qm = {
        current: 1 / 0
      };
      let am = () => {};
      Zm.NotificationProvider.showCustomPopup({
        body: Xm => (am = Xm, (0, im.jsx)(jm, {
          arm: mm.arm,
          children: (0, im.jsx)(Wm, {
            shownView: mm,
            close: mm => {
              xm ??= mm, Xm()
            },
            shownAt: Qm
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, wm.d)(Qm, (() => {
            am()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Qm => {
        (0, hm.F)(!1), !1 !== xm && "notificationTornDown" !== Qm && (0, hm.z)("new_player_deal.close", (0, lm.d)(mm.arm, "popup"))
      }))
    }
    const zm = 2500,
      Lm = 6e4;
    const Cm = 500,
      Rm = 6e4;

    function Hm(mm) {
      const xm = Date.now() + Rm;
      return new Promise((Qm => {
        const am = () => {
          mm() ? (0, dm.f)() || Zm.NotificationProvider.hasPopup() || (0, rm.n)() || (0, hm.r)() || (0, Vm.v)() ? Date.now() > xm ? Qm(!1) : setTimeout(am, Cm) : Qm(!0) : Qm(!1)
        };
        am()
      }))
    }
    const mx = "newPlayerDealPointerDeferred_";
    let xx = !1,
      Qx = null;

    function ax(mm, xm) {
      var Qm;
      return (null === (Qm = Qx) || void 0 === Qm ? void 0 : Qm.accountId) === xm && Qx.shownCount === mm.shownCount
    }

    function Xx(mm, xm, Qm) {
      return !!ax(xm, Qm) && (Qx = null, (0, hm.u)(Qm), qm(mm), !0)
    }
    async function Ox(mm, xm, Qm, am) {
      if (xx) return !1;
      let Xm;
      xx = !0;
      try {
        Xm = await async function(mm) {
          const {
            newPlayerDeal: xm,
            counted: Qm
          } = await (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Jm.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: mm
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: xm,
            counted: !0 === Qm
          }
        }(xm.shownCount)
      } catch (Om) {
        return console.error("New player deal: counting a showing of its popup failed", Om), !1
      } finally {
        xx = !1
      }
      return (0, hm.J)(Qm, Xm.newPlayerDeal), Xm.counted && null !== Xm.newPlayerDeal && (Qx = {
        accountId: am,
        shownCount: Xm.newPlayerDeal.shownCount
      }, (0, Sm.l)() && Xx(mm, Xm.newPlayerDeal, am)), !0
    }
    let nx = null;

    function gx(mm, xm, Qm, Om, nm) {
      var gm;
      const {
        gameState: Ym
      } = (0, bm.s)(["gameState"]), Fm = (0, Sm.e)(Ym, (0, Xm.s)().pathname), {
        pointing: Vm
      } = (0, Tm.j)(), Dm = (0, am.useRef)(Vm);
      Dm.current = Vm;
      const um = (0, am.useRef)(mm);
      um.current = mm;
      const Pm = (0, am.useRef)(xm);
      Pm.current = xm;
      const Jm = (0, am.useRef)(Qm);
      Jm.current = Qm;
      const [Am, Zm] = (0, am.useState)(null), rm = (0, am.useRef)(0), dm = (0, am.useRef)(0), sm = (0, am.useRef)(!1), Gm = (0, am.useCallback)((mm => {
        "open" === function(mm) {
          const xm = mm ? (0, om.g)() : (0, om.s)(),
            Qm = null !== xm && xm === nx ? "return" : "open";
          return nx = xm, Qm
        }(mm) && (sm.current = !0), rm.current++, Zm({
          seq: rm.current,
          kind: sm.current ? "open" : "return"
        })
      }), []);
      (0, am.useEffect)((() => {
        if (!Fm) return void Zm(null);
        Gm(!0);
        const mm = () => {
          "visible" === document.visibilityState && Gm(!0)
        };
        return document.addEventListener("visibilitychange", mm), () => {
          document.removeEventListener("visibilitychange", mm)
        }
      }), [Fm, Gm]);
      const fm = null !== (gm = null === mm || void 0 === mm ? void 0 : mm.endsAt) && void 0 !== gm ? gm : null;
      (0, am.useEffect)((() => {
        if (!Fm || null === fm) return;
        const mm = cm(fm) - Date.now();
        if (mm <= 0 || mm > tm.c) return;
        const xm = setTimeout((() => {
          Gm(!1)
        }), mm);
        return () => {
          clearTimeout(xm)
        }
      }), [Fm, fm, Gm]);
      const hm = null !== mm && null !== Om && null === nm;
      (0, am.useEffect)((() => {
        if (null === Am || !hm || dm.current >= Am.seq) return;
        const mm = () => rm.current === Am.seq && (0, Sm.l)(),
          xm = setTimeout((() => {
            const xm = um.current,
              Qm = Pm.current;
            if (null === xm || null === Qm || !mm()) return;
            dm.current = Am.seq;
            const am = Date.now(),
              Xm = ax(Qm, Om);
            if (!(Xm || ym(Qm, {
                arrival: Am.kind,
                now: am,
                endsAt: xm.endsAt,
                playedOnDevice: km.f.getItem(em.hc) > 0
              }))) return void(sm.current = !1);
            const nm = Km(Qm, am, xm.endsAt);
            Hm(mm).then((async mm => {
              const xm = um.current;
              mm && null !== xm && Pm.current === Qm && (!Dm.current || nm || function(mm, xm) {
                return km.f.getItem(mx + mm) === xm
              }(Om, Qm.shownCount) ? Xm ? Xx(xm, Qm, Om) && (sm.current = !1) : await Ox(xm, Qm, Jm.current, Om) && (sm.current = !1) : function(mm, xm) {
                km.f.setItem(mx + mm, xm)
              }(Om, Qm.shownCount))
            }))
          }), zm);
        return () => {
          clearTimeout(xm)
        }
      }), [Am, hm, Om])
    }

    function Yx() {
      const {
        userContext: mm
      } = (0, Gm.d)(), xm = (0, Dm.usePurchasesAllowed)(), [Qm, Xm] = (0, am.useState)(Um.h);
      (0, am.useEffect)((() => (Xm((0, Um.h)()), (0, Um.l)(Xm))), []);
      const nm = (0, hm.b)(mm);
      ! function(mm, xm, Qm) {
        const [Xm, nm] = (0, am.useState)(0);
        (0, am.useEffect)((() => {
          if (!xm || null === mm) return;
          if (null !== Qm) return void(0, hm.B)(mm, (0, Um.e)());
          if (null !== (0, hm.g)(mm)) return;
          let am, Xm = !1;
          return (0, Pm.getBillingClient)().getOfferings(Om).then((xm => {
            let {
              offering: Qm
            } = xm;
            (0, hm.B)(mm, null === Qm ? [] : Qm.packages.filter(um.g))
          }), (mm => {
            console.error("New player deal: loading its prices failed", mm), Xm || (am = setTimeout((() => {
              nm((mm => mm + 1))
            }), Lm))
          })), () => {
            Xm = !0, clearTimeout(am)
          }
        }), [mm, xm, Qm, Xm])
      }(nm, null !== (0, hm.j)(mm) && (xm || null !== Qm), Qm);
      const gm = (0, hm.Q)();
      return gx(gm, (0, hm.j)(mm), mm, nm, Qm),
        function() {
          const {
            userContext: mm
          } = (0, Gm.d)(), {
            gameState: xm
          } = (0, bm.s)(["gameState"]);
          (0, am.useEffect)((() => {
            if ("landingPage" !== xm || !mm.isLoggedIn()) return;
            const Qm = (0, hm.f)(mm),
              am = (0, sm.F)((mm => Qm.includes(mm.item)));
            null !== am && ((0, Fm.reportAnalyticsClick)({
              id: "store.login_resume",
              value: am.item
            }), (0, sm.t)({
              mode: "self",
              source: "loginResume",
              highlight: am.item
            }))
          }), [mm, xm])
        }(),
        function(mm, xm, Qm) {
          const Xm = (0, am.useRef)(null);
          (0, am.useEffect)((() => {
            if (null === Qm || null === mm || null === xm || Xm.current === Qm) return;
            Xm.current = Qm;
            const am = mm.packs[0].pack;
            switch (Qm.show) {
              case "popup":
                (0, hm.u)(xm), qm(mm);
                break;
              case "store":
                (0, sm.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, sm.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: am.packageId
                });
                break;
              case "bought":
                (0, sm.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, hm.t)(xm), (0, Mm.b)(am.gems);
                break;
              case "gift":
                (0, sm.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, fm.h)()
            }
          }), [Qm, mm, xm])
        }(gm, nm, Qm), null
    }
  },
  39890: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => um
    });
    Qm(39894);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1523),
      Ym = Qm(1934),
      cm = Qm(5508),
      Km = Qm(1835),
      ym = Qm(4998),
      em = Qm(5875),
      Fm = Qm(4073),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        endsAt: xm,
        className: Qm,
        children: am
      } = mm;
      return (0, bm.jsxs)(gm.e, {
        level: 2,
        as: "span",
        className: Om()("NewPlayerDealClock", Qm),
        children: [(0, bm.jsx)(Km.d, {
          name: "hourglass"
        }), (0, bm.jsx)(cm.h, {
          toTime: xm
        }), am]
      })
    }

    function Dm(mm) {
      let {
        offered: xm,
        needsLogin: Qm,
        busy: am,
        highlight: Xm,
        lit: cm,
        onBuy: Km
      } = mm;
      const {
        t: Vm
      } = (0, nm.A)(), {
        pack: Dm
      } = xm, um = (0, em.e)(xm.package), Pm = Vm("newPlayerDeal:split", {
        usual: Dm.usualGems.toLocaleString(),
        bonus: (Dm.gems - Dm.usualGems).toLocaleString()
      });
      return (0, bm.jsxs)(gm.e, {
        level: 2,
        className: Om()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Xm
        }),
        children: [(0, bm.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [cm && (0, bm.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, bm.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, bm.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, bm.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, bm.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, bm.jsx)("img", {
            src: Fm.b[xm.tier],
            alt: "",
            draggable: !1
          }), (0, bm.jsx)(gm.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Vm("newPlayerDeal:tag")
          })]
        }), (0, bm.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, bm.jsx)(ym.j, {
            className: "NewPlayerDealPackAmount",
            amount: Dm.gems
          }), cm && (0, bm.jsx)(gm.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Pm
          }), !cm && (0, bm.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Pm
          })]
        }), (0, bm.jsx)(Ym.l, {
          className: "NewPlayerDealBuy",
          loading: am,
          onClick: Km,
          ariaLabel: Vm("newPlayerDeal:buyLabel", {
            amount: Dm.gems.toLocaleString(),
            price: um
          }),
          children: Vm(Qm ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: um
          })
        })]
      })
    }

    function um(mm) {
      let {
        view: xm,
        needsLogin: Qm,
        busy: Xm,
        highlight: Ym,
        lit: cm = !1,
        limitBelow: Km = !0,
        onBuy: ym
      } = mm;
      const {
        t: em
      } = (0, nm.A)();
      return (0, bm.jsxs)("div", {
        className: Om()("NewPlayerDealPacks", xm.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [xm.packs.map(((mm, xm) => (0, bm.jsxs)(am.Fragment, {
          children: [xm > 0 && (0, bm.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, bm.jsx)("i", {})
          }), (0, bm.jsx)(Dm, {
            offered: mm,
            needsLogin: Qm,
            busy: Xm,
            highlight: Ym === mm.pack.packageId,
            lit: cm,
            onBuy: () => {
              ym(mm)
            }
          })]
        }, mm.pack.packageId))), Km && (0, bm.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, bm.jsx)(gm.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: em("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39903: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => rm,
      f: () => sm,
      j: () => Tm
    });
    Qm(39894);
    var am = Qm(5591),
      Xm = Qm(1969),
      Om = Qm(5586),
      nm = Qm(5674),
      gm = Qm(5755),
      Ym = Qm(5739),
      cm = Qm(5624),
      Km = Qm(1469),
      ym = Qm(1805),
      em = Qm(1394),
      Fm = Qm(1934),
      bm = Qm(1835),
      Vm = Qm(4998),
      Dm = Qm(5522),
      um = Qm(5689),
      Pm = Qm(5487),
      tm = Qm(5490),
      Jm = Qm(5497),
      Am = Qm(1375);
    const Zm = new gm.c(cm.getBillingClient, cm.addPurchaseRecordListener);

    function km(mm, xm) {
      return (null === mm || !(0, Pm.n)(mm)) && ((0, Xm.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${xm.pack.packageId}`
      }), null !== mm && (0, Pm.t)(mm), (0, um.s)() || rm(xm.pack.gems), !0)
    }
    const om = "newPlayerDeal";

    function Sm(mm, xm) {
      const Qm = mm.packs[xm];
      return void 0 === Qm ? null : {
        pkg: Qm.package,
        hostInput: (0, Ym.e)(om, null)
      }
    }

    function Tm(mm, xm) {
      const Qm = null === (0, tm.h)() && !xm;
      (0, Ym.m)(Qm ? Sm(mm, 0) : null), (0, Ym.m)(Qm ? Sm(mm, 1) : null)
    }

    function rm(mm) {
      ym.NotificationProvider.showCustomPopup({
        body: xm => (0, Am.jsx)(dm, {
          gems: mm,
          close: xm
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function dm(mm) {
      let {
        gems: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)();
      return (0, Am.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Am.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Am.jsx)(bm.d, {
            name: "circle-check"
          }), (0, Am.jsx)(Vm.j, {
            amount: xm
          }), (0, Am.jsx)("span", {
            children: am("newPlayerDeal:added")
          })]
        }), (0, Am.jsx)(Fm.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Qm,
          children: am("general:ok")
        })]
      })
    }

    function sm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Qm
      } = (0, em.d)(), Xm = (mm, Qm) => {
        xm(), (0, Om.e)(mm, Qm, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gm,
        notice: Ym,
        buy: Km
      } = (0, nm.e)(Xm), ym = (0, cm.usePageBillingEligible)(Qm), Fm = (0, tm.h)(), bm = null === Fm ? !ym : Fm.guest && !Qm.isLoggedIn();
      return {
        purchaseUnderWay: gm,
        notice: Ym,
        needsLogin: bm,
        buyPack: function(xm, Om) {
          (0, Pm.z)("new_player_deal.buy", (0, Jm.d)(xm.arm, mm, Om.pack.packageId)), null === Fm ? Km(function(mm) {
            return {
              sku: mm.pack.packageId,
              tier: mm.tier,
              amount: mm.pack.gems,
              bonusPercent: 0,
              package: mm.package
            }
          }(Om), null, om, {
            followPending: !1
          }).then((mm => {
            ! function(mm, xm, Qm) {
              const Xm = (0, Pm.b)(xm);
              switch (mm.kind) {
                case "completed":
                  km(Xm, Qm);
                  break;
                case "pending":
                case "blocked":
                  Zm.followForPage(mm.intentId, (() => {
                    Dm.premiumCurrencyWalletStore.refresh(), km(Xm, Qm)
                  }));
                  break;
                case "unknownPackage":
                  (0, Pm.J)(xm, null);
                  break;
                case "failed":
                  mm.errorKey === am.h.newPlayerDealUnavailable && (0, Pm.J)(xm, null)
              }
            }(mm, Qm, Om)
          })) : bm ? Xm(Om.pack.packageId, null) : km((0, Pm.b)(Qm), Om) && (0, um.s)() && (0, um.F)({
            amount: Om.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Om.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39894: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);