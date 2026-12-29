export const id = 184;
export const ids = [184];
export const modules = {
  10583: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(2773),
      vh = Bh(128),
      Zh = Bh(2009),
      Rh = Bh(10534),
      nh = Bh(1467),
      oh = Bh(1804),
      Wh = Bh(1974),
      Th = Bh(8484),
      Hh = Bh(1924),
      th = Bh(10591),
      fh = Bh(1364);
    const Xh = (0, kh.memo)((function(hh) {
      var bh;
      let {
        delegation: Bh,
        endsAt: xh,
        compact: Xh = !1
      } = hh;
      const {
        t: Kh,
        selectedLanguage: mh
      } = (0, nh.D)(), [wh, lh] = (0, kh.useState)(!1), [Ch, ih] = (0, kh.useState)(null), {
        delegationId: Yh,
        game: Qh,
        membershipName: Lh,
        cores: ph,
        lockedUntil: dh,
        unlocked: Ih
      } = Bh, Jh = null !== (bh = null === Qh || void 0 === Qh ? void 0 : Qh.name) && void 0 !== bh ? bh : Kh("memberCores:unavailableGame"), Sh = (0, Oh.H)(ph), ah = Ih || Date.now() >= dh, Nh = hh => Kh("memberCores:lockedUntil", {
        date: (0, th.b)(mh.code, "memberCores:lockedUntil", hh)
      });
      let gh = null;
      null !== xh ? gh = Kh("memberCores:endsOn", {
        date: (0, th.b)(mh.code, "memberCores:endsOn", xh)
      }) : ah || (gh = Nh(dh));
      const Fh = async () => {
        var hh;
        if (await async function(hh, bh, Bh) {
            return !0 === await oh.NotificationProvider.showPromptPopup({
              title: null === bh ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: hh,
                  game: bh
                },
                subtitle: {
                  cores: Bh
                },
                cancelText: {
                  membership: hh
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Lh, null !== (hh = null === Qh || void 0 === Qh ? void 0 : Qh.name) && void 0 !== hh ? hh : null, Sh)) {
          lh(!0), ih(null);
          try {
            const hh = await Rh.c.end(Yh);
            "locked" === hh.outcome && ih(Nh(hh.lockedUntil))
          } catch (bh) {
            console.error("MemberCores: ending a delegation failed:", bh), ih(Kh("memberCores:endFailed"))
          } finally {
            lh(!1)
          }
        }
      };
      return (0, fh.jsxs)("div", {
        className: Vh()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: Xh
        }),
        children: [!Xh && null !== Qh && (0, fh.jsx)(Wh.LinkPreserveSearch, {
          "aria-label": Qh.name,
          to: (0, Zh.y)((0, vh.x)(Qh.schematicId), null === Qh.urlId ? null : {
            urlId: Qh.urlId,
            name: Qh.name
          }),
          children: (0, fh.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, fh.jsx)(Th.c, {
              game: Qh
            })
          })
        }), !Xh && null === Qh && (0, fh.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, fh.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, fh.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Lh
          }), (0, fh.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: Jh
          }), (0, fh.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === gh ? Sh : `${Sh} \xb7 ${gh}`
          }), null !== Ch && (0, fh.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Ch
          })]
        }), (0, fh.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [ah && (0, fh.jsx)(Hh.R, {
            className: "MemberCoreDelegationButton",
            loading: wh,
            padDestructive: !0,
            onClick: () => {
              Fh()
            },
            children: Kh("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10602: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Kh,
      g: () => wh,
      i: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(2773),
      vh = Bh(5695),
      Zh = Bh(10539),
      Rh = Bh(1467),
      nh = Bh(5615),
      oh = Bh(5643),
      Wh = Bh(4803),
      Th = Bh(5914),
      Hh = Bh(1924),
      th = Bh(5922),
      fh = Bh(1364);

    function Xh(hh, bh) {
      var Bh, xh, Vh;
      let kh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === hh ? null : null !== (Bh = null !== (xh = null !== (Vh = hh.find((hh => hh.cores === bh))) && void 0 !== Vh ? Vh : (0, Zh.n)(hh, kh)) && void 0 !== xh ? xh : hh.at(-1)) && void 0 !== Bh ? Bh : null
    }

    function Kh(hh) {
      var bh;
      let {
        plans: Bh,
        loadingLevels: xh = Oh.D,
        actionLabel: Vh,
        busy: Zh,
        paymentPending: Wh = !1,
        notice: Kh,
        closed: wh = !1,
        analyticsClick: lh,
        quiet: Ch = !1,
        startOnCores: ih = 0,
        AH: Yh,
        onChoose: Qh
      } = hh;
      const {
        t: Lh
      } = (0, Rh.D)(), ph = Ch ? Hh.c : Hh.l, [dh, Ih] = (0, kh.useState)(null), Jh = void 0 === Yh ? dh : Yh.cores, Sh = Xh(Bh, Jh, ih), ah = null === Sh ? "\u2026" : (0, vh.f)(Lh, Sh.pkg, "short"), Nh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.map((hh => ({
        cores: hh.cores,
        pkg: hh.pkg
      })))) && void 0 !== bh ? bh : xh.map((hh => ({
        cores: hh,
        pkg: null
      })));
      return (0, fh.jsxs)(fh.Fragment, {
        children: [(0, fh.jsx)("div", {
          className: "MemberCorePlans",
          children: Nh.map((hh => {
            let {
              cores: bh,
              pkg: xh
            } = hh;
            return (0, fh.jsx)(mh, {
              cores: bh,
              pkg: xh,
              picked: !wh && bh === (null === Sh || void 0 === Sh ? void 0 : Sh.cores),
              off: wh,
              disabled: null === Bh || Zh || Wh || wh,
              onPick: void 0 === Yh ? Ih : Yh.set
            }, bh)
          }))
        }), (0, fh.jsx)(ph, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === Sh || Wh || wh,
          loading: Zh,
          onClick: () => {
            const hh = Sh;
            Ih(hh.cores), Qh(hh)
          },
          analyticsClick: lh,
          children: (0, fh.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, fh.jsx)("span", {
              children: (0, fh.jsx)(th.d, {
                label: Vh(ah),
                price: null === Sh ? ah : (0, nh.h)(Sh.pkg)
              })
            }), (0, fh.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: Lh("payments:recurring")
            })]
          })
        }), (0, fh.jsx)(oh.e, {
          notice: Kh,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === Kh || void 0 === Kh ? void 0 : Kh.offersRestore) && (0, fh.jsx)(Th.d, {})]
      })
    }
    const mh = (0, kh.memo)((function(hh) {
      let {
        cores: bh,
        pkg: Bh,
        picked: xh,
        off: kh,
        disabled: Zh,
        onPick: oh
      } = hh;
      const {
        t: Th
      } = (0, Rh.D)(), Hh = null === Bh ? null : {
        price: (0, nh.h)(Bh),
        label: (0, vh.f)(Th, Bh, "short")
      };
      return (0, fh.jsxs)("button", {
        type: "button",
        className: Vh()("MemberCorePlan", {
          Selected: xh,
          Off: kh
        }),
        "aria-pressed": xh,
        "aria-label": null === Hh ? (0, Oh.H)(bh) : `${(0,Oh.H)(bh)}, ${Hh.label}`,
        disabled: Zh,
        onClick: () => {
          oh(bh)
        },
        children: [(0, fh.jsx)(Wh.b, {
          amount: bh,
          className: "MemberCorePlanCount"
        }), (0, fh.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === Hh && "\u2026", null !== Hh && (0, fh.jsx)(th.d, {
            ...Hh
          })]
        })]
      })
    }));

    function wh(hh) {
      let {
        retry: bh
      } = hh;
      return (0, fh.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, fh.jsx)(oh.g, {
          messageKey: "memberCores:plansLoadFailed",
          retry: bh,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10610: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh
    });
    var xh = Bh(2748),
      Vh = Bh(10539),
      kh = Bh(5469),
      Oh = Bh(5548),
      vh = Bh(10550),
      Zh = Bh(1467),
      Rh = Bh(10602),
      nh = Bh(1364);

    function oh(hh) {
      let {
        upgrading: bh,
        quiet: Bh = !1,
        AH: oh,
        startOnCores: Wh = 0,
        saysWhyClosed: Th = !0
      } = hh;
      const {
        t: Hh
      } = (0, Zh.D)(), {
        plans: th,
        loadFailed: fh,
        retry: Xh,
        purchaseUnderWay: Kh,
        subscribeHeld: mh,
        notice: wh,
        changePlan: lh
      } = (0, vh.c)(Oh.c), Ch = null === th ? null : (0, Vh.g)(th, bh.levels), ih = bh.subscription.actions.planChangedToday;
      return fh ? (0, nh.jsx)(Rh.g, {
        retry: Xh
      }) : 0 === (null === Ch || void 0 === Ch ? void 0 : Ch.length) ? null : (0, nh.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, nh.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: Hh("memberCores:biggerPlans")
        }), (0, nh.jsx)("div", {
          className: "MemberCoresNote",
          children: Hh((Yh = (0, xh.getBillingStore)(), "googlePlay" === Yh ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === Yh ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, nh.jsx)(Rh.e, {
          plans: Ch,
          loadingLevels: bh.levels,
          quiet: Bh,
          AH: oh,
          startOnCores: !0 === (null === Ch || void 0 === Ch ? void 0 : Ch.some((hh => hh.cores >= Wh))) ? Wh : 0,
          actionLabel: hh => Hh("payments:upgrade", {
            price: hh
          }),
          busy: Kh,
          paymentPending: mh,
          notice: null !== wh && void 0 !== wh ? wh : ih && Th ? {
            kind: "info",
            key: kh.h
          } : null,
          closed: ih,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: hh => {
            lh(bh, hh, "memberCores").then((hh => {
              "failed" === (null === hh || void 0 === hh ? void 0 : hh.kind) && hh.errorKey === kh.f && bh.reload()
            }))
          }
        })]
      });
      var Yh
    }
  },
  10597: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(1467),
      Vh = Bh(4803),
      kh = Bh(1364);

    function Oh(hh) {
      let {
        mine: bh,
        amountClassName: Bh
      } = hh;
      const {
        t: Oh
      } = (0, xh.D)();
      return (0, kh.jsxs)(kh.Fragment, {
        children: [(0, kh.jsx)(Vh.b, {
          amount: bh.freeCores,
          className: Bh
        }), Oh(1 === bh.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(bh.ownedCores)
        })]
      })
    }
  },
  10559: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh
    });
    var xh = Bh(2773),
      Vh = Bh(2748),
      kh = Bh(1467),
      Oh = Bh(5730),
      vh = Bh(1364);
    const Zh = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Rh = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function nh(hh) {
      let {
        subscription: bh
      } = hh;
      if ("googlePlay" !== (0, Vh.getBillingStore)() || null === bh || 0 === bh.actions.changeTo.length || !(0, Vh.storeChangesPlansHere)()) return Rh;
      const Bh = (0, xh.I)(bh.info.productId) === xh.D[0];
      return {
        ...Rh,
        googlePlay: Bh ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function oh(hh) {
      let {
        management: bh,
        backsMemberships: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)();
      return (0, vh.jsx)(Oh.d, {
        management: bh,
        name: xh("memberCores:planName"),
        cancelSubtitleKeys: Bh ? Zh : void 0,
        storePageKeys: nh(bh)
      })
    }
  },
  10591: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(1467);

    function Vh(hh, bh, Bh) {
      return (0, xh.g)(hh, bh, function(hh) {
        return 6e4 * Math.ceil(hh / 6e4)
      }(Bh), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10567: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Hh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(128),
      vh = Bh(2009),
      Zh = Bh(1950),
      Rh = Bh(1974),
      nh = Bh(8484),
      oh = Bh(5569),
      Wh = Bh(1364);
    const Th = (0, kh.memo)((function(hh) {
      let {
        entry: {
          game: bh
        },
        lit: Bh,
        analyticsValue: xh,
        onClick: Th
      } = hh;
      const {
        schematicId: Hh,
        name: th
      } = bh, fh = (0, kh.useRef)(null), Xh = (0, oh.e)(fh);
      return (0, Wh.jsx)("li", {
        ref: fh,
        className: Vh()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Bh
        }),
        children: (0, Wh.jsxs)(Rh.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, vh.y)((0, Oh.x)(Hh), bh),
          showPress: !0,
          title: th,
          ...(0, Zh.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: xh
          }),
          onClick: Th,
          children: [(0, Wh.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, Wh.jsx)(nh.c, {
              game: bh,
              defer: !Xh
            })
          }), (0, Wh.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: th
          })]
        })
      })
    }));

    function Hh(hh) {
      let {
        games: bh,
        layout: Bh,
        joinable: xh,
        analyticsValue: kh,
        onClick: Oh
      } = hh;
      return (0, Wh.jsx)("ul", {
        className: Vh()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Bh,
          MemberCoresGameTilesFew: "card" === Bh && bh.length <= 3
        }),
        children: bh.map((hh => {
          var bh;
          return (0, Wh.jsx)(Th, {
            entry: hh,
            lit: null !== (bh = null === xh || void 0 === xh ? void 0 : xh(hh)) && void 0 !== bh && bh,
            analyticsValue: kh,
            onClick: Oh
          }, hh.game.schematicId)
        }))
      })
    }
  },
  10576: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Hh,
      d: () => Xh,
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(2773),
      kh = Bh(2748),
      Oh = Bh(10534),
      vh = Bh(10539),
      Zh = Bh(5382),
      Rh = Bh(1965),
      nh = Bh(1391),
      oh = Bh(2770);

    function Wh(hh, bh) {
      var Bh;
      const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
      if (null === xh) return null;
      if (!bh) return hh.gamesOnly ??= {
        games: xh,
        plans: []
      }, hh.gamesOnly;
      const Vh = hh.settledPlans;
      return void 0 === Vh ? null : (hh.withPlans ??= {
        games: xh,
        plans: Vh
      }, hh.withPlans)
    }
    const Th = new class {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = hh, this.fetchPlans = bh, this.now = Bh, this.current = null
      }
      peek(hh) {
        const bh = this.fresh();
        return null === bh ? null : Wh(bh, hh)
      }
      async load(hh) {
        var bh;
        const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
        return hh && (Bh.plans ??= this.fetchPlans().then((hh => (Bh.settledPlans = hh, hh)))), await Promise.all([Bh.games, hh ? Bh.plans : null]), Wh(Bh, hh)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const hh = {
          staleAt: this.now() + oh.c,
          games: this.fetchGames().then((bh => {
            let {
              games: Bh
            } = bh;
            return hh.settledGames = Bh, Bh
          }), (bh => (console.error("MemberCores: loading the games to spend MemberCores in failed:", bh), hh.settledGames = null, hh.staleAt = this.now() + 6e4, null)))
        };
        return this.current = hh, hh
      }
    }((async () => await Rh.c.makeSocialApiRequest("/social/membercore-games", await nh.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));

    function Hh() {
      if (!(0, kh.memberCorePlansSold)()) return;
      Th.load(!0);
      const {
        data: hh,
        failed: bh
      } = Oh.c.getState();
      null !== hh || bh || Oh.c.refreshUnlessFetching()
    }

    function th(hh, bh) {
      const [Bh, Vh] = (0, xh.useState)((() => hh ? Th.peek(bh) : null));
      return (0, xh.useEffect)((() => {
        if (!hh) return;
        let Bh = !1;
        return Th.load(bh).then((hh => {
          Bh || Vh(hh)
        })), () => {
          Bh = !0
        }
      }), [hh, bh]), hh ? Bh : null
    }

    function fh() {
      let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const bh = (0, kh.useMemberCorePlansSold)(),
        Bh = th(hh && bh, !0);
      return (0, xh.useMemo)((() => null === Bh ? null : function(hh, bh) {
        const [Bh] = bh;
        return void 0 === Bh ? null : {
          games: hh,
          levels: bh.map((hh => {
            let {
              cores: bh
            } = hh;
            return bh
          })),
          smallestPlan: Bh.pkg
        }
      }(Bh.games, Bh.plans)), [Bh])
    }

    function Xh() {
      var hh, bh;
      return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
    }
  },
  10534: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      g: () => Wh,
      i: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(3286),
      kh = Bh(1965),
      Oh = Bh(2139),
      vh = Bh(1388),
      Zh = Bh(1391);
    class Rh extends Vh.b {
      constructor() {
        super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
          retries: bh ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Oh.d, "memberships")
      }
      async end(hh) {
        const bh = {
            delegationId: hh
          },
          Bh = await this.send("/social/membercores/end", bh);
        return "ended" === Bh.outcome && this.refresh(), Bh
      }
      async endLockNow(hh) {
        const bh = {
          delegationId: hh
        };
        await this.send("/social/membercores/end-lock-now", bh), this.refresh()
      }
      async send(hh, bh) {
        return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const nh = new Rh;

    function oh() {
      const {
        userContext: hh
      } = (0, vh.e)();
      (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
      const bh = (0, Vh.f)(nh, !0);
      return bh.accountId === hh.whamm ? bh : {
        ...bh,
        data: null
      }
    }

    function Wh(hh, bh) {
      return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
    }
  },
  10539: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      g: () => Rh,
      h: () => Oh,
      j: () => nh,
      m: () => vh,
      n: () => kh
    });
    var xh = Bh(2773),
      Vh = Bh(10547);

    function kh(hh, bh) {
      var Bh;
      return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
    }

    function Oh(hh) {
      return hh.flatMap((hh => {
        const bh = (0, xh.I)(hh.productId);
        return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
          cores: bh,
          pkg: hh
        }]
      })).sort(((hh, bh) => hh.cores - bh.cores))
    }
    const vh = {
      entitlementId: xh.F,
      placementId: xh.J
    };

    function Zh(hh) {
      return hh.flatMap((hh => {
        const bh = (0, xh.I)(hh);
        return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
      }))
    }

    function Rh(hh, bh) {
      return hh.filter((hh => bh.includes(hh.cores)))
    }

    function nh(hh, bh, Bh) {
      if (null === hh) return new Map;
      let xh = [];
      return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
        let {
          delegationId: Bh
        } = bh;
        return [Bh, hh.date.at]
      })))
    }
  },
  10550: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      e: () => Th,
      i: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(2773),
      kh = Bh(5689),
      Oh = Bh(2748),
      vh = Bh(10534),
      Zh = Bh(10539),
      Rh = Bh(5911);

    function nh(hh) {
      return null !== hh && hh.info.store === (0, Oh.getBillingStore)()
    }

    function oh(hh) {
      return (0, xh.useMemo)((() => null === hh ? [] : (0, Zh.e)(hh)), [hh])
    }

    function Wh(hh) {
      let {
        subscription: bh,
        reload: Bh
      } = hh;
      const xh = oh(nh(bh) && (0, Oh.storeChangesPlansHere)() ? bh.actions.changeTo : null);
      return null === bh || 0 === xh.length ? null : {
        subscription: bh,
        levels: xh,
        reload: Bh
      }
    }

    function Th(hh) {
      let {
        subscription: bh
      } = hh;
      const Bh = nh(bh),
        xh = oh(Bh ? bh.actions.changeAtRenewalTo : null),
        kh = Bh ? bh.info.pendingProductId : null,
        Oh = null === kh ? null : (0, Vh.I)(kh);
      return null === bh || 0 === xh.length && null === Oh ? null : {
        subscription: bh,
        levels: xh,
        movingTo: Oh
      }
    }
    const Hh = {
      placementId: Vh.J,
      plan: {
        item: Vh.J
      },
      loadPreview: null
    };

    function th(hh) {
      let {
        inPopup: bh = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bh = (0, Oh.useMemberCorePlansSold)(),
        {
          offer: nh,
          purchaseUnderWay: oh,
          notice: Wh,
          subscribeHeld: Th,
          mountedRef: th,
          checkOut: fh,
          retry: Xh
        } = (0, Rh.d)(Hh, hh),
        [Kh, mh] = (0, xh.useState)(!1);
      let wh = null;
      async function lh(hh) {
        if (!(0, kh.f)() || bh) return !0;
        mh(!0);
        const Bh = await (0, kh.g)((0, Vh.H)(hh.cores), hh.pkg);
        return th.current && mh(!1), Bh && th.current
      }
      return Bh && "unavailable" !== (null === nh || void 0 === nh ? void 0 : nh.kind) ? "loaded" === (null === nh || void 0 === nh ? void 0 : nh.kind) && (wh = (0, Zh.h)(nh.packages)) : wh = [], {
        plans: wh,
        loadFailed: Bh && "loadFailed" === (null === nh || void 0 === nh ? void 0 : nh.kind),
        retry: Xh,
        purchaseUnderWay: oh || Kh,
        subscribeHeld: Th,
        notice: Wh,
        subscribePlan: async function(hh, bh) {
          if (!await lh(hh)) return null;
          const Bh = await fh(hh.pkg, bh);
          return "completed" === (null === Bh || void 0 === Bh ? void 0 : Bh.kind) && vh.c.refresh(), Bh
        },
        changePlan: async function(hh, bh, Bh) {
          if (!await lh(bh)) return null;
          const xh = await fh(bh.pkg, Bh, hh.subscription.key);
          return "completed" === (null === xh || void 0 === xh ? void 0 : xh.kind) && (vh.c.refresh(), th.current && hh.reload()), xh
        }
      }
    }
  },
  10555: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Xh,
      f: () => Kh
    });
    var xh = Bh(52),
      Vh = Bh(5407),
      kh = Bh(5404),
      Oh = Bh(119),
      vh = Bh(1388),
      Zh = Bh(2139),
      Rh = Bh(2748),
      nh = Bh(5458),
      oh = Bh(5714),
      Wh = Bh(5721),
      Th = Bh(5700),
      Hh = Bh(5382),
      th = Bh(5390);

    function fh(hh, bh) {
      let {
        customerInfo: Bh
      } = hh;
      const xh = (0, Oh.c)(Bh.entitlements, bh);
      if (void 0 !== xh) return Object.entries(Bh.subscriptions).find((hh => {
        let [, bh] = hh;
        return bh.productId === xh.productId && bh.store === xh.store && !(0, Vh.k)(bh.status)
      }))
    }

    function Xh(hh) {
      var bh;
      return null !== (bh = hh.pendingProductId) && void 0 !== bh ? bh : hh.productId
    }

    function Kh(hh, bh) {
      var Bh;
      const {
        userContext: Vh
      } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
      lh.current = hh;
      const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
      (0, xh.useEffect)((() => {
        if (!mh) return;
        let hh = !1;
        const bh = () => {
          (async function(hh) {
            var bh, Bh;
            const [xh, Vh] = await Promise.all([(0, th.getBillingClient)().getSubscriptions(), null === hh ? [] : (0, Hh.g)(hh.placementId)]), kh = void 0 === (null === hh || void 0 === hh ? void 0 : hh.renewalPlacementIdOf) ? void 0 : fh(xh, hh.entitlementId), Oh = void 0 === kh ? null : null !== (bh = null === hh || void 0 === hh || null === (Bh = hh.renewalPlacementIdOf) || void 0 === Bh ? void 0 : Bh.call(hh, Xh(kh[1]))) && void 0 !== bh ? bh : null;
            return [xh, null === Oh ? Vh : await (0, Hh.g)(Oh)]
          })(lh.current).then((bh => {
            let [Bh, xh] = bh;
            hh || (ih({
              for: Vh,
              answer: Bh,
              packages: xh
            }), Qh(!1))
          }), (bh => {
            console.error("Billing: loading the player's subscriptions failed:", bh), hh || Qh(!0)
          }))
        };
        bh();
        const Bh = Zh.d.addRefetchListener("billing", bh);
        return () => {
          hh = !0, Bh()
        }
      }), [mh, Vh, wh, Jh]);
      const ah = mh && null !== hh && null !== Ch && Ch.for === Vh,
        Nh = ah ? function(hh, bh, Bh, xh) {
          var Vh, vh;
          const Zh = (0, Th.d)(hh.customerInfo, bh, xh),
            nh = null === Zh ? void 0 : fh(hh, bh);
          if (null === Zh || void 0 === nh) return null;
          const [Wh, Hh] = nh, th = (0, Rh.getBillingStore)(), Kh = (0, Rh.getBillingSurface)(), mh = Xh(Hh), wh = Hh.store === th && null !== (Vh = Bh.find((hh => hh.productId === mh))) && void 0 !== Vh ? Vh : null;
          return {
            key: Wh,
            info: Hh,
            actions: (0, oh.o)(null !== (vh = (0, Oh.c)(hh.actions, Wh)) && void 0 !== vh ? vh : kh.u, Hh, Kh),
            date: Zh,
            pkg: wh,
            storePage: (0, oh.i)(Hh, Kh)
          }
        }(Ch.answer, hh.entitlementId, Ch.packages, Date.now()) : null;
      const gh = mh && null !== hh && Yh;
      return {
        subscription: Nh,
        loaded: ah,
        loading: mh && null !== hh && !ah && !gh,
        loadFailed: gh,
        busy: Lh,
        errorKey: dh,
        change: async function(hh, bh) {
          if (null === Nh || Lh || (0, Wh.b)(Vh)) return !1;
          if (void 0 !== bh && !await bh()) return !1;
          ph(!0), Ih(null);
          try {
            const bh = await
            function(hh, bh) {
              const Bh = (0, th.getBillingClient)();
              switch (bh) {
                case "cancel":
                  return Bh.cancelSubscription(hh);
                case "resume":
                  return Bh.resumeSubscription(hh);
                default:
                  return Bh.changeSubscriptionAtRenewal(hh, bh.changeAtRenewalTo)
              }
            }(Nh.key, hh);
            return ih((hh => null === hh ? null : {
              ...hh,
              for: Vh,
              answer: bh
            })), (0, nh.i)(), !1
          } catch (Bh) {
            return (0, Wh.f)(Bh, Ih), !0
          } finally {
            ph(!1)
          }
        },
        openManagePage: async function() {
          if (null !== Nh && !Lh && !(0, Wh.b)(Vh)) {
            ph(!0), Ih(null);
            try {
              await (0, Wh.e)(Nh.key)
            } catch (hh) {
              (0, Wh.f)(hh, Ih)
            } finally {
              ph(!1)
            }
          }
        },
        reload: function() {
          Qh(!1), Sh((hh => hh + 1))
        }
      }
    }
  },
  10547: (hh, bh, Bh) => {
    function xh(hh, bh) {
      let Bh = function(hh) {
        let bh = 0;
        for (const {
            cores: Bh
          }
          of hh) bh += Bh;
        return bh
      }(hh);
      const xh = [],
        Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
      for (const kh of Vh) {
        if (Bh <= bh) break;
        xh.push(kh), Bh -= kh.cores
      }
      return xh
    }
    Bh.d(bh, {
      e: () => xh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);