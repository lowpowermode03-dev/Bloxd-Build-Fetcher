export const id = 174;
export const ids = [174];
export const modules = {
  9977: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(2742),
      UE = XE(769),
      DE = XE(2078),
      qE = XE(9945),
      CE = XE(1530),
      IE = XE(1850),
      cE = XE(2050),
      LE = XE(7961),
      ME = XE(1991),
      eE = XE(9980),
      AE = XE(1412);
    const PE = (0, pE.memo)((function(EE) {
      var mE;
      let {
        delegation: XE,
        compact: uE = !1
      } = EE;
      const {
        t: PE,
        selectedLanguage: oE
      } = (0, CE.F)(), [JE, TE] = (0, pE.useState)(!1), [yE, bE] = (0, pE.useState)(null), {
        delegationId: HE,
        game: hE,
        membershipName: jE,
        cores: zE,
        lockedUntil: QE,
        unlocked: SE
      } = XE, iE = null !== (mE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== mE ? mE : PE("memberCores:unavailableGame"), sE = (0, lE.I)(zE), RE = SE || Date.now() >= QE, BE = EE => PE("memberCores:lockedUntil", {
        date: (0, eE.d)(oE.code, "memberCores:lockedUntil", EE)
      }), fE = async () => {
        var EE;
        if (await async function(EE, mE, XE) {
            return !0 === await IE.NotificationProvider.showPromptPopup({
              title: null === mE ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: EE,
                  game: mE
                },
                subtitle: {
                  cores: XE
                },
                cancelText: {
                  membership: EE
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(jE, null !== (EE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== EE ? EE : null, sE)) {
          TE(!0), bE(null);
          try {
            const EE = await qE.e.end(HE);
            "locked" === EE.outcome && bE(BE(EE.lockedUntil))
          } catch (mE) {
            console.error("MemberCores: ending a delegation failed:", mE), bE(PE("memberCores:endFailed"))
          } finally {
            TE(!1)
          }
        }
      };
      return (0, AE.jsxs)("div", {
        className: OE()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: uE
        }),
        children: [!uE && null !== hE && (0, AE.jsx)(cE.LinkPreserveSearch, {
          "aria-label": hE.name,
          to: (0, DE.A)((0, UE.z)(hE.schematicId), null === hE.urlId ? null : {
            urlId: hE.urlId,
            name: hE.name
          }),
          children: (0, AE.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, AE.jsx)(LE.c, {
              game: hE
            })
          })
        }), !uE && null === hE && (0, AE.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, AE.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, AE.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: jE
          }), (0, AE.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: iE
          }), (0, AE.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: RE ? sE : `${sE} \xb7 ${BE(QE)}`
          }), null !== yE && (0, AE.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: yE
          })]
        }), (0, AE.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [RE && (0, AE.jsx)(ME.P, {
            className: "MemberCoreDelegationButton",
            loading: JE,
            padDestructive: !0,
            onClick: () => {
              fE()
            },
            children: PE("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  9963: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(1530),
      OE = XE(5105),
      pE = XE(1412);
    const lE = {
      keepsUntil: "memberCores:cancelKeepsUntil",
      endsNow: "memberCores:cancelEndsNow"
    };

    function UE(EE) {
      let {
        management: mE,
        backsMemberships: XE
      } = EE;
      const {
        t: UE
      } = (0, uE.F)();
      return (0, pE.jsx)(OE.e, {
        management: mE,
        name: UE("memberCores:planName"),
        cancelSubtitleKeys: XE ? lE : void 0
      })
    }
  },
  9980: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(1530);

    function OE(EE, mE, XE) {
      return (0, uE.e)(EE, mE, function(EE) {
        return 6e4 * Math.ceil(EE / 6e4)
      }(XE), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9966: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => LE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(769),
      UE = XE(2078),
      DE = XE(2018),
      qE = XE(2050),
      CE = XE(7961),
      IE = XE(1412);
    const cE = (0, pE.memo)((function(EE) {
      let {
        game: mE,
        analyticsValue: XE,
        onClick: uE
      } = EE;
      const {
        schematicId: OE,
        name: pE
      } = mE;
      return (0, IE.jsx)("li", {
        className: "MemberCoresGameTile",
        children: (0, IE.jsxs)(qE.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, UE.A)((0, lE.z)(OE), mE),
          showPress: !0,
          title: pE,
          ...(0, DE.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: XE
          }),
          onClick: uE,
          children: [(0, IE.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, IE.jsx)(CE.c, {
              game: mE
            })
          }), (0, IE.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: pE
          })]
        })
      })
    }));

    function LE(EE) {
      let {
        games: mE,
        layout: XE,
        analyticsValue: uE,
        onClick: pE
      } = EE;
      return (0, IE.jsx)("ul", {
        className: OE()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === XE
        }),
        children: mE.map((EE => (0, IE.jsx)(cE, {
          game: EE,
          analyticsValue: uE,
          onClick: pE
        }, EE.schematicId)))
      })
    }
  },
  9968: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => ME,
      f: () => PE,
      h: () => AE
    });
    var uE = XE(86),
      OE = XE(2742),
      pE = XE(2714),
      lE = XE(9945),
      UE = XE(9950),
      DE = XE(4731),
      qE = XE(2032),
      CE = XE(1448),
      IE = XE(2739);

    function cE(EE, mE) {
      var XE;
      const uE = null !== (XE = EE.settledGames) && void 0 !== XE ? XE : null;
      if (null === uE) return null;
      if (!mE) return EE.gamesOnly ??= {
        games: uE,
        plans: []
      }, EE.gamesOnly;
      const OE = EE.settledPlans;
      return void 0 === OE ? null : (EE.withPlans ??= {
        games: uE,
        plans: OE
      }, EE.withPlans)
    }
    const LE = new class {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = EE, this.fetchPlans = mE, this.now = XE, this.current = null
      }
      peek(EE) {
        const mE = this.fresh();
        return null === mE ? null : cE(mE, EE)
      }
      async load(EE) {
        var mE;
        const XE = null !== (mE = this.fresh()) && void 0 !== mE ? mE : this.start();
        return EE && (XE.plans ??= this.fetchPlans().then((EE => (XE.settledPlans = EE, EE)))), await Promise.all([XE.games, EE ? XE.plans : null]), cE(XE, EE)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const EE = {
          staleAt: this.now() + IE.b,
          games: this.fetchGames().then((mE => {
            let {
              games: XE
            } = mE;
            return EE.settledGames = XE, XE
          }), (mE => (console.error("MemberCores: loading the games to spend MemberCores in failed:", mE), EE.settledGames = null, EE.staleAt = this.now() + 6e4, null)))
        };
        return this.current = EE, EE
      }
    }((async () => await qE.b.makeSocialApiRequest("/social/membercore-games", await CE.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, UE.j)(await (0, DE.h)(OE.N))));

    function ME() {
      if (!(0, pE.memberCorePlansSold)()) return;
      LE.load(!0);
      const {
        data: EE,
        failed: mE
      } = lE.e.getState();
      null !== EE || mE || lE.e.refreshUnlessFetching()
    }

    function eE(EE, mE) {
      const [XE, OE] = (0, uE.useState)((() => EE ? LE.peek(mE) : null));
      return (0, uE.useEffect)((() => {
        if (!EE) return;
        let XE = !1;
        return LE.load(mE).then((EE => {
          XE || OE(EE)
        })), () => {
          XE = !0
        }
      }), [EE, mE]), EE ? XE : null
    }

    function AE() {
      let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const mE = (0, pE.useMemberCorePlansSold)(),
        XE = eE(EE && mE, !0);
      return (0, uE.useMemo)((() => null === XE ? null : function(EE, mE) {
        const [XE] = mE;
        return 0 === EE.length || void 0 === XE ? null : {
          games: EE,
          smallestPlan: XE.pkg
        }
      }(XE.games, XE.plans)), [XE])
    }

    function PE() {
      var EE, mE;
      return null !== (EE = null === (mE = eE(!0, !1)) || void 0 === mE ? void 0 : mE.games) && void 0 !== EE ? EE : null
    }
  },
  9945: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => cE,
      j: () => IE
    });
    var uE = XE(86),
      OE = XE(4642),
      pE = XE(2032),
      lE = XE(2210),
      UE = XE(1441),
      DE = XE(1448);
    class qE extends OE.e {
      constructor() {
        super("MemberCore delegations", ((EE, mE) => pE.b.makeSocialApiRequest("/social/membercores/mine", EE, {}, {
          retries: mE ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
      }
      async end(EE) {
        const mE = {
            delegationId: EE
          },
          XE = await this.send("/social/membercores/end", mE);
        return "ended" === XE.outcome && this.refresh(), XE
      }
      async endLockNow(EE) {
        const mE = {
          delegationId: EE
        };
        await this.send("/social/membercores/end-lock-now", mE), this.refresh()
      }
      async send(EE, mE) {
        return await pE.b.makeSocialApiRequest(EE, await DE.userContextManager.getCurrentUserContext(), mE, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const CE = new qE;

    function IE() {
      const {
        userContext: EE
      } = (0, UE.d)();
      (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
      const mE = (0, OE.h)(CE, !0);
      return mE.accountId === EE.whamm ? mE : {
        ...mE,
        data: null
      }
    }

    function cE(EE, mE) {
      return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
    }
  },
  9950: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      h: () => DE,
      j: () => pE,
      m: () => lE,
      p: () => OE
    });
    var uE = XE(2742);

    function OE(EE, mE) {
      var XE;
      return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
    }

    function pE(EE) {
      return EE.flatMap((EE => {
        const mE = (0, uE.K)(EE.productId);
        return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
          cores: mE,
          pkg: EE
        }]
      })).sort(((EE, mE) => EE.cores - mE.cores))
    }
    const lE = {
      entitlementId: uE.F,
      placementId: uE.N
    };

    function UE(EE) {
      return EE.flatMap((EE => {
        const mE = (0, uE.K)(EE);
        return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
      }))
    }

    function DE(EE, mE) {
      return EE.filter((EE => mE.includes(EE.cores)))
    }
  },
  9958: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => PE,
      f: () => oE
    });
    var uE = XE(86),
      OE = XE(4753),
      pE = XE(4745),
      lE = XE(170),
      UE = XE(1441),
      DE = XE(2210),
      qE = XE(2714),
      CE = XE(4803),
      IE = XE(5088),
      cE = XE(5096),
      LE = XE(5080),
      ME = XE(4731),
      eE = XE(4735);

    function AE(EE, mE) {
      let {
        customerInfo: XE
      } = EE;
      const uE = (0, lE.e)(XE.entitlements, mE);
      if (void 0 !== uE) return Object.entries(XE.subscriptions).find((EE => {
        let [, mE] = EE;
        return mE.productId === uE.productId && mE.store === uE.store && !(0, OE.p)(mE.status)
      }))
    }

    function PE(EE) {
      var mE;
      return null !== (mE = EE.pendingProductId) && void 0 !== mE ? mE : EE.productId
    }

    function oE(EE, mE) {
      var XE;
      const {
        userContext: OE
      } = (0, UE.d)(), oE = (0, qE.usePurchasesAllowed)(), JE = mE && oE, TE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.placementId) && void 0 !== XE ? XE : null, yE = (0, uE.useRef)(EE);
      yE.current = EE;
      const [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(!1), [SE, iE] = (0, uE.useState)(null), [sE, RE] = (0, uE.useState)(0);
      (0, uE.useEffect)((() => {
        if (!JE) return;
        let EE = !1;
        const mE = () => {
          (async function(EE) {
            var mE, XE;
            const [uE, OE] = await Promise.all([(0, eE.getBillingClient)().getSubscriptions(), null === EE ? [] : (0, ME.h)(EE.placementId)]), pE = void 0 === (null === EE || void 0 === EE ? void 0 : EE.renewalPlacementIdOf) ? void 0 : AE(uE, EE.entitlementId), lE = void 0 === pE ? null : null !== (mE = null === EE || void 0 === EE || null === (XE = EE.renewalPlacementIdOf) || void 0 === XE ? void 0 : XE.call(EE, PE(pE[1]))) && void 0 !== mE ? mE : null;
            return [uE, null === lE ? OE : await (0, ME.h)(lE)]
          })(yE.current).then((mE => {
            let [XE, uE] = mE;
            EE || (HE({
              for: OE,
              answer: XE,
              packages: uE
            }), jE(!1))
          }), (mE => {
            console.error("Billing: loading the player's subscriptions failed:", mE), EE || jE(!0)
          }))
        };
        mE();
        const XE = DE.e.addRefetchListener("billing", mE);
        return () => {
          EE = !0, XE()
        }
      }), [JE, OE, TE, sE]);
      const BE = JE && null !== EE && null !== bE && bE.for === OE,
        fE = BE ? function(EE, mE, XE, uE) {
          var OE, UE;
          const DE = (0, LE.e)(EE.customerInfo, mE, uE),
            CE = null === DE ? void 0 : AE(EE, mE);
          if (null === DE || void 0 === CE) return null;
          const [cE, ME] = CE, eE = (0, qE.getBillingStore)(), oE = PE(ME), JE = ME.store === eE && null !== (OE = XE.find((EE => EE.productId === oE))) && void 0 !== OE ? OE : null;
          return {
            key: cE,
            info: ME,
            actions: null !== (UE = (0, lE.e)(EE.actions, cE)) && void 0 !== UE ? UE : pE.q,
            date: DE,
            pkg: JE,
            storePage: (0, IE.d)(ME, eE)
          }
        }(bE.answer, EE.entitlementId, bE.packages, Date.now()) : null;
      const KE = JE && null !== EE && hE;
      return {
        subscription: fE,
        loaded: BE,
        loading: JE && null !== EE && !BE && !KE,
        loadFailed: KE,
        busy: zE,
        errorKey: SE,
        change: async function(EE, mE) {
          if (null === fE || zE || (0, cE.e)(OE)) return !1;
          if (void 0 !== mE && !await mE()) return !1;
          QE(!0), iE(null);
          try {
            const mE = await
            function(EE, mE) {
              const XE = (0, eE.getBillingClient)();
              switch (mE) {
                case "cancel":
                  return XE.cancelSubscription(EE);
                case "resume":
                  return XE.resumeSubscription(EE);
                default:
                  return XE.changeSubscriptionAtRenewal(EE, mE.changeAtRenewalTo)
              }
            }(fE.key, EE);
            return HE((EE => null === EE ? null : {
              ...EE,
              for: OE,
              answer: mE
            })), (0, CE.h)(), !1
          } catch (XE) {
            return (0, cE.j)(XE, iE), !0
          } finally {
            QE(!1)
          }
        },
        openManagePage: async function() {
          if (null !== fE && !zE && !(0, cE.e)(OE)) {
            QE(!0), iE(null);
            try {
              await (0, cE.i)(fE.key)
            } catch (EE) {
              (0, cE.j)(EE, iE)
            } finally {
              QE(!1)
            }
          }
        },
        reload: function() {
          jE(!1), RE((EE => EE + 1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);