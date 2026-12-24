export const id = 292;
export const ids = [292];
export const modules = {
  42103: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Gu
    });
    var ei = Ui(80),
      Ri = Ui(2020);
    const Wi = "newPlayerDeal",
      mi = 36e5,
      li = [4, 12, 20, 20, 30];
    const Gi = 12 * mi;

    function Ii(ii) {
      return ii - Gi
    }

    function vi(ii, ui, Ui) {
      const ei = Ii(Ui);
      return ui >= ei && ui < Ui && (null === ii.lastShownAt || ii.lastShownAt < ei)
    }

    function Si(ii, ui) {
      const {
        arrival: Ui,
        now: ei,
        endsAt: Ri,
        playedOnDevice: Wi
      } = ui;
      return !(ei >= Ri || !Wi) && (!(!vi(ii, ei, Ri) && 0 !== ii.shownCount && null !== ii.lastShownAt) || "open" === Ui && ei - ii.lastShownAt >= (Gi = ii.shownCount, li[Math.min(Math.max(Gi, 1), li.length) - 1] * mi));
      var Gi
    }
    var Pi = Ui(476),
      Di = Ui(1970),
      Zi = Ui(22),
      Xi = Ui(2190),
      Qi = Ui(2696),
      zi = Ui(5011),
      Yi = Ui(5020),
      di = Ui(2631),
      si = Ui(1478),
      Oi = Ui(1399);
    var ti = Ui(1803),
      Ti = Ui(45),
      qi = Ui(1198),
      gi = Ui(3188),
      ri = Ui(4847),
      ki = Ui(1807),
      ji = Ui(4850),
      ni = Ui(3235),
      Vi = Ui(1397),
      Hi = Ui(7054),
      Ei = Ui(4910),
      fi = Ui(4918),
      Ni = Ui(1470),
      yi = Ui(1939),
      Ki = Ui(1590),
      ci = Ui(5312),
      oi = Ui(39441),
      Fi = Ui(4921),
      xi = Ui(39450),
      ai = Ui(1366);

    function Ai(ii) {
      let {
        shownView: ui,
        close: Ui,
        shownAt: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ni.H)(), mi = (0, Ei.N)(), {
        purchaseUnderWay: li,
        notice: Gi,
        needsLogin: Ii,
        buyPack: vi
      } = (0, xi.g)("popup", (() => {
        Ui(!1)
      })), Si = null === mi;
      (0, ei.useEffect)((() => {
        Si && Ui(!1)
      }), [Si, Ui]);
      const Pi = null !== mi && void 0 !== mi ? mi : ui;
      (0, xi.i)(Pi, Ii), (0, ei.useLayoutEffect)((() => {
        Ri.current = performance.now()
      }), [Ri]);
      const Di = ii => {
        (0, Fi.o)(Ri.current, performance.now()) || ii()
      };
      return (0, ai.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, ai.jsx)(Ki.c, {
          children: Wi("newPlayerDeal:title")
        }), (0, ai.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Wi("newPlayerDeal:samePrice")
        }), (0, ai.jsx)(oi.d, {
          className: "NewPlayerDealClockBig",
          endsAt: Pi.endsAt,
          children: (0, ai.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Wi("newPlayerDeal:limit")
          })
        }), (0, ai.jsx)(oi.g, {
          view: Pi,
          needsLogin: Ii,
          busy: li,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ii => {
            Di((() => {
              vi(Pi, ii)
            }))
          }
        }), (0, ai.jsx)(ci.e, {
          notice: Gi,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, ai.jsx)(yi.f, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Di((() => {
              Ui(!0)
            }))
          },
          children: Wi("newPlayerDeal:noThanks")
        })]
      })
    }

    function Mi(ii) {
      let {
        arm: ui,
        children: Ui
      } = ii;
      return (0, ei.useEffect)((() => {
        (0, Ei.E)(!0)
      }), []), (0, Ei.O)(ui, "popup"), Ui
    }

    function bi(ii) {
      let ui = null;
      const Ui = {
        current: 1 / 0
      };
      let ei = () => {};
      ti.NotificationProvider.showCustomPopup({
        body: Ri => (ei = Ri, (0, ai.jsx)(Mi, {
          arm: ii.arm,
          children: (0, ai.jsx)(Ai, {
            shownView: ii,
            close: ii => {
              ui ??= ii, Ri()
            },
            shownAt: Ui
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Fi.o)(Ui.current, performance.now()) || ei()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Ui => {
        (0, Ei.E)(!1), !1 !== ui && "notificationTornDown" !== Ui && (0, Ei.y)("new_player_deal.close", (0, Fi.e)(ii.arm, "popup"))
      }))
    }
    const Ji = 2500,
      wi = 6e4;
    const Bi = 500,
      Li = 6e4;

    function Ci(ii) {
      const ui = Date.now() + Li;
      return new Promise((Ui => {
        const ei = () => {
          ii() ? (0, ji.e)() || ti.NotificationProvider.hasPopup() || (0, ki.n)() || (0, Ei.p)() || (0, Xi.t)() ? Date.now() > ui ? Ui(!1) : setTimeout(ei, Bi) : Ui(!0) : Ui(!1)
        };
        ei()
      }))
    }
    const iu = "newPlayerDealPointerDeferred_";
    let uu = !1,
      Uu = null;

    function eu(ii, ui) {
      var Ui;
      return (null === (Ui = Uu) || void 0 === Ui ? void 0 : Ui.accountId) === ui && Uu.shownCount === ii.shownCount
    }

    function Ru(ii, ui, Ui) {
      return !!eu(ui, Ui) && (Uu = null, (0, Ei.t)(Ui), bi(ii), !0)
    }
    async function Wu(ii, ui, Ui, ei) {
      if (uu) return !1;
      let Ri;
      uu = !0;
      try {
        Ri = await async function(ii) {
          const {
            newPlayerDeal: ui,
            counted: Ui
          } = await (0, Oi.postJsonWithMetricsCookiesAndJsonResponse)(`${si.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ii
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: ui,
            counted: !0 === Ui
          }
        }(ui.shownCount)
      } catch (Wi) {
        return console.error("New player deal: counting a showing of its popup failed", Wi), !1
      } finally {
        uu = !1
      }
      return (0, Ei.H)(Ui, Ri.newPlayerDeal), Ri.counted && null !== Ri.newPlayerDeal && (Uu = {
        accountId: ei,
        shownCount: Ri.newPlayerDeal.shownCount
      }, (0, gi.j)() && Ru(ii, Ri.newPlayerDeal, ei)), !0
    }
    let mu = null;

    function lu(ii, ui, Ui, Wi, mi) {
      var li;
      const {
        gameState: Gi
      } = (0, Zi.j)(["gameState"]), Di = (0, gi.e)(Gi, (0, Ri.x)().pathname), {
        pointing: Xi
      } = (0, ri.h)(), Qi = (0, ei.useRef)(Xi);
      Qi.current = Xi;
      const zi = (0, ei.useRef)(ii);
      zi.current = ii;
      const Yi = (0, ei.useRef)(ui);
      Yi.current = ui;
      const si = (0, ei.useRef)(Ui);
      si.current = Ui;
      const [Oi, ti] = (0, ei.useState)(null), ki = (0, ei.useRef)(0), ji = (0, ei.useRef)(0), ni = (0, ei.useRef)(!1), Vi = (0, ei.useCallback)((ii => {
        "open" === function(ii) {
          const ui = ii ? (0, qi.getVisitSessionId)() : (0, qi.peekVisitSessionId)(),
            Ui = null !== ui && ui === mu ? "return" : "open";
          return mu = ui, Ui
        }(ii) && (ni.current = !0), ki.current++, ti({
          seq: ki.current,
          kind: ni.current ? "open" : "return"
        })
      }), []);
      (0, ei.useEffect)((() => {
        if (!Di) return void ti(null);
        Vi(!0);
        const ii = () => {
          "visible" === document.visibilityState && Vi(!0)
        };
        return document.addEventListener("visibilitychange", ii), () => {
          document.removeEventListener("visibilitychange", ii)
        }
      }), [Di, Vi]);
      const Hi = null !== (li = null === ii || void 0 === ii ? void 0 : ii.endsAt) && void 0 !== li ? li : null;
      (0, ei.useEffect)((() => {
        if (!Di || null === Hi) return;
        const ii = Ii(Hi) - Date.now();
        if (ii <= 0 || ii > di.e) return;
        const ui = setTimeout((() => {
          Vi(!1)
        }), ii);
        return () => {
          clearTimeout(ui)
        }
      }), [Di, Hi, Vi]);
      const Ei = null !== ii && null !== Wi && null === mi;
      (0, ei.useEffect)((() => {
        if (null === Oi || !Ei || ji.current >= Oi.seq) return;
        const ii = () => ki.current === Oi.seq && (0, gi.j)(),
          ui = setTimeout((() => {
            const ui = zi.current,
              Ui = Yi.current;
            if (null === ui || null === Ui || !ii()) return;
            ji.current = Oi.seq;
            const ei = Date.now(),
              Ri = eu(Ui, Wi);
            if (!(Ri || Si(Ui, {
                arrival: Oi.kind,
                now: ei,
                endsAt: ui.endsAt,
                playedOnDevice: Ti.i.getItem(Pi.sc) > 0
              }))) return void(ni.current = !1);
            const mi = vi(Ui, ei, ui.endsAt);
            Ci(ii).then((async ii => {
              const ui = zi.current;
              ii && null !== ui && Yi.current === Ui && (!Qi.current || mi || function(ii, ui) {
                return Ti.i.getItem(iu + ii) === ui
              }(Wi, Ui.shownCount) ? Ri ? Ru(ui, Ui, Wi) && (ni.current = !1) : await Wu(ui, Ui, si.current, Wi) && (ni.current = !1) : function(ii, ui) {
                Ti.i.setItem(iu + ii, ui)
              }(Wi, Ui.shownCount))
            }))
          }), Ji);
        return () => {
          clearTimeout(ui)
        }
      }), [Oi, Ei, Wi])
    }

    function Gu() {
      const {
        userContext: ii
      } = (0, Vi.d)(), ui = (0, Qi.usePurchasesAllowed)(), [Ui, Ri] = (0, ei.useState)(fi.m);
      (0, ei.useEffect)((() => (Ri((0, fi.m)()), (0, fi.q)(Ri))), []);
      const mi = (0, Ei.b)(ii);
      ! function(ii, ui, Ui) {
        const [Ri, mi] = (0, ei.useState)(0);
        (0, ei.useEffect)((() => {
          if (!ui || null === ii) return;
          if (null !== Ui) return void(0, Ei.B)(ii, (0, fi.e)());
          if (null !== (0, Ei.f)(ii)) return;
          let ei, Ri = !1;
          return (0, Yi.getBillingClient)().getOfferings(Wi).then((ui => {
            let {
              offering: Ui
            } = ui;
            (0, Ei.B)(ii, null === Ui ? [] : Ui.packages.filter(zi.d))
          }), (ii => {
            console.error("New player deal: loading its prices failed", ii), Ri || (ei = setTimeout((() => {
              mi((ii => ii + 1))
            }), wi))
          })), () => {
            Ri = !0, clearTimeout(ei)
          }
        }), [ii, ui, Ui, Ri])
      }(mi, null !== (0, Ei.i)(ii) && (ui || null !== Ui), Ui);
      const li = (0, Ei.N)();
      return lu(li, (0, Ei.i)(ii), ii, mi, Ui),
        function() {
          const {
            userContext: ii
          } = (0, Vi.d)(), {
            gameState: ui
          } = (0, Zi.j)(["gameState"]);
          (0, ei.useEffect)((() => {
            if ("landingPage" !== ui || !ii.isLoggedIn()) return;
            const Ui = (0, Ei.e)(ii),
              ei = (0, ni.G)((ii => Ui.includes(ii.item)));
            null !== ei && ((0, Di.reportAnalyticsClick)({
              id: "store.login_resume",
              value: ei.item
            }), (0, ni.s)({
              mode: "self",
              source: "loginResume",
              highlight: ei.item
            }))
          }), [ii, ui])
        }(),
        function(ii, ui, Ui) {
          const Ri = (0, ei.useRef)(null);
          (0, ei.useEffect)((() => {
            if (null === Ui || null === ii || null === ui || Ri.current === Ui) return;
            Ri.current = Ui;
            const ei = ii.packs[0].pack;
            switch (Ui.show) {
              case "popup":
                (0, Ei.t)(ui), bi(ii);
                break;
              case "store":
                (0, ni.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, ni.s)({
                  mode: "self",
                  source: "loginResume",
                  highlight: ei.packageId
                });
                break;
              case "bought":
                (0, ni.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Ei.s)(ui), (0, xi.d)(ei.gems);
                break;
              case "gift":
                (0, ni.s)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Hi.e)()
            }
          }), [Ui, ii, ui])
        }(li, mi, Ui), null
    }
  },
  39441: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      g: () => zi
    });
    Ui(39448);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1557),
      Gi = Ui(1939),
      Ii = Ui(4933),
      vi = Ui(1845),
      Si = Ui(4469),
      Pi = Ui(5280),
      Di = Ui(3240),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        endsAt: ui,
        className: Ui,
        children: ei
      } = ii;
      return (0, Zi.jsxs)(li.e, {
        level: 2,
        as: "span",
        className: Wi()("NewPlayerDealClock", Ui),
        children: [(0, Zi.jsx)(vi.e, {
          name: "hourglass"
        }), (0, Zi.jsx)(Ii.e, {
          toTime: ui
        }), ei]
      })
    }

    function Qi(ii) {
      let {
        offered: ui,
        needsLogin: Ui,
        busy: ei,
        highlight: Ri,
        lit: Ii,
        onBuy: vi
      } = ii;
      const {
        t: Xi
      } = (0, mi.H)(), {
        pack: Qi
      } = ui, zi = (0, Pi.e)(ui.package), Yi = Xi("newPlayerDeal:split", {
        usual: Qi.usualGems.toLocaleString(),
        bonus: (Qi.gems - Qi.usualGems).toLocaleString()
      });
      return (0, Zi.jsxs)(li.e, {
        level: 2,
        className: Wi()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Ri
        }),
        children: [(0, Zi.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Ii && (0, Zi.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Zi.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Zi.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zi.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zi.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Zi.jsx)("img", {
            src: Di.d[ui.tier],
            alt: "",
            draggable: !1
          }), (0, Zi.jsx)(li.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Xi("newPlayerDeal:tag")
          })]
        }), (0, Zi.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Zi.jsx)(Si.h, {
            className: "NewPlayerDealPackAmount",
            amount: Qi.gems
          }), Ii && (0, Zi.jsx)(li.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Yi
          }), !Ii && (0, Zi.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Yi
          })]
        }), (0, Zi.jsx)(Gi.j, {
          className: "NewPlayerDealBuy",
          loading: ei,
          onClick: vi,
          ariaLabel: Xi("newPlayerDeal:buyLabel", {
            amount: Qi.gems.toLocaleString(),
            price: zi
          }),
          children: Xi(Ui ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: zi
          })
        })]
      })
    }

    function zi(ii) {
      let {
        view: ui,
        needsLogin: Ui,
        busy: Ri,
        highlight: Gi,
        lit: Ii = !1,
        limitBelow: vi = !0,
        onBuy: Si
      } = ii;
      const {
        t: Pi
      } = (0, mi.H)();
      return (0, Zi.jsxs)("div", {
        className: Wi()("NewPlayerDealPacks", ui.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ui.packs.map(((ii, ui) => (0, Zi.jsxs)(ei.Fragment, {
          children: [ui > 0 && (0, Zi.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Zi.jsx)("i", {})
          }), (0, Zi.jsx)(Qi, {
            offered: ii,
            needsLogin: Ui,
            busy: Ri,
            highlight: Gi === ii.pack.packageId,
            lit: Ii,
            onBuy: () => {
              Si(ii)
            }
          })]
        }, ii.pack.packageId))), vi && (0, Zi.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Zi.jsx)(li.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Pi("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      g: () => ni,
      i: () => ri
    });
    Ui(39448);
    var ei = Ui(4990),
      Ri = Ui(1970),
      Wi = Ui(4981),
      mi = Ui(5048),
      li = Ui(5117),
      Gi = Ui(5106),
      Ii = Ui(5020),
      vi = Ui(1470),
      Si = Ui(1803),
      Pi = Ui(1397),
      Di = Ui(1939),
      Zi = Ui(1845),
      Xi = Ui(4469),
      Qi = Ui(4941),
      zi = Ui(5059),
      Yi = Ui(4910),
      di = Ui(4918),
      si = Ui(4921),
      Oi = Ui(1366);
    const ti = new li.b(Ii.getBillingClient, Ii.addPurchaseRecordListener);

    function Ti(ii, ui) {
      return (null === ii || !(0, Yi.o)(ii)) && ((0, Ri.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ui.pack.packageId}`
      }), null !== ii && (0, Yi.s)(ii), (0, zi.u)() || ki(ui.pack.gems), !0)
    }
    const qi = "newPlayerDeal";

    function gi(ii, ui) {
      const Ui = ii.packs[ui];
      return void 0 === Ui ? null : {
        pkg: Ui.package,
        hostInput: (0, Gi.e)(qi, null)
      }
    }

    function ri(ii, ui) {
      const Ui = null === (0, di.m)() && !ui;
      (0, Gi.k)(Ui ? gi(ii, 0) : null), (0, Gi.k)(Ui ? gi(ii, 1) : null)
    }

    function ki(ii) {
      Si.NotificationProvider.showCustomPopup({
        body: ui => (0, Oi.jsx)(ji, {
          gems: ii,
          close: ui
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ji(ii) {
      let {
        gems: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)();
      return (0, Oi.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Oi.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Oi.jsx)(Zi.e, {
            name: "circle-check"
          }), (0, Oi.jsx)(Xi.h, {
            amount: ui
          }), (0, Oi.jsx)("span", {
            children: ei("newPlayerDeal:added")
          })]
        }), (0, Oi.jsx)(Di.j, {
          className: "NewPlayerDealAddedOk",
          onClick: Ui,
          children: ei("general:ok")
        })]
      })
    }

    function ni(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Ui
      } = (0, Pi.d)(), Ri = (ii, Ui) => {
        ui(), (0, Wi.e)(ii, Ui, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: li,
        notice: Gi,
        buy: vi
      } = (0, mi.d)(Ri), Si = (0, Ii.usePageBillingEligible)(Ui), Di = (0, di.m)(), Zi = null === Di ? !Si : Di.guest && !Ui.isLoggedIn();
      return {
        purchaseUnderWay: li,
        notice: Gi,
        needsLogin: Zi,
        buyPack: function(ui, Wi) {
          (0, Yi.y)("new_player_deal.buy", (0, si.e)(ui.arm, ii, Wi.pack.packageId)), null === Di ? vi(function(ii) {
            return {
              sku: ii.pack.packageId,
              tier: ii.tier,
              amount: ii.pack.gems,
              bonusPercent: 0,
              package: ii.package
            }
          }(Wi), null, qi, {
            followPending: !1
          }).then((ii => {
            ! function(ii, ui, Ui) {
              const Ri = (0, Yi.b)(ui);
              switch (ii.kind) {
                case "completed":
                  Ti(Ri, Ui);
                  break;
                case "pending":
                case "blocked":
                  ti.followForPage(ii.intentId, (() => {
                    Qi.premiumCurrencyWalletStore.refresh(), Ti(Ri, Ui)
                  }));
                  break;
                case "unknownPackage":
                  (0, Yi.H)(ui, null);
                  break;
                case "failed":
                  ii.errorKey === ei.e.newPlayerDealUnavailable && (0, Yi.H)(ui, null)
              }
            }(ii, Ui, Wi)
          })) : Zi ? Ri(Wi.pack.packageId, null) : Ti((0, Yi.b)(Ui), Wi) && (0, zi.u)() && (0, zi.H)({
            amount: Wi.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Wi.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39448: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);