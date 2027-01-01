export const id = 148;
export const ids = [148];
export const modules = {
  11003: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => fC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(2883),
      yC = zC(162),
      kC = zC(2107),
      GC = zC(10954),
      vC = zC(1598),
      pC = zC(1874),
      nC = zC(2068),
      MC = zC(8811),
      NC = zC(1992),
      iC = zC(11010),
      tC = zC(1449);
    async function JC(CC, FC, zC) {
      return !0 === await pC.NotificationProvider.showPromptPopup({
        title: null === FC ? "memberCores:endTitle" : "memberCores:endTitleInGame",
        subtitle: "memberCores:endSubtitle",
        textOpts: {
          title: {
            membership: CC,
            game: FC
          },
          subtitle: {
            cores: zC
          },
          cancelText: {
            membership: CC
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
    const fC = (0, cC.memo)((function(CC) {
      var FC;
      let {
        delegation: zC,
        endsAt: IC,
        compact: pC = !1
      } = CC;
      const {
        t: fC,
        selectedLanguage: UC
      } = (0, vC.D)(), [SC, PC] = (0, cC.useState)(!1), [WC, VC] = (0, cC.useState)(null), {
        delegationId: aC,
        game: HC,
        membershipName: RC,
        cores: OC,
        lockedUntil: bC,
        unlocked: xC
      } = zC, ZC = null !== (FC = null === HC || void 0 === HC ? void 0 : HC.name) && void 0 !== FC ? FC : fC("memberCores:unavailableGame"), EC = (0, gC.E)(OC), QC = xC || Date.now() >= bC, DC = CC => fC("memberCores:lockedUntil", {
        date: (0, iC.d)(UC.code, "memberCores:lockedUntil", CC)
      });
      let uC = null;
      null !== IC ? uC = fC("memberCores:endsOn", {
        date: (0, iC.d)(UC.code, "memberCores:endsOn", IC)
      }) : QC || (uC = DC(bC));
      const qC = async () => {
        var CC;
        if (await JC(RC, null !== (CC = null === HC || void 0 === HC ? void 0 : HC.name) && void 0 !== CC ? CC : null, EC)) {
          PC(!0), VC(null);
          try {
            const CC = await GC.d.end(aC);
            "locked" === CC.outcome && VC(DC(CC.lockedUntil))
          } catch (FC) {
            console.error("MemberCores: ending a delegation failed:", FC), VC(fC("memberCores:endFailed"))
          } finally {
            PC(!1)
          }
        }
      };
      return (0, tC.jsxs)("div", {
        className: wC()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: pC
        }),
        children: [!pC && null !== HC && (0, tC.jsx)(nC.LinkPreserveSearch, {
          "aria-label": HC.name,
          to: (0, kC.w)((0, yC.A)(HC.schematicId), null === HC.urlId ? null : {
            urlId: HC.urlId,
            name: HC.name
          }),
          children: (0, tC.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, tC.jsx)(MC.c, {
              game: HC
            })
          })
        }), !pC && null === HC && (0, tC.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, tC.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, tC.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: RC
          }), (0, tC.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: ZC
          }), (0, tC.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === uC ? EC : `${EC} \xb7 ${uC}`
          }), null !== WC && (0, tC.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: WC
          })]
        }), (0, tC.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [QC && (0, tC.jsx)(NC.V, {
            className: "MemberCoreDelegationButton",
            loading: SC,
            padDestructive: !0,
            onClick: () => {
              qC()
            },
            children: fC("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  11024: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => fC,
      d: () => SC,
      e: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(2883),
      yC = zC(5993),
      kC = zC(10961),
      GC = zC(1598),
      vC = zC(5905),
      pC = zC(5926),
      nC = zC(5043),
      MC = zC(6225),
      NC = zC(1992),
      iC = zC(6232),
      tC = zC(1449);

    function JC(CC, FC) {
      var zC, IC, wC;
      let cC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === CC ? null : null !== (zC = null !== (IC = null !== (wC = CC.find((CC => CC.cores === FC))) && void 0 !== wC ? wC : (0, kC.p)(CC, cC)) && void 0 !== IC ? IC : CC.at(-1)) && void 0 !== zC ? zC : null
    }

    function fC(CC) {
      var FC;
      let {
        plans: zC,
        loadingLevels: IC = gC.x,
        actionLabel: wC,
        busy: kC,
        paymentPending: nC = !1,
        notice: fC,
        closed: SC = !1,
        analyticsClick: PC,
        quiet: WC = !1,
        startOnCores: VC = 0,
        Ii: aC,
        onChoose: HC
      } = CC;
      const {
        t: RC
      } = (0, GC.D)(), OC = WC ? NC.h : NC.q, [bC, xC] = (0, cC.useState)(null), ZC = void 0 === aC ? bC : aC.cores, EC = JC(zC, ZC, VC), QC = null === EC ? "\u2026" : (0, yC.g)(RC, EC.pkg, "short"), DC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.map((CC => ({
        cores: CC.cores,
        pkg: CC.pkg
      })))) && void 0 !== FC ? FC : IC.map((CC => ({
        cores: CC,
        pkg: null
      })));
      return (0, tC.jsxs)(tC.Fragment, {
        children: [(0, tC.jsx)("div", {
          className: "MemberCorePlans",
          children: DC.map((CC => {
            let {
              cores: FC,
              pkg: IC
            } = CC;
            return (0, tC.jsx)(UC, {
              cores: FC,
              pkg: IC,
              picked: !SC && FC === (null === EC || void 0 === EC ? void 0 : EC.cores),
              off: SC,
              disabled: null === zC || kC || nC || SC,
              onPick: void 0 === aC ? xC : aC.set
            }, FC)
          }))
        }), (0, tC.jsx)(OC, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === EC || nC || SC,
          loading: kC,
          onClick: () => {
            const CC = EC;
            xC(CC.cores), HC(CC)
          },
          analyticsClick: PC,
          children: (0, tC.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, tC.jsx)("span", {
              children: (0, tC.jsx)(iC.d, {
                label: wC(QC),
                price: null === EC ? QC : (0, vC.d)(EC.pkg)
              })
            }), (0, tC.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: RC("payments:recurring")
            })]
          })
        }), (0, tC.jsx)(pC.b, {
          notice: fC,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === fC || void 0 === fC ? void 0 : fC.offersRestore) && (0, tC.jsx)(MC.e, {})]
      })
    }
    const UC = (0, cC.memo)((function(CC) {
      let {
        cores: FC,
        pkg: zC,
        picked: IC,
        off: cC,
        disabled: kC,
        onPick: pC
      } = CC;
      const {
        t: MC
      } = (0, GC.D)(), NC = null === zC ? null : {
        price: (0, vC.d)(zC),
        label: (0, yC.g)(MC, zC, "short")
      };
      return (0, tC.jsxs)("button", {
        type: "button",
        className: wC()("MemberCorePlan", {
          Selected: IC,
          Off: cC
        }),
        "aria-pressed": IC,
        "aria-label": null === NC ? (0, gC.E)(FC) : `${(0,gC.E)(FC)}, ${NC.label}`,
        disabled: kC,
        onClick: () => {
          pC(FC)
        },
        children: [(0, tC.jsx)(nC.d, {
          amount: FC,
          className: "MemberCorePlanCount"
        }), (0, tC.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === NC && "\u2026", null !== NC && (0, tC.jsx)(iC.d, {
            ...NC
          })]
        })]
      })
    }));

    function SC(CC) {
      let {
        retry: FC
      } = CC;
      return (0, tC.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, tC.jsx)(pC.c, {
          messageKey: "memberCores:plansLoadFailed",
          retry: FC,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  11034: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC
    });
    var IC = zC(2846),
      wC = zC(10961),
      cC = zC(5759),
      gC = zC(5845),
      yC = zC(10967),
      kC = zC(1598),
      GC = zC(11024),
      vC = zC(1449);

    function pC(CC) {
      let {
        upgrading: FC,
        quiet: zC = !1,
        Ii: pC,
        startOnCores: nC = 0,
        saysWhyClosed: MC = !0
      } = CC;
      const {
        t: NC
      } = (0, kC.D)(), {
        plans: iC,
        loadFailed: tC,
        retry: JC,
        purchaseUnderWay: fC,
        subscribeHeld: UC,
        notice: SC,
        changePlan: PC
      } = (0, yC.b)(gC.c), WC = null === iC ? null : (0, wC.e)(iC, FC.levels), VC = FC.subscription.actions.planChangedToday;
      return tC ? (0, vC.jsx)(GC.d, {
        retry: JC
      }) : 0 === (null === WC || void 0 === WC ? void 0 : WC.length) ? null : (0, vC.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, vC.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: NC("memberCores:biggerPlans")
        }), (0, vC.jsx)("div", {
          className: "MemberCoresNote",
          children: NC((aC = (0, IC.getBillingStore)(), "googlePlay" === aC ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === aC ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, vC.jsx)(GC.b, {
          plans: WC,
          loadingLevels: FC.levels,
          quiet: zC,
          Ii: pC,
          startOnCores: !0 === (null === WC || void 0 === WC ? void 0 : WC.some((CC => CC.cores >= nC))) ? nC : 0,
          actionLabel: CC => NC("payments:upgrade", {
            price: CC
          }),
          busy: fC,
          paymentPending: UC,
          notice: null !== SC && void 0 !== SC ? SC : VC && MC ? {
            kind: "info",
            key: cC.f
          } : null,
          closed: VC,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: CC => {
            PC(FC, CC, "memberCores").then((CC => {
              "failed" === (null === CC || void 0 === CC ? void 0 : CC.kind) && CC.errorKey === cC.e && FC.reload()
            }))
          }
        })]
      });
      var aC
    }
  },
  11015: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(1598),
      wC = zC(5043),
      cC = zC(1449);

    function gC(CC) {
      let {
        mine: FC,
        amountClassName: zC
      } = CC;
      const {
        t: gC
      } = (0, IC.D)();
      return (0, cC.jsxs)(cC.Fragment, {
        children: [(0, cC.jsx)(wC.d, {
          amount: FC.freeCores,
          className: zC
        }), gC(1 === FC.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(FC.ownedCores)
        })]
      })
    }
  },
  10981: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(2883),
      wC = zC(2846),
      cC = zC(1598),
      gC = zC(6041),
      yC = zC(1449);
    const kC = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      GC = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function vC(CC) {
      let {
        subscription: FC
      } = CC;
      if ("googlePlay" !== (0, wC.getBillingStore)() || null === FC || 0 === FC.actions.changeTo.length || !(0, wC.storeChangesPlansHere)()) return GC;
      const zC = (0, IC.F)(FC.info.productId) === IC.x[0];
      return {
        ...GC,
        googlePlay: zC ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function pC(CC) {
      let {
        management: FC,
        backsMemberships: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)();
      return (0, yC.jsx)(gC.e, {
        management: FC,
        name: IC("memberCores:planName"),
        cancelSubtitleKeys: zC ? kC : void 0,
        storePageKeys: vC(FC)
      })
    }
  },
  11010: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(1598);

    function wC(CC) {
      return 6e4 * Math.ceil(CC / 6e4)
    }

    function cC(CC, FC, zC) {
      return (0, IC.i)(CC, FC, wC(zC), {
        month: "short",
        day: "numeric"
      })
    }
  },
  8811: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(2009),
      yC = zC(6104),
      kC = zC(921),
      GC = zC(6071),
      vC = zC(7335),
      pC = zC(1449);

    function nC(CC) {
      let {
        game: FC,
        defer: zC = !1
      } = CC;
      const IC = (0, kC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nC = (0, GC.h)(FC, IC),
        MC = (0, yC.e)(nC, {
          defer: zC
        }),
        NC = void 0 !== MC.blurhash;
      return (0, pC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MC.isLoading && !NC && (0, pC.jsx)(gC.b, {
          loaderType: "Secondary"
        }), !MC.failed && (null !== MC.src || NC) && (0, pC.jsx)("div", {
          className: wC()("SchematicImage", vC.j, {
            SchematicImageFadeIn: MC.fadeIn && !NC
          }),
          style: (0, vC.h)(MC),
          children: (0, pC.jsx)(vC.d, {
            image: MC
          })
        }), MC.failed && (0, pC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, pC.jsx)(cC.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10988: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(162),
      yC = zC(2107),
      kC = zC(2028),
      GC = zC(2068),
      vC = zC(8811),
      pC = zC(5868),
      nC = zC(1449);
    const MC = (0, cC.memo)((function(CC) {
      let {
        entry: {
          game: FC
        },
        lit: zC,
        analyticsValue: IC,
        onClick: MC
      } = CC;
      const {
        schematicId: NC,
        name: iC
      } = FC, tC = (0, cC.useRef)(null), JC = (0, pC.i)(tC);
      return (0, nC.jsx)("li", {
        ref: tC,
        className: wC()("MemberCoresGameTile", {
          MemberCoresGameTileLit: zC
        }),
        children: (0, nC.jsxs)(GC.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, yC.w)((0, gC.A)(NC), FC),
          showPress: !0,
          title: iC,
          ...(0, kC.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: IC
          }),
          onClick: MC,
          children: [(0, nC.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, nC.jsx)(vC.c, {
              game: FC,
              defer: !JC
            })
          }), (0, nC.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: iC
          })]
        })
      })
    }));

    function NC(CC) {
      let {
        games: FC,
        layout: zC,
        joinable: IC,
        analyticsValue: cC,
        onClick: gC
      } = CC;
      return (0, nC.jsx)("ul", {
        className: wC()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === zC,
          MemberCoresGameTilesFew: "card" === zC && FC.length <= 3
        }),
        children: FC.map((CC => {
          var FC;
          return (0, nC.jsx)(MC, {
            entry: CC,
            lit: null !== (FC = null === IC || void 0 === IC ? void 0 : IC(CC)) && void 0 !== FC && FC,
            analyticsValue: cC,
            onClick: gC
          }, CC.game.schematicId)
        }))
      })
    }
  },
  11001: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      d: () => fC,
      e: () => JC
    });
    var IC = zC(81),
      wC = zC(2883),
      cC = zC(2846),
      gC = zC(10954),
      yC = zC(10961),
      kC = zC(5639),
      GC = zC(2052),
      vC = zC(1479),
      pC = zC(2874);

    function nC(CC, FC) {
      const [zC] = FC;
      if (void 0 === zC) return null;
      return {
        games: CC,
        levels: FC.map((CC => {
          let {
            cores: FC
          } = CC;
          return FC
        })),
        smallestPlan: zC.pkg
      }
    }

    function MC(CC, FC) {
      var zC;
      const IC = null !== (zC = CC.settledGames) && void 0 !== zC ? zC : null;
      if (null === IC) return null;
      if (!FC) return CC.gamesOnly ??= {
        games: IC,
        plans: []
      }, CC.gamesOnly;
      const wC = CC.settledPlans;
      return void 0 === wC ? null : (CC.withPlans ??= {
        games: IC,
        plans: wC
      }, CC.withPlans)
    }
    const NC = new class {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = CC, this.fetchPlans = FC, this.now = zC, this.current = null
      }
      peek(CC) {
        const FC = this.fresh();
        return null === FC ? null : MC(FC, CC)
      }
      async load(CC) {
        var FC;
        const zC = null !== (FC = this.fresh()) && void 0 !== FC ? FC : this.start();
        return CC && (zC.plans ??= this.fetchPlans().then((CC => (zC.settledPlans = CC, CC)))), await Promise.all([zC.games, CC ? zC.plans : null]), MC(zC, CC)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const CC = {
          staleAt: this.now() + pC.c,
          games: this.fetchGames().then((FC => {
            let {
              games: zC
            } = FC;
            return CC.settledGames = zC, zC
          }), (FC => (console.error("MemberCores: loading the games to spend MemberCores in failed:", FC), CC.settledGames = null, CC.staleAt = this.now() + 6e4, null)))
        };
        return this.current = CC, CC
      }
    }((async () => await GC.d.makeSocialApiRequest("/social/membercore-games", await vC.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, yC.f)(await (0, kC.j)(wC.I))));

    function iC() {
      if (!(0, cC.memberCorePlansSold)()) return;
      NC.load(!0);
      const {
        data: CC,
        failed: FC
      } = gC.d.getState();
      null !== CC || FC || gC.d.refreshUnlessFetching()
    }

    function tC(CC, FC) {
      const [zC, wC] = (0, IC.useState)((() => CC ? NC.peek(FC) : null));
      return (0, IC.useEffect)((() => {
        if (!CC) return;
        let zC = !1;
        return NC.load(FC).then((CC => {
          zC || wC(CC)
        })), () => {
          zC = !0
        }
      }), [CC, FC]), CC ? zC : null
    }

    function JC() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const FC = (0, cC.useMemberCorePlansSold)(),
        zC = tC(CC && FC, !0);
      return (0, IC.useMemo)((() => null === zC ? null : nC(zC.games, zC.plans)), [zC])
    }

    function fC() {
      var CC, FC;
      return null !== (CC = null === (FC = tC(!0, !1)) || void 0 === FC ? void 0 : FC.games) && void 0 !== CC ? CC : null
    }
  },
  10954: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      e: () => nC,
      h: () => pC
    });
    var IC = zC(81),
      wC = zC(3467),
      cC = zC(2052),
      gC = zC(2239),
      yC = zC(1473),
      kC = zC(1479);
    class GC extends wC.d {
      constructor() {
        super("MemberCore delegations", ((CC, FC) => cC.d.makeSocialApiRequest("/social/membercores/mine", CC, {}, {
          retries: FC ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(gC.b, "memberships")
      }
      async end(CC) {
        const FC = {
            delegationId: CC
          },
          zC = await this.send("/social/membercores/end", FC);
        return "ended" === zC.outcome && this.refresh(), zC
      }
      async endLockNow(CC) {
        const FC = {
          delegationId: CC
        };
        await this.send("/social/membercores/end-lock-now", FC), this.refresh()
      }
      async send(CC, FC) {
        return await cC.d.makeSocialApiRequest(CC, await kC.userContextManager.getCurrentUserContext(), FC, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const vC = new GC;

    function pC() {
      const {
        userContext: CC
      } = (0, yC.d)();
      (0, IC.useEffect)((() => vC.refetchWhileShown()), []);
      const FC = (0, wC.k)(vC, !0);
      return FC.accountId === CC.whamm ? FC : {
        ...FC,
        data: null
      }
    }

    function nC(CC, FC) {
      return null !== CC && 0 === CC.ownedCores && FC.loaded && null === FC.subscription
    }
  },
  10961: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => GC,
      f: () => gC,
      j: () => vC,
      m: () => yC,
      p: () => cC
    });
    var IC = zC(2883),
      wC = zC(10963);

    function cC(CC, FC) {
      var zC;
      return null !== (zC = CC.find((CC => CC.cores >= FC))) && void 0 !== zC ? zC : null
    }

    function gC(CC) {
      return CC.flatMap((CC => {
        const FC = (0, IC.F)(CC.productId);
        return null === FC ? (console.warn(`Billing: the MemberCores placement sells ${CC.productId}, which is no MemberCore plan`), []) : [{
          cores: FC,
          pkg: CC
        }]
      })).sort(((CC, FC) => CC.cores - FC.cores))
    }
    const yC = {
      entitlementId: IC.C,
      placementId: IC.I
    };

    function kC(CC) {
      return CC.flatMap((CC => {
        const FC = (0, IC.F)(CC);
        return null === FC ? (console.warn(`Billing: a MemberCore subscription can change to ${CC}, which is no MemberCore plan`), []) : [FC]
      }))
    }

    function GC(CC, FC) {
      return CC.filter((CC => FC.includes(CC.cores)))
    }

    function vC(CC, FC, zC) {
      if (null === CC) return new Map;
      let IC = [];
      return CC.date.renews ? null !== FC && (IC = (0, wC.b)(zC, FC)) : IC = zC, new Map(IC.map((FC => {
        let {
          delegationId: zC
        } = FC;
        return [zC, CC.date.at]
      })))
    }
  },
  10967: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      f: () => MC,
      j: () => nC
    });
    var IC = zC(81),
      wC = zC(2883),
      cC = zC(5988),
      gC = zC(2846),
      yC = zC(10954),
      kC = zC(10961),
      GC = zC(6223);

    function vC(CC) {
      return null !== CC && CC.info.store === (0, gC.getBillingStore)()
    }

    function pC(CC) {
      return (0, IC.useMemo)((() => null === CC ? [] : (0, kC.b)(CC)), [CC])
    }

    function nC(CC) {
      let {
        subscription: FC,
        reload: zC
      } = CC;
      const IC = pC(vC(FC) && (0, gC.storeChangesPlansHere)() ? FC.actions.changeTo : null);
      return null === FC || 0 === IC.length ? null : {
        subscription: FC,
        levels: IC,
        reload: zC
      }
    }

    function MC(CC) {
      let {
        subscription: FC
      } = CC;
      const zC = vC(FC),
        IC = pC(zC ? FC.actions.changeAtRenewalTo : null),
        cC = zC ? FC.info.pendingProductId : null,
        gC = null === cC ? null : (0, wC.F)(cC);
      return null === FC || 0 === IC.length && null === gC ? null : {
        subscription: FC,
        levels: IC,
        movingTo: gC
      }
    }
    const NC = {
      placementId: wC.I,
      plan: {
        item: wC.I
      },
      loadPreview: null
    };

    function iC(CC) {
      let {
        inPopup: FC = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const zC = (0, gC.useMemberCorePlansSold)(),
        {
          offer: vC,
          purchaseUnderWay: pC,
          notice: nC,
          subscribeHeld: MC,
          mountedRef: iC,
          checkOut: tC,
          retry: JC
        } = (0, GC.h)(NC, CC),
        [fC, UC] = (0, IC.useState)(!1);
      let SC = null;
      async function PC(CC) {
        if (!(0, cC.g)() || FC) return !0;
        UC(!0);
        const zC = await (0, cC.k)((0, wC.E)(CC.cores), CC.pkg);
        return iC.current && UC(!1), zC && iC.current
      }
      return zC && "unavailable" !== (null === vC || void 0 === vC ? void 0 : vC.kind) ? "loaded" === (null === vC || void 0 === vC ? void 0 : vC.kind) && (SC = (0, kC.f)(vC.packages)) : SC = [], {
        plans: SC,
        loadFailed: zC && "loadFailed" === (null === vC || void 0 === vC ? void 0 : vC.kind),
        retry: JC,
        purchaseUnderWay: pC || fC,
        subscribeHeld: MC,
        notice: nC,
        subscribePlan: async function(CC, FC) {
          if (!await PC(CC)) return null;
          const zC = await tC(CC.pkg, FC);
          return "completed" === (null === zC || void 0 === zC ? void 0 : zC.kind) && yC.d.refresh(), zC
        },
        changePlan: async function(CC, FC, zC) {
          if (!await PC(FC)) return null;
          const IC = await tC(FC.pkg, zC, CC.subscription.key);
          return "completed" === (null === IC || void 0 === IC ? void 0 : IC.kind) && (yC.d.refresh(), iC.current && CC.reload()), IC
        }
      }
    }
  },
  10975: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC,
      g: () => PC
    });
    var IC = zC(81),
      wC = zC(5667),
      cC = zC(5658),
      gC = zC(156),
      yC = zC(1473),
      kC = zC(2239),
      GC = zC(2846),
      vC = zC(5745),
      pC = zC(6024),
      nC = zC(6032),
      MC = zC(6004),
      NC = zC(5639),
      iC = zC(5645);

    function tC(CC, FC) {
      let {
        customerInfo: zC
      } = CC;
      const IC = (0, gC.b)(zC.entitlements, FC);
      if (void 0 !== IC) return Object.entries(zC.subscriptions).find((CC => {
        let [, FC] = CC;
        return FC.productId === IC.productId && FC.store === IC.store && !(0, wC.g)(FC.status)
      }))
    }

    function JC(CC) {
      var FC;
      return null !== (FC = CC.pendingProductId) && void 0 !== FC ? FC : CC.productId
    }

    function fC(CC, FC, zC, IC) {
      var wC, yC;
      const kC = (0, MC.b)(CC.customerInfo, FC, IC),
        vC = null === kC ? void 0 : tC(CC, FC);
      if (null === kC || void 0 === vC) return null;
      const [nC, NC] = vC, iC = (0, GC.getBillingStore)(), fC = (0, GC.getBillingSurface)(), UC = JC(NC), SC = NC.store === iC && null !== (wC = zC.find((CC => CC.productId === UC))) && void 0 !== wC ? wC : null;
      return {
        key: nC,
        info: NC,
        actions: (0, pC.q)(null !== (yC = (0, gC.b)(CC.actions, nC)) && void 0 !== yC ? yC : cC.n, NC, fC),
        date: kC,
        pkg: SC,
        storePage: (0, pC.n)(NC, fC)
      }
    }

    function UC(CC, FC) {
      const zC = (0, iC.getBillingClient)();
      switch (FC) {
        case "cancel":
          return zC.cancelSubscription(CC);
        case "resume":
          return zC.resumeSubscription(CC);
        default:
          return zC.changeSubscriptionAtRenewal(CC, FC.changeAtRenewalTo)
      }
    }
    async function SC(CC) {
      var FC, zC;
      const [IC, wC] = await Promise.all([(0, iC.getBillingClient)().getSubscriptions(), null === CC ? [] : (0, NC.j)(CC.placementId)]), cC = void 0 === (null === CC || void 0 === CC ? void 0 : CC.renewalPlacementIdOf) ? void 0 : tC(IC, CC.entitlementId), gC = void 0 === cC ? null : null !== (FC = null === CC || void 0 === CC || null === (zC = CC.renewalPlacementIdOf) || void 0 === zC ? void 0 : zC.call(CC, JC(cC[1]))) && void 0 !== FC ? FC : null;
      return [IC, null === gC ? wC : await (0, NC.j)(gC)]
    }

    function PC(CC, FC) {
      var zC;
      const {
        userContext: wC
      } = (0, yC.d)(), cC = (0, GC.usePurchasesAllowed)(), gC = FC && cC, pC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.placementId) && void 0 !== zC ? zC : null, MC = (0, IC.useRef)(CC);
      MC.current = CC;
      const [NC, iC] = (0, IC.useState)(null), [tC, JC] = (0, IC.useState)(!1), [PC, WC] = (0, IC.useState)(!1), [VC, aC] = (0, IC.useState)(null), [HC, RC] = (0, IC.useState)(0);
      (0, IC.useEffect)((() => {
        if (!gC) return;
        let CC = !1;
        const FC = () => {
          SC(MC.current).then((FC => {
            let [zC, IC] = FC;
            CC || (iC({
              for: wC,
              answer: zC,
              packages: IC
            }), JC(!1))
          }), (FC => {
            console.error("Billing: loading the player's subscriptions failed:", FC), CC || JC(!0)
          }))
        };
        FC();
        const zC = kC.b.addRefetchListener("billing", FC);
        return () => {
          CC = !0, zC()
        }
      }), [gC, wC, pC, HC]);
      const OC = gC && null !== CC && null !== NC && NC.for === wC,
        bC = OC ? fC(NC.answer, CC.entitlementId, NC.packages, Date.now()) : null;
      const xC = gC && null !== CC && tC;
      return {
        subscription: bC,
        loaded: OC,
        loading: gC && null !== CC && !OC && !xC,
        loadFailed: xC,
        busy: PC,
        errorKey: VC,
        change: async function(CC, FC) {
          if (null === bC || PC || (0, nC.b)(wC)) return !1;
          if (void 0 !== FC && !await FC()) return !1;
          WC(!0), aC(null);
          try {
            const FC = await UC(bC.key, CC);
            return iC((CC => null === CC ? null : {
              ...CC,
              for: wC,
              answer: FC
            })), (0, vC.f)(), !1
          } catch (zC) {
            return (0, nC.g)(zC, aC), !0
          } finally {
            WC(!1)
          }
        },
        openManagePage: async function() {
          if (null !== bC && !PC && !(0, nC.b)(wC)) {
            WC(!0), aC(null);
            try {
              await (0, nC.f)(bC.key)
            } catch (CC) {
              (0, nC.g)(CC, aC)
            } finally {
              WC(!1)
            }
          }
        },
        reload: function() {
          JC(!1), RC((CC => CC + 1))
        }
      }
    }
  },
  10963: (CC, FC, zC) => {
    function IC(CC) {
      let FC = 0;
      for (const {
          cores: zC
        }
        of CC) FC += zC;
      return FC
    }

    function wC(CC, FC) {
      let zC = IC(CC);
      const wC = [],
        cC = [...CC].sort(((CC, FC) => FC.startedAt - CC.startedAt));
      for (const IC of cC) {
        if (zC <= FC) break;
        wC.push(IC), zC -= IC.cores
      }
      return wC
    }
    zC.d(FC, {
      b: () => wC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);