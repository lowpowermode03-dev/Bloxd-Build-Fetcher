export const id = 296;
export const ids = [293, 296];
export const modules = {
  44545: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      f: () => Ut
    });
    Bt(44453);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1540),
      Yt = Bt(42105),
      Dt = Bt(44447),
      dt = Bt(42139),
      xt = Bt(44547),
      nt = Bt(1338);

    function Ut() {
      const {
        t: tt
      } = (0, gt.B)();
      return (0, nt.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: tt("achievements:unverifiedHint"),
        children: tt("achievements:unverified")
      })
    }

    function Mt(tt) {
      let {
        snapshot: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, gt.B)(), St = kt.code, Lt = (0, xt.g)(rt);
      return (0, nt.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, nt.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Lt.length ? Bt("achievements:creatorGamesEmpty") : Bt((0, dt.U)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Lt.map((tt => (0, nt.jsxs)("section", {
          className: Nt()("AchievementCreatorGame", {
            Current: tt.current
          }),
          children: [(0, nt.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, nt.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: tt.name
            }), (0, nt.jsx)(Ut, {}), (0, nt.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === tt.total ? Bt("achievements:creatorUnlockedCount", {
                count: tt.unlocked.toLocaleString(St)
              }) : Bt("achievements:unlockedCount", {
                unlocked: tt.unlocked.toLocaleString(St),
                total: tt.total.toLocaleString(St)
              })
            })]
          }), tt.achievements.map((tt => (0, nt.jsx)(Wt, {
            view: tt
          }, tt.key)))]
        }, tt.scope)))]
      })
    }
    const it = (0, kt.memo)((function(tt) {
      let {
        snapshot: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)();
      return 0 === (0, xt.g)(rt).length ? null : (0, nt.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, nt.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Bt("achievements:creatorGames")
        }), (0, nt.jsx)(Mt, {
          snapshot: rt
        })]
      })
    }));

    function Wt(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, gt.B)(), St = null === rt.unlockedAt;
      return (0, nt.jsxs)(Lt.d, {
        level: 2,
        surface: St ? "panel" : "card",
        className: Nt()("AchievementRow", {
          Locked: St
        }),
        children: [(0, nt.jsx)(Yt.c, {
          className: "AchievementRowIcon",
          scope: rt.scope,
          id: rt.id,
          locked: St
        }), (0, nt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nt.jsx)("span", {
            className: "AchievementRowTitle",
            children: rt.title
          }), (0, nt.jsx)("span", {
            className: "AchievementRowDescription",
            children: rt.description
          }), (0, nt.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [rt.progress && (0, nt.jsx)(Dt.c, {
              value: rt.progress.value,
              target: rt.progress.target
            }), null !== rt.unlockedAt && (0, nt.jsx)("span", {
              children: Bt("achievements:unlockedOn", {
                date: (0, dt.c)(kt.code, rt.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44458: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      e: () => Lt
    });
    var kt = Bt(4610),
      St = Bt(1452),
      Nt = Bt(42139),
      gt = Bt(1338);

    function Lt(tt) {
      return `AchievementDifficulty-${tt}`
    }

    function Yt(tt) {
      let {
        difficulty: rt,
        labelShown: Bt = !0
      } = tt;
      const {
        t: Yt
      } = (0, St.B)(), Dt = kt.c.indexOf(rt) + 1;
      return (0, gt.jsxs)("span", {
        className: `AchievementDifficultyPips ${Lt(rt)}`,
        children: [(0, gt.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kt.c.map(((tt, rt) => (0, gt.jsx)("span", {
            className: rt < Dt ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, tt)))
        }), (0, gt.jsx)("span", {
          className: Bt ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Nt.m)(Yt, rt)
        })]
      })
    }
  },
  44447: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        value: rt,
        target: Bt,
        compact: kt = !1
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Yt
      } = (0, Nt.B)(), Dt = Lt("achievements:progress", {
        value: rt.toLocaleString(Yt.code),
        target: Bt.toLocaleString(Yt.code)
      });
      return (0, gt.jsxs)("div", {
        className: St()("AchievementProgress", {
          Compact: kt
        }),
        children: [(0, gt.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Bt,
          "aria-valuenow": rt,
          "aria-valuetext": Dt,
          children: (0, gt.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*rt/Bt)}%`
            }
          })
        }), (0, gt.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Dt
        })]
      })
    }
  },
  54569: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => ot
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(13),
      gt = Bt(1316),
      Lt = Bt(1326),
      Yt = Bt(44427),
      Dt = Bt(2153),
      dt = Bt(44436);

    function xt(tt) {
      switch (tt.kind) {
        case "unlock":
          return [tt.event.key];
        case "moreUnlocks":
          return tt.events.map((tt => tt.key));
        case "backfill":
          return tt.backfill.keys;
        case "claimed":
          return tt.claimed.keys
      }
    }

    function nt(tt, rt) {
      return "moreUnlocks" === tt.kind && "moreUnlocks" === rt.kind ? {
        kind: "moreUnlocks",
        events: [...tt.events, ...rt.events]
      } : "claimed" === tt.kind && "claimed" === rt.kind ? {
        kind: "claimed",
        claimed: (0, dt.g)(tt.claimed, rt.claimed)
      } : null
    }
    var Ut = Bt(2178),
      Mt = (Bt(42091), Bt(1313)),
      it = Bt.n(Mt),
      Wt = Bt(147),
      ft = Bt(4607),
      Kt = Bt(42123),
      Zt = Bt(4610),
      Xt = Bt(1452),
      Qt = Bt(3027),
      wt = Bt(3034),
      ht = Bt(44422),
      Ot = Bt(44561),
      jt = Bt(44545),
      Pt = Bt(42105),
      ct = Bt(44458),
      bt = Bt(42139),
      mt = Bt(44547),
      yt = Bt(3921),
      Ft = Bt(1338);

    function pt(tt, rt) {
      var Bt;
      const kt = null !== (Bt = (0, Wt.c)(rt.companions, tt)) && void 0 !== Bt ? Bt : null,
        St = (0, mt.e)(rt, tt);
      if (St) {
        const {
          scope: rt,
          id: Bt,
          title: Nt,
          description: gt,
          gameName: Lt
        } = St;
        return {
          key: tt,
          scope: rt,
          id: Bt,
          title: Nt,
          description: gt,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Lt,
          companion: kt
        }
      }
      const Nt = (0, ft.l)(tt),
        gt = Kt.d.getDefinition(tt);
      return Nt && gt ? {
        key: tt,
        scope: Nt.scope,
        id: Nt.name,
        title: gt.title,
        description: gt.description,
        difficulty: (0, Zt.E)(gt),
        claimXp: (0, Zt.Z)(gt),
        reward: Kt.d.getReward(tt),
        creatorGameName: null,
        companion: kt
      } : (console.warn(`No achievement ${tt} to announce`), null)
    }

    function st(tt) {
      return tt.reduce(((tt, rt) => Zt.c.indexOf(rt.difficulty) > Zt.c.indexOf(tt.difficulty) ? rt : tt))
    }

    function Ct(tt) {
      return tt.filter((tt => null !== tt && "" !== tt)).join(" \xb7 ")
    }

    function Vt(tt, rt, Bt, kt, St, Nt) {
      const gt = kt.length.toLocaleString(rt);
      if ("claimed" === Bt.kind) {
        const St = Ct((0, bt.P)(tt, rt, Bt.claimed.xp, Bt.claimed.rewards)),
          Nt = "" === St ? null : St;
        return 1 === kt.length ? {
          name: kt[0].title,
          happened: tt("achievements:toastClaimedOne"),
          gains: Nt,
          description: null
        } : {
          name: tt("achievements:toastClaimedMany", {
            count: gt
          }),
          happened: null,
          gains: Nt,
          description: null
        }
      }
      const Lt = function(tt, rt, Bt, kt) {
          const St = Bt.filter((tt => kt.unclaimed.includes(tt.key)));
          let Nt = 0;
          for (const Dt of St) Nt += Dt.claimXp;
          const gt = tt => kt.rewardScopes.includes(tt.scope),
            [Lt] = St;
          if (1 === St.length && Lt.reward && !gt(Lt)) return (0, bt.J)(tt, rt, Nt, [Lt.reward], Lt.scope);
          const Yt = (0, dt.k)(St.map((tt => gt(tt) ? tt.reward : null)));
          return (0, bt.J)(tt, rt, Nt, Yt, null)
        }(tt, rt, kt, St),
        Yt = Nt && null !== Lt ? tt("achievements:toastToClaim", {
          what: Lt
        }) : Lt;
      if ("backfill" === Bt.kind) return {
        name: (0, bt.D)(tt, rt, Bt.backfill.scope, Bt.backfill.keys),
        happened: null,
        gains: Yt,
        description: null
      };
      if ("unlock" === Bt.kind || 1 === kt.length) {
        const [rt] = kt;
        if (null !== rt.creatorGameName) return {
          name: rt.title,
          happened: (0, Ft.jsxs)(Ft.Fragment, {
            children: [(0, Ft.jsx)(jt.f, {}), Ct([tt("achievements:toastCreator"), rt.creatorGameName])]
          }),
          gains: null,
          description: rt.description
        };
        const Bt = null === rt.companion ? tt("achievements:toastUnlocked") : tt("achievements:toastUnlockedWith", {
          name: rt.companion
        });
        return {
          name: rt.title,
          happened: (0, Ft.jsxs)(Ft.Fragment, {
            children: [(0, Ft.jsx)(ct.b, {
              difficulty: rt.difficulty,
              labelShown: !1
            }), Bt]
          }),
          gains: Yt,
          description: `${(0,bt.t)(tt,rt.scope)} \xb7 ${rt.description}`
        }
      }
      return {
        name: tt("achievements:toastMoreUnlocked", {
          count: gt
        }),
        happened: null,
        gains: Yt,
        description: null
      }
    }

    function Tt(tt, rt) {
      return "claimed" !== tt.kind && xt(tt).some((tt => rt.claimable.includes(tt)))
    }

    function ut(tt) {
      const rt = function(tt, rt) {
        const Bt = xt(tt).flatMap((tt => {
          var Bt;
          return rt.claimable.includes(tt) && null !== (Bt = pt(tt, rt)) && void 0 !== Bt ? Bt : []
        }));
        return Bt.length > 0 ? st(Bt).key : null
      }(tt, Yt.achievementClientState.getSnapshot());
      null !== rt && (0, Ot.e)(rt), gt.g.openPageOver(St.x)
    }
    var Jt = Bt(1357),
      At = Bt(1117),
      qt = Bt(4598);
    (0, Ut.h)({
      View: function(tt) {
        let {
          toastKey: rt,
          card: Bt,
          showKeys: St,
          hide: Nt
        } = tt;
        const {
          t: gt,
          selectedLanguage: Lt
        } = (0, Xt.B)(), Yt = (0, ht.g)(), dt = Tt(Bt, Yt);
        (0, kt.useEffect)((() => {
          St && dt && Dt.m.noteActionShown(rt, wt.M)
        }), [rt, Bt, St, dt]);
        const nt = xt(Bt).flatMap((tt => {
          var rt;
          return null !== (rt = pt(tt, Yt)) && void 0 !== rt ? rt : []
        }));
        if (0 === nt.length) return null;
        const Ut = st(nt),
          {
            name: Mt,
            happened: Wt,
            gains: ft,
            description: Kt
          } = Vt(gt, Lt.code, Bt, nt, Yt, dt);
        return (0, Ft.jsxs)(yt.e, {
          className: it()("NotificationToastNamed AchievementNotificationToast", (0, ct.e)(Ut.difficulty)),
          children: [(0, Ft.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Ft.jsx)(Pt.c, {
              className: "AchievementNotificationToastIcon",
              scope: Ut.scope,
              id: Ut.id,
              locked: !1
            })
          }), (0, Ft.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Kt && void 0 !== Kt ? Kt : void 0,
            children: [(0, Ft.jsx)("div", {
              className: "NotificationToastName",
              children: Mt
            }), [{
              line: Wt,
              phoneHidden: !1
            }, {
              line: ft,
              phoneHidden: null !== Wt
            }].map(((tt, rt) => {
              let {
                line: Bt,
                phoneHidden: kt
              } = tt;
              return Bt && (0, Ft.jsx)("div", {
                className: it()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: kt
                }),
                children: (0, Ft.jsx)("span", {
                  children: Bt
                })
              }, rt)
            }))]
          }), (0, Ft.jsx)(Qt.c, {
            action: dt ? {
              label: gt("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                ut(Bt), Nt()
              }
            } : null,
            showKeys: St,
            hide: Nt
          })]
        })
      },
      isClaimable: tt => Tt(tt, Yt.achievementClientState.getSnapshot()),
      show: ut
    });
    const zt = 5e3,
      lt = new class {
        constructor(tt) {
          this.options = tt, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.kM = [], this.isFeedScheduled = !1
        }
        attach(tt) {
          var rt = this;
          const Bt = [tt.onUnlock((tt => {
              this.push(tt)
            })), tt.onBackfill((tt => {
              this.pushBackfill(tt)
            })), tt.onClaimed((tt => {
              this.pushClaimed(tt)
            })), tt.subscribe((() => {
              !0 === tt.getSnapshot().hidden && this.clear()
            })), Dt.m.addListener((() => {
              this.scheduleFeed()
            }))],
            kt = this.kM.splice(0);
          if (!0 !== tt.getSnapshot().hidden)
            for (const St of kt) this.announceAgain(St);
          return function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const rt of Bt) rt();
            const kt = [...rt.waiting, ...rt.pending.map((tt => ({
              kind: "unlock",
              event: tt
            })))];
            rt.clear(), rt.kM = tt ? kt : []
          }
        }
        setHeld(tt) {
          this.isHeld = tt, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((tt => "claimed" === tt.kind)), Dt.m.hideAchievements((tt => "claimed" !== tt.kind))
        }
        push(tt) {
          this.pending.push(tt), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(tt) {
          !this.options.isAchievementsMenuOpen() && tt.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: tt
          })
        }
        pushClaimed(tt) {
          tt.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: tt
          })
        }
        announceAgain(tt) {
          switch (tt.kind) {
            case "unlock":
              this.push(tt.event);
              break;
            case "moreUnlocks":
              for (const rt of tt.events) this.push(rt);
              break;
            case "backfill":
              this.pushBackfill(tt.backfill);
              break;
            case "claimed":
              this.pushClaimed(tt.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Dt.m.hideAchievements((() => !0))
        }
        flush() {
          const tt = this.pending.filter((tt => {
            var rt, Bt, kt;
            return this.options.isAnnounceable(tt.key) && (null === (rt = null === (Bt = (kt = this.options).announcesUnlock) || void 0 === Bt ? void 0 : Bt.call(kt, tt.key)) || void 0 === rt || rt)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const rt of tt) {
              const tt = this.getCards(),
                Bt = tt.filter((tt => "unlock" === tt.kind)).length < 3 && !tt.some((tt => "moreUnlocks" === tt.kind));
              this.enqueue(Bt ? {
                kind: "unlock",
                event: rt
              } : {
                kind: "moreUnlocks",
                events: [rt]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return Dt.m.getToasts().flatMap((tt => "achievement" === tt.kind ? [tt.card] : []))
        }
        enqueue(tt) {
          for (const [rt, Bt] of this.waiting.entries()) {
            const kt = nt(Bt, tt);
            if (kt) return void(this.waiting[rt] = kt)
          }
          this.waiting.push(tt), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((tt => !!xt(tt).some(this.options.isAnnounceable) && !Dt.m.joinAchievement((rt => nt(rt, tt))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && Dt.m.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [tt, ...rt] = this.waiting;
              this.waiting = rt, Dt.m.showAchievement("moreUnlocks" === tt.kind && 1 === tt.events.length ? {
                kind: "unlock",
                event: tt.events[0]
              } : tt)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, Lt.j)(gt.g.stack(), St.x),
        isAnnounceable: tt => null !== pt(tt, Yt.achievementClientState.getSnapshot()),
        announcesUnlock: qt.e,
        getShownLimit: () => Nt.e.get("isTouchScreen") ? 2 : 3
      });

    function ot() {
      const {
        loadingOverlayVisible: tt,
        menuStack: rt,
        deathScreenShown: Bt
      } = (0, Nt.j)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), gt = function(tt) {
        const rt = (0, At.n)(Jt.v) && tt,
          [Bt, St] = (0, kt.useState)(!1);
        return (0, kt.useEffect)((() => {
          if (!rt) return void St(!1);
          const tt = setTimeout((() => {
            St(!0)
          }), zt);
          return () => {
            clearTimeout(tt)
          }
        }), [rt]), rt && !Bt
      }(Bt), Dt = (0, Lt.j)(rt, St.x);
      (0, kt.useEffect)((() => {
        lt.setHeld(tt || Dt || gt)
      }), [tt, Dt, gt]);
      const dt = (0, kt.useRef)(gt);
      return dt.current = gt, (0, kt.useEffect)((() => {
        const tt = lt.attach(Yt.achievementClientState);
        return () => {
          tt(dt.current)
        }
      }), []), (0, kt.useEffect)((() => {
        Dt && lt.achievementsMenuOpened()
      }), [Dt]), null
    }
  },
  44422: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => Dt,
      i: () => Ut
    });
    var kt = Bt(69),
      St = Bt(44427);

    function Nt(tt) {
      let {
        achRarities: rt
      } = tt;
      return new Map(Object.entries(rt).map((tt => {
        let [rt, {
          achPercent: Bt,
          achTier: kt
        }] = tt;
        return [rt, {
          percent: Bt,
          tier: kt
        }]
      })))
    }
    var gt = Bt(1960),
      Lt = Bt(1375),
      Yt = Bt(13);

    function Dt() {
      const [tt, rt] = (0, kt.useState)((() => St.achievementClientState.getSnapshot()));
      return (0, kt.useEffect)((() => (rt(St.achievementClientState.getSnapshot()), St.achievementClientState.subscribe((() => {
        rt(St.achievementClientState.getSnapshot())
      })))), []), tt
    }
    const dt = new class {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = tt, this.now = rt, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      load() {
        const tt = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && tt - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = tt, this.fetchRarities().then((tt => {
          this.mocked || this.set(Nt(tt))
        }), (tt => {
          console.error("Failed to load achievement rarities", tt)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(tt) {
        this.mocked = !0, this.set(Nt(tt))
      }
      set(tt) {
        this.rarities = tt;
        for (const rt of this.listeners) rt()
      }
    }((async () => gt.e.makeSocialApiRequest("/social/get-achievement-rarity", await Lt.userContextManager.getCurrentUserContext())));

    function xt() {
      const [tt, rt] = (0, kt.useState)((() => dt.get()));
      return (0, kt.useEffect)((() => (dt.load(), rt(dt.get()), dt.subscribe((() => {
        rt(dt.get())
      })))), []), tt
    }
    const nt = (0, kt.createContext)(null);

    function Ut() {
      const tt = (0, kt.useContext)(nt),
        {
          gameState: rt
        } = (0, Yt.j)(["gameState"]),
        {
          hasRecord: Bt
        } = Dt();
      return null !== tt && void 0 !== tt ? tt : "inGame" === rt && Bt
    }
  },
  44561: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => gt,
      e: () => Nt
    });
    const kt = 5e3;
    let St = null;

    function Nt(tt) {
      St = {
        key: tt,
        atMs: performance.now()
      }
    }

    function gt() {
      return St && performance.now() - St.atMs < kt ? St.key : null
    }

    function Lt() {
      St = null
    }
  },
  44547: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Nt
    });
    var kt = Bt(4607);

    function St(tt, rt) {
      let Bt = 0;
      for (const Nt in tt.unlocks) {
        var St;
        (null === (St = (0, kt.l)(Nt)) || void 0 === St ? void 0 : St.scope) === rt && Bt++
      }
      return Bt
    }

    function Nt(tt) {
      const {
        creatorSet: rt
      } = tt, Bt = [];
      if (rt) {
        const {
          scope: Nt,
          name: gt
        } = rt.game, Lt = rt.achievements.map((rt => {
          const Bt = (0, kt.f)(Nt, rt.id),
            St = Object.hasOwn(tt.unlocks, Bt) ? tt.unlocks[Bt] : null,
            gt = Object.hasOwn(tt.counters, Bt) ? tt.counters[Bt] : 0;
          return {
            key: Bt,
            scope: Nt,
            id: rt.id,
            title: rt.title,
            description: rt.description,
            unlockedAt: St,
            progress: null === St && void 0 !== rt.target ? {
              value: Math.min(gt, rt.target),
              target: rt.target
            } : null
          }
        }));
        Bt.push({
          scope: Nt,
          name: gt,
          current: !0,
          unlocked: St(tt, Nt),
          total: Lt.length,
          achievements: [...Lt.filter((tt => null !== tt.unlockedAt)), ...Lt.filter((tt => null === tt.unlockedAt))]
        })
      }
      for (const kt of tt.creatorGames) kt.scope !== (null === rt || void 0 === rt ? void 0 : rt.game.scope) && Bt.push({
        scope: kt.scope,
        name: kt.name,
        current: !1,
        unlocked: St(tt, kt.scope),
        total: null,
        achievements: []
      });
      return Bt
    }

    function gt(tt, rt) {
      const Bt = (0, kt.l)(rt);
      if (!Bt || !(0, kt.i)(Bt.scope)) return null;
      const [St] = Nt(tt), gt = null !== St && void 0 !== St && St.current && St.scope === Bt.scope ? St.achievements.find((tt => tt.key === rt)) : void 0;
      return gt ? {
        ...gt,
        gameName: St.name
      } : null
    }
  },
  39491: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = 10
  },
  44453: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);