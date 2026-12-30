export const id = 184;
export const ids = [184];
export const modules = {
  10909: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(2867),
      VK = iK(140),
      rK = iK(2069),
      QK = iK(10859),
      WK = iK(1496),
      UK = iK(1854),
      vK = iK(2029),
      sK = iK(8732),
      jK = iK(1974),
      tK = iK(10913),
      RK = iK(1368);
    const cK = (0, AK.memo)((function(KK) {
      var wK;
      let {
        delegation: iK,
        endsAt: pK,
        compact: cK = !1
      } = KK;
      const {
        t: PK,
        selectedLanguage: uK
      } = (0, WK.C)(), [YK, qK] = (0, AK.useState)(!1), [gK, IK] = (0, AK.useState)(null), {
        delegationId: LK,
        game: HK,
        membershipName: hK,
        cores: NK,
        lockedUntil: bK,
        unlocked: CK
      } = iK, DK = null !== (wK = null === HK || void 0 === HK ? void 0 : HK.name) && void 0 !== wK ? wK : PK("memberCores:unavailableGame"), JK = (0, XK.I)(NK), MK = CK || Date.now() >= bK, OK = KK => PK("memberCores:lockedUntil", {
        date: (0, tK.c)(uK.code, "memberCores:lockedUntil", KK)
      });
      let dK = null;
      null !== pK ? dK = PK("memberCores:endsOn", {
        date: (0, tK.c)(uK.code, "memberCores:endsOn", pK)
      }) : MK || (dK = OK(bK));
      const fK = async () => {
        var KK;
        if (await async function(KK, wK, iK) {
            return !0 === await UK.NotificationProvider.showPromptPopup({
              title: null === wK ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: KK,
                  game: wK
                },
                subtitle: {
                  cores: iK
                },
                cancelText: {
                  membership: KK
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(hK, null !== (KK = null === HK || void 0 === HK ? void 0 : HK.name) && void 0 !== KK ? KK : null, JK)) {
          qK(!0), IK(null);
          try {
            const KK = await QK.d.end(LK);
            "locked" === KK.outcome && IK(OK(KK.lockedUntil))
          } catch (wK) {
            console.error("MemberCores: ending a delegation failed:", wK), IK(PK("memberCores:endFailed"))
          } finally {
            qK(!1)
          }
        }
      };
      return (0, RK.jsxs)("div", {
        className: aK()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: cK
        }),
        children: [!cK && null !== HK && (0, RK.jsx)(vK.LinkPreserveSearch, {
          "aria-label": HK.name,
          to: (0, rK.D)((0, VK.B)(HK.schematicId), null === HK.urlId ? null : {
            urlId: HK.urlId,
            name: HK.name
          }),
          children: (0, RK.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, RK.jsx)(sK.d, {
              game: HK
            })
          })
        }), !cK && null === HK && (0, RK.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, RK.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, RK.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: hK
          }), (0, RK.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: DK
          }), (0, RK.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === dK ? JK : `${JK} \xb7 ${dK}`
          }), null !== gK && (0, RK.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: gK
          })]
        }), (0, RK.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [MK && (0, RK.jsx)(jK.R, {
            className: "MemberCoreDelegationButton",
            loading: YK,
            padDestructive: !0,
            onClick: () => {
              fK()
            },
            children: PK("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10919: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => PK,
      e: () => YK,
      h: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(2867),
      VK = iK(5854),
      rK = iK(10864),
      QK = iK(1496),
      WK = iK(5783),
      UK = iK(5808),
      vK = iK(4942),
      sK = iK(6074),
      jK = iK(1974),
      tK = iK(6078),
      RK = iK(1368);

    function cK(KK, wK) {
      var iK, pK, aK;
      let AK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === KK ? null : null !== (iK = null !== (pK = null !== (aK = KK.find((KK => KK.cores === wK))) && void 0 !== aK ? aK : (0, rK.r)(KK, AK)) && void 0 !== pK ? pK : KK.at(-1)) && void 0 !== iK ? iK : null
    }

    function PK(KK) {
      var wK;
      let {
        plans: iK,
        loadingLevels: pK = XK.z,
        actionLabel: aK,
        busy: rK,
        paymentPending: vK = !1,
        notice: PK,
        closed: YK = !1,
        analyticsClick: qK,
        quiet: gK = !1,
        startOnCores: IK = 0,
        Lj: LK,
        onChoose: HK
      } = KK;
      const {
        t: hK
      } = (0, QK.C)(), NK = gK ? jK.f : jK.k, [bK, CK] = (0, AK.useState)(null), DK = void 0 === LK ? bK : LK.cores, JK = cK(iK, DK, IK), MK = null === JK ? "\u2026" : (0, VK.h)(hK, JK.pkg, "short"), OK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.map((KK => ({
        cores: KK.cores,
        pkg: KK.pkg
      })))) && void 0 !== wK ? wK : pK.map((KK => ({
        cores: KK,
        pkg: null
      })));
      return (0, RK.jsxs)(RK.Fragment, {
        children: [(0, RK.jsx)("div", {
          className: "MemberCorePlans",
          children: OK.map((KK => {
            let {
              cores: wK,
              pkg: pK
            } = KK;
            return (0, RK.jsx)(uK, {
              cores: wK,
              pkg: pK,
              picked: !YK && wK === (null === JK || void 0 === JK ? void 0 : JK.cores),
              off: YK,
              disabled: null === iK || rK || vK || YK,
              onPick: void 0 === LK ? CK : LK.set
            }, wK)
          }))
        }), (0, RK.jsx)(NK, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === JK || vK || YK,
          loading: rK,
          onClick: () => {
            const KK = JK;
            CK(KK.cores), HK(KK)
          },
          analyticsClick: qK,
          children: (0, RK.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, RK.jsx)("span", {
              children: (0, RK.jsx)(tK.c, {
                label: aK(MK),
                price: null === JK ? MK : (0, WK.g)(JK.pkg)
              })
            }), (0, RK.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: hK("payments:recurring")
            })]
          })
        }), (0, RK.jsx)(UK.e, {
          notice: PK,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === PK || void 0 === PK ? void 0 : PK.offersRestore) && (0, RK.jsx)(sK.f, {})]
      })
    }
    const uK = (0, AK.memo)((function(KK) {
      let {
        cores: wK,
        pkg: iK,
        picked: pK,
        off: AK,
        disabled: rK,
        onPick: UK
      } = KK;
      const {
        t: sK
      } = (0, QK.C)(), jK = null === iK ? null : {
        price: (0, WK.g)(iK),
        label: (0, VK.h)(sK, iK, "short")
      };
      return (0, RK.jsxs)("button", {
        type: "button",
        className: aK()("MemberCorePlan", {
          Selected: pK,
          Off: AK
        }),
        "aria-pressed": pK,
        "aria-label": null === jK ? (0, XK.I)(wK) : `${(0,XK.I)(wK)}, ${jK.label}`,
        disabled: rK,
        onClick: () => {
          UK(wK)
        },
        children: [(0, RK.jsx)(vK.d, {
          amount: wK,
          className: "MemberCorePlanCount"
        }), (0, RK.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === jK && "\u2026", null !== jK && (0, RK.jsx)(tK.c, {
            ...jK
          })]
        })]
      })
    }));

    function YK(KK) {
      let {
        retry: wK
      } = KK;
      return (0, RK.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, RK.jsx)(UK.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: wK,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10924: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK
    });
    var pK = iK(2836),
      aK = iK(10864),
      AK = iK(5646),
      XK = iK(5733),
      VK = iK(10870),
      rK = iK(1496),
      QK = iK(10919),
      WK = iK(1368);

    function UK(KK) {
      let {
        upgrading: wK,
        quiet: iK = !1,
        Lj: UK,
        startOnCores: vK = 0,
        saysWhyClosed: sK = !0
      } = KK;
      const {
        t: jK
      } = (0, rK.C)(), {
        plans: tK,
        loadFailed: RK,
        retry: cK,
        purchaseUnderWay: PK,
        subscribeHeld: uK,
        notice: YK,
        changePlan: qK
      } = (0, VK.e)(XK.b), gK = null === tK ? null : (0, aK.f)(tK, wK.levels), IK = wK.subscription.actions.planChangedToday;
      return RK ? (0, WK.jsx)(QK.e, {
        retry: cK
      }) : 0 === (null === gK || void 0 === gK ? void 0 : gK.length) ? null : (0, WK.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, WK.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: jK("memberCores:biggerPlans")
        }), (0, WK.jsx)("div", {
          className: "MemberCoresNote",
          children: jK((LK = (0, pK.getBillingStore)(), "googlePlay" === LK ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === LK ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, WK.jsx)(QK.d, {
          plans: gK,
          loadingLevels: wK.levels,
          quiet: iK,
          Lj: UK,
          startOnCores: !0 === (null === gK || void 0 === gK ? void 0 : gK.some((KK => KK.cores >= vK))) ? vK : 0,
          actionLabel: KK => jK("payments:upgrade", {
            price: KK
          }),
          busy: PK,
          paymentPending: uK,
          notice: null !== YK && void 0 !== YK ? YK : IK && sK ? {
            kind: "info",
            key: AK.j
          } : null,
          closed: IK,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: KK => {
            qK(wK, KK, "memberCores").then((KK => {
              "failed" === (null === KK || void 0 === KK ? void 0 : KK.kind) && KK.errorKey === AK.i && wK.reload()
            }))
          }
        })]
      });
      var LK
    }
  },
  10915: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(1496),
      aK = iK(4942),
      AK = iK(1368);

    function XK(KK) {
      let {
        mine: wK,
        amountClassName: iK
      } = KK;
      const {
        t: XK
      } = (0, pK.C)();
      return (0, AK.jsxs)(AK.Fragment, {
        children: [(0, AK.jsx)(aK.d, {
          amount: wK.freeCores,
          className: iK
        }), XK(1 === wK.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(wK.ownedCores)
        })]
      })
    }
  },
  10884: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK
    });
    var pK = iK(2867),
      aK = iK(2836),
      AK = iK(1496),
      XK = iK(5893),
      VK = iK(1368);
    const rK = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      QK = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function WK(KK) {
      let {
        subscription: wK
      } = KK;
      if ("googlePlay" !== (0, aK.getBillingStore)() || null === wK || 0 === wK.actions.changeTo.length || !(0, aK.storeChangesPlansHere)()) return QK;
      const iK = (0, pK.J)(wK.info.productId) === pK.z[0];
      return {
        ...QK,
        googlePlay: iK ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function UK(KK) {
      let {
        management: wK,
        backsMemberships: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)();
      return (0, VK.jsx)(XK.f, {
        management: wK,
        name: pK("memberCores:planName"),
        cancelSubtitleKeys: iK ? rK : void 0,
        storePageKeys: WK(wK)
      })
    }
  },
  10913: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(1496);

    function aK(KK, wK, iK) {
      return (0, pK.g)(KK, wK, function(KK) {
        return 6e4 * Math.ceil(KK / 6e4)
      }(iK), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10890: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => jK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(140),
      VK = iK(2069),
      rK = iK(2004),
      QK = iK(2029),
      WK = iK(8732),
      UK = iK(5753),
      vK = iK(1368);
    const sK = (0, AK.memo)((function(KK) {
      let {
        entry: {
          game: wK
        },
        lit: iK,
        analyticsValue: pK,
        onClick: sK
      } = KK;
      const {
        schematicId: jK,
        name: tK
      } = wK, RK = (0, AK.useRef)(null), cK = (0, UK.h)(RK);
      return (0, vK.jsx)("li", {
        ref: RK,
        className: aK()("MemberCoresGameTile", {
          MemberCoresGameTileLit: iK
        }),
        children: (0, vK.jsxs)(QK.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, VK.D)((0, XK.B)(jK), wK),
          showPress: !0,
          title: tK,
          ...(0, rK.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: pK
          }),
          onClick: sK,
          children: [(0, vK.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, vK.jsx)(WK.d, {
              game: wK,
              defer: !cK
            })
          }), (0, vK.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: tK
          })]
        })
      })
    }));

    function jK(KK) {
      let {
        games: wK,
        layout: iK,
        joinable: pK,
        analyticsValue: AK,
        onClick: XK
      } = KK;
      return (0, vK.jsx)("ul", {
        className: aK()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === iK,
          MemberCoresGameTilesFew: "card" === iK && wK.length <= 3
        }),
        children: wK.map((KK => {
          var wK;
          return (0, vK.jsx)(sK, {
            entry: KK,
            lit: null !== (wK = null === pK || void 0 === pK ? void 0 : pK(KK)) && void 0 !== wK && wK,
            analyticsValue: AK,
            onClick: XK
          }, KK.game.schematicId)
        }))
      })
    }
  },
  10900: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => jK,
      f: () => cK,
      j: () => RK
    });
    var pK = iK(59),
      aK = iK(2867),
      AK = iK(2836),
      XK = iK(10859),
      VK = iK(10864),
      rK = iK(5551),
      QK = iK(2018),
      WK = iK(1403),
      UK = iK(2862);

    function vK(KK, wK) {
      var iK;
      const pK = null !== (iK = KK.settledGames) && void 0 !== iK ? iK : null;
      if (null === pK) return null;
      if (!wK) return KK.gamesOnly ??= {
        games: pK,
        plans: []
      }, KK.gamesOnly;
      const aK = KK.settledPlans;
      return void 0 === aK ? null : (KK.withPlans ??= {
        games: pK,
        plans: aK
      }, KK.withPlans)
    }
    const sK = new class {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = KK, this.fetchPlans = wK, this.now = iK, this.current = null
      }
      peek(KK) {
        const wK = this.fresh();
        return null === wK ? null : vK(wK, KK)
      }
      async load(KK) {
        var wK;
        const iK = null !== (wK = this.fresh()) && void 0 !== wK ? wK : this.start();
        return KK && (iK.plans ??= this.fetchPlans().then((KK => (iK.settledPlans = KK, KK)))), await Promise.all([iK.games, KK ? iK.plans : null]), vK(iK, KK)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const KK = {
          staleAt: this.now() + UK.e,
          games: this.fetchGames().then((wK => {
            let {
              games: iK
            } = wK;
            return KK.settledGames = iK, iK
          }), (wK => (console.error("MemberCores: loading the games to spend MemberCores in failed:", wK), KK.settledGames = null, KK.staleAt = this.now() + 6e4, null)))
        };
        return this.current = KK, KK
      }
    }((async () => await QK.e.makeSocialApiRequest("/social/membercore-games", await WK.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, VK.i)(await (0, rK.j)(aK.N))));

    function jK() {
      if (!(0, AK.memberCorePlansSold)()) return;
      sK.load(!0);
      const {
        data: KK,
        failed: wK
      } = XK.d.getState();
      null !== KK || wK || XK.d.refreshUnlessFetching()
    }

    function tK(KK, wK) {
      const [iK, aK] = (0, pK.useState)((() => KK ? sK.peek(wK) : null));
      return (0, pK.useEffect)((() => {
        if (!KK) return;
        let iK = !1;
        return sK.load(wK).then((KK => {
          iK || aK(KK)
        })), () => {
          iK = !0
        }
      }), [KK, wK]), KK ? iK : null
    }

    function RK() {
      let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const wK = (0, AK.useMemberCorePlansSold)(),
        iK = tK(KK && wK, !0);
      return (0, pK.useMemo)((() => null === iK ? null : function(KK, wK) {
        const [iK] = wK;
        return void 0 === iK ? null : {
          games: KK,
          levels: wK.map((KK => {
            let {
              cores: wK
            } = KK;
            return wK
          })),
          smallestPlan: iK.pkg
        }
      }(iK.games, iK.plans)), [iK])
    }

    function cK() {
      var KK, wK;
      return null !== (KK = null === (wK = tK(!0, !1)) || void 0 === wK ? void 0 : wK.games) && void 0 !== KK ? KK : null
    }
  },
  10859: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      e: () => vK,
      g: () => UK
    });
    var pK = iK(59),
      aK = iK(3389),
      AK = iK(2018),
      XK = iK(2198),
      VK = iK(1397),
      rK = iK(1403);
    class QK extends aK.d {
      constructor() {
        super("MemberCore delegations", ((KK, wK) => AK.e.makeSocialApiRequest("/social/membercores/mine", KK, {}, {
          retries: wK ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(XK.c, "memberships")
      }
      async end(KK) {
        const wK = {
            delegationId: KK
          },
          iK = await this.send("/social/membercores/end", wK);
        return "ended" === iK.outcome && this.refresh(), iK
      }
      async endLockNow(KK) {
        const wK = {
          delegationId: KK
        };
        await this.send("/social/membercores/end-lock-now", wK), this.refresh()
      }
      async send(KK, wK) {
        return await AK.e.makeSocialApiRequest(KK, await rK.userContextManager.getCurrentUserContext(), wK, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const WK = new QK;

    function UK() {
      const {
        userContext: KK
      } = (0, VK.c)();
      (0, pK.useEffect)((() => WK.refetchWhileShown()), []);
      const wK = (0, aK.g)(WK, !0);
      return wK.accountId === KK.whamm ? wK : {
        ...wK,
        data: null
      }
    }

    function vK(KK, wK) {
      return null !== KK && 0 === KK.ownedCores && wK.loaded && null === wK.subscription
    }
  },
  10864: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      f: () => QK,
      i: () => XK,
      k: () => WK,
      o: () => VK,
      r: () => AK
    });
    var pK = iK(2867),
      aK = iK(10866);

    function AK(KK, wK) {
      var iK;
      return null !== (iK = KK.find((KK => KK.cores >= wK))) && void 0 !== iK ? iK : null
    }

    function XK(KK) {
      return KK.flatMap((KK => {
        const wK = (0, pK.J)(KK.productId);
        return null === wK ? (console.warn(`Billing: the MemberCores placement sells ${KK.productId}, which is no MemberCore plan`), []) : [{
          cores: wK,
          pkg: KK
        }]
      })).sort(((KK, wK) => KK.cores - wK.cores))
    }
    const VK = {
      entitlementId: pK.E,
      placementId: pK.N
    };

    function rK(KK) {
      return KK.flatMap((KK => {
        const wK = (0, pK.J)(KK);
        return null === wK ? (console.warn(`Billing: a MemberCore subscription can change to ${KK}, which is no MemberCore plan`), []) : [wK]
      }))
    }

    function QK(KK, wK) {
      return KK.filter((KK => wK.includes(KK.cores)))
    }

    function WK(KK, wK, iK) {
      if (null === KK) return new Map;
      let pK = [];
      return KK.date.renews ? null !== wK && (pK = (0, aK.d)(iK, wK)) : pK = iK, new Map(pK.map((wK => {
        let {
          delegationId: iK
        } = wK;
        return [iK, KK.date.at]
      })))
    }
  },
  10870: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      h: () => sK,
      j: () => vK
    });
    var pK = iK(59),
      aK = iK(2867),
      AK = iK(5851),
      XK = iK(2836),
      VK = iK(10859),
      rK = iK(10864),
      QK = iK(6072);

    function WK(KK) {
      return null !== KK && KK.info.store === (0, XK.getBillingStore)()
    }

    function UK(KK) {
      return (0, pK.useMemo)((() => null === KK ? [] : (0, rK.c)(KK)), [KK])
    }

    function vK(KK) {
      let {
        subscription: wK,
        reload: iK
      } = KK;
      const pK = UK(WK(wK) && (0, XK.storeChangesPlansHere)() ? wK.actions.changeTo : null);
      return null === wK || 0 === pK.length ? null : {
        subscription: wK,
        levels: pK,
        reload: iK
      }
    }

    function sK(KK) {
      let {
        subscription: wK
      } = KK;
      const iK = WK(wK),
        pK = UK(iK ? wK.actions.changeAtRenewalTo : null),
        AK = iK ? wK.info.pendingProductId : null,
        XK = null === AK ? null : (0, aK.J)(AK);
      return null === wK || 0 === pK.length && null === XK ? null : {
        subscription: wK,
        levels: pK,
        movingTo: XK
      }
    }
    const jK = {
      placementId: aK.N,
      plan: {
        item: aK.N
      },
      loadPreview: null
    };

    function tK(KK) {
      let {
        inPopup: wK = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iK = (0, XK.useMemberCorePlansSold)(),
        {
          offer: WK,
          purchaseUnderWay: UK,
          notice: vK,
          subscribeHeld: sK,
          mountedRef: tK,
          checkOut: RK,
          retry: cK
        } = (0, QK.f)(jK, KK),
        [PK, uK] = (0, pK.useState)(!1);
      let YK = null;
      async function qK(KK) {
        if (!(0, AK.f)() || wK) return !0;
        uK(!0);
        const iK = await (0, AK.g)((0, aK.I)(KK.cores), KK.pkg);
        return tK.current && uK(!1), iK && tK.current
      }
      return iK && "unavailable" !== (null === WK || void 0 === WK ? void 0 : WK.kind) ? "loaded" === (null === WK || void 0 === WK ? void 0 : WK.kind) && (YK = (0, rK.i)(WK.packages)) : YK = [], {
        plans: YK,
        loadFailed: iK && "loadFailed" === (null === WK || void 0 === WK ? void 0 : WK.kind),
        retry: cK,
        purchaseUnderWay: UK || PK,
        subscribeHeld: sK,
        notice: vK,
        subscribePlan: async function(KK, wK) {
          if (!await qK(KK)) return null;
          const iK = await RK(KK.pkg, wK);
          return "completed" === (null === iK || void 0 === iK ? void 0 : iK.kind) && VK.d.refresh(), iK
        },
        changePlan: async function(KK, wK, iK) {
          if (!await qK(wK)) return null;
          const pK = await RK(wK.pkg, iK, KK.subscription.key);
          return "completed" === (null === pK || void 0 === pK ? void 0 : pK.kind) && (VK.d.refresh(), tK.current && KK.reload()), pK
        }
      }
    }
  },
  10879: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => cK,
      i: () => PK
    });
    var pK = iK(59),
      aK = iK(5586),
      AK = iK(5579),
      XK = iK(137),
      VK = iK(1397),
      rK = iK(2198),
      QK = iK(2836),
      WK = iK(5634),
      UK = iK(5886),
      vK = iK(5889),
      sK = iK(5865),
      jK = iK(5551),
      tK = iK(5561);

    function RK(KK, wK) {
      let {
        customerInfo: iK
      } = KK;
      const pK = (0, XK.b)(iK.entitlements, wK);
      if (void 0 !== pK) return Object.entries(iK.subscriptions).find((KK => {
        let [, wK] = KK;
        return wK.productId === pK.productId && wK.store === pK.store && !(0, aK.m)(wK.status)
      }))
    }

    function cK(KK) {
      var wK;
      return null !== (wK = KK.pendingProductId) && void 0 !== wK ? wK : KK.productId
    }

    function PK(KK, wK) {
      var iK;
      const {
        userContext: aK
      } = (0, VK.c)(), PK = (0, QK.usePurchasesAllowed)(), uK = wK && PK, YK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.placementId) && void 0 !== iK ? iK : null, qK = (0, pK.useRef)(KK);
      qK.current = KK;
      const [gK, IK] = (0, pK.useState)(null), [LK, HK] = (0, pK.useState)(!1), [hK, NK] = (0, pK.useState)(!1), [bK, CK] = (0, pK.useState)(null), [DK, JK] = (0, pK.useState)(0);
      (0, pK.useEffect)((() => {
        if (!uK) return;
        let KK = !1;
        const wK = () => {
          (async function(KK) {
            var wK, iK;
            const [pK, aK] = await Promise.all([(0, tK.getBillingClient)().getSubscriptions(), null === KK ? [] : (0, jK.j)(KK.placementId)]), AK = void 0 === (null === KK || void 0 === KK ? void 0 : KK.renewalPlacementIdOf) ? void 0 : RK(pK, KK.entitlementId), XK = void 0 === AK ? null : null !== (wK = null === KK || void 0 === KK || null === (iK = KK.renewalPlacementIdOf) || void 0 === iK ? void 0 : iK.call(KK, cK(AK[1]))) && void 0 !== wK ? wK : null;
            return [pK, null === XK ? aK : await (0, jK.j)(XK)]
          })(qK.current).then((wK => {
            let [iK, pK] = wK;
            KK || (IK({
              for: aK,
              answer: iK,
              packages: pK
            }), HK(!1))
          }), (wK => {
            console.error("Billing: loading the player's subscriptions failed:", wK), KK || HK(!0)
          }))
        };
        wK();
        const iK = rK.c.addRefetchListener("billing", wK);
        return () => {
          KK = !0, iK()
        }
      }), [uK, aK, YK, DK]);
      const MK = uK && null !== KK && null !== gK && gK.for === aK,
        OK = MK ? function(KK, wK, iK, pK) {
          var aK, VK;
          const rK = (0, sK.b)(KK.customerInfo, wK, pK),
            WK = null === rK ? void 0 : RK(KK, wK);
          if (null === rK || void 0 === WK) return null;
          const [vK, jK] = WK, tK = (0, QK.getBillingStore)(), PK = (0, QK.getBillingSurface)(), uK = cK(jK), YK = jK.store === tK && null !== (aK = iK.find((KK => KK.productId === uK))) && void 0 !== aK ? aK : null;
          return {
            key: vK,
            info: jK,
            actions: (0, UK.t)(null !== (VK = (0, XK.b)(KK.actions, vK)) && void 0 !== VK ? VK : AK.v, jK, PK),
            date: rK,
            pkg: YK,
            storePage: (0, UK.m)(jK, PK)
          }
        }(gK.answer, KK.entitlementId, gK.packages, Date.now()) : null;
      const dK = uK && null !== KK && LK;
      return {
        subscription: OK,
        loaded: MK,
        loading: uK && null !== KK && !MK && !dK,
        loadFailed: dK,
        busy: hK,
        errorKey: bK,
        change: async function(KK, wK) {
          if (null === OK || hK || (0, vK.d)(aK)) return !1;
          if (void 0 !== wK && !await wK()) return !1;
          NK(!0), CK(null);
          try {
            const wK = await
            function(KK, wK) {
              const iK = (0, tK.getBillingClient)();
              switch (wK) {
                case "cancel":
                  return iK.cancelSubscription(KK);
                case "resume":
                  return iK.resumeSubscription(KK);
                default:
                  return iK.changeSubscriptionAtRenewal(KK, wK.changeAtRenewalTo)
              }
            }(OK.key, KK);
            return IK((KK => null === KK ? null : {
              ...KK,
              for: aK,
              answer: wK
            })), (0, WK.i)(), !1
          } catch (iK) {
            return (0, vK.f)(iK, CK), !0
          } finally {
            NK(!1)
          }
        },
        openManagePage: async function() {
          if (null !== OK && !hK && !(0, vK.d)(aK)) {
            NK(!0), CK(null);
            try {
              await (0, vK.e)(OK.key)
            } catch (KK) {
              (0, vK.f)(KK, CK)
            } finally {
              NK(!1)
            }
          }
        },
        reload: function() {
          HK(!1), JK((KK => KK + 1))
        }
      }
    }
  },
  10866: (KK, wK, iK) => {
    function pK(KK, wK) {
      let iK = function(KK) {
        let wK = 0;
        for (const {
            cores: iK
          }
          of KK) wK += iK;
        return wK
      }(KK);
      const pK = [],
        aK = [...KK].sort(((KK, wK) => wK.startedAt - KK.startedAt));
      for (const AK of aK) {
        if (iK <= wK) break;
        pK.push(AK), iK -= AK.cores
      }
      return pK
    }
    iK.d(wK, {
      d: () => pK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);