export const id = 295;
export const ids = [295];
export const modules = {
  42933: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => PH
    });
    var dm = Um(50),
      xm = Um(2008);
    const Am = "newPlayerDeal",
      Dm = 36e5,
      Bm = [4, 12, 20, 20, 30];
    const Pm = 12 * Dm;

    function Lm(mm) {
      return mm - Pm
    }

    function Fm(mm, Hm, Um) {
      const dm = Lm(Um);
      return Hm >= dm && Hm < Um && (null === mm.lastShownAt || mm.lastShownAt < dm)
    }

    function hm(mm, Hm) {
      const {
        arrival: Um,
        now: dm,
        endsAt: xm,
        playedOnDevice: Am
      } = Hm;
      return !(dm >= xm || !Am) && (!(!Fm(mm, dm, xm) && 0 !== mm.shownCount && null !== mm.lastShownAt) || "open" === Um && dm - mm.lastShownAt >= (Pm = mm.shownCount, Bm[Math.min(Math.max(Pm, 1), Bm.length) - 1] * Dm));
      var Pm
    }
    var bm = Um(483),
      am = Um(1972),
      km = Um(14),
      Rm = Um(2179),
      lm = Um(2803),
      Im = Um(5438),
      Nm = Um(5447),
      sm = Um(2723),
      pm = Um(1478),
      Mm = Um(1385);
    var Km = Um(1814),
      Qm = Um(25),
      qm = Um(1197),
      cm = Um(3332),
      Xm = Um(5196),
      tm = Um(1820),
      jm = Um(5200),
      Zm = Um(4052),
      Cm = Um(1376),
      nm = Um(7368),
      om = Um(5321),
      zm = Um(5325),
      Jm = Um(1471),
      um = Um(7246),
      Tm = Um(1946),
      em = Um(1585),
      Sm = Um(5738),
      rm = Um(40190),
      gm = Um(5331),
      ym = Um(40197),
      Em = Um(1361);

    function Vm(mm) {
      let {
        shownView: Hm,
        close: Um,
        shownAt: xm
      } = mm;
      const {
        t: Am
      } = (0, Jm.I)(), Dm = (0, om.M)(), {
        purchaseUnderWay: Bm,
        notice: Pm,
        needsLogin: Lm,
        buyPack: Fm
      } = (0, ym.h)("popup", (() => {
        Um(!1)
      })), hm = null === Dm;
      (0, dm.useEffect)((() => {
        hm && Um(!1)
      }), [hm, Um]);
      const bm = null !== Dm && void 0 !== Dm ? Dm : Hm;
      return (0, ym.j)(bm, Lm), (0, dm.useLayoutEffect)((() => {
        xm.current = performance.now()
      }), [xm]), (0, Em.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Em.jsx)(em.b, {
          children: Am("newPlayerDeal:title")
        }), (0, Em.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Am("newPlayerDeal:samePrice")
        }), (0, Em.jsx)(rm.c, {
          className: "NewPlayerDealClockBig",
          endsAt: bm.endsAt,
          children: (0, Em.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Am("newPlayerDeal:limit")
          })
        }), (0, Em.jsx)(rm.d, {
          view: bm,
          needsLogin: Lm,
          busy: Bm,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: mm => {
            (0, um.c)(xm, (() => {
              Fm(bm, mm)
            }))
          }
        }), (0, Em.jsx)(Sm.b, {
          notice: Pm,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Em.jsx)(Tm.e, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, um.c)(xm, (() => {
              Um(!0)
            }))
          },
          children: Am("newPlayerDeal:noThanks")
        })]
      })
    }

    function Wm(mm) {
      let {
        arm: Hm,
        children: Um
      } = mm;
      return (0, dm.useEffect)((() => {
        (0, om.E)(!0)
      }), []), (0, om.O)(Hm, "popup"), Um
    }

    function Om(mm) {
      let Hm = null;
      const Um = {
        current: 1 / 0
      };
      let dm = () => {};
      Km.NotificationProvider.showCustomPopup({
        body: xm => (dm = xm, (0, Em.jsx)(Wm, {
          arm: mm.arm,
          children: (0, Em.jsx)(Vm, {
            shownView: mm,
            close: mm => {
              Hm ??= mm, xm()
            },
            shownAt: Um
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, um.c)(Um, (() => {
            dm()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Um => {
        (0, om.E)(!1), !1 !== Hm && "notificationTornDown" !== Um && (0, om.z)("new_player_deal.close", (0, gm.e)(mm.arm, "popup"))
      }))
    }
    const fm = 2500,
      Gm = 6e4;
    const wm = 500,
      Ym = 6e4;

    function im(mm) {
      const Hm = Date.now() + Ym;
      return new Promise((Um => {
        const dm = () => {
          mm() ? (0, jm.h)() || Km.NotificationProvider.hasPopup() || (0, tm.n)() || (0, om.n)() || (0, Rm.q)() ? Date.now() > Hm ? Um(!1) : setTimeout(dm, wm) : Um(!0) : Um(!1)
        };
        dm()
      }))
    }
    const mH = "newPlayerDealPointerDeferred_";
    let HH = !1,
      UH = null;

    function dH(mm, Hm) {
      var Um;
      return (null === (Um = UH) || void 0 === Um ? void 0 : Um.accountId) === Hm && UH.shownCount === mm.shownCount
    }

    function xH(mm, Hm, Um) {
      return !!dH(Hm, Um) && (UH = null, (0, om.t)(Um), Om(mm), !0)
    }
    async function AH(mm, Hm, Um, dm) {
      if (HH) return !1;
      let xm;
      HH = !0;
      try {
        xm = await async function(mm) {
          const {
            newPlayerDeal: Hm,
            counted: Um
          } = await (0, Mm.postJsonWithMetricsCookiesAndJsonResponse)(`${pm.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: mm
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Hm,
            counted: !0 === Um
          }
        }(Hm.shownCount)
      } catch (Am) {
        return console.error("New player deal: counting a showing of its popup failed", Am), !1
      } finally {
        HH = !1
      }
      return (0, om.G)(Um, xm.newPlayerDeal), xm.counted && null !== xm.newPlayerDeal && (UH = {
        accountId: dm,
        shownCount: xm.newPlayerDeal.shownCount
      }, (0, cm.f)() && xH(mm, xm.newPlayerDeal, dm)), !0
    }
    let DH = null;

    function BH(mm, Hm, Um, Am, Dm) {
      var Bm;
      const {
        gameState: Pm
      } = (0, km.l)(["gameState"]), am = (0, cm.b)(Pm, (0, xm.q)().pathname), {
        pointing: Rm
      } = (0, Xm.i)(), lm = (0, dm.useRef)(Rm);
      lm.current = Rm;
      const Im = (0, dm.useRef)(mm);
      Im.current = mm;
      const Nm = (0, dm.useRef)(Hm);
      Nm.current = Hm;
      const pm = (0, dm.useRef)(Um);
      pm.current = Um;
      const [Mm, Km] = (0, dm.useState)(null), tm = (0, dm.useRef)(0), jm = (0, dm.useRef)(0), Zm = (0, dm.useRef)(!1), Cm = (0, dm.useCallback)((mm => {
        "open" === function(mm) {
          const Hm = mm ? (0, qm.f)() : (0, qm.t)(),
            Um = null !== Hm && Hm === DH ? "return" : "open";
          return DH = Hm, Um
        }(mm) && (Zm.current = !0), tm.current++, Km({
          seq: tm.current,
          kind: Zm.current ? "open" : "return"
        })
      }), []);
      (0, dm.useEffect)((() => {
        if (!am) return void Km(null);
        Cm(!0);
        const mm = () => {
          "visible" === document.visibilityState && Cm(!0)
        };
        return document.addEventListener("visibilitychange", mm), () => {
          document.removeEventListener("visibilitychange", mm)
        }
      }), [am, Cm]);
      const nm = null !== (Bm = null === mm || void 0 === mm ? void 0 : mm.endsAt) && void 0 !== Bm ? Bm : null;
      (0, dm.useEffect)((() => {
        if (!am || null === nm) return;
        const mm = Lm(nm) - Date.now();
        if (mm <= 0 || mm > sm.b) return;
        const Hm = setTimeout((() => {
          Cm(!1)
        }), mm);
        return () => {
          clearTimeout(Hm)
        }
      }), [am, nm, Cm]);
      const om = null !== mm && null !== Am && null === Dm;
      (0, dm.useEffect)((() => {
        if (null === Mm || !om || jm.current >= Mm.seq) return;
        const mm = () => tm.current === Mm.seq && (0, cm.f)(),
          Hm = setTimeout((() => {
            const Hm = Im.current,
              Um = Nm.current;
            if (null === Hm || null === Um || !mm()) return;
            jm.current = Mm.seq;
            const dm = Date.now(),
              xm = dH(Um, Am);
            if (!(xm || hm(Um, {
                arrival: Mm.kind,
                now: dm,
                endsAt: Hm.endsAt,
                playedOnDevice: Qm.f.getItem(bm.gc) > 0
              }))) return void(Zm.current = !1);
            const Dm = Fm(Um, dm, Hm.endsAt);
            im(mm).then((async mm => {
              const Hm = Im.current;
              mm && null !== Hm && Nm.current === Um && (!lm.current || Dm || function(mm, Hm) {
                return Qm.f.getItem(mH + mm) === Hm
              }(Am, Um.shownCount) ? xm ? xH(Hm, Um, Am) && (Zm.current = !1) : await AH(Hm, Um, pm.current, Am) && (Zm.current = !1) : function(mm, Hm) {
                Qm.f.setItem(mH + mm, Hm)
              }(Am, Um.shownCount))
            }))
          }), fm);
        return () => {
          clearTimeout(Hm)
        }
      }), [Mm, om, Am])
    }

    function PH() {
      const {
        userContext: mm
      } = (0, Cm.e)(), Hm = (0, lm.usePurchasesAllowed)(), [Um, xm] = (0, dm.useState)(zm.k);
      (0, dm.useEffect)((() => (xm((0, zm.k)()), (0, zm.n)(xm))), []);
      const Dm = (0, om.d)(mm);
      ! function(mm, Hm, Um) {
        const [xm, Dm] = (0, dm.useState)(0);
        (0, dm.useEffect)((() => {
          if (!Hm || null === mm) return;
          if (null !== Um) return void(0, om.C)(mm, (0, zm.f)());
          if (null !== (0, om.i)(mm)) return;
          let dm, xm = !1;
          return (0, Nm.getBillingClient)().getOfferings(Am).then((Hm => {
            let {
              offering: Um
            } = Hm;
            (0, om.C)(mm, null === Um ? [] : Um.packages.filter(Im.h))
          }), (mm => {
            console.error("New player deal: loading its prices failed", mm), xm || (dm = setTimeout((() => {
              Dm((mm => mm + 1))
            }), Gm))
          })), () => {
            xm = !0, clearTimeout(dm)
          }
        }), [mm, Hm, Um, xm])
      }(Dm, null !== (0, om.j)(mm) && (Hm || null !== Um), Um);
      const Bm = (0, om.M)();
      return BH(Bm, (0, om.j)(mm), mm, Dm, Um),
        function() {
          const {
            userContext: mm
          } = (0, Cm.e)(), {
            gameState: Hm
          } = (0, km.l)(["gameState"]);
          (0, dm.useEffect)((() => {
            if ("landingPage" !== Hm || !mm.isLoggedIn()) return;
            const Um = (0, om.f)(mm),
              dm = (0, Zm.E)((mm => Um.includes(mm.item)));
            null !== dm && ((0, am.reportAnalyticsClick)({
              id: "store.login_resume",
              value: dm.item
            }), (0, Zm.r)({
              mode: "self",
              source: "loginResume",
              highlight: dm.item
            }))
          }), [mm, Hm])
        }(),
        function(mm, Hm, Um) {
          const xm = (0, dm.useRef)(null);
          (0, dm.useEffect)((() => {
            if (null === Um || null === mm || null === Hm || xm.current === Um) return;
            xm.current = Um;
            const dm = mm.packs[0].pack;
            switch (Um.show) {
              case "popup":
                (0, om.t)(Hm), Om(mm);
                break;
              case "store":
                (0, Zm.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Zm.r)({
                  mode: "self",
                  source: "loginResume",
                  highlight: dm.packageId
                });
                break;
              case "bought":
                (0, Zm.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, om.r)(Hm), (0, ym.d)(dm.gems);
                break;
              case "gift":
                (0, Zm.r)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, nm.h)()
            }
          }), [Um, mm, Hm])
        }(Bm, Dm, Um), null
    }
  },
  40190: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      d: () => Im
    });
    Um(40192);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1544),
      Pm = Um(1946),
      Lm = Um(5346),
      Fm = Um(1844),
      hm = Um(4911),
      bm = Um(5708),
      am = Um(4058),
      km = Um(1361);

    function Rm(mm) {
      let {
        endsAt: Hm,
        className: Um,
        children: dm
      } = mm;
      return (0, km.jsxs)(Bm.d, {
        level: 2,
        as: "span",
        className: Am()("NewPlayerDealClock", Um),
        children: [(0, km.jsx)(Fm.d, {
          name: "hourglass"
        }), (0, km.jsx)(Lm.i, {
          toTime: Hm
        }), dm]
      })
    }

    function lm(mm) {
      let {
        offered: Hm,
        needsLogin: Um,
        busy: dm,
        highlight: xm,
        lit: Lm,
        onBuy: Fm
      } = mm;
      const {
        t: Rm
      } = (0, Dm.I)(), {
        pack: lm
      } = Hm, Im = (0, bm.e)(Hm.package), Nm = Rm("newPlayerDeal:split", {
        usual: lm.usualGems.toLocaleString(),
        bonus: (lm.gems - lm.usualGems).toLocaleString()
      });
      return (0, km.jsxs)(Bm.d, {
        level: 2,
        className: Am()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: xm
        }),
        children: [(0, km.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Lm && (0, km.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, km.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, km.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, km.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, km.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, km.jsx)("img", {
            src: am.d[Hm.tier],
            alt: "",
            draggable: !1
          }), (0, km.jsx)(Bm.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Rm("newPlayerDeal:tag")
          })]
        }), (0, km.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, km.jsx)(hm.d, {
            className: "NewPlayerDealPackAmount",
            amount: lm.gems
          }), Lm && (0, km.jsx)(Bm.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Nm
          }), !Lm && (0, km.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Nm
          })]
        }), (0, km.jsx)(Pm.h, {
          className: "NewPlayerDealBuy",
          loading: dm,
          onClick: Fm,
          ariaLabel: Rm("newPlayerDeal:buyLabel", {
            amount: lm.gems.toLocaleString(),
            price: Im
          }),
          children: Rm(Um ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Im
          })
        })]
      })
    }

    function Im(mm) {
      let {
        view: Hm,
        needsLogin: Um,
        busy: xm,
        highlight: Pm,
        lit: Lm = !1,
        limitBelow: Fm = !0,
        onBuy: hm
      } = mm;
      const {
        t: bm
      } = (0, Dm.I)();
      return (0, km.jsxs)("div", {
        className: Am()("NewPlayerDealPacks", Hm.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Hm.packs.map(((mm, Hm) => (0, km.jsxs)(dm.Fragment, {
          children: [Hm > 0 && (0, km.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, km.jsx)("i", {})
          }), (0, km.jsx)(lm, {
            offered: mm,
            needsLogin: Um,
            busy: xm,
            highlight: Pm === mm.pack.packageId,
            lit: Lm,
            onBuy: () => {
              hm(mm)
            }
          })]
        }, mm.pack.packageId))), Fm && (0, km.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, km.jsx)(Bm.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: bm("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40197: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => tm,
      h: () => Zm,
      j: () => Xm
    });
    Um(40192);
    var dm = Um(5421),
      xm = Um(1972),
      Am = Um(5409),
      Dm = Um(5475),
      Bm = Um(5552),
      Pm = Um(5537),
      Lm = Um(5447),
      Fm = Um(1471),
      hm = Um(1814),
      bm = Um(1376),
      am = Um(1946),
      km = Um(1844),
      Rm = Um(4911),
      lm = Um(5352),
      Im = Um(5489),
      Nm = Um(5321),
      sm = Um(5325),
      pm = Um(5331),
      Mm = Um(1361);
    const Km = new Bm.c(Lm.getBillingClient, Lm.addPurchaseRecordListener);

    function Qm(mm, Hm) {
      return (null === mm || !(0, Nm.l)(mm)) && ((0, xm.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Hm.pack.packageId}`
      }), null !== mm && (0, Nm.r)(mm), (0, Im.r)() || tm(Hm.pack.gems), !0)
    }
    const qm = "newPlayerDeal";

    function cm(mm, Hm) {
      const Um = mm.packs[Hm];
      return void 0 === Um ? null : {
        pkg: Um.package,
        hostInput: (0, Pm.b)(qm, null)
      }
    }

    function Xm(mm, Hm) {
      const Um = null === (0, sm.k)() && !Hm;
      (0, Pm.i)(Um ? cm(mm, 0) : null), (0, Pm.i)(Um ? cm(mm, 1) : null)
    }

    function tm(mm) {
      hm.NotificationProvider.showCustomPopup({
        body: Hm => (0, Mm.jsx)(jm, {
          gems: mm,
          close: Hm
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function jm(mm) {
      let {
        gems: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)();
      return (0, Mm.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Mm.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Mm.jsx)(km.d, {
            name: "circle-check"
          }), (0, Mm.jsx)(Rm.d, {
            amount: Hm
          }), (0, Mm.jsx)("span", {
            children: dm("newPlayerDeal:added")
          })]
        }), (0, Mm.jsx)(am.h, {
          className: "NewPlayerDealAddedOk",
          onClick: Um,
          children: dm("general:ok")
        })]
      })
    }

    function Zm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Um
      } = (0, bm.e)(), xm = (mm, Um) => {
        Hm(), (0, Am.c)(mm, Um, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Bm,
        notice: Pm,
        buy: Fm
      } = (0, Dm.e)(xm), hm = (0, Lm.usePageBillingEligible)(Um), am = (0, sm.k)(), km = null === am ? !hm : am.guest && !Um.isLoggedIn();
      return {
        purchaseUnderWay: Bm,
        notice: Pm,
        needsLogin: km,
        buyPack: function(Hm, Am) {
          (0, Nm.z)("new_player_deal.buy", (0, pm.e)(Hm.arm, mm, Am.pack.packageId)), null === am ? Fm(function(mm) {
            return {
              sku: mm.pack.packageId,
              tier: mm.tier,
              amount: mm.pack.gems,
              bonusPercent: 0,
              package: mm.package
            }
          }(Am), null, qm, {
            followPending: !1
          }).then((mm => {
            ! function(mm, Hm, Um) {
              const xm = (0, Nm.d)(Hm);
              switch (mm.kind) {
                case "completed":
                  Qm(xm, Um);
                  break;
                case "pending":
                case "blocked":
                  Km.followForPage(mm.intentId, (() => {
                    lm.premiumCurrencyWalletStore.refresh(), Qm(xm, Um)
                  }));
                  break;
                case "unknownPackage":
                  (0, Nm.G)(Hm, null);
                  break;
                case "failed":
                  mm.errorKey === dm.d.newPlayerDealUnavailable && (0, Nm.G)(Hm, null)
              }
            }(mm, Um, Am)
          })) : km ? xm(Am.pack.packageId, null) : Qm((0, Nm.d)(Um), Am) && (0, Im.r)() && (0, Im.G)({
            amount: Am.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Am.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40192: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);