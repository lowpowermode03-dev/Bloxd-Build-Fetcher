export const id = 182;
export const ids = [182];
export const modules = {
  10104: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(2762),
      KV = FV(167),
      yV = FV(2076),
      IV = FV(10066),
      dV = FV(1565),
      XV = FV(1863),
      MV = FV(2043),
      LV = FV(7988),
      jV = FV(1979),
      RV = FV(10106),
      eV = FV(1444);
    const gV = (0, lV.memo)((function(VV) {
      var GV;
      let {
        delegation: FV,
        endsAt: kV,
        compact: gV = !1
      } = VV;
      const {
        t: YV,
        selectedLanguage: wV
      } = (0, dV.D)(), [oV, OV] = (0, lV.useState)(!1), [tV, qV] = (0, lV.useState)(null), {
        delegationId: AV,
        game: TV,
        membershipName: cV,
        cores: pV,
        lockedUntil: aV,
        unlocked: BV
      } = FV, mV = null !== (GV = null === TV || void 0 === TV ? void 0 : TV.name) && void 0 !== GV ? GV : YV("memberCores:unavailableGame"), DV = (0, fV.G)(pV), CV = BV || Date.now() >= aV, UV = VV => YV("memberCores:lockedUntil", {
        date: (0, RV.d)(wV.code, "memberCores:lockedUntil", VV)
      });
      let JV = null;
      null !== kV ? JV = YV("memberCores:endsOn", {
        date: (0, RV.d)(wV.code, "memberCores:endsOn", kV)
      }) : CV || (JV = UV(aV));
      const EV = async () => {
        var VV;
        if (await async function(VV, GV, FV) {
            return !0 === await XV.NotificationProvider.showPromptPopup({
              title: null === GV ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: VV,
                  game: GV
                },
                subtitle: {
                  cores: FV
                },
                cancelText: {
                  membership: VV
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(cV, null !== (VV = null === TV || void 0 === TV ? void 0 : TV.name) && void 0 !== VV ? VV : null, DV)) {
          OV(!0), qV(null);
          try {
            const VV = await IV.b.end(AV);
            "locked" === VV.outcome && qV(UV(VV.lockedUntil))
          } catch (GV) {
            console.error("MemberCores: ending a delegation failed:", GV), qV(YV("memberCores:endFailed"))
          } finally {
            OV(!1)
          }
        }
      };
      return (0, eV.jsxs)("div", {
        className: iV()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: gV
        }),
        children: [!gV && null !== TV && (0, eV.jsx)(MV.LinkPreserveSearch, {
          "aria-label": TV.name,
          to: (0, yV.x)((0, KV.C)(TV.schematicId), null === TV.urlId ? null : {
            urlId: TV.urlId,
            name: TV.name
          }),
          children: (0, eV.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, eV.jsx)(LV.d, {
              game: TV
            })
          })
        }), !gV && null === TV && (0, eV.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, eV.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, eV.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: cV
          }), (0, eV.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: mV
          }), (0, eV.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === JV ? DV : `${DV} \xb7 ${JV}`
          }), null !== tV && (0, eV.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: tV
          })]
        }), (0, eV.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [CV && (0, eV.jsx)(jV.N, {
            className: "MemberCoreDelegationButton",
            loading: oV,
            padDestructive: !0,
            onClick: () => {
              EV()
            },
            children: YV("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10115: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YV,
      h: () => oV,
      l: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(2762),
      KV = FV(5106),
      yV = FV(10068),
      IV = FV(1565),
      dV = FV(5038),
      XV = FV(5068),
      MV = FV(4260),
      LV = FV(5337),
      jV = FV(1979),
      RV = FV(5339),
      eV = FV(1444);

    function gV(VV, GV) {
      var FV, kV, iV;
      let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === VV ? null : null !== (FV = null !== (kV = null !== (iV = VV.find((VV => VV.cores === GV))) && void 0 !== iV ? iV : (0, yV.k)(VV, lV)) && void 0 !== kV ? kV : VV.at(-1)) && void 0 !== FV ? FV : null
    }

    function YV(VV) {
      var GV;
      let {
        plans: FV,
        loadingLevels: kV = fV.v,
        actionLabel: iV,
        busy: yV,
        paymentPending: MV = !1,
        notice: YV,
        closed: oV = !1,
        analyticsClick: OV,
        quiet: tV = !1,
        startOnCores: qV = 0,
        Rj: AV,
        onChoose: TV
      } = VV;
      const {
        t: cV
      } = (0, IV.D)(), pV = tV ? jV.d : jV.h, [aV, BV] = (0, lV.useState)(null), mV = void 0 === AV ? aV : AV.cores, DV = gV(FV, mV, qV), CV = null === DV ? "\u2026" : (0, KV.d)(cV, DV.pkg, "short"), UV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.map((VV => ({
        cores: VV.cores,
        pkg: VV.pkg
      })))) && void 0 !== GV ? GV : kV.map((VV => ({
        cores: VV,
        pkg: null
      })));
      return (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsx)("div", {
          className: "MemberCorePlans",
          children: UV.map((VV => {
            let {
              cores: GV,
              pkg: kV
            } = VV;
            return (0, eV.jsx)(wV, {
              cores: GV,
              pkg: kV,
              picked: !oV && GV === (null === DV || void 0 === DV ? void 0 : DV.cores),
              off: oV,
              disabled: null === FV || yV || MV || oV,
              onPick: void 0 === AV ? BV : AV.set
            }, GV)
          }))
        }), (0, eV.jsx)(pV, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === DV || MV || oV,
          loading: yV,
          onClick: () => {
            const VV = DV;
            BV(VV.cores), TV(VV)
          },
          analyticsClick: OV,
          children: (0, eV.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, eV.jsx)("span", {
              children: (0, eV.jsx)(RV.e, {
                label: iV(CV),
                price: null === DV ? CV : (0, dV.g)(DV.pkg)
              })
            }), (0, eV.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: cV("payments:recurring")
            })]
          })
        }), (0, eV.jsx)(XV.b, {
          notice: YV,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === YV || void 0 === YV ? void 0 : YV.offersRestore) && (0, eV.jsx)(LV.c, {})]
      })
    }
    const wV = (0, lV.memo)((function(VV) {
      let {
        cores: GV,
        pkg: FV,
        picked: kV,
        off: lV,
        disabled: yV,
        onPick: XV
      } = VV;
      const {
        t: LV
      } = (0, IV.D)(), jV = null === FV ? null : {
        price: (0, dV.g)(FV),
        label: (0, KV.d)(LV, FV, "short")
      };
      return (0, eV.jsxs)("button", {
        type: "button",
        className: iV()("MemberCorePlan", {
          Selected: kV,
          Off: lV
        }),
        "aria-pressed": kV,
        "aria-label": null === jV ? (0, fV.G)(GV) : `${(0,fV.G)(GV)}, ${jV.label}`,
        disabled: yV,
        onClick: () => {
          XV(GV)
        },
        children: [(0, eV.jsx)(MV.e, {
          amount: GV,
          className: "MemberCorePlanCount"
        }), (0, eV.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === jV && "\u2026", null !== jV && (0, eV.jsx)(RV.e, {
            ...jV
          })]
        })]
      })
    }));

    function oV(VV) {
      let {
        retry: GV
      } = VV;
      return (0, eV.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, eV.jsx)(XV.c, {
          messageKey: "memberCores:plansLoadFailed",
          retry: GV,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10126: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV
    });
    var kV = FV(10068),
      iV = FV(4886),
      lV = FV(4964),
      fV = FV(10076),
      KV = FV(1565),
      yV = FV(10115),
      IV = FV(1444);

    function dV(VV) {
      let {
        upgrading: GV,
        quiet: FV = !1,
        Rj: dV,
        startOnCores: XV = 0,
        saysWhyClosed: MV = !0
      } = VV;
      const {
        t: LV
      } = (0, KV.D)(), {
        plans: jV,
        loadFailed: RV,
        retry: eV,
        purchaseUnderWay: gV,
        subscribeHeld: YV,
        notice: wV,
        changePlan: oV
      } = (0, fV.e)(lV.c), OV = null === jV ? null : (0, kV.d)(jV, GV.levels), tV = GV.subscription.actions.planChangedToday;
      return RV ? (0, IV.jsx)(yV.h, {
        retry: eV
      }) : 0 === (null === OV || void 0 === OV ? void 0 : OV.length) ? null : (0, IV.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, IV.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: LV("memberCores:biggerPlans")
        }), (0, IV.jsx)("div", {
          className: "MemberCoresNote",
          children: LV("memberCores:upgradeStartsToday")
        }), (0, IV.jsx)(yV.d, {
          plans: OV,
          loadingLevels: GV.levels,
          quiet: FV,
          Rj: dV,
          startOnCores: !0 === (null === OV || void 0 === OV ? void 0 : OV.some((VV => VV.cores >= XV))) ? XV : 0,
          actionLabel: VV => LV("payments:upgrade", {
            price: VV
          }),
          busy: gV,
          paymentPending: YV,
          notice: null !== wV && void 0 !== wV ? wV : tV && MV ? {
            kind: "info",
            key: iV.g
          } : null,
          closed: tV,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: VV => {
            oV(GV, VV, "memberCores").then((VV => {
              "failed" === (null === VV || void 0 === VV ? void 0 : VV.kind) && VV.errorKey === iV.f && GV.reload()
            }))
          }
        })]
      })
    }
  },
  10108: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(1565),
      iV = FV(4260),
      lV = FV(1444);

    function fV(VV) {
      let {
        mine: GV,
        amountClassName: FV
      } = VV;
      const {
        t: fV
      } = (0, kV.D)();
      return (0, lV.jsxs)(lV.Fragment, {
        children: [(0, lV.jsx)(iV.e, {
          amount: GV.freeCores,
          className: FV
        }), fV(1 === GV.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(GV.ownedCores)
        })]
      })
    }
  },
  10083: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV
    });
    var kV = FV(1565),
      iV = FV(5143),
      lV = FV(1444);
    const fV = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      KV = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function yV(VV) {
      let {
        management: GV,
        backsMemberships: FV
      } = VV;
      const {
        t: yV
      } = (0, kV.D)();
      return (0, lV.jsx)(iV.i, {
        management: GV,
        name: yV("memberCores:planName"),
        cancelSubtitleKeys: FV ? fV : void 0,
        storePageKeys: KV
      })
    }
  },
  10106: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    var kV = FV(1565);

    function iV(VV, GV, FV) {
      return (0, kV.i)(VV, GV, function(VV) {
        return 6e4 * Math.ceil(VV / 6e4)
      }(FV), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10091: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => LV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(167),
      KV = FV(2076),
      yV = FV(1996),
      IV = FV(2043),
      dV = FV(7988),
      XV = FV(1444);
    const MV = (0, lV.memo)((function(VV) {
      let {
        entry: {
          game: GV
        },
        lit: FV,
        analyticsValue: kV,
        onClick: lV
      } = VV;
      const {
        schematicId: MV,
        name: LV
      } = GV;
      return (0, XV.jsx)("li", {
        className: iV()("MemberCoresGameTile", {
          MemberCoresGameTileLit: FV
        }),
        children: (0, XV.jsxs)(IV.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, KV.x)((0, fV.C)(MV), GV),
          showPress: !0,
          title: LV,
          ...(0, yV.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: kV
          }),
          onClick: lV,
          children: [(0, XV.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, XV.jsx)(dV.d, {
              game: GV
            })
          }), (0, XV.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: LV
          })]
        })
      })
    }));

    function LV(VV) {
      let {
        games: GV,
        layout: FV,
        joinable: kV,
        analyticsValue: lV,
        onClick: fV
      } = VV;
      return (0, XV.jsx)("ul", {
        className: iV()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === FV,
          MemberCoresGameTilesFew: "card" === FV && GV.length <= 3
        }),
        children: GV.map((VV => {
          var GV;
          return (0, XV.jsx)(MV, {
            entry: VV,
            lit: null !== (GV = null === kV || void 0 === kV ? void 0 : kV(VV)) && void 0 !== GV && GV,
            analyticsValue: lV,
            onClick: fV
          }, VV.game.schematicId)
        }))
      })
    }
  },
  10102: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      e: () => gV,
      h: () => eV
    });
    var kV = FV(76),
      iV = FV(2762),
      lV = FV(2727),
      fV = FV(10066),
      KV = FV(10068),
      yV = FV(4801),
      IV = FV(2019),
      dV = FV(1475),
      XV = FV(2760);

    function MV(VV, GV) {
      var FV;
      const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
      if (null === kV) return null;
      if (!GV) return VV.gamesOnly ??= {
        games: kV,
        plans: []
      }, VV.gamesOnly;
      const iV = VV.settledPlans;
      return void 0 === iV ? null : (VV.withPlans ??= {
        games: kV,
        plans: iV
      }, VV.withPlans)
    }
    const LV = new class {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = VV, this.fetchPlans = GV, this.now = FV, this.current = null
      }
      peek(VV) {
        const GV = this.fresh();
        return null === GV ? null : MV(GV, VV)
      }
      async load(VV) {
        var GV;
        const FV = null !== (GV = this.fresh()) && void 0 !== GV ? GV : this.start();
        return VV && (FV.plans ??= this.fetchPlans().then((VV => (FV.settledPlans = VV, VV)))), await Promise.all([FV.games, VV ? FV.plans : null]), MV(FV, VV)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const VV = {
          staleAt: this.now() + XV.e,
          games: this.fetchGames().then((GV => {
            let {
              games: FV
            } = GV;
            return VV.settledGames = FV, FV
          }), (GV => (console.error("MemberCores: loading the games to spend MemberCores in failed:", GV), VV.settledGames = null, VV.staleAt = this.now() + 6e4, null)))
        };
        return this.current = VV, VV
      }
    }((async () => await IV.e.makeSocialApiRequest("/social/membercore-games", await dV.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, KV.e)(await (0, yV.i)(iV.J))));

    function jV() {
      if (!(0, lV.memberCorePlansSold)()) return;
      LV.load(!0);
      const {
        data: VV,
        failed: GV
      } = fV.b.getState();
      null !== VV || GV || fV.b.refreshUnlessFetching()
    }

    function RV(VV, GV) {
      const [FV, iV] = (0, kV.useState)((() => VV ? LV.peek(GV) : null));
      return (0, kV.useEffect)((() => {
        if (!VV) return;
        let FV = !1;
        return LV.load(GV).then((VV => {
          FV || iV(VV)
        })), () => {
          FV = !0
        }
      }), [VV, GV]), VV ? FV : null
    }

    function eV() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const GV = (0, lV.useMemberCorePlansSold)(),
        FV = RV(VV && GV, !0);
      return (0, kV.useMemo)((() => null === FV ? null : function(VV, GV) {
        const [FV] = GV;
        return void 0 === FV ? null : {
          games: VV,
          levels: GV.map((VV => {
            let {
              cores: GV
            } = VV;
            return GV
          })),
          smallestPlan: FV.pkg
        }
      }(FV.games, FV.plans)), [FV])
    }

    function gV() {
      var VV, GV;
      return null !== (VV = null === (GV = RV(!0, !1)) || void 0 === GV ? void 0 : GV.games) && void 0 !== VV ? VV : null
    }
  },
  10066: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      f: () => MV,
      j: () => XV
    });
    var kV = FV(76),
      iV = FV(4722),
      lV = FV(2019),
      fV = FV(2223),
      KV = FV(1472),
      yV = FV(1475);
    class IV extends iV.d {
      constructor() {
        super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
          retries: GV ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
      }
      async end(VV) {
        const GV = {
            delegationId: VV
          },
          FV = await this.send("/social/membercores/end", GV);
        return "ended" === FV.outcome && this.refresh(), FV
      }
      async endLockNow(VV) {
        const GV = {
          delegationId: VV
        };
        await this.send("/social/membercores/end-lock-now", GV), this.refresh()
      }
      async send(VV, GV) {
        return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const dV = new IV;

    function XV() {
      const {
        userContext: VV
      } = (0, KV.e)();
      (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
      const GV = (0, iV.i)(dV, !0);
      return GV.accountId === VV.whamm ? GV : {
        ...GV,
        data: null
      }
    }

    function MV(VV, GV) {
      return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
    }
  },
  10068: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      d: () => IV,
      e: () => fV,
      h: () => dV,
      i: () => KV,
      k: () => lV
    });
    var kV = FV(2762),
      iV = FV(10071);

    function lV(VV, GV) {
      var FV;
      return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
    }

    function fV(VV) {
      return VV.flatMap((VV => {
        const GV = (0, kV.I)(VV.productId);
        return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
          cores: GV,
          pkg: VV
        }]
      })).sort(((VV, GV) => VV.cores - GV.cores))
    }
    const KV = {
      entitlementId: kV.C,
      placementId: kV.J
    };

    function yV(VV) {
      return VV.flatMap((VV => {
        const GV = (0, kV.I)(VV);
        return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
      }))
    }

    function IV(VV, GV) {
      return VV.filter((VV => GV.includes(VV.cores)))
    }

    function dV(VV, GV, FV) {
      if (null === VV) return new Map;
      let kV = [];
      return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
        let {
          delegationId: FV
        } = GV;
        return [FV, VV.date.at]
      })))
    }
  },
  10076: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => RV,
      g: () => LV,
      k: () => MV
    });
    var kV = FV(76),
      iV = FV(2762),
      lV = FV(5104),
      fV = FV(2727),
      KV = FV(10066),
      yV = FV(10068),
      IV = FV(5334);

    function dV(VV) {
      return null !== VV && VV.info.store === (0, fV.getBillingStore)()
    }

    function XV(VV) {
      return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
    }

    function MV(VV) {
      let {
        subscription: GV,
        reload: FV
      } = VV;
      const kV = XV(dV(GV) ? GV.actions.changeTo : null);
      return null === GV || 0 === kV.length ? null : {
        subscription: GV,
        levels: kV,
        reload: FV
      }
    }

    function LV(VV) {
      let {
        subscription: GV
      } = VV;
      const FV = dV(GV),
        kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
        lV = FV ? GV.info.pendingProductId : null,
        fV = null === lV ? null : (0, iV.I)(lV);
      return null === GV || 0 === kV.length && null === fV ? null : {
        subscription: GV,
        levels: kV,
        movingTo: fV
      }
    }
    const jV = {
      placementId: iV.J,
      plan: {
        item: iV.J
      },
      loadPreview: null
    };

    function RV(VV) {
      let {
        inPopup: GV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FV = (0, fV.useMemberCorePlansSold)(),
        {
          offer: dV,
          purchaseUnderWay: XV,
          notice: MV,
          subscribeHeld: LV,
          mountedRef: RV,
          checkOut: eV,
          retry: gV
        } = (0, IV.g)(jV, VV),
        [YV, wV] = (0, kV.useState)(!1);
      let oV = null;
      return FV && "unavailable" !== (null === dV || void 0 === dV ? void 0 : dV.kind) ? "loaded" === (null === dV || void 0 === dV ? void 0 : dV.kind) && (oV = (0, yV.e)(dV.packages)) : oV = [], {
        plans: oV,
        loadFailed: FV && "loadFailed" === (null === dV || void 0 === dV ? void 0 : dV.kind),
        retry: gV,
        purchaseUnderWay: XV || YV,
        subscribeHeld: LV,
        notice: MV,
        subscribePlan: async function(VV, FV) {
          if ((0, lV.c)() && !GV) {
            wV(!0);
            const GV = await (0, lV.d)((0, iV.G)(VV.cores), VV.pkg);
            if (!RV.current) return null;
            if (wV(!1), !GV) return null
          }
          const kV = await eV(VV.pkg, FV);
          return "completed" === (null === kV || void 0 === kV ? void 0 : kV.kind) && KV.b.refresh(), kV
        },
        changePlan: async function(VV, GV, FV) {
          const kV = await eV(GV.pkg, FV, VV.subscription.key);
          return "completed" === (null === kV || void 0 === kV ? void 0 : kV.kind) && (KV.b.refresh(), RV.current && VV.reload()), kV
        }
      }
    }
  },
  10078: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV,
      h: () => YV
    });
    var kV = FV(76),
      iV = FV(4824),
      lV = FV(4821),
      fV = FV(162),
      KV = FV(1472),
      yV = FV(2223),
      IV = FV(2727),
      dV = FV(4875),
      XV = FV(5132),
      MV = FV(5136),
      LV = FV(5113),
      jV = FV(4801),
      RV = FV(4808);

    function eV(VV, GV) {
      let {
        customerInfo: FV
      } = VV;
      const kV = (0, fV.d)(FV.entitlements, GV);
      if (void 0 !== kV) return Object.entries(FV.subscriptions).find((VV => {
        let [, GV] = VV;
        return GV.productId === kV.productId && GV.store === kV.store && !(0, iV.k)(GV.status)
      }))
    }

    function gV(VV) {
      var GV;
      return null !== (GV = VV.pendingProductId) && void 0 !== GV ? GV : VV.productId
    }

    function YV(VV, GV) {
      var FV;
      const {
        userContext: iV
      } = (0, KV.e)(), YV = (0, IV.usePurchasesAllowed)(), wV = GV && YV, oV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.placementId) && void 0 !== FV ? FV : null, OV = (0, kV.useRef)(VV);
      OV.current = VV;
      const [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(!1), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(0);
      (0, kV.useEffect)((() => {
        if (!wV) return;
        let VV = !1;
        const GV = () => {
          (async function(VV) {
            var GV, FV;
            const [kV, iV] = await Promise.all([(0, RV.getBillingClient)().getSubscriptions(), null === VV ? [] : (0, jV.i)(VV.placementId)]), lV = void 0 === (null === VV || void 0 === VV ? void 0 : VV.renewalPlacementIdOf) ? void 0 : eV(kV, VV.entitlementId), fV = void 0 === lV ? null : null !== (GV = null === VV || void 0 === VV || null === (FV = VV.renewalPlacementIdOf) || void 0 === FV ? void 0 : FV.call(VV, gV(lV[1]))) && void 0 !== GV ? GV : null;
            return [kV, null === fV ? iV : await (0, jV.i)(fV)]
          })(OV.current).then((GV => {
            let [FV, kV] = GV;
            VV || (qV({
              for: iV,
              answer: FV,
              packages: kV
            }), TV(!1))
          }), (GV => {
            console.error("Billing: loading the player's subscriptions failed:", GV), VV || TV(!0)
          }))
        };
        GV();
        const FV = yV.c.addRefetchListener("billing", GV);
        return () => {
          VV = !0, FV()
        }
      }), [wV, iV, oV, mV]);
      const CV = wV && null !== VV && null !== tV && tV.for === iV,
        UV = CV ? function(VV, GV, FV, kV) {
          var iV, KV;
          const yV = (0, LV.c)(VV.customerInfo, GV, kV),
            dV = null === yV ? void 0 : eV(VV, GV);
          if (null === yV || void 0 === dV) return null;
          const [MV, jV] = dV, RV = (0, IV.getBillingStore)(), YV = (0, IV.getBillingSurface)(), wV = gV(jV), oV = jV.store === RV && null !== (iV = FV.find((VV => VV.productId === wV))) && void 0 !== iV ? iV : null;
          return {
            key: MV,
            info: jV,
            actions: (0, XV.n)(null !== (KV = (0, fV.d)(VV.actions, MV)) && void 0 !== KV ? KV : lV.p, jV, YV),
            date: yV,
            pkg: oV,
            storePage: (0, XV.h)(jV, YV)
          }
        }(tV.answer, VV.entitlementId, tV.packages, Date.now()) : null;
      const JV = wV && null !== VV && AV;
      return {
        subscription: UV,
        loaded: CV,
        loading: wV && null !== VV && !CV && !JV,
        loadFailed: JV,
        busy: cV,
        errorKey: aV,
        change: async function(VV, GV) {
          if (null === UV || cV || (0, MV.e)(iV)) return !1;
          if (void 0 !== GV && !await GV()) return !1;
          pV(!0), BV(null);
          try {
            const GV = await
            function(VV, GV) {
              const FV = (0, RV.getBillingClient)();
              switch (GV) {
                case "cancel":
                  return FV.cancelSubscription(VV);
                case "resume":
                  return FV.resumeSubscription(VV);
                default:
                  return FV.changeSubscriptionAtRenewal(VV, GV.changeAtRenewalTo)
              }
            }(UV.key, VV);
            return qV((VV => null === VV ? null : {
              ...VV,
              for: iV,
              answer: GV
            })), (0, dV.f)(), !1
          } catch (FV) {
            return (0, MV.i)(FV, BV), !0
          } finally {
            pV(!1)
          }
        },
        openManagePage: async function() {
          if (null !== UV && !cV && !(0, MV.e)(iV)) {
            pV(!0), BV(null);
            try {
              await (0, MV.h)(UV.key)
            } catch (VV) {
              (0, MV.i)(VV, BV)
            } finally {
              pV(!1)
            }
          }
        },
        reload: function() {
          TV(!1), DV((VV => VV + 1))
        }
      }
    }
  },
  10071: (VV, GV, FV) => {
    function kV(VV, GV) {
      let FV = function(VV) {
        let GV = 0;
        for (const {
            cores: FV
          }
          of VV) GV += FV;
        return GV
      }(VV);
      const kV = [],
        iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
      for (const lV of iV) {
        if (FV <= GV) break;
        kV.push(lV), FV -= lV.cores
      }
      return kV
    }
    FV.d(GV, {
      d: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);