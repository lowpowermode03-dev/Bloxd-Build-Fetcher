export const id = 296;
export const ids = [293, 296];
export const modules = {
  44540: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      d: () => nk
    });
    Gk(44441);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1500),
      Jk = Gk(41908),
      dk = Gk(44436),
      Zk = Gk(41939),
      jk = Gk(44543),
      Mk = Gk(1322);

    function nk() {
      const {
        t: kk
      } = (0, xk.F)();
      return (0, Mk.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: kk("achievements:unverifiedHint"),
        children: kk("achievements:unverified")
      })
    }

    function ek(kk) {
      let {
        snapshot: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, xk.F)(), hk = Qk.code, Hk = (0, jk.d)(mk);
      return (0, Mk.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Mk.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Hk.length ? Gk("achievements:creatorGamesEmpty") : Gk((0, Zk.R)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Hk.map((kk => (0, Mk.jsxs)("section", {
          className: ck()("AchievementCreatorGame", {
            Current: kk.current
          }),
          children: [(0, Mk.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Mk.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: kk.name
            }), (0, Mk.jsx)(nk, {}), (0, Mk.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === kk.total ? Gk("achievements:creatorUnlockedCount", {
                count: kk.unlocked.toLocaleString(hk)
              }) : Gk("achievements:unlockedCount", {
                unlocked: kk.unlocked.toLocaleString(hk),
                total: kk.total.toLocaleString(hk)
              })
            })]
          }), kk.achievements.map((kk => (0, Mk.jsx)(Uk, {
            view: kk
          }, kk.key)))]
        }, kk.scope)))]
      })
    }
    const Xk = (0, Qk.memo)((function(kk) {
      let {
        snapshot: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return 0 === (0, jk.d)(mk).length ? null : (0, Mk.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Mk.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Gk("achievements:creatorGames")
        }), (0, Mk.jsx)(ek, {
          snapshot: mk
        })]
      })
    }));

    function Uk(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, xk.F)(), hk = null === mk.unlockedAt;
      return (0, Mk.jsxs)(Hk.c, {
        level: 2,
        surface: hk ? "panel" : "card",
        className: ck()("AchievementRow", {
          Locked: hk
        }),
        children: [(0, Mk.jsx)(Jk.e, {
          className: "AchievementRowIcon",
          scope: mk.scope,
          id: mk.id,
          locked: hk
        }), (0, Mk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Mk.jsx)("span", {
            className: "AchievementRowTitle",
            children: mk.title
          }), (0, Mk.jsx)("span", {
            className: "AchievementRowDescription",
            children: mk.description
          }), (0, Mk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [mk.progress && (0, Mk.jsx)(dk.d, {
              value: mk.progress.value,
              target: mk.progress.target
            }), null !== mk.unlockedAt && (0, Mk.jsx)("span", {
              children: Gk("achievements:unlockedOn", {
                date: (0, Zk.e)(Qk.code, mk.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44447: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      c: () => Hk
    });
    var Qk = Gk(4458),
      hk = Gk(1424),
      ck = Gk(41939),
      xk = Gk(1322);

    function Hk(kk) {
      return `AchievementDifficulty-${kk}`
    }

    function Jk(kk) {
      let {
        difficulty: mk,
        labelShown: Gk = !0
      } = kk;
      const {
        t: Jk
      } = (0, hk.F)(), dk = Qk.c.indexOf(mk) + 1;
      return (0, xk.jsxs)("span", {
        className: `AchievementDifficultyPips ${Hk(mk)}`,
        children: [(0, xk.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Qk.c.map(((kk, mk) => (0, xk.jsx)("span", {
            className: mk < dk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, kk)))
        }), (0, xk.jsx)("span", {
          className: Gk ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ck.m)(Jk, mk)
        })]
      })
    }
  },
  44436: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        value: mk,
        target: Gk,
        compact: Qk = !1
      } = kk;
      const {
        t: Hk,
        selectedLanguage: Jk
      } = (0, ck.F)(), dk = Hk("achievements:progress", {
        value: mk.toLocaleString(Jk.code),
        target: Gk.toLocaleString(Jk.code)
      });
      return (0, xk.jsxs)("div", {
        className: hk()("AchievementProgress", {
          Compact: Qk
        }),
        children: [(0, xk.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Gk,
          "aria-valuenow": mk,
          "aria-valuetext": dk,
          children: (0, xk.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*mk/Gk)}%`
            }
          })
        }), (0, xk.jsx)("span", {
          className: "AchievementProgressLabel",
          children: dk
        })]
      })
    }
  },
  54564: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Bk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(19),
      xk = Gk(1298),
      Hk = Gk(1307),
      Jk = Gk(44422),
      dk = Gk(2132),
      Zk = Gk(44426);

    function jk(kk) {
      switch (kk.kind) {
        case "unlock":
          return [kk.event.key];
        case "moreUnlocks":
          return kk.events.map((kk => kk.key));
        case "backfill":
          return kk.backfill.keys;
        case "claimed":
          return kk.claimed.keys
      }
    }

    function Mk(kk, mk) {
      return "moreUnlocks" === kk.kind && "moreUnlocks" === mk.kind ? {
        kind: "moreUnlocks",
        events: [...kk.events, ...mk.events]
      } : "claimed" === kk.kind && "claimed" === mk.kind ? {
        kind: "claimed",
        claimed: (0, Zk.g)(kk.claimed, mk.claimed)
      } : null
    }
    var nk = Gk(2148),
      ek = (Gk(41897), Gk(1291)),
      Xk = Gk.n(ek),
      Uk = Gk(151),
      gk = Gk(4454),
      lk = Gk(41925),
      pk = Gk(4458),
      qk = Gk(1424),
      Ck = Gk(3038),
      Rk = Gk(3041),
      Pk = Gk(44413),
      Lk = Gk(44551),
      ik = Gk(44540),
      Ik = Gk(41908),
      Tk = Gk(44447),
      vk = Gk(41939),
      Sk = Gk(44543),
      uk = Gk(3990),
      Dk = Gk(1322);

    function ak(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = (0, Uk.e)(mk.companions, kk)) && void 0 !== Gk ? Gk : null,
        hk = (0, Sk.c)(mk, kk);
      if (hk) {
        const {
          scope: mk,
          id: Gk,
          title: ck,
          description: xk,
          gameName: Hk
        } = hk;
        return {
          key: kk,
          scope: mk,
          id: Gk,
          title: ck,
          description: xk,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Hk,
          companion: Qk
        }
      }
      const ck = (0, gk.j)(kk),
        xk = lk.d.getDefinition(kk);
      return ck && xk ? {
        key: kk,
        scope: ck.scope,
        id: ck.name,
        title: xk.title,
        description: xk.description,
        difficulty: (0, pk.I)(xk),
        claimXp: (0, pk.Y)(xk),
        reward: lk.d.getReward(kk),
        creatorGameName: null,
        companion: Qk
      } : (console.warn(`No achievement ${kk} to announce`), null)
    }

    function wk(kk) {
      return kk.reduce(((kk, mk) => pk.c.indexOf(mk.difficulty) > pk.c.indexOf(kk.difficulty) ? mk : kk))
    }

    function Ek(kk) {
      return kk.filter((kk => null !== kk && "" !== kk)).join(" \xb7 ")
    }

    function Yk(kk, mk, Gk, Qk, hk, ck) {
      const xk = Qk.length.toLocaleString(mk);
      if ("claimed" === Gk.kind) {
        const hk = Ek((0, vk.M)(kk, mk, Gk.claimed.xp, Gk.claimed.rewards)),
          ck = "" === hk ? null : hk;
        return 1 === Qk.length ? {
          name: Qk[0].title,
          happened: kk("achievements:toastClaimedOne"),
          gains: ck,
          description: null
        } : {
          name: kk("achievements:toastClaimedMany", {
            count: xk
          }),
          happened: null,
          gains: ck,
          description: null
        }
      }
      const Hk = function(kk, mk, Gk, Qk) {
          const hk = Gk.filter((kk => Qk.unclaimed.includes(kk.key)));
          let ck = 0;
          for (const dk of hk) ck += dk.claimXp;
          const xk = kk => Qk.rewardScopes.includes(kk.scope),
            [Hk] = hk;
          if (1 === hk.length && Hk.reward && !xk(Hk)) return (0, vk.F)(kk, mk, ck, [Hk.reward], Hk.scope);
          const Jk = (0, Zk.h)(hk.map((kk => xk(kk) ? kk.reward : null)));
          return (0, vk.F)(kk, mk, ck, Jk, null)
        }(kk, mk, Qk, hk),
        Jk = ck && null !== Hk ? kk("achievements:toastToClaim", {
          what: Hk
        }) : Hk;
      if ("backfill" === Gk.kind) return {
        name: (0, vk.A)(kk, mk, Gk.backfill.scope, Gk.backfill.keys),
        happened: null,
        gains: Jk,
        description: null
      };
      if ("unlock" === Gk.kind || 1 === Qk.length) {
        const [mk] = Qk;
        if (null !== mk.creatorGameName) return {
          name: mk.title,
          happened: (0, Dk.jsxs)(Dk.Fragment, {
            children: [(0, Dk.jsx)(ik.d, {}), Ek([kk("achievements:toastCreator"), mk.creatorGameName])]
          }),
          gains: null,
          description: mk.description
        };
        const Gk = null === mk.companion ? kk("achievements:toastUnlocked") : kk("achievements:toastUnlockedWith", {
          name: mk.companion
        });
        return {
          name: mk.title,
          happened: (0, Dk.jsxs)(Dk.Fragment, {
            children: [(0, Dk.jsx)(Tk.b, {
              difficulty: mk.difficulty,
              labelShown: !1
            }), Gk]
          }),
          gains: Jk,
          description: `${(0,vk.s)(kk,mk.scope)} \xb7 ${mk.description}`
        }
      }
      return {
        name: kk("achievements:toastMoreUnlocked", {
          count: xk
        }),
        happened: null,
        gains: Jk,
        description: null
      }
    }

    function Ok(kk, mk) {
      return "claimed" !== kk.kind && jk(kk).some((kk => mk.claimable.includes(kk)))
    }

    function Kk(kk) {
      const mk = function(kk, mk) {
        const Gk = jk(kk).flatMap((kk => {
          var Gk;
          return mk.claimable.includes(kk) && null !== (Gk = ak(kk, mk)) && void 0 !== Gk ? Gk : []
        }));
        return Gk.length > 0 ? wk(Gk).key : null
      }(kk, Jk.achievementClientState.getSnapshot());
      null !== mk && (0, Lk.m)(mk), xk.f.openPageOver(hk.A)
    }
    var bk = Gk(4447);
    (0, nk.i)({
      View: function(kk) {
        let {
          toastKey: mk,
          card: Gk,
          showKeys: hk,
          hide: ck
        } = kk;
        const {
          t: xk,
          selectedLanguage: Hk
        } = (0, qk.F)(), Jk = (0, Pk.d)(), Zk = Ok(Gk, Jk);
        (0, Qk.useEffect)((() => {
          hk && Zk && dk.i.noteActionShown(mk, Rk.E)
        }), [mk, Gk, hk, Zk]);
        const Mk = jk(Gk).flatMap((kk => {
          var mk;
          return null !== (mk = ak(kk, Jk)) && void 0 !== mk ? mk : []
        }));
        if (0 === Mk.length) return null;
        const nk = wk(Mk),
          {
            name: ek,
            happened: Uk,
            gains: gk,
            description: lk
          } = Yk(xk, Hk.code, Gk, Mk, Jk, Zk);
        return (0, Dk.jsxs)(uk.c, {
          className: Xk()("NotificationToastNamed AchievementNotificationToast", (0, Tk.c)(nk.difficulty)),
          children: [(0, Dk.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Dk.jsx)(Ik.e, {
              className: "AchievementNotificationToastIcon",
              scope: nk.scope,
              id: nk.id,
              locked: !1
            })
          }), (0, Dk.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== lk && void 0 !== lk ? lk : void 0,
            children: [(0, Dk.jsx)("div", {
              className: "NotificationToastName",
              children: ek
            }), [{
              line: Uk,
              phoneHidden: !1
            }, {
              line: gk,
              phoneHidden: null !== Uk
            }].map(((kk, mk) => {
              let {
                line: Gk,
                phoneHidden: Qk
              } = kk;
              return Gk && (0, Dk.jsx)("div", {
                className: Xk()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: Qk
                }),
                children: (0, Dk.jsx)("span", {
                  children: Gk
                })
              }, mk)
            }))]
          }), (0, Dk.jsx)(Ck.d, {
            action: Zk ? {
              label: xk("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Kk(Gk), ck()
              }
            } : null,
            showKeys: hk,
            hide: ck
          })]
        })
      },
      isClaimable: kk => Ok(kk, Jk.achievementClientState.getSnapshot()),
      show: Kk
    });
    const tk = new class {
      constructor(kk) {
        this.options = kk, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(kk) {
        const mk = [kk.onUnlock((kk => {
          this.push(kk)
        })), kk.onBackfill((kk => {
          this.pushBackfill(kk)
        })), kk.onClaimed((kk => {
          this.pushClaimed(kk)
        })), kk.subscribe((() => {
          !0 === kk.getSnapshot().hidden && this.clear()
        })), dk.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const kk of mk) kk();
          this.clear()
        }
      }
      setHeld(kk) {
        this.isHeld = kk, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((kk => "claimed" === kk.kind)), dk.i.hideAchievements((kk => "claimed" !== kk.kind))
      }
      push(kk) {
        this.pending.push(kk), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(kk) {
        !this.options.isAchievementsMenuOpen() && kk.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: kk
        })
      }
      pushClaimed(kk) {
        kk.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: kk
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], dk.i.hideAchievements((() => !0))
      }
      flush() {
        const kk = this.pending.filter((kk => {
          var mk, Gk, Qk;
          return this.options.isAnnounceable(kk.key) && (null === (mk = null === (Gk = (Qk = this.options).announcesUnlock) || void 0 === Gk ? void 0 : Gk.call(Qk, kk.key)) || void 0 === mk || mk)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const mk of kk) {
            const kk = this.getCards(),
              Gk = kk.filter((kk => "unlock" === kk.kind)).length < 3 && !kk.some((kk => "moreUnlocks" === kk.kind));
            this.enqueue(Gk ? {
              kind: "unlock",
              event: mk
            } : {
              kind: "moreUnlocks",
              events: [mk]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return dk.i.getToasts().flatMap((kk => "achievement" === kk.kind ? [kk.card] : []))
      }
      enqueue(kk) {
        for (const [mk, Gk] of this.waiting.entries()) {
          const Qk = Mk(Gk, kk);
          if (Qk) return void(this.waiting[mk] = Qk)
        }
        this.waiting.push(kk), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((kk => !dk.i.joinAchievement((mk => Mk(mk, kk))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && dk.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [kk, ...mk] = this.waiting;
            this.waiting = mk, dk.i.showAchievement("moreUnlocks" === kk.kind && 1 === kk.events.length ? {
              kind: "unlock",
              event: kk.events[0]
            } : kk)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, Hk.g)(xk.f.stack(), hk.A),
      isAnnounceable: kk => null !== ak(kk, Jk.achievementClientState.getSnapshot()),
      announcesUnlock: bk.f,
      getShownLimit: () => ck.b.get("isTouchScreen") ? 2 : 3
    });

    function Bk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: mk
      } = (0, ck.o)(["loadingOverlayVisible", "menuStack"]), Gk = (0, Hk.g)(mk, hk.A);
      return (0, Qk.useEffect)((() => {
        tk.setHeld(kk || Gk)
      }), [kk, Gk]), (0, Qk.useEffect)((() => tk.attach(Jk.achievementClientState)), []), (0, Qk.useEffect)((() => {
        Gk && tk.achievementsMenuOpened()
      }), [Gk]), null
    }
  },
  44413: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      d: () => dk,
      e: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(44422);

    function ck(kk) {
      let {
        achRarities: mk
      } = kk;
      return new Map(Object.entries(mk).map((kk => {
        let [mk, {
          achPercent: Gk,
          achTier: Qk
        }] = kk;
        return [mk, {
          percent: Gk,
          tier: Qk
        }]
      })))
    }
    var xk = Gk(1958),
      Hk = Gk(1362),
      Jk = Gk(19);

    function dk() {
      const [kk, mk] = (0, Qk.useState)((() => hk.achievementClientState.getSnapshot()));
      return (0, Qk.useEffect)((() => (mk(hk.achievementClientState.getSnapshot()), hk.achievementClientState.subscribe((() => {
        mk(hk.achievementClientState.getSnapshot())
      })))), []), kk
    }
    const Zk = new class {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = kk, this.now = mk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load() {
        const kk = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
          this.mocked || this.set(ck(kk))
        }), (kk => {
          console.error("Failed to load achievement rarities", kk)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(kk) {
        this.mocked = !0, this.set(ck(kk))
      }
      set(kk) {
        this.rarities = kk;
        for (const mk of this.listeners) mk()
      }
    }((async () => xk.b.makeSocialApiRequest("/social/get-achievement-rarity", await Hk.userContextManager.getCurrentUserContext())));

    function jk() {
      const [kk, mk] = (0, Qk.useState)((() => Zk.get()));
      return (0, Qk.useEffect)((() => (Zk.load(), mk(Zk.get()), Zk.subscribe((() => {
        mk(Zk.get())
      })))), []), kk
    }
    const Mk = (0, Qk.createContext)(null);

    function nk() {
      const kk = (0, Qk.useContext)(Mk),
        {
          gameState: mk
        } = (0, Jk.o)(["gameState"]),
        {
          hasRecord: Gk
        } = dk();
      return null !== kk && void 0 !== kk ? kk : "inGame" === mk && Gk
    }
  },
  44551: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      i: () => xk,
      m: () => ck
    });
    const Qk = 5e3;
    let hk = null;

    function ck(kk) {
      hk = {
        key: kk,
        atMs: performance.now()
      }
    }

    function xk() {
      return hk && performance.now() - hk.atMs < Qk ? hk.key : null
    }

    function Hk() {
      hk = null
    }
  },
  44543: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => ck
    });
    var Qk = Gk(4454);

    function hk(kk, mk) {
      let Gk = 0;
      for (const ck in kk.unlocks) {
        var hk;
        (null === (hk = (0, Qk.j)(ck)) || void 0 === hk ? void 0 : hk.scope) === mk && Gk++
      }
      return Gk
    }

    function ck(kk) {
      const {
        creatorSet: mk
      } = kk, Gk = [];
      if (mk) {
        const {
          scope: ck,
          name: xk
        } = mk.game, Hk = mk.achievements.map((mk => {
          const Gk = (0, Qk.g)(ck, mk.id),
            hk = Object.hasOwn(kk.unlocks, Gk) ? kk.unlocks[Gk] : null,
            xk = Object.hasOwn(kk.counters, Gk) ? kk.counters[Gk] : 0;
          return {
            key: Gk,
            scope: ck,
            id: mk.id,
            title: mk.title,
            description: mk.description,
            unlockedAt: hk,
            progress: null === hk && void 0 !== mk.target ? {
              value: Math.min(xk, mk.target),
              target: mk.target
            } : null
          }
        }));
        Gk.push({
          scope: ck,
          name: xk,
          current: !0,
          unlocked: hk(kk, ck),
          total: Hk.length,
          achievements: [...Hk.filter((kk => null !== kk.unlockedAt)), ...Hk.filter((kk => null === kk.unlockedAt))]
        })
      }
      for (const Qk of kk.creatorGames) Qk.scope !== (null === mk || void 0 === mk ? void 0 : mk.game.scope) && Gk.push({
        scope: Qk.scope,
        name: Qk.name,
        current: !1,
        unlocked: hk(kk, Qk.scope),
        total: null,
        achievements: []
      });
      return Gk
    }

    function xk(kk, mk) {
      const Gk = (0, Qk.j)(mk);
      if (!Gk || !(0, Qk.h)(Gk.scope)) return null;
      const [hk] = ck(kk), xk = null !== hk && void 0 !== hk && hk.current && hk.scope === Gk.scope ? hk.achievements.find((kk => kk.key === mk)) : void 0;
      return xk ? {
        ...xk,
        gameName: hk.name
      } : null
    }
  },
  39283: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 10
  },
  44441: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);