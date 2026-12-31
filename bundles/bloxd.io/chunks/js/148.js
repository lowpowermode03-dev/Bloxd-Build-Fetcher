export const id = 148;
export const ids = [148];
export const modules = {
  10920: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => CU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(2894),
      HU = aU(144),
      sU = aU(2105),
      hU = aU(10871),
      DU = aU(1609),
      vU = aU(1897),
      AU = aU(2071),
      nU = aU(8768),
      MU = aU(2018),
      KU = aU(10922),
      VU = aU(1455);
    async function bU(UU, pU, aU) {
      return !0 === await vU.NotificationProvider.showPromptPopup({
        title: null === pU ? "memberCores:endTitle" : "memberCores:endTitleInGame",
        subtitle: "memberCores:endSubtitle",
        textOpts: {
          title: {
            membership: UU,
            game: pU
          },
          subtitle: {
            cores: aU
          },
          cancelText: {
            membership: UU
          }
        },
        confirmText: "memberCores:end",
        confirmTooltip: "",
        cancelText: "memberCores:keep",
        cancelTooltip: "",
        tone: "destructive",
        unlockPointerKey: "memberCoreEnd"
      }).getResult()
    }
    const CU = (0, XU.memo)((function(UU) {
      var pU;
      let {
        delegation: aU,
        endsAt: EU,
        compact: vU = !1
      } = UU;
      const {
        t: CU,
        selectedLanguage: rU
      } = (0, DU.J)(), [TU, fU] = (0, XU.useState)(!1), [WU, qU] = (0, XU.useState)(null), {
        delegationId: lU,
        game: RU,
        membershipName: FU,
        cores: PU,
        lockedUntil: IU,
        unlocked: ZU
      } = aU, xU = null !== (pU = null === RU || void 0 === RU ? void 0 : RU.name) && void 0 !== pU ? pU : CU("memberCores:unavailableGame"), zU = (0, dU.O)(PU), BU = ZU || Date.now() >= IU, uU = UU => CU("memberCores:lockedUntil", {
        date: (0, KU.c)(rU.code, "memberCores:lockedUntil", UU)
      });
      let YU = null;
      null !== EU ? YU = CU("memberCores:endsOn", {
        date: (0, KU.c)(rU.code, "memberCores:endsOn", EU)
      }) : BU || (YU = uU(IU));
      const NU = async () => {
        var UU;
        if (await bU(FU, null !== (UU = null === RU || void 0 === RU ? void 0 : RU.name) && void 0 !== UU ? UU : null, zU)) {
          fU(!0), qU(null);
          try {
            const UU = await hU.e.end(lU);
            "locked" === UU.outcome && qU(uU(UU.lockedUntil))
          } catch (pU) {
            console.error("MemberCores: ending a delegation failed:", pU), qU(CU("memberCores:endFailed"))
          } finally {
            fU(!1)
          }
        }
      };
      return (0, VU.jsxs)("div", {
        className: cU()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: vU
        }),
        children: [!vU && null !== RU && (0, VU.jsx)(AU.LinkPreserveSearch, {
          "aria-label": RU.name,
          to: (0, sU.A)((0, HU.w)(RU.schematicId), null === RU.urlId ? null : {
            urlId: RU.urlId,
            name: RU.name
          }),
          children: (0, VU.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, VU.jsx)(nU.c, {
              game: RU
            })
          })
        }), !vU && null === RU && (0, VU.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, VU.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, VU.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: FU
          }), (0, VU.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: xU
          }), (0, VU.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === YU ? zU : `${zU} \xb7 ${YU}`
          }), null !== WU && (0, VU.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: WU
          })]
        }), (0, VU.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [BU && (0, VU.jsx)(MU.K, {
            className: "MemberCoreDelegationButton",
            loading: TU,
            padDestructive: !0,
            onClick: () => {
              NU()
            },
            children: CU("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10940: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => CU,
      e: () => TU,
      i: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(2894),
      HU = aU(6017),
      sU = aU(10880),
      hU = aU(1609),
      DU = aU(5941),
      vU = aU(5962),
      AU = aU(5038),
      nU = aU(6240),
      MU = aU(2018),
      KU = aU(6247),
      VU = aU(1455);

    function bU(UU, pU) {
      var aU, EU, cU;
      let XU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === UU ? null : null !== (aU = null !== (EU = null !== (cU = UU.find((UU => UU.cores === pU))) && void 0 !== cU ? cU : (0, sU.w)(UU, XU)) && void 0 !== EU ? EU : UU.at(-1)) && void 0 !== aU ? aU : null
    }

    function CU(UU) {
      var pU;
      let {
        plans: aU,
        loadingLevels: EU = dU.G,
        actionLabel: cU,
        busy: sU,
        paymentPending: AU = !1,
        notice: CU,
        closed: TU = !1,
        analyticsClick: fU,
        quiet: WU = !1,
        startOnCores: qU = 0,
        mM: lU,
        onChoose: RU
      } = UU;
      const {
        t: FU
      } = (0, hU.J)(), PU = WU ? MU.c : MU.j, [IU, ZU] = (0, XU.useState)(null), xU = void 0 === lU ? IU : lU.cores, zU = bU(aU, xU, qU), BU = null === zU ? "\u2026" : (0, HU.c)(FU, zU.pkg, "short"), uU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.map((UU => ({
        cores: UU.cores,
        pkg: UU.pkg
      })))) && void 0 !== pU ? pU : EU.map((UU => ({
        cores: UU,
        pkg: null
      })));
      return (0, VU.jsxs)(VU.Fragment, {
        children: [(0, VU.jsx)("div", {
          className: "MemberCorePlans",
          children: uU.map((UU => {
            let {
              cores: pU,
              pkg: EU
            } = UU;
            return (0, VU.jsx)(rU, {
              cores: pU,
              pkg: EU,
              picked: !TU && pU === (null === zU || void 0 === zU ? void 0 : zU.cores),
              off: TU,
              disabled: null === aU || sU || AU || TU,
              onPick: void 0 === lU ? ZU : lU.set
            }, pU)
          }))
        }), (0, VU.jsx)(PU, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === zU || AU || TU,
          loading: sU,
          onClick: () => {
            const UU = zU;
            ZU(UU.cores), RU(UU)
          },
          analyticsClick: fU,
          children: (0, VU.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, VU.jsx)("span", {
              children: (0, VU.jsx)(KU.b, {
                label: cU(BU),
                price: null === zU ? BU : (0, DU.f)(zU.pkg)
              })
            }), (0, VU.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: FU("payments:recurring")
            })]
          })
        }), (0, VU.jsx)(vU.c, {
          notice: CU,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === CU || void 0 === CU ? void 0 : CU.offersRestore) && (0, VU.jsx)(nU.d, {})]
      })
    }
    const rU = (0, XU.memo)((function(UU) {
      let {
        cores: pU,
        pkg: aU,
        picked: EU,
        off: XU,
        disabled: sU,
        onPick: vU
      } = UU;
      const {
        t: nU
      } = (0, hU.J)(), MU = null === aU ? null : {
        price: (0, DU.f)(aU),
        label: (0, HU.c)(nU, aU, "short")
      };
      return (0, VU.jsxs)("button", {
        type: "button",
        className: cU()("MemberCorePlan", {
          Selected: EU,
          Off: XU
        }),
        "aria-pressed": EU,
        "aria-label": null === MU ? (0, dU.O)(pU) : `${(0,dU.O)(pU)}, ${MU.label}`,
        disabled: sU,
        onClick: () => {
          vU(pU)
        },
        children: [(0, VU.jsx)(AU.c, {
          amount: pU,
          className: "MemberCorePlanCount"
        }), (0, VU.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === MU && "\u2026", null !== MU && (0, VU.jsx)(KU.b, {
            ...MU
          })]
        })]
      })
    }));

    function TU(UU) {
      let {
        retry: pU
      } = UU;
      return (0, VU.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, VU.jsx)(vU.g, {
          messageKey: "memberCores:plansLoadFailed",
          retry: pU,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10945: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU
    });
    var EU = aU(2865),
      cU = aU(10880),
      XU = aU(5782),
      dU = aU(5869),
      HU = aU(10887),
      sU = aU(1609),
      hU = aU(10940),
      DU = aU(1455);

    function vU(UU) {
      let {
        upgrading: pU,
        quiet: aU = !1,
        mM: vU,
        startOnCores: AU = 0,
        saysWhyClosed: nU = !0
      } = UU;
      const {
        t: MU
      } = (0, sU.J)(), {
        plans: KU,
        loadFailed: VU,
        retry: bU,
        purchaseUnderWay: CU,
        subscribeHeld: rU,
        notice: TU,
        changePlan: fU
      } = (0, HU.b)(dU.c), WU = null === KU ? null : (0, cU.i)(KU, pU.levels), qU = pU.subscription.actions.planChangedToday;
      return VU ? (0, DU.jsx)(hU.e, {
        retry: bU
      }) : 0 === (null === WU || void 0 === WU ? void 0 : WU.length) ? null : (0, DU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, DU.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: MU("memberCores:biggerPlans")
        }), (0, DU.jsx)("div", {
          className: "MemberCoresNote",
          children: MU((lU = (0, EU.getBillingStore)(), "googlePlay" === lU ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === lU ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, DU.jsx)(hU.d, {
          plans: WU,
          loadingLevels: pU.levels,
          quiet: aU,
          mM: vU,
          startOnCores: !0 === (null === WU || void 0 === WU ? void 0 : WU.some((UU => UU.cores >= AU))) ? AU : 0,
          actionLabel: UU => MU("payments:upgrade", {
            price: UU
          }),
          busy: CU,
          paymentPending: rU,
          notice: null !== TU && void 0 !== TU ? TU : qU && nU ? {
            kind: "info",
            key: XU.g
          } : null,
          closed: qU,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: UU => {
            fU(pU, UU, "memberCores").then((UU => {
              "failed" === (null === UU || void 0 === UU ? void 0 : UU.kind) && UU.errorKey === XU.d && pU.reload()
            }))
          }
        })]
      });
      var lU
    }
  },
  10931: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(1609),
      cU = aU(5038),
      XU = aU(1455);

    function dU(UU) {
      let {
        mine: pU,
        amountClassName: aU
      } = UU;
      const {
        t: dU
      } = (0, EU.J)();
      return (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsx)(cU.c, {
          amount: pU.freeCores,
          className: aU
        }), dU(1 === pU.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(pU.ownedCores)
        })]
      })
    }
  },
  10895: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU
    });
    var EU = aU(2894),
      cU = aU(2865),
      XU = aU(1609),
      dU = aU(6052),
      HU = aU(1455);
    const sU = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      hU = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function DU(UU) {
      let {
        subscription: pU
      } = UU;
      if ("googlePlay" !== (0, cU.getBillingStore)() || null === pU || 0 === pU.actions.changeTo.length || !(0, cU.storeChangesPlansHere)()) return hU;
      const aU = (0, EU.Q)(pU.info.productId) === EU.G[0];
      return {
        ...hU,
        googlePlay: aU ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function vU(UU) {
      let {
        management: pU,
        backsMemberships: aU
      } = UU;
      const {
        t: EU
      } = (0, XU.J)();
      return (0, HU.jsx)(dU.f, {
        management: pU,
        name: EU("memberCores:planName"),
        cancelSubtitleKeys: aU ? sU : void 0,
        storePageKeys: DU(pU)
      })
    }
  },
  10922: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(1609);

    function cU(UU) {
      return 6e4 * Math.ceil(UU / 6e4)
    }

    function XU(UU, pU, aU) {
      return (0, EU.g)(UU, pU, cU(aU), {
        month: "short",
        day: "numeric"
      })
    }
  },
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10902: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(144),
      HU = aU(2105),
      sU = aU(2038),
      hU = aU(2071),
      DU = aU(8768),
      vU = aU(5897),
      AU = aU(1455);
    const nU = (0, XU.memo)((function(UU) {
      let {
        entry: {
          game: pU
        },
        lit: aU,
        analyticsValue: EU,
        onClick: nU
      } = UU;
      const {
        schematicId: MU,
        name: KU
      } = pU, VU = (0, XU.useRef)(null), bU = (0, vU.g)(VU);
      return (0, AU.jsx)("li", {
        ref: VU,
        className: cU()("MemberCoresGameTile", {
          MemberCoresGameTileLit: aU
        }),
        children: (0, AU.jsxs)(hU.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, HU.A)((0, dU.w)(MU), pU),
          showPress: !0,
          title: KU,
          ...(0, sU.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: EU
          }),
          onClick: nU,
          children: [(0, AU.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, AU.jsx)(DU.c, {
              game: pU,
              defer: !bU
            })
          }), (0, AU.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: KU
          })]
        })
      })
    }));

    function MU(UU) {
      let {
        games: pU,
        layout: aU,
        joinable: EU,
        analyticsValue: XU,
        onClick: dU
      } = UU;
      return (0, AU.jsx)("ul", {
        className: cU()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === aU,
          MemberCoresGameTilesFew: "card" === aU && pU.length <= 3
        }),
        children: pU.map((UU => {
          var pU;
          return (0, AU.jsx)(nU, {
            entry: UU,
            lit: null !== (pU = null === EU || void 0 === EU ? void 0 : EU(UU)) && void 0 !== pU && pU,
            analyticsValue: XU,
            onClick: dU
          }, UU.game.schematicId)
        }))
      })
    }
  },
  10914: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      e: () => CU,
      g: () => bU
    });
    var EU = aU(76),
      cU = aU(2894),
      XU = aU(2865),
      dU = aU(10871),
      HU = aU(10880),
      sU = aU(5660),
      hU = aU(2056),
      DU = aU(1484),
      vU = aU(2891);

    function AU(UU, pU) {
      const [aU] = pU;
      if (void 0 === aU) return null;
      return {
        games: UU,
        levels: pU.map((UU => {
          let {
            cores: pU
          } = UU;
          return pU
        })),
        smallestPlan: aU.pkg
      }
    }

    function nU(UU, pU) {
      var aU;
      const EU = null !== (aU = UU.settledGames) && void 0 !== aU ? aU : null;
      if (null === EU) return null;
      if (!pU) return UU.gamesOnly ??= {
        games: EU,
        plans: []
      }, UU.gamesOnly;
      const cU = UU.settledPlans;
      return void 0 === cU ? null : (UU.withPlans ??= {
        games: EU,
        plans: cU
      }, UU.withPlans)
    }
    const MU = new class {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = UU, this.fetchPlans = pU, this.now = aU, this.current = null
      }
      peek(UU) {
        const pU = this.fresh();
        return null === pU ? null : nU(pU, UU)
      }
      async load(UU) {
        var pU;
        const aU = null !== (pU = this.fresh()) && void 0 !== pU ? pU : this.start();
        return UU && (aU.plans ??= this.fetchPlans().then((UU => (aU.settledPlans = UU, UU)))), await Promise.all([aU.games, UU ? aU.plans : null]), nU(aU, UU)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const UU = {
          staleAt: this.now() + vU.b,
          games: this.fetchGames().then((pU => {
            let {
              games: aU
            } = pU;
            return UU.settledGames = aU, aU
          }), (pU => (console.error("MemberCores: loading the games to spend MemberCores in failed:", pU), UU.settledGames = null, UU.staleAt = this.now() + 6e4, null)))
        };
        return this.current = UU, UU
      }
    }((async () => await hU.e.makeSocialApiRequest("/social/membercore-games", await DU.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, HU.m)(await (0, sU.g)(cU.U))));

    function KU() {
      if (!(0, XU.memberCorePlansSold)()) return;
      MU.load(!0);
      const {
        data: UU,
        failed: pU
      } = dU.e.getState();
      null !== UU || pU || dU.e.refreshUnlessFetching()
    }

    function VU(UU, pU) {
      const [aU, cU] = (0, EU.useState)((() => UU ? MU.peek(pU) : null));
      return (0, EU.useEffect)((() => {
        if (!UU) return;
        let aU = !1;
        return MU.load(pU).then((UU => {
          aU || cU(UU)
        })), () => {
          aU = !0
        }
      }), [UU, pU]), UU ? aU : null
    }

    function bU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const pU = (0, XU.useMemberCorePlansSold)(),
        aU = VU(UU && pU, !0);
      return (0, EU.useMemo)((() => null === aU ? null : AU(aU.games, aU.plans)), [aU])
    }

    function CU() {
      var UU, pU;
      return null !== (UU = null === (pU = VU(!0, !1)) || void 0 === pU ? void 0 : pU.games) && void 0 !== UU ? UU : null
    }
  },
  10871: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      g: () => AU,
      k: () => vU
    });
    var EU = aU(76),
      cU = aU(3436),
      XU = aU(2056),
      dU = aU(2243),
      HU = aU(1482),
      sU = aU(1484);
    class hU extends cU.b {
      constructor() {
        super("MemberCore delegations", ((UU, pU) => XU.e.makeSocialApiRequest("/social/membercores/mine", UU, {}, {
          retries: pU ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(dU.e, "memberships")
      }
      async end(UU) {
        const pU = {
            delegationId: UU
          },
          aU = await this.send("/social/membercores/end", pU);
        return "ended" === aU.outcome && this.refresh(), aU
      }
      async endLockNow(UU) {
        const pU = {
          delegationId: UU
        };
        await this.send("/social/membercores/end-lock-now", pU), this.refresh()
      }
      async send(UU, pU) {
        return await XU.e.makeSocialApiRequest(UU, await sU.userContextManager.getCurrentUserContext(), pU, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const DU = new hU;

    function vU() {
      const {
        userContext: UU
      } = (0, HU.d)();
      (0, EU.useEffect)((() => DU.refetchWhileShown()), []);
      const pU = (0, cU.f)(DU, !0);
      return pU.accountId === UU.whamm ? pU : {
        ...pU,
        data: null
      }
    }

    function AU(UU, pU) {
      return null !== UU && 0 === UU.ownedCores && pU.loaded && null === pU.subscription
    }
  },
  10880: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      i: () => hU,
      m: () => dU,
      p: () => DU,
      s: () => HU,
      w: () => XU
    });
    var EU = aU(2894),
      cU = aU(10882);

    function XU(UU, pU) {
      var aU;
      return null !== (aU = UU.find((UU => UU.cores >= pU))) && void 0 !== aU ? aU : null
    }

    function dU(UU) {
      return UU.flatMap((UU => {
        const pU = (0, EU.Q)(UU.productId);
        return null === pU ? (console.warn(`Billing: the MemberCores placement sells ${UU.productId}, which is no MemberCore plan`), []) : [{
          cores: pU,
          pkg: UU
        }]
      })).sort(((UU, pU) => UU.cores - pU.cores))
    }
    const HU = {
      entitlementId: EU.K,
      placementId: EU.U
    };

    function sU(UU) {
      return UU.flatMap((UU => {
        const pU = (0, EU.Q)(UU);
        return null === pU ? (console.warn(`Billing: a MemberCore subscription can change to ${UU}, which is no MemberCore plan`), []) : [pU]
      }))
    }

    function hU(UU, pU) {
      return UU.filter((UU => pU.includes(UU.cores)))
    }

    function DU(UU, pU, aU) {
      if (null === UU) return new Map;
      let EU = [];
      return UU.date.renews ? null !== pU && (EU = (0, cU.e)(aU, pU)) : EU = aU, new Map(EU.map((pU => {
        let {
          delegationId: aU
        } = pU;
        return [aU, UU.date.at]
      })))
    }
  },
  10887: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU,
      e: () => nU,
      i: () => AU
    });
    var EU = aU(76),
      cU = aU(2894),
      XU = aU(6010),
      dU = aU(2865),
      HU = aU(10871),
      sU = aU(10880),
      hU = aU(6235);

    function DU(UU) {
      return null !== UU && UU.info.store === (0, dU.getBillingStore)()
    }

    function vU(UU) {
      return (0, EU.useMemo)((() => null === UU ? [] : (0, sU.e)(UU)), [UU])
    }

    function AU(UU) {
      let {
        subscription: pU,
        reload: aU
      } = UU;
      const EU = vU(DU(pU) && (0, dU.storeChangesPlansHere)() ? pU.actions.changeTo : null);
      return null === pU || 0 === EU.length ? null : {
        subscription: pU,
        levels: EU,
        reload: aU
      }
    }

    function nU(UU) {
      let {
        subscription: pU
      } = UU;
      const aU = DU(pU),
        EU = vU(aU ? pU.actions.changeAtRenewalTo : null),
        XU = aU ? pU.info.pendingProductId : null,
        dU = null === XU ? null : (0, cU.Q)(XU);
      return null === pU || 0 === EU.length && null === dU ? null : {
        subscription: pU,
        levels: EU,
        movingTo: dU
      }
    }
    const MU = {
      placementId: cU.U,
      plan: {
        item: cU.U
      },
      loadPreview: null
    };

    function KU(UU) {
      let {
        inPopup: pU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aU = (0, dU.useMemberCorePlansSold)(),
        {
          offer: DU,
          purchaseUnderWay: vU,
          notice: AU,
          subscribeHeld: nU,
          mountedRef: KU,
          checkOut: VU,
          retry: bU
        } = (0, hU.g)(MU, UU),
        [CU, rU] = (0, EU.useState)(!1);
      let TU = null;
      async function fU(UU) {
        if (!(0, XU.e)() || pU) return !0;
        rU(!0);
        const aU = await (0, XU.i)((0, cU.O)(UU.cores), UU.pkg);
        return KU.current && rU(!1), aU && KU.current
      }
      return aU && "unavailable" !== (null === DU || void 0 === DU ? void 0 : DU.kind) ? "loaded" === (null === DU || void 0 === DU ? void 0 : DU.kind) && (TU = (0, sU.m)(DU.packages)) : TU = [], {
        plans: TU,
        loadFailed: aU && "loadFailed" === (null === DU || void 0 === DU ? void 0 : DU.kind),
        retry: bU,
        purchaseUnderWay: vU || CU,
        subscribeHeld: nU,
        notice: AU,
        subscribePlan: async function(UU, pU) {
          if (!await fU(UU)) return null;
          const aU = await VU(UU.pkg, pU);
          return "completed" === (null === aU || void 0 === aU ? void 0 : aU.kind) && HU.e.refresh(), aU
        },
        changePlan: async function(UU, pU, aU) {
          if (!await fU(pU)) return null;
          const EU = await VU(pU.pkg, aU, UU.subscription.key);
          return "completed" === (null === EU || void 0 === EU ? void 0 : EU.kind) && (HU.e.refresh(), KU.current && UU.reload()), EU
        }
      }
    }
  },
  10889: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => bU,
      f: () => fU
    });
    var EU = aU(76),
      cU = aU(5699),
      XU = aU(5691),
      dU = aU(139),
      HU = aU(1482),
      sU = aU(2243),
      hU = aU(2865),
      DU = aU(5775),
      vU = aU(6046),
      AU = aU(6048),
      nU = aU(6022),
      MU = aU(5660),
      KU = aU(5676);

    function VU(UU, pU) {
      let {
        customerInfo: aU
      } = UU;
      const EU = (0, dU.c)(aU.entitlements, pU);
      if (void 0 !== EU) return Object.entries(aU.subscriptions).find((UU => {
        let [, pU] = UU;
        return pU.productId === EU.productId && pU.store === EU.store && !(0, cU.l)(pU.status)
      }))
    }

    function bU(UU) {
      var pU;
      return null !== (pU = UU.pendingProductId) && void 0 !== pU ? pU : UU.productId
    }

    function CU(UU, pU, aU, EU) {
      var cU, HU;
      const sU = (0, nU.c)(UU.customerInfo, pU, EU),
        DU = null === sU ? void 0 : VU(UU, pU);
      if (null === sU || void 0 === DU) return null;
      const [AU, MU] = DU, KU = (0, hU.getBillingStore)(), CU = (0, hU.getBillingSurface)(), rU = bU(MU), TU = MU.store === KU && null !== (cU = aU.find((UU => UU.productId === rU))) && void 0 !== cU ? cU : null;
      return {
        key: AU,
        info: MU,
        actions: (0, vU.l)(null !== (HU = (0, dU.c)(UU.actions, AU)) && void 0 !== HU ? HU : XU.r, MU, CU),
        date: sU,
        pkg: TU,
        storePage: (0, vU.g)(MU, CU)
      }
    }

    function rU(UU, pU) {
      const aU = (0, KU.getBillingClient)();
      switch (pU) {
        case "cancel":
          return aU.cancelSubscription(UU);
        case "resume":
          return aU.resumeSubscription(UU);
        default:
          return aU.changeSubscriptionAtRenewal(UU, pU.changeAtRenewalTo)
      }
    }
    async function TU(UU) {
      var pU, aU;
      const [EU, cU] = await Promise.all([(0, KU.getBillingClient)().getSubscriptions(), null === UU ? [] : (0, MU.g)(UU.placementId)]), XU = void 0 === (null === UU || void 0 === UU ? void 0 : UU.renewalPlacementIdOf) ? void 0 : VU(EU, UU.entitlementId), dU = void 0 === XU ? null : null !== (pU = null === UU || void 0 === UU || null === (aU = UU.renewalPlacementIdOf) || void 0 === aU ? void 0 : aU.call(UU, bU(XU[1]))) && void 0 !== pU ? pU : null;
      return [EU, null === dU ? cU : await (0, MU.g)(dU)]
    }

    function fU(UU, pU) {
      var aU;
      const {
        userContext: cU
      } = (0, HU.d)(), XU = (0, hU.usePurchasesAllowed)(), dU = pU && XU, vU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.placementId) && void 0 !== aU ? aU : null, nU = (0, EU.useRef)(UU);
      nU.current = UU;
      const [MU, KU] = (0, EU.useState)(null), [VU, bU] = (0, EU.useState)(!1), [fU, WU] = (0, EU.useState)(!1), [qU, lU] = (0, EU.useState)(null), [RU, FU] = (0, EU.useState)(0);
      (0, EU.useEffect)((() => {
        if (!dU) return;
        let UU = !1;
        const pU = () => {
          TU(nU.current).then((pU => {
            let [aU, EU] = pU;
            UU || (KU({
              for: cU,
              answer: aU,
              packages: EU
            }), bU(!1))
          }), (pU => {
            console.error("Billing: loading the player's subscriptions failed:", pU), UU || bU(!0)
          }))
        };
        pU();
        const aU = sU.e.addRefetchListener("billing", pU);
        return () => {
          UU = !0, aU()
        }
      }), [dU, cU, vU, RU]);
      const PU = dU && null !== UU && null !== MU && MU.for === cU,
        IU = PU ? CU(MU.answer, UU.entitlementId, MU.packages, Date.now()) : null;
      const ZU = dU && null !== UU && VU;
      return {
        subscription: IU,
        loaded: PU,
        loading: dU && null !== UU && !PU && !ZU,
        loadFailed: ZU,
        busy: fU,
        errorKey: qU,
        change: async function(UU, pU) {
          if (null === IU || fU || (0, AU.b)(cU)) return !1;
          if (void 0 !== pU && !await pU()) return !1;
          WU(!0), lU(null);
          try {
            const pU = await rU(IU.key, UU);
            return KU((UU => null === UU ? null : {
              ...UU,
              for: cU,
              answer: pU
            })), (0, DU.d)(), !1
          } catch (aU) {
            return (0, AU.g)(aU, lU), !0
          } finally {
            WU(!1)
          }
        },
        openManagePage: async function() {
          if (null !== IU && !fU && !(0, AU.b)(cU)) {
            WU(!0), lU(null);
            try {
              await (0, AU.d)(IU.key)
            } catch (UU) {
              (0, AU.g)(UU, lU)
            } finally {
              WU(!1)
            }
          }
        },
        reload: function() {
          bU(!1), FU((UU => UU + 1))
        }
      }
    }
  },
  10882: (UU, pU, aU) => {
    function EU(UU) {
      let pU = 0;
      for (const {
          cores: aU
        }
        of UU) pU += aU;
      return pU
    }

    function cU(UU, pU) {
      let aU = EU(UU);
      const cU = [],
        XU = [...UU].sort(((UU, pU) => pU.startedAt - UU.startedAt));
      for (const EU of XU) {
        if (aU <= pU) break;
        cU.push(EU), aU -= EU.cores
      }
      return cU
    }
    aU.d(pU, {
      e: () => cU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);