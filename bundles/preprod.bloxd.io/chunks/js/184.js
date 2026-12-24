export const id = 184;
export const ids = [184];
export const modules = {
  10324: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(2735),
      li = Ui(162),
      Gi = Ui(2046),
      Ii = Ui(10270),
      vi = Ui(1470),
      Si = Ui(1803),
      Pi = Ui(2013),
      Di = Ui(8251),
      Zi = Ui(1939),
      Xi = Ui(10332),
      Qi = Ui(1366);
    const zi = (0, Wi.memo)((function(ii) {
      var ui;
      let {
        delegation: Ui,
        endsAt: ei,
        compact: zi = !1
      } = ii;
      const {
        t: Yi,
        selectedLanguage: di
      } = (0, vi.H)(), [si, Oi] = (0, Wi.useState)(!1), [ti, Ti] = (0, Wi.useState)(null), {
        delegationId: qi,
        game: gi,
        membershipName: ri,
        cores: ki,
        lockedUntil: ji,
        unlocked: ni
      } = Ui, Vi = null !== (ui = null === gi || void 0 === gi ? void 0 : gi.name) && void 0 !== ui ? ui : Yi("memberCores:unavailableGame"), Hi = (0, mi.C)(ki), Ei = ni || Date.now() >= ji, fi = ii => Yi("memberCores:lockedUntil", {
        date: (0, Xi.d)(di.code, "memberCores:lockedUntil", ii)
      });
      let Ni = null;
      null !== ei ? Ni = Yi("memberCores:endsOn", {
        date: (0, Xi.d)(di.code, "memberCores:endsOn", ei)
      }) : Ei || (Ni = fi(ji));
      const yi = async () => {
        var ii;
        if (await async function(ii, ui, Ui) {
            return !0 === await Si.NotificationProvider.showPromptPopup({
              title: null === ui ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: ii,
                  game: ui
                },
                subtitle: {
                  cores: Ui
                },
                cancelText: {
                  membership: ii
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(ri, null !== (ii = null === gi || void 0 === gi ? void 0 : gi.name) && void 0 !== ii ? ii : null, Hi)) {
          Oi(!0), Ti(null);
          try {
            const ii = await Ii.b.end(qi);
            "locked" === ii.outcome && Ti(fi(ii.lockedUntil))
          } catch (ui) {
            console.error("MemberCores: ending a delegation failed:", ui), Ti(Yi("memberCores:endFailed"))
          } finally {
            Oi(!1)
          }
        }
      };
      return (0, Qi.jsxs)("div", {
        className: Ri()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: zi
        }),
        children: [!zi && null !== gi && (0, Qi.jsx)(Pi.LinkPreserveSearch, {
          "aria-label": gi.name,
          to: (0, Gi.z)((0, li.A)(gi.schematicId), null === gi.urlId ? null : {
            urlId: gi.urlId,
            name: gi.name
          }),
          children: (0, Qi.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, Qi.jsx)(Di.b, {
              game: gi
            })
          })
        }), !zi && null === gi && (0, Qi.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, Qi.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, Qi.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: ri
          }), (0, Qi.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: Vi
          }), (0, Qi.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === Ni ? Hi : `${Hi} \xb7 ${Ni}`
          }), null !== ti && (0, Qi.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: ti
          })]
        }), (0, Qi.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [Ei && (0, Qi.jsx)(Zi.N, {
            className: "MemberCoreDelegationButton",
            loading: si,
            padDestructive: !0,
            onClick: () => {
              yi()
            },
            children: Yi("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10341: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Yi,
      h: () => si,
      l: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(2735),
      li = Ui(5361),
      Gi = Ui(10278),
      Ii = Ui(1470),
      vi = Ui(5280),
      Si = Ui(5312),
      Pi = Ui(4469),
      Di = Ui(5632),
      Zi = Ui(1939),
      Xi = Ui(5640),
      Qi = Ui(1366);

    function zi(ii, ui) {
      var Ui, ei, Ri;
      let Wi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === ii ? null : null !== (Ui = null !== (ei = null !== (Ri = ii.find((ii => ii.cores === ui))) && void 0 !== Ri ? Ri : (0, Gi.v)(ii, Wi)) && void 0 !== ei ? ei : ii.at(-1)) && void 0 !== Ui ? Ui : null
    }

    function Yi(ii) {
      var ui;
      let {
        plans: Ui,
        loadingLevels: ei = mi.v,
        actionLabel: Ri,
        busy: Gi,
        paymentPending: Pi = !1,
        notice: Yi,
        closed: si = !1,
        analyticsClick: Oi,
        quiet: ti = !1,
        startOnCores: Ti = 0,
        wD: qi,
        onChoose: gi
      } = ii;
      const {
        t: ri
      } = (0, Ii.H)(), ki = ti ? Zi.e : Zi.j, [ji, ni] = (0, Wi.useState)(null), Vi = void 0 === qi ? ji : qi.cores, Hi = zi(Ui, Vi, Ti), Ei = null === Hi ? "\u2026" : (0, li.d)(ri, Hi.pkg, "short"), fi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.map((ii => ({
        cores: ii.cores,
        pkg: ii.pkg
      })))) && void 0 !== ui ? ui : ei.map((ii => ({
        cores: ii,
        pkg: null
      })));
      return (0, Qi.jsxs)(Qi.Fragment, {
        children: [(0, Qi.jsx)("div", {
          className: "MemberCorePlans",
          children: fi.map((ii => {
            let {
              cores: ui,
              pkg: ei
            } = ii;
            return (0, Qi.jsx)(di, {
              cores: ui,
              pkg: ei,
              picked: !si && ui === (null === Hi || void 0 === Hi ? void 0 : Hi.cores),
              off: si,
              disabled: null === Ui || Gi || Pi || si,
              onPick: void 0 === qi ? ni : qi.set
            }, ui)
          }))
        }), (0, Qi.jsx)(ki, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === Hi || Pi || si,
          loading: Gi,
          onClick: () => {
            const ii = Hi;
            ni(ii.cores), gi(ii)
          },
          analyticsClick: Oi,
          children: (0, Qi.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, Qi.jsx)("span", {
              children: (0, Qi.jsx)(Xi.c, {
                label: Ri(Ei),
                price: null === Hi ? Ei : (0, vi.e)(Hi.pkg)
              })
            }), (0, Qi.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: ri("payments:recurring")
            })]
          })
        }), (0, Qi.jsx)(Si.e, {
          notice: Yi,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === Yi || void 0 === Yi ? void 0 : Yi.offersRestore) && (0, Qi.jsx)(Di.d, {})]
      })
    }
    const di = (0, Wi.memo)((function(ii) {
      let {
        cores: ui,
        pkg: Ui,
        picked: ei,
        off: Wi,
        disabled: Gi,
        onPick: Si
      } = ii;
      const {
        t: Di
      } = (0, Ii.H)(), Zi = null === Ui ? null : {
        price: (0, vi.e)(Ui),
        label: (0, li.d)(Di, Ui, "short")
      };
      return (0, Qi.jsxs)("button", {
        type: "button",
        className: Ri()("MemberCorePlan", {
          Selected: ei,
          Off: Wi
        }),
        "aria-pressed": ei,
        "aria-label": null === Zi ? (0, mi.C)(ui) : `${(0,mi.C)(ui)}, ${Zi.label}`,
        disabled: Gi,
        onClick: () => {
          Si(ui)
        },
        children: [(0, Qi.jsx)(Pi.b, {
          amount: ui,
          className: "MemberCorePlanCount"
        }), (0, Qi.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === Zi && "\u2026", null !== Zi && (0, Qi.jsx)(Xi.c, {
            ...Zi
          })]
        })]
      })
    }));

    function si(ii) {
      let {
        retry: ui
      } = ii;
      return (0, Qi.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, Qi.jsx)(Si.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: ui,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10347: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si
    });
    var ei = Ui(2696),
      Ri = Ui(10278),
      Wi = Ui(5097),
      mi = Ui(5180),
      li = Ui(10292),
      Gi = Ui(1470),
      Ii = Ui(10341),
      vi = Ui(1366);

    function Si(ii) {
      let {
        upgrading: ui,
        quiet: Ui = !1,
        wD: Si,
        startOnCores: Pi = 0,
        saysWhyClosed: Di = !0
      } = ii;
      const {
        t: Zi
      } = (0, Gi.H)(), {
        plans: Xi,
        loadFailed: Qi,
        retry: zi,
        purchaseUnderWay: Yi,
        subscribeHeld: di,
        notice: si,
        changePlan: Oi
      } = (0, li.d)(mi.d), ti = null === Xi ? null : (0, Ri.i)(Xi, ui.levels), Ti = ui.subscription.actions.planChangedToday;
      return Qi ? (0, vi.jsx)(Ii.h, {
        retry: zi
      }) : 0 === (null === ti || void 0 === ti ? void 0 : ti.length) ? null : (0, vi.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, vi.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: Zi("memberCores:biggerPlans")
        }), (0, vi.jsx)("div", {
          className: "MemberCoresNote",
          children: Zi((qi = (0, ei.getBillingStore)(), "googlePlay" === qi ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === qi ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, vi.jsx)(Ii.d, {
          plans: ti,
          loadingLevels: ui.levels,
          quiet: Ui,
          wD: Si,
          startOnCores: !0 === (null === ti || void 0 === ti ? void 0 : ti.some((ii => ii.cores >= Pi))) ? Pi : 0,
          actionLabel: ii => Zi("payments:upgrade", {
            price: ii
          }),
          busy: Yi,
          paymentPending: di,
          notice: null !== si && void 0 !== si ? si : Ti && Di ? {
            kind: "info",
            key: Wi.g
          } : null,
          closed: Ti,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: ii => {
            Oi(ui, ii, "memberCores").then((ii => {
              "failed" === (null === ii || void 0 === ii ? void 0 : ii.kind) && ii.errorKey === Wi.f && ui.reload()
            }))
          }
        })]
      });
      var qi
    }
  },
  10337: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(1470),
      Ri = Ui(4469),
      Wi = Ui(1366);

    function mi(ii) {
      let {
        mine: ui,
        amountClassName: Ui
      } = ii;
      const {
        t: mi
      } = (0, ei.H)();
      return (0, Wi.jsxs)(Wi.Fragment, {
        children: [(0, Wi.jsx)(Ri.b, {
          amount: ui.freeCores,
          className: Ui
        }), mi(1 === ui.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(ui.ownedCores)
        })]
      })
    }
  },
  10304: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si
    });
    var ei = Ui(2735),
      Ri = Ui(2696),
      Wi = Ui(1470),
      mi = Ui(5401),
      li = Ui(1366);
    const Gi = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Ii = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function vi(ii) {
      let {
        subscription: ui
      } = ii;
      if ("googlePlay" !== (0, Ri.getBillingStore)() || null === ui || 0 === ui.actions.changeTo.length || !(0, Ri.storeChangesPlansHere)()) return Ii;
      const Ui = (0, ei.E)(ui.info.productId) === ei.v[0];
      return {
        ...Ii,
        googlePlay: Ui ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function Si(ii) {
      let {
        management: ui,
        backsMemberships: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)();
      return (0, li.jsx)(mi.f, {
        management: ui,
        name: ei("memberCores:planName"),
        cancelSubtitleKeys: Ui ? Gi : void 0,
        storePageKeys: vi(ui)
      })
    }
  },
  10332: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(1470);

    function Ri(ii, ui, Ui) {
      return (0, ei.g)(ii, ui, function(ii) {
        return 6e4 * Math.ceil(ii / 6e4)
      }(Ui), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10313: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Di
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(162),
      li = Ui(2046),
      Gi = Ui(1970),
      Ii = Ui(2013),
      vi = Ui(8251),
      Si = Ui(1366);
    const Pi = (0, Wi.memo)((function(ii) {
      let {
        entry: {
          game: ui
        },
        lit: Ui,
        analyticsValue: ei,
        onClick: Wi
      } = ii;
      const {
        schematicId: Pi,
        name: Di
      } = ui;
      return (0, Si.jsx)("li", {
        className: Ri()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Ui
        }),
        children: (0, Si.jsxs)(Ii.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, li.z)((0, mi.A)(Pi), ui),
          showPress: !0,
          title: Di,
          ...(0, Gi.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: ei
          }),
          onClick: Wi,
          children: [(0, Si.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, Si.jsx)(vi.b, {
              game: ui
            })
          }), (0, Si.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Di
          })]
        })
      })
    }));

    function Di(ii) {
      let {
        games: ui,
        layout: Ui,
        joinable: ei,
        analyticsValue: Wi,
        onClick: mi
      } = ii;
      return (0, Si.jsx)("ul", {
        className: Ri()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Ui,
          MemberCoresGameTilesFew: "card" === Ui && ui.length <= 3
        }),
        children: ui.map((ii => {
          var ui;
          return (0, Si.jsx)(Pi, {
            entry: ii,
            lit: null !== (ui = null === ei || void 0 === ei ? void 0 : ei(ii)) && void 0 !== ui && ui,
            analyticsValue: Wi,
            onClick: mi
          }, ii.game.schematicId)
        }))
      })
    }
  },
  10318: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Zi,
      c: () => zi,
      g: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(2735),
      Wi = Ui(2696),
      mi = Ui(10270),
      li = Ui(10278),
      Gi = Ui(5011),
      Ii = Ui(1996),
      vi = Ui(1399),
      Si = Ui(2727);

    function Pi(ii, ui) {
      var Ui;
      const ei = null !== (Ui = ii.settledGames) && void 0 !== Ui ? Ui : null;
      if (null === ei) return null;
      if (!ui) return ii.gamesOnly ??= {
        games: ei,
        plans: []
      }, ii.gamesOnly;
      const Ri = ii.settledPlans;
      return void 0 === Ri ? null : (ii.withPlans ??= {
        games: ei,
        plans: Ri
      }, ii.withPlans)
    }
    const Di = new class {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ii, this.fetchPlans = ui, this.now = Ui, this.current = null
      }
      peek(ii) {
        const ui = this.fresh();
        return null === ui ? null : Pi(ui, ii)
      }
      async load(ii) {
        var ui;
        const Ui = null !== (ui = this.fresh()) && void 0 !== ui ? ui : this.start();
        return ii && (Ui.plans ??= this.fetchPlans().then((ii => (Ui.settledPlans = ii, ii)))), await Promise.all([Ui.games, ii ? Ui.plans : null]), Pi(Ui, ii)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ii = {
          staleAt: this.now() + Si.b,
          games: this.fetchGames().then((ui => {
            let {
              games: Ui
            } = ui;
            return ii.settledGames = Ui, Ui
          }), (ui => (console.error("MemberCores: loading the games to spend MemberCores in failed:", ui), ii.settledGames = null, ii.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ii, ii
      }
    }((async () => await Ii.d.makeSocialApiRequest("/social/membercore-games", await vi.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, li.m)(await (0, Gi.h)(Ri.I))));

    function Zi() {
      if (!(0, Wi.memberCorePlansSold)()) return;
      Di.load(!0);
      const {
        data: ii,
        failed: ui
      } = mi.b.getState();
      null !== ii || ui || mi.b.refreshUnlessFetching()
    }

    function Xi(ii, ui) {
      const [Ui, Ri] = (0, ei.useState)((() => ii ? Di.peek(ui) : null));
      return (0, ei.useEffect)((() => {
        if (!ii) return;
        let Ui = !1;
        return Di.load(ui).then((ii => {
          Ui || Ri(ii)
        })), () => {
          Ui = !0
        }
      }), [ii, ui]), ii ? Ui : null
    }

    function Qi() {
      let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const ui = (0, Wi.useMemberCorePlansSold)(),
        Ui = Xi(ii && ui, !0);
      return (0, ei.useMemo)((() => null === Ui ? null : function(ii, ui) {
        const [Ui] = ui;
        return void 0 === Ui ? null : {
          games: ii,
          levels: ui.map((ii => {
            let {
              cores: ui
            } = ii;
            return ui
          })),
          smallestPlan: Ui.pkg
        }
      }(Ui.games, Ui.plans)), [Ui])
    }

    function zi() {
      var ii, ui;
      return null !== (ii = null === (ui = Xi(!0, !1)) || void 0 === ui ? void 0 : ui.games) && void 0 !== ii ? ii : null
    }
  },
  10270: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => Pi,
      g: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(4943),
      Wi = Ui(1996),
      mi = Ui(2199),
      li = Ui(1397),
      Gi = Ui(1399);
    class Ii extends Ri.e {
      constructor() {
        super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
          retries: ui ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(mi.b, "memberships")
      }
      async end(ii) {
        const ui = {
            delegationId: ii
          },
          Ui = await this.send("/social/membercores/end", ui);
        return "ended" === Ui.outcome && this.refresh(), Ui
      }
      async endLockNow(ii) {
        const ui = {
          delegationId: ii
        };
        await this.send("/social/membercores/end-lock-now", ui), this.refresh()
      }
      async send(ii, ui) {
        return await Wi.d.makeSocialApiRequest(ii, await Gi.userContextManager.getCurrentUserContext(), ui, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const vi = new Ii;

    function Si() {
      const {
        userContext: ii
      } = (0, li.d)();
      (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
      const ui = (0, Ri.i)(vi, !0);
      return ui.accountId === ii.whamm ? ui : {
        ...ui,
        data: null
      }
    }

    function Pi(ii, ui) {
      return null !== ii && 0 === ii.ownedCores && ui.loaded && null === ui.subscription
    }
  },
  10278: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      i: () => Ii,
      m: () => mi,
      q: () => vi,
      u: () => li,
      v: () => Wi
    });
    var ei = Ui(2735),
      Ri = Ui(10283);

    function Wi(ii, ui) {
      var Ui;
      return null !== (Ui = ii.find((ii => ii.cores >= ui))) && void 0 !== Ui ? Ui : null
    }

    function mi(ii) {
      return ii.flatMap((ii => {
        const ui = (0, ei.E)(ii.productId);
        return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
          cores: ui,
          pkg: ii
        }]
      })).sort(((ii, ui) => ii.cores - ui.cores))
    }
    const li = {
      entitlementId: ei.A,
      placementId: ei.I
    };

    function Gi(ii) {
      return ii.flatMap((ii => {
        const ui = (0, ei.E)(ii);
        return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
      }))
    }

    function Ii(ii, ui) {
      return ii.filter((ii => ui.includes(ii.cores)))
    }

    function vi(ii, ui, Ui) {
      if (null === ii) return new Map;
      let ei = [];
      return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
        let {
          delegationId: Ui
        } = ui;
        return [Ui, ii.date.at]
      })))
    }
  },
  10292: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      f: () => Di,
      g: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(2735),
      Wi = Ui(5357),
      mi = Ui(2696),
      li = Ui(10270),
      Gi = Ui(10278),
      Ii = Ui(5629);

    function vi(ii) {
      return null !== ii && ii.info.store === (0, mi.getBillingStore)()
    }

    function Si(ii) {
      return (0, ei.useMemo)((() => null === ii ? [] : (0, Gi.e)(ii)), [ii])
    }

    function Pi(ii) {
      let {
        subscription: ui,
        reload: Ui
      } = ii;
      const ei = Si(vi(ui) && (0, mi.storeChangesPlansHere)() ? ui.actions.changeTo : null);
      return null === ui || 0 === ei.length ? null : {
        subscription: ui,
        levels: ei,
        reload: Ui
      }
    }

    function Di(ii) {
      let {
        subscription: ui
      } = ii;
      const Ui = vi(ui),
        ei = Si(Ui ? ui.actions.changeAtRenewalTo : null),
        Wi = Ui ? ui.info.pendingProductId : null,
        mi = null === Wi ? null : (0, Ri.E)(Wi);
      return null === ui || 0 === ei.length && null === mi ? null : {
        subscription: ui,
        levels: ei,
        movingTo: mi
      }
    }
    const Zi = {
      placementId: Ri.I,
      plan: {
        item: Ri.I
      },
      loadPreview: null
    };

    function Xi(ii) {
      let {
        inPopup: ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ui = (0, mi.useMemberCorePlansSold)(),
        {
          offer: vi,
          purchaseUnderWay: Si,
          notice: Pi,
          subscribeHeld: Di,
          mountedRef: Xi,
          checkOut: Qi,
          retry: zi
        } = (0, Ii.g)(Zi, ii),
        [Yi, di] = (0, ei.useState)(!1);
      let si = null;
      async function Oi(ii) {
        if (!(0, Wi.f)() || ui) return !0;
        di(!0);
        const Ui = await (0, Wi.g)((0, Ri.C)(ii.cores), ii.pkg);
        return Xi.current && di(!1), Ui && Xi.current
      }
      return Ui && "unavailable" !== (null === vi || void 0 === vi ? void 0 : vi.kind) ? "loaded" === (null === vi || void 0 === vi ? void 0 : vi.kind) && (si = (0, Gi.m)(vi.packages)) : si = [], {
        plans: si,
        loadFailed: Ui && "loadFailed" === (null === vi || void 0 === vi ? void 0 : vi.kind),
        retry: zi,
        purchaseUnderWay: Si || Yi,
        subscribeHeld: Di,
        notice: Pi,
        subscribePlan: async function(ii, ui) {
          if (!await Oi(ii)) return null;
          const Ui = await Qi(ii.pkg, ui);
          return "completed" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) && li.b.refresh(), Ui
        },
        changePlan: async function(ii, ui, Ui) {
          if (!await Oi(ui)) return null;
          const ei = await Qi(ui.pkg, Ui, ii.subscription.key);
          return "completed" === (null === ei || void 0 === ei ? void 0 : ei.kind) && (li.b.refresh(), Xi.current && ii.reload()), ei
        }
      }
    }
  },
  10297: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => zi,
      d: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(5036),
      Wi = Ui(5028),
      mi = Ui(159),
      li = Ui(1397),
      Gi = Ui(2199),
      Ii = Ui(2696),
      vi = Ui(5087),
      Si = Ui(5393),
      Pi = Ui(5397),
      Di = Ui(5377),
      Zi = Ui(5011),
      Xi = Ui(5020);

    function Qi(ii, ui) {
      let {
        customerInfo: Ui
      } = ii;
      const ei = (0, mi.e)(Ui.entitlements, ui);
      if (void 0 !== ei) return Object.entries(Ui.subscriptions).find((ii => {
        let [, ui] = ii;
        return ui.productId === ei.productId && ui.store === ei.store && !(0, Ri.g)(ui.status)
      }))
    }

    function zi(ii) {
      var ui;
      return null !== (ui = ii.pendingProductId) && void 0 !== ui ? ui : ii.productId
    }

    function Yi(ii, ui) {
      var Ui;
      const {
        userContext: Ri
      } = (0, li.d)(), Yi = (0, Ii.usePurchasesAllowed)(), di = ui && Yi, si = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.placementId) && void 0 !== Ui ? Ui : null, Oi = (0, ei.useRef)(ii);
      Oi.current = ii;
      const [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(!1), [ji, ni] = (0, ei.useState)(null), [Vi, Hi] = (0, ei.useState)(0);
      (0, ei.useEffect)((() => {
        if (!di) return;
        let ii = !1;
        const ui = () => {
          (async function(ii) {
            var ui, Ui;
            const [ei, Ri] = await Promise.all([(0, Xi.getBillingClient)().getSubscriptions(), null === ii ? [] : (0, Zi.h)(ii.placementId)]), Wi = void 0 === (null === ii || void 0 === ii ? void 0 : ii.renewalPlacementIdOf) ? void 0 : Qi(ei, ii.entitlementId), mi = void 0 === Wi ? null : null !== (ui = null === ii || void 0 === ii || null === (Ui = ii.renewalPlacementIdOf) || void 0 === Ui ? void 0 : Ui.call(ii, zi(Wi[1]))) && void 0 !== ui ? ui : null;
            return [ei, null === mi ? Ri : await (0, Zi.h)(mi)]
          })(Oi.current).then((ui => {
            let [Ui, ei] = ui;
            ii || (Ti({
              for: Ri,
              answer: Ui,
              packages: ei
            }), gi(!1))
          }), (ui => {
            console.error("Billing: loading the player's subscriptions failed:", ui), ii || gi(!0)
          }))
        };
        ui();
        const Ui = Gi.b.addRefetchListener("billing", ui);
        return () => {
          ii = !0, Ui()
        }
      }), [di, Ri, si, Vi]);
      const Ei = di && null !== ii && null !== ti && ti.for === Ri,
        fi = Ei ? function(ii, ui, Ui, ei) {
          var Ri, li;
          const Gi = (0, Di.b)(ii.customerInfo, ui, ei),
            vi = null === Gi ? void 0 : Qi(ii, ui);
          if (null === Gi || void 0 === vi) return null;
          const [Pi, Zi] = vi, Xi = (0, Ii.getBillingStore)(), Yi = (0, Ii.getBillingSurface)(), di = zi(Zi), si = Zi.store === Xi && null !== (Ri = Ui.find((ii => ii.productId === di))) && void 0 !== Ri ? Ri : null;
          return {
            key: Pi,
            info: Zi,
            actions: (0, Si.m)(null !== (li = (0, mi.e)(ii.actions, Pi)) && void 0 !== li ? li : Wi.u, Zi, Yi),
            date: Gi,
            pkg: si,
            storePage: (0, Si.g)(Zi, Yi)
          }
        }(ti.answer, ii.entitlementId, ti.packages, Date.now()) : null;
      const Ni = di && null !== ii && qi;
      return {
        subscription: fi,
        loaded: Ei,
        loading: di && null !== ii && !Ei && !Ni,
        loadFailed: Ni,
        busy: ri,
        errorKey: ji,
        change: async function(ii, ui) {
          if (null === fi || ri || (0, Pi.b)(Ri)) return !1;
          if (void 0 !== ui && !await ui()) return !1;
          ki(!0), ni(null);
          try {
            const ui = await
            function(ii, ui) {
              const Ui = (0, Xi.getBillingClient)();
              switch (ui) {
                case "cancel":
                  return Ui.cancelSubscription(ii);
                case "resume":
                  return Ui.resumeSubscription(ii);
                default:
                  return Ui.changeSubscriptionAtRenewal(ii, ui.changeAtRenewalTo)
              }
            }(fi.key, ii);
            return Ti((ii => null === ii ? null : {
              ...ii,
              for: Ri,
              answer: ui
            })), (0, vi.h)(), !1
          } catch (Ui) {
            return (0, Pi.h)(Ui, ni), !0
          } finally {
            ki(!1)
          }
        },
        openManagePage: async function() {
          if (null !== fi && !ri && !(0, Pi.b)(Ri)) {
            ki(!0), ni(null);
            try {
              await (0, Pi.e)(fi.key)
            } catch (ii) {
              (0, Pi.h)(ii, ni)
            } finally {
              ki(!1)
            }
          }
        },
        reload: function() {
          gi(!1), Hi((ii => ii + 1))
        }
      }
    }
  },
  10283: (ii, ui, Ui) => {
    function ei(ii, ui) {
      let Ui = function(ii) {
        let ui = 0;
        for (const {
            cores: Ui
          }
          of ii) ui += Ui;
        return ui
      }(ii);
      const ei = [],
        Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
      for (const Wi of Ri) {
        if (Ui <= ui) break;
        ei.push(Wi), Ui -= Wi.cores
      }
      return ei
    }
    Ui.d(ui, {
      d: () => ei
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);