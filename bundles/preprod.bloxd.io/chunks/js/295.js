export const id = 295;
export const ids = [292, 295];
export const modules = {
  44539: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => RV,
      e: () => LV
    });
    FV(44444);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1649),
      yV = FV(41933),
      IV = FV(44435),
      dV = FV(41961),
      XV = FV(44546),
      MV = FV(1444);

    function LV() {
      const {
        t: VV
      } = (0, fV.D)();
      return (0, MV.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: VV("achievements:unverifiedHint"),
        children: VV("achievements:unverified")
      })
    }

    function jV(VV) {
      let {
        snapshot: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, fV.D)(), iV = kV.code, KV = (0, XV.c)(GV);
      return (0, MV.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, MV.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === KV.length ? FV("achievements:creatorGamesEmpty") : FV((0, dV.N)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), KV.map((VV => (0, MV.jsxs)("section", {
          className: lV()("AchievementCreatorGame", {
            Current: VV.current
          }),
          children: [(0, MV.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, MV.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: VV.name
            }), (0, MV.jsx)(LV, {}), (0, MV.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === VV.total ? FV("achievements:creatorUnlockedCount", {
                count: VV.unlocked.toLocaleString(iV)
              }) : FV("achievements:unlockedCount", {
                unlocked: VV.unlocked.toLocaleString(iV),
                total: VV.total.toLocaleString(iV)
              })
            })]
          }), VV.achievements.map((VV => (0, MV.jsx)(eV, {
            view: VV
          }, VV.key)))]
        }, VV.scope)))]
      })
    }
    const RV = (0, kV.memo)((function(VV) {
      let {
        snapshot: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return 0 === (0, XV.c)(GV).length ? null : (0, MV.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, MV.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: FV("achievements:creatorGames")
        }), (0, MV.jsx)(jV, {
          snapshot: GV
        })]
      })
    }));

    function eV(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, fV.D)(), iV = null === GV.unlockedAt;
      return (0, MV.jsxs)(KV.e, {
        level: 2,
        surface: iV ? "panel" : "card",
        className: lV()("AchievementRow", {
          Locked: iV
        }),
        children: [(0, MV.jsx)(yV.d, {
          className: "AchievementRowIcon",
          scope: GV.scope,
          id: GV.id,
          locked: iV
        }), (0, MV.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, MV.jsx)("span", {
            className: "AchievementRowTitle",
            children: GV.title
          }), (0, MV.jsx)("span", {
            className: "AchievementRowDescription",
            children: GV.description
          }), (0, MV.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [GV.progress && (0, MV.jsx)(IV.e, {
              value: GV.progress.value,
              target: GV.progress.target
            }), null !== GV.unlockedAt && (0, MV.jsx)("span", {
              children: FV("achievements:unlockedOn", {
                date: (0, dV.e)(kV.code, GV.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44450: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => KV
    });
    var kV = FV(4500),
      iV = FV(1565),
      lV = FV(41961),
      fV = FV(1444);

    function KV(VV) {
      return `AchievementDifficulty-${VV}`
    }

    function yV(VV) {
      let {
        difficulty: GV,
        labelShown: FV = !0
      } = VV;
      const {
        t: yV
      } = (0, iV.D)(), IV = kV.e.indexOf(GV) + 1;
      return (0, fV.jsxs)("span", {
        className: `AchievementDifficultyPips ${KV(GV)}`,
        children: [(0, fV.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kV.e.map(((VV, GV) => (0, fV.jsx)("span", {
            className: GV < IV ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, VV)))
        }), (0, fV.jsx)("span", {
          className: FV ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, lV.p)(yV, GV)
        })]
      })
    }
  },
  44435: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(1444);

    function KV(VV) {
      let {
        value: GV,
        target: FV,
        compact: kV = !1
      } = VV;
      const {
        t: KV,
        selectedLanguage: yV
      } = (0, lV.D)(), IV = KV("achievements:progress", {
        value: GV.toLocaleString(yV.code),
        target: FV.toLocaleString(yV.code)
      });
      return (0, fV.jsxs)("div", {
        className: iV()("AchievementProgress", {
          Compact: kV
        }),
        children: [(0, fV.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FV,
          "aria-valuenow": GV,
          "aria-valuetext": IV,
          children: (0, fV.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*GV/FV)}%`
            }
          })
        }), (0, fV.jsx)("span", {
          className: "AchievementProgressLabel",
          children: IV
        })]
      })
    }
  },
  54431: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => vV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(21),
      fV = FV(1422),
      KV = FV(1428),
      yV = FV(44411),
      IV = FV(2235),
      dV = FV(44417);

    function XV(VV) {
      switch (VV.kind) {
        case "unlock":
          return [VV.event.key];
        case "moreUnlocks":
          return VV.events.map((VV => VV.key));
        case "backfill":
          return VV.backfill.keys;
        case "claimed":
          return VV.claimed.keys
      }
    }

    function MV(VV, GV) {
      return "moreUnlocks" === VV.kind && "moreUnlocks" === GV.kind ? {
        kind: "moreUnlocks",
        events: [...VV.events, ...GV.events]
      } : "claimed" === VV.kind && "claimed" === GV.kind ? {
        kind: "claimed",
        claimed: (0, dV.e)(VV.claimed, GV.claimed)
      } : null
    }
    var LV = FV(2253),
      jV = (FV(41924), FV(1414)),
      RV = FV.n(jV),
      eV = FV(162),
      gV = FV(4497),
      YV = FV(41940),
      wV = FV(4500),
      oV = FV(1565),
      OV = FV(3071),
      tV = FV(3075),
      qV = FV(44403),
      AV = FV(44556),
      TV = FV(44539),
      cV = FV(41933),
      pV = FV(44450),
      aV = FV(41961),
      BV = FV(44546),
      mV = FV(4046),
      DV = FV(1444);

    function CV(VV, GV) {
      var FV;
      const kV = null !== (FV = (0, eV.d)(GV.companions, VV)) && void 0 !== FV ? FV : null,
        iV = (0, BV.b)(GV, VV);
      if (iV) {
        const {
          scope: GV,
          id: FV,
          title: lV,
          description: fV,
          gameName: KV
        } = iV;
        return {
          key: VV,
          scope: GV,
          id: FV,
          title: lV,
          description: fV,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: KV,
          companion: kV
        }
      }
      const lV = (0, gV.n)(VV),
        fV = YV.e.getDefinition(VV);
      return lV && fV ? {
        key: VV,
        scope: lV.scope,
        id: lV.name,
        title: fV.title,
        description: fV.description,
        difficulty: (0, wV.G)(fV),
        claimXp: (0, wV.Q)(fV),
        reward: YV.e.getReward(VV),
        creatorGameName: null,
        companion: kV
      } : (console.warn(`No achievement ${VV} to announce`), null)
    }

    function UV(VV) {
      return VV.reduce(((VV, GV) => wV.e.indexOf(GV.difficulty) > wV.e.indexOf(VV.difficulty) ? GV : VV))
    }

    function JV(VV) {
      return VV.filter((VV => null !== VV && "" !== VV)).join(" \xb7 ")
    }

    function EV(VV, GV, FV, kV, iV, lV) {
      const fV = kV.length.toLocaleString(GV);
      if ("claimed" === FV.kind) {
        const iV = JV((0, aV.K)(VV, GV, FV.claimed.xp, FV.claimed.rewards)),
          lV = "" === iV ? null : iV;
        return 1 === kV.length ? {
          name: kV[0].title,
          happened: VV("achievements:toastClaimedOne"),
          gains: lV,
          description: null
        } : {
          name: VV("achievements:toastClaimedMany", {
            count: fV
          }),
          happened: null,
          gains: lV,
          description: null
        }
      }
      const KV = function(VV, GV, FV, kV) {
          const iV = FV.filter((VV => kV.unclaimed.includes(VV.key)));
          let lV = 0;
          for (const IV of iV) lV += IV.claimXp;
          const fV = VV => kV.rewardScopes.includes(VV.scope),
            [KV] = iV;
          if (1 === iV.length && KV.reward && !fV(KV)) return (0, aV.G)(VV, GV, lV, [KV.reward], KV.scope);
          const yV = (0, dV.h)(iV.map((VV => fV(VV) ? VV.reward : null)));
          return (0, aV.G)(VV, GV, lV, yV, null)
        }(VV, GV, kV, iV),
        yV = lV && null !== KV ? VV("achievements:toastToClaim", {
          what: KV
        }) : KV;
      if ("backfill" === FV.kind) return {
        name: (0, aV.A)(VV, GV, FV.backfill.scope, FV.backfill.keys),
        happened: null,
        gains: yV,
        description: null
      };
      if ("unlock" === FV.kind || 1 === kV.length) {
        const [GV] = kV;
        if (null !== GV.creatorGameName) return {
          name: GV.title,
          happened: (0, DV.jsxs)(DV.Fragment, {
            children: [(0, DV.jsx)(TV.e, {}), JV([VV("achievements:toastCreator"), GV.creatorGameName])]
          }),
          gains: null,
          description: GV.description
        };
        const FV = null === GV.companion ? VV("achievements:toastUnlocked") : VV("achievements:toastUnlockedWith", {
          name: GV.companion
        });
        return {
          name: GV.title,
          happened: (0, DV.jsxs)(DV.Fragment, {
            children: [(0, DV.jsx)(pV.d, {
              difficulty: GV.difficulty,
              labelShown: !1
            }), FV]
          }),
          gains: yV,
          description: `${(0,aV.t)(VV,GV.scope)} \xb7 ${GV.description}`
        }
      }
      return {
        name: VV("achievements:toastMoreUnlocked", {
          count: fV
        }),
        happened: null,
        gains: yV,
        description: null
      }
    }

    function uV(VV, GV) {
      return "claimed" !== VV.kind && XV(VV).some((VV => GV.claimable.includes(VV)))
    }

    function rV(VV) {
      const GV = function(VV, GV) {
        const FV = XV(VV).flatMap((VV => {
          var FV;
          return GV.claimable.includes(VV) && null !== (FV = CV(VV, GV)) && void 0 !== FV ? FV : []
        }));
        return FV.length > 0 ? UV(FV).key : null
      }(VV, yV.achievementClientState.getSnapshot());
      null !== GV && (0, AV.g)(GV), fV.f.openPageOver(iV.C)
    }
    var ZV = FV(4489);
    (0, LV.j)({
      View: function(VV) {
        let {
          toastKey: GV,
          card: FV,
          showKeys: iV,
          hide: lV
        } = VV;
        const {
          t: fV,
          selectedLanguage: KV
        } = (0, oV.D)(), yV = (0, qV.d)(), dV = uV(FV, yV);
        (0, kV.useEffect)((() => {
          iV && dV && IV.i.noteActionShown(GV, tV.D)
        }), [GV, FV, iV, dV]);
        const MV = XV(FV).flatMap((VV => {
          var GV;
          return null !== (GV = CV(VV, yV)) && void 0 !== GV ? GV : []
        }));
        if (0 === MV.length) return null;
        const LV = UV(MV),
          {
            name: jV,
            happened: eV,
            gains: gV,
            description: YV
          } = EV(fV, KV.code, FV, MV, yV, dV);
        return (0, DV.jsxs)(mV.d, {
          className: RV()("NotificationToastNamed AchievementNotificationToast", (0, pV.h)(LV.difficulty)),
          children: [(0, DV.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, DV.jsx)(cV.d, {
              className: "AchievementNotificationToastIcon",
              scope: LV.scope,
              id: LV.id,
              locked: !1
            })
          }), (0, DV.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== YV && void 0 !== YV ? YV : void 0,
            children: [(0, DV.jsx)("div", {
              className: "NotificationToastName",
              children: jV
            }), [{
              line: eV,
              phoneHidden: !1
            }, {
              line: gV,
              phoneHidden: null !== eV
            }].map(((VV, GV) => {
              let {
                line: FV,
                phoneHidden: kV
              } = VV;
              return FV && (0, DV.jsx)("div", {
                className: RV()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: kV
                }),
                children: (0, DV.jsx)("span", {
                  children: FV
                })
              }, GV)
            }))]
          }), (0, DV.jsx)(OV.c, {
            action: dV ? {
              label: fV("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                rV(FV), lV()
              }
            } : null,
            showKeys: iV,
            hide: lV
          })]
        })
      },
      isClaimable: VV => uV(VV, yV.achievementClientState.getSnapshot()),
      show: rV
    });
    const WV = new class {
      constructor(VV) {
        this.options = VV, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(VV) {
        const GV = [VV.onUnlock((VV => {
          this.push(VV)
        })), VV.onBackfill((VV => {
          this.pushBackfill(VV)
        })), VV.onClaimed((VV => {
          this.pushClaimed(VV)
        })), VV.subscribe((() => {
          !0 === VV.getSnapshot().hidden && this.clear()
        })), IV.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const VV of GV) VV();
          this.clear()
        }
      }
      setHeld(VV) {
        this.isHeld = VV, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((VV => "claimed" === VV.kind)), IV.i.hideAchievements((VV => "claimed" !== VV.kind))
      }
      push(VV) {
        this.pending.push(VV), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(VV) {
        !this.options.isAchievementsMenuOpen() && VV.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: VV
        })
      }
      pushClaimed(VV) {
        VV.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: VV
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], IV.i.hideAchievements((() => !0))
      }
      flush() {
        const VV = this.pending.filter((VV => {
          var GV, FV, kV;
          return this.options.isAnnounceable(VV.key) && (null === (GV = null === (FV = (kV = this.options).announcesUnlock) || void 0 === FV ? void 0 : FV.call(kV, VV.key)) || void 0 === GV || GV)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const GV of VV) {
            const VV = this.getCards(),
              FV = VV.filter((VV => "unlock" === VV.kind)).length < 3 && !VV.some((VV => "moreUnlocks" === VV.kind));
            this.enqueue(FV ? {
              kind: "unlock",
              event: GV
            } : {
              kind: "moreUnlocks",
              events: [GV]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return IV.i.getToasts().flatMap((VV => "achievement" === VV.kind ? [VV.card] : []))
      }
      enqueue(VV) {
        for (const [GV, FV] of this.waiting.entries()) {
          const kV = MV(FV, VV);
          if (kV) return void(this.waiting[GV] = kV)
        }
        this.waiting.push(VV), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((VV => !IV.i.joinAchievement((GV => MV(GV, VV))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && IV.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [VV, ...GV] = this.waiting;
            this.waiting = GV, IV.i.showAchievement("moreUnlocks" === VV.kind && 1 === VV.events.length ? {
              kind: "unlock",
              event: VV.events[0]
            } : VV)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, KV.l)(fV.f.stack(), iV.C),
      isAnnounceable: VV => null !== CV(VV, yV.achievementClientState.getSnapshot()),
      announcesUnlock: ZV.i,
      getShownLimit: () => lV.e.get("isTouchScreen") ? 2 : 3
    });

    function vV() {
      const {
        loadingOverlayVisible: VV,
        menuStack: GV
      } = (0, lV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, KV.l)(GV, iV.C);
      return (0, kV.useEffect)((() => {
        WV.setHeld(VV || FV)
      }), [VV, FV]), (0, kV.useEffect)((() => WV.attach(yV.achievementClientState)), []), (0, kV.useEffect)((() => {
        FV && WV.achievementsMenuOpened()
      }), [FV]), null
    }
  },
  44403: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV,
      d: () => IV,
      e: () => LV
    });
    var kV = FV(76),
      iV = FV(44411);

    function lV(VV) {
      let {
        achRarities: GV
      } = VV;
      return new Map(Object.entries(GV).map((VV => {
        let [GV, {
          achPercent: FV,
          achTier: kV
        }] = VV;
        return [GV, {
          percent: FV,
          tier: kV
        }]
      })))
    }
    var fV = FV(2019),
      KV = FV(1475),
      yV = FV(21);

    function IV() {
      const [VV, GV] = (0, kV.useState)((() => iV.achievementClientState.getSnapshot()));
      return (0, kV.useEffect)((() => (GV(iV.achievementClientState.getSnapshot()), iV.achievementClientState.subscribe((() => {
        GV(iV.achievementClientState.getSnapshot())
      })))), []), VV
    }
    const dV = new class {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = VV, this.now = GV, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      load() {
        const VV = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && VV - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = VV, this.fetchRarities().then((VV => {
          this.mocked || this.set(lV(VV))
        }), (VV => {
          console.error("Failed to load achievement rarities", VV)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(VV) {
        this.mocked = !0, this.set(lV(VV))
      }
      set(VV) {
        this.rarities = VV;
        for (const GV of this.listeners) GV()
      }
    }((async () => fV.e.makeSocialApiRequest("/social/get-achievement-rarity", await KV.userContextManager.getCurrentUserContext())));

    function XV() {
      const [VV, GV] = (0, kV.useState)((() => dV.get()));
      return (0, kV.useEffect)((() => (dV.load(), GV(dV.get()), dV.subscribe((() => {
        GV(dV.get())
      })))), []), VV
    }
    const MV = (0, kV.createContext)(null);

    function LV() {
      const VV = (0, kV.useContext)(MV),
        {
          gameState: GV
        } = (0, yV.l)(["gameState"]),
        {
          hasRecord: FV
        } = IV();
      return null !== VV && void 0 !== VV ? VV : "inGame" === GV && FV
    }
  },
  44556: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      f: () => fV,
      g: () => lV
    });
    const kV = 5e3;
    let iV = null;

    function lV(VV) {
      iV = {
        key: VV,
        atMs: performance.now()
      }
    }

    function fV() {
      return iV && performance.now() - iV.atMs < kV ? iV.key : null
    }

    function KV() {
      iV = null
    }
  },
  44546: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV
    });
    var kV = FV(4497);

    function iV(VV, GV) {
      let FV = 0;
      for (const lV in VV.unlocks) {
        var iV;
        (null === (iV = (0, kV.n)(lV)) || void 0 === iV ? void 0 : iV.scope) === GV && FV++
      }
      return FV
    }

    function lV(VV) {
      const {
        creatorSet: GV
      } = VV, FV = [];
      if (GV) {
        const {
          scope: lV,
          name: fV
        } = GV.game, KV = GV.achievements.map((GV => {
          const FV = (0, kV.g)(lV, GV.id),
            iV = Object.hasOwn(VV.unlocks, FV) ? VV.unlocks[FV] : null,
            fV = Object.hasOwn(VV.counters, FV) ? VV.counters[FV] : 0;
          return {
            key: FV,
            scope: lV,
            id: GV.id,
            title: GV.title,
            description: GV.description,
            unlockedAt: iV,
            progress: null === iV && void 0 !== GV.target ? {
              value: Math.min(fV, GV.target),
              target: GV.target
            } : null
          }
        }));
        FV.push({
          scope: lV,
          name: fV,
          current: !0,
          unlocked: iV(VV, lV),
          total: KV.length,
          achievements: [...KV.filter((VV => null !== VV.unlockedAt)), ...KV.filter((VV => null === VV.unlockedAt))]
        })
      }
      for (const kV of VV.creatorGames) kV.scope !== (null === GV || void 0 === GV ? void 0 : GV.game.scope) && FV.push({
        scope: kV.scope,
        name: kV.name,
        current: !1,
        unlocked: iV(VV, kV.scope),
        total: null,
        achievements: []
      });
      return FV
    }

    function fV(VV, GV) {
      const FV = (0, kV.n)(GV);
      if (!FV || !(0, kV.j)(FV.scope)) return null;
      const [iV] = lV(VV), fV = null !== iV && void 0 !== iV && iV.current && iV.scope === FV.scope ? iV.achievements.find((VV => VV.key === GV)) : void 0;
      return fV ? {
        ...fV,
        gameName: iV.name
      } : null
    }
  },
  39427: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = 10
  },
  44444: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);