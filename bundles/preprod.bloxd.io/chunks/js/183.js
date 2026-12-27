export const id = 183;
export const ids = [183];
export const modules = {
  10545: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(2780),
      yZ = QZ(164),
      rZ = QZ(2003),
      NZ = QZ(10487),
      gZ = QZ(1509),
      IZ = QZ(1782),
      CZ = QZ(1970),
      KZ = QZ(8475),
      vZ = QZ(1909),
      uZ = QZ(10554),
      qZ = QZ(1395);
    const zZ = (0, GZ.memo)((function(ZZ) {
      var fZ;
      let {
        delegation: QZ,
        endsAt: aZ,
        compact: zZ = !1
      } = ZZ;
      const {
        t: hZ,
        selectedLanguage: oZ
      } = (0, gZ.J)(), [nZ, JZ] = (0, GZ.useState)(!1), [cZ, bZ] = (0, GZ.useState)(null), {
        delegationId: AZ,
        game: WZ,
        membershipName: SZ,
        cores: LZ,
        lockedUntil: eZ,
        unlocked: MZ
      } = QZ, XZ = null !== (fZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== fZ ? fZ : hZ("memberCores:unavailableGame"), dZ = (0, pZ.G)(LZ), EZ = MZ || Date.now() >= eZ, tZ = ZZ => hZ("memberCores:lockedUntil", {
        date: (0, uZ.b)(oZ.code, "memberCores:lockedUntil", ZZ)
      });
      let iZ = null;
      null !== aZ ? iZ = hZ("memberCores:endsOn", {
        date: (0, uZ.b)(oZ.code, "memberCores:endsOn", aZ)
      }) : EZ || (iZ = tZ(eZ));
      const HZ = async () => {
        var ZZ;
        if (await async function(ZZ, fZ, QZ) {
            return !0 === await IZ.NotificationProvider.showPromptPopup({
              title: null === fZ ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: ZZ,
                  game: fZ
                },
                subtitle: {
                  cores: QZ
                },
                cancelText: {
                  membership: ZZ
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(SZ, null !== (ZZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== ZZ ? ZZ : null, dZ)) {
          JZ(!0), bZ(null);
          try {
            const ZZ = await NZ.c.end(AZ);
            "locked" === ZZ.outcome && bZ(tZ(ZZ.lockedUntil))
          } catch (fZ) {
            console.error("MemberCores: ending a delegation failed:", fZ), bZ(hZ("memberCores:endFailed"))
          } finally {
            JZ(!1)
          }
        }
      };
      return (0, qZ.jsxs)("div", {
        className: sZ()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: zZ
        }),
        children: [!zZ && null !== WZ && (0, qZ.jsx)(CZ.LinkPreserveSearch, {
          "aria-label": WZ.name,
          to: (0, rZ.x)((0, yZ.A)(WZ.schematicId), null === WZ.urlId ? null : {
            urlId: WZ.urlId,
            name: WZ.name
          }),
          children: (0, qZ.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, qZ.jsx)(KZ.e, {
              game: WZ
            })
          })
        }), !zZ && null === WZ && (0, qZ.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, qZ.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, qZ.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: SZ
          }), (0, qZ.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: XZ
          }), (0, qZ.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === iZ ? dZ : `${dZ} \xb7 ${iZ}`
          }), null !== cZ && (0, qZ.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: cZ
          })]
        }), (0, qZ.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [EZ && (0, qZ.jsx)(vZ.M, {
            className: "MemberCoreDelegationButton",
            loading: nZ,
            padDestructive: !0,
            onClick: () => {
              HZ()
            },
            children: hZ("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10559: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => hZ,
      h: () => nZ,
      l: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(2780),
      yZ = QZ(5511),
      rZ = QZ(10492),
      NZ = QZ(1509),
      gZ = QZ(5414),
      IZ = QZ(5447),
      CZ = QZ(4513),
      KZ = QZ(5749),
      vZ = QZ(1909),
      uZ = QZ(5754),
      qZ = QZ(1395);

    function zZ(ZZ, fZ) {
      var QZ, aZ, sZ;
      let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === ZZ ? null : null !== (QZ = null !== (aZ = null !== (sZ = ZZ.find((ZZ => ZZ.cores === fZ))) && void 0 !== sZ ? sZ : (0, rZ.n)(ZZ, GZ)) && void 0 !== aZ ? aZ : ZZ.at(-1)) && void 0 !== QZ ? QZ : null
    }

    function hZ(ZZ) {
      var fZ;
      let {
        plans: QZ,
        loadingLevels: aZ = pZ.y,
        actionLabel: sZ,
        busy: rZ,
        paymentPending: CZ = !1,
        notice: hZ,
        closed: nZ = !1,
        analyticsClick: JZ,
        quiet: cZ = !1,
        startOnCores: bZ = 0,
        cv: AZ,
        onChoose: WZ
      } = ZZ;
      const {
        t: SZ
      } = (0, NZ.J)(), LZ = cZ ? vZ.d : vZ.k, [eZ, MZ] = (0, GZ.useState)(null), XZ = void 0 === AZ ? eZ : AZ.cores, dZ = zZ(QZ, XZ, bZ), EZ = null === dZ ? "\u2026" : (0, yZ.f)(SZ, dZ.pkg, "short"), tZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.map((ZZ => ({
        cores: ZZ.cores,
        pkg: ZZ.pkg
      })))) && void 0 !== fZ ? fZ : aZ.map((ZZ => ({
        cores: ZZ,
        pkg: null
      })));
      return (0, qZ.jsxs)(qZ.Fragment, {
        children: [(0, qZ.jsx)("div", {
          className: "MemberCorePlans",
          children: tZ.map((ZZ => {
            let {
              cores: fZ,
              pkg: aZ
            } = ZZ;
            return (0, qZ.jsx)(oZ, {
              cores: fZ,
              pkg: aZ,
              picked: !nZ && fZ === (null === dZ || void 0 === dZ ? void 0 : dZ.cores),
              off: nZ,
              disabled: null === QZ || rZ || CZ || nZ,
              onPick: void 0 === AZ ? MZ : AZ.set
            }, fZ)
          }))
        }), (0, qZ.jsx)(LZ, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === dZ || CZ || nZ,
          loading: rZ,
          onClick: () => {
            const ZZ = dZ;
            MZ(ZZ.cores), WZ(ZZ)
          },
          analyticsClick: JZ,
          children: (0, qZ.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, qZ.jsx)("span", {
              children: (0, qZ.jsx)(uZ.e, {
                label: sZ(EZ),
                price: null === dZ ? EZ : (0, gZ.e)(dZ.pkg)
              })
            }), (0, qZ.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: SZ("payments:recurring")
            })]
          })
        }), (0, qZ.jsx)(IZ.b, {
          notice: hZ,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === hZ || void 0 === hZ ? void 0 : hZ.offersRestore) && (0, qZ.jsx)(KZ.g, {})]
      })
    }
    const oZ = (0, GZ.memo)((function(ZZ) {
      let {
        cores: fZ,
        pkg: QZ,
        picked: aZ,
        off: GZ,
        disabled: rZ,
        onPick: IZ
      } = ZZ;
      const {
        t: KZ
      } = (0, NZ.J)(), vZ = null === QZ ? null : {
        price: (0, gZ.e)(QZ),
        label: (0, yZ.f)(KZ, QZ, "short")
      };
      return (0, qZ.jsxs)("button", {
        type: "button",
        className: sZ()("MemberCorePlan", {
          Selected: aZ,
          Off: GZ
        }),
        "aria-pressed": aZ,
        "aria-label": null === vZ ? (0, pZ.G)(fZ) : `${(0,pZ.G)(fZ)}, ${vZ.label}`,
        disabled: rZ,
        onClick: () => {
          IZ(fZ)
        },
        children: [(0, qZ.jsx)(CZ.c, {
          amount: fZ,
          className: "MemberCorePlanCount"
        }), (0, qZ.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === vZ && "\u2026", null !== vZ && (0, qZ.jsx)(uZ.e, {
            ...vZ
          })]
        })]
      })
    }));

    function nZ(ZZ) {
      let {
        retry: fZ
      } = ZZ;
      return (0, qZ.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, qZ.jsx)(IZ.c, {
          messageKey: "memberCores:plansLoadFailed",
          retry: fZ,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10570: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ
    });
    var aZ = QZ(2737),
      sZ = QZ(10492),
      GZ = QZ(5231),
      pZ = QZ(5320),
      yZ = QZ(10503),
      rZ = QZ(1509),
      NZ = QZ(10559),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        upgrading: fZ,
        quiet: QZ = !1,
        cv: IZ,
        startOnCores: CZ = 0,
        saysWhyClosed: KZ = !0
      } = ZZ;
      const {
        t: vZ
      } = (0, rZ.J)(), {
        plans: uZ,
        loadFailed: qZ,
        retry: zZ,
        purchaseUnderWay: hZ,
        subscribeHeld: oZ,
        notice: nZ,
        changePlan: JZ
      } = (0, yZ.c)(pZ.e), cZ = null === uZ ? null : (0, sZ.f)(uZ, fZ.levels), bZ = fZ.subscription.actions.planChangedToday;
      return qZ ? (0, gZ.jsx)(NZ.h, {
        retry: zZ
      }) : 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) ? null : (0, gZ.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, gZ.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: vZ("memberCores:biggerPlans")
        }), (0, gZ.jsx)("div", {
          className: "MemberCoresNote",
          children: vZ((AZ = (0, aZ.getBillingStore)(), "googlePlay" === AZ ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === AZ ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, gZ.jsx)(NZ.e, {
          plans: cZ,
          loadingLevels: fZ.levels,
          quiet: QZ,
          cv: IZ,
          startOnCores: !0 === (null === cZ || void 0 === cZ ? void 0 : cZ.some((ZZ => ZZ.cores >= CZ))) ? CZ : 0,
          actionLabel: ZZ => vZ("payments:upgrade", {
            price: ZZ
          }),
          busy: hZ,
          paymentPending: oZ,
          notice: null !== nZ && void 0 !== nZ ? nZ : bZ && KZ ? {
            kind: "info",
            key: GZ.g
          } : null,
          closed: bZ,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: ZZ => {
            JZ(fZ, ZZ, "memberCores").then((ZZ => {
              "failed" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && ZZ.errorKey === GZ.c && fZ.reload()
            }))
          }
        })]
      });
      var AZ
    }
  },
  10557: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(1509),
      sZ = QZ(4513),
      GZ = QZ(1395);

    function pZ(ZZ) {
      let {
        mine: fZ,
        amountClassName: QZ
      } = ZZ;
      const {
        t: pZ
      } = (0, aZ.J)();
      return (0, GZ.jsxs)(GZ.Fragment, {
        children: [(0, GZ.jsx)(sZ.c, {
          amount: fZ.freeCores,
          className: QZ
        }), pZ(1 === fZ.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(fZ.ownedCores)
        })]
      })
    }
  },
  10517: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ
    });
    var aZ = QZ(2780),
      sZ = QZ(2737),
      GZ = QZ(1509),
      pZ = QZ(5566),
      yZ = QZ(1395);
    const rZ = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      NZ = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function gZ(ZZ) {
      let {
        subscription: fZ
      } = ZZ;
      if ("googlePlay" !== (0, sZ.getBillingStore)() || null === fZ || 0 === fZ.actions.changeTo.length || !(0, sZ.storeChangesPlansHere)()) return NZ;
      const QZ = (0, aZ.K)(fZ.info.productId) === aZ.y[0];
      return {
        ...NZ,
        googlePlay: QZ ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function IZ(ZZ) {
      let {
        management: fZ,
        backsMemberships: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)();
      return (0, yZ.jsx)(pZ.g, {
        management: fZ,
        name: aZ("memberCores:planName"),
        cancelSubtitleKeys: QZ ? rZ : void 0,
        storePageKeys: gZ(fZ)
      })
    }
  },
  10554: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(1509);

    function sZ(ZZ, fZ, QZ) {
      return (0, aZ.i)(ZZ, fZ, function(ZZ) {
        return 6e4 * Math.ceil(ZZ / 6e4)
      }(QZ), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10523: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => KZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(164),
      yZ = QZ(2003),
      rZ = QZ(1937),
      NZ = QZ(1970),
      gZ = QZ(8475),
      IZ = QZ(1395);
    const CZ = (0, GZ.memo)((function(ZZ) {
      let {
        entry: {
          game: fZ
        },
        lit: QZ,
        analyticsValue: aZ,
        onClick: GZ
      } = ZZ;
      const {
        schematicId: CZ,
        name: KZ
      } = fZ;
      return (0, IZ.jsx)("li", {
        className: sZ()("MemberCoresGameTile", {
          MemberCoresGameTileLit: QZ
        }),
        children: (0, IZ.jsxs)(NZ.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, yZ.x)((0, pZ.A)(CZ), fZ),
          showPress: !0,
          title: KZ,
          ...(0, rZ.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: aZ
          }),
          onClick: GZ,
          children: [(0, IZ.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, IZ.jsx)(gZ.e, {
              game: fZ
            })
          }), (0, IZ.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: KZ
          })]
        })
      })
    }));

    function KZ(ZZ) {
      let {
        games: fZ,
        layout: QZ,
        joinable: aZ,
        analyticsValue: GZ,
        onClick: pZ
      } = ZZ;
      return (0, IZ.jsx)("ul", {
        className: sZ()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === QZ,
          MemberCoresGameTilesFew: "card" === QZ && fZ.length <= 3
        }),
        children: fZ.map((ZZ => {
          var fZ;
          return (0, IZ.jsx)(CZ, {
            entry: ZZ,
            lit: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ(ZZ)) && void 0 !== fZ && fZ,
            analyticsValue: GZ,
            onClick: pZ
          }, ZZ.game.schematicId)
        }))
      })
    }
  },
  10536: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => vZ,
      g: () => zZ,
      h: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(2780),
      GZ = QZ(2737),
      pZ = QZ(10487),
      yZ = QZ(10492),
      rZ = QZ(5137),
      NZ = QZ(1957),
      gZ = QZ(1428),
      IZ = QZ(2771);

    function CZ(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
      if (null === aZ) return null;
      if (!fZ) return ZZ.gamesOnly ??= {
        games: aZ,
        plans: []
      }, ZZ.gamesOnly;
      const sZ = ZZ.settledPlans;
      return void 0 === sZ ? null : (ZZ.withPlans ??= {
        games: aZ,
        plans: sZ
      }, ZZ.withPlans)
    }
    const KZ = new class {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ZZ, this.fetchPlans = fZ, this.now = QZ, this.current = null
      }
      peek(ZZ) {
        const fZ = this.fresh();
        return null === fZ ? null : CZ(fZ, ZZ)
      }
      async load(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
        return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ZZ = {
          staleAt: this.now() + IZ.d,
          games: this.fetchGames().then((fZ => {
            let {
              games: QZ
            } = fZ;
            return ZZ.settledGames = QZ, QZ
          }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ZZ, ZZ
      }
    }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));

    function vZ() {
      if (!(0, GZ.memberCorePlansSold)()) return;
      KZ.load(!0);
      const {
        data: ZZ,
        failed: fZ
      } = pZ.c.getState();
      null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
    }

    function uZ(ZZ, fZ) {
      const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
      return (0, aZ.useEffect)((() => {
        if (!ZZ) return;
        let QZ = !1;
        return KZ.load(fZ).then((ZZ => {
          QZ || sZ(ZZ)
        })), () => {
          QZ = !0
        }
      }), [ZZ, fZ]), ZZ ? QZ : null
    }

    function qZ() {
      let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const fZ = (0, GZ.useMemberCorePlansSold)(),
        QZ = uZ(ZZ && fZ, !0);
      return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
        const [QZ] = fZ;
        return void 0 === QZ ? null : {
          games: ZZ,
          levels: fZ.map((ZZ => {
            let {
              cores: fZ
            } = ZZ;
            return fZ
          })),
          smallestPlan: QZ.pkg
        }
      }(QZ.games, QZ.plans)), [QZ])
    }

    function zZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
    }
  },
  10487: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      d: () => CZ,
      e: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(4997),
      GZ = QZ(1957),
      pZ = QZ(2143),
      yZ = QZ(1422),
      rZ = QZ(1428);
    class NZ extends sZ.e {
      constructor() {
        super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
          retries: fZ ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
      }
      async end(ZZ) {
        const fZ = {
            delegationId: ZZ
          },
          QZ = await this.send("/social/membercores/end", fZ);
        return "ended" === QZ.outcome && this.refresh(), QZ
      }
      async endLockNow(ZZ) {
        const fZ = {
          delegationId: ZZ
        };
        await this.send("/social/membercores/end-lock-now", fZ), this.refresh()
      }
      async send(ZZ, fZ) {
        return await GZ.c.makeSocialApiRequest(ZZ, await rZ.userContextManager.getCurrentUserContext(), fZ, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const gZ = new NZ;

    function IZ() {
      const {
        userContext: ZZ
      } = (0, yZ.d)();
      (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
      const fZ = (0, sZ.i)(gZ, !0);
      return fZ.accountId === ZZ.whamm ? fZ : {
        ...fZ,
        data: null
      }
    }

    function CZ(ZZ, fZ) {
      return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
    }
  },
  10492: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      f: () => NZ,
      h: () => pZ,
      j: () => gZ,
      m: () => yZ,
      n: () => GZ
    });
    var aZ = QZ(2780),
      sZ = QZ(10501);

    function GZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
    }

    function pZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = (0, aZ.K)(ZZ.productId);
        return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
          cores: fZ,
          pkg: ZZ
        }]
      })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
    }
    const yZ = {
      entitlementId: aZ.E,
      placementId: aZ.O
    };

    function rZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = (0, aZ.K)(ZZ);
        return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
      }))
    }

    function NZ(ZZ, fZ) {
      return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
    }

    function gZ(ZZ, fZ, QZ) {
      if (null === ZZ) return new Map;
      let aZ = [];
      return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
        let {
          delegationId: QZ
        } = fZ;
        return [QZ, ZZ.date.at]
      })))
    }
  },
  10503: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      f: () => KZ,
      g: () => CZ
    });
    var aZ = QZ(74),
      sZ = QZ(2780),
      GZ = QZ(5502),
      pZ = QZ(2737),
      yZ = QZ(10487),
      rZ = QZ(10492),
      NZ = QZ(5742);

    function gZ(ZZ) {
      return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
    }

    function IZ(ZZ) {
      return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
    }

    function CZ(ZZ) {
      let {
        subscription: fZ,
        reload: QZ
      } = ZZ;
      const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
      return null === fZ || 0 === aZ.length ? null : {
        subscription: fZ,
        levels: aZ,
        reload: QZ
      }
    }

    function KZ(ZZ) {
      let {
        subscription: fZ
      } = ZZ;
      const QZ = gZ(fZ),
        aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
        GZ = QZ ? fZ.info.pendingProductId : null,
        pZ = null === GZ ? null : (0, sZ.K)(GZ);
      return null === fZ || 0 === aZ.length && null === pZ ? null : {
        subscription: fZ,
        levels: aZ,
        movingTo: pZ
      }
    }
    const vZ = {
      placementId: sZ.O,
      plan: {
        item: sZ.O
      },
      loadPreview: null
    };

    function uZ(ZZ) {
      let {
        inPopup: fZ = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const QZ = (0, pZ.useMemberCorePlansSold)(),
        {
          offer: gZ,
          purchaseUnderWay: IZ,
          notice: CZ,
          subscribeHeld: KZ,
          mountedRef: uZ,
          checkOut: qZ,
          retry: zZ
        } = (0, NZ.g)(vZ, ZZ),
        [hZ, oZ] = (0, aZ.useState)(!1);
      let nZ = null;
      async function JZ(ZZ) {
        if (!(0, GZ.d)() || fZ) return !0;
        oZ(!0);
        const QZ = await (0, GZ.f)((0, sZ.G)(ZZ.cores), ZZ.pkg);
        return uZ.current && oZ(!1), QZ && uZ.current
      }
      return QZ && "unavailable" !== (null === gZ || void 0 === gZ ? void 0 : gZ.kind) ? "loaded" === (null === gZ || void 0 === gZ ? void 0 : gZ.kind) && (nZ = (0, rZ.h)(gZ.packages)) : nZ = [], {
        plans: nZ,
        loadFailed: QZ && "loadFailed" === (null === gZ || void 0 === gZ ? void 0 : gZ.kind),
        retry: zZ,
        purchaseUnderWay: IZ || hZ,
        subscribeHeld: KZ,
        notice: CZ,
        subscribePlan: async function(ZZ, fZ) {
          if (!await JZ(ZZ)) return null;
          const QZ = await qZ(ZZ.pkg, fZ);
          return "completed" === (null === QZ || void 0 === QZ ? void 0 : QZ.kind) && yZ.c.refresh(), QZ
        },
        changePlan: async function(ZZ, fZ, QZ) {
          if (!await JZ(fZ)) return null;
          const aZ = await qZ(fZ.pkg, QZ, ZZ.subscription.key);
          return "completed" === (null === aZ || void 0 === aZ ? void 0 : aZ.kind) && (yZ.c.refresh(), uZ.current && ZZ.reload()), aZ
        }
      }
    }
  },
  10508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ,
      e: () => hZ
    });
    var aZ = QZ(74),
      sZ = QZ(5159),
      GZ = QZ(5154),
      pZ = QZ(155),
      yZ = QZ(1422),
      rZ = QZ(2143),
      NZ = QZ(2737),
      gZ = QZ(5219),
      IZ = QZ(5551),
      CZ = QZ(5557),
      KZ = QZ(5528),
      vZ = QZ(5137),
      uZ = QZ(5141);

    function qZ(ZZ, fZ) {
      let {
        customerInfo: QZ
      } = ZZ;
      const aZ = (0, pZ.e)(QZ.entitlements, fZ);
      if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
        let [, fZ] = ZZ;
        return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
      }))
    }

    function zZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
    }

    function hZ(ZZ, fZ) {
      var QZ;
      const {
        userContext: sZ
      } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
      JZ.current = ZZ;
      const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
      (0, aZ.useEffect)((() => {
        if (!oZ) return;
        let ZZ = !1;
        const fZ = () => {
          (async function(ZZ) {
            var fZ, QZ;
            const [aZ, sZ] = await Promise.all([(0, uZ.getBillingClient)().getSubscriptions(), null === ZZ ? [] : (0, vZ.g)(ZZ.placementId)]), GZ = void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.renewalPlacementIdOf) ? void 0 : qZ(aZ, ZZ.entitlementId), pZ = void 0 === GZ ? null : null !== (fZ = null === ZZ || void 0 === ZZ || null === (QZ = ZZ.renewalPlacementIdOf) || void 0 === QZ ? void 0 : QZ.call(ZZ, zZ(GZ[1]))) && void 0 !== fZ ? fZ : null;
            return [aZ, null === pZ ? sZ : await (0, vZ.g)(pZ)]
          })(JZ.current).then((fZ => {
            let [QZ, aZ] = fZ;
            ZZ || (bZ({
              for: sZ,
              answer: QZ,
              packages: aZ
            }), WZ(!1))
          }), (fZ => {
            console.error("Billing: loading the player's subscriptions failed:", fZ), ZZ || WZ(!0)
          }))
        };
        fZ();
        const QZ = rZ.e.addRefetchListener("billing", fZ);
        return () => {
          ZZ = !0, QZ()
        }
      }), [oZ, sZ, nZ, XZ]);
      const EZ = oZ && null !== ZZ && null !== cZ && cZ.for === sZ,
        tZ = EZ ? function(ZZ, fZ, QZ, aZ) {
          var sZ, yZ;
          const rZ = (0, KZ.b)(ZZ.customerInfo, fZ, aZ),
            gZ = null === rZ ? void 0 : qZ(ZZ, fZ);
          if (null === rZ || void 0 === gZ) return null;
          const [CZ, vZ] = gZ, uZ = (0, NZ.getBillingStore)(), hZ = (0, NZ.getBillingSurface)(), oZ = zZ(vZ), nZ = vZ.store === uZ && null !== (sZ = QZ.find((ZZ => ZZ.productId === oZ))) && void 0 !== sZ ? sZ : null;
          return {
            key: CZ,
            info: vZ,
            actions: (0, IZ.n)(null !== (yZ = (0, pZ.e)(ZZ.actions, CZ)) && void 0 !== yZ ? yZ : GZ.u, vZ, hZ),
            date: rZ,
            pkg: nZ,
            storePage: (0, IZ.g)(vZ, hZ)
          }
        }(cZ.answer, ZZ.entitlementId, cZ.packages, Date.now()) : null;
      const iZ = oZ && null !== ZZ && AZ;
      return {
        subscription: tZ,
        loaded: EZ,
        loading: oZ && null !== ZZ && !EZ && !iZ,
        loadFailed: iZ,
        busy: SZ,
        errorKey: eZ,
        change: async function(ZZ, fZ) {
          if (null === tZ || SZ || (0, CZ.e)(sZ)) return !1;
          if (void 0 !== fZ && !await fZ()) return !1;
          LZ(!0), MZ(null);
          try {
            const fZ = await
            function(ZZ, fZ) {
              const QZ = (0, uZ.getBillingClient)();
              switch (fZ) {
                case "cancel":
                  return QZ.cancelSubscription(ZZ);
                case "resume":
                  return QZ.resumeSubscription(ZZ);
                default:
                  return QZ.changeSubscriptionAtRenewal(ZZ, fZ.changeAtRenewalTo)
              }
            }(tZ.key, ZZ);
            return bZ((ZZ => null === ZZ ? null : {
              ...ZZ,
              for: sZ,
              answer: fZ
            })), (0, gZ.h)(), !1
          } catch (QZ) {
            return (0, CZ.k)(QZ, MZ), !0
          } finally {
            LZ(!1)
          }
        },
        openManagePage: async function() {
          if (null !== tZ && !SZ && !(0, CZ.e)(sZ)) {
            LZ(!0), MZ(null);
            try {
              await (0, CZ.h)(tZ.key)
            } catch (ZZ) {
              (0, CZ.k)(ZZ, MZ)
            } finally {
              LZ(!1)
            }
          }
        },
        reload: function() {
          WZ(!1), dZ((ZZ => ZZ + 1))
        }
      }
    }
  },
  10501: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      let QZ = function(ZZ) {
        let fZ = 0;
        for (const {
            cores: QZ
          }
          of ZZ) fZ += QZ;
        return fZ
      }(ZZ);
      const aZ = [],
        sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
      for (const GZ of sZ) {
        if (QZ <= fZ) break;
        aZ.push(GZ), QZ -= GZ.cores
      }
      return aZ
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);