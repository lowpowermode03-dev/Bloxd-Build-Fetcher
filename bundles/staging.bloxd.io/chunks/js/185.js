export const id = 185;
export const ids = [185];
export const modules = {
  10753: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(2833),
      gm = Qm(127),
      Ym = Qm(2042),
      cm = Qm(10707),
      Km = Qm(1469),
      ym = Qm(1805),
      em = Qm(2007),
      Fm = Qm(8632),
      bm = Qm(1934),
      Vm = Qm(10760),
      Dm = Qm(1375);
    const um = (0, Om.memo)((function(mm) {
      var xm;
      let {
        delegation: Qm,
        endsAt: am,
        compact: um = !1
      } = mm;
      const {
        t: Pm,
        selectedLanguage: tm
      } = (0, Km.A)(), [Jm, Am] = (0, Om.useState)(!1), [Zm, km] = (0, Om.useState)(null), {
        delegationId: om,
        game: Sm,
        membershipName: Tm,
        cores: rm,
        lockedUntil: dm,
        unlocked: sm
      } = Qm, Gm = null !== (xm = null === Sm || void 0 === Sm ? void 0 : Sm.name) && void 0 !== xm ? xm : Pm("memberCores:unavailableGame"), fm = (0, nm.L)(rm), hm = sm || Date.now() >= dm, Um = mm => Pm("memberCores:lockedUntil", {
        date: (0, Vm.d)(tm.code, "memberCores:lockedUntil", mm)
      });
      let Nm = null;
      null !== am ? Nm = Pm("memberCores:endsOn", {
        date: (0, Vm.d)(tm.code, "memberCores:endsOn", am)
      }) : hm || (Nm = Um(dm));
      const wm = async () => {
        var mm;
        if (await async function(mm, xm, Qm) {
            return !0 === await ym.NotificationProvider.showPromptPopup({
              title: null === xm ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: mm,
                  game: xm
                },
                subtitle: {
                  cores: Qm
                },
                cancelText: {
                  membership: mm
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Tm, null !== (mm = null === Sm || void 0 === Sm ? void 0 : Sm.name) && void 0 !== mm ? mm : null, fm)) {
          Am(!0), km(null);
          try {
            const mm = await cm.b.end(om);
            "locked" === mm.outcome && km(Um(mm.lockedUntil))
          } catch (xm) {
            console.error("MemberCores: ending a delegation failed:", xm), km(Pm("memberCores:endFailed"))
          } finally {
            Am(!1)
          }
        }
      };
      return (0, Dm.jsxs)("div", {
        className: Xm()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: um
        }),
        children: [!um && null !== Sm && (0, Dm.jsx)(em.LinkPreserveSearch, {
          "aria-label": Sm.name,
          to: (0, Ym.w)((0, gm.u)(Sm.schematicId), null === Sm.urlId ? null : {
            urlId: Sm.urlId,
            name: Sm.name
          }),
          children: (0, Dm.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, Dm.jsx)(Fm.c, {
              game: Sm
            })
          })
        }), !um && null === Sm && (0, Dm.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, Dm.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, Dm.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Tm
          }), (0, Dm.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: Gm
          }), (0, Dm.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === Nm ? fm : `${fm} \xb7 ${Nm}`
          }), null !== Zm && (0, Dm.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Zm
          })]
        }), (0, Dm.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [hm && (0, Dm.jsx)(bm.T, {
            className: "MemberCoreDelegationButton",
            loading: Jm,
            padDestructive: !0,
            onClick: () => {
              wm()
            },
            children: Pm("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10768: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Pm,
      f: () => Jm,
      j: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(2833),
      gm = Qm(5942),
      Ym = Qm(10712),
      cm = Qm(1469),
      Km = Qm(5875),
      ym = Qm(5899),
      em = Qm(4998),
      Fm = Qm(6162),
      bm = Qm(1934),
      Vm = Qm(6166),
      Dm = Qm(1375);

    function um(mm, xm) {
      var Qm, am, Xm;
      let Om = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === mm ? null : null !== (Qm = null !== (am = null !== (Xm = mm.find((mm => mm.cores === xm))) && void 0 !== Xm ? Xm : (0, Ym.r)(mm, Om)) && void 0 !== am ? am : mm.at(-1)) && void 0 !== Qm ? Qm : null
    }

    function Pm(mm) {
      var xm;
      let {
        plans: Qm,
        loadingLevels: am = nm.A,
        actionLabel: Xm,
        busy: Ym,
        paymentPending: em = !1,
        notice: Pm,
        closed: Jm = !1,
        analyticsClick: Am,
        quiet: Zm = !1,
        startOnCores: km = 0,
        wF: om,
        onChoose: Sm
      } = mm;
      const {
        t: Tm
      } = (0, cm.A)(), rm = Zm ? bm.f : bm.l, [dm, sm] = (0, Om.useState)(null), Gm = void 0 === om ? dm : om.cores, fm = um(Qm, Gm, km), hm = null === fm ? "\u2026" : (0, gm.f)(Tm, fm.pkg, "short"), Um = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.map((mm => ({
        cores: mm.cores,
        pkg: mm.pkg
      })))) && void 0 !== xm ? xm : am.map((mm => ({
        cores: mm,
        pkg: null
      })));
      return (0, Dm.jsxs)(Dm.Fragment, {
        children: [(0, Dm.jsx)("div", {
          className: "MemberCorePlans",
          children: Um.map((mm => {
            let {
              cores: xm,
              pkg: am
            } = mm;
            return (0, Dm.jsx)(tm, {
              cores: xm,
              pkg: am,
              picked: !Jm && xm === (null === fm || void 0 === fm ? void 0 : fm.cores),
              off: Jm,
              disabled: null === Qm || Ym || em || Jm,
              onPick: void 0 === om ? sm : om.set
            }, xm)
          }))
        }), (0, Dm.jsx)(rm, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === fm || em || Jm,
          loading: Ym,
          onClick: () => {
            const mm = fm;
            sm(mm.cores), Sm(mm)
          },
          analyticsClick: Am,
          children: (0, Dm.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, Dm.jsx)("span", {
              children: (0, Dm.jsx)(Vm.d, {
                label: Xm(hm),
                price: null === fm ? hm : (0, Km.e)(fm.pkg)
              })
            }), (0, Dm.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: Tm("payments:recurring")
            })]
          })
        }), (0, Dm.jsx)(ym.c, {
          notice: Pm,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === Pm || void 0 === Pm ? void 0 : Pm.offersRestore) && (0, Dm.jsx)(Fm.f, {})]
      })
    }
    const tm = (0, Om.memo)((function(mm) {
      let {
        cores: xm,
        pkg: Qm,
        picked: am,
        off: Om,
        disabled: Ym,
        onPick: ym
      } = mm;
      const {
        t: Fm
      } = (0, cm.A)(), bm = null === Qm ? null : {
        price: (0, Km.e)(Qm),
        label: (0, gm.f)(Fm, Qm, "short")
      };
      return (0, Dm.jsxs)("button", {
        type: "button",
        className: Xm()("MemberCorePlan", {
          Selected: am,
          Off: Om
        }),
        "aria-pressed": am,
        "aria-label": null === bm ? (0, nm.L)(xm) : `${(0,nm.L)(xm)}, ${bm.label}`,
        disabled: Ym,
        onClick: () => {
          ym(xm)
        },
        children: [(0, Dm.jsx)(em.e, {
          amount: xm,
          className: "MemberCorePlanCount"
        }), (0, Dm.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === bm && "\u2026", null !== bm && (0, Dm.jsx)(Vm.d, {
            ...bm
          })]
        })]
      })
    }));

    function Jm(mm) {
      let {
        retry: xm
      } = mm;
      return (0, Dm.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, Dm.jsx)(ym.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: xm,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10778: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => ym
    });
    var am = Qm(2798),
      Xm = Qm(10712),
      Om = Qm(5737),
      nm = Qm(5811),
      gm = Qm(10719),
      Ym = Qm(1469),
      cm = Qm(10768),
      Km = Qm(1375);

    function ym(mm) {
      let {
        upgrading: xm,
        quiet: Qm = !1,
        wF: ym,
        startOnCores: em = 0,
        saysWhyClosed: Fm = !0
      } = mm;
      const {
        t: bm
      } = (0, Ym.A)(), {
        plans: Vm,
        loadFailed: Dm,
        retry: um,
        purchaseUnderWay: Pm,
        subscribeHeld: tm,
        notice: Jm,
        changePlan: Am
      } = (0, gm.b)(nm.c), Zm = null === Vm ? null : (0, Xm.f)(Vm, xm.levels), km = xm.subscription.actions.planChangedToday;
      return Dm ? (0, Km.jsx)(cm.f, {
        retry: um
      }) : 0 === (null === Zm || void 0 === Zm ? void 0 : Zm.length) ? null : (0, Km.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Km.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: bm("memberCores:biggerPlans")
        }), (0, Km.jsx)("div", {
          className: "MemberCoresNote",
          children: bm((om = (0, am.getBillingStore)(), "googlePlay" === om ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === om ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, Km.jsx)(cm.d, {
          plans: Zm,
          loadingLevels: xm.levels,
          quiet: Qm,
          wF: ym,
          startOnCores: !0 === (null === Zm || void 0 === Zm ? void 0 : Zm.some((mm => mm.cores >= em))) ? em : 0,
          actionLabel: mm => bm("payments:upgrade", {
            price: mm
          }),
          busy: Pm,
          paymentPending: tm,
          notice: null !== Jm && void 0 !== Jm ? Jm : km && Fm ? {
            kind: "info",
            key: Om.l
          } : null,
          closed: km,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: mm => {
            Am(xm, mm, "memberCores").then((mm => {
              "failed" === (null === mm || void 0 === mm ? void 0 : mm.kind) && mm.errorKey === Om.h && xm.reload()
            }))
          }
        })]
      });
      var om
    }
  },
  10766: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(1469),
      Xm = Qm(4998),
      Om = Qm(1375);

    function nm(mm) {
      let {
        mine: xm,
        amountClassName: Qm
      } = mm;
      const {
        t: nm
      } = (0, am.A)();
      return (0, Om.jsxs)(Om.Fragment, {
        children: [(0, Om.jsx)(Xm.e, {
          amount: xm.freeCores,
          className: Qm
        }), nm(1 === xm.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(xm.ownedCores)
        })]
      })
    }
  },
  10729: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym
    });
    var am = Qm(2833),
      Xm = Qm(2798),
      Om = Qm(1469),
      nm = Qm(5985),
      gm = Qm(1375);
    const Ym = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      cm = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function Km(mm) {
      let {
        subscription: xm
      } = mm;
      if ("googlePlay" !== (0, Xm.getBillingStore)() || null === xm || 0 === xm.actions.changeTo.length || !(0, Xm.storeChangesPlansHere)()) return cm;
      const Qm = (0, am.M)(xm.info.productId) === am.A[0];
      return {
        ...cm,
        googlePlay: Qm ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function ym(mm) {
      let {
        management: xm,
        backsMemberships: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)();
      return (0, gm.jsx)(nm.f, {
        management: xm,
        name: am("memberCores:planName"),
        cancelSubtitleKeys: Qm ? Ym : void 0,
        storePageKeys: Km(xm)
      })
    }
  },
  10760: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(1469);

    function Xm(mm, xm, Qm) {
      return (0, am.f)(mm, xm, function(mm) {
        return 6e4 * Math.ceil(mm / 6e4)
      }(Qm), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10734: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => bm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(127),
      gm = Qm(2042),
      Ym = Qm(1969),
      cm = Qm(2007),
      Km = Qm(8632),
      ym = Qm(5838),
      em = Qm(1375);
    const Fm = (0, Om.memo)((function(mm) {
      let {
        entry: {
          game: xm
        },
        lit: Qm,
        analyticsValue: am,
        onClick: Fm
      } = mm;
      const {
        schematicId: bm,
        name: Vm
      } = xm, Dm = (0, Om.useRef)(null), um = (0, ym.i)(Dm);
      return (0, em.jsx)("li", {
        ref: Dm,
        className: Xm()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Qm
        }),
        children: (0, em.jsxs)(cm.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, gm.w)((0, nm.u)(bm), xm),
          showPress: !0,
          title: Vm,
          ...(0, Ym.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: am
          }),
          onClick: Fm,
          children: [(0, em.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, em.jsx)(Km.c, {
              game: xm,
              defer: !um
            })
          }), (0, em.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Vm
          })]
        })
      })
    }));

    function bm(mm) {
      let {
        games: xm,
        layout: Qm,
        joinable: am,
        analyticsValue: Om,
        onClick: nm
      } = mm;
      return (0, em.jsx)("ul", {
        className: Xm()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Qm,
          MemberCoresGameTilesFew: "card" === Qm && xm.length <= 3
        }),
        children: xm.map((mm => {
          var xm;
          return (0, em.jsx)(Fm, {
            entry: mm,
            lit: null !== (xm = null === am || void 0 === am ? void 0 : am(mm)) && void 0 !== xm && xm,
            analyticsValue: Om,
            onClick: nm
          }, mm.game.schematicId)
        }))
      })
    }
  },
  10749: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => bm,
      g: () => um,
      k: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(2833),
      Om = Qm(2798),
      nm = Qm(10707),
      gm = Qm(10712),
      Ym = Qm(5615),
      cm = Qm(1994),
      Km = Qm(1397),
      ym = Qm(2826);

    function em(mm, xm) {
      var Qm;
      const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
      if (null === am) return null;
      if (!xm) return mm.gamesOnly ??= {
        games: am,
        plans: []
      }, mm.gamesOnly;
      const Xm = mm.settledPlans;
      return void 0 === Xm ? null : (mm.withPlans ??= {
        games: am,
        plans: Xm
      }, mm.withPlans)
    }
    const Fm = new class {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = mm, this.fetchPlans = xm, this.now = Qm, this.current = null
      }
      peek(mm) {
        const xm = this.fresh();
        return null === xm ? null : em(xm, mm)
      }
      async load(mm) {
        var xm;
        const Qm = null !== (xm = this.fresh()) && void 0 !== xm ? xm : this.start();
        return mm && (Qm.plans ??= this.fetchPlans().then((mm => (Qm.settledPlans = mm, mm)))), await Promise.all([Qm.games, mm ? Qm.plans : null]), em(Qm, mm)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const mm = {
          staleAt: this.now() + ym.c,
          games: this.fetchGames().then((xm => {
            let {
              games: Qm
            } = xm;
            return mm.settledGames = Qm, Qm
          }), (xm => (console.error("MemberCores: loading the games to spend MemberCores in failed:", xm), mm.settledGames = null, mm.staleAt = this.now() + 6e4, null)))
        };
        return this.current = mm, mm
      }
    }((async () => await cm.b.makeSocialApiRequest("/social/membercore-games", await Km.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, gm.h)(await (0, Ym.j)(Xm.O))));

    function bm() {
      if (!(0, Om.memberCorePlansSold)()) return;
      Fm.load(!0);
      const {
        data: mm,
        failed: xm
      } = nm.b.getState();
      null !== mm || xm || nm.b.refreshUnlessFetching()
    }

    function Vm(mm, xm) {
      const [Qm, Xm] = (0, am.useState)((() => mm ? Fm.peek(xm) : null));
      return (0, am.useEffect)((() => {
        if (!mm) return;
        let Qm = !1;
        return Fm.load(xm).then((mm => {
          Qm || Xm(mm)
        })), () => {
          Qm = !0
        }
      }), [mm, xm]), mm ? Qm : null
    }

    function Dm() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const xm = (0, Om.useMemberCorePlansSold)(),
        Qm = Vm(mm && xm, !0);
      return (0, am.useMemo)((() => null === Qm ? null : function(mm, xm) {
        const [Qm] = xm;
        return void 0 === Qm ? null : {
          games: mm,
          levels: xm.map((mm => {
            let {
              cores: xm
            } = mm;
            return xm
          })),
          smallestPlan: Qm.pkg
        }
      }(Qm.games, Qm.plans)), [Qm])
    }

    function um() {
      var mm, xm;
      return null !== (mm = null === (xm = Vm(!0, !1)) || void 0 === xm ? void 0 : xm.games) && void 0 !== mm ? mm : null
    }
  },
  10707: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => em,
      g: () => ym
    });
    var am = Qm(54),
      Xm = Qm(3370),
      Om = Qm(1994),
      nm = Qm(2177),
      gm = Qm(1394),
      Ym = Qm(1397);
    class cm extends Xm.b {
      constructor() {
        super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
          retries: xm ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(nm.d, "memberships")
      }
      async end(mm) {
        const xm = {
            delegationId: mm
          },
          Qm = await this.send("/social/membercores/end", xm);
        return "ended" === Qm.outcome && this.refresh(), Qm
      }
      async endLockNow(mm) {
        const xm = {
          delegationId: mm
        };
        await this.send("/social/membercores/end-lock-now", xm), this.refresh()
      }
      async send(mm, xm) {
        return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Km = new cm;

    function ym() {
      const {
        userContext: mm
      } = (0, gm.d)();
      (0, am.useEffect)((() => Km.refetchWhileShown()), []);
      const xm = (0, Xm.f)(Km, !0);
      return xm.accountId === mm.whamm ? xm : {
        ...xm,
        data: null
      }
    }

    function em(mm, xm) {
      return null !== mm && 0 === mm.ownedCores && xm.loaded && null === xm.subscription
    }
  },
  10712: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => cm,
      h: () => nm,
      j: () => Km,
      n: () => gm,
      r: () => Om
    });
    var am = Qm(2833),
      Xm = Qm(10716);

    function Om(mm, xm) {
      var Qm;
      return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
    }

    function nm(mm) {
      return mm.flatMap((mm => {
        const xm = (0, am.M)(mm.productId);
        return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
          cores: xm,
          pkg: mm
        }]
      })).sort(((mm, xm) => mm.cores - xm.cores))
    }
    const gm = {
      entitlementId: am.H,
      placementId: am.O
    };

    function Ym(mm) {
      return mm.flatMap((mm => {
        const xm = (0, am.M)(mm);
        return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
      }))
    }

    function cm(mm, xm) {
      return mm.filter((mm => xm.includes(mm.cores)))
    }

    function Km(mm, xm, Qm) {
      if (null === mm) return new Map;
      let am = [];
      return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
        let {
          delegationId: Qm
        } = xm;
        return [Qm, mm.date.at]
      })))
    }
  },
  10719: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Vm,
      f: () => Fm,
      h: () => em
    });
    var am = Qm(54),
      Xm = Qm(2833),
      Om = Qm(5937),
      nm = Qm(2798),
      gm = Qm(10707),
      Ym = Qm(10712),
      cm = Qm(6155);

    function Km(mm) {
      return null !== mm && mm.info.store === (0, nm.getBillingStore)()
    }

    function ym(mm) {
      return (0, am.useMemo)((() => null === mm ? [] : (0, Ym.c)(mm)), [mm])
    }

    function em(mm) {
      let {
        subscription: xm,
        reload: Qm
      } = mm;
      const am = ym(Km(xm) && (0, nm.storeChangesPlansHere)() ? xm.actions.changeTo : null);
      return null === xm || 0 === am.length ? null : {
        subscription: xm,
        levels: am,
        reload: Qm
      }
    }

    function Fm(mm) {
      let {
        subscription: xm
      } = mm;
      const Qm = Km(xm),
        am = ym(Qm ? xm.actions.changeAtRenewalTo : null),
        Om = Qm ? xm.info.pendingProductId : null,
        nm = null === Om ? null : (0, Xm.M)(Om);
      return null === xm || 0 === am.length && null === nm ? null : {
        subscription: xm,
        levels: am,
        movingTo: nm
      }
    }
    const bm = {
      placementId: Xm.O,
      plan: {
        item: Xm.O
      },
      loadPreview: null
    };

    function Vm(mm) {
      let {
        inPopup: xm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qm = (0, nm.useMemberCorePlansSold)(),
        {
          offer: Km,
          purchaseUnderWay: ym,
          notice: em,
          subscribeHeld: Fm,
          mountedRef: Vm,
          checkOut: Dm,
          retry: um
        } = (0, cm.f)(bm, mm),
        [Pm, tm] = (0, am.useState)(!1);
      let Jm = null;
      async function Am(mm) {
        if (!(0, Om.h)() || xm) return !0;
        tm(!0);
        const Qm = await (0, Om.l)((0, Xm.L)(mm.cores), mm.pkg);
        return Vm.current && tm(!1), Qm && Vm.current
      }
      return Qm && "unavailable" !== (null === Km || void 0 === Km ? void 0 : Km.kind) ? "loaded" === (null === Km || void 0 === Km ? void 0 : Km.kind) && (Jm = (0, Ym.h)(Km.packages)) : Jm = [], {
        plans: Jm,
        loadFailed: Qm && "loadFailed" === (null === Km || void 0 === Km ? void 0 : Km.kind),
        retry: um,
        purchaseUnderWay: ym || Pm,
        subscribeHeld: Fm,
        notice: em,
        subscribePlan: async function(mm, xm) {
          if (!await Am(mm)) return null;
          const Qm = await Dm(mm.pkg, xm);
          return "completed" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) && gm.b.refresh(), Qm
        },
        changePlan: async function(mm, xm, Qm) {
          if (!await Am(xm)) return null;
          const am = await Dm(xm.pkg, Qm, mm.subscription.key);
          return "completed" === (null === am || void 0 === am ? void 0 : am.kind) && (gm.b.refresh(), Vm.current && mm.reload()), am
        }
      }
    }
  },
  10725: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => um,
      f: () => Pm
    });
    var am = Qm(54),
      Xm = Qm(5638),
      Om = Qm(5636),
      nm = Qm(123),
      gm = Qm(1394),
      Ym = Qm(2177),
      cm = Qm(2798),
      Km = Qm(5726),
      ym = Qm(5977),
      em = Qm(5979),
      Fm = Qm(5957),
      bm = Qm(5615),
      Vm = Qm(5624);

    function Dm(mm, xm) {
      let {
        customerInfo: Qm
      } = mm;
      const am = (0, nm.b)(Qm.entitlements, xm);
      if (void 0 !== am) return Object.entries(Qm.subscriptions).find((mm => {
        let [, xm] = mm;
        return xm.productId === am.productId && xm.store === am.store && !(0, Xm.o)(xm.status)
      }))
    }

    function um(mm) {
      var xm;
      return null !== (xm = mm.pendingProductId) && void 0 !== xm ? xm : mm.productId
    }

    function Pm(mm, xm) {
      var Qm;
      const {
        userContext: Xm
      } = (0, gm.d)(), Pm = (0, cm.usePurchasesAllowed)(), tm = xm && Pm, Jm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Qm ? Qm : null, Am = (0, am.useRef)(mm);
      Am.current = mm;
      const [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)(!1), [Tm, rm] = (0, am.useState)(!1), [dm, sm] = (0, am.useState)(null), [Gm, fm] = (0, am.useState)(0);
      (0, am.useEffect)((() => {
        if (!tm) return;
        let mm = !1;
        const xm = () => {
          (async function(mm) {
            var xm, Qm;
            const [am, Xm] = await Promise.all([(0, Vm.getBillingClient)().getSubscriptions(), null === mm ? [] : (0, bm.j)(mm.placementId)]), Om = void 0 === (null === mm || void 0 === mm ? void 0 : mm.renewalPlacementIdOf) ? void 0 : Dm(am, mm.entitlementId), nm = void 0 === Om ? null : null !== (xm = null === mm || void 0 === mm || null === (Qm = mm.renewalPlacementIdOf) || void 0 === Qm ? void 0 : Qm.call(mm, um(Om[1]))) && void 0 !== xm ? xm : null;
            return [am, null === nm ? Xm : await (0, bm.j)(nm)]
          })(Am.current).then((xm => {
            let [Qm, am] = xm;
            mm || (km({
              for: Xm,
              answer: Qm,
              packages: am
            }), Sm(!1))
          }), (xm => {
            console.error("Billing: loading the player's subscriptions failed:", xm), mm || Sm(!0)
          }))
        };
        xm();
        const Qm = Ym.d.addRefetchListener("billing", xm);
        return () => {
          mm = !0, Qm()
        }
      }), [tm, Xm, Jm, Gm]);
      const hm = tm && null !== mm && null !== Zm && Zm.for === Xm,
        Um = hm ? function(mm, xm, Qm, am) {
          var Xm, gm;
          const Ym = (0, Fm.d)(mm.customerInfo, xm, am),
            Km = null === Ym ? void 0 : Dm(mm, xm);
          if (null === Ym || void 0 === Km) return null;
          const [em, bm] = Km, Vm = (0, cm.getBillingStore)(), Pm = (0, cm.getBillingSurface)(), tm = um(bm), Jm = bm.store === Vm && null !== (Xm = Qm.find((mm => mm.productId === tm))) && void 0 !== Xm ? Xm : null;
          return {
            key: em,
            info: bm,
            actions: (0, ym.t)(null !== (gm = (0, nm.b)(mm.actions, em)) && void 0 !== gm ? gm : Om.p, bm, Pm),
            date: Ym,
            pkg: Jm,
            storePage: (0, ym.p)(bm, Pm)
          }
        }(Zm.answer, mm.entitlementId, Zm.packages, Date.now()) : null;
      const Nm = tm && null !== mm && om;
      return {
        subscription: Um,
        loaded: hm,
        loading: tm && null !== mm && !hm && !Nm,
        loadFailed: Nm,
        busy: Tm,
        errorKey: dm,
        change: async function(mm, xm) {
          if (null === Um || Tm || (0, em.b)(Xm)) return !1;
          if (void 0 !== xm && !await xm()) return !1;
          rm(!0), sm(null);
          try {
            const xm = await
            function(mm, xm) {
              const Qm = (0, Vm.getBillingClient)();
              switch (xm) {
                case "cancel":
                  return Qm.cancelSubscription(mm);
                case "resume":
                  return Qm.resumeSubscription(mm);
                default:
                  return Qm.changeSubscriptionAtRenewal(mm, xm.changeAtRenewalTo)
              }
            }(Um.key, mm);
            return km((mm => null === mm ? null : {
              ...mm,
              for: Xm,
              answer: xm
            })), (0, Km.c)(), !1
          } catch (Qm) {
            return (0, em.g)(Qm, sm), !0
          } finally {
            rm(!1)
          }
        },
        openManagePage: async function() {
          if (null !== Um && !Tm && !(0, em.b)(Xm)) {
            rm(!0), sm(null);
            try {
              await (0, em.f)(Um.key)
            } catch (mm) {
              (0, em.g)(mm, sm)
            } finally {
              rm(!1)
            }
          }
        },
        reload: function() {
          Sm(!1), fm((mm => mm + 1))
        }
      }
    }
  },
  10716: (mm, xm, Qm) => {
    function am(mm, xm) {
      let Qm = function(mm) {
        let xm = 0;
        for (const {
            cores: Qm
          }
          of mm) xm += Qm;
        return xm
      }(mm);
      const am = [],
        Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
      for (const Om of Xm) {
        if (Qm <= xm) break;
        am.push(Om), Qm -= Om.cores
      }
      return am
    }
    Qm.d(xm, {
      b: () => am
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);