export const id = 296;
export const ids = [293, 296];
export const modules = {
  44513: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi,
      e: () => Di
    });
    Ui(44408);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1557),
      Gi = Ui(42034),
      Ii = Ui(44399),
      vi = Ui(42056),
      Si = Ui(44517),
      Pi = Ui(1366);

    function Di() {
      const {
        t: ii
      } = (0, mi.H)();
      return (0, Pi.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ii("achievements:unverifiedHint"),
        children: ii("achievements:unverified")
      })
    }

    function Zi(ii) {
      let {
        snapshot: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, mi.H)(), Ri = ei.code, li = (0, Si.h)(ui);
      return (0, Pi.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Pi.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === li.length ? Ui("achievements:creatorGamesEmpty") : Ui((0, vi._)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), li.map((ii => (0, Pi.jsxs)("section", {
          className: Wi()("AchievementCreatorGame", {
            Current: ii.current
          }),
          children: [(0, Pi.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Pi.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ii.name
            }), (0, Pi.jsx)(Di, {}), (0, Pi.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ii.total ? Ui("achievements:creatorUnlockedCount", {
                count: ii.unlocked.toLocaleString(Ri)
              }) : Ui("achievements:unlockedCount", {
                unlocked: ii.unlocked.toLocaleString(Ri),
                total: ii.total.toLocaleString(Ri)
              })
            })]
          }), ii.achievements.map((ii => (0, Pi.jsx)(Qi, {
            view: ii
          }, ii.key)))]
        }, ii.scope)))]
      })
    }
    const Xi = (0, ei.memo)((function(ii) {
      let {
        snapshot: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)();
      return 0 === (0, Si.h)(ui).length ? null : (0, Pi.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Pi.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Ui("achievements:creatorGames")
        }), (0, Pi.jsx)(Zi, {
          snapshot: ui
        })]
      })
    }));

    function Qi(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, mi.H)(), Ri = null === ui.unlockedAt;
      return (0, Pi.jsxs)(li.e, {
        level: 2,
        surface: Ri ? "panel" : "card",
        className: Wi()("AchievementRow", {
          Locked: Ri
        }),
        children: [(0, Pi.jsx)(Gi.c, {
          className: "AchievementRowIcon",
          scope: ui.scope,
          id: ui.id,
          locked: Ri
        }), (0, Pi.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Pi.jsx)("span", {
            className: "AchievementRowTitle",
            children: ui.title
          }), (0, Pi.jsx)("span", {
            className: "AchievementRowDescription",
            children: ui.description
          }), (0, Pi.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ui.progress && (0, Pi.jsx)(Ii.d, {
              value: ui.progress.value,
              target: ui.progress.target
            }), null !== ui.unlockedAt && (0, Pi.jsx)("span", {
              children: Ui("achievements:unlockedOn", {
                date: (0, vi.e)(ei.code, ui.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44410: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => li
    });
    var ei = Ui(4729),
      Ri = Ui(1470),
      Wi = Ui(42056),
      mi = Ui(1366);

    function li(ii) {
      return `AchievementDifficulty-${ii}`
    }

    function Gi(ii) {
      let {
        difficulty: ui,
        labelShown: Ui = !0
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)(), Ii = ei.d.indexOf(ui) + 1;
      return (0, mi.jsxs)("span", {
        className: `AchievementDifficultyPips ${li(ui)}`,
        children: [(0, mi.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: ei.d.map(((ii, ui) => (0, mi.jsx)("span", {
            className: ui < Ii ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ii)))
        }), (0, mi.jsx)("span", {
          className: Ui ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Wi.o)(Gi, ui)
        })]
      })
    }
  },
  44399: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(1366);

    function li(ii) {
      let {
        value: ui,
        target: Ui,
        compact: ei = !1
      } = ii;
      const {
        t: li,
        selectedLanguage: Gi
      } = (0, Wi.H)(), Ii = li("achievements:progress", {
        value: ui.toLocaleString(Gi.code),
        target: Ui.toLocaleString(Gi.code)
      });
      return (0, mi.jsxs)("div", {
        className: Ri()("AchievementProgress", {
          Compact: ei
        }),
        children: [(0, mi.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ui,
          "aria-valuenow": ui,
          "aria-valuetext": Ii,
          children: (0, mi.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ui/Ui)}%`
            }
          })
        }), (0, mi.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Ii
        })]
      })
    }
  },
  54727: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Mi
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(22),
      mi = Ui(1329),
      li = Ui(1347),
      Gi = Ui(44385),
      Ii = Ui(2209),
      vi = Ui(44390);

    function Si(ii) {
      switch (ii.kind) {
        case "unlock":
          return [ii.event.key];
        case "moreUnlocks":
          return ii.events.map((ii => ii.key));
        case "backfill":
          return ii.backfill.keys;
        case "claimed":
          return ii.claimed.keys
      }
    }

    function Pi(ii, ui) {
      return "moreUnlocks" === ii.kind && "moreUnlocks" === ui.kind ? {
        kind: "moreUnlocks",
        events: [...ii.events, ...ui.events]
      } : "claimed" === ii.kind && "claimed" === ui.kind ? {
        kind: "claimed",
        claimed: (0, vi.h)(ii.claimed, ui.claimed)
      } : null
    }
    var Di = Ui(2226),
      Zi = (Ui(42023), Ui(1320)),
      Xi = Ui.n(Zi),
      Qi = Ui(159),
      zi = Ui(4724),
      Yi = Ui(42039),
      di = Ui(4729),
      si = Ui(1470),
      Oi = Ui(3064),
      ti = Ui(3071),
      Ti = Ui(44376),
      qi = Ui(44531),
      gi = Ui(44513),
      ri = Ui(42034),
      ki = Ui(44410),
      ji = Ui(42056),
      ni = Ui(44517),
      Vi = Ui(4050),
      Hi = Ui(1366);

    function Ei(ii, ui) {
      var Ui;
      const ei = null !== (Ui = (0, Qi.e)(ui.companions, ii)) && void 0 !== Ui ? Ui : null,
        Ri = (0, ni.e)(ui, ii);
      if (Ri) {
        const {
          scope: ui,
          id: Ui,
          title: Wi,
          description: mi,
          gameName: li
        } = Ri;
        return {
          key: ii,
          scope: ui,
          id: Ui,
          title: Wi,
          description: mi,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: li,
          companion: ei
        }
      }
      const Wi = (0, zi.k)(ii),
        mi = Yi.g.getDefinition(ii);
      return Wi && mi ? {
        key: ii,
        scope: Wi.scope,
        id: Wi.name,
        title: mi.title,
        description: mi.description,
        difficulty: (0, di.R)(mi),
        claimXp: (0, di.fb)(mi),
        reward: Yi.g.getReward(ii),
        creatorGameName: null,
        companion: ei
      } : (console.warn(`No achievement ${ii} to announce`), null)
    }

    function fi(ii) {
      return ii.reduce(((ii, ui) => di.d.indexOf(ui.difficulty) > di.d.indexOf(ii.difficulty) ? ui : ii))
    }

    function Ni(ii) {
      return ii.filter((ii => null !== ii && "" !== ii)).join(" \xb7 ")
    }

    function yi(ii, ui, Ui, ei, Ri, Wi) {
      const mi = ei.length.toLocaleString(ui);
      if ("claimed" === Ui.kind) {
        const Ri = Ni((0, ji.V)(ii, ui, Ui.claimed.xp, Ui.claimed.rewards)),
          Wi = "" === Ri ? null : Ri;
        return 1 === ei.length ? {
          name: ei[0].title,
          happened: ii("achievements:toastClaimedOne"),
          gains: Wi,
          description: null
        } : {
          name: ii("achievements:toastClaimedMany", {
            count: mi
          }),
          happened: null,
          gains: Wi,
          description: null
        }
      }
      const li = function(ii, ui, Ui, ei) {
          const Ri = Ui.filter((ii => ei.unclaimed.includes(ii.key)));
          let Wi = 0;
          for (const Ii of Ri) Wi += Ii.claimXp;
          const mi = ii => ei.rewardScopes.includes(ii.scope),
            [li] = Ri;
          if (1 === Ri.length && li.reward && !mi(li)) return (0, ji.P)(ii, ui, Wi, [li.reward], li.scope);
          const Gi = (0, vi.k)(Ri.map((ii => mi(ii) ? ii.reward : null)));
          return (0, ji.P)(ii, ui, Wi, Gi, null)
        }(ii, ui, ei, Ri),
        Gi = Wi && null !== li ? ii("achievements:toastToClaim", {
          what: li
        }) : li;
      if ("backfill" === Ui.kind) return {
        name: (0, ji.L)(ii, ui, Ui.backfill.scope, Ui.backfill.keys),
        happened: null,
        gains: Gi,
        description: null
      };
      if ("unlock" === Ui.kind || 1 === ei.length) {
        const [ui] = ei;
        if (null !== ui.creatorGameName) return {
          name: ui.title,
          happened: (0, Hi.jsxs)(Hi.Fragment, {
            children: [(0, Hi.jsx)(gi.e, {}), Ni([ii("achievements:toastCreator"), ui.creatorGameName])]
          }),
          gains: null,
          description: ui.description
        };
        const Ui = null === ui.companion ? ii("achievements:toastUnlocked") : ii("achievements:toastUnlockedWith", {
          name: ui.companion
        });
        return {
          name: ui.title,
          happened: (0, Hi.jsxs)(Hi.Fragment, {
            children: [(0, Hi.jsx)(ki.e, {
              difficulty: ui.difficulty,
              labelShown: !1
            }), Ui]
          }),
          gains: Gi,
          description: `${(0,ji.B)(ii,ui.scope)} \xb7 ${ui.description}`
        }
      }
      return {
        name: ii("achievements:toastMoreUnlocked", {
          count: mi
        }),
        happened: null,
        gains: Gi,
        description: null
      }
    }

    function Ki(ii, ui) {
      return "claimed" !== ii.kind && Si(ii).some((ii => ui.claimable.includes(ii)))
    }

    function ci(ii) {
      const ui = function(ii, ui) {
        const Ui = Si(ii).flatMap((ii => {
          var Ui;
          return ui.claimable.includes(ii) && null !== (Ui = Ei(ii, ui)) && void 0 !== Ui ? Ui : []
        }));
        return Ui.length > 0 ? fi(Ui).key : null
      }(ii, Gi.achievementClientState.getSnapshot());
      null !== ui && (0, qi.i)(ui), mi.h.openPageOver(Ri.J)
    }
    var oi = Ui(1390),
      Fi = Ui(1148),
      xi = Ui(4716);
    (0, Di.g)({
      View: function(ii) {
        let {
          toastKey: ui,
          card: Ui,
          showKeys: Ri,
          hide: Wi
        } = ii;
        const {
          t: mi,
          selectedLanguage: li
        } = (0, si.H)(), Gi = (0, Ti.f)(), vi = Ki(Ui, Gi);
        (0, ei.useEffect)((() => {
          Ri && vi && Ii.h.noteActionShown(ui, ti.F)
        }), [ui, Ui, Ri, vi]);
        const Pi = Si(Ui).flatMap((ii => {
          var ui;
          return null !== (ui = Ei(ii, Gi)) && void 0 !== ui ? ui : []
        }));
        if (0 === Pi.length) return null;
        const Di = fi(Pi),
          {
            name: Zi,
            happened: Qi,
            gains: zi,
            description: Yi
          } = yi(mi, li.code, Ui, Pi, Gi, vi);
        return (0, Hi.jsxs)(Vi.b, {
          className: Xi()("NotificationToastNamed AchievementNotificationToast", (0, ki.g)(Di.difficulty)),
          children: [(0, Hi.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Hi.jsx)(ri.c, {
              className: "AchievementNotificationToastIcon",
              scope: Di.scope,
              id: Di.id,
              locked: !1
            })
          }), (0, Hi.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Yi && void 0 !== Yi ? Yi : void 0,
            children: [(0, Hi.jsx)("div", {
              className: "NotificationToastName",
              children: Zi
            }), [{
              line: Qi,
              phoneHidden: !1
            }, {
              line: zi,
              phoneHidden: null !== Qi
            }].map(((ii, ui) => {
              let {
                line: Ui,
                phoneHidden: ei
              } = ii;
              return Ui && (0, Hi.jsx)("div", {
                className: Xi()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: ei
                }),
                children: (0, Hi.jsx)("span", {
                  children: Ui
                })
              }, ui)
            }))]
          }), (0, Hi.jsx)(Oi.c, {
            action: vi ? {
              label: mi("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                ci(Ui), Wi()
              }
            } : null,
            showKeys: Ri,
            hide: Wi
          })]
        })
      },
      isClaimable: ii => Ki(ii, Gi.achievementClientState.getSnapshot()),
      show: ci
    });
    const ai = 5e3,
      Ai = new class {
        constructor(ii) {
          this.options = ii, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.KD = [], this.isFeedScheduled = !1
        }
        attach(ii) {
          var ui = this;
          const Ui = [ii.onUnlock((ii => {
              this.push(ii)
            })), ii.onBackfill((ii => {
              this.pushBackfill(ii)
            })), ii.onClaimed((ii => {
              this.pushClaimed(ii)
            })), ii.subscribe((() => {
              !0 === ii.getSnapshot().hidden && this.clear()
            })), Ii.h.addListener((() => {
              this.scheduleFeed()
            }))],
            ei = this.KD.splice(0);
          if (!0 !== ii.getSnapshot().hidden)
            for (const Ri of ei) this.announceAgain(Ri);
          return function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const ui of Ui) ui();
            const ei = [...ui.waiting, ...ui.pending.map((ii => ({
              kind: "unlock",
              event: ii
            })))];
            ui.clear(), ui.KD = ii ? ei : []
          }
        }
        setHeld(ii) {
          this.isHeld = ii, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((ii => "claimed" === ii.kind)), Ii.h.hideAchievements((ii => "claimed" !== ii.kind))
        }
        push(ii) {
          this.pending.push(ii), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(ii) {
          !this.options.isAchievementsMenuOpen() && ii.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: ii
          })
        }
        pushClaimed(ii) {
          ii.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: ii
          })
        }
        announceAgain(ii) {
          switch (ii.kind) {
            case "unlock":
              this.push(ii.event);
              break;
            case "moreUnlocks":
              for (const ui of ii.events) this.push(ui);
              break;
            case "backfill":
              this.pushBackfill(ii.backfill);
              break;
            case "claimed":
              this.pushClaimed(ii.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Ii.h.hideAchievements((() => !0))
        }
        flush() {
          const ii = this.pending.filter((ii => {
            var ui, Ui, ei;
            return this.options.isAnnounceable(ii.key) && (null === (ui = null === (Ui = (ei = this.options).announcesUnlock) || void 0 === Ui ? void 0 : Ui.call(ei, ii.key)) || void 0 === ui || ui)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const ui of ii) {
              const ii = this.getCards(),
                Ui = ii.filter((ii => "unlock" === ii.kind)).length < 3 && !ii.some((ii => "moreUnlocks" === ii.kind));
              this.enqueue(Ui ? {
                kind: "unlock",
                event: ui
              } : {
                kind: "moreUnlocks",
                events: [ui]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return Ii.h.getToasts().flatMap((ii => "achievement" === ii.kind ? [ii.card] : []))
        }
        enqueue(ii) {
          for (const [ui, Ui] of this.waiting.entries()) {
            const ei = Pi(Ui, ii);
            if (ei) return void(this.waiting[ui] = ei)
          }
          this.waiting.push(ii), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((ii => !!Si(ii).some(this.options.isAnnounceable) && !Ii.h.joinAchievement((ui => Pi(ui, ii))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && Ii.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [ii, ...ui] = this.waiting;
              this.waiting = ui, Ii.h.showAchievement("moreUnlocks" === ii.kind && 1 === ii.events.length ? {
                kind: "unlock",
                event: ii.events[0]
              } : ii)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, li.k)(mi.h.stack(), Ri.J),
        isAnnounceable: ii => null !== Ei(ii, Gi.achievementClientState.getSnapshot()),
        announcesUnlock: xi.f,
        getShownLimit: () => Wi.c.get("isTouchScreen") ? 2 : 3
      });

    function Mi() {
      const {
        loadingOverlayVisible: ii,
        menuStack: ui,
        deathScreenShown: Ui
      } = (0, Wi.j)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), mi = function(ii) {
        const ui = (0, Fi.n)(oi.v) && ii,
          [Ui, Ri] = (0, ei.useState)(!1);
        return (0, ei.useEffect)((() => {
          if (!ui) return void Ri(!1);
          const ii = setTimeout((() => {
            Ri(!0)
          }), ai);
          return () => {
            clearTimeout(ii)
          }
        }), [ui]), ui && !Ui
      }(Ui), Ii = (0, li.k)(ui, Ri.J);
      (0, ei.useEffect)((() => {
        Ai.setHeld(ii || Ii || mi)
      }), [ii, Ii, mi]);
      const vi = (0, ei.useRef)(mi);
      return vi.current = mi, (0, ei.useEffect)((() => {
        const ii = Ai.attach(Gi.achievementClientState);
        return () => {
          ii(vi.current)
        }
      }), []), (0, ei.useEffect)((() => {
        Ii && Ai.achievementsMenuOpened()
      }), [Ii]), null
    }
  },
  44376: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      f: () => Ii,
      g: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(44385);

    function Wi(ii) {
      let {
        achRarities: ui
      } = ii;
      return new Map(Object.entries(ui).map((ii => {
        let [ui, {
          achPercent: Ui,
          achTier: ei
        }] = ii;
        return [ui, {
          percent: Ui,
          tier: ei
        }]
      })))
    }
    var mi = Ui(1996),
      li = Ui(1399),
      Gi = Ui(22);

    function Ii() {
      const [ii, ui] = (0, ei.useState)((() => Ri.achievementClientState.getSnapshot()));
      return (0, ei.useEffect)((() => (ui(Ri.achievementClientState.getSnapshot()), Ri.achievementClientState.subscribe((() => {
        ui(Ri.achievementClientState.getSnapshot())
      })))), []), ii
    }
    const vi = new class {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ii, this.now = ui, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      load() {
        const ii = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ii - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ii, this.fetchRarities().then((ii => {
          this.mocked || this.set(Wi(ii))
        }), (ii => {
          console.error("Failed to load achievement rarities", ii)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ii) {
        this.mocked = !0, this.set(Wi(ii))
      }
      set(ii) {
        this.rarities = ii;
        for (const ui of this.listeners) ui()
      }
    }((async () => mi.d.makeSocialApiRequest("/social/get-achievement-rarity", await li.userContextManager.getCurrentUserContext())));

    function Si() {
      const [ii, ui] = (0, ei.useState)((() => vi.get()));
      return (0, ei.useEffect)((() => (vi.load(), ui(vi.get()), vi.subscribe((() => {
        ui(vi.get())
      })))), []), ii
    }
    const Pi = (0, ei.createContext)(null);

    function Di() {
      const ii = (0, ei.useContext)(Pi),
        {
          gameState: ui
        } = (0, Gi.j)(["gameState"]),
        {
          hasRecord: Ui
        } = Ii();
      return null !== ii && void 0 !== ii ? ii : "inGame" === ui && Ui
    }
  },
  44531: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => mi,
      i: () => Wi
    });
    const ei = 5e3;
    let Ri = null;

    function Wi(ii) {
      Ri = {
        key: ii,
        atMs: performance.now()
      }
    }

    function mi() {
      return Ri && performance.now() - Ri.atMs < ei ? Ri.key : null
    }

    function li() {
      Ri = null
    }
  },
  44517: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      h: () => Wi
    });
    var ei = Ui(4724);

    function Ri(ii, ui) {
      let Ui = 0;
      for (const Wi in ii.unlocks) {
        var Ri;
        (null === (Ri = (0, ei.k)(Wi)) || void 0 === Ri ? void 0 : Ri.scope) === ui && Ui++
      }
      return Ui
    }

    function Wi(ii) {
      const {
        creatorSet: ui
      } = ii, Ui = [];
      if (ui) {
        const {
          scope: Wi,
          name: mi
        } = ui.game, li = ui.achievements.map((ui => {
          const Ui = (0, ei.c)(Wi, ui.id),
            Ri = Object.hasOwn(ii.unlocks, Ui) ? ii.unlocks[Ui] : null,
            mi = Object.hasOwn(ii.counters, Ui) ? ii.counters[Ui] : 0;
          return {
            key: Ui,
            scope: Wi,
            id: ui.id,
            title: ui.title,
            description: ui.description,
            unlockedAt: Ri,
            progress: null === Ri && void 0 !== ui.target ? {
              value: Math.min(mi, ui.target),
              target: ui.target
            } : null
          }
        }));
        Ui.push({
          scope: Wi,
          name: mi,
          current: !0,
          unlocked: Ri(ii, Wi),
          total: li.length,
          achievements: [...li.filter((ii => null !== ii.unlockedAt)), ...li.filter((ii => null === ii.unlockedAt))]
        })
      }
      for (const ei of ii.creatorGames) ei.scope !== (null === ui || void 0 === ui ? void 0 : ui.game.scope) && Ui.push({
        scope: ei.scope,
        name: ei.name,
        current: !1,
        unlocked: Ri(ii, ei.scope),
        total: null,
        achievements: []
      });
      return Ui
    }

    function mi(ii, ui) {
      const Ui = (0, ei.k)(ui);
      if (!Ui || !(0, ei.g)(Ui.scope)) return null;
      const [Ri] = Wi(ii), mi = null !== Ri && void 0 !== Ri && Ri.current && Ri.scope === Ui.scope ? Ri.achievements.find((ii => ii.key === ui)) : void 0;
      return mi ? {
        ...mi,
        gameName: Ri.name
      } : null
    }
  },
  39455: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = 10
  },
  44408: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);