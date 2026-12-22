export const id = 146;
export const ids = [146];
export const modules = {
  9829: (II, LI, eI) => {
    eI.d(LI, {
      d: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(2665),
      SI = eI(733),
      fI = eI(1957),
      GI = eI(9772),
      uI = eI(1438),
      yI = eI(1736),
      TI = eI(1921),
      HI = eI(7784),
      vI = eI(1853),
      cI = eI(9835),
      JI = eI(1336);
    const BI = (0, aI.memo)((function(II) {
      var LI;
      let {
        delegation: eI,
        endsAt: AI,
        compact: BI = !1
      } = II;
      const {
        t: hI,
        selectedLanguage: pI
      } = (0, uI.C)(), [zI, dI] = (0, aI.useState)(!1), [CI, wI] = (0, aI.useState)(null), {
        delegationId: mI,
        game: UI,
        membershipName: sI,
        cores: WI,
        lockedUntil: FI,
        unlocked: lI
      } = eI, nI = null !== (LI = null === UI || void 0 === UI ? void 0 : UI.name) && void 0 !== LI ? LI : hI("memberCores:unavailableGame"), DI = (0, KI.J)(WI), OI = lI || Date.now() >= FI, MI = II => hI("memberCores:lockedUntil", {
        date: (0, cI.d)(pI.code, "memberCores:lockedUntil", II)
      });
      let NI = null;
      null !== AI ? NI = hI("memberCores:endsOn", {
        date: (0, cI.d)(pI.code, "memberCores:endsOn", AI)
      }) : OI || (NI = MI(FI));
      const ZI = async () => {
        var II;
        if (await async function(II, LI, eI) {
            return !0 === await yI.NotificationProvider.showPromptPopup({
              title: null === LI ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: II,
                  game: LI
                },
                subtitle: {
                  cores: eI
                },
                cancelText: {
                  membership: II
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(sI, null !== (II = null === UI || void 0 === UI ? void 0 : UI.name) && void 0 !== II ? II : null, DI)) {
          dI(!0), wI(null);
          try {
            const II = await GI.e.end(mI);
            "locked" === II.outcome && wI(MI(II.lockedUntil))
          } catch (LI) {
            console.error("MemberCores: ending a delegation failed:", LI), wI(hI("memberCores:endFailed"))
          } finally {
            dI(!1)
          }
        }
      };
      return (0, JI.jsxs)("div", {
        className: XI()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: BI
        }),
        children: [!BI && null !== UI && (0, JI.jsx)(TI.LinkPreserveSearch, {
          "aria-label": UI.name,
          to: (0, fI.u)((0, SI.D)(UI.schematicId), null === UI.urlId ? null : {
            urlId: UI.urlId,
            name: UI.name
          }),
          children: (0, JI.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, JI.jsx)(HI.d, {
              game: UI
            })
          })
        }), !BI && null === UI && (0, JI.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, JI.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, JI.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: sI
          }), (0, JI.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: nI
          }), (0, JI.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === NI ? DI : `${DI} \xb7 ${NI}`
          }), null !== CI && (0, JI.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: CI
          })]
        }), (0, JI.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [OI && (0, JI.jsx)(vI.N, {
            className: "MemberCoreDelegationButton",
            loading: zI,
            padDestructive: !0,
            onClick: () => {
              ZI()
            },
            children: hI("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  9847: (II, LI, eI) => {
    eI.d(LI, {
      e: () => hI,
      i: () => zI,
      k: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(2665),
      SI = eI(4981),
      fI = eI(9779),
      GI = eI(1438),
      uI = eI(4917),
      yI = eI(4938),
      TI = eI(4089),
      HI = eI(5182),
      vI = eI(1853),
      cI = eI(5191),
      JI = eI(1336);

    function BI(II, LI) {
      var eI, AI, XI;
      let aI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === II ? null : null !== (eI = null !== (AI = null !== (XI = II.find((II => II.cores === LI))) && void 0 !== XI ? XI : (0, fI.o)(II, aI)) && void 0 !== AI ? AI : II.at(-1)) && void 0 !== eI ? eI : null
    }

    function hI(II) {
      var LI;
      let {
        plans: eI,
        loadingLevels: AI = KI.y,
        actionLabel: XI,
        busy: fI,
        paymentPending: TI = !1,
        notice: hI,
        closed: zI = !1,
        analyticsClick: dI,
        quiet: CI = !1,
        startOnCores: wI = 0,
        Xv: mI,
        onChoose: UI
      } = II;
      const {
        t: sI
      } = (0, GI.C)(), WI = CI ? vI.f : vI.k, [FI, lI] = (0, aI.useState)(null), nI = void 0 === mI ? FI : mI.cores, DI = BI(eI, nI, wI), OI = null === DI ? "\u2026" : (0, SI.f)(sI, DI.pkg, "short"), MI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.map((II => ({
        cores: II.cores,
        pkg: II.pkg
      })))) && void 0 !== LI ? LI : AI.map((II => ({
        cores: II,
        pkg: null
      })));
      return (0, JI.jsxs)(JI.Fragment, {
        children: [(0, JI.jsx)("div", {
          className: "MemberCorePlans",
          children: MI.map((II => {
            let {
              cores: LI,
              pkg: AI
            } = II;
            return (0, JI.jsx)(pI, {
              cores: LI,
              pkg: AI,
              picked: !zI && LI === (null === DI || void 0 === DI ? void 0 : DI.cores),
              off: zI,
              disabled: null === eI || fI || TI || zI,
              onPick: void 0 === mI ? lI : mI.set
            }, LI)
          }))
        }), (0, JI.jsx)(WI, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === DI || TI || zI,
          loading: fI,
          onClick: () => {
            const II = DI;
            lI(II.cores), UI(II)
          },
          analyticsClick: dI,
          children: (0, JI.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, JI.jsx)("span", {
              children: (0, JI.jsx)(cI.c, {
                label: XI(OI),
                price: null === DI ? OI : (0, uI.g)(DI.pkg)
              })
            }), (0, JI.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: sI("payments:recurring")
            })]
          })
        }), (0, JI.jsx)(yI.d, {
          notice: hI,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === hI || void 0 === hI ? void 0 : hI.offersRestore) && (0, JI.jsx)(HI.f, {})]
      })
    }
    const pI = (0, aI.memo)((function(II) {
      let {
        cores: LI,
        pkg: eI,
        picked: AI,
        off: aI,
        disabled: fI,
        onPick: yI
      } = II;
      const {
        t: HI
      } = (0, GI.C)(), vI = null === eI ? null : {
        price: (0, uI.g)(eI),
        label: (0, SI.f)(HI, eI, "short")
      };
      return (0, JI.jsxs)("button", {
        type: "button",
        className: XI()("MemberCorePlan", {
          Selected: AI,
          Off: aI
        }),
        "aria-pressed": AI,
        "aria-label": null === vI ? (0, KI.J)(LI) : `${(0,KI.J)(LI)}, ${vI.label}`,
        disabled: fI,
        onClick: () => {
          yI(LI)
        },
        children: [(0, JI.jsx)(TI.e, {
          amount: LI,
          className: "MemberCorePlanCount"
        }), (0, JI.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === vI && "\u2026", null !== vI && (0, JI.jsx)(cI.c, {
            ...vI
          })]
        })]
      })
    }));

    function zI(II) {
      let {
        retry: LI
      } = II;
      return (0, JI.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, JI.jsx)(yI.h, {
          messageKey: "memberCores:plansLoadFailed",
          retry: LI,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  9857: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI
    });
    var AI = eI(9779),
      XI = eI(4728),
      aI = eI(4802),
      KI = eI(9792),
      SI = eI(1438),
      fI = eI(9847),
      GI = eI(1336);

    function uI(II) {
      let {
        upgrading: LI,
        quiet: eI = !1,
        Xv: uI,
        startOnCores: yI = 0,
        saysWhyClosed: TI = !0
      } = II;
      const {
        t: HI
      } = (0, SI.C)(), {
        plans: vI,
        loadFailed: cI,
        retry: JI,
        purchaseUnderWay: BI,
        subscribeHeld: hI,
        notice: pI,
        changePlan: zI
      } = (0, KI.e)(aI.e), dI = null === vI ? null : (0, AI.d)(vI, LI.levels), CI = LI.subscription.actions.planChangedToday;
      return cI ? (0, GI.jsx)(fI.i, {
        retry: JI
      }) : 0 === (null === dI || void 0 === dI ? void 0 : dI.length) ? null : (0, GI.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, GI.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: HI("memberCores:biggerPlans")
        }), (0, GI.jsx)("div", {
          className: "MemberCoresNote",
          children: HI("memberCores:upgradeStartsToday")
        }), (0, GI.jsx)(fI.e, {
          plans: dI,
          loadingLevels: LI.levels,
          quiet: eI,
          Xv: uI,
          startOnCores: !0 === (null === dI || void 0 === dI ? void 0 : dI.some((II => II.cores >= yI))) ? yI : 0,
          actionLabel: II => HI("payments:upgrade", {
            price: II
          }),
          busy: BI,
          paymentPending: hI,
          notice: null !== pI && void 0 !== pI ? pI : CI && TI ? {
            kind: "info",
            key: XI.i
          } : null,
          closed: CI,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: II => {
            zI(LI, II, "memberCores").then((II => {
              "failed" === (null === II || void 0 === II ? void 0 : II.kind) && II.errorKey === XI.f && LI.reload()
            }))
          }
        })]
      })
    }
  },
  9840: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(1438),
      XI = eI(4089),
      aI = eI(1336);

    function KI(II) {
      let {
        mine: LI,
        amountClassName: eI
      } = II;
      const {
        t: KI
      } = (0, AI.C)();
      return (0, aI.jsxs)(aI.Fragment, {
        children: [(0, aI.jsx)(XI.e, {
          amount: LI.freeCores,
          className: eI
        }), KI(1 === LI.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(LI.ownedCores)
        })]
      })
    }
  },
  9809: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI
    });
    var AI = eI(1438),
      XI = eI(5008),
      aI = eI(1336);
    const KI = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      SI = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function fI(II) {
      let {
        management: LI,
        backsMemberships: eI
      } = II;
      const {
        t: fI
      } = (0, AI.C)();
      return (0, aI.jsx)(XI.h, {
        management: LI,
        name: fI("memberCores:planName"),
        cancelSubtitleKeys: eI ? KI : void 0,
        storePageKeys: SI
      })
    }
  },
  9835: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(1438);

    function XI(II, LI, eI) {
      return (0, AI.c)(II, LI, function(II) {
        return 6e4 * Math.ceil(II / 6e4)
      }(eI), {
        month: "short",
        day: "numeric"
      })
    }
  },
  7784: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(1864),
      SI = eI(5083),
      fI = eI(813),
      GI = eI(5043),
      uI = eI(6367),
      yI = eI(1336);

    function TI(II) {
      let {
        game: LI
      } = II;
      const eI = (0, fI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AI = (0, GI.e)(LI, eI),
        TI = (0, SI.c)(AI),
        HI = void 0 !== TI.blurhash;
      return (0, yI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
          loaderType: "Secondary"
        }), !TI.failed && (null !== TI.src || HI) && (0, yI.jsx)("div", {
          className: XI()("SchematicImage", uI.j, {
            SchematicImageFadeIn: TI.fadeIn && !HI
          }),
          style: (0, uI.h)(TI),
          children: (0, yI.jsx)(uI.d, {
            image: TI
          })
        }), TI.failed && (0, yI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, yI.jsx)(aI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9815: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(2665),
      SI = eI(733),
      fI = eI(1957),
      GI = eI(1887),
      uI = eI(1438),
      yI = eI(4089),
      TI = eI(1921),
      HI = eI(7784),
      vI = eI(1336);
    const cI = (0, aI.memo)((function(II) {
      let {
        entry: {
          game: LI,
          fewestCores: eI
        },
        lit: AI,
        analyticsValue: aI,
        onClick: cI
      } = II;
      const {
        t: JI
      } = (0, uI.C)(), {
        schematicId: BI,
        name: hI
      } = LI, pI = JI("memberCores:gameFrom", {
        cores: (0, KI.J)(eI)
      });
      return (0, vI.jsx)("li", {
        className: XI()("MemberCoresGameTile", {
          MemberCoresGameTileLit: AI
        }),
        children: (0, vI.jsxs)(TI.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, fI.u)((0, SI.D)(BI), LI),
          showPress: !0,
          title: hI,
          ...(0, GI.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: aI
          }),
          onClick: cI,
          children: [(0, vI.jsxs)("span", {
            className: "MemberCoresGameTileImage",
            children: [(0, vI.jsx)(HI.d, {
              game: LI
            }), (0, vI.jsx)("span", {
              className: "MemberCoresGameTileCores",
              "aria-hidden": !0,
              children: (0, vI.jsx)(yI.e, {
                amount: eI
              })
            })]
          }), (0, vI.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: hI
          }), (0, vI.jsx)("span", {
            className: "VisuallyHidden",
            children: pI
          })]
        })
      })
    }));

    function JI(II) {
      let {
        games: LI,
        layout: eI,
        joinable: AI,
        analyticsValue: aI,
        onClick: KI
      } = II;
      return (0, vI.jsx)("ul", {
        className: XI()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === eI,
          MemberCoresGameTilesFew: "card" === eI && LI.length <= 3
        }),
        children: LI.map((II => {
          var LI;
          return (0, vI.jsx)(cI, {
            entry: II,
            lit: null !== (LI = null === AI || void 0 === AI ? void 0 : AI(II)) && void 0 !== LI && LI,
            analyticsValue: aI,
            onClick: KI
          }, II.game.schematicId)
        }))
      })
    }
  },
  9826: (II, LI, eI) => {
    eI.d(LI, {
      d: () => vI,
      f: () => BI,
      i: () => JI
    });
    var AI = eI(73),
      XI = eI(2665),
      aI = eI(2629),
      KI = eI(9772),
      SI = eI(9779),
      fI = eI(4638),
      GI = eI(1905),
      uI = eI(1374),
      yI = eI(2660);

    function TI(II, LI) {
      var eI;
      const AI = null !== (eI = II.settledGames) && void 0 !== eI ? eI : null;
      if (null === AI) return null;
      if (!LI) return II.gamesOnly ??= {
        games: AI,
        plans: []
      }, II.gamesOnly;
      const XI = II.settledPlans;
      return void 0 === XI ? null : (II.withPlans ??= {
        games: AI,
        plans: XI
      }, II.withPlans)
    }
    const HI = new class {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = II, this.fetchPlans = LI, this.now = eI, this.current = null
      }
      peek(II) {
        const LI = this.fresh();
        return null === LI ? null : TI(LI, II)
      }
      async load(II) {
        var LI;
        const eI = null !== (LI = this.fresh()) && void 0 !== LI ? LI : this.start();
        return II && (eI.plans ??= this.fetchPlans().then((II => (eI.settledPlans = II, II)))), await Promise.all([eI.games, II ? eI.plans : null]), TI(eI, II)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const II = {
          staleAt: this.now() + yI.e,
          games: this.fetchGames().then((LI => {
            let {
              games: eI
            } = LI;
            return II.settledGames = eI, eI
          }), (LI => (console.error("MemberCores: loading the games to spend MemberCores in failed:", LI), II.settledGames = null, II.staleAt = this.now() + 6e4, null)))
        };
        return this.current = II, II
      }
    }((async () => await GI.b.makeSocialApiRequest("/social/membercore-games", await uI.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, SI.f)(await (0, fI.k)(XI.Q))));

    function vI() {
      if (!(0, aI.memberCorePlansSold)()) return;
      HI.load(!0);
      const {
        data: II,
        failed: LI
      } = KI.e.getState();
      null !== II || LI || KI.e.refreshUnlessFetching()
    }

    function cI(II, LI) {
      const [eI, XI] = (0, AI.useState)((() => II ? HI.peek(LI) : null));
      return (0, AI.useEffect)((() => {
        if (!II) return;
        let eI = !1;
        return HI.load(LI).then((II => {
          eI || XI(II)
        })), () => {
          eI = !0
        }
      }), [II, LI]), II ? eI : null
    }

    function JI() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const LI = (0, aI.useMemberCorePlansSold)(),
        eI = cI(II && LI, !0);
      return (0, AI.useMemo)((() => null === eI ? null : function(II, LI) {
        const [eI] = LI;
        return void 0 === eI ? null : {
          games: II,
          levels: LI.map((II => {
            let {
              cores: LI
            } = II;
            return LI
          })),
          smallestPlan: eI.pkg
        }
      }(eI.games, eI.plans)), [eI])
    }

    function BI() {
      var II, LI;
      return null !== (II = null === (LI = cI(!0, !1)) || void 0 === LI ? void 0 : LI.games) && void 0 !== II ? II : null
    }
  },
  9772: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      f: () => TI,
      h: () => yI
    });
    var AI = eI(73),
      XI = eI(4563),
      aI = eI(1905),
      KI = eI(2102),
      SI = eI(1367),
      fI = eI(1374);
    class GI extends XI.e {
      constructor() {
        super("MemberCore delegations", ((II, LI) => aI.b.makeSocialApiRequest("/social/membercores/mine", II, {}, {
          retries: LI ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(KI.d, "memberships")
      }
      async end(II) {
        const LI = {
            delegationId: II
          },
          eI = await this.send("/social/membercores/end", LI);
        return "ended" === eI.outcome && this.refresh(), eI
      }
      async endLockNow(II) {
        const LI = {
          delegationId: II
        };
        await this.send("/social/membercores/end-lock-now", LI), this.refresh()
      }
      async send(II, LI) {
        return await aI.b.makeSocialApiRequest(II, await fI.userContextManager.getCurrentUserContext(), LI, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const uI = new GI;

    function yI() {
      const {
        userContext: II
      } = (0, SI.d)();
      (0, AI.useEffect)((() => uI.refetchWhileShown()), []);
      const LI = (0, XI.i)(uI, !0);
      return LI.accountId === II.whamm ? LI : {
        ...LI,
        data: null
      }
    }

    function TI(II, LI) {
      return null !== II && 0 === II.ownedCores && LI.loaded && null === LI.subscription
    }
  },
  9779: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      d: () => GI,
      f: () => KI,
      h: () => uI,
      l: () => SI,
      o: () => aI
    });
    var AI = eI(2665),
      XI = eI(9787);

    function aI(II, LI) {
      var eI;
      return null !== (eI = II.find((II => II.cores >= LI))) && void 0 !== eI ? eI : null
    }

    function KI(II) {
      return II.flatMap((II => {
        const LI = (0, AI.M)(II.productId);
        return null === LI ? (console.warn(`Billing: the MemberCores placement sells ${II.productId}, which is no MemberCore plan`), []) : [{
          cores: LI,
          pkg: II
        }]
      })).sort(((II, LI) => II.cores - LI.cores))
    }
    const SI = {
      entitlementId: AI.F,
      placementId: AI.Q
    };

    function fI(II) {
      return II.flatMap((II => {
        const LI = (0, AI.M)(II);
        return null === LI ? (console.warn(`Billing: a MemberCore subscription can change to ${II}, which is no MemberCore plan`), []) : [LI]
      }))
    }

    function GI(II, LI) {
      return II.filter((II => LI.includes(II.cores)))
    }

    function uI(II, LI, eI) {
      if (null === II) return new Map;
      let AI = [];
      return II.date.renews ? null !== LI && (AI = (0, XI.c)(eI, LI)) : AI = eI, new Map(AI.map((LI => {
        let {
          delegationId: eI
        } = LI;
        return [eI, II.date.at]
      })))
    }
  },
  9792: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      g: () => HI,
      j: () => TI
    });
    var AI = eI(73),
      XI = eI(2665),
      aI = eI(4973),
      KI = eI(2629),
      SI = eI(9772),
      fI = eI(9779),
      GI = eI(5178);

    function uI(II) {
      return null !== II && II.info.store === (0, KI.getBillingStore)()
    }

    function yI(II) {
      return (0, AI.useMemo)((() => null === II ? [] : (0, fI.c)(II)), [II])
    }

    function TI(II) {
      let {
        subscription: LI,
        reload: eI
      } = II;
      const AI = yI(uI(LI) ? LI.actions.changeTo : null);
      return KI.memberCoreUpgradesOffered && null !== LI && 0 !== AI.length ? {
        subscription: LI,
        levels: AI,
        reload: eI
      } : null
    }

    function HI(II) {
      let {
        subscription: LI
      } = II;
      const eI = uI(LI),
        AI = yI(eI ? LI.actions.changeAtRenewalTo : null),
        aI = eI ? LI.info.pendingProductId : null,
        KI = null === aI ? null : (0, XI.M)(aI);
      return null === LI || 0 === AI.length && null === KI ? null : {
        subscription: LI,
        levels: AI,
        movingTo: KI
      }
    }
    const vI = {
      placementId: XI.Q,
      plan: {
        item: XI.Q
      },
      loadPreview: null
    };

    function cI(II) {
      let {
        inPopup: LI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eI = (0, KI.useMemberCorePlansSold)(),
        {
          offer: uI,
          purchaseUnderWay: yI,
          notice: TI,
          subscribeHeld: HI,
          mountedRef: cI,
          checkOut: JI,
          retry: BI
        } = (0, GI.k)(vI, II),
        [hI, pI] = (0, AI.useState)(!1);
      let zI = null;
      return eI && "unavailable" !== (null === uI || void 0 === uI ? void 0 : uI.kind) ? "loaded" === (null === uI || void 0 === uI ? void 0 : uI.kind) && (zI = (0, fI.f)(uI.packages)) : zI = [], {
        plans: zI,
        loadFailed: eI && "loadFailed" === (null === uI || void 0 === uI ? void 0 : uI.kind),
        retry: BI,
        purchaseUnderWay: yI || hI,
        subscribeHeld: HI,
        notice: TI,
        subscribePlan: async function(II, eI) {
          if ((0, aI.c)() && !LI) {
            pI(!0);
            const LI = await (0, aI.g)((0, XI.J)(II.cores), II.pkg);
            if (!cI.current) return null;
            if (pI(!1), !LI) return null
          }
          const AI = await JI(II.pkg, eI);
          return "completed" === (null === AI || void 0 === AI ? void 0 : AI.kind) && SI.e.refresh(), AI
        },
        changePlan: async function(II, LI, eI) {
          const AI = await JI(LI.pkg, eI, II.subscription.key);
          return "completed" === (null === AI || void 0 === AI ? void 0 : AI.kind) && (SI.e.refresh(), cI.current && II.reload()), AI
        }
      }
    }
  },
  9801: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI,
      g: () => hI
    });
    var AI = eI(73),
      XI = eI(4654),
      aI = eI(4648),
      KI = eI(162),
      SI = eI(1367),
      fI = eI(2102),
      GI = eI(2629),
      uI = eI(4713),
      yI = eI(5e3),
      TI = eI(5003),
      HI = eI(4987),
      vI = eI(4638),
      cI = eI(4640);

    function JI(II, LI) {
      let {
        customerInfo: eI
      } = II;
      const AI = (0, KI.b)(eI.entitlements, LI);
      if (void 0 !== AI) return Object.entries(eI.subscriptions).find((II => {
        let [, LI] = II;
        return LI.productId === AI.productId && LI.store === AI.store && !(0, XI.n)(LI.status)
      }))
    }

    function BI(II) {
      var LI;
      return null !== (LI = II.pendingProductId) && void 0 !== LI ? LI : II.productId
    }

    function hI(II, LI) {
      var eI;
      const {
        userContext: XI
      } = (0, SI.d)(), hI = (0, GI.usePurchasesAllowed)(), pI = LI && hI, zI = null !== (eI = null === II || void 0 === II ? void 0 : II.placementId) && void 0 !== eI ? eI : null, dI = (0, AI.useRef)(II);
      dI.current = II;
      const [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(!1), [FI, lI] = (0, AI.useState)(null), [nI, DI] = (0, AI.useState)(0);
      (0, AI.useEffect)((() => {
        if (!pI) return;
        let II = !1;
        const LI = () => {
          (async function(II) {
            var LI, eI;
            const [AI, XI] = await Promise.all([(0, cI.getBillingClient)().getSubscriptions(), null === II ? [] : (0, vI.k)(II.placementId)]), aI = void 0 === (null === II || void 0 === II ? void 0 : II.renewalPlacementIdOf) ? void 0 : JI(AI, II.entitlementId), KI = void 0 === aI ? null : null !== (LI = null === II || void 0 === II || null === (eI = II.renewalPlacementIdOf) || void 0 === eI ? void 0 : eI.call(II, BI(aI[1]))) && void 0 !== LI ? LI : null;
            return [AI, null === KI ? XI : await (0, vI.k)(KI)]
          })(dI.current).then((LI => {
            let [eI, AI] = LI;
            II || (wI({
              for: XI,
              answer: eI,
              packages: AI
            }), UI(!1))
          }), (LI => {
            console.error("Billing: loading the player's subscriptions failed:", LI), II || UI(!0)
          }))
        };
        LI();
        const eI = fI.d.addRefetchListener("billing", LI);
        return () => {
          II = !0, eI()
        }
      }), [pI, XI, zI, nI]);
      const OI = pI && null !== II && null !== CI && CI.for === XI,
        MI = OI ? function(II, LI, eI, AI) {
          var XI, SI;
          const fI = (0, HI.b)(II.customerInfo, LI, AI),
            uI = null === fI ? void 0 : JI(II, LI);
          if (null === fI || void 0 === uI) return null;
          const [TI, vI] = uI, cI = (0, GI.getBillingStore)(), hI = (0, GI.getBillingSurface)(), pI = BI(vI), zI = vI.store === cI && null !== (XI = eI.find((II => II.productId === pI))) && void 0 !== XI ? XI : null;
          return {
            key: TI,
            info: vI,
            actions: (0, yI.i)(null !== (SI = (0, KI.b)(II.actions, TI)) && void 0 !== SI ? SI : aI.p, vI, hI),
            date: fI,
            pkg: zI,
            storePage: (0, yI.f)(vI, hI)
          }
        }(CI.answer, II.entitlementId, CI.packages, Date.now()) : null;
      const NI = pI && null !== II && mI;
      return {
        subscription: MI,
        loaded: OI,
        loading: pI && null !== II && !OI && !NI,
        loadFailed: NI,
        busy: sI,
        errorKey: FI,
        change: async function(II, LI) {
          if (null === MI || sI || (0, TI.d)(XI)) return !1;
          if (void 0 !== LI && !await LI()) return !1;
          WI(!0), lI(null);
          try {
            const LI = await
            function(II, LI) {
              const eI = (0, cI.getBillingClient)();
              switch (LI) {
                case "cancel":
                  return eI.cancelSubscription(II);
                case "resume":
                  return eI.resumeSubscription(II);
                default:
                  return eI.changeSubscriptionAtRenewal(II, LI.changeAtRenewalTo)
              }
            }(MI.key, II);
            return wI((II => null === II ? null : {
              ...II,
              for: XI,
              answer: LI
            })), (0, uI.h)(), !1
          } catch (eI) {
            return (0, TI.i)(eI, lI), !0
          } finally {
            WI(!1)
          }
        },
        openManagePage: async function() {
          if (null !== MI && !sI && !(0, TI.d)(XI)) {
            WI(!0), lI(null);
            try {
              await (0, TI.g)(MI.key)
            } catch (II) {
              (0, TI.i)(II, lI)
            } finally {
              WI(!1)
            }
          }
        },
        reload: function() {
          UI(!1), DI((II => II + 1))
        }
      }
    }
  },
  9787: (II, LI, eI) => {
    function AI(II, LI) {
      let eI = function(II) {
        let LI = 0;
        for (const {
            cores: eI
          }
          of II) LI += eI;
        return LI
      }(II);
      const AI = [],
        XI = [...II].sort(((II, LI) => LI.startedAt - II.startedAt));
      for (const aI of XI) {
        if (eI <= LI) break;
        AI.push(aI), eI -= aI.cores
      }
      return AI
    }
    eI.d(LI, {
      c: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);