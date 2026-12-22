export const id = 296;
export const ids = [293, 296];
export const modules = {
  44623: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => GF,
      f: () => CF
    });
    yF(44541);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1546),
      uF = yF(42043),
      HF = yF(44533),
      NF = yF(42075),
      rF = yF(44630),
      AF = yF(1343);

    function CF() {
      const {
        t: FF
      } = (0, ZF.H)();
      return (0, AF.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: FF("achievements:unverifiedHint"),
        children: FF("achievements:unverified")
      })
    }

    function JF(FF) {
      let {
        snapshot: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, ZF.H)(), VF = EF.code, pF = (0, rF.h)(LF);
      return (0, AF.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AF.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === pF.length ? yF("achievements:creatorGamesEmpty") : yF((0, NF._)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), pF.map((FF => (0, AF.jsxs)("section", {
          className: UF()("AchievementCreatorGame", {
            Current: FF.current
          }),
          children: [(0, AF.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AF.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: FF.name
            }), (0, AF.jsx)(CF, {}), (0, AF.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === FF.total ? yF("achievements:creatorUnlockedCount", {
                count: FF.unlocked.toLocaleString(VF)
              }) : yF("achievements:unlockedCount", {
                unlocked: FF.unlocked.toLocaleString(VF),
                total: FF.total.toLocaleString(VF)
              })
            })]
          }), FF.achievements.map((FF => (0, AF.jsx)(eF, {
            view: FF
          }, FF.key)))]
        }, FF.scope)))]
      })
    }
    const GF = (0, EF.memo)((function(FF) {
      let {
        snapshot: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return 0 === (0, rF.h)(LF).length ? null : (0, AF.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AF.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: yF("achievements:creatorGames")
        }), (0, AF.jsx)(JF, {
          snapshot: LF
        })]
      })
    }));

    function eF(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, ZF.H)(), VF = null === LF.unlockedAt;
      return (0, AF.jsxs)(pF.d, {
        level: 2,
        surface: VF ? "panel" : "card",
        className: UF()("AchievementRow", {
          Locked: VF
        }),
        children: [(0, AF.jsx)(uF.c, {
          className: "AchievementRowIcon",
          scope: LF.scope,
          id: LF.id,
          locked: VF
        }), (0, AF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AF.jsx)("span", {
            className: "AchievementRowTitle",
            children: LF.title
          }), (0, AF.jsx)("span", {
            className: "AchievementRowDescription",
            children: LF.description
          }), (0, AF.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [LF.progress && (0, AF.jsx)(HF.b, {
              value: LF.progress.value,
              target: LF.progress.target
            }), null !== LF.unlockedAt && (0, AF.jsx)("span", {
              children: yF("achievements:unlockedOn", {
                date: (0, NF.c)(EF.code, LF.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44543: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => pF
    });
    var EF = yF(4427),
      VF = yF(1469),
      UF = yF(42075),
      ZF = yF(1343);

    function pF(FF) {
      return `AchievementDifficulty-${FF}`
    }

    function uF(FF) {
      let {
        difficulty: LF,
        labelShown: yF = !0
      } = FF;
      const {
        t: uF
      } = (0, VF.H)(), HF = EF.e.indexOf(LF) + 1;
      return (0, ZF.jsxs)("span", {
        className: `AchievementDifficultyPips ${pF(LF)}`,
        children: [(0, ZF.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: EF.e.map(((FF, LF) => (0, ZF.jsx)("span", {
            className: LF < HF ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, FF)))
        }), (0, ZF.jsx)("span", {
          className: yF ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, UF.m)(uF, LF)
        })]
      })
    }
  },
  44533: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(1343);

    function pF(FF) {
      let {
        value: LF,
        target: yF,
        compact: EF = !1
      } = FF;
      const {
        t: pF,
        selectedLanguage: uF
      } = (0, UF.H)(), HF = pF("achievements:progress", {
        value: LF.toLocaleString(uF.code),
        target: yF.toLocaleString(uF.code)
      });
      return (0, ZF.jsxs)("div", {
        className: VF()("AchievementProgress", {
          Compact: EF
        }),
        children: [(0, ZF.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": yF,
          "aria-valuenow": LF,
          "aria-valuetext": HF,
          children: (0, ZF.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*LF/yF)}%`
            }
          })
        }), (0, ZF.jsx)("span", {
          className: "AchievementProgressLabel",
          children: HF
        })]
      })
    }
  },
  54575: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => BF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(15),
      ZF = yF(1309),
      pF = yF(1325),
      uF = yF(44512),
      HF = yF(2194),
      NF = yF(44517);

    function rF(FF) {
      switch (FF.kind) {
        case "unlock":
          return [FF.event.key];
        case "moreUnlocks":
          return FF.events.map((FF => FF.key));
        case "backfill":
          return FF.backfill.keys;
        case "claimed":
          return FF.claimed.keys
      }
    }

    function AF(FF, LF) {
      return "moreUnlocks" === FF.kind && "moreUnlocks" === LF.kind ? {
        kind: "moreUnlocks",
        events: [...FF.events, ...LF.events]
      } : "claimed" === FF.kind && "claimed" === LF.kind ? {
        kind: "claimed",
        claimed: (0, NF.f)(FF.claimed, LF.claimed)
      } : null
    }
    var CF = yF(2203),
      JF = (yF(42027), yF(1302)),
      GF = yF.n(JF),
      eF = yF(144),
      bF = yF(4422),
      vF = yF(42056),
      QF = yF(4427),
      MF = yF(1469),
      wF = yF(3039),
      aF = yF(3043),
      RF = yF(44509),
      qF = yF(44645),
      gF = yF(44623),
      fF = yF(42043),
      tF = yF(44543),
      XF = yF(42075),
      kF = yF(44630),
      PF = yF(3957),
      nF = yF(1343);

    function IF(FF, LF) {
      var yF;
      const EF = null !== (yF = (0, eF.b)(LF.companions, FF)) && void 0 !== yF ? yF : null,
        VF = (0, kF.d)(LF, FF);
      if (VF) {
        const {
          scope: LF,
          id: yF,
          title: UF,
          description: ZF,
          gameName: pF
        } = VF;
        return {
          key: FF,
          scope: LF,
          id: yF,
          title: UF,
          description: ZF,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: pF,
          companion: EF
        }
      }
      const UF = (0, bF.h)(FF),
        ZF = vF.d.getDefinition(FF);
      return UF && ZF ? {
        key: FF,
        scope: UF.scope,
        id: UF.name,
        title: ZF.title,
        description: ZF.description,
        difficulty: (0, QF.U)(ZF),
        claimXp: (0, QF.nb)(ZF),
        reward: vF.d.getReward(FF),
        creatorGameName: null,
        companion: EF
      } : (console.warn(`No achievement ${FF} to announce`), null)
    }

    function DF(FF) {
      return FF.reduce(((FF, LF) => QF.e.indexOf(LF.difficulty) > QF.e.indexOf(FF.difficulty) ? LF : FF))
    }

    function WF(FF) {
      return FF.filter((FF => null !== FF && "" !== FF)).join(" \xb7 ")
    }

    function KF(FF, LF, yF, EF, VF, UF) {
      const ZF = EF.length.toLocaleString(LF);
      if ("claimed" === yF.kind) {
        const VF = WF((0, XF.V)(FF, LF, yF.claimed.xp, yF.claimed.rewards)),
          UF = "" === VF ? null : VF;
        return 1 === EF.length ? {
          name: EF[0].title,
          happened: FF("achievements:toastClaimedOne"),
          gains: UF,
          description: null
        } : {
          name: FF("achievements:toastClaimedMany", {
            count: ZF
          }),
          happened: null,
          gains: UF,
          description: null
        }
      }
      const pF = function(FF, LF, yF, EF) {
          const VF = yF.filter((FF => EF.unclaimed.includes(FF.key)));
          let UF = 0;
          for (const HF of VF) UF += HF.claimXp;
          const ZF = FF => EF.rewardScopes.includes(FF.scope),
            [pF] = VF;
          if (1 === VF.length && pF.reward && !ZF(pF)) return (0, XF.P)(FF, LF, UF, [pF.reward], pF.scope);
          const uF = (0, NF.j)(VF.map((FF => ZF(FF) ? FF.reward : null)));
          return (0, XF.P)(FF, LF, UF, uF, null)
        }(FF, LF, EF, VF),
        uF = UF && null !== pF ? FF("achievements:toastToClaim", {
          what: pF
        }) : pF;
      if ("backfill" === yF.kind) return {
        name: (0, XF.L)(FF, LF, yF.backfill.scope, yF.backfill.keys),
        happened: null,
        gains: uF,
        description: null
      };
      if ("unlock" === yF.kind || 1 === EF.length) {
        const [LF] = EF;
        if (null !== LF.creatorGameName) return {
          name: LF.title,
          happened: (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)(gF.f, {}), WF([FF("achievements:toastCreator"), LF.creatorGameName])]
          }),
          gains: null,
          description: LF.description
        };
        const yF = null === LF.companion ? FF("achievements:toastUnlocked") : FF("achievements:toastUnlockedWith", {
          name: LF.companion
        });
        return {
          name: LF.title,
          happened: (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)(tF.b, {
              difficulty: LF.difficulty,
              labelShown: !1
            }), yF]
          }),
          gains: uF,
          description: `${(0,XF.B)(FF,LF.scope)} \xb7 ${LF.description}`
        }
      }
      return {
        name: FF("achievements:toastMoreUnlocked", {
          count: ZF
        }),
        happened: null,
        gains: uF,
        description: null
      }
    }

    function cF(FF, LF) {
      return "claimed" !== FF.kind && rF(FF).some((FF => LF.claimable.includes(FF)))
    }

    function mF(FF) {
      const LF = function(FF, LF) {
        const yF = rF(FF).flatMap((FF => {
          var yF;
          return LF.claimable.includes(FF) && null !== (yF = IF(FF, LF)) && void 0 !== yF ? yF : []
        }));
        return yF.length > 0 ? DF(yF).key : null
      }(FF, uF.achievementClientState.getSnapshot());
      null !== LF && (0, qF.g)(LF), ZF.e.openPageOver(VF.A)
    }
    var hF = yF(4413);
    (0, CF.f)({
      View: function(FF) {
        let {
          toastKey: LF,
          card: yF,
          showKeys: VF,
          hide: UF
        } = FF;
        const {
          t: ZF,
          selectedLanguage: pF
        } = (0, MF.H)(), uF = (0, RF.c)(), NF = cF(yF, uF);
        (0, EF.useEffect)((() => {
          VF && NF && HF.g.noteActionShown(LF, aF.K)
        }), [LF, yF, VF, NF]);
        const AF = rF(yF).flatMap((FF => {
          var LF;
          return null !== (LF = IF(FF, uF)) && void 0 !== LF ? LF : []
        }));
        if (0 === AF.length) return null;
        const CF = DF(AF),
          {
            name: JF,
            happened: eF,
            gains: bF,
            description: vF
          } = KF(ZF, pF.code, yF, AF, uF, NF);
        return (0, nF.jsxs)(PF.c, {
          className: GF()("NotificationToastNamed AchievementNotificationToast", (0, tF.d)(CF.difficulty)),
          children: [(0, nF.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, nF.jsx)(fF.c, {
              className: "AchievementNotificationToastIcon",
              scope: CF.scope,
              id: CF.id,
              locked: !1
            })
          }), (0, nF.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== vF && void 0 !== vF ? vF : void 0,
            children: [(0, nF.jsx)("div", {
              className: "NotificationToastName",
              children: JF
            }), [{
              line: eF,
              phoneHidden: !1
            }, {
              line: bF,
              phoneHidden: null !== eF
            }].map(((FF, LF) => {
              let {
                line: yF,
                phoneHidden: EF
              } = FF;
              return yF && (0, nF.jsx)("div", {
                className: GF()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: EF
                }),
                children: (0, nF.jsx)("span", {
                  children: yF
                })
              }, LF)
            }))]
          }), (0, nF.jsx)(wF.b, {
            action: NF ? {
              label: ZF("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                mF(yF), UF()
              }
            } : null,
            showKeys: VF,
            hide: UF
          })]
        })
      },
      isClaimable: FF => cF(FF, uF.achievementClientState.getSnapshot()),
      show: mF
    });
    const zF = new class {
      constructor(FF) {
        this.options = FF, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(FF) {
        const LF = [FF.onUnlock((FF => {
          this.push(FF)
        })), FF.onBackfill((FF => {
          this.pushBackfill(FF)
        })), FF.onClaimed((FF => {
          this.pushClaimed(FF)
        })), FF.subscribe((() => {
          !0 === FF.getSnapshot().hidden && this.clear()
        })), HF.g.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const FF of LF) FF();
          this.clear()
        }
      }
      setHeld(FF) {
        this.isHeld = FF, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((FF => "claimed" === FF.kind)), HF.g.hideAchievements((FF => "claimed" !== FF.kind))
      }
      push(FF) {
        this.pending.push(FF), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(FF) {
        !this.options.isAchievementsMenuOpen() && FF.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: FF
        })
      }
      pushClaimed(FF) {
        FF.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: FF
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], HF.g.hideAchievements((() => !0))
      }
      flush() {
        const FF = this.pending.filter((FF => {
          var LF, yF, EF;
          return this.options.isAnnounceable(FF.key) && (null === (LF = null === (yF = (EF = this.options).announcesUnlock) || void 0 === yF ? void 0 : yF.call(EF, FF.key)) || void 0 === LF || LF)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const LF of FF) {
            const FF = this.getCards(),
              yF = FF.filter((FF => "unlock" === FF.kind)).length < 3 && !FF.some((FF => "moreUnlocks" === FF.kind));
            this.enqueue(yF ? {
              kind: "unlock",
              event: LF
            } : {
              kind: "moreUnlocks",
              events: [LF]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return HF.g.getToasts().flatMap((FF => "achievement" === FF.kind ? [FF.card] : []))
      }
      enqueue(FF) {
        for (const [LF, yF] of this.waiting.entries()) {
          const EF = AF(yF, FF);
          if (EF) return void(this.waiting[LF] = EF)
        }
        this.waiting.push(FF), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((FF => !HF.g.joinAchievement((LF => AF(LF, FF))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && HF.g.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [FF, ...LF] = this.waiting;
            this.waiting = LF, HF.g.showAchievement("moreUnlocks" === FF.kind && 1 === FF.events.length ? {
              kind: "unlock",
              event: FF.events[0]
            } : FF)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, pF.j)(ZF.e.stack(), VF.A),
      isAnnounceable: FF => null !== IF(FF, uF.achievementClientState.getSnapshot()),
      announcesUnlock: hF.e,
      getShownLimit: () => UF.b.get("isTouchScreen") ? 2 : 3
    });

    function BF() {
      const {
        loadingOverlayVisible: FF,
        menuStack: LF
      } = (0, UF.k)(["loadingOverlayVisible", "menuStack"]), yF = (0, pF.j)(LF, VF.A);
      return (0, EF.useEffect)((() => {
        zF.setHeld(FF || yF)
      }), [FF, yF]), (0, EF.useEffect)((() => zF.attach(uF.achievementClientState)), []), (0, EF.useEffect)((() => {
        yF && zF.achievementsMenuOpened()
      }), [yF]), null
    }
  },
  44509: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      c: () => HF,
      g: () => CF
    });
    var EF = yF(70),
      VF = yF(44512);

    function UF(FF) {
      let {
        achRarities: LF
      } = FF;
      return new Map(Object.entries(LF).map((FF => {
        let [LF, {
          achPercent: yF,
          achTier: EF
        }] = FF;
        return [LF, {
          percent: yF,
          tier: EF
        }]
      })))
    }
    var ZF = yF(1984),
      pF = yF(1379),
      uF = yF(15);

    function HF() {
      const [FF, LF] = (0, EF.useState)((() => VF.achievementClientState.getSnapshot()));
      return (0, EF.useEffect)((() => (LF(VF.achievementClientState.getSnapshot()), VF.achievementClientState.subscribe((() => {
        LF(VF.achievementClientState.getSnapshot())
      })))), []), FF
    }
    const NF = new class {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = FF, this.now = LF, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      load() {
        const FF = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && FF - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = FF, this.fetchRarities().then((FF => {
          this.mocked || this.set(UF(FF))
        }), (FF => {
          console.error("Failed to load achievement rarities", FF)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(FF) {
        this.mocked = !0, this.set(UF(FF))
      }
      set(FF) {
        this.rarities = FF;
        for (const LF of this.listeners) LF()
      }
    }((async () => ZF.b.makeSocialApiRequest("/social/get-achievement-rarity", await pF.userContextManager.getCurrentUserContext())));

    function rF() {
      const [FF, LF] = (0, EF.useState)((() => NF.get()));
      return (0, EF.useEffect)((() => (NF.load(), LF(NF.get()), NF.subscribe((() => {
        LF(NF.get())
      })))), []), FF
    }
    const AF = (0, EF.createContext)(null);

    function CF() {
      const FF = (0, EF.useContext)(AF),
        {
          gameState: LF
        } = (0, uF.k)(["gameState"]),
        {
          hasRecord: yF
        } = HF();
      return null !== FF && void 0 !== FF ? FF : "inGame" === LF && yF
    }
  },
  44645: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => ZF,
      g: () => UF
    });
    const EF = 5e3;
    let VF = null;

    function UF(FF) {
      VF = {
        key: FF,
        atMs: performance.now()
      }
    }

    function ZF() {
      return VF && performance.now() - VF.atMs < EF ? VF.key : null
    }

    function pF() {
      VF = null
    }
  },
  44630: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF
    });
    var EF = yF(4422);

    function VF(FF, LF) {
      let yF = 0;
      for (const UF in FF.unlocks) {
        var VF;
        (null === (VF = (0, EF.h)(UF)) || void 0 === VF ? void 0 : VF.scope) === LF && yF++
      }
      return yF
    }

    function UF(FF) {
      const {
        creatorSet: LF
      } = FF, yF = [];
      if (LF) {
        const {
          scope: UF,
          name: ZF
        } = LF.game, pF = LF.achievements.map((LF => {
          const yF = (0, EF.d)(UF, LF.id),
            VF = Object.hasOwn(FF.unlocks, yF) ? FF.unlocks[yF] : null,
            ZF = Object.hasOwn(FF.counters, yF) ? FF.counters[yF] : 0;
          return {
            key: yF,
            scope: UF,
            id: LF.id,
            title: LF.title,
            description: LF.description,
            unlockedAt: VF,
            progress: null === VF && void 0 !== LF.target ? {
              value: Math.min(ZF, LF.target),
              target: LF.target
            } : null
          }
        }));
        yF.push({
          scope: UF,
          name: ZF,
          current: !0,
          unlocked: VF(FF, UF),
          total: pF.length,
          achievements: [...pF.filter((FF => null !== FF.unlockedAt)), ...pF.filter((FF => null === FF.unlockedAt))]
        })
      }
      for (const EF of FF.creatorGames) EF.scope !== (null === LF || void 0 === LF ? void 0 : LF.game.scope) && yF.push({
        scope: EF.scope,
        name: EF.name,
        current: !1,
        unlocked: VF(FF, EF.scope),
        total: null,
        achievements: []
      });
      return yF
    }

    function ZF(FF, LF) {
      const yF = (0, EF.h)(LF);
      if (!yF || !(0, EF.e)(yF.scope)) return null;
      const [VF] = UF(FF), ZF = null !== VF && void 0 !== VF && VF.current && VF.scope === yF.scope ? VF.achievements.find((FF => FF.key === LF)) : void 0;
      return ZF ? {
        ...ZF,
        gameName: VF.name
      } : null
    }
  },
  39442: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = 10
  },
  44541: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);