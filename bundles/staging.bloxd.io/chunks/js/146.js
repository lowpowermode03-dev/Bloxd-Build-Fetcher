export const id = 146;
export const ids = [146];
export const modules = {
  9996: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(2753),
      pF = yF(713),
      uF = yF(2045),
      HF = yF(9951),
      NF = yF(1469),
      rF = yF(1789),
      AF = yF(2001),
      CF = yF(7892),
      JF = yF(1936),
      GF = yF(10004),
      eF = yF(1343);
    const bF = (0, UF.memo)((function(FF) {
      var LF;
      let {
        delegation: yF,
        endsAt: EF,
        compact: bF = !1
      } = FF;
      const {
        t: vF,
        selectedLanguage: QF
      } = (0, NF.H)(), [MF, wF] = (0, UF.useState)(!1), [aF, RF] = (0, UF.useState)(null), {
        delegationId: qF,
        game: gF,
        membershipName: fF,
        cores: tF,
        lockedUntil: XF,
        unlocked: kF
      } = yF, PF = null !== (LF = null === gF || void 0 === gF ? void 0 : gF.name) && void 0 !== LF ? LF : vF("memberCores:unavailableGame"), nF = (0, ZF.I)(tF), IF = kF || Date.now() >= XF, DF = FF => vF("memberCores:lockedUntil", {
        date: (0, GF.c)(QF.code, "memberCores:lockedUntil", FF)
      });
      let WF = null;
      null !== EF ? WF = vF("memberCores:endsOn", {
        date: (0, GF.c)(QF.code, "memberCores:endsOn", EF)
      }) : IF || (WF = DF(XF));
      const KF = async () => {
        var FF;
        if (await async function(FF, LF, yF) {
            return !0 === await rF.NotificationProvider.showPromptPopup({
              title: null === LF ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: FF,
                  game: LF
                },
                subtitle: {
                  cores: yF
                },
                cancelText: {
                  membership: FF
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(fF, null !== (FF = null === gF || void 0 === gF ? void 0 : gF.name) && void 0 !== FF ? FF : null, nF)) {
          wF(!0), RF(null);
          try {
            const FF = await HF.c.end(qF);
            "locked" === FF.outcome && RF(DF(FF.lockedUntil))
          } catch (LF) {
            console.error("MemberCores: ending a delegation failed:", LF), RF(vF("memberCores:endFailed"))
          } finally {
            wF(!1)
          }
        }
      };
      return (0, eF.jsxs)("div", {
        className: VF()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: bF
        }),
        children: [!bF && null !== gF && (0, eF.jsx)(AF.LinkPreserveSearch, {
          "aria-label": gF.name,
          to: (0, uF.y)((0, pF.s)(gF.schematicId), null === gF.urlId ? null : {
            urlId: gF.urlId,
            name: gF.name
          }),
          children: (0, eF.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, eF.jsx)(CF.c, {
              game: gF
            })
          })
        }), !bF && null === gF && (0, eF.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, eF.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, eF.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: fF
          }), (0, eF.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: PF
          }), (0, eF.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === WF ? nF : `${nF} \xb7 ${WF}`
          }), null !== aF && (0, eF.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: aF
          })]
        }), (0, eF.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [IF && (0, eF.jsx)(JF.I, {
            className: "MemberCoreDelegationButton",
            loading: MF,
            padDestructive: !0,
            onClick: () => {
              KF()
            },
            children: vF("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10021: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => vF,
      f: () => MF,
      g: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(2753),
      pF = yF(5062),
      uF = yF(9953),
      HF = yF(1469),
      NF = yF(4978),
      rF = yF(4999),
      AF = yF(4183),
      CF = yF(5312),
      JF = yF(1936),
      GF = yF(5317),
      eF = yF(1343);

    function bF(FF, LF) {
      var yF, EF, VF;
      let UF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === FF ? null : null !== (yF = null !== (EF = null !== (VF = FF.find((FF => FF.cores === LF))) && void 0 !== VF ? VF : (0, uF.k)(FF, UF)) && void 0 !== EF ? EF : FF.at(-1)) && void 0 !== yF ? yF : null
    }

    function vF(FF) {
      var LF;
      let {
        plans: yF,
        loadingLevels: EF = ZF.C,
        actionLabel: VF,
        busy: uF,
        paymentPending: AF = !1,
        notice: vF,
        closed: MF = !1,
        analyticsClick: wF,
        quiet: aF = !1,
        startOnCores: RF = 0,
        EJ: qF,
        onChoose: gF
      } = FF;
      const {
        t: fF
      } = (0, HF.H)(), tF = aF ? JF.d : JF.i, [XF, kF] = (0, UF.useState)(null), PF = void 0 === qF ? XF : qF.cores, nF = bF(yF, PF, RF), IF = null === nF ? "\u2026" : (0, pF.f)(fF, nF.pkg, "short"), DF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.map((FF => ({
        cores: FF.cores,
        pkg: FF.pkg
      })))) && void 0 !== LF ? LF : EF.map((FF => ({
        cores: FF,
        pkg: null
      })));
      return (0, eF.jsxs)(eF.Fragment, {
        children: [(0, eF.jsx)("div", {
          className: "MemberCorePlans",
          children: DF.map((FF => {
            let {
              cores: LF,
              pkg: EF
            } = FF;
            return (0, eF.jsx)(QF, {
              cores: LF,
              pkg: EF,
              picked: !MF && LF === (null === nF || void 0 === nF ? void 0 : nF.cores),
              off: MF,
              disabled: null === yF || uF || AF || MF,
              onPick: void 0 === qF ? kF : qF.set
            }, LF)
          }))
        }), (0, eF.jsx)(tF, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === nF || AF || MF,
          loading: uF,
          onClick: () => {
            const FF = nF;
            kF(FF.cores), gF(FF)
          },
          analyticsClick: wF,
          children: (0, eF.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, eF.jsx)("span", {
              children: (0, eF.jsx)(GF.b, {
                label: VF(IF),
                price: null === nF ? IF : (0, NF.g)(nF.pkg)
              })
            }), (0, eF.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: fF("payments:recurring")
            })]
          })
        }), (0, eF.jsx)(rF.e, {
          notice: vF,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === vF || void 0 === vF ? void 0 : vF.offersRestore) && (0, eF.jsx)(CF.c, {})]
      })
    }
    const QF = (0, UF.memo)((function(FF) {
      let {
        cores: LF,
        pkg: yF,
        picked: EF,
        off: UF,
        disabled: uF,
        onPick: rF
      } = FF;
      const {
        t: CF
      } = (0, HF.H)(), JF = null === yF ? null : {
        price: (0, NF.g)(yF),
        label: (0, pF.f)(CF, yF, "short")
      };
      return (0, eF.jsxs)("button", {
        type: "button",
        className: VF()("MemberCorePlan", {
          Selected: EF,
          Off: UF
        }),
        "aria-pressed": EF,
        "aria-label": null === JF ? (0, ZF.I)(LF) : `${(0,ZF.I)(LF)}, ${JF.label}`,
        disabled: uF,
        onClick: () => {
          rF(LF)
        },
        children: [(0, eF.jsx)(AF.e, {
          amount: LF,
          className: "MemberCorePlanCount"
        }), (0, eF.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === JF && "\u2026", null !== JF && (0, eF.jsx)(GF.b, {
            ...JF
          })]
        })]
      })
    }));

    function MF(FF) {
      let {
        retry: LF
      } = FF;
      return (0, eF.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, eF.jsx)(rF.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: LF,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10037: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF
    });
    var EF = yF(9953),
      VF = yF(4788),
      UF = yF(4877),
      ZF = yF(9964),
      pF = yF(1469),
      uF = yF(10021),
      HF = yF(1343);

    function NF(FF) {
      let {
        upgrading: LF,
        quiet: yF = !1,
        EJ: NF,
        startOnCores: rF = 0,
        saysWhyClosed: AF = !0
      } = FF;
      const {
        t: CF
      } = (0, pF.H)(), {
        plans: JF,
        loadFailed: GF,
        retry: eF,
        purchaseUnderWay: bF,
        subscribeHeld: vF,
        notice: QF,
        changePlan: MF
      } = (0, ZF.c)(UF.e), wF = null === JF ? null : (0, EF.c)(JF, LF.levels), aF = LF.subscription.actions.planChangedToday;
      return GF ? (0, HF.jsx)(uF.f, {
        retry: eF
      }) : 0 === (null === wF || void 0 === wF ? void 0 : wF.length) ? null : (0, HF.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, HF.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: CF("memberCores:biggerPlans")
        }), (0, HF.jsx)("div", {
          className: "MemberCoresNote",
          children: CF("memberCores:upgradeStartsToday")
        }), (0, HF.jsx)(uF.e, {
          plans: wF,
          loadingLevels: LF.levels,
          quiet: yF,
          EJ: NF,
          startOnCores: !0 === (null === wF || void 0 === wF ? void 0 : wF.some((FF => FF.cores >= rF))) ? rF : 0,
          actionLabel: FF => CF("payments:upgrade", {
            price: FF
          }),
          busy: bF,
          paymentPending: vF,
          notice: null !== QF && void 0 !== QF ? QF : aF && AF ? {
            kind: "info",
            key: VF.i
          } : null,
          closed: aF,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: FF => {
            MF(LF, FF, "memberCores").then((FF => {
              "failed" === (null === FF || void 0 === FF ? void 0 : FF.kind) && FF.errorKey === VF.f && LF.reload()
            }))
          }
        })]
      })
    }
  },
  10013: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(1469),
      VF = yF(4183),
      UF = yF(1343);

    function ZF(FF) {
      let {
        mine: LF,
        amountClassName: yF
      } = FF;
      const {
        t: ZF
      } = (0, EF.H)();
      return (0, UF.jsxs)(UF.Fragment, {
        children: [(0, UF.jsx)(VF.e, {
          amount: LF.freeCores,
          className: yF
        }), ZF(1 === LF.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(LF.ownedCores)
        })]
      })
    }
  },
  9974: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF
    });
    var EF = yF(1469),
      VF = yF(5092),
      UF = yF(1343);
    const ZF = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      pF = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function uF(FF) {
      let {
        management: LF,
        backsMemberships: yF
      } = FF;
      const {
        t: uF
      } = (0, EF.H)();
      return (0, UF.jsx)(VF.f, {
        management: LF,
        name: uF("memberCores:planName"),
        cancelSubtitleKeys: yF ? ZF : void 0,
        storePageKeys: pF
      })
    }
  },
  10004: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(1469);

    function VF(FF, LF, yF) {
      return (0, EF.f)(FF, LF, function(FF) {
        return 6e4 * Math.ceil(FF / 6e4)
      }(yF), {
        month: "short",
        day: "numeric"
      })
    }
  },
  7892: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1945),
      pF = yF(5181),
      uF = yF(784),
      HF = yF(5126),
      NF = yF(6500),
      rF = yF(1343);

    function AF(FF) {
      let {
        game: LF
      } = FF;
      const yF = (0, uF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        EF = (0, HF.e)(LF, yF),
        AF = (0, pF.e)(EF),
        CF = void 0 !== AF.blurhash;
      return (0, rF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AF.isLoading && !CF && (0, rF.jsx)(ZF.c, {
          loaderType: "Secondary"
        }), !AF.failed && (null !== AF.src || CF) && (0, rF.jsx)("div", {
          className: VF()("SchematicImage", NF.g, {
            SchematicImageFadeIn: AF.fadeIn && !CF
          }),
          style: (0, NF.e)(AF),
          children: (0, rF.jsx)(NF.d, {
            image: AF
          })
        }), AF.failed && (0, rF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rF.jsx)(UF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9980: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(2753),
      pF = yF(713),
      uF = yF(2045),
      HF = yF(1965),
      NF = yF(1469),
      rF = yF(4183),
      AF = yF(2001),
      CF = yF(7892),
      JF = yF(1343);
    const GF = (0, UF.memo)((function(FF) {
      let {
        entry: {
          game: LF,
          fewestCores: yF
        },
        lit: EF,
        analyticsValue: UF,
        onClick: GF
      } = FF;
      const {
        t: eF
      } = (0, NF.H)(), {
        schematicId: bF,
        name: vF
      } = LF, QF = eF("memberCores:gameFrom", {
        cores: (0, ZF.I)(yF)
      });
      return (0, JF.jsx)("li", {
        className: VF()("MemberCoresGameTile", {
          MemberCoresGameTileLit: EF
        }),
        children: (0, JF.jsxs)(AF.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, uF.y)((0, pF.s)(bF), LF),
          showPress: !0,
          title: vF,
          ...(0, HF.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: UF
          }),
          onClick: GF,
          children: [(0, JF.jsxs)("span", {
            className: "MemberCoresGameTileImage",
            children: [(0, JF.jsx)(CF.c, {
              game: LF
            }), (0, JF.jsx)("span", {
              className: "MemberCoresGameTileCores",
              "aria-hidden": !0,
              children: (0, JF.jsx)(rF.e, {
                amount: yF
              })
            })]
          }), (0, JF.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: vF
          }), (0, JF.jsx)("span", {
            className: "VisuallyHidden",
            children: QF
          })]
        })
      })
    }));

    function eF(FF) {
      let {
        games: LF,
        layout: yF,
        joinable: EF,
        analyticsValue: UF,
        onClick: ZF
      } = FF;
      return (0, JF.jsx)("ul", {
        className: VF()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === yF,
          MemberCoresGameTilesFew: "card" === yF && LF.length <= 3
        }),
        children: LF.map((FF => {
          var LF;
          return (0, JF.jsx)(GF, {
            entry: FF,
            lit: null !== (LF = null === EF || void 0 === EF ? void 0 : EF(FF)) && void 0 !== LF && LF,
            analyticsValue: UF,
            onClick: ZF
          }, FF.game.schematicId)
        }))
      })
    }
  },
  9994: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => JF,
      d: () => bF,
      h: () => eF
    });
    var EF = yF(70),
      VF = yF(2753),
      UF = yF(2718),
      ZF = yF(9951),
      pF = yF(9953),
      uF = yF(4718),
      HF = yF(1984),
      NF = yF(1379),
      rF = yF(2749);

    function AF(FF, LF) {
      var yF;
      const EF = null !== (yF = FF.settledGames) && void 0 !== yF ? yF : null;
      if (null === EF) return null;
      if (!LF) return FF.gamesOnly ??= {
        games: EF,
        plans: []
      }, FF.gamesOnly;
      const VF = FF.settledPlans;
      return void 0 === VF ? null : (FF.withPlans ??= {
        games: EF,
        plans: VF
      }, FF.withPlans)
    }
    const CF = new class {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = FF, this.fetchPlans = LF, this.now = yF, this.current = null
      }
      peek(FF) {
        const LF = this.fresh();
        return null === LF ? null : AF(LF, FF)
      }
      async load(FF) {
        var LF;
        const yF = null !== (LF = this.fresh()) && void 0 !== LF ? LF : this.start();
        return FF && (yF.plans ??= this.fetchPlans().then((FF => (yF.settledPlans = FF, FF)))), await Promise.all([yF.games, FF ? yF.plans : null]), AF(yF, FF)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const FF = {
          staleAt: this.now() + rF.b,
          games: this.fetchGames().then((LF => {
            let {
              games: yF
            } = LF;
            return FF.settledGames = yF, yF
          }), (LF => (console.error("MemberCores: loading the games to spend MemberCores in failed:", LF), FF.settledGames = null, FF.staleAt = this.now() + 6e4, null)))
        };
        return this.current = FF, FF
      }
    }((async () => await HF.b.makeSocialApiRequest("/social/membercore-games", await NF.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, pF.f)(await (0, uF.i)(VF.O))));

    function JF() {
      if (!(0, UF.memberCorePlansSold)()) return;
      CF.load(!0);
      const {
        data: FF,
        failed: LF
      } = ZF.c.getState();
      null !== FF || LF || ZF.c.refreshUnlessFetching()
    }

    function GF(FF, LF) {
      const [yF, VF] = (0, EF.useState)((() => FF ? CF.peek(LF) : null));
      return (0, EF.useEffect)((() => {
        if (!FF) return;
        let yF = !1;
        return CF.load(LF).then((FF => {
          yF || VF(FF)
        })), () => {
          yF = !0
        }
      }), [FF, LF]), FF ? yF : null
    }

    function eF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const LF = (0, UF.useMemberCorePlansSold)(),
        yF = GF(FF && LF, !0);
      return (0, EF.useMemo)((() => null === yF ? null : function(FF, LF) {
        const [yF] = LF;
        return void 0 === yF ? null : {
          games: FF,
          levels: LF.map((FF => {
            let {
              cores: LF
            } = FF;
            return LF
          })),
          smallestPlan: yF.pkg
        }
      }(yF.games, yF.plans)), [yF])
    }

    function bF() {
      var FF, LF;
      return null !== (FF = null === (LF = GF(!0, !1)) || void 0 === LF ? void 0 : LF.games) && void 0 !== FF ? FF : null
    }
  },
  9951: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      g: () => AF,
      i: () => rF
    });
    var EF = yF(70),
      VF = yF(4656),
      UF = yF(1984),
      ZF = yF(2184),
      pF = yF(1374),
      uF = yF(1379);
    class HF extends VF.b {
      constructor() {
        super("MemberCore delegations", ((FF, LF) => UF.b.makeSocialApiRequest("/social/membercores/mine", FF, {}, {
          retries: LF ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(ZF.e, "memberships")
      }
      async end(FF) {
        const LF = {
            delegationId: FF
          },
          yF = await this.send("/social/membercores/end", LF);
        return "ended" === yF.outcome && this.refresh(), yF
      }
      async endLockNow(FF) {
        const LF = {
          delegationId: FF
        };
        await this.send("/social/membercores/end-lock-now", LF), this.refresh()
      }
      async send(FF, LF) {
        return await UF.b.makeSocialApiRequest(FF, await uF.userContextManager.getCurrentUserContext(), LF, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const NF = new HF;

    function rF() {
      const {
        userContext: FF
      } = (0, pF.e)();
      (0, EF.useEffect)((() => NF.refetchWhileShown()), []);
      const LF = (0, VF.h)(NF, !0);
      return LF.accountId === FF.whamm ? LF : {
        ...LF,
        data: null
      }
    }

    function AF(FF, LF) {
      return null !== FF && 0 === FF.ownedCores && LF.loaded && null === LF.subscription
    }
  },
  9953: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      c: () => HF,
      f: () => ZF,
      g: () => NF,
      h: () => pF,
      k: () => UF
    });
    var EF = yF(2753),
      VF = yF(9955);

    function UF(FF, LF) {
      var yF;
      return null !== (yF = FF.find((FF => FF.cores >= LF))) && void 0 !== yF ? yF : null
    }

    function ZF(FF) {
      return FF.flatMap((FF => {
        const LF = (0, EF.M)(FF.productId);
        return null === LF ? (console.warn(`Billing: the MemberCores placement sells ${FF.productId}, which is no MemberCore plan`), []) : [{
          cores: LF,
          pkg: FF
        }]
      })).sort(((FF, LF) => FF.cores - LF.cores))
    }
    const pF = {
      entitlementId: EF.G,
      placementId: EF.O
    };

    function uF(FF) {
      return FF.flatMap((FF => {
        const LF = (0, EF.M)(FF);
        return null === LF ? (console.warn(`Billing: a MemberCore subscription can change to ${FF}, which is no MemberCore plan`), []) : [LF]
      }))
    }

    function HF(FF, LF) {
      return FF.filter((FF => LF.includes(FF.cores)))
    }

    function NF(FF, LF, yF) {
      if (null === FF) return new Map;
      let EF = [];
      return FF.date.renews ? null !== LF && (EF = (0, VF.e)(yF, LF)) : EF = yF, new Map(EF.map((LF => {
        let {
          delegationId: yF
        } = LF;
        return [yF, FF.date.at]
      })))
    }
  },
  9964: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      f: () => CF,
      h: () => AF
    });
    var EF = yF(70),
      VF = yF(2753),
      UF = yF(5055),
      ZF = yF(2718),
      pF = yF(9951),
      uF = yF(9953),
      HF = yF(5303);

    function NF(FF) {
      return null !== FF && FF.info.store === (0, ZF.getBillingStore)()
    }

    function rF(FF) {
      return (0, EF.useMemo)((() => null === FF ? [] : (0, uF.b)(FF)), [FF])
    }

    function AF(FF) {
      let {
        subscription: LF,
        reload: yF
      } = FF;
      const EF = rF(NF(LF) ? LF.actions.changeTo : null);
      return ZF.memberCoreUpgradesOffered && null !== LF && 0 !== EF.length ? {
        subscription: LF,
        levels: EF,
        reload: yF
      } : null
    }

    function CF(FF) {
      let {
        subscription: LF
      } = FF;
      const yF = NF(LF),
        EF = rF(yF ? LF.actions.changeAtRenewalTo : null),
        UF = yF ? LF.info.pendingProductId : null,
        ZF = null === UF ? null : (0, VF.M)(UF);
      return null === LF || 0 === EF.length && null === ZF ? null : {
        subscription: LF,
        levels: EF,
        movingTo: ZF
      }
    }
    const JF = {
      placementId: VF.O,
      plan: {
        item: VF.O
      },
      loadPreview: null
    };

    function GF(FF) {
      let {
        inPopup: LF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const yF = (0, ZF.useMemberCorePlansSold)(),
        {
          offer: NF,
          purchaseUnderWay: rF,
          notice: AF,
          subscribeHeld: CF,
          mountedRef: GF,
          checkOut: eF,
          retry: bF
        } = (0, HF.g)(JF, FF),
        [vF, QF] = (0, EF.useState)(!1);
      let MF = null;
      return yF && "unavailable" !== (null === NF || void 0 === NF ? void 0 : NF.kind) ? "loaded" === (null === NF || void 0 === NF ? void 0 : NF.kind) && (MF = (0, uF.f)(NF.packages)) : MF = [], {
        plans: MF,
        loadFailed: yF && "loadFailed" === (null === NF || void 0 === NF ? void 0 : NF.kind),
        retry: bF,
        purchaseUnderWay: rF || vF,
        subscribeHeld: CF,
        notice: AF,
        subscribePlan: async function(FF, yF) {
          if ((0, UF.d)() && !LF) {
            QF(!0);
            const LF = await (0, UF.h)((0, VF.I)(FF.cores), FF.pkg);
            if (!GF.current) return null;
            if (QF(!1), !LF) return null
          }
          const EF = await eF(FF.pkg, yF);
          return "completed" === (null === EF || void 0 === EF ? void 0 : EF.kind) && pF.c.refresh(), EF
        },
        changePlan: async function(FF, LF, yF) {
          const EF = await eF(LF.pkg, yF, FF.subscription.key);
          return "completed" === (null === EF || void 0 === EF ? void 0 : EF.kind) && (pF.c.refresh(), GF.current && FF.reload()), EF
        }
      }
    }
  },
  9972: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => bF,
      e: () => vF
    });
    var EF = yF(70),
      VF = yF(4735),
      UF = yF(4730),
      ZF = yF(144),
      pF = yF(1374),
      uF = yF(2184),
      HF = yF(2718),
      NF = yF(4779),
      rF = yF(5081),
      AF = yF(5085),
      CF = yF(5073),
      JF = yF(4718),
      GF = yF(4720);

    function eF(FF, LF) {
      let {
        customerInfo: yF
      } = FF;
      const EF = (0, ZF.b)(yF.entitlements, LF);
      if (void 0 !== EF) return Object.entries(yF.subscriptions).find((FF => {
        let [, LF] = FF;
        return LF.productId === EF.productId && LF.store === EF.store && !(0, VF.m)(LF.status)
      }))
    }

    function bF(FF) {
      var LF;
      return null !== (LF = FF.pendingProductId) && void 0 !== LF ? LF : FF.productId
    }

    function vF(FF, LF) {
      var yF;
      const {
        userContext: VF
      } = (0, pF.e)(), vF = (0, HF.usePurchasesAllowed)(), QF = LF && vF, MF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.placementId) && void 0 !== yF ? yF : null, wF = (0, EF.useRef)(FF);
      wF.current = FF;
      const [aF, RF] = (0, EF.useState)(null), [qF, gF] = (0, EF.useState)(!1), [fF, tF] = (0, EF.useState)(!1), [XF, kF] = (0, EF.useState)(null), [PF, nF] = (0, EF.useState)(0);
      (0, EF.useEffect)((() => {
        if (!QF) return;
        let FF = !1;
        const LF = () => {
          (async function(FF) {
            var LF, yF;
            const [EF, VF] = await Promise.all([(0, GF.getBillingClient)().getSubscriptions(), null === FF ? [] : (0, JF.i)(FF.placementId)]), UF = void 0 === (null === FF || void 0 === FF ? void 0 : FF.renewalPlacementIdOf) ? void 0 : eF(EF, FF.entitlementId), ZF = void 0 === UF ? null : null !== (LF = null === FF || void 0 === FF || null === (yF = FF.renewalPlacementIdOf) || void 0 === yF ? void 0 : yF.call(FF, bF(UF[1]))) && void 0 !== LF ? LF : null;
            return [EF, null === ZF ? VF : await (0, JF.i)(ZF)]
          })(wF.current).then((LF => {
            let [yF, EF] = LF;
            FF || (RF({
              for: VF,
              answer: yF,
              packages: EF
            }), gF(!1))
          }), (LF => {
            console.error("Billing: loading the player's subscriptions failed:", LF), FF || gF(!0)
          }))
        };
        LF();
        const yF = uF.e.addRefetchListener("billing", LF);
        return () => {
          FF = !0, yF()
        }
      }), [QF, VF, MF, PF]);
      const IF = QF && null !== FF && null !== aF && aF.for === VF,
        DF = IF ? function(FF, LF, yF, EF) {
          var VF, pF;
          const uF = (0, CF.d)(FF.customerInfo, LF, EF),
            NF = null === uF ? void 0 : eF(FF, LF);
          if (null === uF || void 0 === NF) return null;
          const [AF, JF] = NF, GF = (0, HF.getBillingStore)(), vF = (0, HF.getBillingSurface)(), QF = bF(JF), MF = JF.store === GF && null !== (VF = yF.find((FF => FF.productId === QF))) && void 0 !== VF ? VF : null;
          return {
            key: AF,
            info: JF,
            actions: (0, rF.l)(null !== (pF = (0, ZF.b)(FF.actions, AF)) && void 0 !== pF ? pF : UF.n, JF, vF),
            date: uF,
            pkg: MF,
            storePage: (0, rF.i)(JF, vF)
          }
        }(aF.answer, FF.entitlementId, aF.packages, Date.now()) : null;
      const WF = QF && null !== FF && qF;
      return {
        subscription: DF,
        loaded: IF,
        loading: QF && null !== FF && !IF && !WF,
        loadFailed: WF,
        busy: fF,
        errorKey: XF,
        change: async function(FF, LF) {
          if (null === DF || fF || (0, AF.d)(VF)) return !1;
          if (void 0 !== LF && !await LF()) return !1;
          tF(!0), kF(null);
          try {
            const LF = await
            function(FF, LF) {
              const yF = (0, GF.getBillingClient)();
              switch (LF) {
                case "cancel":
                  return yF.cancelSubscription(FF);
                case "resume":
                  return yF.resumeSubscription(FF);
                default:
                  return yF.changeSubscriptionAtRenewal(FF, LF.changeAtRenewalTo)
              }
            }(DF.key, FF);
            return RF((FF => null === FF ? null : {
              ...FF,
              for: VF,
              answer: LF
            })), (0, NF.c)(), !1
          } catch (yF) {
            return (0, AF.i)(yF, kF), !0
          } finally {
            tF(!1)
          }
        },
        openManagePage: async function() {
          if (null !== DF && !fF && !(0, AF.d)(VF)) {
            tF(!0), kF(null);
            try {
              await (0, AF.h)(DF.key)
            } catch (FF) {
              (0, AF.i)(FF, kF)
            } finally {
              tF(!1)
            }
          }
        },
        reload: function() {
          gF(!1), nF((FF => FF + 1))
        }
      }
    }
  },
  9955: (FF, LF, yF) => {
    function EF(FF, LF) {
      let yF = function(FF) {
        let LF = 0;
        for (const {
            cores: yF
          }
          of FF) LF += yF;
        return LF
      }(FF);
      const EF = [],
        VF = [...FF].sort(((FF, LF) => LF.startedAt - FF.startedAt));
      for (const UF of VF) {
        if (yF <= LF) break;
        EF.push(UF), yF -= UF.cores
      }
      return EF
    }
    yF.d(LF, {
      e: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);