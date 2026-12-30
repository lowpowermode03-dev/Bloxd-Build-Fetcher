export const id = 299;
export const ids = [296, 299];
export const modules = {
  45027: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      f: () => sK
    });
    iK(44935);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1574),
      rK = iK(42506),
      QK = iK(44932),
      WK = iK(42540),
      UK = iK(45032),
      vK = iK(1368);

    function sK() {
      const {
        t: KK
      } = (0, XK.C)();
      return (0, vK.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: KK("achievements:unverifiedHint"),
        children: KK("achievements:unverified")
      })
    }

    function jK(KK) {
      let {
        snapshot: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, XK.C)(), aK = pK.code, VK = (0, UK.i)(wK);
      return (0, vK.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, vK.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === VK.length ? iK("achievements:creatorGamesEmpty") : iK((0, WK.U)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), VK.map((KK => (0, vK.jsxs)("section", {
          className: AK()("AchievementCreatorGame", {
            Current: KK.current
          }),
          children: [(0, vK.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, vK.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: KK.name
            }), (0, vK.jsx)(sK, {}), (0, vK.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === KK.total ? iK("achievements:creatorUnlockedCount", {
                count: KK.unlocked.toLocaleString(aK)
              }) : iK("achievements:unlockedCount", {
                unlocked: KK.unlocked.toLocaleString(aK),
                total: KK.total.toLocaleString(aK)
              })
            })]
          }), KK.achievements.map((KK => (0, vK.jsx)(RK, {
            view: KK
          }, KK.key)))]
        }, KK.scope)))]
      })
    }
    const tK = (0, pK.memo)((function(KK) {
      let {
        snapshot: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)();
      return 0 === (0, UK.i)(wK).length ? null : (0, vK.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, vK.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: iK("achievements:creatorGames")
        }), (0, vK.jsx)(jK, {
          snapshot: wK
        })]
      })
    }));

    function RK(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, XK.C)(), aK = null === wK.unlockedAt;
      return (0, vK.jsxs)(VK.d, {
        level: 2,
        surface: aK ? "panel" : "card",
        className: AK()("AchievementRow", {
          Locked: aK
        }),
        children: [(0, vK.jsx)(rK.d, {
          className: "AchievementRowIcon",
          scope: wK.scope,
          id: wK.id,
          locked: aK
        }), (0, vK.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, vK.jsx)("span", {
            className: "AchievementRowTitle",
            children: wK.title
          }), (0, vK.jsx)("span", {
            className: "AchievementRowDescription",
            children: wK.description
          }), (0, vK.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [wK.progress && (0, vK.jsx)(QK.b, {
              value: wK.progress.value,
              target: wK.progress.target
            }), null !== wK.unlockedAt && (0, vK.jsx)("span", {
              children: iK("achievements:unlockedOn", {
                date: (0, WK.c)(pK.code, wK.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44942: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      e: () => VK
    });
    var pK = iK(5213),
      aK = iK(1496),
      AK = iK(42540),
      XK = iK(1368);

    function VK(KK) {
      return `AchievementDifficulty-${KK}`
    }

    function rK(KK) {
      let {
        difficulty: wK,
        labelShown: iK = !0
      } = KK;
      const {
        t: rK
      } = (0, aK.C)(), QK = pK.e.indexOf(wK) + 1;
      return (0, XK.jsxs)("span", {
        className: `AchievementDifficultyPips ${VK(wK)}`,
        children: [(0, XK.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: pK.e.map(((KK, wK) => (0, XK.jsx)("span", {
            className: wK < QK ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, KK)))
        }), (0, XK.jsx)("span", {
          className: iK ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, AK.l)(rK, wK)
        })]
      })
    }
  },
  44932: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(1368);

    function VK(KK) {
      let {
        value: wK,
        target: iK,
        compact: pK = !1
      } = KK;
      const {
        t: VK,
        selectedLanguage: rK
      } = (0, AK.C)(), QK = VK("achievements:progress", {
        value: wK.toLocaleString(rK.code),
        target: iK.toLocaleString(rK.code)
      });
      return (0, XK.jsxs)("div", {
        className: aK()("AchievementProgress", {
          Compact: pK
        }),
        children: [(0, XK.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": iK,
          "aria-valuenow": wK,
          "aria-valuetext": QK,
          children: (0, XK.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*wK/iK)}%`
            }
          })
        }), (0, XK.jsx)("span", {
          className: "AchievementProgressLabel",
          children: QK
        })]
      })
    }
  },
  55250: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => SK
    });
    var pK = iK(59),
      aK = iK(438),
      AK = iK(26),
      XK = iK(1342),
      VK = iK(1353),
      rK = iK(44918),
      QK = iK(2219),
      WK = iK(44926);

    function UK(KK) {
      switch (KK.kind) {
        case "unlock":
          return [KK.event.key];
        case "moreUnlocks":
          return KK.events.map((KK => KK.key));
        case "backfill":
          return KK.backfill.keys;
        case "claimed":
          return KK.claimed.keys
      }
    }

    function vK(KK, wK) {
      return "moreUnlocks" === KK.kind && "moreUnlocks" === wK.kind ? {
        kind: "moreUnlocks",
        events: [...KK.events, ...wK.events]
      } : "claimed" === KK.kind && "claimed" === wK.kind ? {
        kind: "claimed",
        claimed: (0, WK.d)(KK.claimed, wK.claimed)
      } : null
    }
    var sK = iK(2243),
      jK = (iK(42496), iK(1340)),
      tK = iK.n(jK),
      RK = iK(137),
      cK = iK(5207),
      PK = iK(42516),
      uK = iK(5213),
      YK = iK(1496),
      qK = iK(3204),
      gK = iK(3212),
      IK = iK(44911),
      LK = iK(45040),
      HK = iK(45027),
      hK = iK(42506),
      NK = iK(44942),
      bK = iK(42540),
      CK = iK(45032),
      DK = iK(4841),
      JK = iK(1368);

    function MK(KK, wK) {
      var iK;
      const pK = null !== (iK = (0, RK.b)(wK.companions, KK)) && void 0 !== iK ? iK : null,
        aK = (0, CK.e)(wK, KK);
      if (aK) {
        const {
          scope: wK,
          id: iK,
          title: AK,
          description: XK,
          gameName: VK
        } = aK;
        return {
          key: KK,
          scope: wK,
          id: iK,
          title: AK,
          description: XK,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: VK,
          companion: pK
        }
      }
      const AK = (0, cK.j)(KK),
        XK = PK.e.getDefinition(KK);
      return AK && XK ? {
        key: KK,
        scope: AK.scope,
        id: AK.name,
        title: XK.title,
        description: XK.description,
        difficulty: (0, uK.E)(XK),
        claimXp: (0, uK.Q)(XK),
        reward: PK.e.getReward(KK),
        creatorGameName: null,
        companion: pK
      } : (console.warn(`No achievement ${KK} to announce`), null)
    }

    function OK(KK) {
      return KK.reduce(((KK, wK) => uK.e.indexOf(wK.difficulty) > uK.e.indexOf(KK.difficulty) ? wK : KK))
    }

    function dK(KK) {
      return KK.filter((KK => null !== KK && "" !== KK)).join(" \xb7 ")
    }

    function fK(KK, wK, iK, pK, aK, AK) {
      const XK = pK.length.toLocaleString(wK);
      if ("claimed" === iK.kind) {
        const aK = dK((0, bK.Q)(KK, wK, iK.claimed.xp, iK.claimed.rewards)),
          AK = "" === aK ? null : aK;
        return 1 === pK.length ? {
          name: pK[0].title,
          happened: KK("achievements:toastClaimedOne"),
          gains: AK,
          description: null
        } : {
          name: KK("achievements:toastClaimedMany", {
            count: XK
          }),
          happened: null,
          gains: AK,
          description: null
        }
      }
      const VK = function(KK, wK, iK, pK) {
          const aK = iK.filter((KK => pK.unclaimed.includes(KK.key)));
          let AK = 0;
          for (const QK of aK) AK += QK.claimXp;
          const XK = KK => pK.rewardScopes.includes(KK.scope),
            [VK] = aK;
          if (1 === aK.length && VK.reward && !XK(VK)) return (0, bK.N)(KK, wK, AK, [VK.reward], VK.scope);
          const rK = (0, WK.f)(aK.map((KK => XK(KK) ? KK.reward : null)));
          return (0, bK.N)(KK, wK, AK, rK, null)
        }(KK, wK, pK, aK),
        rK = AK && null !== VK ? KK("achievements:toastToClaim", {
          what: VK
        }) : VK;
      if ("backfill" === iK.kind) return {
        name: (0, bK.G)(KK, wK, iK.backfill.scope, iK.backfill.keys),
        happened: null,
        gains: rK,
        description: null
      };
      if ("unlock" === iK.kind || 1 === pK.length) {
        const [wK] = pK;
        if (null !== wK.creatorGameName) return {
          name: wK.title,
          happened: (0, JK.jsxs)(JK.Fragment, {
            children: [(0, JK.jsx)(HK.f, {}), dK([KK("achievements:toastCreator"), wK.creatorGameName])]
          }),
          gains: null,
          description: wK.description
        };
        const iK = null === wK.companion ? KK("achievements:toastUnlocked") : KK("achievements:toastUnlockedWith", {
          name: wK.companion
        });
        return {
          name: wK.title,
          happened: (0, JK.jsxs)(JK.Fragment, {
            children: [(0, JK.jsx)(NK.d, {
              difficulty: wK.difficulty,
              labelShown: !1
            }), iK]
          }),
          gains: rK,
          description: `${(0,bK.w)(KK,wK.scope)} \xb7 ${wK.description}`
        }
      }
      return {
        name: KK("achievements:toastMoreUnlocked", {
          count: XK
        }),
        happened: null,
        gains: rK,
        description: null
      }
    }

    function eK(KK, wK) {
      return "claimed" !== KK.kind && UK(KK).some((KK => wK.claimable.includes(KK)))
    }

    function oK(KK) {
      const wK = function(KK, wK) {
        const iK = UK(KK).flatMap((KK => {
          var iK;
          return wK.claimable.includes(KK) && null !== (iK = MK(KK, wK)) && void 0 !== iK ? iK : []
        }));
        return iK.length > 0 ? OK(iK).key : null
      }(KK, rK.achievementClientState.getSnapshot());
      null !== wK && (0, LK.g)(wK), XK.h.openPageOver(aK.I)
    }
    var FK = iK(1388),
      ZK = iK(1135),
      xK = iK(5192);
    (0, sK.i)({
      View: function(KK) {
        let {
          toastKey: wK,
          card: iK,
          showKeys: aK,
          hide: AK
        } = KK;
        const {
          t: XK,
          selectedLanguage: VK
        } = (0, YK.C)(), rK = (0, IK.c)(), WK = eK(iK, rK);
        (0, pK.useEffect)((() => {
          aK && WK && QK.i.noteActionShown(wK, gK.E)
        }), [wK, iK, aK, WK]);
        const vK = UK(iK).flatMap((KK => {
          var wK;
          return null !== (wK = MK(KK, rK)) && void 0 !== wK ? wK : []
        }));
        if (0 === vK.length) return null;
        const sK = OK(vK),
          {
            name: jK,
            happened: RK,
            gains: cK,
            description: PK
          } = fK(XK, VK.code, iK, vK, rK, WK);
        return (0, JK.jsxs)(DK.c, {
          className: tK()("NotificationToastNamed AchievementNotificationToast", (0, NK.e)(sK.difficulty)),
          children: [(0, JK.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, JK.jsx)(hK.d, {
              className: "AchievementNotificationToastIcon",
              scope: sK.scope,
              id: sK.id,
              locked: !1
            })
          }), (0, JK.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== PK && void 0 !== PK ? PK : void 0,
            children: [(0, JK.jsx)("div", {
              className: "NotificationToastName",
              children: jK
            }), [{
              line: RK,
              phoneHidden: !1
            }, {
              line: cK,
              phoneHidden: null !== RK
            }].map(((KK, wK) => {
              let {
                line: iK,
                phoneHidden: pK
              } = KK;
              return iK && (0, JK.jsx)("div", {
                className: tK()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: pK
                }),
                children: (0, JK.jsx)("span", {
                  children: iK
                })
              }, wK)
            }))]
          }), (0, JK.jsx)(qK.c, {
            action: WK ? {
              label: XK("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                oK(iK), AK()
              }
            } : null,
            showKeys: aK,
            hide: AK
          })]
        })
      },
      isClaimable: KK => eK(KK, rK.achievementClientState.getSnapshot()),
      show: oK
    });
    const yK = 5e3,
      zK = new class {
        constructor(KK) {
          this.options = KK, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.Rj = [], this.isFeedScheduled = !1
        }
        attach(KK) {
          var wK = this;
          const iK = [KK.onUnlock((KK => {
              this.push(KK)
            })), KK.onBackfill((KK => {
              this.pushBackfill(KK)
            })), KK.onClaimed((KK => {
              this.pushClaimed(KK)
            })), KK.subscribe((() => {
              !0 === KK.getSnapshot().hidden && this.clear()
            })), QK.i.addListener((() => {
              this.scheduleFeed()
            }))],
            pK = this.Rj.splice(0);
          if (!0 !== KK.getSnapshot().hidden)
            for (const aK of pK) this.announceAgain(aK);
          return function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const wK of iK) wK();
            const pK = [...wK.waiting, ...wK.pending.map((KK => ({
              kind: "unlock",
              event: KK
            })))];
            wK.clear(), wK.Rj = KK ? pK : []
          }
        }
        setHeld(KK) {
          this.isHeld = KK, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((KK => "claimed" === KK.kind)), QK.i.hideAchievements((KK => "claimed" !== KK.kind))
        }
        push(KK) {
          this.pending.push(KK), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(KK) {
          !this.options.isAchievementsMenuOpen() && KK.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: KK
          })
        }
        pushClaimed(KK) {
          KK.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: KK
          })
        }
        announceAgain(KK) {
          switch (KK.kind) {
            case "unlock":
              this.push(KK.event);
              break;
            case "moreUnlocks":
              for (const wK of KK.events) this.push(wK);
              break;
            case "backfill":
              this.pushBackfill(KK.backfill);
              break;
            case "claimed":
              this.pushClaimed(KK.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], QK.i.hideAchievements((() => !0))
        }
        flush() {
          const KK = this.pending.filter((KK => {
            var wK, iK, pK;
            return this.options.isAnnounceable(KK.key) && (null === (wK = null === (iK = (pK = this.options).announcesUnlock) || void 0 === iK ? void 0 : iK.call(pK, KK.key)) || void 0 === wK || wK)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const wK of KK) {
              const KK = this.getCards(),
                iK = KK.filter((KK => "unlock" === KK.kind)).length < 3 && !KK.some((KK => "moreUnlocks" === KK.kind));
              this.enqueue(iK ? {
                kind: "unlock",
                event: wK
              } : {
                kind: "moreUnlocks",
                events: [wK]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return QK.i.getToasts().flatMap((KK => "achievement" === KK.kind ? [KK.card] : []))
        }
        enqueue(KK) {
          for (const [wK, iK] of this.waiting.entries()) {
            const pK = vK(iK, KK);
            if (pK) return void(this.waiting[wK] = pK)
          }
          this.waiting.push(KK), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((KK => !!UK(KK).some(this.options.isAnnounceable) && !QK.i.joinAchievement((wK => vK(wK, KK))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && QK.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [KK, ...wK] = this.waiting;
              this.waiting = wK, QK.i.showAchievement("moreUnlocks" === KK.kind && 1 === KK.events.length ? {
                kind: "unlock",
                event: KK.events[0]
              } : KK)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, VK.k)(XK.h.stack(), aK.I),
        isAnnounceable: KK => null !== MK(KK, rK.achievementClientState.getSnapshot()),
        announcesUnlock: xK.f,
        getShownLimit: () => AK.e.get("isTouchScreen") ? 2 : 3
      });

    function SK() {
      const {
        loadingOverlayVisible: KK,
        menuStack: wK,
        deathScreenShown: iK
      } = (0, AK.t)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), XK = function(KK) {
        const wK = (0, ZK.l)(FK.s) && KK,
          [iK, aK] = (0, pK.useState)(!1);
        return (0, pK.useEffect)((() => {
          if (!wK) return void aK(!1);
          const KK = setTimeout((() => {
            aK(!0)
          }), yK);
          return () => {
            clearTimeout(KK)
          }
        }), [wK]), wK && !iK
      }(iK), QK = (0, VK.k)(wK, aK.I);
      (0, pK.useEffect)((() => {
        zK.setHeld(KK || QK || XK)
      }), [KK, QK, XK]);
      const WK = (0, pK.useRef)(XK);
      return WK.current = XK, (0, pK.useEffect)((() => {
        const KK = zK.attach(rK.achievementClientState);
        return () => {
          KK(WK.current)
        }
      }), []), (0, pK.useEffect)((() => {
        QK && zK.achievementsMenuOpened()
      }), [QK]), null
    }
  },
  44911: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => QK,
      f: () => sK
    });
    var pK = iK(59),
      aK = iK(44918);

    function AK(KK) {
      let {
        achRarities: wK
      } = KK;
      return new Map(Object.entries(wK).map((KK => {
        let [wK, {
          achPercent: iK,
          achTier: pK
        }] = KK;
        return [wK, {
          percent: iK,
          tier: pK
        }]
      })))
    }
    var XK = iK(2018),
      VK = iK(1403),
      rK = iK(26);

    function QK() {
      const [KK, wK] = (0, pK.useState)((() => aK.achievementClientState.getSnapshot()));
      return (0, pK.useEffect)((() => (wK(aK.achievementClientState.getSnapshot()), aK.achievementClientState.subscribe((() => {
        wK(aK.achievementClientState.getSnapshot())
      })))), []), KK
    }
    const WK = new class {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = KK, this.now = wK, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      load() {
        const KK = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && KK - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = KK, this.fetchRarities().then((KK => {
          this.mocked || this.set(AK(KK))
        }), (KK => {
          console.error("Failed to load achievement rarities", KK)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(KK) {
        this.mocked = !0, this.set(AK(KK))
      }
      set(KK) {
        this.rarities = KK;
        for (const wK of this.listeners) wK()
      }
    }((async () => XK.e.makeSocialApiRequest("/social/get-achievement-rarity", await VK.userContextManager.getCurrentUserContext())));

    function UK() {
      const [KK, wK] = (0, pK.useState)((() => WK.get()));
      return (0, pK.useEffect)((() => (WK.load(), wK(WK.get()), WK.subscribe((() => {
        wK(WK.get())
      })))), []), KK
    }
    const vK = (0, pK.createContext)(null);

    function sK() {
      const KK = (0, pK.useContext)(vK),
        {
          gameState: wK
        } = (0, rK.t)(["gameState"]),
        {
          hasRecord: iK
        } = QK();
      return null !== KK && void 0 !== KK ? KK : "inGame" === wK && iK
    }
  },
  45040: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => XK,
      g: () => AK
    });
    const pK = 5e3;
    let aK = null;

    function AK(KK) {
      aK = {
        key: KK,
        atMs: performance.now()
      }
    }

    function XK() {
      return aK && performance.now() - aK.atMs < pK ? aK.key : null
    }

    function VK() {
      aK = null
    }
  },
  45032: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      i: () => AK
    });
    var pK = iK(5207);

    function aK(KK, wK) {
      let iK = 0;
      for (const AK in KK.unlocks) {
        var aK;
        (null === (aK = (0, pK.j)(AK)) || void 0 === aK ? void 0 : aK.scope) === wK && iK++
      }
      return iK
    }

    function AK(KK) {
      const {
        creatorSet: wK
      } = KK, iK = [];
      if (wK) {
        const {
          scope: AK,
          name: XK
        } = wK.game, VK = wK.achievements.map((wK => {
          const iK = (0, pK.e)(AK, wK.id),
            aK = Object.hasOwn(KK.unlocks, iK) ? KK.unlocks[iK] : null,
            XK = Object.hasOwn(KK.counters, iK) ? KK.counters[iK] : 0;
          return {
            key: iK,
            scope: AK,
            id: wK.id,
            title: wK.title,
            description: wK.description,
            unlockedAt: aK,
            progress: null === aK && void 0 !== wK.target ? {
              value: Math.min(XK, wK.target),
              target: wK.target
            } : null
          }
        }));
        iK.push({
          scope: AK,
          name: XK,
          current: !0,
          unlocked: aK(KK, AK),
          total: VK.length,
          achievements: [...VK.filter((KK => null !== KK.unlockedAt)), ...VK.filter((KK => null === KK.unlockedAt))]
        })
      }
      for (const pK of KK.creatorGames) pK.scope !== (null === wK || void 0 === wK ? void 0 : wK.game.scope) && iK.push({
        scope: pK.scope,
        name: pK.name,
        current: !1,
        unlocked: aK(KK, pK.scope),
        total: null,
        achievements: []
      });
      return iK
    }

    function XK(KK, wK) {
      const iK = (0, pK.j)(wK);
      if (!iK || !(0, pK.i)(iK.scope)) return null;
      const [aK] = AK(KK), XK = null !== aK && void 0 !== aK && aK.current && aK.scope === iK.scope ? aK.achievements.find((KK => KK.key === wK)) : void 0;
      return XK ? {
        ...XK,
        gameName: aK.name
      } : null
    }
  },
  39971: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = 10
  },
  44935: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);