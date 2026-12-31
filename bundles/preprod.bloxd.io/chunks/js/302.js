export const id = 302;
export const ids = [299, 302];
export const modules = {
  45547: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      d: () => nU
    });
    aU(45450);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1651),
      sU = aU(43058),
      hU = aU(45444),
      DU = aU(43085),
      vU = aU(45555),
      AU = aU(1455);

    function nU() {
      const {
        t: UU
      } = (0, dU.J)();
      return (0, AU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function MU(UU) {
      let {
        snapshot: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, dU.J)(), cU = EU.code, HU = (0, vU.c)(pU);
      return (0, AU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === HU.length ? aU("achievements:creatorGamesEmpty") : aU((0, DU.ab)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), HU.map((UU => (0, AU.jsxs)("section", {
          className: XU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, AU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, AU.jsx)(nU, {}), (0, AU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? aU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(cU)
              }) : aU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(cU),
                total: UU.total.toLocaleString(cU)
              })
            })]
          }), UU.achievements.map((UU => (0, AU.jsx)(VU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }
    const KU = (0, EU.memo)((function(UU) {
      let {
        snapshot: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)();
      return 0 === (0, vU.c)(pU).length ? null : (0, AU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: aU("achievements:creatorGames")
        }), (0, AU.jsx)(MU, {
          snapshot: pU
        })]
      })
    }));

    function VU(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, dU.J)(), cU = null === pU.unlockedAt;
      return (0, AU.jsxs)(HU.e, {
        level: 2,
        surface: cU ? "panel" : "card",
        className: XU()("AchievementRow", {
          Locked: cU
        }),
        children: [(0, AU.jsx)(sU.d, {
          className: "AchievementRowIcon",
          scope: pU.scope,
          id: pU.id,
          locked: cU
        }), (0, AU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AU.jsx)("span", {
            className: "AchievementRowTitle",
            children: pU.title
          }), (0, AU.jsx)("span", {
            className: "AchievementRowDescription",
            children: pU.description
          }), (0, AU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [pU.progress && (0, AU.jsx)(hU.d, {
              value: pU.progress.value,
              target: pU.progress.target
            }), null !== pU.unlockedAt && (0, AU.jsx)("span", {
              children: aU("achievements:unlockedOn", {
                date: (0, DU.b)(EU.code, pU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45454: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      f: () => HU
    });
    var EU = aU(5324),
      cU = aU(1609),
      XU = aU(43085),
      dU = aU(1455);

    function HU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function sU(UU) {
      let {
        difficulty: pU,
        labelShown: aU = !0
      } = UU;
      const {
        t: sU
      } = (0, cU.J)(), hU = EU.f.indexOf(pU) + 1;
      return (0, dU.jsxs)("span", {
        className: `AchievementDifficultyPips ${HU(pU)}`,
        children: [(0, dU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: EU.f.map(((UU, pU) => (0, dU.jsx)("span", {
            className: pU < hU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, dU.jsx)("span", {
          className: aU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, XU.p)(sU, pU)
        })]
      })
    }
  },
  45444: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(1455);

    function HU(UU) {
      let {
        value: pU,
        target: aU,
        compact: EU = !1
      } = UU;
      const {
        t: HU,
        selectedLanguage: sU
      } = (0, XU.J)(), hU = HU("achievements:progress", {
        value: pU.toLocaleString(sU.code),
        target: aU.toLocaleString(sU.code)
      });
      return (0, dU.jsxs)("div", {
        className: cU()("AchievementProgress", {
          Compact: EU
        }),
        children: [(0, dU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aU,
          "aria-valuenow": pU,
          "aria-valuetext": hU,
          children: (0, dU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*pU/aU)}%`
            }
          })
        }), (0, dU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: hU
        })]
      })
    }
  },
  55691: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => wU
    });
    var EU = aU(40552),
      cU = aU(76),
      XU = aU(467),
      dU = aU(28),
      HU = aU(1428),
      sU = aU(1436),
      hU = aU(45428),
      DU = aU(139),
      vU = aU(2265),
      AU = aU(45434);

    function nU(UU) {
      switch (UU.kind) {
        case "unlock":
          return [UU.event.key];
        case "moreUnlocks":
          return UU.events.map((UU => UU.key));
        case "backfill":
          return UU.backfill.keys;
        case "claimed":
          return UU.claimed.keys
      }
    }

    function MU(UU, pU) {
      return "moreUnlocks" === UU.kind && "moreUnlocks" === pU.kind ? {
        kind: "moreUnlocks",
        events: [...UU.events, ...pU.events]
      } : "claimed" === UU.kind && "claimed" === pU.kind ? {
        kind: "claimed",
        claimed: (0, AU.c)(UU.claimed, pU.claimed)
      } : null
    }
    var KU = aU(2279),
      VU = (aU(43047), aU(1423)),
      bU = aU.n(VU),
      CU = aU(5320),
      rU = aU(43069),
      TU = aU(5324),
      fU = aU(1609),
      WU = aU(3265),
      qU = aU(3267),
      lU = aU(45423),
      RU = aU(45568),
      FU = aU(45547),
      PU = aU(43058),
      IU = aU(45454),
      ZU = aU(43085),
      xU = aU(45555),
      zU = aU(4934),
      BU = aU(1455);

    function uU(UU, pU) {
      var aU;
      const EU = null !== (aU = (0, DU.c)(pU.companions, UU)) && void 0 !== aU ? aU : null,
        cU = (0, xU.b)(pU, UU);
      if (cU) {
        const {
          scope: pU,
          id: aU,
          title: XU,
          description: dU,
          gameName: HU
        } = cU;
        return {
          key: UU,
          scope: pU,
          id: aU,
          title: XU,
          description: dU,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: HU,
          companion: EU
        }
      }
      const XU = (0, CU.l)(UU),
        dU = rU.h.getDefinition(UU);
      return XU && dU ? {
        key: UU,
        scope: XU.scope,
        id: XU.name,
        title: dU.title,
        description: dU.description,
        difficulty: (0, TU.J)(dU),
        claimXp: (0, TU.bb)(dU),
        reward: rU.h.getReward(UU),
        creatorGameName: null,
        companion: EU
      } : (console.warn(`No achievement ${UU} to announce`), null)
    }

    function YU(UU, pU, aU, EU) {
      const cU = aU.filter((UU => EU.unclaimed.includes(UU.key)));
      let XU = 0;
      for (const hU of cU) XU += hU.claimXp;
      const dU = UU => EU.rewardScopes.includes(UU.scope),
        [HU] = cU;
      if (1 === cU.length && HU.reward && !dU(HU)) return (0, ZU.T)(UU, pU, XU, [HU.reward], HU.scope);
      const sU = (0, AU.g)(cU.map((UU => dU(UU) ? UU.reward : null)));
      return (0, ZU.T)(UU, pU, XU, sU, null)
    }

    function NU(UU) {
      return UU.reduce(((UU, pU) => TU.f.indexOf(pU.difficulty) > TU.f.indexOf(UU.difficulty) ? pU : UU))
    }

    function LU(UU) {
      return UU.filter((UU => null !== UU && "" !== UU)).join(" \xb7 ")
    }

    function GU(UU, pU, aU, EU, cU, XU) {
      const dU = EU.length.toLocaleString(pU);
      if ("claimed" === aU.kind) {
        const cU = LU((0, ZU.W)(UU, pU, aU.claimed.xp, aU.claimed.rewards)),
          XU = "" === cU ? null : cU;
        return 1 === EU.length ? {
          name: EU[0].title,
          happened: UU("achievements:toastClaimedOne"),
          gains: XU,
          description: null
        } : {
          name: UU("achievements:toastClaimedMany", {
            count: dU
          }),
          happened: null,
          gains: XU,
          description: null
        }
      }
      const HU = YU(UU, pU, EU, cU),
        sU = XU && null !== HU ? UU("achievements:toastToClaim", {
          what: HU
        }) : HU;
      if ("backfill" === aU.kind) return {
        name: (0, ZU.O)(UU, pU, aU.backfill.scope, aU.backfill.keys),
        happened: null,
        gains: sU,
        description: null
      };
      if ("unlock" === aU.kind || 1 === EU.length) {
        const [pU] = EU;
        if (null !== pU.creatorGameName) return {
          name: pU.title,
          happened: (0, BU.jsxs)(BU.Fragment, {
            children: [(0, BU.jsx)(FU.d, {}), LU([UU("achievements:toastCreator"), pU.creatorGameName])]
          }),
          gains: null,
          description: pU.description
        };
        const aU = null === pU.companion ? UU("achievements:toastUnlocked") : UU("achievements:toastUnlockedWith", {
          name: pU.companion
        });
        return {
          name: pU.title,
          happened: (0, BU.jsxs)(BU.Fragment, {
            children: [(0, BU.jsx)(IU.d, {
              difficulty: pU.difficulty,
              labelShown: !1
            }), aU]
          }),
          gains: sU,
          description: `${(0,ZU.C)(UU,pU.scope)} \xb7 ${pU.description}`
        }
      }
      return {
        name: UU("achievements:toastMoreUnlocked", {
          count: dU
        }),
        happened: null,
        gains: sU,
        description: null
      }
    }

    function SU(UU, pU) {
      return "claimed" !== UU.kind && nU(UU).some((UU => pU.claimable.includes(UU)))
    }

    function iU(UU, pU) {
      const aU = nU(UU).flatMap((UU => {
        var aU;
        return pU.claimable.includes(UU) && null !== (aU = uU(UU, pU)) && void 0 !== aU ? aU : []
      }));
      return aU.length > 0 ? NU(aU).key : null
    }

    function jU(UU) {
      const pU = iU(UU, hU.achievementClientState.getSnapshot());
      null !== pU && (0, RU.j)(pU), HU.d.openPageOver(XU.H)
    }
    var eU = aU(1473),
      QU = aU(1199),
      tU = aU(5307),
      JU = aU(43);
    (0, KU.f)({
      View: function(UU) {
        let {
          toastKey: pU,
          card: aU,
          showKeys: EU,
          hide: XU
        } = UU;
        const {
          t: dU,
          selectedLanguage: HU
        } = (0, fU.J)(), sU = (0, lU.f)(), hU = SU(aU, sU);
        (0, cU.useEffect)((() => {
          EU && hU && vU.k.noteActionShown(pU, qU.M)
        }), [pU, aU, EU, hU]);
        const DU = nU(aU).flatMap((UU => {
          var pU;
          return null !== (pU = uU(UU, sU)) && void 0 !== pU ? pU : []
        }));
        if (0 === DU.length) return null;
        const AU = NU(DU),
          {
            name: MU,
            happened: KU,
            gains: VU,
            description: CU
          } = GU(dU, HU.code, aU, DU, sU, hU);
        return (0, BU.jsxs)(zU.d, {
          className: bU()("NotificationToastNamed AchievementNotificationToast", (0, IU.f)(AU.difficulty)),
          children: [(0, BU.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, BU.jsx)(PU.d, {
              className: "AchievementNotificationToastIcon",
              scope: AU.scope,
              id: AU.id,
              locked: !1
            })
          }), (0, BU.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== CU && void 0 !== CU ? CU : void 0,
            children: [(0, BU.jsx)("div", {
              className: "NotificationToastName",
              children: MU
            }), [{
              line: KU,
              phoneHidden: !1
            }, {
              line: VU,
              phoneHidden: null !== KU
            }].map(((UU, pU) => {
              let {
                line: aU,
                phoneHidden: EU
              } = UU;
              return aU && (0, BU.jsx)("div", {
                className: bU()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: EU
                }),
                children: (0, BU.jsx)("span", {
                  children: aU
                })
              }, pU)
            }))]
          }), (0, BU.jsx)(WU.c, {
            action: hU ? {
              label: dU("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                jU(aU), XU()
              }
            } : null,
            showKeys: EU,
            hide: XU
          })]
        })
      },
      isClaimable: UU => SU(UU, hU.achievementClientState.getSnapshot()),
      show: jU
    });
    const yU = "achievementToastsHeldForReplay",
      kU = 5e3,
      oU = new class {
        constructor(UU) {
          this.options = UU, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.jM = [], this.isFeedScheduled = !1, this.replayHolds = !1, this.state = null, this.mayHoldForReplay = !0
        }
        attach(UU) {
          var pU = this;
          this.state = UU;
          const aU = [UU.onUnlock((UU => {
            this.push(UU)
          })), UU.onBackfill((UU => {
            this.pushBackfill(UU)
          })), UU.onClaimed((UU => {
            this.pushClaimed(UU)
          })), UU.subscribe((() => {
            !0 === UU.getSnapshot().hidden ? (this.clear(), this.keepForLater(null)) : this.announceHeldForReplay()
          })), vU.k.addListener((() => {
            this.scheduleFeed()
          }))];
          this.announceHeldForReplay();
          const EU = this.jM.splice(0);
          if (!0 !== UU.getSnapshot().hidden)
            for (const cU of EU) this.announceAgain(cU);
          return function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const pU of aU) pU();
            const EU = [...pU.waiting, ...pU.pending.map((UU => ({
              kind: "unlock",
              event: UU
            })))];
            pU.clear(), pU.state = null, pU.jM = UU ? EU : []
          }
        }
        setReplayHolds(UU) {
          if (this.replayHolds === UU) return;
          if (this.replayHolds = UU, !UU) return this.announceHeldForReplay(), void this.feed();
          const pU = this.pending,
            aU = this.getCards();
          this.clear();
          for (const EU of aU) this.announceAgain(EU);
          this.keepUnlocks(pU)
        }
        setHeld(UU) {
          this.isHeld = UU, this.announceHeldForReplay(), this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((UU => "claimed" === UU.kind)), vU.k.hideAchievements((UU => "claimed" !== UU.kind))
        }
        push(UU) {
          this.replayHolds ? this.keepUnlocks([UU]) : (this.pending.push(UU), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250))
        }
        pushBackfill(UU) {
          this.replayHolds ? this.keepMoreForLater([], [
            [UU.scope, UU.keys]
          ]) : !this.options.isAchievementsMenuOpen() && UU.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: UU
          })
        }
        pushClaimed(UU) {
          UU.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: UU
          })
        }
        keepUnlocks(UU) {
          if (UU.length > 0) {
            const pU = UU.map((UU => UU.key));
            this.keepMoreForLater(pU, [])
          }
        }
        keepMoreForLater() {
          for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
          let [cU, XU] = aU;
          const [dU, HU] = null !== (UU = this.options.heldForReplay.load()) && void 0 !== UU ? UU : [
            [],
            []
          ];
          this.keepForLater([
            [...new Set([...dU, ...cU])],
            [...HU, ...XU]
          ])
        }
        keepForLater(UU) {
          this.mayHoldForReplay = null !== UU, this.options.heldForReplay.save(UU)
        }
        announceHeldForReplay() {
          var UU;
          const pU = null === (UU = this.state) || void 0 === UU ? void 0 : UU.getSnapshot();
          if (!this.mayHoldForReplay || this.replayHolds || this.isHeld || !0 !== (null === pU || void 0 === pU ? void 0 : pU.hasRecord)) return;
          const aU = this.options.heldForReplay.load();
          if (null === aU) return void(this.mayHoldForReplay = !1);
          this.keepForLater(null);
          const EU = UU => Object.hasOwn(pU.unlocks, UU) && !Object.hasOwn(pU.claims, UU),
            [cU, XU] = aU;
          for (const HU of cU.filter(EU)) {
            var dU;
            this.push({
              key: HU,
              unlockedAt: pU.unlocks[HU],
              companion: null !== (dU = (0, DU.c)(pU.companions, HU)) && void 0 !== dU ? dU : null
            })
          }
          for (const [HU, sU] of XU) {
            const UU = sU.filter(EU);
            UU.length > 0 && this.pushBackfill({
              scope: HU,
              keys: UU
            })
          }
        }
        announceAgain(UU) {
          switch (UU.kind) {
            case "unlock":
              this.push(UU.event);
              break;
            case "moreUnlocks":
              for (const pU of UU.events) this.push(pU);
              break;
            case "backfill":
              this.pushBackfill(UU.backfill);
              break;
            case "claimed":
              this.pushClaimed(UU.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], vU.k.hideAchievements((() => !0))
        }
        flush() {
          const UU = this.pending.filter((UU => {
            var pU, aU, EU;
            return this.options.isAnnounceable(UU.key) && (null === (pU = null === (aU = (EU = this.options).announcesUnlock) || void 0 === aU ? void 0 : aU.call(EU, UU.key)) || void 0 === pU || pU)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const pU of UU) {
              const UU = this.getCards(),
                aU = UU.filter((UU => "unlock" === UU.kind)).length < 3 && !UU.some((UU => "moreUnlocks" === UU.kind));
              this.enqueue(aU ? {
                kind: "unlock",
                event: pU
              } : {
                kind: "moreUnlocks",
                events: [pU]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return vU.k.getToasts().flatMap((UU => "achievement" === UU.kind ? [UU.card] : []))
        }
        enqueue(UU) {
          for (const [pU, aU] of this.waiting.entries()) {
            const EU = MU(aU, UU);
            if (EU) return void(this.waiting[pU] = EU)
          }
          this.waiting.push(UU), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && !this.replayHolds && (this.waiting = this.waiting.filter((UU => !!nU(UU).some(this.options.isAnnounceable) && !vU.k.joinAchievement((pU => MU(pU, UU))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && vU.k.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [UU, ...pU] = this.waiting;
              this.waiting = pU, vU.k.showAchievement("moreUnlocks" === UU.kind && 1 === UU.events.length ? {
                kind: "unlock",
                event: UU.events[0]
              } : UU)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, sU.m)(HU.d.stack(), XU.H),
        isAnnounceable: UU => null !== uU(UU, hU.achievementClientState.getSnapshot()),
        announcesUnlock: tU.e,
        getShownLimit: () => dU.e.get("isTouchScreen") ? 2 : 3,
        heldForReplay: {
          load: () => JU.j.getItem(yU),
          save: UU => {
            null === UU ? JU.j.removeItem(yU) : JU.j.setItem(yU, UU)
          }
        }
      });

    function gU(UU) {
      let {
        replayHolds: pU = !1
      } = UU;
      const {
        loadingOverlayVisible: aU,
        menuStack: EU,
        deathScreenShown: HU
      } = (0, dU.o)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), DU = mU(HU), vU = (0, sU.m)(EU, XU.H);
      (0, cU.useEffect)((() => {
        oU.setReplayHolds(pU)
      }), [pU]), (0, cU.useEffect)((() => {
        oU.setHeld(aU || vU || DU)
      }), [aU, vU, DU]);
      const AU = (0, cU.useRef)(DU);
      return AU.current = DU, (0, cU.useEffect)((() => {
        const UU = oU.attach(hU.achievementClientState);
        return () => {
          UU(AU.current)
        }
      }), []), (0, cU.useEffect)((() => {
        vU && oU.achievementsMenuOpened()
      }), [vU]), null
    }

    function mU(UU) {
      const pU = (0, QU.m)(eU.v) && UU,
        [aU, EU] = (0, cU.useState)(!1);
      return (0, cU.useEffect)((() => {
        if (!pU) return void EU(!1);
        const UU = setTimeout((() => {
          EU(!0)
        }), kU);
        return () => {
          clearTimeout(UU)
        }
      }), [pU]), pU && !aU
    }

    function wU() {
      return (0, BU.jsx)(gU, {
        replayHolds: (0, EU.e)()
      })
    }
  },
  45423: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU,
      f: () => hU,
      g: () => nU
    });
    var EU = aU(76),
      cU = aU(45428);

    function XU(UU) {
      let {
        achRarities: pU
      } = UU;
      return new Map(Object.entries(pU).map((UU => {
        let [pU, {
          achPercent: aU,
          achTier: EU
        }] = UU;
        return [pU, {
          percent: aU,
          tier: EU
        }]
      })))
    }
    var dU = aU(2056),
      HU = aU(1484),
      sU = aU(28);

    function hU() {
      const [UU, pU] = (0, EU.useState)((() => cU.achievementClientState.getSnapshot()));
      return (0, EU.useEffect)((() => (pU(cU.achievementClientState.getSnapshot()), cU.achievementClientState.subscribe((() => {
        pU(cU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const DU = new class {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = pU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load() {
        const UU = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && UU - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = UU, this.fetchRarities().then((UU => {
          this.mocked || this.set(XU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(XU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const pU of this.listeners) pU()
      }
    }((async () => dU.e.makeSocialApiRequest("/social/get-achievement-rarity", await HU.userContextManager.getCurrentUserContext())));

    function vU() {
      const [UU, pU] = (0, EU.useState)((() => DU.get()));
      return (0, EU.useEffect)((() => (DU.load(), pU(DU.get()), DU.subscribe((() => {
        pU(DU.get())
      })))), []), UU
    }
    const AU = (0, EU.createContext)(null);

    function nU() {
      const UU = (0, EU.useContext)(AU),
        {
          gameState: pU
        } = (0, sU.o)(["gameState"]),
        {
          hasRecord: aU
        } = hU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === pU && aU
    }
  },
  45568: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      g: () => dU,
      j: () => XU
    });
    const EU = 5e3;
    let cU = null;

    function XU(UU) {
      cU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function dU() {
      return cU && performance.now() - cU.atMs < EU ? cU.key : null
    }

    function HU() {
      cU = null
    }
  },
  45555: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => XU
    });
    var EU = aU(5320);

    function cU(UU, pU) {
      let aU = 0;
      for (const XU in UU.unlocks) {
        var cU;
        (null === (cU = (0, EU.l)(XU)) || void 0 === cU ? void 0 : cU.scope) === pU && aU++
      }
      return aU
    }

    function XU(UU) {
      const {
        creatorSet: pU
      } = UU, aU = [];
      if (pU) {
        const {
          scope: XU,
          name: dU
        } = pU.game, HU = pU.achievements.map((pU => {
          const aU = (0, EU.g)(XU, pU.id),
            cU = Object.hasOwn(UU.unlocks, aU) ? UU.unlocks[aU] : null,
            dU = Object.hasOwn(UU.counters, aU) ? UU.counters[aU] : 0;
          return {
            key: aU,
            scope: XU,
            id: pU.id,
            title: pU.title,
            description: pU.description,
            unlockedAt: cU,
            progress: null === cU && void 0 !== pU.target ? {
              value: Math.min(dU, pU.target),
              target: pU.target
            } : null
          }
        }));
        aU.push({
          scope: XU,
          name: dU,
          current: !0,
          unlocked: cU(UU, XU),
          total: HU.length,
          achievements: [...HU.filter((UU => null !== UU.unlockedAt)), ...HU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const EU of UU.creatorGames) EU.scope !== (null === pU || void 0 === pU ? void 0 : pU.game.scope) && aU.push({
        scope: EU.scope,
        name: EU.name,
        current: !1,
        unlocked: cU(UU, EU.scope),
        total: null,
        achievements: []
      });
      return aU
    }

    function dU(UU, pU) {
      const aU = (0, EU.l)(pU);
      if (!aU || !(0, EU.k)(aU.scope)) return null;
      const [cU] = XU(UU), dU = null !== cU && void 0 !== cU && cU.current && cU.scope === aU.scope ? cU.achievements.find((UU => UU.key === pU)) : void 0;
      return dU ? {
        ...dU,
        gameName: cU.name
      } : null
    }
  },
  40494: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = 10
  },
  45450: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);