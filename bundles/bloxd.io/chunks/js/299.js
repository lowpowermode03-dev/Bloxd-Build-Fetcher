export const id = 299;
export const ids = [296, 299];
export const modules = {
  45369: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      f: () => am
    });
    Um(45264);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1544),
      Pm = Um(42858),
      Lm = Um(45258),
      Fm = Um(42888),
      hm = Um(45374),
      bm = Um(1361);

    function am() {
      const {
        t: mm
      } = (0, Dm.I)();
      return (0, bm.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: mm("achievements:unverifiedHint"),
        children: mm("achievements:unverified")
      })
    }

    function km(mm) {
      let {
        snapshot: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Dm.I)(), xm = dm.code, Bm = (0, hm.f)(Hm);
      return (0, bm.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, bm.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Bm.length ? Um("achievements:creatorGamesEmpty") : Um((0, Fm.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Bm.map((mm => (0, bm.jsxs)("section", {
          className: Am()("AchievementCreatorGame", {
            Current: mm.current
          }),
          children: [(0, bm.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, bm.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: mm.name
            }), (0, bm.jsx)(am, {}), (0, bm.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === mm.total ? Um("achievements:creatorUnlockedCount", {
                count: mm.unlocked.toLocaleString(xm)
              }) : Um("achievements:unlockedCount", {
                unlocked: mm.unlocked.toLocaleString(xm),
                total: mm.total.toLocaleString(xm)
              })
            })]
          }), mm.achievements.map((mm => (0, bm.jsx)(lm, {
            view: mm
          }, mm.key)))]
        }, mm.scope)))]
      })
    }
    const Rm = (0, dm.memo)((function(mm) {
      let {
        snapshot: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)();
      return 0 === (0, hm.f)(Hm).length ? null : (0, bm.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, bm.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Um("achievements:creatorGames")
        }), (0, bm.jsx)(km, {
          snapshot: Hm
        })]
      })
    }));

    function lm(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Dm.I)(), xm = null === Hm.unlockedAt;
      return (0, bm.jsxs)(Bm.d, {
        level: 2,
        surface: xm ? "panel" : "card",
        className: Am()("AchievementRow", {
          Locked: xm
        }),
        children: [(0, bm.jsx)(Pm.d, {
          className: "AchievementRowIcon",
          scope: Hm.scope,
          id: Hm.id,
          locked: xm
        }), (0, bm.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bm.jsx)("span", {
            className: "AchievementRowTitle",
            children: Hm.title
          }), (0, bm.jsx)("span", {
            className: "AchievementRowDescription",
            children: Hm.description
          }), (0, bm.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Hm.progress && (0, bm.jsx)(Lm.d, {
              value: Hm.progress.value,
              target: Hm.progress.target
            }), null !== Hm.unlockedAt && (0, bm.jsx)("span", {
              children: Um("achievements:unlockedOn", {
                date: (0, Fm.d)(dm.code, Hm.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45273: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      e: () => Bm
    });
    var dm = Um(5132),
      xm = Um(1471),
      Am = Um(42888),
      Dm = Um(1361);

    function Bm(mm) {
      return `AchievementDifficulty-${mm}`
    }

    function Pm(mm) {
      let {
        difficulty: Hm,
        labelShown: Um = !0
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)(), Lm = dm.e.indexOf(Hm) + 1;
      return (0, Dm.jsxs)("span", {
        className: `AchievementDifficultyPips ${Bm(Hm)}`,
        children: [(0, Dm.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: dm.e.map(((mm, Hm) => (0, Dm.jsx)("span", {
            className: Hm < Lm ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, mm)))
        }), (0, Dm.jsx)("span", {
          className: Um ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Am.o)(Pm, Hm)
        })]
      })
    }
  },
  45258: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        value: Hm,
        target: Um,
        compact: dm = !1
      } = mm;
      const {
        t: Bm,
        selectedLanguage: Pm
      } = (0, Am.I)(), Lm = Bm("achievements:progress", {
        value: Hm.toLocaleString(Pm.code),
        target: Um.toLocaleString(Pm.code)
      });
      return (0, Dm.jsxs)("div", {
        className: xm()("AchievementProgress", {
          Compact: dm
        }),
        children: [(0, Dm.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Um,
          "aria-valuenow": Hm,
          "aria-valuetext": Lm,
          children: (0, Dm.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Hm/Um)}%`
            }
          })
        }), (0, Dm.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Lm
        })]
      })
    }
  },
  55359: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Vm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(14),
      Dm = Um(1321),
      Bm = Um(1336),
      Pm = Um(45238),
      Lm = Um(2202),
      Fm = Um(45247);

    function hm(mm) {
      switch (mm.kind) {
        case "unlock":
          return [mm.event.key];
        case "moreUnlocks":
          return mm.events.map((mm => mm.key));
        case "backfill":
          return mm.backfill.keys;
        case "claimed":
          return mm.claimed.keys
      }
    }

    function bm(mm, Hm) {
      return "moreUnlocks" === mm.kind && "moreUnlocks" === Hm.kind ? {
        kind: "moreUnlocks",
        events: [...mm.events, ...Hm.events]
      } : "claimed" === mm.kind && "claimed" === Hm.kind ? {
        kind: "claimed",
        claimed: (0, Fm.h)(mm.claimed, Hm.claimed)
      } : null
    }
    var am = Um(2225),
      km = (Um(42846), Um(1319)),
      Rm = Um.n(km),
      lm = Um(135),
      Im = Um(5127),
      Nm = Um(42873),
      sm = Um(5132),
      pm = Um(1471),
      Mm = Um(3195),
      Km = Um(3201),
      Qm = Um(45229),
      qm = Um(45381),
      cm = Um(45369),
      Xm = Um(42858),
      tm = Um(45273),
      jm = Um(42888),
      Zm = Um(45374),
      Cm = Um(4811),
      nm = Um(1361);

    function om(mm, Hm) {
      var Um;
      const dm = null !== (Um = (0, lm.c)(Hm.companions, mm)) && void 0 !== Um ? Um : null,
        xm = (0, Zm.b)(Hm, mm);
      if (xm) {
        const {
          scope: Hm,
          id: Um,
          title: Am,
          description: Dm,
          gameName: Bm
        } = xm;
        return {
          key: mm,
          scope: Hm,
          id: Um,
          title: Am,
          description: Dm,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Bm,
          companion: dm
        }
      }
      const Am = (0, Im.m)(mm),
        Dm = Nm.i.getDefinition(mm);
      return Am && Dm ? {
        key: mm,
        scope: Am.scope,
        id: Am.name,
        title: Dm.title,
        description: Dm.description,
        difficulty: (0, sm.K)(Dm),
        claimXp: (0, sm.Z)(Dm),
        reward: Nm.i.getReward(mm),
        creatorGameName: null,
        companion: dm
      } : (console.warn(`No achievement ${mm} to announce`), null)
    }

    function zm(mm) {
      return mm.reduce(((mm, Hm) => sm.e.indexOf(Hm.difficulty) > sm.e.indexOf(mm.difficulty) ? Hm : mm))
    }

    function Jm(mm) {
      return mm.filter((mm => null !== mm && "" !== mm)).join(" \xb7 ")
    }

    function um(mm, Hm, Um, dm, xm, Am) {
      const Dm = dm.length.toLocaleString(Hm);
      if ("claimed" === Um.kind) {
        const xm = Jm((0, jm.U)(mm, Hm, Um.claimed.xp, Um.claimed.rewards)),
          Am = "" === xm ? null : xm;
        return 1 === dm.length ? {
          name: dm[0].title,
          happened: mm("achievements:toastClaimedOne"),
          gains: Am,
          description: null
        } : {
          name: mm("achievements:toastClaimedMany", {
            count: Dm
          }),
          happened: null,
          gains: Am,
          description: null
        }
      }
      const Bm = function(mm, Hm, Um, dm) {
          const xm = Um.filter((mm => dm.unclaimed.includes(mm.key)));
          let Am = 0;
          for (const Lm of xm) Am += Lm.claimXp;
          const Dm = mm => dm.rewardScopes.includes(mm.scope),
            [Bm] = xm;
          if (1 === xm.length && Bm.reward && !Dm(Bm)) return (0, jm.M)(mm, Hm, Am, [Bm.reward], Bm.scope);
          const Pm = (0, Fm.j)(xm.map((mm => Dm(mm) ? mm.reward : null)));
          return (0, jm.M)(mm, Hm, Am, Pm, null)
        }(mm, Hm, dm, xm),
        Pm = Am && null !== Bm ? mm("achievements:toastToClaim", {
          what: Bm
        }) : Bm;
      if ("backfill" === Um.kind) return {
        name: (0, jm.H)(mm, Hm, Um.backfill.scope, Um.backfill.keys),
        happened: null,
        gains: Pm,
        description: null
      };
      if ("unlock" === Um.kind || 1 === dm.length) {
        const [Hm] = dm;
        if (null !== Hm.creatorGameName) return {
          name: Hm.title,
          happened: (0, nm.jsxs)(nm.Fragment, {
            children: [(0, nm.jsx)(cm.f, {}), Jm([mm("achievements:toastCreator"), Hm.creatorGameName])]
          }),
          gains: null,
          description: Hm.description
        };
        const Um = null === Hm.companion ? mm("achievements:toastUnlocked") : mm("achievements:toastUnlockedWith", {
          name: Hm.companion
        });
        return {
          name: Hm.title,
          happened: (0, nm.jsxs)(nm.Fragment, {
            children: [(0, nm.jsx)(tm.c, {
              difficulty: Hm.difficulty,
              labelShown: !1
            }), Um]
          }),
          gains: Pm,
          description: `${(0,jm.A)(mm,Hm.scope)} \xb7 ${Hm.description}`
        }
      }
      return {
        name: mm("achievements:toastMoreUnlocked", {
          count: Dm
        }),
        happened: null,
        gains: Pm,
        description: null
      }
    }

    function Tm(mm, Hm) {
      return "claimed" !== mm.kind && hm(mm).some((mm => Hm.claimable.includes(mm)))
    }

    function em(mm) {
      const Hm = function(mm, Hm) {
        const Um = hm(mm).flatMap((mm => {
          var Um;
          return Hm.claimable.includes(mm) && null !== (Um = om(mm, Hm)) && void 0 !== Um ? Um : []
        }));
        return Um.length > 0 ? zm(Um).key : null
      }(mm, Pm.achievementClientState.getSnapshot());
      null !== Hm && (0, qm.h)(Hm), Dm.d.openPageOver(xm.E)
    }
    var Sm = Um(1373),
      rm = Um(1140),
      gm = Um(5121);
    (0, am.i)({
      View: function(mm) {
        let {
          toastKey: Hm,
          card: Um,
          showKeys: xm,
          hide: Am
        } = mm;
        const {
          t: Dm,
          selectedLanguage: Bm
        } = (0, pm.I)(), Pm = (0, Qm.f)(), Fm = Tm(Um, Pm);
        (0, dm.useEffect)((() => {
          xm && Fm && Lm.h.noteActionShown(Hm, Km.F)
        }), [Hm, Um, xm, Fm]);
        const bm = hm(Um).flatMap((mm => {
          var Hm;
          return null !== (Hm = om(mm, Pm)) && void 0 !== Hm ? Hm : []
        }));
        if (0 === bm.length) return null;
        const am = zm(bm),
          {
            name: km,
            happened: lm,
            gains: Im,
            description: Nm
          } = um(Dm, Bm.code, Um, bm, Pm, Fm);
        return (0, nm.jsxs)(Cm.c, {
          className: Rm()("NotificationToastNamed AchievementNotificationToast", (0, tm.e)(am.difficulty)),
          children: [(0, nm.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, nm.jsx)(Xm.d, {
              className: "AchievementNotificationToastIcon",
              scope: am.scope,
              id: am.id,
              locked: !1
            })
          }), (0, nm.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Nm && void 0 !== Nm ? Nm : void 0,
            children: [(0, nm.jsx)("div", {
              className: "NotificationToastName",
              children: km
            }), [{
              line: lm,
              phoneHidden: !1
            }, {
              line: Im,
              phoneHidden: null !== lm
            }].map(((mm, Hm) => {
              let {
                line: Um,
                phoneHidden: dm
              } = mm;
              return Um && (0, nm.jsx)("div", {
                className: Rm()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: dm
                }),
                children: (0, nm.jsx)("span", {
                  children: Um
                })
              }, Hm)
            }))]
          }), (0, nm.jsx)(Mm.c, {
            action: Fm ? {
              label: Dm("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                em(Um), Am()
              }
            } : null,
            showKeys: xm,
            hide: Am
          })]
        })
      },
      isClaimable: mm => Tm(mm, Pm.achievementClientState.getSnapshot()),
      show: em
    });
    const ym = 5e3,
      Em = new class {
        constructor(mm) {
          this.options = mm, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.ak = [], this.isFeedScheduled = !1
        }
        attach(mm) {
          var Hm = this;
          const Um = [mm.onUnlock((mm => {
              this.push(mm)
            })), mm.onBackfill((mm => {
              this.pushBackfill(mm)
            })), mm.onClaimed((mm => {
              this.pushClaimed(mm)
            })), mm.subscribe((() => {
              !0 === mm.getSnapshot().hidden && this.clear()
            })), Lm.h.addListener((() => {
              this.scheduleFeed()
            }))],
            dm = this.ak.splice(0);
          if (!0 !== mm.getSnapshot().hidden)
            for (const xm of dm) this.announceAgain(xm);
          return function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const Hm of Um) Hm();
            const dm = [...Hm.waiting, ...Hm.pending.map((mm => ({
              kind: "unlock",
              event: mm
            })))];
            Hm.clear(), Hm.ak = mm ? dm : []
          }
        }
        setHeld(mm) {
          this.isHeld = mm, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((mm => "claimed" === mm.kind)), Lm.h.hideAchievements((mm => "claimed" !== mm.kind))
        }
        push(mm) {
          this.pending.push(mm), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(mm) {
          !this.options.isAchievementsMenuOpen() && mm.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: mm
          })
        }
        pushClaimed(mm) {
          mm.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: mm
          })
        }
        announceAgain(mm) {
          switch (mm.kind) {
            case "unlock":
              this.push(mm.event);
              break;
            case "moreUnlocks":
              for (const Hm of mm.events) this.push(Hm);
              break;
            case "backfill":
              this.pushBackfill(mm.backfill);
              break;
            case "claimed":
              this.pushClaimed(mm.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Lm.h.hideAchievements((() => !0))
        }
        flush() {
          const mm = this.pending.filter((mm => {
            var Hm, Um, dm;
            return this.options.isAnnounceable(mm.key) && (null === (Hm = null === (Um = (dm = this.options).announcesUnlock) || void 0 === Um ? void 0 : Um.call(dm, mm.key)) || void 0 === Hm || Hm)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const Hm of mm) {
              const mm = this.getCards(),
                Um = mm.filter((mm => "unlock" === mm.kind)).length < 3 && !mm.some((mm => "moreUnlocks" === mm.kind));
              this.enqueue(Um ? {
                kind: "unlock",
                event: Hm
              } : {
                kind: "moreUnlocks",
                events: [Hm]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return Lm.h.getToasts().flatMap((mm => "achievement" === mm.kind ? [mm.card] : []))
        }
        enqueue(mm) {
          for (const [Hm, Um] of this.waiting.entries()) {
            const dm = bm(Um, mm);
            if (dm) return void(this.waiting[Hm] = dm)
          }
          this.waiting.push(mm), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((mm => !!hm(mm).some(this.options.isAnnounceable) && !Lm.h.joinAchievement((Hm => bm(Hm, mm))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && Lm.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [mm, ...Hm] = this.waiting;
              this.waiting = Hm, Lm.h.showAchievement("moreUnlocks" === mm.kind && 1 === mm.events.length ? {
                kind: "unlock",
                event: mm.events[0]
              } : mm)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, Bm.n)(Dm.d.stack(), xm.E),
        isAnnounceable: mm => null !== om(mm, Pm.achievementClientState.getSnapshot()),
        announcesUnlock: gm.f,
        getShownLimit: () => Am.d.get("isTouchScreen") ? 2 : 3
      });

    function Vm() {
      const {
        loadingOverlayVisible: mm,
        menuStack: Hm,
        deathScreenShown: Um
      } = (0, Am.l)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), Dm = function(mm) {
        const Hm = (0, rm.l)(Sm.t) && mm,
          [Um, xm] = (0, dm.useState)(!1);
        return (0, dm.useEffect)((() => {
          if (!Hm) return void xm(!1);
          const mm = setTimeout((() => {
            xm(!0)
          }), ym);
          return () => {
            clearTimeout(mm)
          }
        }), [Hm]), Hm && !Um
      }(Um), Lm = (0, Bm.n)(Hm, xm.E);
      (0, dm.useEffect)((() => {
        Em.setHeld(mm || Lm || Dm)
      }), [mm, Lm, Dm]);
      const Fm = (0, dm.useRef)(Dm);
      return Fm.current = Dm, (0, dm.useEffect)((() => {
        const mm = Em.attach(Pm.achievementClientState);
        return () => {
          mm(Fm.current)
        }
      }), []), (0, dm.useEffect)((() => {
        Lm && Em.achievementsMenuOpened()
      }), [Lm]), null
    }
  },
  45229: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      f: () => Lm,
      i: () => am
    });
    var dm = Um(50),
      xm = Um(45238);

    function Am(mm) {
      let {
        achRarities: Hm
      } = mm;
      return new Map(Object.entries(Hm).map((mm => {
        let [Hm, {
          achPercent: Um,
          achTier: dm
        }] = mm;
        return [Hm, {
          percent: Um,
          tier: dm
        }]
      })))
    }
    var Dm = Um(1988),
      Bm = Um(1385),
      Pm = Um(14);

    function Lm() {
      const [mm, Hm] = (0, dm.useState)((() => xm.achievementClientState.getSnapshot()));
      return (0, dm.useEffect)((() => (Hm(xm.achievementClientState.getSnapshot()), xm.achievementClientState.subscribe((() => {
        Hm(xm.achievementClientState.getSnapshot())
      })))), []), mm
    }
    const Fm = new class {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = mm, this.now = Hm, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      load() {
        const mm = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && mm - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = mm, this.fetchRarities().then((mm => {
          this.mocked || this.set(Am(mm))
        }), (mm => {
          console.error("Failed to load achievement rarities", mm)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(mm) {
        this.mocked = !0, this.set(Am(mm))
      }
      set(mm) {
        this.rarities = mm;
        for (const Hm of this.listeners) Hm()
      }
    }((async () => Dm.d.makeSocialApiRequest("/social/get-achievement-rarity", await Bm.userContextManager.getCurrentUserContext())));

    function hm() {
      const [mm, Hm] = (0, dm.useState)((() => Fm.get()));
      return (0, dm.useEffect)((() => (Fm.load(), Hm(Fm.get()), Fm.subscribe((() => {
        Hm(Fm.get())
      })))), []), mm
    }
    const bm = (0, dm.createContext)(null);

    function am() {
      const mm = (0, dm.useContext)(bm),
        {
          gameState: Hm
        } = (0, Pm.l)(["gameState"]),
        {
          hasRecord: Um
        } = Lm();
      return null !== mm && void 0 !== mm ? mm : "inGame" === Hm && Um
    }
  },
  45381: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      e: () => Dm,
      h: () => Am
    });
    const dm = 5e3;
    let xm = null;

    function Am(mm) {
      xm = {
        key: mm,
        atMs: performance.now()
      }
    }

    function Dm() {
      return xm && performance.now() - xm.atMs < dm ? xm.key : null
    }

    function Bm() {
      xm = null
    }
  },
  45374: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      f: () => Am
    });
    var dm = Um(5127);

    function xm(mm, Hm) {
      let Um = 0;
      for (const Am in mm.unlocks) {
        var xm;
        (null === (xm = (0, dm.m)(Am)) || void 0 === xm ? void 0 : xm.scope) === Hm && Um++
      }
      return Um
    }

    function Am(mm) {
      const {
        creatorSet: Hm
      } = mm, Um = [];
      if (Hm) {
        const {
          scope: Am,
          name: Dm
        } = Hm.game, Bm = Hm.achievements.map((Hm => {
          const Um = (0, dm.h)(Am, Hm.id),
            xm = Object.hasOwn(mm.unlocks, Um) ? mm.unlocks[Um] : null,
            Dm = Object.hasOwn(mm.counters, Um) ? mm.counters[Um] : 0;
          return {
            key: Um,
            scope: Am,
            id: Hm.id,
            title: Hm.title,
            description: Hm.description,
            unlockedAt: xm,
            progress: null === xm && void 0 !== Hm.target ? {
              value: Math.min(Dm, Hm.target),
              target: Hm.target
            } : null
          }
        }));
        Um.push({
          scope: Am,
          name: Dm,
          current: !0,
          unlocked: xm(mm, Am),
          total: Bm.length,
          achievements: [...Bm.filter((mm => null !== mm.unlockedAt)), ...Bm.filter((mm => null === mm.unlockedAt))]
        })
      }
      for (const dm of mm.creatorGames) dm.scope !== (null === Hm || void 0 === Hm ? void 0 : Hm.game.scope) && Um.push({
        scope: dm.scope,
        name: dm.name,
        current: !1,
        unlocked: xm(mm, dm.scope),
        total: null,
        achievements: []
      });
      return Um
    }

    function Dm(mm, Hm) {
      const Um = (0, dm.m)(Hm);
      if (!Um || !(0, dm.j)(Um.scope)) return null;
      const [xm] = Am(mm), Dm = null !== xm && void 0 !== xm && xm.current && xm.scope === Um.scope ? xm.achievements.find((mm => mm.key === Hm)) : void 0;
      return Dm ? {
        ...Dm,
        gameName: xm.name
      } : null
    }
  },
  40201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 10
  },
  45264: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);