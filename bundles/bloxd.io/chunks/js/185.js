export const id = 185;
export const ids = [185];
export const modules = {
  10798: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(2883),
      vD = aD(144),
      nD = aD(2116),
      sD = aD(10754),
      ID = aD(1522),
      uD = aD(1870),
      yD = aD(2079),
      SD = aD(8683),
      CD = aD(2012),
      FD = aD(10800),
      jD = aD(1435);
    const VD = (0, kD.memo)((function(DD) {
      var ED;
      let {
        delegation: aD,
        endsAt: cD,
        compact: VD = !1
      } = DD;
      const {
        t: eD,
        selectedLanguage: bD
      } = (0, ID.H)(), [WD, wD] = (0, kD.useState)(!1), [MD, AD] = (0, kD.useState)(null), {
        delegationId: PD,
        game: ND,
        membershipName: GD,
        cores: tD,
        lockedUntil: KD,
        unlocked: HD
      } = aD, QD = null !== (ED = null === ND || void 0 === ND ? void 0 : ND.name) && void 0 !== ED ? ED : eD("memberCores:unavailableGame"), rD = (0, TD.L)(tD), qD = HD || Date.now() >= KD, BD = DD => eD("memberCores:lockedUntil", {
        date: (0, FD.e)(bD.code, "memberCores:lockedUntil", DD)
      });
      let JD = null;
      null !== cD ? JD = eD("memberCores:endsOn", {
        date: (0, FD.e)(bD.code, "memberCores:endsOn", cD)
      }) : qD || (JD = BD(KD));
      const RD = async () => {
        var DD;
        if (await async function(DD, ED, aD) {
            return !0 === await uD.NotificationProvider.showPromptPopup({
              title: null === ED ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: DD,
                  game: ED
                },
                subtitle: {
                  cores: aD
                },
                cancelText: {
                  membership: DD
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(GD, null !== (DD = null === ND || void 0 === ND ? void 0 : ND.name) && void 0 !== DD ? DD : null, rD)) {
          wD(!0), AD(null);
          try {
            const DD = await sD.d.end(PD);
            "locked" === DD.outcome && AD(BD(DD.lockedUntil))
          } catch (ED) {
            console.error("MemberCores: ending a delegation failed:", ED), AD(eD("memberCores:endFailed"))
          } finally {
            wD(!1)
          }
        }
      };
      return (0, jD.jsxs)("div", {
        className: mD()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: VD
        }),
        children: [!VD && null !== ND && (0, jD.jsx)(yD.LinkPreserveSearch, {
          "aria-label": ND.name,
          to: (0, nD.y)((0, vD.t)(ND.schematicId), null === ND.urlId ? null : {
            urlId: ND.urlId,
            name: ND.name
          }),
          children: (0, jD.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, jD.jsx)(SD.d, {
              game: ND
            })
          })
        }), !VD && null === ND && (0, jD.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, jD.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, jD.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: GD
          }), (0, jD.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: QD
          }), (0, jD.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === JD ? rD : `${rD} \xb7 ${JD}`
          }), null !== MD && (0, jD.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: MD
          })]
        }), (0, jD.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [qD && (0, jD.jsx)(CD.R, {
            className: "MemberCoreDelegationButton",
            loading: WD,
            padDestructive: !0,
            onClick: () => {
              RD()
            },
            children: eD("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10810: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD,
      g: () => WD,
      j: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(2883),
      vD = aD(5903),
      nD = aD(10758),
      sD = aD(1522),
      ID = aD(5819),
      uD = aD(5847),
      yD = aD(4904),
      SD = aD(6136),
      CD = aD(2012),
      FD = aD(6140),
      jD = aD(1435);

    function VD(DD, ED) {
      var aD, cD, mD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === DD ? null : null !== (aD = null !== (cD = null !== (mD = DD.find((DD => DD.cores === ED))) && void 0 !== mD ? mD : (0, nD.o)(DD, kD)) && void 0 !== cD ? cD : DD.at(-1)) && void 0 !== aD ? aD : null
    }

    function eD(DD) {
      var ED;
      let {
        plans: aD,
        loadingLevels: cD = TD.C,
        actionLabel: mD,
        busy: nD,
        paymentPending: yD = !1,
        notice: eD,
        closed: WD = !1,
        analyticsClick: wD,
        quiet: MD = !1,
        startOnCores: AD = 0,
        OC: PD,
        onChoose: ND
      } = DD;
      const {
        t: GD
      } = (0, sD.H)(), tD = MD ? CD.h : CD.m, [KD, HD] = (0, kD.useState)(null), QD = void 0 === PD ? KD : PD.cores, rD = VD(aD, QD, AD), qD = null === rD ? "\u2026" : (0, vD.d)(GD, rD.pkg, "short"), BD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.map((DD => ({
        cores: DD.cores,
        pkg: DD.pkg
      })))) && void 0 !== ED ? ED : cD.map((DD => ({
        cores: DD,
        pkg: null
      })));
      return (0, jD.jsxs)(jD.Fragment, {
        children: [(0, jD.jsx)("div", {
          className: "MemberCorePlans",
          children: BD.map((DD => {
            let {
              cores: ED,
              pkg: cD
            } = DD;
            return (0, jD.jsx)(bD, {
              cores: ED,
              pkg: cD,
              picked: !WD && ED === (null === rD || void 0 === rD ? void 0 : rD.cores),
              off: WD,
              disabled: null === aD || nD || yD || WD,
              onPick: void 0 === PD ? HD : PD.set
            }, ED)
          }))
        }), (0, jD.jsx)(tD, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === rD || yD || WD,
          loading: nD,
          onClick: () => {
            const DD = rD;
            HD(DD.cores), ND(DD)
          },
          analyticsClick: wD,
          children: (0, jD.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, jD.jsx)("span", {
              children: (0, jD.jsx)(FD.c, {
                label: mD(qD),
                price: null === rD ? qD : (0, ID.e)(rD.pkg)
              })
            }), (0, jD.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: GD("payments:recurring")
            })]
          })
        }), (0, jD.jsx)(uD.e, {
          notice: eD,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === eD || void 0 === eD ? void 0 : eD.offersRestore) && (0, jD.jsx)(SD.e, {})]
      })
    }
    const bD = (0, kD.memo)((function(DD) {
      let {
        cores: ED,
        pkg: aD,
        picked: cD,
        off: kD,
        disabled: nD,
        onPick: uD
      } = DD;
      const {
        t: SD
      } = (0, sD.H)(), CD = null === aD ? null : {
        price: (0, ID.e)(aD),
        label: (0, vD.d)(SD, aD, "short")
      };
      return (0, jD.jsxs)("button", {
        type: "button",
        className: mD()("MemberCorePlan", {
          Selected: cD,
          Off: kD
        }),
        "aria-pressed": cD,
        "aria-label": null === CD ? (0, TD.L)(ED) : `${(0,TD.L)(ED)}, ${CD.label}`,
        disabled: nD,
        onClick: () => {
          uD(ED)
        },
        children: [(0, jD.jsx)(yD.b, {
          amount: ED,
          className: "MemberCorePlanCount"
        }), (0, jD.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === CD && "\u2026", null !== CD && (0, jD.jsx)(FD.c, {
            ...CD
          })]
        })]
      })
    }));

    function WD(DD) {
      let {
        retry: ED
      } = DD;
      return (0, jD.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, jD.jsx)(uD.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: ED,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10818: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD
    });
    var cD = aD(2852),
      mD = aD(10758),
      kD = aD(5658),
      TD = aD(5756),
      vD = aD(10769),
      nD = aD(1522),
      sD = aD(10810),
      ID = aD(1435);

    function uD(DD) {
      let {
        upgrading: ED,
        quiet: aD = !1,
        OC: uD,
        startOnCores: yD = 0,
        saysWhyClosed: SD = !0
      } = DD;
      const {
        t: CD
      } = (0, nD.H)(), {
        plans: FD,
        loadFailed: jD,
        retry: VD,
        purchaseUnderWay: eD,
        subscribeHeld: bD,
        notice: WD,
        changePlan: wD
      } = (0, vD.e)(TD.d), MD = null === FD ? null : (0, mD.f)(FD, ED.levels), AD = ED.subscription.actions.planChangedToday;
      return jD ? (0, ID.jsx)(sD.g, {
        retry: VD
      }) : 0 === (null === MD || void 0 === MD ? void 0 : MD.length) ? null : (0, ID.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, ID.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: CD("memberCores:biggerPlans")
        }), (0, ID.jsx)("div", {
          className: "MemberCoresNote",
          children: CD((PD = (0, cD.getBillingStore)(), "googlePlay" === PD ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === PD ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, ID.jsx)(sD.e, {
          plans: MD,
          loadingLevels: ED.levels,
          quiet: aD,
          OC: uD,
          startOnCores: !0 === (null === MD || void 0 === MD ? void 0 : MD.some((DD => DD.cores >= yD))) ? yD : 0,
          actionLabel: DD => CD("payments:upgrade", {
            price: DD
          }),
          busy: eD,
          paymentPending: bD,
          notice: null !== WD && void 0 !== WD ? WD : AD && SD ? {
            kind: "info",
            key: kD.f
          } : null,
          closed: AD,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: DD => {
            wD(ED, DD, "memberCores").then((DD => {
              "failed" === (null === DD || void 0 === DD ? void 0 : DD.kind) && DD.errorKey === kD.d && ED.reload()
            }))
          }
        })]
      });
      var PD
    }
  },
  10807: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD
    });
    var cD = aD(1522),
      mD = aD(4904),
      kD = aD(1435);

    function TD(DD) {
      let {
        mine: ED,
        amountClassName: aD
      } = DD;
      const {
        t: TD
      } = (0, cD.H)();
      return (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsx)(mD.b, {
          amount: ED.freeCores,
          className: aD
        }), TD(1 === ED.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(ED.ownedCores)
        })]
      })
    }
  },
  10786: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD
    });
    var cD = aD(2883),
      mD = aD(2852),
      kD = aD(1522),
      TD = aD(5937),
      vD = aD(1435);
    const nD = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      sD = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function ID(DD) {
      let {
        subscription: ED
      } = DD;
      if ("googlePlay" !== (0, mD.getBillingStore)() || null === ED || 0 === ED.actions.changeTo.length || !(0, mD.storeChangesPlansHere)()) return sD;
      const aD = (0, cD.P)(ED.info.productId) === cD.C[0];
      return {
        ...sD,
        googlePlay: aD ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function uD(DD) {
      let {
        management: ED,
        backsMemberships: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)();
      return (0, vD.jsx)(TD.g, {
        management: ED,
        name: cD("memberCores:planName"),
        cancelSubtitleKeys: aD ? nD : void 0,
        storePageKeys: ID(ED)
      })
    }
  },
  10800: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(1522);

    function mD(DD, ED, aD) {
      return (0, cD.d)(DD, ED, function(DD) {
        return 6e4 * Math.ceil(DD / 6e4)
      }(aD), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10789: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => CD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(144),
      vD = aD(2116),
      nD = aD(2040),
      sD = aD(2079),
      ID = aD(8683),
      uD = aD(5779),
      yD = aD(1435);
    const SD = (0, kD.memo)((function(DD) {
      let {
        entry: {
          game: ED
        },
        lit: aD,
        analyticsValue: cD,
        onClick: SD
      } = DD;
      const {
        schematicId: CD,
        name: FD
      } = ED, jD = (0, kD.useRef)(null), VD = (0, uD.h)(jD);
      return (0, yD.jsx)("li", {
        ref: jD,
        className: mD()("MemberCoresGameTile", {
          MemberCoresGameTileLit: aD
        }),
        children: (0, yD.jsxs)(sD.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, vD.y)((0, TD.t)(CD), ED),
          showPress: !0,
          title: FD,
          ...(0, nD.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: cD
          }),
          onClick: SD,
          children: [(0, yD.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, yD.jsx)(ID.d, {
              game: ED,
              defer: !VD
            })
          }), (0, yD.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: FD
          })]
        })
      })
    }));

    function CD(DD) {
      let {
        games: ED,
        layout: aD,
        joinable: cD,
        analyticsValue: kD,
        onClick: TD
      } = DD;
      return (0, yD.jsx)("ul", {
        className: mD()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === aD,
          MemberCoresGameTilesFew: "card" === aD && ED.length <= 3
        }),
        children: ED.map((DD => {
          var ED;
          return (0, yD.jsx)(SD, {
            entry: DD,
            lit: null !== (ED = null === cD || void 0 === cD ? void 0 : cD(DD)) && void 0 !== ED && ED,
            analyticsValue: kD,
            onClick: TD
          }, DD.game.schematicId)
        }))
      })
    }
  },
  10795: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => CD,
      i: () => VD,
      l: () => jD
    });
    var cD = aD(70),
      mD = aD(2883),
      kD = aD(2852),
      TD = aD(10754),
      vD = aD(10758),
      nD = aD(5539),
      sD = aD(2062),
      ID = aD(1456),
      uD = aD(2881);

    function yD(DD, ED) {
      var aD;
      const cD = null !== (aD = DD.settledGames) && void 0 !== aD ? aD : null;
      if (null === cD) return null;
      if (!ED) return DD.gamesOnly ??= {
        games: cD,
        plans: []
      }, DD.gamesOnly;
      const mD = DD.settledPlans;
      return void 0 === mD ? null : (DD.withPlans ??= {
        games: cD,
        plans: mD
      }, DD.withPlans)
    }
    const SD = new class {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = DD, this.fetchPlans = ED, this.now = aD, this.current = null
      }
      peek(DD) {
        const ED = this.fresh();
        return null === ED ? null : yD(ED, DD)
      }
      async load(DD) {
        var ED;
        const aD = null !== (ED = this.fresh()) && void 0 !== ED ? ED : this.start();
        return DD && (aD.plans ??= this.fetchPlans().then((DD => (aD.settledPlans = DD, DD)))), await Promise.all([aD.games, DD ? aD.plans : null]), yD(aD, DD)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const DD = {
          staleAt: this.now() + uD.c,
          games: this.fetchGames().then((ED => {
            let {
              games: aD
            } = ED;
            return DD.settledGames = aD, aD
          }), (ED => (console.error("MemberCores: loading the games to spend MemberCores in failed:", ED), DD.settledGames = null, DD.staleAt = this.now() + 6e4, null)))
        };
        return this.current = DD, DD
      }
    }((async () => await sD.b.makeSocialApiRequest("/social/membercore-games", await ID.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, vD.h)(await (0, nD.i)(mD.T))));

    function CD() {
      if (!(0, kD.memberCorePlansSold)()) return;
      SD.load(!0);
      const {
        data: DD,
        failed: ED
      } = TD.d.getState();
      null !== DD || ED || TD.d.refreshUnlessFetching()
    }

    function FD(DD, ED) {
      const [aD, mD] = (0, cD.useState)((() => DD ? SD.peek(ED) : null));
      return (0, cD.useEffect)((() => {
        if (!DD) return;
        let aD = !1;
        return SD.load(ED).then((DD => {
          aD || mD(DD)
        })), () => {
          aD = !0
        }
      }), [DD, ED]), DD ? aD : null
    }

    function jD() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const ED = (0, kD.useMemberCorePlansSold)(),
        aD = FD(DD && ED, !0);
      return (0, cD.useMemo)((() => null === aD ? null : function(DD, ED) {
        const [aD] = ED;
        return void 0 === aD ? null : {
          games: DD,
          levels: ED.map((DD => {
            let {
              cores: ED
            } = DD;
            return ED
          })),
          smallestPlan: aD.pkg
        }
      }(aD.games, aD.plans)), [aD])
    }

    function VD() {
      var DD, ED;
      return null !== (DD = null === (ED = FD(!0, !1)) || void 0 === ED ? void 0 : ED.games) && void 0 !== DD ? DD : null
    }
  },
  10754: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => yD,
      h: () => uD
    });
    var cD = aD(70),
      mD = aD(3388),
      kD = aD(2062),
      TD = aD(2246),
      vD = aD(1454),
      nD = aD(1456);
    class sD extends mD.e {
      constructor() {
        super("MemberCore delegations", ((DD, ED) => kD.b.makeSocialApiRequest("/social/membercores/mine", DD, {}, {
          retries: ED ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(TD.b, "memberships")
      }
      async end(DD) {
        const ED = {
            delegationId: DD
          },
          aD = await this.send("/social/membercores/end", ED);
        return "ended" === aD.outcome && this.refresh(), aD
      }
      async endLockNow(DD) {
        const ED = {
          delegationId: DD
        };
        await this.send("/social/membercores/end-lock-now", ED), this.refresh()
      }
      async send(DD, ED) {
        return await kD.b.makeSocialApiRequest(DD, await nD.userContextManager.getCurrentUserContext(), ED, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const ID = new sD;

    function uD() {
      const {
        userContext: DD
      } = (0, vD.d)();
      (0, cD.useEffect)((() => ID.refetchWhileShown()), []);
      const ED = (0, mD.i)(ID, !0);
      return ED.accountId === DD.whamm ? ED : {
        ...ED,
        data: null
      }
    }

    function yD(DD, ED) {
      return null !== DD && 0 === DD.ownedCores && ED.loaded && null === ED.subscription
    }
  },
  10758: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      f: () => sD,
      h: () => TD,
      i: () => ID,
      k: () => vD,
      o: () => kD
    });
    var cD = aD(2883),
      mD = aD(10762);

    function kD(DD, ED) {
      var aD;
      return null !== (aD = DD.find((DD => DD.cores >= ED))) && void 0 !== aD ? aD : null
    }

    function TD(DD) {
      return DD.flatMap((DD => {
        const ED = (0, cD.P)(DD.productId);
        return null === ED ? (console.warn(`Billing: the MemberCores placement sells ${DD.productId}, which is no MemberCore plan`), []) : [{
          cores: ED,
          pkg: DD
        }]
      })).sort(((DD, ED) => DD.cores - ED.cores))
    }
    const vD = {
      entitlementId: cD.H,
      placementId: cD.T
    };

    function nD(DD) {
      return DD.flatMap((DD => {
        const ED = (0, cD.P)(DD);
        return null === ED ? (console.warn(`Billing: a MemberCore subscription can change to ${DD}, which is no MemberCore plan`), []) : [ED]
      }))
    }

    function sD(DD, ED) {
      return DD.filter((DD => ED.includes(DD.cores)))
    }

    function ID(DD, ED, aD) {
      if (null === DD) return new Map;
      let cD = [];
      return DD.date.renews ? null !== ED && (cD = (0, mD.e)(aD, ED)) : cD = aD, new Map(cD.map((ED => {
        let {
          delegationId: aD
        } = ED;
        return [aD, DD.date.at]
      })))
    }
  },
  10769: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      g: () => SD,
      k: () => yD
    });
    var cD = aD(70),
      mD = aD(2883),
      kD = aD(5901),
      TD = aD(2852),
      vD = aD(10754),
      nD = aD(10758),
      sD = aD(6127);

    function ID(DD) {
      return null !== DD && DD.info.store === (0, TD.getBillingStore)()
    }

    function uD(DD) {
      return (0, cD.useMemo)((() => null === DD ? [] : (0, nD.e)(DD)), [DD])
    }

    function yD(DD) {
      let {
        subscription: ED,
        reload: aD
      } = DD;
      const cD = uD(ID(ED) && (0, TD.storeChangesPlansHere)() ? ED.actions.changeTo : null);
      return null === ED || 0 === cD.length ? null : {
        subscription: ED,
        levels: cD,
        reload: aD
      }
    }

    function SD(DD) {
      let {
        subscription: ED
      } = DD;
      const aD = ID(ED),
        cD = uD(aD ? ED.actions.changeAtRenewalTo : null),
        kD = aD ? ED.info.pendingProductId : null,
        TD = null === kD ? null : (0, mD.P)(kD);
      return null === ED || 0 === cD.length && null === TD ? null : {
        subscription: ED,
        levels: cD,
        movingTo: TD
      }
    }
    const CD = {
      placementId: mD.T,
      plan: {
        item: mD.T
      },
      loadPreview: null
    };

    function FD(DD) {
      let {
        inPopup: ED = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aD = (0, TD.useMemberCorePlansSold)(),
        {
          offer: ID,
          purchaseUnderWay: uD,
          notice: yD,
          subscribeHeld: SD,
          mountedRef: FD,
          checkOut: jD,
          retry: VD
        } = (0, sD.h)(CD, DD),
        [eD, bD] = (0, cD.useState)(!1);
      let WD = null;
      async function wD(DD) {
        if (!(0, kD.g)() || ED) return !0;
        bD(!0);
        const aD = await (0, kD.h)((0, mD.L)(DD.cores), DD.pkg);
        return FD.current && bD(!1), aD && FD.current
      }
      return aD && "unavailable" !== (null === ID || void 0 === ID ? void 0 : ID.kind) ? "loaded" === (null === ID || void 0 === ID ? void 0 : ID.kind) && (WD = (0, nD.h)(ID.packages)) : WD = [], {
        plans: WD,
        loadFailed: aD && "loadFailed" === (null === ID || void 0 === ID ? void 0 : ID.kind),
        retry: VD,
        purchaseUnderWay: uD || eD,
        subscribeHeld: SD,
        notice: yD,
        subscribePlan: async function(DD, ED) {
          if (!await wD(DD)) return null;
          const aD = await jD(DD.pkg, ED);
          return "completed" === (null === aD || void 0 === aD ? void 0 : aD.kind) && vD.d.refresh(), aD
        },
        changePlan: async function(DD, ED, aD) {
          if (!await wD(ED)) return null;
          const cD = await jD(ED.pkg, aD, DD.subscription.key);
          return "completed" === (null === cD || void 0 === cD ? void 0 : cD.kind) && (vD.d.refresh(), FD.current && DD.reload()), cD
        }
      }
    }
  },
  10778: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => VD,
      i: () => eD
    });
    var cD = aD(70),
      mD = aD(5571),
      kD = aD(5566),
      TD = aD(140),
      vD = aD(1454),
      nD = aD(2246),
      sD = aD(2852),
      ID = aD(5652),
      uD = aD(5927),
      yD = aD(5929),
      SD = aD(5918),
      CD = aD(5539),
      FD = aD(5550);

    function jD(DD, ED) {
      let {
        customerInfo: aD
      } = DD;
      const cD = (0, TD.b)(aD.entitlements, ED);
      if (void 0 !== cD) return Object.entries(aD.subscriptions).find((DD => {
        let [, ED] = DD;
        return ED.productId === cD.productId && ED.store === cD.store && !(0, mD.m)(ED.status)
      }))
    }

    function VD(DD) {
      var ED;
      return null !== (ED = DD.pendingProductId) && void 0 !== ED ? ED : DD.productId
    }

    function eD(DD, ED) {
      var aD;
      const {
        userContext: mD
      } = (0, vD.d)(), eD = (0, sD.usePurchasesAllowed)(), bD = ED && eD, WD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.placementId) && void 0 !== aD ? aD : null, wD = (0, cD.useRef)(DD);
      wD.current = DD;
      const [MD, AD] = (0, cD.useState)(null), [PD, ND] = (0, cD.useState)(!1), [GD, tD] = (0, cD.useState)(!1), [KD, HD] = (0, cD.useState)(null), [QD, rD] = (0, cD.useState)(0);
      (0, cD.useEffect)((() => {
        if (!bD) return;
        let DD = !1;
        const ED = () => {
          (async function(DD) {
            var ED, aD;
            const [cD, mD] = await Promise.all([(0, FD.getBillingClient)().getSubscriptions(), null === DD ? [] : (0, CD.i)(DD.placementId)]), kD = void 0 === (null === DD || void 0 === DD ? void 0 : DD.renewalPlacementIdOf) ? void 0 : jD(cD, DD.entitlementId), TD = void 0 === kD ? null : null !== (ED = null === DD || void 0 === DD || null === (aD = DD.renewalPlacementIdOf) || void 0 === aD ? void 0 : aD.call(DD, VD(kD[1]))) && void 0 !== ED ? ED : null;
            return [cD, null === TD ? mD : await (0, CD.i)(TD)]
          })(wD.current).then((ED => {
            let [aD, cD] = ED;
            DD || (AD({
              for: mD,
              answer: aD,
              packages: cD
            }), ND(!1))
          }), (ED => {
            console.error("Billing: loading the player's subscriptions failed:", ED), DD || ND(!0)
          }))
        };
        ED();
        const aD = nD.b.addRefetchListener("billing", ED);
        return () => {
          DD = !0, aD()
        }
      }), [bD, mD, WD, QD]);
      const qD = bD && null !== DD && null !== MD && MD.for === mD,
        BD = qD ? function(DD, ED, aD, cD) {
          var mD, vD;
          const nD = (0, SD.d)(DD.customerInfo, ED, cD),
            ID = null === nD ? void 0 : jD(DD, ED);
          if (null === nD || void 0 === ID) return null;
          const [yD, CD] = ID, FD = (0, sD.getBillingStore)(), eD = (0, sD.getBillingSurface)(), bD = VD(CD), WD = CD.store === FD && null !== (mD = aD.find((DD => DD.productId === bD))) && void 0 !== mD ? mD : null;
          return {
            key: yD,
            info: CD,
            actions: (0, uD.q)(null !== (vD = (0, TD.b)(DD.actions, yD)) && void 0 !== vD ? vD : kD.v, CD, eD),
            date: nD,
            pkg: WD,
            storePage: (0, uD.n)(CD, eD)
          }
        }(MD.answer, DD.entitlementId, MD.packages, Date.now()) : null;
      const JD = bD && null !== DD && PD;
      return {
        subscription: BD,
        loaded: qD,
        loading: bD && null !== DD && !qD && !JD,
        loadFailed: JD,
        busy: GD,
        errorKey: KD,
        change: async function(DD, ED) {
          if (null === BD || GD || (0, yD.b)(mD)) return !1;
          if (void 0 !== ED && !await ED()) return !1;
          tD(!0), HD(null);
          try {
            const ED = await
            function(DD, ED) {
              const aD = (0, FD.getBillingClient)();
              switch (ED) {
                case "cancel":
                  return aD.cancelSubscription(DD);
                case "resume":
                  return aD.resumeSubscription(DD);
                default:
                  return aD.changeSubscriptionAtRenewal(DD, ED.changeAtRenewalTo)
              }
            }(BD.key, DD);
            return AD((DD => null === DD ? null : {
              ...DD,
              for: mD,
              answer: ED
            })), (0, ID.h)(), !1
          } catch (aD) {
            return (0, yD.h)(aD, HD), !0
          } finally {
            tD(!1)
          }
        },
        openManagePage: async function() {
          if (null !== BD && !GD && !(0, yD.b)(mD)) {
            tD(!0), HD(null);
            try {
              await (0, yD.f)(BD.key)
            } catch (DD) {
              (0, yD.h)(DD, HD)
            } finally {
              tD(!1)
            }
          }
        },
        reload: function() {
          ND(!1), rD((DD => DD + 1))
        }
      }
    }
  },
  10762: (DD, ED, aD) => {
    function cD(DD, ED) {
      let aD = function(DD) {
        let ED = 0;
        for (const {
            cores: aD
          }
          of DD) ED += aD;
        return ED
      }(DD);
      const cD = [],
        mD = [...DD].sort(((DD, ED) => ED.startedAt - DD.startedAt));
      for (const kD of mD) {
        if (aD <= ED) break;
        cD.push(kD), aD -= kD.cores
      }
      return cD
    }
    aD.d(ED, {
      e: () => cD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);