export const id = 184;
export const ids = [184];
export const modules = {
  10686: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(2945),
      Ow = xw(156),
      Ww = xw(2168),
      Sw = xw(10636),
      Cw = xw(1567),
      Hw = xw(1897),
      bw = xw(2125),
      mw = xw(8621),
      Dw = xw(2053),
      Yw = xw(10691),
      tw = xw(1446);
    const Mw = (0, ow.memo)((function(ww) {
      var dw;
      let {
        delegation: xw,
        endsAt: sw,
        compact: Mw = !1
      } = ww;
      const {
        t: nw,
        selectedLanguage: Vw
      } = (0, Cw.I)(), [Iw, Nw] = (0, ow.useState)(!1), [Pw, yw] = (0, ow.useState)(null), {
        delegationId: Ew,
        game: fw,
        membershipName: Jw,
        cores: pw,
        lockedUntil: Tw,
        unlocked: Uw
      } = xw, iw = null !== (dw = null === fw || void 0 === fw ? void 0 : fw.name) && void 0 !== dw ? dw : nw("memberCores:unavailableGame"), aw = (0, vw.E)(pw), Aw = Uw || Date.now() >= Tw, jw = ww => nw("memberCores:lockedUntil", {
        date: (0, Yw.b)(Vw.code, "memberCores:lockedUntil", ww)
      });
      let hw = null;
      null !== sw ? hw = nw("memberCores:endsOn", {
        date: (0, Yw.b)(Vw.code, "memberCores:endsOn", sw)
      }) : Aw || (hw = jw(Tw));
      const qw = async () => {
        var ww;
        if (await async function(ww, dw, xw) {
            return !0 === await Hw.NotificationProvider.showPromptPopup({
              title: null === dw ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: ww,
                  game: dw
                },
                subtitle: {
                  cores: xw
                },
                cancelText: {
                  membership: ww
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Jw, null !== (ww = null === fw || void 0 === fw ? void 0 : fw.name) && void 0 !== ww ? ww : null, aw)) {
          Nw(!0), yw(null);
          try {
            const ww = await Sw.d.end(Ew);
            "locked" === ww.outcome && yw(jw(ww.lockedUntil))
          } catch (dw) {
            console.error("MemberCores: ending a delegation failed:", dw), yw(nw("memberCores:endFailed"))
          } finally {
            Nw(!1)
          }
        }
      };
      return (0, tw.jsxs)("div", {
        className: Kw()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: Mw
        }),
        children: [!Mw && null !== fw && (0, tw.jsx)(bw.LinkPreserveSearch, {
          "aria-label": fw.name,
          to: (0, Ww.q)((0, Ow.z)(fw.schematicId), null === fw.urlId ? null : {
            urlId: fw.urlId,
            name: fw.name
          }),
          children: (0, tw.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, tw.jsx)(mw.c, {
              game: fw
            })
          })
        }), !Mw && null === fw && (0, tw.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, tw.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, tw.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Jw
          }), (0, tw.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: iw
          }), (0, tw.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === hw ? aw : `${aw} \xb7 ${hw}`
          }), null !== Pw && (0, tw.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Pw
          })]
        }), (0, tw.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [Aw && (0, tw.jsx)(Dw.P, {
            className: "MemberCoreDelegationButton",
            loading: Iw,
            padDestructive: !0,
            onClick: () => {
              qw()
            },
            children: nw("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10701: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => nw,
      d: () => Iw,
      g: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(2945),
      Ow = xw(5795),
      Ww = xw(10642),
      Sw = xw(1567),
      Cw = xw(5718),
      Hw = xw(5743),
      bw = xw(4943),
      mw = xw(6040),
      Dw = xw(2053),
      Yw = xw(6042),
      tw = xw(1446);

    function Mw(ww, dw) {
      var xw, sw, Kw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === ww ? null : null !== (xw = null !== (sw = null !== (Kw = ww.find((ww => ww.cores === dw))) && void 0 !== Kw ? Kw : (0, Ww.r)(ww, ow)) && void 0 !== sw ? sw : ww.at(-1)) && void 0 !== xw ? xw : null
    }

    function nw(ww) {
      var dw;
      let {
        plans: xw,
        loadingLevels: sw = vw.y,
        actionLabel: Kw,
        busy: Ww,
        paymentPending: bw = !1,
        notice: nw,
        closed: Iw = !1,
        analyticsClick: Nw,
        quiet: Pw = !1,
        startOnCores: yw = 0,
        QD: Ew,
        onChoose: fw
      } = ww;
      const {
        t: Jw
      } = (0, Sw.I)(), pw = Pw ? Dw.f : Dw.m, [Tw, Uw] = (0, ow.useState)(null), iw = void 0 === Ew ? Tw : Ew.cores, aw = Mw(xw, iw, yw), Aw = null === aw ? "\u2026" : (0, Ow.h)(Jw, aw.pkg, "short"), jw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.map((ww => ({
        cores: ww.cores,
        pkg: ww.pkg
      })))) && void 0 !== dw ? dw : sw.map((ww => ({
        cores: ww,
        pkg: null
      })));
      return (0, tw.jsxs)(tw.Fragment, {
        children: [(0, tw.jsx)("div", {
          className: "MemberCorePlans",
          children: jw.map((ww => {
            let {
              cores: dw,
              pkg: sw
            } = ww;
            return (0, tw.jsx)(Vw, {
              cores: dw,
              pkg: sw,
              picked: !Iw && dw === (null === aw || void 0 === aw ? void 0 : aw.cores),
              off: Iw,
              disabled: null === xw || Ww || bw || Iw,
              onPick: void 0 === Ew ? Uw : Ew.set
            }, dw)
          }))
        }), (0, tw.jsx)(pw, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === aw || bw || Iw,
          loading: Ww,
          onClick: () => {
            const ww = aw;
            Uw(ww.cores), fw(ww)
          },
          analyticsClick: Nw,
          children: (0, tw.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, tw.jsx)("span", {
              children: (0, tw.jsx)(Yw.d, {
                label: Kw(Aw),
                price: null === aw ? Aw : (0, Cw.e)(aw.pkg)
              })
            }), (0, tw.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: Jw("payments:recurring")
            })]
          })
        }), (0, tw.jsx)(Hw.b, {
          notice: nw,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === nw || void 0 === nw ? void 0 : nw.offersRestore) && (0, tw.jsx)(mw.g, {})]
      })
    }
    const Vw = (0, ow.memo)((function(ww) {
      let {
        cores: dw,
        pkg: xw,
        picked: sw,
        off: ow,
        disabled: Ww,
        onPick: Hw
      } = ww;
      const {
        t: mw
      } = (0, Sw.I)(), Dw = null === xw ? null : {
        price: (0, Cw.e)(xw),
        label: (0, Ow.h)(mw, xw, "short")
      };
      return (0, tw.jsxs)("button", {
        type: "button",
        className: Kw()("MemberCorePlan", {
          Selected: sw,
          Off: ow
        }),
        "aria-pressed": sw,
        "aria-label": null === Dw ? (0, vw.E)(dw) : `${(0,vw.E)(dw)}, ${Dw.label}`,
        disabled: Ww,
        onClick: () => {
          Hw(dw)
        },
        children: [(0, tw.jsx)(bw.e, {
          amount: dw,
          className: "MemberCorePlanCount"
        }), (0, tw.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === Dw && "\u2026", null !== Dw && (0, tw.jsx)(Yw.d, {
            ...Dw
          })]
        })]
      })
    }));

    function Iw(ww) {
      let {
        retry: dw
      } = ww;
      return (0, tw.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, tw.jsx)(Hw.e, {
          messageKey: "memberCores:plansLoadFailed",
          retry: dw,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10715: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw
    });
    var sw = xw(2911),
      Kw = xw(10642),
      ow = xw(5577),
      vw = xw(5655),
      Ow = xw(10660),
      Ww = xw(1567),
      Sw = xw(10701),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        upgrading: dw,
        quiet: xw = !1,
        QD: Hw,
        startOnCores: bw = 0,
        saysWhyClosed: mw = !0
      } = ww;
      const {
        t: Dw
      } = (0, Ww.I)(), {
        plans: Yw,
        loadFailed: tw,
        retry: Mw,
        purchaseUnderWay: nw,
        subscribeHeld: Vw,
        notice: Iw,
        changePlan: Nw
      } = (0, Ow.e)(vw.b), Pw = null === Yw ? null : (0, Kw.f)(Yw, dw.levels), yw = dw.subscription.actions.planChangedToday;
      return tw ? (0, Cw.jsx)(Sw.d, {
        retry: Mw
      }) : 0 === (null === Pw || void 0 === Pw ? void 0 : Pw.length) ? null : (0, Cw.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Cw.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: Dw("memberCores:biggerPlans")
        }), (0, Cw.jsx)("div", {
          className: "MemberCoresNote",
          children: Dw((Ew = (0, sw.getBillingStore)(), "googlePlay" === Ew ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === Ew ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, Cw.jsx)(Sw.c, {
          plans: Pw,
          loadingLevels: dw.levels,
          quiet: xw,
          QD: Hw,
          startOnCores: !0 === (null === Pw || void 0 === Pw ? void 0 : Pw.some((ww => ww.cores >= bw))) ? bw : 0,
          actionLabel: ww => Dw("payments:upgrade", {
            price: ww
          }),
          busy: nw,
          paymentPending: Vw,
          notice: null !== Iw && void 0 !== Iw ? Iw : yw && mw ? {
            kind: "info",
            key: ow.g
          } : null,
          closed: yw,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: ww => {
            Nw(dw, ww, "memberCores").then((ww => {
              "failed" === (null === ww || void 0 === ww ? void 0 : ww.kind) && ww.errorKey === ow.d && dw.reload()
            }))
          }
        })]
      });
      var Ew
    }
  },
  10696: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(1567),
      Kw = xw(4943),
      ow = xw(1446);

    function vw(ww) {
      let {
        mine: dw,
        amountClassName: xw
      } = ww;
      const {
        t: vw
      } = (0, sw.I)();
      return (0, ow.jsxs)(ow.Fragment, {
        children: [(0, ow.jsx)(Kw.e, {
          amount: dw.freeCores,
          className: xw
        }), vw(1 === dw.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(dw.ownedCores)
        })]
      })
    }
  },
  10670: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw
    });
    var sw = xw(2945),
      Kw = xw(2911),
      ow = xw(1567),
      vw = xw(5833),
      Ow = xw(1446);
    const Ww = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Sw = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function Cw(ww) {
      let {
        subscription: dw
      } = ww;
      if ("googlePlay" !== (0, Kw.getBillingStore)() || null === dw || 0 === dw.actions.changeTo.length || !(0, Kw.storeChangesPlansHere)()) return Sw;
      const xw = (0, sw.G)(dw.info.productId) === sw.y[0];
      return {
        ...Sw,
        googlePlay: xw ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function Hw(ww) {
      let {
        management: dw,
        backsMemberships: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)();
      return (0, Ow.jsx)(vw.f, {
        management: dw,
        name: sw("memberCores:planName"),
        cancelSubtitleKeys: xw ? Ww : void 0,
        storePageKeys: Cw(dw)
      })
    }
  },
  10691: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(1567);

    function Kw(ww, dw, xw) {
      return (0, sw.h)(ww, dw, function(ww) {
        return 6e4 * Math.ceil(ww / 6e4)
      }(xw), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10675: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Dw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(156),
      Ow = xw(2168),
      Ww = xw(2073),
      Sw = xw(2125),
      Cw = xw(8621),
      Hw = xw(5674),
      bw = xw(1446);
    const mw = (0, ow.memo)((function(ww) {
      let {
        entry: {
          game: dw
        },
        lit: xw,
        analyticsValue: sw,
        onClick: mw
      } = ww;
      const {
        schematicId: Dw,
        name: Yw
      } = dw, tw = (0, ow.useRef)(null), Mw = (0, Hw.g)(tw);
      return (0, bw.jsx)("li", {
        ref: tw,
        className: Kw()("MemberCoresGameTile", {
          MemberCoresGameTileLit: xw
        }),
        children: (0, bw.jsxs)(Sw.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, Ow.q)((0, vw.z)(Dw), dw),
          showPress: !0,
          title: Yw,
          ...(0, Ww.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: sw
          }),
          onClick: mw,
          children: [(0, bw.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, bw.jsx)(Cw.c, {
              game: dw,
              defer: !Mw
            })
          }), (0, bw.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Yw
          })]
        })
      })
    }));

    function Dw(ww) {
      let {
        games: dw,
        layout: xw,
        joinable: sw,
        analyticsValue: ow,
        onClick: vw
      } = ww;
      return (0, bw.jsx)("ul", {
        className: Kw()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === xw,
          MemberCoresGameTilesFew: "card" === xw && dw.length <= 3
        }),
        children: dw.map((ww => {
          var dw;
          return (0, bw.jsx)(mw, {
            entry: ww,
            lit: null !== (dw = null === sw || void 0 === sw ? void 0 : sw(ww)) && void 0 !== dw && dw,
            analyticsValue: ow,
            onClick: vw
          }, ww.game.schematicId)
        }))
      })
    }
  },
  10684: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Dw,
      d: () => Mw,
      e: () => tw
    });
    var sw = xw(66),
      Kw = xw(2945),
      ow = xw(2911),
      vw = xw(10636),
      Ow = xw(10642),
      Ww = xw(5493),
      Sw = xw(2100),
      Cw = xw(1481),
      Hw = xw(2937);

    function bw(ww, dw) {
      var xw;
      const sw = null !== (xw = ww.settledGames) && void 0 !== xw ? xw : null;
      if (null === sw) return null;
      if (!dw) return ww.gamesOnly ??= {
        games: sw,
        plans: []
      }, ww.gamesOnly;
      const Kw = ww.settledPlans;
      return void 0 === Kw ? null : (ww.withPlans ??= {
        games: sw,
        plans: Kw
      }, ww.withPlans)
    }
    const mw = new class {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ww, this.fetchPlans = dw, this.now = xw, this.current = null
      }
      peek(ww) {
        const dw = this.fresh();
        return null === dw ? null : bw(dw, ww)
      }
      async load(ww) {
        var dw;
        const xw = null !== (dw = this.fresh()) && void 0 !== dw ? dw : this.start();
        return ww && (xw.plans ??= this.fetchPlans().then((ww => (xw.settledPlans = ww, ww)))), await Promise.all([xw.games, ww ? xw.plans : null]), bw(xw, ww)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ww = {
          staleAt: this.now() + Hw.d,
          games: this.fetchGames().then((dw => {
            let {
              games: xw
            } = dw;
            return ww.settledGames = xw, xw
          }), (dw => (console.error("MemberCores: loading the games to spend MemberCores in failed:", dw), ww.settledGames = null, ww.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ww, ww
      }
    }((async () => await Sw.d.makeSocialApiRequest("/social/membercore-games", await Cw.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Ow.i)(await (0, Ww.e)(Kw.I))));

    function Dw() {
      if (!(0, ow.memberCorePlansSold)()) return;
      mw.load(!0);
      const {
        data: ww,
        failed: dw
      } = vw.d.getState();
      null !== ww || dw || vw.d.refreshUnlessFetching()
    }

    function Yw(ww, dw) {
      const [xw, Kw] = (0, sw.useState)((() => ww ? mw.peek(dw) : null));
      return (0, sw.useEffect)((() => {
        if (!ww) return;
        let xw = !1;
        return mw.load(dw).then((ww => {
          xw || Kw(ww)
        })), () => {
          xw = !0
        }
      }), [ww, dw]), ww ? xw : null
    }

    function tw() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const dw = (0, ow.useMemberCorePlansSold)(),
        xw = Yw(ww && dw, !0);
      return (0, sw.useMemo)((() => null === xw ? null : function(ww, dw) {
        const [xw] = dw;
        return void 0 === xw ? null : {
          games: ww,
          levels: dw.map((ww => {
            let {
              cores: dw
            } = ww;
            return dw
          })),
          smallestPlan: xw.pkg
        }
      }(xw.games, xw.plans)), [xw])
    }

    function Mw() {
      var ww, dw;
      return null !== (ww = null === (dw = Yw(!0, !1)) || void 0 === dw ? void 0 : dw.games) && void 0 !== ww ? ww : null
    }
  },
  10636: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      f: () => bw,
      h: () => Hw
    });
    var sw = xw(66),
      Kw = xw(3426),
      ow = xw(2100),
      vw = xw(2314),
      Ow = xw(1473),
      Ww = xw(1481);
    class Sw extends Kw.b {
      constructor() {
        super("MemberCore delegations", ((ww, dw) => ow.d.makeSocialApiRequest("/social/membercores/mine", ww, {}, {
          retries: dw ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(vw.c, "memberships")
      }
      async end(ww) {
        const dw = {
            delegationId: ww
          },
          xw = await this.send("/social/membercores/end", dw);
        return "ended" === xw.outcome && this.refresh(), xw
      }
      async endLockNow(ww) {
        const dw = {
          delegationId: ww
        };
        await this.send("/social/membercores/end-lock-now", dw), this.refresh()
      }
      async send(ww, dw) {
        return await ow.d.makeSocialApiRequest(ww, await Ww.userContextManager.getCurrentUserContext(), dw, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Cw = new Sw;

    function Hw() {
      const {
        userContext: ww
      } = (0, Ow.b)();
      (0, sw.useEffect)((() => Cw.refetchWhileShown()), []);
      const dw = (0, Kw.h)(Cw, !0);
      return dw.accountId === ww.whamm ? dw : {
        ...dw,
        data: null
      }
    }

    function bw(ww, dw) {
      return null !== ww && 0 === ww.ownedCores && dw.loaded && null === dw.subscription
    }
  },
  10642: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      f: () => Sw,
      i: () => vw,
      m: () => Cw,
      n: () => Ow,
      r: () => ow
    });
    var sw = xw(2945),
      Kw = xw(10651);

    function ow(ww, dw) {
      var xw;
      return null !== (xw = ww.find((ww => ww.cores >= dw))) && void 0 !== xw ? xw : null
    }

    function vw(ww) {
      return ww.flatMap((ww => {
        const dw = (0, sw.G)(ww.productId);
        return null === dw ? (console.warn(`Billing: the MemberCores placement sells ${ww.productId}, which is no MemberCore plan`), []) : [{
          cores: dw,
          pkg: ww
        }]
      })).sort(((ww, dw) => ww.cores - dw.cores))
    }
    const Ow = {
      entitlementId: sw.C,
      placementId: sw.I
    };

    function Ww(ww) {
      return ww.flatMap((ww => {
        const dw = (0, sw.G)(ww);
        return null === dw ? (console.warn(`Billing: a MemberCore subscription can change to ${ww}, which is no MemberCore plan`), []) : [dw]
      }))
    }

    function Sw(ww, dw) {
      return ww.filter((ww => dw.includes(ww.cores)))
    }

    function Cw(ww, dw, xw) {
      if (null === ww) return new Map;
      let sw = [];
      return ww.date.renews ? null !== dw && (sw = (0, Kw.d)(xw, dw)) : sw = xw, new Map(sw.map((dw => {
        let {
          delegationId: xw
        } = dw;
        return [xw, ww.date.at]
      })))
    }
  },
  10660: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      h: () => mw,
      l: () => bw
    });
    var sw = xw(66),
      Kw = xw(2945),
      ow = xw(5791),
      vw = xw(2911),
      Ow = xw(10636),
      Ww = xw(10642),
      Sw = xw(6034);

    function Cw(ww) {
      return null !== ww && ww.info.store === (0, vw.getBillingStore)()
    }

    function Hw(ww) {
      return (0, sw.useMemo)((() => null === ww ? [] : (0, Ww.d)(ww)), [ww])
    }

    function bw(ww) {
      let {
        subscription: dw,
        reload: xw
      } = ww;
      const sw = Hw(Cw(dw) && (0, vw.storeChangesPlansHere)() ? dw.actions.changeTo : null);
      return null === dw || 0 === sw.length ? null : {
        subscription: dw,
        levels: sw,
        reload: xw
      }
    }

    function mw(ww) {
      let {
        subscription: dw
      } = ww;
      const xw = Cw(dw),
        sw = Hw(xw ? dw.actions.changeAtRenewalTo : null),
        ow = xw ? dw.info.pendingProductId : null,
        vw = null === ow ? null : (0, Kw.G)(ow);
      return null === dw || 0 === sw.length && null === vw ? null : {
        subscription: dw,
        levels: sw,
        movingTo: vw
      }
    }
    const Dw = {
      placementId: Kw.I,
      plan: {
        item: Kw.I
      },
      loadPreview: null
    };

    function Yw(ww) {
      let {
        inPopup: dw = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xw = (0, vw.useMemberCorePlansSold)(),
        {
          offer: Cw,
          purchaseUnderWay: Hw,
          notice: bw,
          subscribeHeld: mw,
          mountedRef: Yw,
          checkOut: tw,
          retry: Mw
        } = (0, Sw.f)(Dw, ww),
        [nw, Vw] = (0, sw.useState)(!1);
      let Iw = null;
      async function Nw(ww) {
        if (!(0, ow.f)() || dw) return !0;
        Vw(!0);
        const xw = await (0, ow.g)((0, Kw.E)(ww.cores), ww.pkg);
        return Yw.current && Vw(!1), xw && Yw.current
      }
      return xw && "unavailable" !== (null === Cw || void 0 === Cw ? void 0 : Cw.kind) ? "loaded" === (null === Cw || void 0 === Cw ? void 0 : Cw.kind) && (Iw = (0, Ww.i)(Cw.packages)) : Iw = [], {
        plans: Iw,
        loadFailed: xw && "loadFailed" === (null === Cw || void 0 === Cw ? void 0 : Cw.kind),
        retry: Mw,
        purchaseUnderWay: Hw || nw,
        subscribeHeld: mw,
        notice: bw,
        subscribePlan: async function(ww, dw) {
          if (!await Nw(ww)) return null;
          const xw = await tw(ww.pkg, dw);
          return "completed" === (null === xw || void 0 === xw ? void 0 : xw.kind) && Ow.d.refresh(), xw
        },
        changePlan: async function(ww, dw, xw) {
          if (!await Nw(dw)) return null;
          const sw = await tw(dw.pkg, xw, ww.subscription.key);
          return "completed" === (null === sw || void 0 === sw ? void 0 : sw.kind) && (Ow.d.refresh(), Yw.current && ww.reload()), sw
        }
      }
    }
  },
  10668: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Mw,
      i: () => nw
    });
    var sw = xw(66),
      Kw = xw(5518),
      ow = xw(5516),
      vw = xw(149),
      Ow = xw(1473),
      Ww = xw(2314),
      Sw = xw(2911),
      Cw = xw(5567),
      Hw = xw(5824),
      bw = xw(5829),
      mw = xw(5807),
      Dw = xw(5493),
      Yw = xw(5499);

    function tw(ww, dw) {
      let {
        customerInfo: xw
      } = ww;
      const sw = (0, vw.e)(xw.entitlements, dw);
      if (void 0 !== sw) return Object.entries(xw.subscriptions).find((ww => {
        let [, dw] = ww;
        return dw.productId === sw.productId && dw.store === sw.store && !(0, Kw.j)(dw.status)
      }))
    }

    function Mw(ww) {
      var dw;
      return null !== (dw = ww.pendingProductId) && void 0 !== dw ? dw : ww.productId
    }

    function nw(ww, dw) {
      var xw;
      const {
        userContext: Kw
      } = (0, Ow.b)(), nw = (0, Sw.usePurchasesAllowed)(), Vw = dw && nw, Iw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.placementId) && void 0 !== xw ? xw : null, Nw = (0, sw.useRef)(ww);
      Nw.current = ww;
      const [Pw, yw] = (0, sw.useState)(null), [Ew, fw] = (0, sw.useState)(!1), [Jw, pw] = (0, sw.useState)(!1), [Tw, Uw] = (0, sw.useState)(null), [iw, aw] = (0, sw.useState)(0);
      (0, sw.useEffect)((() => {
        if (!Vw) return;
        let ww = !1;
        const dw = () => {
          (async function(ww) {
            var dw, xw;
            const [sw, Kw] = await Promise.all([(0, Yw.getBillingClient)().getSubscriptions(), null === ww ? [] : (0, Dw.e)(ww.placementId)]), ow = void 0 === (null === ww || void 0 === ww ? void 0 : ww.renewalPlacementIdOf) ? void 0 : tw(sw, ww.entitlementId), vw = void 0 === ow ? null : null !== (dw = null === ww || void 0 === ww || null === (xw = ww.renewalPlacementIdOf) || void 0 === xw ? void 0 : xw.call(ww, Mw(ow[1]))) && void 0 !== dw ? dw : null;
            return [sw, null === vw ? Kw : await (0, Dw.e)(vw)]
          })(Nw.current).then((dw => {
            let [xw, sw] = dw;
            ww || (yw({
              for: Kw,
              answer: xw,
              packages: sw
            }), fw(!1))
          }), (dw => {
            console.error("Billing: loading the player's subscriptions failed:", dw), ww || fw(!0)
          }))
        };
        dw();
        const xw = Ww.c.addRefetchListener("billing", dw);
        return () => {
          ww = !0, xw()
        }
      }), [Vw, Kw, Iw, iw]);
      const Aw = Vw && null !== ww && null !== Pw && Pw.for === Kw,
        jw = Aw ? function(ww, dw, xw, sw) {
          var Kw, Ow;
          const Ww = (0, mw.c)(ww.customerInfo, dw, sw),
            Cw = null === Ww ? void 0 : tw(ww, dw);
          if (null === Ww || void 0 === Cw) return null;
          const [bw, Dw] = Cw, Yw = (0, Sw.getBillingStore)(), nw = (0, Sw.getBillingSurface)(), Vw = Mw(Dw), Iw = Dw.store === Yw && null !== (Kw = xw.find((ww => ww.productId === Vw))) && void 0 !== Kw ? Kw : null;
          return {
            key: bw,
            info: Dw,
            actions: (0, Hw.q)(null !== (Ow = (0, vw.e)(ww.actions, bw)) && void 0 !== Ow ? Ow : ow.p, Dw, nw),
            date: Ww,
            pkg: Iw,
            storePage: (0, Hw.m)(Dw, nw)
          }
        }(Pw.answer, ww.entitlementId, Pw.packages, Date.now()) : null;
      const hw = Vw && null !== ww && Ew;
      return {
        subscription: jw,
        loaded: Aw,
        loading: Vw && null !== ww && !Aw && !hw,
        loadFailed: hw,
        busy: Jw,
        errorKey: Tw,
        change: async function(ww, dw) {
          if (null === jw || Jw || (0, bw.c)(Kw)) return !1;
          if (void 0 !== dw && !await dw()) return !1;
          pw(!0), Uw(null);
          try {
            const dw = await
            function(ww, dw) {
              const xw = (0, Yw.getBillingClient)();
              switch (dw) {
                case "cancel":
                  return xw.cancelSubscription(ww);
                case "resume":
                  return xw.resumeSubscription(ww);
                default:
                  return xw.changeSubscriptionAtRenewal(ww, dw.changeAtRenewalTo)
              }
            }(jw.key, ww);
            return yw((ww => null === ww ? null : {
              ...ww,
              for: Kw,
              answer: dw
            })), (0, Cw.e)(), !1
          } catch (xw) {
            return (0, bw.j)(xw, Uw), !0
          } finally {
            pw(!1)
          }
        },
        openManagePage: async function() {
          if (null !== jw && !Jw && !(0, bw.c)(Kw)) {
            pw(!0), Uw(null);
            try {
              await (0, bw.g)(jw.key)
            } catch (ww) {
              (0, bw.j)(ww, Uw)
            } finally {
              pw(!1)
            }
          }
        },
        reload: function() {
          fw(!1), aw((ww => ww + 1))
        }
      }
    }
  },
  10651: (ww, dw, xw) => {
    function sw(ww, dw) {
      let xw = function(ww) {
        let dw = 0;
        for (const {
            cores: xw
          }
          of ww) dw += xw;
        return dw
      }(ww);
      const sw = [],
        Kw = [...ww].sort(((ww, dw) => dw.startedAt - ww.startedAt));
      for (const ow of Kw) {
        if (xw <= dw) break;
        sw.push(ow), xw -= ow.cores
      }
      return sw
    }
    xw.d(dw, {
      d: () => sw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);