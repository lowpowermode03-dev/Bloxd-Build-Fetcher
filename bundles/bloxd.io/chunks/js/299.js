export const id = 299;
export const ids = [296, 299];
export const modules = {
  45078: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      f: () => mw
    });
    xw(44982);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1649),
      Ww = xw(42597),
      Sw = xw(44979),
      Cw = xw(42626),
      Hw = xw(45087),
      bw = xw(1446);

    function mw() {
      const {
        t: ww
      } = (0, vw.I)();
      return (0, bw.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ww("achievements:unverifiedHint"),
        children: ww("achievements:unverified")
      })
    }

    function Dw(ww) {
      let {
        snapshot: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, vw.I)(), Kw = sw.code, Ow = (0, Hw.e)(dw);
      return (0, bw.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, bw.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ow.length ? xw("achievements:creatorGamesEmpty") : xw((0, Cw.X)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Ow.map((ww => (0, bw.jsxs)("section", {
          className: ow()("AchievementCreatorGame", {
            Current: ww.current
          }),
          children: [(0, bw.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, bw.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ww.name
            }), (0, bw.jsx)(mw, {}), (0, bw.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ww.total ? xw("achievements:creatorUnlockedCount", {
                count: ww.unlocked.toLocaleString(Kw)
              }) : xw("achievements:unlockedCount", {
                unlocked: ww.unlocked.toLocaleString(Kw),
                total: ww.total.toLocaleString(Kw)
              })
            })]
          }), ww.achievements.map((ww => (0, bw.jsx)(tw, {
            view: ww
          }, ww.key)))]
        }, ww.scope)))]
      })
    }
    const Yw = (0, sw.memo)((function(ww) {
      let {
        snapshot: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)();
      return 0 === (0, Hw.e)(dw).length ? null : (0, bw.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, bw.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: xw("achievements:creatorGames")
        }), (0, bw.jsx)(Dw, {
          snapshot: dw
        })]
      })
    }));

    function tw(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, vw.I)(), Kw = null === dw.unlockedAt;
      return (0, bw.jsxs)(Ow.e, {
        level: 2,
        surface: Kw ? "panel" : "card",
        className: ow()("AchievementRow", {
          Locked: Kw
        }),
        children: [(0, bw.jsx)(Ww.c, {
          className: "AchievementRowIcon",
          scope: dw.scope,
          id: dw.id,
          locked: Kw
        }), (0, bw.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bw.jsx)("span", {
            className: "AchievementRowTitle",
            children: dw.title
          }), (0, bw.jsx)("span", {
            className: "AchievementRowDescription",
            children: dw.description
          }), (0, bw.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [dw.progress && (0, bw.jsx)(Sw.e, {
              value: dw.progress.value,
              target: dw.progress.target
            }), null !== dw.unlockedAt && (0, bw.jsx)("span", {
              children: xw("achievements:unlockedOn", {
                date: (0, Cw.c)(sw.code, dw.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44988: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      f: () => Ow
    });
    var sw = xw(5185),
      Kw = xw(1567),
      ow = xw(42626),
      vw = xw(1446);

    function Ow(ww) {
      return `AchievementDifficulty-${ww}`
    }

    function Ww(ww) {
      let {
        difficulty: dw,
        labelShown: xw = !0
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)(), Sw = sw.d.indexOf(dw) + 1;
      return (0, vw.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ow(dw)}`,
        children: [(0, vw.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: sw.d.map(((ww, dw) => (0, vw.jsx)("span", {
            className: dw < Sw ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ww)))
        }), (0, vw.jsx)("span", {
          className: xw ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ow.l)(Ww, dw)
        })]
      })
    }
  },
  44979: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(1446);

    function Ow(ww) {
      let {
        value: dw,
        target: xw,
        compact: sw = !1
      } = ww;
      const {
        t: Ow,
        selectedLanguage: Ww
      } = (0, ow.I)(), Sw = Ow("achievements:progress", {
        value: dw.toLocaleString(Ww.code),
        target: xw.toLocaleString(Ww.code)
      });
      return (0, vw.jsxs)("div", {
        className: Kw()("AchievementProgress", {
          Compact: sw
        }),
        children: [(0, vw.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xw,
          "aria-valuenow": dw,
          "aria-valuetext": Sw,
          children: (0, vw.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*dw/xw)}%`
            }
          })
        }), (0, vw.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Sw
        })]
      })
    }
  },
  55108: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => ew
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(14),
      vw = xw(1417),
      Ow = xw(1428),
      Ww = xw(44966),
      Sw = xw(2337),
      Cw = xw(44975);

    function Hw(ww) {
      switch (ww.kind) {
        case "unlock":
          return [ww.event.key];
        case "moreUnlocks":
          return ww.events.map((ww => ww.key));
        case "backfill":
          return ww.backfill.keys;
        case "claimed":
          return ww.claimed.keys
      }
    }

    function bw(ww, dw) {
      return "moreUnlocks" === ww.kind && "moreUnlocks" === dw.kind ? {
        kind: "moreUnlocks",
        events: [...ww.events, ...dw.events]
      } : "claimed" === ww.kind && "claimed" === dw.kind ? {
        kind: "claimed",
        claimed: (0, Cw.f)(ww.claimed, dw.claimed)
      } : null
    }
    var mw = xw(2356),
      Dw = (xw(42584), xw(1412)),
      Yw = xw.n(Dw),
      tw = xw(149),
      Mw = xw(5183),
      nw = xw(42611),
      Vw = xw(5185),
      Iw = xw(1567),
      Nw = xw(3256),
      Pw = xw(3261),
      yw = xw(44957),
      Ew = xw(45096),
      fw = xw(45078),
      Jw = xw(42597),
      pw = xw(44988),
      Tw = xw(42626),
      Uw = xw(45087),
      iw = xw(4850),
      aw = xw(1446);

    function Aw(ww, dw) {
      var xw;
      const sw = null !== (xw = (0, tw.e)(dw.companions, ww)) && void 0 !== xw ? xw : null,
        Kw = (0, Uw.c)(dw, ww);
      if (Kw) {
        const {
          scope: dw,
          id: xw,
          title: ow,
          description: vw,
          gameName: Ow
        } = Kw;
        return {
          key: ww,
          scope: dw,
          id: xw,
          title: ow,
          description: vw,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Ow,
          companion: sw
        }
      }
      const ow = (0, Mw.k)(ww),
        vw = nw.h.getDefinition(ww);
      return ow && vw ? {
        key: ww,
        scope: ow.scope,
        id: ow.name,
        title: vw.title,
        description: vw.description,
        difficulty: (0, Vw.Z)(vw),
        claimXp: (0, Vw.pb)(vw),
        reward: nw.h.getReward(ww),
        creatorGameName: null,
        companion: sw
      } : (console.warn(`No achievement ${ww} to announce`), null)
    }

    function jw(ww) {
      return ww.reduce(((ww, dw) => Vw.d.indexOf(dw.difficulty) > Vw.d.indexOf(ww.difficulty) ? dw : ww))
    }

    function hw(ww) {
      return ww.filter((ww => null !== ww && "" !== ww)).join(" \xb7 ")
    }

    function qw(ww, dw, xw, sw, Kw, ow) {
      const vw = sw.length.toLocaleString(dw);
      if ("claimed" === xw.kind) {
        const Kw = hw((0, Tw.Q)(ww, dw, xw.claimed.xp, xw.claimed.rewards)),
          ow = "" === Kw ? null : Kw;
        return 1 === sw.length ? {
          name: sw[0].title,
          happened: ww("achievements:toastClaimedOne"),
          gains: ow,
          description: null
        } : {
          name: ww("achievements:toastClaimedMany", {
            count: vw
          }),
          happened: null,
          gains: ow,
          description: null
        }
      }
      const Ow = function(ww, dw, xw, sw) {
          const Kw = xw.filter((ww => sw.unclaimed.includes(ww.key)));
          let ow = 0;
          for (const Sw of Kw) ow += Sw.claimXp;
          const vw = ww => sw.rewardScopes.includes(ww.scope),
            [Ow] = Kw;
          if (1 === Kw.length && Ow.reward && !vw(Ow)) return (0, Tw.J)(ww, dw, ow, [Ow.reward], Ow.scope);
          const Ww = (0, Cw.h)(Kw.map((ww => vw(ww) ? ww.reward : null)));
          return (0, Tw.J)(ww, dw, ow, Ww, null)
        }(ww, dw, sw, Kw),
        Ww = ow && null !== Ow ? ww("achievements:toastToClaim", {
          what: Ow
        }) : Ow;
      if ("backfill" === xw.kind) return {
        name: (0, Tw.G)(ww, dw, xw.backfill.scope, xw.backfill.keys),
        happened: null,
        gains: Ww,
        description: null
      };
      if ("unlock" === xw.kind || 1 === sw.length) {
        const [dw] = sw;
        if (null !== dw.creatorGameName) return {
          name: dw.title,
          happened: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(fw.f, {}), hw([ww("achievements:toastCreator"), dw.creatorGameName])]
          }),
          gains: null,
          description: dw.description
        };
        const xw = null === dw.companion ? ww("achievements:toastUnlocked") : ww("achievements:toastUnlockedWith", {
          name: dw.companion
        });
        return {
          name: dw.title,
          happened: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(pw.c, {
              difficulty: dw.difficulty,
              labelShown: !1
            }), xw]
          }),
          gains: Ww,
          description: `${(0,Tw.z)(ww,dw.scope)} \xb7 ${dw.description}`
        }
      }
      return {
        name: ww("achievements:toastMoreUnlocked", {
          count: vw
        }),
        happened: null,
        gains: Ww,
        description: null
      }
    }

    function uw(ww, dw) {
      return "claimed" !== ww.kind && Hw(ww).some((ww => dw.claimable.includes(ww)))
    }

    function rw(ww) {
      const dw = function(ww, dw) {
        const xw = Hw(ww).flatMap((ww => {
          var xw;
          return dw.claimable.includes(ww) && null !== (xw = Aw(ww, dw)) && void 0 !== xw ? xw : []
        }));
        return xw.length > 0 ? jw(xw).key : null
      }(ww, Ww.achievementClientState.getSnapshot());
      null !== dw && (0, Ew.k)(dw), vw.f.openPageOver(Kw.J)
    }
    var lw = xw(1470),
      kw = xw(1189),
      Qw = xw(5168);
    (0, mw.g)({
      View: function(ww) {
        let {
          toastKey: dw,
          card: xw,
          showKeys: Kw,
          hide: ow
        } = ww;
        const {
          t: vw,
          selectedLanguage: Ow
        } = (0, Iw.I)(), Ww = (0, yw.d)(), Cw = uw(xw, Ww);
        (0, sw.useEffect)((() => {
          Kw && Cw && Sw.f.noteActionShown(dw, Pw.H)
        }), [dw, xw, Kw, Cw]);
        const bw = Hw(xw).flatMap((ww => {
          var dw;
          return null !== (dw = Aw(ww, Ww)) && void 0 !== dw ? dw : []
        }));
        if (0 === bw.length) return null;
        const mw = jw(bw),
          {
            name: Dw,
            happened: tw,
            gains: Mw,
            description: nw
          } = qw(vw, Ow.code, xw, bw, Ww, Cw);
        return (0, aw.jsxs)(iw.b, {
          className: Yw()("NotificationToastNamed AchievementNotificationToast", (0, pw.f)(mw.difficulty)),
          children: [(0, aw.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, aw.jsx)(Jw.c, {
              className: "AchievementNotificationToastIcon",
              scope: mw.scope,
              id: mw.id,
              locked: !1
            })
          }), (0, aw.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== nw && void 0 !== nw ? nw : void 0,
            children: [(0, aw.jsx)("div", {
              className: "NotificationToastName",
              children: Dw
            }), [{
              line: tw,
              phoneHidden: !1
            }, {
              line: Mw,
              phoneHidden: null !== tw
            }].map(((ww, dw) => {
              let {
                line: xw,
                phoneHidden: sw
              } = ww;
              return xw && (0, aw.jsx)("div", {
                className: Yw()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: sw
                }),
                children: (0, aw.jsx)("span", {
                  children: xw
                })
              }, dw)
            }))]
          }), (0, aw.jsx)(Nw.c, {
            action: Cw ? {
              label: vw("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                rw(xw), ow()
              }
            } : null,
            showKeys: Kw,
            hide: ow
          })]
        })
      },
      isClaimable: ww => uw(ww, Ww.achievementClientState.getSnapshot()),
      show: rw
    });
    const Rw = 5e3,
      zw = new class {
        constructor(ww) {
          this.options = ww, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.aD = [], this.isFeedScheduled = !1
        }
        attach(ww) {
          var dw = this;
          const xw = [ww.onUnlock((ww => {
              this.push(ww)
            })), ww.onBackfill((ww => {
              this.pushBackfill(ww)
            })), ww.onClaimed((ww => {
              this.pushClaimed(ww)
            })), ww.subscribe((() => {
              !0 === ww.getSnapshot().hidden && this.clear()
            })), Sw.f.addListener((() => {
              this.scheduleFeed()
            }))],
            sw = this.aD.splice(0);
          if (!0 !== ww.getSnapshot().hidden)
            for (const Kw of sw) this.announceAgain(Kw);
          return function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const dw of xw) dw();
            const sw = [...dw.waiting, ...dw.pending.map((ww => ({
              kind: "unlock",
              event: ww
            })))];
            dw.clear(), dw.aD = ww ? sw : []
          }
        }
        setHeld(ww) {
          this.isHeld = ww, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((ww => "claimed" === ww.kind)), Sw.f.hideAchievements((ww => "claimed" !== ww.kind))
        }
        push(ww) {
          this.pending.push(ww), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(ww) {
          !this.options.isAchievementsMenuOpen() && ww.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: ww
          })
        }
        pushClaimed(ww) {
          ww.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: ww
          })
        }
        announceAgain(ww) {
          switch (ww.kind) {
            case "unlock":
              this.push(ww.event);
              break;
            case "moreUnlocks":
              for (const dw of ww.events) this.push(dw);
              break;
            case "backfill":
              this.pushBackfill(ww.backfill);
              break;
            case "claimed":
              this.pushClaimed(ww.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Sw.f.hideAchievements((() => !0))
        }
        flush() {
          const ww = this.pending.filter((ww => {
            var dw, xw, sw;
            return this.options.isAnnounceable(ww.key) && (null === (dw = null === (xw = (sw = this.options).announcesUnlock) || void 0 === xw ? void 0 : xw.call(sw, ww.key)) || void 0 === dw || dw)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const dw of ww) {
              const ww = this.getCards(),
                xw = ww.filter((ww => "unlock" === ww.kind)).length < 3 && !ww.some((ww => "moreUnlocks" === ww.kind));
              this.enqueue(xw ? {
                kind: "unlock",
                event: dw
              } : {
                kind: "moreUnlocks",
                events: [dw]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return Sw.f.getToasts().flatMap((ww => "achievement" === ww.kind ? [ww.card] : []))
        }
        enqueue(ww) {
          for (const [dw, xw] of this.waiting.entries()) {
            const sw = bw(xw, ww);
            if (sw) return void(this.waiting[dw] = sw)
          }
          this.waiting.push(ww), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((ww => !!Hw(ww).some(this.options.isAnnounceable) && !Sw.f.joinAchievement((dw => bw(dw, ww))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && Sw.f.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [ww, ...dw] = this.waiting;
              this.waiting = dw, Sw.f.showAchievement("moreUnlocks" === ww.kind && 1 === ww.events.length ? {
                kind: "unlock",
                event: ww.events[0]
              } : ww)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, Ow.r)(vw.f.stack(), Kw.J),
        isAnnounceable: ww => null !== Aw(ww, Ww.achievementClientState.getSnapshot()),
        announcesUnlock: Qw.f,
        getShownLimit: () => ow.c.get("isTouchScreen") ? 2 : 3
      });

    function ew() {
      const {
        loadingOverlayVisible: ww,
        menuStack: dw,
        deathScreenShown: xw
      } = (0, ow.o)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), vw = function(ww) {
        const dw = (0, kw.j)(lw.l) && ww,
          [xw, Kw] = (0, sw.useState)(!1);
        return (0, sw.useEffect)((() => {
          if (!dw) return void Kw(!1);
          const ww = setTimeout((() => {
            Kw(!0)
          }), Rw);
          return () => {
            clearTimeout(ww)
          }
        }), [dw]), dw && !xw
      }(xw), Sw = (0, Ow.r)(dw, Kw.J);
      (0, sw.useEffect)((() => {
        zw.setHeld(ww || Sw || vw)
      }), [ww, Sw, vw]);
      const Cw = (0, sw.useRef)(vw);
      return Cw.current = vw, (0, sw.useEffect)((() => {
        const ww = zw.attach(Ww.achievementClientState);
        return () => {
          ww(Cw.current)
        }
      }), []), (0, sw.useEffect)((() => {
        Sw && zw.achievementsMenuOpened()
      }), [Sw]), null
    }
  },
  44957: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw,
      d: () => Sw,
      g: () => mw
    });
    var sw = xw(66),
      Kw = xw(44966);

    function ow(ww) {
      let {
        achRarities: dw
      } = ww;
      return new Map(Object.entries(dw).map((ww => {
        let [dw, {
          achPercent: xw,
          achTier: sw
        }] = ww;
        return [dw, {
          percent: xw,
          tier: sw
        }]
      })))
    }
    var vw = xw(2100),
      Ow = xw(1481),
      Ww = xw(14);

    function Sw() {
      const [ww, dw] = (0, sw.useState)((() => Kw.achievementClientState.getSnapshot()));
      return (0, sw.useEffect)((() => (dw(Kw.achievementClientState.getSnapshot()), Kw.achievementClientState.subscribe((() => {
        dw(Kw.achievementClientState.getSnapshot())
      })))), []), ww
    }
    const Cw = new class {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ww, this.now = dw, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      load() {
        const ww = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ww - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ww, this.fetchRarities().then((ww => {
          this.mocked || this.set(ow(ww))
        }), (ww => {
          console.error("Failed to load achievement rarities", ww)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ww) {
        this.mocked = !0, this.set(ow(ww))
      }
      set(ww) {
        this.rarities = ww;
        for (const dw of this.listeners) dw()
      }
    }((async () => vw.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ow.userContextManager.getCurrentUserContext())));

    function Hw() {
      const [ww, dw] = (0, sw.useState)((() => Cw.get()));
      return (0, sw.useEffect)((() => (Cw.load(), dw(Cw.get()), Cw.subscribe((() => {
        dw(Cw.get())
      })))), []), ww
    }
    const bw = (0, sw.createContext)(null);

    function mw() {
      const ww = (0, sw.useContext)(bw),
        {
          gameState: dw
        } = (0, Ww.o)(["gameState"]),
        {
          hasRecord: xw
        } = Sw();
      return null !== ww && void 0 !== ww ? ww : "inGame" === dw && xw
    }
  },
  45096: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw,
      k: () => ow
    });
    const sw = 5e3;
    let Kw = null;

    function ow(ww) {
      Kw = {
        key: ww,
        atMs: performance.now()
      }
    }

    function vw() {
      return Kw && performance.now() - Kw.atMs < sw ? Kw.key : null
    }

    function Ow() {
      Kw = null
    }
  },
  45087: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => ow
    });
    var sw = xw(5183);

    function Kw(ww, dw) {
      let xw = 0;
      for (const ow in ww.unlocks) {
        var Kw;
        (null === (Kw = (0, sw.k)(ow)) || void 0 === Kw ? void 0 : Kw.scope) === dw && xw++
      }
      return xw
    }

    function ow(ww) {
      const {
        creatorSet: dw
      } = ww, xw = [];
      if (dw) {
        const {
          scope: ow,
          name: vw
        } = dw.game, Ow = dw.achievements.map((dw => {
          const xw = (0, sw.e)(ow, dw.id),
            Kw = Object.hasOwn(ww.unlocks, xw) ? ww.unlocks[xw] : null,
            vw = Object.hasOwn(ww.counters, xw) ? ww.counters[xw] : 0;
          return {
            key: xw,
            scope: ow,
            id: dw.id,
            title: dw.title,
            description: dw.description,
            unlockedAt: Kw,
            progress: null === Kw && void 0 !== dw.target ? {
              value: Math.min(vw, dw.target),
              target: dw.target
            } : null
          }
        }));
        xw.push({
          scope: ow,
          name: vw,
          current: !0,
          unlocked: Kw(ww, ow),
          total: Ow.length,
          achievements: [...Ow.filter((ww => null !== ww.unlockedAt)), ...Ow.filter((ww => null === ww.unlockedAt))]
        })
      }
      for (const sw of ww.creatorGames) sw.scope !== (null === dw || void 0 === dw ? void 0 : dw.game.scope) && xw.push({
        scope: sw.scope,
        name: sw.name,
        current: !1,
        unlocked: Kw(ww, sw.scope),
        total: null,
        achievements: []
      });
      return xw
    }

    function vw(ww, dw) {
      const xw = (0, sw.k)(dw);
      if (!xw || !(0, sw.g)(xw.scope)) return null;
      const [Kw] = ow(ww), vw = null !== Kw && void 0 !== Kw && Kw.current && Kw.scope === xw.scope ? Kw.achievements.find((ww => ww.key === dw)) : void 0;
      return vw ? {
        ...vw,
        gameName: Kw.name
      } : null
    }
  },
  40047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = 10
  },
  44982: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);