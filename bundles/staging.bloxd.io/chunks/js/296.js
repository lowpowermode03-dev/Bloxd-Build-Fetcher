export const id = 296;
export const ids = [293, 296];
export const modules = {
  44475: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI,
      d: () => HI
    });
    eI(44396);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1533),
      fI = eI(41934),
      GI = eI(44387),
      uI = eI(41964),
      yI = eI(44477),
      TI = eI(1336);

    function HI() {
      const {
        t: II
      } = (0, KI.C)();
      return (0, TI.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: II("achievements:unverifiedHint"),
        children: II("achievements:unverified")
      })
    }

    function vI(II) {
      let {
        snapshot: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, KI.C)(), XI = AI.code, SI = (0, yI.g)(LI);
      return (0, TI.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, TI.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === SI.length ? eI("achievements:creatorGamesEmpty") : eI((0, uI.W)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), SI.map((II => (0, TI.jsxs)("section", {
          className: aI()("AchievementCreatorGame", {
            Current: II.current
          }),
          children: [(0, TI.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, TI.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: II.name
            }), (0, TI.jsx)(HI, {}), (0, TI.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === II.total ? eI("achievements:creatorUnlockedCount", {
                count: II.unlocked.toLocaleString(XI)
              }) : eI("achievements:unlockedCount", {
                unlocked: II.unlocked.toLocaleString(XI),
                total: II.total.toLocaleString(XI)
              })
            })]
          }), II.achievements.map((II => (0, TI.jsx)(JI, {
            view: II
          }, II.key)))]
        }, II.scope)))]
      })
    }
    const cI = (0, AI.memo)((function(II) {
      let {
        snapshot: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return 0 === (0, yI.g)(LI).length ? null : (0, TI.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, TI.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: eI("achievements:creatorGames")
        }), (0, TI.jsx)(vI, {
          snapshot: LI
        })]
      })
    }));

    function JI(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, KI.C)(), XI = null === LI.unlockedAt;
      return (0, TI.jsxs)(SI.b, {
        level: 2,
        surface: XI ? "panel" : "card",
        className: aI()("AchievementRow", {
          Locked: XI
        }),
        children: [(0, TI.jsx)(fI.d, {
          className: "AchievementRowIcon",
          scope: LI.scope,
          id: LI.id,
          locked: XI
        }), (0, TI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, TI.jsx)("span", {
            className: "AchievementRowTitle",
            children: LI.title
          }), (0, TI.jsx)("span", {
            className: "AchievementRowDescription",
            children: LI.description
          }), (0, TI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [LI.progress && (0, TI.jsx)(GI.b, {
              value: LI.progress.value,
              target: LI.progress.target
            }), null !== LI.unlockedAt && (0, TI.jsx)("span", {
              children: eI("achievements:unlockedOn", {
                date: (0, uI.c)(AI.code, LI.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44401: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      e: () => SI
    });
    var AI = eI(4335),
      XI = eI(1438),
      aI = eI(41964),
      KI = eI(1336);

    function SI(II) {
      return `AchievementDifficulty-${II}`
    }

    function fI(II) {
      let {
        difficulty: LI,
        labelShown: eI = !0
      } = II;
      const {
        t: fI
      } = (0, XI.C)(), GI = AI.f.indexOf(LI) + 1;
      return (0, KI.jsxs)("span", {
        className: `AchievementDifficultyPips ${SI(LI)}`,
        children: [(0, KI.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: AI.f.map(((II, LI) => (0, KI.jsx)("span", {
            className: LI < GI ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, II)))
        }), (0, KI.jsx)("span", {
          className: eI ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, aI.l)(fI, LI)
        })]
      })
    }
  },
  44387: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(1336);

    function SI(II) {
      let {
        value: LI,
        target: eI,
        compact: AI = !1
      } = II;
      const {
        t: SI,
        selectedLanguage: fI
      } = (0, aI.C)(), GI = SI("achievements:progress", {
        value: LI.toLocaleString(fI.code),
        target: eI.toLocaleString(fI.code)
      });
      return (0, KI.jsxs)("div", {
        className: XI()("AchievementProgress", {
          Compact: AI
        }),
        children: [(0, KI.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eI,
          "aria-valuenow": LI,
          "aria-valuetext": GI,
          children: (0, KI.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*LI/eI)}%`
            }
          })
        }), (0, KI.jsx)("span", {
          className: "AchievementProgressLabel",
          children: GI
        })]
      })
    }
  },
  54657: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => EI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(26),
      KI = eI(1315),
      SI = eI(1326),
      fI = eI(44371),
      GI = eI(2120),
      uI = eI(44374);

    function yI(II) {
      switch (II.kind) {
        case "unlock":
          return [II.event.key];
        case "moreUnlocks":
          return II.events.map((II => II.key));
        case "backfill":
          return II.backfill.keys;
        case "claimed":
          return II.claimed.keys
      }
    }

    function TI(II, LI) {
      return "moreUnlocks" === II.kind && "moreUnlocks" === LI.kind ? {
        kind: "moreUnlocks",
        events: [...II.events, ...LI.events]
      } : "claimed" === II.kind && "claimed" === LI.kind ? {
        kind: "claimed",
        claimed: (0, uI.g)(II.claimed, LI.claimed)
      } : null
    }
    var HI = eI(2138),
      vI = (eI(41922), eI(1309)),
      cI = eI.n(vI),
      JI = eI(162),
      BI = eI(4328),
      hI = eI(41942),
      pI = eI(4335),
      zI = eI(1438),
      dI = eI(2985),
      CI = eI(2991),
      wI = eI(44369),
      mI = eI(44491),
      UI = eI(44475),
      sI = eI(41934),
      WI = eI(44401),
      FI = eI(41964),
      lI = eI(44477),
      nI = eI(3911),
      DI = eI(1336);

    function OI(II, LI) {
      var eI;
      const AI = null !== (eI = (0, JI.b)(LI.companions, II)) && void 0 !== eI ? eI : null,
        XI = (0, lI.d)(LI, II);
      if (XI) {
        const {
          scope: LI,
          id: eI,
          title: aI,
          description: KI,
          gameName: SI
        } = XI;
        return {
          key: II,
          scope: LI,
          id: eI,
          title: aI,
          description: KI,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: SI,
          companion: AI
        }
      }
      const aI = (0, BI.l)(II),
        KI = hI.d.getDefinition(II);
      return aI && KI ? {
        key: II,
        scope: aI.scope,
        id: aI.name,
        title: KI.title,
        description: KI.description,
        difficulty: (0, pI.N)(KI),
        claimXp: (0, pI.bb)(KI),
        reward: hI.d.getReward(II),
        creatorGameName: null,
        companion: AI
      } : (console.warn(`No achievement ${II} to announce`), null)
    }

    function MI(II) {
      return II.reduce(((II, LI) => pI.f.indexOf(LI.difficulty) > pI.f.indexOf(II.difficulty) ? LI : II))
    }

    function NI(II) {
      return II.filter((II => null !== II && "" !== II)).join(" \xb7 ")
    }

    function ZI(II, LI, eI, AI, XI, aI) {
      const KI = AI.length.toLocaleString(LI);
      if ("claimed" === eI.kind) {
        const XI = NI((0, FI.R)(II, LI, eI.claimed.xp, eI.claimed.rewards)),
          aI = "" === XI ? null : XI;
        return 1 === AI.length ? {
          name: AI[0].title,
          happened: II("achievements:toastClaimedOne"),
          gains: aI,
          description: null
        } : {
          name: II("achievements:toastClaimedMany", {
            count: KI
          }),
          happened: null,
          gains: aI,
          description: null
        }
      }
      const SI = function(II, LI, eI, AI) {
          const XI = eI.filter((II => AI.unclaimed.includes(II.key)));
          let aI = 0;
          for (const GI of XI) aI += GI.claimXp;
          const KI = II => AI.rewardScopes.includes(II.scope),
            [SI] = XI;
          if (1 === XI.length && SI.reward && !KI(SI)) return (0, FI.K)(II, LI, aI, [SI.reward], SI.scope);
          const fI = (0, uI.k)(XI.map((II => KI(II) ? II.reward : null)));
          return (0, FI.K)(II, LI, aI, fI, null)
        }(II, LI, AI, XI),
        fI = aI && null !== SI ? II("achievements:toastToClaim", {
          what: SI
        }) : SI;
      if ("backfill" === eI.kind) return {
        name: (0, FI.F)(II, LI, eI.backfill.scope, eI.backfill.keys),
        happened: null,
        gains: fI,
        description: null
      };
      if ("unlock" === eI.kind || 1 === AI.length) {
        const [LI] = AI;
        if (null !== LI.creatorGameName) return {
          name: LI.title,
          happened: (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)(UI.d, {}), NI([II("achievements:toastCreator"), LI.creatorGameName])]
          }),
          gains: null,
          description: LI.description
        };
        const eI = null === LI.companion ? II("achievements:toastUnlocked") : II("achievements:toastUnlockedWith", {
          name: LI.companion
        });
        return {
          name: LI.title,
          happened: (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)(WI.d, {
              difficulty: LI.difficulty,
              labelShown: !1
            }), eI]
          }),
          gains: fI,
          description: `${(0,FI.x)(II,LI.scope)} \xb7 ${LI.description}`
        }
      }
      return {
        name: II("achievements:toastMoreUnlocked", {
          count: KI
        }),
        happened: null,
        gains: fI,
        description: null
      }
    }

    function jI(II, LI) {
      return "claimed" !== II.kind && yI(II).some((II => LI.claimable.includes(II)))
    }

    function QI(II) {
      const LI = function(II, LI) {
        const eI = yI(II).flatMap((II => {
          var eI;
          return LI.claimable.includes(II) && null !== (eI = OI(II, LI)) && void 0 !== eI ? eI : []
        }));
        return eI.length > 0 ? MI(eI).key : null
      }(II, fI.achievementClientState.getSnapshot());
      null !== LI && (0, mI.f)(LI), KI.h.openPageOver(XI.G)
    }
    var iI = eI(4324);
    (0, HI.j)({
      View: function(II) {
        let {
          toastKey: LI,
          card: eI,
          showKeys: XI,
          hide: aI
        } = II;
        const {
          t: KI,
          selectedLanguage: SI
        } = (0, zI.C)(), fI = (0, wI.f)(), uI = jI(eI, fI);
        (0, AI.useEffect)((() => {
          XI && uI && GI.i.noteActionShown(LI, CI.F)
        }), [LI, eI, XI, uI]);
        const TI = yI(eI).flatMap((II => {
          var LI;
          return null !== (LI = OI(II, fI)) && void 0 !== LI ? LI : []
        }));
        if (0 === TI.length) return null;
        const HI = MI(TI),
          {
            name: vI,
            happened: JI,
            gains: BI,
            description: hI
          } = ZI(KI, SI.code, eI, TI, fI, uI);
        return (0, DI.jsxs)(nI.d, {
          className: cI()("NotificationToastNamed AchievementNotificationToast", (0, WI.e)(HI.difficulty)),
          children: [(0, DI.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, DI.jsx)(sI.d, {
              className: "AchievementNotificationToastIcon",
              scope: HI.scope,
              id: HI.id,
              locked: !1
            })
          }), (0, DI.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== hI && void 0 !== hI ? hI : void 0,
            children: [(0, DI.jsx)("div", {
              className: "NotificationToastName",
              children: vI
            }), [{
              line: JI,
              phoneHidden: !1
            }, {
              line: BI,
              phoneHidden: null !== JI
            }].map(((II, LI) => {
              let {
                line: eI,
                phoneHidden: AI
              } = II;
              return eI && (0, DI.jsx)("div", {
                className: cI()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: AI
                }),
                children: (0, DI.jsx)("span", {
                  children: eI
                })
              }, LI)
            }))]
          }), (0, DI.jsx)(dI.d, {
            action: uI ? {
              label: KI("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                QI(eI), aI()
              }
            } : null,
            showKeys: XI,
            hide: aI
          })]
        })
      },
      isClaimable: II => jI(II, fI.achievementClientState.getSnapshot()),
      show: QI
    });
    const VI = new class {
      constructor(II) {
        this.options = II, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(II) {
        const LI = [II.onUnlock((II => {
          this.push(II)
        })), II.onBackfill((II => {
          this.pushBackfill(II)
        })), II.onClaimed((II => {
          this.pushClaimed(II)
        })), II.subscribe((() => {
          !0 === II.getSnapshot().hidden && this.clear()
        })), GI.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const II of LI) II();
          this.clear()
        }
      }
      setHeld(II) {
        this.isHeld = II, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((II => "claimed" === II.kind)), GI.i.hideAchievements((II => "claimed" !== II.kind))
      }
      push(II) {
        this.pending.push(II), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(II) {
        !this.options.isAchievementsMenuOpen() && II.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: II
        })
      }
      pushClaimed(II) {
        II.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: II
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], GI.i.hideAchievements((() => !0))
      }
      flush() {
        const II = this.pending.filter((II => {
          var LI, eI, AI;
          return this.options.isAnnounceable(II.key) && (null === (LI = null === (eI = (AI = this.options).announcesUnlock) || void 0 === eI ? void 0 : eI.call(AI, II.key)) || void 0 === LI || LI)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const LI of II) {
            const II = this.getCards(),
              eI = II.filter((II => "unlock" === II.kind)).length < 3 && !II.some((II => "moreUnlocks" === II.kind));
            this.enqueue(eI ? {
              kind: "unlock",
              event: LI
            } : {
              kind: "moreUnlocks",
              events: [LI]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return GI.i.getToasts().flatMap((II => "achievement" === II.kind ? [II.card] : []))
      }
      enqueue(II) {
        for (const [LI, eI] of this.waiting.entries()) {
          const AI = TI(eI, II);
          if (AI) return void(this.waiting[LI] = AI)
        }
        this.waiting.push(II), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((II => !GI.i.joinAchievement((LI => TI(LI, II))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && GI.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [II, ...LI] = this.waiting;
            this.waiting = LI, GI.i.showAchievement("moreUnlocks" === II.kind && 1 === II.events.length ? {
              kind: "unlock",
              event: II.events[0]
            } : II)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, SI.i)(KI.h.stack(), XI.G),
      isAnnounceable: II => null !== OI(II, fI.achievementClientState.getSnapshot()),
      announcesUnlock: iI.g,
      getShownLimit: () => aI.e.get("isTouchScreen") ? 2 : 3
    });

    function EI() {
      const {
        loadingOverlayVisible: II,
        menuStack: LI
      } = (0, aI.n)(["loadingOverlayVisible", "menuStack"]), eI = (0, SI.i)(LI, XI.G);
      return (0, AI.useEffect)((() => {
        VI.setHeld(II || eI)
      }), [II, eI]), (0, AI.useEffect)((() => VI.attach(fI.achievementClientState)), []), (0, AI.useEffect)((() => {
        eI && VI.achievementsMenuOpened()
      }), [eI]), null
    }
  },
  44369: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      f: () => GI,
      g: () => HI
    });
    var AI = eI(73),
      XI = eI(44371);

    function aI(II) {
      let {
        achRarities: LI
      } = II;
      return new Map(Object.entries(LI).map((II => {
        let [LI, {
          achPercent: eI,
          achTier: AI
        }] = II;
        return [LI, {
          percent: eI,
          tier: AI
        }]
      })))
    }
    var KI = eI(1905),
      SI = eI(1374),
      fI = eI(26);

    function GI() {
      const [II, LI] = (0, AI.useState)((() => XI.achievementClientState.getSnapshot()));
      return (0, AI.useEffect)((() => (LI(XI.achievementClientState.getSnapshot()), XI.achievementClientState.subscribe((() => {
        LI(XI.achievementClientState.getSnapshot())
      })))), []), II
    }
    const uI = new class {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = II, this.now = LI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      load() {
        const II = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && II - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = II, this.fetchRarities().then((II => {
          this.mocked || this.set(aI(II))
        }), (II => {
          console.error("Failed to load achievement rarities", II)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(II) {
        this.mocked = !0, this.set(aI(II))
      }
      set(II) {
        this.rarities = II;
        for (const LI of this.listeners) LI()
      }
    }((async () => KI.b.makeSocialApiRequest("/social/get-achievement-rarity", await SI.userContextManager.getCurrentUserContext())));

    function yI() {
      const [II, LI] = (0, AI.useState)((() => uI.get()));
      return (0, AI.useEffect)((() => (uI.load(), LI(uI.get()), uI.subscribe((() => {
        LI(uI.get())
      })))), []), II
    }
    const TI = (0, AI.createContext)(null);

    function HI() {
      const II = (0, AI.useContext)(TI),
        {
          gameState: LI
        } = (0, fI.n)(["gameState"]),
        {
          hasRecord: eI
        } = GI();
      return null !== II && void 0 !== II ? II : "inGame" === LI && eI
    }
  },
  44491: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => KI,
      f: () => aI
    });
    const AI = 5e3;
    let XI = null;

    function aI(II) {
      XI = {
        key: II,
        atMs: performance.now()
      }
    }

    function KI() {
      return XI && performance.now() - XI.atMs < AI ? XI.key : null
    }

    function SI() {
      XI = null
    }
  },
  44477: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(4328);

    function XI(II, LI) {
      let eI = 0;
      for (const aI in II.unlocks) {
        var XI;
        (null === (XI = (0, AI.l)(aI)) || void 0 === XI ? void 0 : XI.scope) === LI && eI++
      }
      return eI
    }

    function aI(II) {
      const {
        creatorSet: LI
      } = II, eI = [];
      if (LI) {
        const {
          scope: aI,
          name: KI
        } = LI.game, SI = LI.achievements.map((LI => {
          const eI = (0, AI.g)(aI, LI.id),
            XI = Object.hasOwn(II.unlocks, eI) ? II.unlocks[eI] : null,
            KI = Object.hasOwn(II.counters, eI) ? II.counters[eI] : 0;
          return {
            key: eI,
            scope: aI,
            id: LI.id,
            title: LI.title,
            description: LI.description,
            unlockedAt: XI,
            progress: null === XI && void 0 !== LI.target ? {
              value: Math.min(KI, LI.target),
              target: LI.target
            } : null
          }
        }));
        eI.push({
          scope: aI,
          name: KI,
          current: !0,
          unlocked: XI(II, aI),
          total: SI.length,
          achievements: [...SI.filter((II => null !== II.unlockedAt)), ...SI.filter((II => null === II.unlockedAt))]
        })
      }
      for (const AI of II.creatorGames) AI.scope !== (null === LI || void 0 === LI ? void 0 : LI.game.scope) && eI.push({
        scope: AI.scope,
        name: AI.name,
        current: !1,
        unlocked: XI(II, AI.scope),
        total: null,
        achievements: []
      });
      return eI
    }

    function KI(II, LI) {
      const eI = (0, AI.l)(LI);
      if (!eI || !(0, AI.k)(eI.scope)) return null;
      const [XI] = aI(II), KI = null !== XI && void 0 !== XI && XI.current && XI.scope === eI.scope ? XI.achievements.find((II => II.key === LI)) : void 0;
      return KI ? {
        ...KI,
        gameName: XI.name
      } : null
    }
  },
  39339: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 10
  },
  44396: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);