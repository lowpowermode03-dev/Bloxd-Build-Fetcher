export const id = 184;
export const ids = [184];
export const modules = {
  10771: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(2838),
      Bm = Um(144),
      Pm = Um(2036),
      Lm = Um(10725),
      Fm = Um(1471),
      hm = Um(1814),
      bm = Um(1997),
      am = Um(8672),
      km = Um(1946),
      Rm = Um(10775),
      lm = Um(1361);
    const Im = (0, Am.memo)((function(mm) {
      var Hm;
      let {
        delegation: Um,
        endsAt: dm,
        compact: Im = !1
      } = mm;
      const {
        t: Nm,
        selectedLanguage: sm
      } = (0, Fm.I)(), [pm, Mm] = (0, Am.useState)(!1), [Km, Qm] = (0, Am.useState)(null), {
        delegationId: qm,
        game: cm,
        membershipName: Xm,
        cores: tm,
        lockedUntil: jm,
        unlocked: Zm
      } = Um, Cm = null !== (Hm = null === cm || void 0 === cm ? void 0 : cm.name) && void 0 !== Hm ? Hm : Nm("memberCores:unavailableGame"), nm = (0, Dm.N)(tm), om = Zm || Date.now() >= jm, zm = mm => Nm("memberCores:lockedUntil", {
        date: (0, Rm.e)(sm.code, "memberCores:lockedUntil", mm)
      });
      let Jm = null;
      null !== dm ? Jm = Nm("memberCores:endsOn", {
        date: (0, Rm.e)(sm.code, "memberCores:endsOn", dm)
      }) : om || (Jm = zm(jm));
      const um = async () => {
        var mm;
        if (await async function(mm, Hm, Um) {
            return !0 === await hm.NotificationProvider.showPromptPopup({
              title: null === Hm ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: mm,
                  game: Hm
                },
                subtitle: {
                  cores: Um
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
          }(Xm, null !== (mm = null === cm || void 0 === cm ? void 0 : cm.name) && void 0 !== mm ? mm : null, nm)) {
          Mm(!0), Qm(null);
          try {
            const mm = await Lm.d.end(qm);
            "locked" === mm.outcome && Qm(zm(mm.lockedUntil))
          } catch (Hm) {
            console.error("MemberCores: ending a delegation failed:", Hm), Qm(Nm("memberCores:endFailed"))
          } finally {
            Mm(!1)
          }
        }
      };
      return (0, lm.jsxs)("div", {
        className: xm()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: Im
        }),
        children: [!Im && null !== cm && (0, lm.jsx)(bm.LinkPreserveSearch, {
          "aria-label": cm.name,
          to: (0, Pm.z)((0, Bm.x)(cm.schematicId), null === cm.urlId ? null : {
            urlId: cm.urlId,
            name: cm.name
          }),
          children: (0, lm.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, lm.jsx)(am.c, {
              game: cm
            })
          })
        }), !Im && null === cm && (0, lm.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, lm.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, lm.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Xm
          }), (0, lm.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: Cm
          }), (0, lm.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === Jm ? nm : `${nm} \xb7 ${Jm}`
          }), null !== Km && (0, lm.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Km
          })]
        }), (0, lm.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [om && (0, lm.jsx)(km.N, {
            className: "MemberCoreDelegationButton",
            loading: pm,
            padDestructive: !0,
            onClick: () => {
              um()
            },
            children: Nm("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10786: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Nm,
      e: () => pm,
      h: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(2838),
      Bm = Um(5790),
      Pm = Um(10733),
      Lm = Um(1471),
      Fm = Um(5708),
      hm = Um(5738),
      bm = Um(4911),
      am = Um(6017),
      km = Um(1946),
      Rm = Um(6020),
      lm = Um(1361);

    function Im(mm, Hm) {
      var Um, dm, xm;
      let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === mm ? null : null !== (Um = null !== (dm = null !== (xm = mm.find((mm => mm.cores === Hm))) && void 0 !== xm ? xm : (0, Pm.r)(mm, Am)) && void 0 !== dm ? dm : mm.at(-1)) && void 0 !== Um ? Um : null
    }

    function Nm(mm) {
      var Hm;
      let {
        plans: Um,
        loadingLevels: dm = Dm.H,
        actionLabel: xm,
        busy: Pm,
        paymentPending: bm = !1,
        notice: Nm,
        closed: pm = !1,
        analyticsClick: Mm,
        quiet: Km = !1,
        startOnCores: Qm = 0,
        Mk: qm,
        onChoose: cm
      } = mm;
      const {
        t: Xm
      } = (0, Lm.I)(), tm = Km ? km.d : km.h, [jm, Zm] = (0, Am.useState)(null), Cm = void 0 === qm ? jm : qm.cores, nm = Im(Um, Cm, Qm), om = null === nm ? "\u2026" : (0, Bm.e)(Xm, nm.pkg, "short"), zm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.map((mm => ({
        cores: mm.cores,
        pkg: mm.pkg
      })))) && void 0 !== Hm ? Hm : dm.map((mm => ({
        cores: mm,
        pkg: null
      })));
      return (0, lm.jsxs)(lm.Fragment, {
        children: [(0, lm.jsx)("div", {
          className: "MemberCorePlans",
          children: zm.map((mm => {
            let {
              cores: Hm,
              pkg: dm
            } = mm;
            return (0, lm.jsx)(sm, {
              cores: Hm,
              pkg: dm,
              picked: !pm && Hm === (null === nm || void 0 === nm ? void 0 : nm.cores),
              off: pm,
              disabled: null === Um || Pm || bm || pm,
              onPick: void 0 === qm ? Zm : qm.set
            }, Hm)
          }))
        }), (0, lm.jsx)(tm, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === nm || bm || pm,
          loading: Pm,
          onClick: () => {
            const mm = nm;
            Zm(mm.cores), cm(mm)
          },
          analyticsClick: Mm,
          children: (0, lm.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, lm.jsx)("span", {
              children: (0, lm.jsx)(Rm.e, {
                label: xm(om),
                price: null === nm ? om : (0, Fm.e)(nm.pkg)
              })
            }), (0, lm.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: Xm("payments:recurring")
            })]
          })
        }), (0, lm.jsx)(hm.b, {
          notice: Nm,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === Nm || void 0 === Nm ? void 0 : Nm.offersRestore) && (0, lm.jsx)(am.g, {})]
      })
    }
    const sm = (0, Am.memo)((function(mm) {
      let {
        cores: Hm,
        pkg: Um,
        picked: dm,
        off: Am,
        disabled: Pm,
        onPick: hm
      } = mm;
      const {
        t: am
      } = (0, Lm.I)(), km = null === Um ? null : {
        price: (0, Fm.e)(Um),
        label: (0, Bm.e)(am, Um, "short")
      };
      return (0, lm.jsxs)("button", {
        type: "button",
        className: xm()("MemberCorePlan", {
          Selected: dm,
          Off: Am
        }),
        "aria-pressed": dm,
        "aria-label": null === km ? (0, Dm.N)(Hm) : `${(0,Dm.N)(Hm)}, ${km.label}`,
        disabled: Pm,
        onClick: () => {
          hm(Hm)
        },
        children: [(0, lm.jsx)(bm.b, {
          amount: Hm,
          className: "MemberCorePlanCount"
        }), (0, lm.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === km && "\u2026", null !== km && (0, lm.jsx)(Rm.e, {
            ...km
          })]
        })]
      })
    }));

    function pm(mm) {
      let {
        retry: Hm
      } = mm;
      return (0, lm.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, lm.jsx)(hm.d, {
          messageKey: "memberCores:plansLoadFailed",
          retry: Hm,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10797: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm
    });
    var dm = Um(2803),
      xm = Um(10733),
      Am = Um(5530),
      Dm = Um(5626),
      Bm = Um(10738),
      Pm = Um(1471),
      Lm = Um(10786),
      Fm = Um(1361);

    function hm(mm) {
      let {
        upgrading: Hm,
        quiet: Um = !1,
        Mk: hm,
        startOnCores: bm = 0,
        saysWhyClosed: am = !0
      } = mm;
      const {
        t: km
      } = (0, Pm.I)(), {
        plans: Rm,
        loadFailed: lm,
        retry: Im,
        purchaseUnderWay: Nm,
        subscribeHeld: sm,
        notice: pm,
        changePlan: Mm
      } = (0, Bm.c)(Dm.e), Km = null === Rm ? null : (0, xm.h)(Rm, Hm.levels), Qm = Hm.subscription.actions.planChangedToday;
      return lm ? (0, Fm.jsx)(Lm.e, {
        retry: Im
      }) : 0 === (null === Km || void 0 === Km ? void 0 : Km.length) ? null : (0, Fm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Fm.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: km("memberCores:biggerPlans")
        }), (0, Fm.jsx)("div", {
          className: "MemberCoresNote",
          children: km((qm = (0, dm.getBillingStore)(), "googlePlay" === qm ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === qm ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, Fm.jsx)(Lm.c, {
          plans: Km,
          loadingLevels: Hm.levels,
          quiet: Um,
          Mk: hm,
          startOnCores: !0 === (null === Km || void 0 === Km ? void 0 : Km.some((mm => mm.cores >= bm))) ? bm : 0,
          actionLabel: mm => km("payments:upgrade", {
            price: mm
          }),
          busy: Nm,
          paymentPending: sm,
          notice: null !== pm && void 0 !== pm ? pm : Qm && am ? {
            kind: "info",
            key: Am.g
          } : null,
          closed: Qm,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: mm => {
            Mm(Hm, mm, "memberCores").then((mm => {
              "failed" === (null === mm || void 0 === mm ? void 0 : mm.kind) && mm.errorKey === Am.c && Hm.reload()
            }))
          }
        })]
      });
      var qm
    }
  },
  10778: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(1471),
      xm = Um(4911),
      Am = Um(1361);

    function Dm(mm) {
      let {
        mine: Hm,
        amountClassName: Um
      } = mm;
      const {
        t: Dm
      } = (0, dm.I)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(xm.b, {
          amount: Hm.freeCores,
          className: Um
        }), Dm(1 === Hm.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(Hm.ownedCores)
        })]
      })
    }
  },
  10747: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm
    });
    var dm = Um(2838),
      xm = Um(2803),
      Am = Um(1471),
      Dm = Um(5826),
      Bm = Um(1361);
    const Pm = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Lm = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function Fm(mm) {
      let {
        subscription: Hm
      } = mm;
      if ("googlePlay" !== (0, xm.getBillingStore)() || null === Hm || 0 === Hm.actions.changeTo.length || !(0, xm.storeChangesPlansHere)()) return Lm;
      const Um = (0, dm.O)(Hm.info.productId) === dm.H[0];
      return {
        ...Lm,
        googlePlay: Um ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function hm(mm) {
      let {
        management: Hm,
        backsMemberships: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)();
      return (0, Bm.jsx)(Dm.f, {
        management: Hm,
        name: dm("memberCores:planName"),
        cancelSubtitleKeys: Um ? Pm : void 0,
        storePageKeys: Fm(Hm)
      })
    }
  },
  10775: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    var dm = Um(1471);

    function xm(mm, Hm, Um) {
      return (0, dm.h)(mm, Hm, function(mm) {
        return 6e4 * Math.ceil(mm / 6e4)
      }(Um), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10756: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => km
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(144),
      Bm = Um(2036),
      Pm = Um(1972),
      Lm = Um(1997),
      Fm = Um(8672),
      hm = Um(5661),
      bm = Um(1361);
    const am = (0, Am.memo)((function(mm) {
      let {
        entry: {
          game: Hm
        },
        lit: Um,
        analyticsValue: dm,
        onClick: am
      } = mm;
      const {
        schematicId: km,
        name: Rm
      } = Hm, lm = (0, Am.useRef)(null), Im = (0, hm.d)(lm);
      return (0, bm.jsx)("li", {
        ref: lm,
        className: xm()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Um
        }),
        children: (0, bm.jsxs)(Lm.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, Bm.z)((0, Dm.x)(km), Hm),
          showPress: !0,
          title: Rm,
          ...(0, Pm.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: dm
          }),
          onClick: am,
          children: [(0, bm.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, bm.jsx)(Fm.c, {
              game: Hm,
              defer: !Im
            })
          }), (0, bm.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Rm
          })]
        })
      })
    }));

    function km(mm) {
      let {
        games: Hm,
        layout: Um,
        joinable: dm,
        analyticsValue: Am,
        onClick: Dm
      } = mm;
      return (0, bm.jsx)("ul", {
        className: xm()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Um,
          MemberCoresGameTilesFew: "card" === Um && Hm.length <= 3
        }),
        children: Hm.map((mm => {
          var Hm;
          return (0, bm.jsx)(am, {
            entry: mm,
            lit: null !== (Hm = null === dm || void 0 === dm ? void 0 : dm(mm)) && void 0 !== Hm && Hm,
            analyticsValue: Am,
            onClick: Dm
          }, mm.game.schematicId)
        }))
      })
    }
  },
  10765: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => km,
      g: () => Im,
      i: () => lm
    });
    var dm = Um(50),
      xm = Um(2838),
      Am = Um(2803),
      Dm = Um(10725),
      Bm = Um(10733),
      Pm = Um(5438),
      Lm = Um(1988),
      Fm = Um(1385),
      hm = Um(2829);

    function bm(mm, Hm) {
      var Um;
      const dm = null !== (Um = mm.settledGames) && void 0 !== Um ? Um : null;
      if (null === dm) return null;
      if (!Hm) return mm.gamesOnly ??= {
        games: dm,
        plans: []
      }, mm.gamesOnly;
      const xm = mm.settledPlans;
      return void 0 === xm ? null : (mm.withPlans ??= {
        games: dm,
        plans: xm
      }, mm.withPlans)
    }
    const am = new class {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = mm, this.fetchPlans = Hm, this.now = Um, this.current = null
      }
      peek(mm) {
        const Hm = this.fresh();
        return null === Hm ? null : bm(Hm, mm)
      }
      async load(mm) {
        var Hm;
        const Um = null !== (Hm = this.fresh()) && void 0 !== Hm ? Hm : this.start();
        return mm && (Um.plans ??= this.fetchPlans().then((mm => (Um.settledPlans = mm, mm)))), await Promise.all([Um.games, mm ? Um.plans : null]), bm(Um, mm)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const mm = {
          staleAt: this.now() + hm.e,
          games: this.fetchGames().then((Hm => {
            let {
              games: Um
            } = Hm;
            return mm.settledGames = Um, Um
          }), (Hm => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Hm), mm.settledGames = null, mm.staleAt = this.now() + 6e4, null)))
        };
        return this.current = mm, mm
      }
    }((async () => await Lm.d.makeSocialApiRequest("/social/membercore-games", await Fm.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Bm.l)(await (0, Pm.l)(xm.R))));

    function km() {
      if (!(0, Am.memberCorePlansSold)()) return;
      am.load(!0);
      const {
        data: mm,
        failed: Hm
      } = Dm.d.getState();
      null !== mm || Hm || Dm.d.refreshUnlessFetching()
    }

    function Rm(mm, Hm) {
      const [Um, xm] = (0, dm.useState)((() => mm ? am.peek(Hm) : null));
      return (0, dm.useEffect)((() => {
        if (!mm) return;
        let Um = !1;
        return am.load(Hm).then((mm => {
          Um || xm(mm)
        })), () => {
          Um = !0
        }
      }), [mm, Hm]), mm ? Um : null
    }

    function lm() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const Hm = (0, Am.useMemberCorePlansSold)(),
        Um = Rm(mm && Hm, !0);
      return (0, dm.useMemo)((() => null === Um ? null : function(mm, Hm) {
        const [Um] = Hm;
        return void 0 === Um ? null : {
          games: mm,
          levels: Hm.map((mm => {
            let {
              cores: Hm
            } = mm;
            return Hm
          })),
          smallestPlan: Um.pkg
        }
      }(Um.games, Um.plans)), [Um])
    }

    function Im() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Rm(!0, !1)) || void 0 === Hm ? void 0 : Hm.games) && void 0 !== mm ? mm : null
    }
  },
  10725: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      e: () => bm,
      g: () => hm
    });
    var dm = Um(50),
      xm = Um(3393),
      Am = Um(1988),
      Dm = Um(2191),
      Bm = Um(1376),
      Pm = Um(1385);
    class Lm extends xm.c {
      constructor() {
        super("MemberCore delegations", ((mm, Hm) => Am.d.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
          retries: Hm ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Dm.d, "memberships")
      }
      async end(mm) {
        const Hm = {
            delegationId: mm
          },
          Um = await this.send("/social/membercores/end", Hm);
        return "ended" === Um.outcome && this.refresh(), Um
      }
      async endLockNow(mm) {
        const Hm = {
          delegationId: mm
        };
        await this.send("/social/membercores/end-lock-now", Hm), this.refresh()
      }
      async send(mm, Hm) {
        return await Am.d.makeSocialApiRequest(mm, await Pm.userContextManager.getCurrentUserContext(), Hm, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Fm = new Lm;

    function hm() {
      const {
        userContext: mm
      } = (0, Bm.e)();
      (0, dm.useEffect)((() => Fm.refetchWhileShown()), []);
      const Hm = (0, xm.f)(Fm, !0);
      return Hm.accountId === mm.whamm ? Hm : {
        ...Hm,
        data: null
      }
    }

    function bm(mm, Hm) {
      return null !== mm && 0 === mm.ownedCores && Hm.loaded && null === Hm.subscription
    }
  },
  10733: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      h: () => Lm,
      l: () => Dm,
      n: () => Fm,
      p: () => Bm,
      r: () => Am
    });
    var dm = Um(2838),
      xm = Um(10736);

    function Am(mm, Hm) {
      var Um;
      return null !== (Um = mm.find((mm => mm.cores >= Hm))) && void 0 !== Um ? Um : null
    }

    function Dm(mm) {
      return mm.flatMap((mm => {
        const Hm = (0, dm.O)(mm.productId);
        return null === Hm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
          cores: Hm,
          pkg: mm
        }]
      })).sort(((mm, Hm) => mm.cores - Hm.cores))
    }
    const Bm = {
      entitlementId: dm.L,
      placementId: dm.R
    };

    function Pm(mm) {
      return mm.flatMap((mm => {
        const Hm = (0, dm.O)(mm);
        return null === Hm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [Hm]
      }))
    }

    function Lm(mm, Hm) {
      return mm.filter((mm => Hm.includes(mm.cores)))
    }

    function Fm(mm, Hm, Um) {
      if (null === mm) return new Map;
      let dm = [];
      return mm.date.renews ? null !== Hm && (dm = (0, xm.b)(Um, Hm)) : dm = Um, new Map(dm.map((Hm => {
        let {
          delegationId: Um
        } = Hm;
        return [Um, mm.date.at]
      })))
    }
  },
  10738: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      g: () => am,
      h: () => bm
    });
    var dm = Um(50),
      xm = Um(2838),
      Am = Um(5787),
      Dm = Um(2803),
      Bm = Um(10725),
      Pm = Um(10733),
      Lm = Um(6012);

    function Fm(mm) {
      return null !== mm && mm.info.store === (0, Dm.getBillingStore)()
    }

    function hm(mm) {
      return (0, dm.useMemo)((() => null === mm ? [] : (0, Pm.e)(mm)), [mm])
    }

    function bm(mm) {
      let {
        subscription: Hm,
        reload: Um
      } = mm;
      const dm = hm(Fm(Hm) && (0, Dm.storeChangesPlansHere)() ? Hm.actions.changeTo : null);
      return null === Hm || 0 === dm.length ? null : {
        subscription: Hm,
        levels: dm,
        reload: Um
      }
    }

    function am(mm) {
      let {
        subscription: Hm
      } = mm;
      const Um = Fm(Hm),
        dm = hm(Um ? Hm.actions.changeAtRenewalTo : null),
        Am = Um ? Hm.info.pendingProductId : null,
        Dm = null === Am ? null : (0, xm.O)(Am);
      return null === Hm || 0 === dm.length && null === Dm ? null : {
        subscription: Hm,
        levels: dm,
        movingTo: Dm
      }
    }
    const km = {
      placementId: xm.R,
      plan: {
        item: xm.R
      },
      loadPreview: null
    };

    function Rm(mm) {
      let {
        inPopup: Hm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Um = (0, Dm.useMemberCorePlansSold)(),
        {
          offer: Fm,
          purchaseUnderWay: hm,
          notice: bm,
          subscribeHeld: am,
          mountedRef: Rm,
          checkOut: lm,
          retry: Im
        } = (0, Lm.e)(km, mm),
        [Nm, sm] = (0, dm.useState)(!1);
      let pm = null;
      async function Mm(mm) {
        if (!(0, Am.d)() || Hm) return !0;
        sm(!0);
        const Um = await (0, Am.g)((0, xm.N)(mm.cores), mm.pkg);
        return Rm.current && sm(!1), Um && Rm.current
      }
      return Um && "unavailable" !== (null === Fm || void 0 === Fm ? void 0 : Fm.kind) ? "loaded" === (null === Fm || void 0 === Fm ? void 0 : Fm.kind) && (pm = (0, Pm.l)(Fm.packages)) : pm = [], {
        plans: pm,
        loadFailed: Um && "loadFailed" === (null === Fm || void 0 === Fm ? void 0 : Fm.kind),
        retry: Im,
        purchaseUnderWay: hm || Nm,
        subscribeHeld: am,
        notice: bm,
        subscribePlan: async function(mm, Hm) {
          if (!await Mm(mm)) return null;
          const Um = await lm(mm.pkg, Hm);
          return "completed" === (null === Um || void 0 === Um ? void 0 : Um.kind) && Bm.d.refresh(), Um
        },
        changePlan: async function(mm, Hm, Um) {
          if (!await Mm(Hm)) return null;
          const dm = await lm(Hm.pkg, Um, mm.subscription.key);
          return "completed" === (null === dm || void 0 === dm ? void 0 : dm.kind) && (Bm.d.refresh(), Rm.current && mm.reload()), dm
        }
      }
    }
  },
  10740: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Im,
      g: () => Nm
    });
    var dm = Um(50),
      xm = Um(5467),
      Am = Um(5462),
      Dm = Um(135),
      Bm = Um(1376),
      Pm = Um(2191),
      Lm = Um(2803),
      Fm = Um(5514),
      hm = Um(5815),
      bm = Um(5824),
      am = Um(5803),
      km = Um(5438),
      Rm = Um(5447);

    function lm(mm, Hm) {
      let {
        customerInfo: Um
      } = mm;
      const dm = (0, Dm.c)(Um.entitlements, Hm);
      if (void 0 !== dm) return Object.entries(Um.subscriptions).find((mm => {
        let [, Hm] = mm;
        return Hm.productId === dm.productId && Hm.store === dm.store && !(0, xm.n)(Hm.status)
      }))
    }

    function Im(mm) {
      var Hm;
      return null !== (Hm = mm.pendingProductId) && void 0 !== Hm ? Hm : mm.productId
    }

    function Nm(mm, Hm) {
      var Um;
      const {
        userContext: xm
      } = (0, Bm.e)(), Nm = (0, Lm.usePurchasesAllowed)(), sm = Hm && Nm, pm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Um ? Um : null, Mm = (0, dm.useRef)(mm);
      Mm.current = mm;
      const [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)(0);
      (0, dm.useEffect)((() => {
        if (!sm) return;
        let mm = !1;
        const Hm = () => {
          (async function(mm) {
            var Hm, Um;
            const [dm, xm] = await Promise.all([(0, Rm.getBillingClient)().getSubscriptions(), null === mm ? [] : (0, km.l)(mm.placementId)]), Am = void 0 === (null === mm || void 0 === mm ? void 0 : mm.renewalPlacementIdOf) ? void 0 : lm(dm, mm.entitlementId), Dm = void 0 === Am ? null : null !== (Hm = null === mm || void 0 === mm || null === (Um = mm.renewalPlacementIdOf) || void 0 === Um ? void 0 : Um.call(mm, Im(Am[1]))) && void 0 !== Hm ? Hm : null;
            return [dm, null === Dm ? xm : await (0, km.l)(Dm)]
          })(Mm.current).then((Hm => {
            let [Um, dm] = Hm;
            mm || (Qm({
              for: xm,
              answer: Um,
              packages: dm
            }), cm(!1))
          }), (Hm => {
            console.error("Billing: loading the player's subscriptions failed:", Hm), mm || cm(!0)
          }))
        };
        Hm();
        const Um = Pm.d.addRefetchListener("billing", Hm);
        return () => {
          mm = !0, Um()
        }
      }), [sm, xm, pm, Cm]);
      const om = sm && null !== mm && null !== Km && Km.for === xm,
        zm = om ? function(mm, Hm, Um, dm) {
          var xm, Bm;
          const Pm = (0, am.b)(mm.customerInfo, Hm, dm),
            Fm = null === Pm ? void 0 : lm(mm, Hm);
          if (null === Pm || void 0 === Fm) return null;
          const [bm, km] = Fm, Rm = (0, Lm.getBillingStore)(), Nm = (0, Lm.getBillingSurface)(), sm = Im(km), pm = km.store === Rm && null !== (xm = Um.find((mm => mm.productId === sm))) && void 0 !== xm ? xm : null;
          return {
            key: bm,
            info: km,
            actions: (0, hm.j)(null !== (Bm = (0, Dm.c)(mm.actions, bm)) && void 0 !== Bm ? Bm : Am.t, km, Nm),
            date: Pm,
            pkg: pm,
            storePage: (0, hm.f)(km, Nm)
          }
        }(Km.answer, mm.entitlementId, Km.packages, Date.now()) : null;
      const Jm = sm && null !== mm && qm;
      return {
        subscription: zm,
        loaded: om,
        loading: sm && null !== mm && !om && !Jm,
        loadFailed: Jm,
        busy: Xm,
        errorKey: jm,
        change: async function(mm, Hm) {
          if (null === zm || Xm || (0, bm.d)(xm)) return !1;
          if (void 0 !== Hm && !await Hm()) return !1;
          tm(!0), Zm(null);
          try {
            const Hm = await
            function(mm, Hm) {
              const Um = (0, Rm.getBillingClient)();
              switch (Hm) {
                case "cancel":
                  return Um.cancelSubscription(mm);
                case "resume":
                  return Um.resumeSubscription(mm);
                default:
                  return Um.changeSubscriptionAtRenewal(mm, Hm.changeAtRenewalTo)
              }
            }(zm.key, mm);
            return Qm((mm => null === mm ? null : {
              ...mm,
              for: xm,
              answer: Hm
            })), (0, Fm.f)(), !1
          } catch (Um) {
            return (0, bm.g)(Um, Zm), !0
          } finally {
            tm(!1)
          }
        },
        openManagePage: async function() {
          if (null !== zm && !Xm && !(0, bm.d)(xm)) {
            tm(!0), Zm(null);
            try {
              await (0, bm.e)(zm.key)
            } catch (mm) {
              (0, bm.g)(mm, Zm)
            } finally {
              tm(!1)
            }
          }
        },
        reload: function() {
          cm(!1), nm((mm => mm + 1))
        }
      }
    }
  },
  10736: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      let Um = function(mm) {
        let Hm = 0;
        for (const {
            cores: Um
          }
          of mm) Hm += Um;
        return Hm
      }(mm);
      const dm = [],
        xm = [...mm].sort(((mm, Hm) => Hm.startedAt - mm.startedAt));
      for (const Am of xm) {
        if (Um <= Hm) break;
        dm.push(Am), Um -= Am.cores
      }
      return dm
    }
    Um.d(Hm, {
      b: () => dm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);