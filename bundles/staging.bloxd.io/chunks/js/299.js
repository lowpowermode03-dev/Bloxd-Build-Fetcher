export const id = 299;
export const ids = [296, 299];
export const modules = {
  45009: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th,
      i: () => Th
    });
    Bh(44905);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1546),
      Zh = Bh(42527),
      Rh = Bh(44902),
      nh = Bh(42561),
      oh = Bh(45012),
      Wh = Bh(1364);

    function Th() {
      const {
        t: hh
      } = (0, Oh.D)();
      return (0, Wh.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: hh("achievements:unverifiedHint"),
        children: hh("achievements:unverified")
      })
    }

    function Hh(hh) {
      let {
        snapshot: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Oh.D)(), Vh = xh.code, vh = (0, oh.f)(bh);
      return (0, Wh.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Wh.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === vh.length ? Bh("achievements:creatorGamesEmpty") : Bh((0, nh.O)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), vh.map((hh => (0, Wh.jsxs)("section", {
          className: kh()("AchievementCreatorGame", {
            Current: hh.current
          }),
          children: [(0, Wh.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Wh.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: hh.name
            }), (0, Wh.jsx)(Th, {}), (0, Wh.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === hh.total ? Bh("achievements:creatorUnlockedCount", {
                count: hh.unlocked.toLocaleString(Vh)
              }) : Bh("achievements:unlockedCount", {
                unlocked: hh.unlocked.toLocaleString(Vh),
                total: hh.total.toLocaleString(Vh)
              })
            })]
          }), hh.achievements.map((hh => (0, Wh.jsx)(fh, {
            view: hh
          }, hh.key)))]
        }, hh.scope)))]
      })
    }
    const th = (0, xh.memo)((function(hh) {
      let {
        snapshot: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)();
      return 0 === (0, oh.f)(bh).length ? null : (0, Wh.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Wh.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Bh("achievements:creatorGames")
        }), (0, Wh.jsx)(Hh, {
          snapshot: bh
        })]
      })
    }));

    function fh(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Oh.D)(), Vh = null === bh.unlockedAt;
      return (0, Wh.jsxs)(vh.c, {
        level: 2,
        surface: Vh ? "panel" : "card",
        className: kh()("AchievementRow", {
          Locked: Vh
        }),
        children: [(0, Wh.jsx)(Zh.e, {
          className: "AchievementRowIcon",
          scope: bh.scope,
          id: bh.id,
          locked: Vh
        }), (0, Wh.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Wh.jsx)("span", {
            className: "AchievementRowTitle",
            children: bh.title
          }), (0, Wh.jsx)("span", {
            className: "AchievementRowDescription",
            children: bh.description
          }), (0, Wh.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [bh.progress && (0, Wh.jsx)(Rh.e, {
              value: bh.progress.value,
              target: bh.progress.target
            }), null !== bh.unlockedAt && (0, Wh.jsx)("span", {
              children: Bh("achievements:unlockedOn", {
                date: (0, nh.b)(xh.code, bh.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44911: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      f: () => vh
    });
    var xh = Bh(5052),
      Vh = Bh(1467),
      kh = Bh(42561),
      Oh = Bh(1364);

    function vh(hh) {
      return `AchievementDifficulty-${hh}`
    }

    function Zh(hh) {
      let {
        difficulty: bh,
        labelShown: Bh = !0
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)(), Rh = xh.g.indexOf(bh) + 1;
      return (0, Oh.jsxs)("span", {
        className: `AchievementDifficultyPips ${vh(bh)}`,
        children: [(0, Oh.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: xh.g.map(((hh, bh) => (0, Oh.jsx)("span", {
            className: bh < Rh ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, hh)))
        }), (0, Oh.jsx)("span", {
          className: Bh ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, kh.j)(Zh, bh)
        })]
      })
    }
  },
  44902: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        value: bh,
        target: Bh,
        compact: xh = !1
      } = hh;
      const {
        t: vh,
        selectedLanguage: Zh
      } = (0, kh.D)(), Rh = vh("achievements:progress", {
        value: bh.toLocaleString(Zh.code),
        target: Bh.toLocaleString(Zh.code)
      });
      return (0, Oh.jsxs)("div", {
        className: Vh()("AchievementProgress", {
          Compact: xh
        }),
        children: [(0, Oh.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Bh,
          "aria-valuenow": bh,
          "aria-valuetext": Rh,
          children: (0, Oh.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*bh/Bh)}%`
            }
          })
        }), (0, Oh.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Rh
        })]
      })
    }
  },
  55228: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Gh
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(19),
      Oh = Bh(1334),
      vh = Bh(1342),
      Zh = Bh(44890),
      Rh = Bh(2150),
      nh = Bh(44892);

    function oh(hh) {
      switch (hh.kind) {
        case "unlock":
          return [hh.event.key];
        case "moreUnlocks":
          return hh.events.map((hh => hh.key));
        case "backfill":
          return hh.backfill.keys;
        case "claimed":
          return hh.claimed.keys
      }
    }

    function Wh(hh, bh) {
      return "moreUnlocks" === hh.kind && "moreUnlocks" === bh.kind ? {
        kind: "moreUnlocks",
        events: [...hh.events, ...bh.events]
      } : "claimed" === hh.kind && "claimed" === bh.kind ? {
        kind: "claimed",
        claimed: (0, nh.f)(hh.claimed, bh.claimed)
      } : null
    }
    var Th = Bh(2170),
      Hh = (Bh(42515), Bh(1326)),
      th = Bh.n(Hh),
      fh = Bh(119),
      Xh = Bh(5049),
      Kh = Bh(42542),
      mh = Bh(5052),
      wh = Bh(1467),
      lh = Bh(3079),
      Ch = Bh(3087),
      ih = Bh(44888),
      Yh = Bh(45023),
      Qh = Bh(45009),
      Lh = Bh(42527),
      ph = Bh(44911),
      dh = Bh(42561),
      Ih = Bh(45012),
      Jh = Bh(4707),
      Sh = Bh(1364);

    function ah(hh, bh) {
      var Bh;
      const xh = null !== (Bh = (0, fh.c)(bh.companions, hh)) && void 0 !== Bh ? Bh : null,
        Vh = (0, Ih.e)(bh, hh);
      if (Vh) {
        const {
          scope: bh,
          id: Bh,
          title: kh,
          description: Oh,
          gameName: vh
        } = Vh;
        return {
          key: hh,
          scope: bh,
          id: Bh,
          title: kh,
          description: Oh,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: vh,
          companion: xh
        }
      }
      const kh = (0, Xh.q)(hh),
        Oh = Kh.e.getDefinition(hh);
      return kh && Oh ? {
        key: hh,
        scope: kh.scope,
        id: kh.name,
        title: Oh.title,
        description: Oh.description,
        difficulty: (0, mh.R)(Oh),
        claimXp: (0, mh.mb)(Oh),
        reward: Kh.e.getReward(hh),
        creatorGameName: null,
        companion: xh
      } : (console.warn(`No achievement ${hh} to announce`), null)
    }

    function Nh(hh) {
      return hh.reduce(((hh, bh) => mh.g.indexOf(bh.difficulty) > mh.g.indexOf(hh.difficulty) ? bh : hh))
    }

    function gh(hh) {
      return hh.filter((hh => null !== hh && "" !== hh)).join(" \xb7 ")
    }

    function Fh(hh, bh, Bh, xh, Vh, kh) {
      const Oh = xh.length.toLocaleString(bh);
      if ("claimed" === Bh.kind) {
        const Vh = gh((0, dh.L)(hh, bh, Bh.claimed.xp, Bh.claimed.rewards)),
          kh = "" === Vh ? null : Vh;
        return 1 === xh.length ? {
          name: xh[0].title,
          happened: hh("achievements:toastClaimedOne"),
          gains: kh,
          description: null
        } : {
          name: hh("achievements:toastClaimedMany", {
            count: Oh
          }),
          happened: null,
          gains: kh,
          description: null
        }
      }
      const vh = function(hh, bh, Bh, xh) {
          const Vh = Bh.filter((hh => xh.unclaimed.includes(hh.key)));
          let kh = 0;
          for (const Rh of Vh) kh += Rh.claimXp;
          const Oh = hh => xh.rewardScopes.includes(hh.scope),
            [vh] = Vh;
          if (1 === Vh.length && vh.reward && !Oh(vh)) return (0, dh.F)(hh, bh, kh, [vh.reward], vh.scope);
          const Zh = (0, nh.i)(Vh.map((hh => Oh(hh) ? hh.reward : null)));
          return (0, dh.F)(hh, bh, kh, Zh, null)
        }(hh, bh, xh, Vh),
        Zh = kh && null !== vh ? hh("achievements:toastToClaim", {
          what: vh
        }) : vh;
      if ("backfill" === Bh.kind) return {
        name: (0, dh.A)(hh, bh, Bh.backfill.scope, Bh.backfill.keys),
        happened: null,
        gains: Zh,
        description: null
      };
      if ("unlock" === Bh.kind || 1 === xh.length) {
        const [bh] = xh;
        if (null !== bh.creatorGameName) return {
          name: bh.title,
          happened: (0, Sh.jsxs)(Sh.Fragment, {
            children: [(0, Sh.jsx)(Qh.i, {}), gh([hh("achievements:toastCreator"), bh.creatorGameName])]
          }),
          gains: null,
          description: bh.description
        };
        const Bh = null === bh.companion ? hh("achievements:toastUnlocked") : hh("achievements:toastUnlockedWith", {
          name: bh.companion
        });
        return {
          name: bh.title,
          happened: (0, Sh.jsxs)(Sh.Fragment, {
            children: [(0, Sh.jsx)(ph.b, {
              difficulty: bh.difficulty,
              labelShown: !1
            }), Bh]
          }),
          gains: Zh,
          description: `${(0,dh.t)(hh,bh.scope)} \xb7 ${bh.description}`
        }
      }
      return {
        name: hh("achievements:toastMoreUnlocked", {
          count: Oh
        }),
        happened: null,
        gains: Zh,
        description: null
      }
    }

    function sh(hh, bh) {
      return "claimed" !== hh.kind && oh(hh).some((hh => bh.claimable.includes(hh)))
    }

    function qh(hh) {
      const bh = function(hh, bh) {
        const Bh = oh(hh).flatMap((hh => {
          var Bh;
          return bh.claimable.includes(hh) && null !== (Bh = ah(hh, bh)) && void 0 !== Bh ? Bh : []
        }));
        return Bh.length > 0 ? Nh(Bh).key : null
      }(hh, Zh.achievementClientState.getSnapshot());
      null !== bh && (0, Yh.h)(bh), Oh.f.openPageOver(Vh.H)
    }
    var zh = Bh(1384),
      ch = Bh(1114),
      Dh = Bh(5034);
    (0, Th.m)({
      View: function(hh) {
        let {
          toastKey: bh,
          card: Bh,
          showKeys: Vh,
          hide: kh
        } = hh;
        const {
          t: Oh,
          selectedLanguage: vh
        } = (0, wh.D)(), Zh = (0, ih.d)(), nh = sh(Bh, Zh);
        (0, xh.useEffect)((() => {
          Vh && nh && Rh.f.noteActionShown(bh, Ch.N)
        }), [bh, Bh, Vh, nh]);
        const Wh = oh(Bh).flatMap((hh => {
          var bh;
          return null !== (bh = ah(hh, Zh)) && void 0 !== bh ? bh : []
        }));
        if (0 === Wh.length) return null;
        const Th = Nh(Wh),
          {
            name: Hh,
            happened: fh,
            gains: Xh,
            description: Kh
          } = Fh(Oh, vh.code, Bh, Wh, Zh, nh);
        return (0, Sh.jsxs)(Jh.c, {
          className: th()("NotificationToastNamed AchievementNotificationToast", (0, ph.f)(Th.difficulty)),
          children: [(0, Sh.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Sh.jsx)(Lh.e, {
              className: "AchievementNotificationToastIcon",
              scope: Th.scope,
              id: Th.id,
              locked: !1
            })
          }), (0, Sh.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Kh && void 0 !== Kh ? Kh : void 0,
            children: [(0, Sh.jsx)("div", {
              className: "NotificationToastName",
              children: Hh
            }), [{
              line: fh,
              phoneHidden: !1
            }, {
              line: Xh,
              phoneHidden: null !== fh
            }].map(((hh, bh) => {
              let {
                line: Bh,
                phoneHidden: xh
              } = hh;
              return Bh && (0, Sh.jsx)("div", {
                className: th()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: xh
                }),
                children: (0, Sh.jsx)("span", {
                  children: Bh
                })
              }, bh)
            }))]
          }), (0, Sh.jsx)(lh.e, {
            action: nh ? {
              label: Oh("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                qh(Bh), kh()
              }
            } : null,
            showKeys: Vh,
            hide: kh
          })]
        })
      },
      isClaimable: hh => sh(hh, Zh.achievementClientState.getSnapshot()),
      show: qh
    });
    const jh = 5e3,
      eh = new class {
        constructor(hh) {
          this.options = hh, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.zH = [], this.isFeedScheduled = !1
        }
        attach(hh) {
          var bh = this;
          const Bh = [hh.onUnlock((hh => {
              this.push(hh)
            })), hh.onBackfill((hh => {
              this.pushBackfill(hh)
            })), hh.onClaimed((hh => {
              this.pushClaimed(hh)
            })), hh.subscribe((() => {
              !0 === hh.getSnapshot().hidden && this.clear()
            })), Rh.f.addListener((() => {
              this.scheduleFeed()
            }))],
            xh = this.zH.splice(0);
          if (!0 !== hh.getSnapshot().hidden)
            for (const Vh of xh) this.announceAgain(Vh);
          return function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const bh of Bh) bh();
            const xh = [...bh.waiting, ...bh.pending.map((hh => ({
              kind: "unlock",
              event: hh
            })))];
            bh.clear(), bh.zH = hh ? xh : []
          }
        }
        setHeld(hh) {
          this.isHeld = hh, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((hh => "claimed" === hh.kind)), Rh.f.hideAchievements((hh => "claimed" !== hh.kind))
        }
        push(hh) {
          this.pending.push(hh), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(hh) {
          !this.options.isAchievementsMenuOpen() && hh.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: hh
          })
        }
        pushClaimed(hh) {
          hh.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: hh
          })
        }
        announceAgain(hh) {
          switch (hh.kind) {
            case "unlock":
              this.push(hh.event);
              break;
            case "moreUnlocks":
              for (const bh of hh.events) this.push(bh);
              break;
            case "backfill":
              this.pushBackfill(hh.backfill);
              break;
            case "claimed":
              this.pushClaimed(hh.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Rh.f.hideAchievements((() => !0))
        }
        flush() {
          const hh = this.pending.filter((hh => {
            var bh, Bh, xh;
            return this.options.isAnnounceable(hh.key) && (null === (bh = null === (Bh = (xh = this.options).announcesUnlock) || void 0 === Bh ? void 0 : Bh.call(xh, hh.key)) || void 0 === bh || bh)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const bh of hh) {
              const hh = this.getCards(),
                Bh = hh.filter((hh => "unlock" === hh.kind)).length < 3 && !hh.some((hh => "moreUnlocks" === hh.kind));
              this.enqueue(Bh ? {
                kind: "unlock",
                event: bh
              } : {
                kind: "moreUnlocks",
                events: [bh]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return Rh.f.getToasts().flatMap((hh => "achievement" === hh.kind ? [hh.card] : []))
        }
        enqueue(hh) {
          for (const [bh, Bh] of this.waiting.entries()) {
            const xh = Wh(Bh, hh);
            if (xh) return void(this.waiting[bh] = xh)
          }
          this.waiting.push(hh), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((hh => !!oh(hh).some(this.options.isAnnounceable) && !Rh.f.joinAchievement((bh => Wh(bh, hh))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && Rh.f.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [hh, ...bh] = this.waiting;
              this.waiting = bh, Rh.f.showAchievement("moreUnlocks" === hh.kind && 1 === hh.events.length ? {
                kind: "unlock",
                event: hh.events[0]
              } : hh)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, vh.l)(Oh.f.stack(), Vh.H),
        isAnnounceable: hh => null !== ah(hh, Zh.achievementClientState.getSnapshot()),
        announcesUnlock: Dh.f,
        getShownLimit: () => kh.d.get("isTouchScreen") ? 2 : 3
      });

    function Gh() {
      const {
        loadingOverlayVisible: hh,
        menuStack: bh,
        deathScreenShown: Bh
      } = (0, kh.m)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), Oh = function(hh) {
        const bh = (0, ch.k)(zh.s) && hh,
          [Bh, Vh] = (0, xh.useState)(!1);
        return (0, xh.useEffect)((() => {
          if (!bh) return void Vh(!1);
          const hh = setTimeout((() => {
            Vh(!0)
          }), jh);
          return () => {
            clearTimeout(hh)
          }
        }), [bh]), bh && !Bh
      }(Bh), Rh = (0, vh.l)(bh, Vh.H);
      (0, xh.useEffect)((() => {
        eh.setHeld(hh || Rh || Oh)
      }), [hh, Rh, Oh]);
      const nh = (0, xh.useRef)(Oh);
      return nh.current = Oh, (0, xh.useEffect)((() => {
        const hh = eh.attach(Zh.achievementClientState);
        return () => {
          hh(nh.current)
        }
      }), []), (0, xh.useEffect)((() => {
        Rh && eh.achievementsMenuOpened()
      }), [Rh]), null
    }
  },
  44888: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      d: () => Rh,
      g: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(44890);

    function kh(hh) {
      let {
        achRarities: bh
      } = hh;
      return new Map(Object.entries(bh).map((hh => {
        let [bh, {
          achPercent: Bh,
          achTier: xh
        }] = hh;
        return [bh, {
          percent: Bh,
          tier: xh
        }]
      })))
    }
    var Oh = Bh(1965),
      vh = Bh(1391),
      Zh = Bh(19);

    function Rh() {
      const [hh, bh] = (0, xh.useState)((() => Vh.achievementClientState.getSnapshot()));
      return (0, xh.useEffect)((() => (bh(Vh.achievementClientState.getSnapshot()), Vh.achievementClientState.subscribe((() => {
        bh(Vh.achievementClientState.getSnapshot())
      })))), []), hh
    }
    const nh = new class {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = hh, this.now = bh, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      load() {
        const hh = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && hh - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = hh, this.fetchRarities().then((hh => {
          this.mocked || this.set(kh(hh))
        }), (hh => {
          console.error("Failed to load achievement rarities", hh)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(hh) {
        this.mocked = !0, this.set(kh(hh))
      }
      set(hh) {
        this.rarities = hh;
        for (const bh of this.listeners) bh()
      }
    }((async () => Oh.c.makeSocialApiRequest("/social/get-achievement-rarity", await vh.userContextManager.getCurrentUserContext())));

    function oh() {
      const [hh, bh] = (0, xh.useState)((() => nh.get()));
      return (0, xh.useEffect)((() => (nh.load(), bh(nh.get()), nh.subscribe((() => {
        bh(nh.get())
      })))), []), hh
    }
    const Wh = (0, xh.createContext)(null);

    function Th() {
      const hh = (0, xh.useContext)(Wh),
        {
          gameState: bh
        } = (0, Zh.m)(["gameState"]),
        {
          hasRecord: Bh
        } = Rh();
      return null !== hh && void 0 !== hh ? hh : "inGame" === bh && Bh
    }
  },
  45023: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      g: () => Oh,
      h: () => kh
    });
    const xh = 5e3;
    let Vh = null;

    function kh(hh) {
      Vh = {
        key: hh,
        atMs: performance.now()
      }
    }

    function Oh() {
      return Vh && performance.now() - Vh.atMs < xh ? Vh.key : null
    }

    function vh() {
      Vh = null
    }
  },
  45012: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      f: () => kh
    });
    var xh = Bh(5049);

    function Vh(hh, bh) {
      let Bh = 0;
      for (const kh in hh.unlocks) {
        var Vh;
        (null === (Vh = (0, xh.q)(kh)) || void 0 === Vh ? void 0 : Vh.scope) === bh && Bh++
      }
      return Bh
    }

    function kh(hh) {
      const {
        creatorSet: bh
      } = hh, Bh = [];
      if (bh) {
        const {
          scope: kh,
          name: Oh
        } = bh.game, vh = bh.achievements.map((bh => {
          const Bh = (0, xh.i)(kh, bh.id),
            Vh = Object.hasOwn(hh.unlocks, Bh) ? hh.unlocks[Bh] : null,
            Oh = Object.hasOwn(hh.counters, Bh) ? hh.counters[Bh] : 0;
          return {
            key: Bh,
            scope: kh,
            id: bh.id,
            title: bh.title,
            description: bh.description,
            unlockedAt: Vh,
            progress: null === Vh && void 0 !== bh.target ? {
              value: Math.min(Oh, bh.target),
              target: bh.target
            } : null
          }
        }));
        Bh.push({
          scope: kh,
          name: Oh,
          current: !0,
          unlocked: Vh(hh, kh),
          total: vh.length,
          achievements: [...vh.filter((hh => null !== hh.unlockedAt)), ...vh.filter((hh => null === hh.unlockedAt))]
        })
      }
      for (const xh of hh.creatorGames) xh.scope !== (null === bh || void 0 === bh ? void 0 : bh.game.scope) && Bh.push({
        scope: xh.scope,
        name: xh.name,
        current: !1,
        unlocked: Vh(hh, xh.scope),
        total: null,
        achievements: []
      });
      return Bh
    }

    function Oh(hh, bh) {
      const Bh = (0, xh.q)(bh);
      if (!Bh || !(0, xh.m)(Bh.scope)) return null;
      const [Vh] = kh(hh), Oh = null !== Vh && void 0 !== Vh && Vh.current && Vh.scope === Bh.scope ? Vh.achievements.find((hh => hh.key === bh)) : void 0;
      return Oh ? {
        ...Oh,
        gameName: Vh.name
      } : null
    }
  },
  39936: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = 10
  },
  44905: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);