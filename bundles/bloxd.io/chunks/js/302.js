export const id = 302;
export const ids = [299, 302];
export const modules = {
  45294: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      h: () => MC
    });
    zC(45210);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1644),
      kC = zC(42800),
      GC = zC(45206),
      vC = zC(42824),
      pC = zC(45299),
      nC = zC(1449);

    function MC() {
      const {
        t: CC
      } = (0, gC.D)();
      return (0, nC.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: CC("achievements:unverifiedHint"),
        children: CC("achievements:unverified")
      })
    }

    function NC(CC) {
      let {
        snapshot: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, gC.D)(), wC = IC.code, yC = (0, pC.g)(FC);
      return (0, nC.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, nC.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === yC.length ? zC("achievements:creatorGamesEmpty") : zC((0, vC.T)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), yC.map((CC => (0, nC.jsxs)("section", {
          className: cC()("AchievementCreatorGame", {
            Current: CC.current
          }),
          children: [(0, nC.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, nC.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: CC.name
            }), (0, nC.jsx)(MC, {}), (0, nC.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === CC.total ? zC("achievements:creatorUnlockedCount", {
                count: CC.unlocked.toLocaleString(wC)
              }) : zC("achievements:unlockedCount", {
                unlocked: CC.unlocked.toLocaleString(wC),
                total: CC.total.toLocaleString(wC)
              })
            })]
          }), CC.achievements.map((CC => (0, nC.jsx)(tC, {
            view: CC
          }, CC.key)))]
        }, CC.scope)))]
      })
    }
    const iC = (0, IC.memo)((function(CC) {
      let {
        snapshot: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)();
      return 0 === (0, pC.g)(FC).length ? null : (0, nC.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, nC.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: zC("achievements:creatorGames")
        }), (0, nC.jsx)(NC, {
          snapshot: FC
        })]
      })
    }));

    function tC(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, gC.D)(), wC = null === FC.unlockedAt;
      return (0, nC.jsxs)(yC.d, {
        level: 2,
        surface: wC ? "panel" : "card",
        className: cC()("AchievementRow", {
          Locked: wC
        }),
        children: [(0, nC.jsx)(kC.b, {
          className: "AchievementRowIcon",
          scope: FC.scope,
          id: FC.id,
          locked: wC
        }), (0, nC.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nC.jsx)("span", {
            className: "AchievementRowTitle",
            children: FC.title
          }), (0, nC.jsx)("span", {
            className: "AchievementRowDescription",
            children: FC.description
          }), (0, nC.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [FC.progress && (0, nC.jsx)(GC.b, {
              value: FC.progress.value,
              target: FC.progress.target
            }), null !== FC.unlockedAt && (0, nC.jsx)("span", {
              children: zC("achievements:unlockedOn", {
                date: (0, vC.e)(IC.code, FC.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45218: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      d: () => yC
    });
    var IC = zC(5305),
      wC = zC(1598),
      cC = zC(42824),
      gC = zC(1449);

    function yC(CC) {
      return `AchievementDifficulty-${CC}`
    }

    function kC(CC) {
      let {
        difficulty: FC,
        labelShown: zC = !0
      } = CC;
      const {
        t: kC
      } = (0, wC.D)(), GC = IC.e.indexOf(FC) + 1;
      return (0, gC.jsxs)("span", {
        className: `AchievementDifficultyPips ${yC(FC)}`,
        children: [(0, gC.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: IC.e.map(((CC, FC) => (0, gC.jsx)("span", {
            className: FC < GC ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, CC)))
        }), (0, gC.jsx)("span", {
          className: zC ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, cC.n)(kC, FC)
        })]
      })
    }
  },
  45206: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(1449);

    function yC(CC) {
      let {
        value: FC,
        target: zC,
        compact: IC = !1
      } = CC;
      const {
        t: yC,
        selectedLanguage: kC
      } = (0, cC.D)(), GC = yC("achievements:progress", {
        value: FC.toLocaleString(kC.code),
        target: zC.toLocaleString(kC.code)
      });
      return (0, gC.jsxs)("div", {
        className: wC()("AchievementProgress", {
          Compact: IC
        }),
        children: [(0, gC.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": zC,
          "aria-valuenow": FC,
          "aria-valuetext": GC,
          children: (0, gC.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*FC/zC)}%`
            }
          })
        }), (0, gC.jsx)("span", {
          className: "AchievementProgressLabel",
          children: GC
        })]
      })
    }
  },
  55322: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => AC
    });
    var IC = zC(40249),
      wC = zC(81),
      cC = zC(481),
      gC = zC(29),
      yC = zC(1426),
      kC = zC(1435),
      GC = zC(45192),
      vC = zC(156),
      pC = zC(2251),
      nC = zC(45201);

    function MC(CC) {
      switch (CC.kind) {
        case "unlock":
          return [CC.event.key];
        case "moreUnlocks":
          return CC.events.map((CC => CC.key));
        case "backfill":
          return CC.backfill.keys;
        case "claimed":
          return CC.claimed.keys
      }
    }

    function NC(CC, FC) {
      return "moreUnlocks" === CC.kind && "moreUnlocks" === FC.kind ? {
        kind: "moreUnlocks",
        events: [...CC.events, ...FC.events]
      } : "claimed" === CC.kind && "claimed" === FC.kind ? {
        kind: "claimed",
        claimed: (0, nC.f)(CC.claimed, FC.claimed)
      } : null
    }
    var iC = zC(2263),
      tC = (zC(42790), zC(1420)),
      JC = zC.n(tC),
      fC = zC(5296),
      UC = zC(42808),
      SC = zC(5305),
      PC = zC(1598),
      WC = zC(3256),
      VC = zC(3261),
      aC = zC(45185),
      HC = zC(45309),
      RC = zC(45294),
      OC = zC(42800),
      bC = zC(45218),
      xC = zC(42824),
      ZC = zC(45299),
      EC = zC(4942),
      QC = zC(1449);

    function DC(CC, FC) {
      var zC;
      const IC = null !== (zC = (0, vC.b)(FC.companions, CC)) && void 0 !== zC ? zC : null,
        wC = (0, ZC.c)(FC, CC);
      if (wC) {
        const {
          scope: FC,
          id: zC,
          title: cC,
          description: gC,
          gameName: yC
        } = wC;
        return {
          key: CC,
          scope: FC,
          id: zC,
          title: cC,
          description: gC,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: yC,
          companion: IC
        }
      }
      const cC = (0, fC.h)(CC),
        gC = UC.e.getDefinition(CC);
      return cC && gC ? {
        key: CC,
        scope: cC.scope,
        id: cC.name,
        title: gC.title,
        description: gC.description,
        difficulty: (0, SC.H)(gC),
        claimXp: (0, SC.X)(gC),
        reward: UC.e.getReward(CC),
        creatorGameName: null,
        companion: IC
      } : (console.warn(`No achievement ${CC} to announce`), null)
    }

    function uC(CC, FC, zC, IC) {
      const wC = zC.filter((CC => IC.unclaimed.includes(CC.key)));
      let cC = 0;
      for (const GC of wC) cC += GC.claimXp;
      const gC = CC => IC.rewardScopes.includes(CC.scope),
        [yC] = wC;
      if (1 === wC.length && yC.reward && !gC(yC)) return (0, xC.L)(CC, FC, cC, [yC.reward], yC.scope);
      const kC = (0, nC.h)(wC.map((CC => gC(CC) ? CC.reward : null)));
      return (0, xC.L)(CC, FC, cC, kC, null)
    }

    function qC(CC) {
      return CC.reduce(((CC, FC) => SC.e.indexOf(FC.difficulty) > SC.e.indexOf(CC.difficulty) ? FC : CC))
    }

    function dC(CC) {
      return CC.filter((CC => null !== CC && "" !== CC)).join(" \xb7 ")
    }

    function hC(CC, FC, zC, IC, wC, cC) {
      const gC = IC.length.toLocaleString(FC);
      if ("claimed" === zC.kind) {
        const wC = dC((0, xC.Q)(CC, FC, zC.claimed.xp, zC.claimed.rewards)),
          cC = "" === wC ? null : wC;
        return 1 === IC.length ? {
          name: IC[0].title,
          happened: CC("achievements:toastClaimedOne"),
          gains: cC,
          description: null
        } : {
          name: CC("achievements:toastClaimedMany", {
            count: gC
          }),
          happened: null,
          gains: cC,
          description: null
        }
      }
      const yC = uC(CC, FC, IC, wC),
        kC = cC && null !== yC ? CC("achievements:toastToClaim", {
          what: yC
        }) : yC;
      if ("backfill" === zC.kind) return {
        name: (0, xC.I)(CC, FC, zC.backfill.scope, zC.backfill.keys),
        happened: null,
        gains: kC,
        description: null
      };
      if ("unlock" === zC.kind || 1 === IC.length) {
        const [FC] = IC;
        if (null !== FC.creatorGameName) return {
          name: FC.title,
          happened: (0, QC.jsxs)(QC.Fragment, {
            children: [(0, QC.jsx)(RC.h, {}), dC([CC("achievements:toastCreator"), FC.creatorGameName])]
          }),
          gains: null,
          description: FC.description
        };
        const zC = null === FC.companion ? CC("achievements:toastUnlocked") : CC("achievements:toastUnlockedWith", {
          name: FC.companion
        });
        return {
          name: FC.title,
          happened: (0, QC.jsxs)(QC.Fragment, {
            children: [(0, QC.jsx)(bC.c, {
              difficulty: FC.difficulty,
              labelShown: !1
            }), zC]
          }),
          gains: kC,
          description: `${(0,xC.A)(CC,FC.scope)} \xb7 ${FC.description}`
        }
      }
      return {
        name: CC("achievements:toastMoreUnlocked", {
          count: gC
        }),
        happened: null,
        gains: kC,
        description: null
      }
    }

    function TC(CC, FC) {
      return "claimed" !== CC.kind && MC(CC).some((CC => FC.claimable.includes(CC)))
    }

    function BC(CC, FC) {
      const zC = MC(CC).flatMap((CC => {
        var zC;
        return FC.claimable.includes(CC) && null !== (zC = DC(CC, FC)) && void 0 !== zC ? zC : []
      }));
      return zC.length > 0 ? qC(zC).key : null
    }

    function XC(CC) {
      const FC = BC(CC, GC.achievementClientState.getSnapshot());
      null !== FC && (0, HC.l)(FC), yC.f.openPageOver(cC.D)
    }
    var mC = zC(1470),
      LC = zC(1245),
      lC = zC(5287),
      eC = zC(53);
    (0, iC.g)({
      View: function(CC) {
        let {
          toastKey: FC,
          card: zC,
          showKeys: IC,
          hide: cC
        } = CC;
        const {
          t: gC,
          selectedLanguage: yC
        } = (0, PC.D)(), kC = (0, aC.e)(), GC = TC(zC, kC);
        (0, wC.useEffect)((() => {
          IC && GC && pC.f.noteActionShown(FC, VC.T)
        }), [FC, zC, IC, GC]);
        const vC = MC(zC).flatMap((CC => {
          var FC;
          return null !== (FC = DC(CC, kC)) && void 0 !== FC ? FC : []
        }));
        if (0 === vC.length) return null;
        const nC = qC(vC),
          {
            name: NC,
            happened: iC,
            gains: tC,
            description: fC
          } = hC(gC, yC.code, zC, vC, kC, GC);
        return (0, QC.jsxs)(EC.c, {
          className: JC()("NotificationToastNamed AchievementNotificationToast", (0, bC.d)(nC.difficulty)),
          children: [(0, QC.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, QC.jsx)(OC.b, {
              className: "AchievementNotificationToastIcon",
              scope: nC.scope,
              id: nC.id,
              locked: !1
            })
          }), (0, QC.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== fC && void 0 !== fC ? fC : void 0,
            children: [(0, QC.jsx)("div", {
              className: "NotificationToastName",
              children: NC
            }), [{
              line: iC,
              phoneHidden: !1
            }, {
              line: tC,
              phoneHidden: null !== iC
            }].map(((CC, FC) => {
              let {
                line: zC,
                phoneHidden: IC
              } = CC;
              return zC && (0, QC.jsx)("div", {
                className: JC()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: IC
                }),
                children: (0, QC.jsx)("span", {
                  children: zC
                })
              }, FC)
            }))]
          }), (0, QC.jsx)(WC.c, {
            action: GC ? {
              label: gC("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                XC(zC), cC()
              }
            } : null,
            showKeys: IC,
            hide: cC
          })]
        })
      },
      isClaimable: CC => TC(CC, GC.achievementClientState.getSnapshot()),
      show: XC
    });
    const sC = "achievementToastsHeldForReplay",
      jC = 5e3,
      KC = new class {
        constructor(CC) {
          this.options = CC, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.jN = [], this.isFeedScheduled = !1, this.replayHolds = !1, this.state = null, this.mayHoldForReplay = !0
        }
        attach(CC) {
          var FC = this;
          this.state = CC;
          const zC = [CC.onUnlock((CC => {
            this.push(CC)
          })), CC.onBackfill((CC => {
            this.pushBackfill(CC)
          })), CC.onClaimed((CC => {
            this.pushClaimed(CC)
          })), CC.subscribe((() => {
            !0 === CC.getSnapshot().hidden ? (this.clear(), this.keepForLater(null)) : this.announceHeldForReplay()
          })), pC.f.addListener((() => {
            this.scheduleFeed()
          }))];
          this.announceHeldForReplay();
          const IC = this.jN.splice(0);
          if (!0 !== CC.getSnapshot().hidden)
            for (const wC of IC) this.announceAgain(wC);
          return function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const FC of zC) FC();
            const IC = [...FC.waiting, ...FC.pending.map((CC => ({
              kind: "unlock",
              event: CC
            })))];
            FC.clear(), FC.state = null, FC.jN = CC ? IC : []
          }
        }
        setReplayHolds(CC) {
          if (this.replayHolds === CC) return;
          if (this.replayHolds = CC, !CC) return this.announceHeldForReplay(), void this.feed();
          const FC = this.pending,
            zC = this.getCards();
          this.clear();
          for (const IC of zC) this.announceAgain(IC);
          this.keepUnlocks(FC)
        }
        setHeld(CC) {
          this.isHeld = CC, this.announceHeldForReplay(), this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((CC => "claimed" === CC.kind)), pC.f.hideAchievements((CC => "claimed" !== CC.kind))
        }
        push(CC) {
          this.replayHolds ? this.keepUnlocks([CC]) : (this.pending.push(CC), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250))
        }
        pushBackfill(CC) {
          this.replayHolds ? this.keepMoreForLater([], [
            [CC.scope, CC.keys]
          ]) : !this.options.isAchievementsMenuOpen() && CC.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: CC
          })
        }
        pushClaimed(CC) {
          CC.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: CC
          })
        }
        keepUnlocks(CC) {
          if (CC.length > 0) {
            const FC = CC.map((CC => CC.key));
            this.keepMoreForLater(FC, [])
          }
        }
        keepMoreForLater() {
          for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
          let [wC, cC] = zC;
          const [gC, yC] = null !== (CC = this.options.heldForReplay.load()) && void 0 !== CC ? CC : [
            [],
            []
          ];
          this.keepForLater([
            [...new Set([...gC, ...wC])],
            [...yC, ...cC]
          ])
        }
        keepForLater(CC) {
          this.mayHoldForReplay = null !== CC, this.options.heldForReplay.save(CC)
        }
        announceHeldForReplay() {
          var CC;
          const FC = null === (CC = this.state) || void 0 === CC ? void 0 : CC.getSnapshot();
          if (!this.mayHoldForReplay || this.replayHolds || this.isHeld || !0 !== (null === FC || void 0 === FC ? void 0 : FC.hasRecord)) return;
          const zC = this.options.heldForReplay.load();
          if (null === zC) return void(this.mayHoldForReplay = !1);
          this.keepForLater(null);
          const IC = CC => Object.hasOwn(FC.unlocks, CC) && !Object.hasOwn(FC.claims, CC),
            [wC, cC] = zC;
          for (const yC of wC.filter(IC)) {
            var gC;
            this.push({
              key: yC,
              unlockedAt: FC.unlocks[yC],
              companion: null !== (gC = (0, vC.b)(FC.companions, yC)) && void 0 !== gC ? gC : null
            })
          }
          for (const [yC, kC] of cC) {
            const CC = kC.filter(IC);
            CC.length > 0 && this.pushBackfill({
              scope: yC,
              keys: CC
            })
          }
        }
        announceAgain(CC) {
          switch (CC.kind) {
            case "unlock":
              this.push(CC.event);
              break;
            case "moreUnlocks":
              for (const FC of CC.events) this.push(FC);
              break;
            case "backfill":
              this.pushBackfill(CC.backfill);
              break;
            case "claimed":
              this.pushClaimed(CC.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], pC.f.hideAchievements((() => !0))
        }
        flush() {
          const CC = this.pending.filter((CC => {
            var FC, zC, IC;
            return this.options.isAnnounceable(CC.key) && (null === (FC = null === (zC = (IC = this.options).announcesUnlock) || void 0 === zC ? void 0 : zC.call(IC, CC.key)) || void 0 === FC || FC)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const FC of CC) {
              const CC = this.getCards(),
                zC = CC.filter((CC => "unlock" === CC.kind)).length < 3 && !CC.some((CC => "moreUnlocks" === CC.kind));
              this.enqueue(zC ? {
                kind: "unlock",
                event: FC
              } : {
                kind: "moreUnlocks",
                events: [FC]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return pC.f.getToasts().flatMap((CC => "achievement" === CC.kind ? [CC.card] : []))
        }
        enqueue(CC) {
          for (const [FC, zC] of this.waiting.entries()) {
            const IC = NC(zC, CC);
            if (IC) return void(this.waiting[FC] = IC)
          }
          this.waiting.push(CC), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && !this.replayHolds && (this.waiting = this.waiting.filter((CC => !!MC(CC).some(this.options.isAnnounceable) && !pC.f.joinAchievement((FC => NC(FC, CC))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && pC.f.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [CC, ...FC] = this.waiting;
              this.waiting = FC, pC.f.showAchievement("moreUnlocks" === CC.kind && 1 === CC.events.length ? {
                kind: "unlock",
                event: CC.events[0]
              } : CC)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, kC.k)(yC.f.stack(), cC.D),
        isAnnounceable: CC => null !== DC(CC, GC.achievementClientState.getSnapshot()),
        announcesUnlock: lC.e,
        getShownLimit: () => gC.b.get("isTouchScreen") ? 2 : 3,
        heldForReplay: {
          load: () => eC.m.getItem(sC),
          save: CC => {
            null === CC ? eC.m.removeItem(sC) : eC.m.setItem(sC, CC)
          }
        }
      });

    function YC(CC) {
      let {
        replayHolds: FC = !1
      } = CC;
      const {
        loadingOverlayVisible: zC,
        menuStack: IC,
        deathScreenShown: yC
      } = (0, gC.q)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), vC = rC(yC), pC = (0, kC.k)(IC, cC.D);
      (0, wC.useEffect)((() => {
        KC.setReplayHolds(FC)
      }), [FC]), (0, wC.useEffect)((() => {
        KC.setHeld(zC || pC || vC)
      }), [zC, pC, vC]);
      const nC = (0, wC.useRef)(vC);
      return nC.current = vC, (0, wC.useEffect)((() => {
        const CC = KC.attach(GC.achievementClientState);
        return () => {
          CC(nC.current)
        }
      }), []), (0, wC.useEffect)((() => {
        pC && KC.achievementsMenuOpened()
      }), [pC]), null
    }

    function rC(CC) {
      const FC = (0, LC.q)(mC.t) && CC,
        [zC, IC] = (0, wC.useState)(!1);
      return (0, wC.useEffect)((() => {
        if (!FC) return void IC(!1);
        const CC = setTimeout((() => {
          IC(!0)
        }), jC);
        return () => {
          clearTimeout(CC)
        }
      }), [FC]), FC && !zC
    }

    function AC() {
      return (0, QC.jsx)(YC, {
        replayHolds: (0, IC.d)()
      })
    }
  },
  45185: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      e: () => GC,
      f: () => MC
    });
    var IC = zC(81),
      wC = zC(45192);

    function cC(CC) {
      let {
        achRarities: FC
      } = CC;
      return new Map(Object.entries(FC).map((CC => {
        let [FC, {
          achPercent: zC,
          achTier: IC
        }] = CC;
        return [FC, {
          percent: zC,
          tier: IC
        }]
      })))
    }
    var gC = zC(2052),
      yC = zC(1479),
      kC = zC(29);

    function GC() {
      const [CC, FC] = (0, IC.useState)((() => wC.achievementClientState.getSnapshot()));
      return (0, IC.useEffect)((() => (FC(wC.achievementClientState.getSnapshot()), wC.achievementClientState.subscribe((() => {
        FC(wC.achievementClientState.getSnapshot())
      })))), []), CC
    }
    const vC = new class {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = CC, this.now = FC, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      load() {
        const CC = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && CC - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = CC, this.fetchRarities().then((CC => {
          this.mocked || this.set(cC(CC))
        }), (CC => {
          console.error("Failed to load achievement rarities", CC)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(CC) {
        this.mocked = !0, this.set(cC(CC))
      }
      set(CC) {
        this.rarities = CC;
        for (const FC of this.listeners) FC()
      }
    }((async () => gC.d.makeSocialApiRequest("/social/get-achievement-rarity", await yC.userContextManager.getCurrentUserContext())));

    function pC() {
      const [CC, FC] = (0, IC.useState)((() => vC.get()));
      return (0, IC.useEffect)((() => (vC.load(), FC(vC.get()), vC.subscribe((() => {
        FC(vC.get())
      })))), []), CC
    }
    const nC = (0, IC.createContext)(null);

    function MC() {
      const CC = (0, IC.useContext)(nC),
        {
          gameState: FC
        } = (0, kC.q)(["gameState"]),
        {
          hasRecord: zC
        } = GC();
      return null !== CC && void 0 !== CC ? CC : "inGame" === FC && zC
    }
  },
  45309: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      i: () => gC,
      l: () => cC
    });
    const IC = 5e3;
    let wC = null;

    function cC(CC) {
      wC = {
        key: CC,
        atMs: performance.now()
      }
    }

    function gC() {
      return wC && performance.now() - wC.atMs < IC ? wC.key : null
    }

    function yC() {
      wC = null
    }
  },
  45299: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      g: () => cC
    });
    var IC = zC(5296);

    function wC(CC, FC) {
      let zC = 0;
      for (const cC in CC.unlocks) {
        var wC;
        (null === (wC = (0, IC.h)(cC)) || void 0 === wC ? void 0 : wC.scope) === FC && zC++
      }
      return zC
    }

    function cC(CC) {
      const {
        creatorSet: FC
      } = CC, zC = [];
      if (FC) {
        const {
          scope: cC,
          name: gC
        } = FC.game, yC = FC.achievements.map((FC => {
          const zC = (0, IC.e)(cC, FC.id),
            wC = Object.hasOwn(CC.unlocks, zC) ? CC.unlocks[zC] : null,
            gC = Object.hasOwn(CC.counters, zC) ? CC.counters[zC] : 0;
          return {
            key: zC,
            scope: cC,
            id: FC.id,
            title: FC.title,
            description: FC.description,
            unlockedAt: wC,
            progress: null === wC && void 0 !== FC.target ? {
              value: Math.min(gC, FC.target),
              target: FC.target
            } : null
          }
        }));
        zC.push({
          scope: cC,
          name: gC,
          current: !0,
          unlocked: wC(CC, cC),
          total: yC.length,
          achievements: [...yC.filter((CC => null !== CC.unlockedAt)), ...yC.filter((CC => null === CC.unlockedAt))]
        })
      }
      for (const IC of CC.creatorGames) IC.scope !== (null === FC || void 0 === FC ? void 0 : FC.game.scope) && zC.push({
        scope: IC.scope,
        name: IC.name,
        current: !1,
        unlocked: wC(CC, IC.scope),
        total: null,
        achievements: []
      });
      return zC
    }

    function gC(CC, FC) {
      const zC = (0, IC.h)(FC);
      if (!zC || !(0, IC.g)(zC.scope)) return null;
      const [wC] = cC(CC), gC = null !== wC && void 0 !== wC && wC.current && wC.scope === zC.scope ? wC.achievements.find((CC => CC.key === FC)) : void 0;
      return gC ? {
        ...gC,
        gameName: wC.name
      } : null
    }
  },
  40189: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = 10
  },
  45210: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);