export const id = 184;
export const ids = [184];
export const modules = {
  10315: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(2706),
      Lt = Bt(153),
      Yt = Bt(2005),
      Dt = Bt(10262),
      dt = Bt(1452),
      xt = Bt(1781),
      nt = Bt(1977),
      Ut = Bt(8199),
      Mt = Bt(1902),
      it = Bt(10321),
      Wt = Bt(1338);
    const ft = (0, Nt.memo)((function(tt) {
      var rt;
      let {
        delegation: Bt,
        endsAt: kt,
        compact: ft = !1
      } = tt;
      const {
        t: Kt,
        selectedLanguage: Zt
      } = (0, dt.B)(), [Xt, Qt] = (0, Nt.useState)(!1), [wt, ht] = (0, Nt.useState)(null), {
        delegationId: Ot,
        game: jt,
        membershipName: Pt,
        cores: ct,
        lockedUntil: bt,
        unlocked: mt
      } = Bt, yt = null !== (rt = null === jt || void 0 === jt ? void 0 : jt.name) && void 0 !== rt ? rt : Kt("memberCores:unavailableGame"), Ft = (0, gt.K)(ct), pt = mt || Date.now() >= bt, st = tt => Kt("memberCores:lockedUntil", {
        date: (0, it.d)(Zt.code, "memberCores:lockedUntil", tt)
      });
      let Ct = null;
      null !== kt ? Ct = Kt("memberCores:endsOn", {
        date: (0, it.d)(Zt.code, "memberCores:endsOn", kt)
      }) : pt || (Ct = st(bt));
      const Vt = async () => {
        var tt;
        if (await async function(tt, rt, Bt) {
            return !0 === await xt.NotificationProvider.showPromptPopup({
              title: null === rt ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: tt,
                  game: rt
                },
                subtitle: {
                  cores: Bt
                },
                cancelText: {
                  membership: tt
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Pt, null !== (tt = null === jt || void 0 === jt ? void 0 : jt.name) && void 0 !== tt ? tt : null, Ft)) {
          Qt(!0), ht(null);
          try {
            const tt = await Dt.b.end(Ot);
            "locked" === tt.outcome && ht(st(tt.lockedUntil))
          } catch (rt) {
            console.error("MemberCores: ending a delegation failed:", rt), ht(Kt("memberCores:endFailed"))
          } finally {
            Qt(!1)
          }
        }
      };
      return (0, Wt.jsxs)("div", {
        className: St()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: ft
        }),
        children: [!ft && null !== jt && (0, Wt.jsx)(nt.LinkPreserveSearch, {
          "aria-label": jt.name,
          to: (0, Yt.w)((0, Lt.z)(jt.schematicId), null === jt.urlId ? null : {
            urlId: jt.urlId,
            name: jt.name
          }),
          children: (0, Wt.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, Wt.jsx)(Ut.d, {
              game: jt
            })
          })
        }), !ft && null === jt && (0, Wt.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, Wt.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, Wt.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Pt
          }), (0, Wt.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: yt
          }), (0, Wt.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === Ct ? Ft : `${Ft} \xb7 ${Ct}`
          }), null !== wt && (0, Wt.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: wt
          })]
        }), (0, Wt.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [pt && (0, Wt.jsx)(Mt.R, {
            className: "MemberCoreDelegationButton",
            loading: Xt,
            padDestructive: !0,
            onClick: () => {
              Vt()
            },
            children: Kt("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10338: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Kt,
      g: () => Xt,
      k: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(2706),
      Lt = Bt(5237),
      Yt = Bt(10264),
      Dt = Bt(1452),
      dt = Bt(5162),
      xt = Bt(5187),
      nt = Bt(4354),
      Ut = Bt(5509),
      Mt = Bt(1902),
      it = Bt(5515),
      Wt = Bt(1338);

    function ft(tt, rt) {
      var Bt, kt, St;
      let Nt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === tt ? null : null !== (Bt = null !== (kt = null !== (St = tt.find((tt => tt.cores === rt))) && void 0 !== St ? St : (0, Yt.o)(tt, Nt)) && void 0 !== kt ? kt : tt.at(-1)) && void 0 !== Bt ? Bt : null
    }

    function Kt(tt) {
      var rt;
      let {
        plans: Bt,
        loadingLevels: kt = gt.B,
        actionLabel: St,
        busy: Yt,
        paymentPending: nt = !1,
        notice: Kt,
        closed: Xt = !1,
        analyticsClick: Qt,
        quiet: wt = !1,
        startOnCores: ht = 0,
        iM: Ot,
        onChoose: jt
      } = tt;
      const {
        t: Pt
      } = (0, Dt.B)(), ct = wt ? Mt.g : Mt.l, [bt, mt] = (0, Nt.useState)(null), yt = void 0 === Ot ? bt : Ot.cores, Ft = ft(Bt, yt, ht), pt = null === Ft ? "\u2026" : (0, Lt.f)(Pt, Ft.pkg, "short"), st = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.map((tt => ({
        cores: tt.cores,
        pkg: tt.pkg
      })))) && void 0 !== rt ? rt : kt.map((tt => ({
        cores: tt,
        pkg: null
      })));
      return (0, Wt.jsxs)(Wt.Fragment, {
        children: [(0, Wt.jsx)("div", {
          className: "MemberCorePlans",
          children: st.map((tt => {
            let {
              cores: rt,
              pkg: kt
            } = tt;
            return (0, Wt.jsx)(Zt, {
              cores: rt,
              pkg: kt,
              picked: !Xt && rt === (null === Ft || void 0 === Ft ? void 0 : Ft.cores),
              off: Xt,
              disabled: null === Bt || Yt || nt || Xt,
              onPick: void 0 === Ot ? mt : Ot.set
            }, rt)
          }))
        }), (0, Wt.jsx)(ct, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === Ft || nt || Xt,
          loading: Yt,
          onClick: () => {
            const tt = Ft;
            mt(tt.cores), jt(tt)
          },
          analyticsClick: Qt,
          children: (0, Wt.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, Wt.jsx)("span", {
              children: (0, Wt.jsx)(it.e, {
                label: St(pt),
                price: null === Ft ? pt : (0, dt.i)(Ft.pkg)
              })
            }), (0, Wt.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: Pt("payments:recurring")
            })]
          })
        }), (0, Wt.jsx)(xt.d, {
          notice: Kt,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === Kt || void 0 === Kt ? void 0 : Kt.offersRestore) && (0, Wt.jsx)(Ut.i, {})]
      })
    }
    const Zt = (0, Nt.memo)((function(tt) {
      let {
        cores: rt,
        pkg: Bt,
        picked: kt,
        off: Nt,
        disabled: Yt,
        onPick: xt
      } = tt;
      const {
        t: Ut
      } = (0, Dt.B)(), Mt = null === Bt ? null : {
        price: (0, dt.i)(Bt),
        label: (0, Lt.f)(Ut, Bt, "short")
      };
      return (0, Wt.jsxs)("button", {
        type: "button",
        className: St()("MemberCorePlan", {
          Selected: kt,
          Off: Nt
        }),
        "aria-pressed": kt,
        "aria-label": null === Mt ? (0, gt.K)(rt) : `${(0,gt.K)(rt)}, ${Mt.label}`,
        disabled: Yt,
        onClick: () => {
          xt(rt)
        },
        children: [(0, Wt.jsx)(nt.b, {
          amount: rt,
          className: "MemberCorePlanCount"
        }), (0, Wt.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === Mt && "\u2026", null !== Mt && (0, Wt.jsx)(it.e, {
            ...Mt
          })]
        })]
      })
    }));

    function Xt(tt) {
      let {
        retry: rt
      } = tt;
      return (0, Wt.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, Wt.jsx)(xt.g, {
          messageKey: "memberCores:plansLoadFailed",
          retry: rt,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10344: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt
    });
    var kt = Bt(2662),
      St = Bt(10264),
      Nt = Bt(4987),
      gt = Bt(5057),
      Lt = Bt(10280),
      Yt = Bt(1452),
      Dt = Bt(10338),
      dt = Bt(1338);

    function xt(tt) {
      let {
        upgrading: rt,
        quiet: Bt = !1,
        iM: xt,
        startOnCores: nt = 0,
        saysWhyClosed: Ut = !0
      } = tt;
      const {
        t: Mt
      } = (0, Yt.B)(), {
        plans: it,
        loadFailed: Wt,
        retry: ft,
        purchaseUnderWay: Kt,
        subscribeHeld: Zt,
        notice: Xt,
        changePlan: Qt
      } = (0, Lt.d)(gt.c), wt = null === it ? null : (0, St.f)(it, rt.levels), ht = rt.subscription.actions.planChangedToday;
      return Wt ? (0, dt.jsx)(Dt.g, {
        retry: ft
      }) : 0 === (null === wt || void 0 === wt ? void 0 : wt.length) ? null : (0, dt.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, dt.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: Mt("memberCores:biggerPlans")
        }), (0, dt.jsx)("div", {
          className: "MemberCoresNote",
          children: Mt((Ot = (0, kt.getBillingStore)(), "googlePlay" === Ot ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === Ot ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, dt.jsx)(Dt.c, {
          plans: wt,
          loadingLevels: rt.levels,
          quiet: Bt,
          iM: xt,
          startOnCores: !0 === (null === wt || void 0 === wt ? void 0 : wt.some((tt => tt.cores >= nt))) ? nt : 0,
          actionLabel: tt => Mt("payments:upgrade", {
            price: tt
          }),
          busy: Kt,
          paymentPending: Zt,
          notice: null !== Xt && void 0 !== Xt ? Xt : ht && Ut ? {
            kind: "info",
            key: Nt.j
          } : null,
          closed: ht,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: tt => {
            Qt(rt, tt, "memberCores").then((tt => {
              "failed" === (null === tt || void 0 === tt ? void 0 : tt.kind) && tt.errorKey === Nt.g && rt.reload()
            }))
          }
        })]
      });
      var Ot
    }
  },
  10330: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(1452),
      St = Bt(4354),
      Nt = Bt(1338);

    function gt(tt) {
      let {
        mine: rt,
        amountClassName: Bt
      } = tt;
      const {
        t: gt
      } = (0, kt.B)();
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [(0, Nt.jsx)(St.b, {
          amount: rt.freeCores,
          className: Bt
        }), gt(1 === rt.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(rt.ownedCores)
        })]
      })
    }
  },
  10291: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt
    });
    var kt = Bt(2706),
      St = Bt(2662),
      Nt = Bt(1452),
      gt = Bt(5279),
      Lt = Bt(1338);
    const Yt = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Dt = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function dt(tt) {
      let {
        subscription: rt
      } = tt;
      if ("googlePlay" !== (0, St.getBillingStore)() || null === rt || 0 === rt.actions.changeTo.length || !(0, St.storeChangesPlansHere)()) return Dt;
      const Bt = (0, kt.L)(rt.info.productId) === kt.B[0];
      return {
        ...Dt,
        googlePlay: Bt ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function xt(tt) {
      let {
        management: rt,
        backsMemberships: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)();
      return (0, Lt.jsx)(gt.h, {
        management: rt,
        name: kt("memberCores:planName"),
        cancelSubtitleKeys: Bt ? Yt : void 0,
        storePageKeys: dt(rt)
      })
    }
  },
  10321: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    var kt = Bt(1452);

    function St(tt, rt, Bt) {
      return (0, kt.e)(tt, rt, function(tt) {
        return 6e4 * Math.ceil(tt / 6e4)
      }(Bt), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10294: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ut
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(153),
      Lt = Bt(2005),
      Yt = Bt(1938),
      Dt = Bt(1977),
      dt = Bt(8199),
      xt = Bt(1338);
    const nt = (0, Nt.memo)((function(tt) {
      let {
        entry: {
          game: rt
        },
        lit: Bt,
        analyticsValue: kt,
        onClick: Nt
      } = tt;
      const {
        schematicId: nt,
        name: Ut
      } = rt;
      return (0, xt.jsx)("li", {
        className: St()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Bt
        }),
        children: (0, xt.jsxs)(Dt.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, Lt.w)((0, gt.z)(nt), rt),
          showPress: !0,
          title: Ut,
          ...(0, Yt.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: kt
          }),
          onClick: Nt,
          children: [(0, xt.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, xt.jsx)(dt.d, {
              game: rt
            })
          }), (0, xt.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Ut
          })]
        })
      })
    }));

    function Ut(tt) {
      let {
        games: rt,
        layout: Bt,
        joinable: kt,
        analyticsValue: Nt,
        onClick: gt
      } = tt;
      return (0, xt.jsx)("ul", {
        className: St()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Bt,
          MemberCoresGameTilesFew: "card" === Bt && rt.length <= 3
        }),
        children: rt.map((tt => {
          var rt;
          return (0, xt.jsx)(nt, {
            entry: tt,
            lit: null !== (rt = null === kt || void 0 === kt ? void 0 : kt(tt)) && void 0 !== rt && rt,
            analyticsValue: Nt,
            onClick: gt
          }, tt.game.schematicId)
        }))
      })
    }
  },
  10308: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Mt,
      h: () => ft,
      j: () => Wt
    });
    var kt = Bt(69),
      St = Bt(2706),
      Nt = Bt(2662),
      gt = Bt(10262),
      Lt = Bt(10264),
      Yt = Bt(4904),
      Dt = Bt(1960),
      dt = Bt(1375),
      xt = Bt(2698);

    function nt(tt, rt) {
      var Bt;
      const kt = null !== (Bt = tt.settledGames) && void 0 !== Bt ? Bt : null;
      if (null === kt) return null;
      if (!rt) return tt.gamesOnly ??= {
        games: kt,
        plans: []
      }, tt.gamesOnly;
      const St = tt.settledPlans;
      return void 0 === St ? null : (tt.withPlans ??= {
        games: kt,
        plans: St
      }, tt.withPlans)
    }
    const Ut = new class {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = tt, this.fetchPlans = rt, this.now = Bt, this.current = null
      }
      peek(tt) {
        const rt = this.fresh();
        return null === rt ? null : nt(rt, tt)
      }
      async load(tt) {
        var rt;
        const Bt = null !== (rt = this.fresh()) && void 0 !== rt ? rt : this.start();
        return tt && (Bt.plans ??= this.fetchPlans().then((tt => (Bt.settledPlans = tt, tt)))), await Promise.all([Bt.games, tt ? Bt.plans : null]), nt(Bt, tt)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const tt = {
          staleAt: this.now() + xt.e,
          games: this.fetchGames().then((rt => {
            let {
              games: Bt
            } = rt;
            return tt.settledGames = Bt, Bt
          }), (rt => (console.error("MemberCores: loading the games to spend MemberCores in failed:", rt), tt.settledGames = null, tt.staleAt = this.now() + 6e4, null)))
        };
        return this.current = tt, tt
      }
    }((async () => await Dt.e.makeSocialApiRequest("/social/membercore-games", await dt.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Lt.i)(await (0, Yt.i)(St.P))));

    function Mt() {
      if (!(0, Nt.memberCorePlansSold)()) return;
      Ut.load(!0);
      const {
        data: tt,
        failed: rt
      } = gt.b.getState();
      null !== tt || rt || gt.b.refreshUnlessFetching()
    }

    function it(tt, rt) {
      const [Bt, St] = (0, kt.useState)((() => tt ? Ut.peek(rt) : null));
      return (0, kt.useEffect)((() => {
        if (!tt) return;
        let Bt = !1;
        return Ut.load(rt).then((tt => {
          Bt || St(tt)
        })), () => {
          Bt = !0
        }
      }), [tt, rt]), tt ? Bt : null
    }

    function Wt() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const rt = (0, Nt.useMemberCorePlansSold)(),
        Bt = it(tt && rt, !0);
      return (0, kt.useMemo)((() => null === Bt ? null : function(tt, rt) {
        const [Bt] = rt;
        return void 0 === Bt ? null : {
          games: tt,
          levels: rt.map((tt => {
            let {
              cores: rt
            } = tt;
            return rt
          })),
          smallestPlan: Bt.pkg
        }
      }(Bt.games, Bt.plans)), [Bt])
    }

    function ft() {
      var tt, rt;
      return null !== (tt = null === (rt = it(!0, !1)) || void 0 === rt ? void 0 : rt.games) && void 0 !== tt ? tt : null
    }
  },
  10262: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => nt,
      h: () => xt
    });
    var kt = Bt(69),
      St = Bt(4833),
      Nt = Bt(1960),
      gt = Bt(2139),
      Lt = Bt(1366),
      Yt = Bt(1375);
    class Dt extends St.d {
      constructor() {
        super("MemberCore delegations", ((tt, rt) => Nt.e.makeSocialApiRequest("/social/membercores/mine", tt, {}, {
          retries: rt ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(gt.d, "memberships")
      }
      async end(tt) {
        const rt = {
            delegationId: tt
          },
          Bt = await this.send("/social/membercores/end", rt);
        return "ended" === Bt.outcome && this.refresh(), Bt
      }
      async endLockNow(tt) {
        const rt = {
          delegationId: tt
        };
        await this.send("/social/membercores/end-lock-now", rt), this.refresh()
      }
      async send(tt, rt) {
        return await Nt.e.makeSocialApiRequest(tt, await Yt.userContextManager.getCurrentUserContext(), rt, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const dt = new Dt;

    function xt() {
      const {
        userContext: tt
      } = (0, Lt.e)();
      (0, kt.useEffect)((() => dt.refetchWhileShown()), []);
      const rt = (0, St.i)(dt, !0);
      return rt.accountId === tt.whamm ? rt : {
        ...rt,
        data: null
      }
    }

    function nt(tt, rt) {
      return null !== tt && 0 === tt.ownedCores && rt.loaded && null === rt.subscription
    }
  },
  10264: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      f: () => Dt,
      i: () => gt,
      j: () => dt,
      l: () => Lt,
      o: () => Nt
    });
    var kt = Bt(2706),
      St = Bt(10271);

    function Nt(tt, rt) {
      var Bt;
      return null !== (Bt = tt.find((tt => tt.cores >= rt))) && void 0 !== Bt ? Bt : null
    }

    function gt(tt) {
      return tt.flatMap((tt => {
        const rt = (0, kt.L)(tt.productId);
        return null === rt ? (console.warn(`Billing: the MemberCores placement sells ${tt.productId}, which is no MemberCore plan`), []) : [{
          cores: rt,
          pkg: tt
        }]
      })).sort(((tt, rt) => tt.cores - rt.cores))
    }
    const Lt = {
      entitlementId: kt.G,
      placementId: kt.P
    };

    function Yt(tt) {
      return tt.flatMap((tt => {
        const rt = (0, kt.L)(tt);
        return null === rt ? (console.warn(`Billing: a MemberCore subscription can change to ${tt}, which is no MemberCore plan`), []) : [rt]
      }))
    }

    function Dt(tt, rt) {
      return tt.filter((tt => rt.includes(tt.cores)))
    }

    function dt(tt, rt, Bt) {
      if (null === tt) return new Map;
      let kt = [];
      return tt.date.renews ? null !== rt && (kt = (0, St.e)(Bt, rt)) : kt = Bt, new Map(kt.map((rt => {
        let {
          delegationId: Bt
        } = rt;
        return [Bt, tt.date.at]
      })))
    }
  },
  10280: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      g: () => Ut,
      h: () => nt
    });
    var kt = Bt(69),
      St = Bt(2706),
      Nt = Bt(5229),
      gt = Bt(2662),
      Lt = Bt(10262),
      Yt = Bt(10264),
      Dt = Bt(5504);

    function dt(tt) {
      return null !== tt && tt.info.store === (0, gt.getBillingStore)()
    }

    function xt(tt) {
      return (0, kt.useMemo)((() => null === tt ? [] : (0, Yt.e)(tt)), [tt])
    }

    function nt(tt) {
      let {
        subscription: rt,
        reload: Bt
      } = tt;
      const kt = xt(dt(rt) && (0, gt.storeChangesPlansHere)() ? rt.actions.changeTo : null);
      return null === rt || 0 === kt.length ? null : {
        subscription: rt,
        levels: kt,
        reload: Bt
      }
    }

    function Ut(tt) {
      let {
        subscription: rt
      } = tt;
      const Bt = dt(rt),
        kt = xt(Bt ? rt.actions.changeAtRenewalTo : null),
        Nt = Bt ? rt.info.pendingProductId : null,
        gt = null === Nt ? null : (0, St.L)(Nt);
      return null === rt || 0 === kt.length && null === gt ? null : {
        subscription: rt,
        levels: kt,
        movingTo: gt
      }
    }
    const Mt = {
      placementId: St.P,
      plan: {
        item: St.P
      },
      loadPreview: null
    };

    function it(tt) {
      let {
        inPopup: rt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bt = (0, gt.useMemberCorePlansSold)(),
        {
          offer: dt,
          purchaseUnderWay: xt,
          notice: nt,
          subscribeHeld: Ut,
          mountedRef: it,
          checkOut: Wt,
          retry: ft
        } = (0, Dt.e)(Mt, tt),
        [Kt, Zt] = (0, kt.useState)(!1);
      let Xt = null;
      async function Qt(tt) {
        if (!(0, Nt.f)() || rt) return !0;
        Zt(!0);
        const Bt = await (0, Nt.g)((0, St.K)(tt.cores), tt.pkg);
        return it.current && Zt(!1), Bt && it.current
      }
      return Bt && "unavailable" !== (null === dt || void 0 === dt ? void 0 : dt.kind) ? "loaded" === (null === dt || void 0 === dt ? void 0 : dt.kind) && (Xt = (0, Yt.i)(dt.packages)) : Xt = [], {
        plans: Xt,
        loadFailed: Bt && "loadFailed" === (null === dt || void 0 === dt ? void 0 : dt.kind),
        retry: ft,
        purchaseUnderWay: xt || Kt,
        subscribeHeld: Ut,
        notice: nt,
        subscribePlan: async function(tt, rt) {
          if (!await Qt(tt)) return null;
          const Bt = await Wt(tt.pkg, rt);
          return "completed" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) && Lt.b.refresh(), Bt
        },
        changePlan: async function(tt, rt, Bt) {
          if (!await Qt(rt)) return null;
          const kt = await Wt(rt.pkg, Bt, tt.subscription.key);
          return "completed" === (null === kt || void 0 === kt ? void 0 : kt.kind) && (Lt.b.refresh(), it.current && tt.reload()), kt
        }
      }
    }
  },
  10287: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ft,
      f: () => Kt
    });
    var kt = Bt(69),
      St = Bt(4930),
      Nt = Bt(4924),
      gt = Bt(147),
      Lt = Bt(1366),
      Yt = Bt(2139),
      Dt = Bt(2662),
      dt = Bt(4974),
      xt = Bt(5265),
      nt = Bt(5274),
      Ut = Bt(5246),
      Mt = Bt(4904),
      it = Bt(4913);

    function Wt(tt, rt) {
      let {
        customerInfo: Bt
      } = tt;
      const kt = (0, gt.c)(Bt.entitlements, rt);
      if (void 0 !== kt) return Object.entries(Bt.subscriptions).find((tt => {
        let [, rt] = tt;
        return rt.productId === kt.productId && rt.store === kt.store && !(0, St.l)(rt.status)
      }))
    }

    function ft(tt) {
      var rt;
      return null !== (rt = tt.pendingProductId) && void 0 !== rt ? rt : tt.productId
    }

    function Kt(tt, rt) {
      var Bt;
      const {
        userContext: St
      } = (0, Lt.e)(), Kt = (0, Dt.usePurchasesAllowed)(), Zt = rt && Kt, Xt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.placementId) && void 0 !== Bt ? Bt : null, Qt = (0, kt.useRef)(tt);
      Qt.current = tt;
      const [wt, ht] = (0, kt.useState)(null), [Ot, jt] = (0, kt.useState)(!1), [Pt, ct] = (0, kt.useState)(!1), [bt, mt] = (0, kt.useState)(null), [yt, Ft] = (0, kt.useState)(0);
      (0, kt.useEffect)((() => {
        if (!Zt) return;
        let tt = !1;
        const rt = () => {
          (async function(tt) {
            var rt, Bt;
            const [kt, St] = await Promise.all([(0, it.getBillingClient)().getSubscriptions(), null === tt ? [] : (0, Mt.i)(tt.placementId)]), Nt = void 0 === (null === tt || void 0 === tt ? void 0 : tt.renewalPlacementIdOf) ? void 0 : Wt(kt, tt.entitlementId), gt = void 0 === Nt ? null : null !== (rt = null === tt || void 0 === tt || null === (Bt = tt.renewalPlacementIdOf) || void 0 === Bt ? void 0 : Bt.call(tt, ft(Nt[1]))) && void 0 !== rt ? rt : null;
            return [kt, null === gt ? St : await (0, Mt.i)(gt)]
          })(Qt.current).then((rt => {
            let [Bt, kt] = rt;
            tt || (ht({
              for: St,
              answer: Bt,
              packages: kt
            }), jt(!1))
          }), (rt => {
            console.error("Billing: loading the player's subscriptions failed:", rt), tt || jt(!0)
          }))
        };
        rt();
        const Bt = Yt.d.addRefetchListener("billing", rt);
        return () => {
          tt = !0, Bt()
        }
      }), [Zt, St, Xt, yt]);
      const pt = Zt && null !== tt && null !== wt && wt.for === St,
        st = pt ? function(tt, rt, Bt, kt) {
          var St, Lt;
          const Yt = (0, Ut.d)(tt.customerInfo, rt, kt),
            dt = null === Yt ? void 0 : Wt(tt, rt);
          if (null === Yt || void 0 === dt) return null;
          const [nt, Mt] = dt, it = (0, Dt.getBillingStore)(), Kt = (0, Dt.getBillingSurface)(), Zt = ft(Mt), Xt = Mt.store === it && null !== (St = Bt.find((tt => tt.productId === Zt))) && void 0 !== St ? St : null;
          return {
            key: nt,
            info: Mt,
            actions: (0, xt.n)(null !== (Lt = (0, gt.c)(tt.actions, nt)) && void 0 !== Lt ? Lt : Nt.s, Mt, Kt),
            date: Yt,
            pkg: Xt,
            storePage: (0, xt.k)(Mt, Kt)
          }
        }(wt.answer, tt.entitlementId, wt.packages, Date.now()) : null;
      const Ct = Zt && null !== tt && Ot;
      return {
        subscription: st,
        loaded: pt,
        loading: Zt && null !== tt && !pt && !Ct,
        loadFailed: Ct,
        busy: Pt,
        errorKey: bt,
        change: async function(tt, rt) {
          if (null === st || Pt || (0, nt.e)(St)) return !1;
          if (void 0 !== rt && !await rt()) return !1;
          ct(!0), mt(null);
          try {
            const rt = await
            function(tt, rt) {
              const Bt = (0, it.getBillingClient)();
              switch (rt) {
                case "cancel":
                  return Bt.cancelSubscription(tt);
                case "resume":
                  return Bt.resumeSubscription(tt);
                default:
                  return Bt.changeSubscriptionAtRenewal(tt, rt.changeAtRenewalTo)
              }
            }(st.key, tt);
            return ht((tt => null === tt ? null : {
              ...tt,
              for: St,
              answer: rt
            })), (0, dt.f)(), !1
          } catch (Bt) {
            return (0, nt.l)(Bt, mt), !0
          } finally {
            ct(!1)
          }
        },
        openManagePage: async function() {
          if (null !== st && !Pt && !(0, nt.e)(St)) {
            ct(!0), mt(null);
            try {
              await (0, nt.i)(st.key)
            } catch (tt) {
              (0, nt.l)(tt, mt)
            } finally {
              ct(!1)
            }
          }
        },
        reload: function() {
          jt(!1), Ft((tt => tt + 1))
        }
      }
    }
  },
  10271: (tt, rt, Bt) => {
    function kt(tt, rt) {
      let Bt = function(tt) {
        let rt = 0;
        for (const {
            cores: Bt
          }
          of tt) rt += Bt;
        return rt
      }(tt);
      const kt = [],
        St = [...tt].sort(((tt, rt) => rt.startedAt - tt.startedAt));
      for (const Nt of St) {
        if (Bt <= rt) break;
        kt.push(Nt), Bt -= Nt.cores
      }
      return kt
    }
    Bt.d(rt, {
      e: () => kt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);