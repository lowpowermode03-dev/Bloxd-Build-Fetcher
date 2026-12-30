export const id = 301;
export const ids = [298, 301];
export const modules = {
  44960: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      g: () => Fm
    });
    Qm(44855);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1523),
      Ym = Qm(42416),
      cm = Qm(44851),
      Km = Qm(42456),
      ym = Qm(44964),
      em = Qm(1375);

    function Fm() {
      const {
        t: mm
      } = (0, nm.A)();
      return (0, em.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: mm("achievements:unverifiedHint"),
        children: mm("achievements:unverified")
      })
    }

    function bm(mm) {
      let {
        snapshot: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, nm.A)(), Xm = am.code, gm = (0, ym.f)(xm);
      return (0, em.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, em.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gm.length ? Qm("achievements:creatorGamesEmpty") : Qm((0, Km.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), gm.map((mm => (0, em.jsxs)("section", {
          className: Om()("AchievementCreatorGame", {
            Current: mm.current
          }),
          children: [(0, em.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, em.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: mm.name
            }), (0, em.jsx)(Fm, {}), (0, em.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === mm.total ? Qm("achievements:creatorUnlockedCount", {
                count: mm.unlocked.toLocaleString(Xm)
              }) : Qm("achievements:unlockedCount", {
                unlocked: mm.unlocked.toLocaleString(Xm),
                total: mm.total.toLocaleString(Xm)
              })
            })]
          }), mm.achievements.map((mm => (0, em.jsx)(Dm, {
            view: mm
          }, mm.key)))]
        }, mm.scope)))]
      })
    }
    const Vm = (0, am.memo)((function(mm) {
      let {
        snapshot: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)();
      return 0 === (0, ym.f)(xm).length ? null : (0, em.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, em.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Qm("achievements:creatorGames")
        }), (0, em.jsx)(bm, {
          snapshot: xm
        })]
      })
    }));

    function Dm(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, nm.A)(), Xm = null === xm.unlockedAt;
      return (0, em.jsxs)(gm.e, {
        level: 2,
        surface: Xm ? "panel" : "card",
        className: Om()("AchievementRow", {
          Locked: Xm
        }),
        children: [(0, em.jsx)(Ym.e, {
          className: "AchievementRowIcon",
          scope: xm.scope,
          id: xm.id,
          locked: Xm
        }), (0, em.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, em.jsx)("span", {
            className: "AchievementRowTitle",
            children: xm.title
          }), (0, em.jsx)("span", {
            className: "AchievementRowDescription",
            children: xm.description
          }), (0, em.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [xm.progress && (0, em.jsx)(cm.d, {
              value: xm.progress.value,
              target: xm.progress.target
            }), null !== xm.unlockedAt && (0, em.jsx)("span", {
              children: Qm("achievements:unlockedOn", {
                date: (0, Km.e)(am.code, xm.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44864: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      f: () => gm
    });
    var am = Qm(5268),
      Xm = Qm(1469),
      Om = Qm(42456),
      nm = Qm(1375);

    function gm(mm) {
      return `AchievementDifficulty-${mm}`
    }

    function Ym(mm) {
      let {
        difficulty: xm,
        labelShown: Qm = !0
      } = mm;
      const {
        t: Ym
      } = (0, Xm.A)(), cm = am.g.indexOf(xm) + 1;
      return (0, nm.jsxs)("span", {
        className: `AchievementDifficultyPips ${gm(xm)}`,
        children: [(0, nm.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: am.g.map(((mm, xm) => (0, nm.jsx)("span", {
            className: xm < cm ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, mm)))
        }), (0, nm.jsx)("span", {
          className: Qm ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Om.o)(Ym, xm)
        })]
      })
    }
  },
  44851: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(1375);

    function gm(mm) {
      let {
        value: xm,
        target: Qm,
        compact: am = !1
      } = mm;
      const {
        t: gm,
        selectedLanguage: Ym
      } = (0, Om.A)(), cm = gm("achievements:progress", {
        value: xm.toLocaleString(Ym.code),
        target: Qm.toLocaleString(Ym.code)
      });
      return (0, nm.jsxs)("div", {
        className: Xm()("AchievementProgress", {
          Compact: am
        }),
        children: [(0, nm.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qm,
          "aria-valuenow": xm,
          "aria-valuetext": cm,
          children: (0, nm.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*xm/Qm)}%`
            }
          })
        }), (0, nm.jsx)("span", {
          className: "AchievementProgressLabel",
          children: cm
        })]
      })
    }
  },
  55058: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Lm
    });
    var am = Qm(39962),
      Xm = Qm(54),
      Om = Qm(454),
      nm = Qm(16),
      gm = Qm(1351),
      Ym = Qm(1361),
      cm = Qm(44834),
      Km = Qm(123),
      ym = Qm(2196),
      em = Qm(44843);

    function Fm(mm) {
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

    function bm(mm, xm) {
      return "moreUnlocks" === mm.kind && "moreUnlocks" === xm.kind ? {
        kind: "moreUnlocks",
        events: [...mm.events, ...xm.events]
      } : "claimed" === mm.kind && "claimed" === xm.kind ? {
        kind: "claimed",
        claimed: (0, em.d)(mm.claimed, xm.claimed)
      } : null
    }
    var Vm = Qm(2212),
      Dm = (Qm(42402), Qm(1349)),
      um = Qm.n(Dm),
      Pm = Qm(5261),
      tm = Qm(42432),
      Jm = Qm(5268),
      Am = Qm(1469),
      Zm = Qm(3169),
      km = Qm(3177),
      om = Qm(44831),
      Sm = Qm(44975),
      Tm = Qm(44960),
      rm = Qm(42416),
      dm = Qm(44864),
      sm = Qm(42456),
      Gm = Qm(44964),
      fm = Qm(4885),
      hm = Qm(1375);

    function Um(mm, xm) {
      var Qm;
      const am = null !== (Qm = (0, Km.b)(xm.companions, mm)) && void 0 !== Qm ? Qm : null,
        Xm = (0, Gm.b)(xm, mm);
      if (Xm) {
        const {
          scope: xm,
          id: Qm,
          title: Om,
          description: nm,
          gameName: gm
        } = Xm;
        return {
          key: mm,
          scope: xm,
          id: Qm,
          title: Om,
          description: nm,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: gm,
          companion: am
        }
      }
      const Om = (0, Pm.m)(mm),
        nm = tm.f.getDefinition(mm);
      return Om && nm ? {
        key: mm,
        scope: Om.scope,
        id: Om.name,
        title: nm.title,
        description: nm.description,
        difficulty: (0, Jm.F)(nm),
        claimXp: (0, Jm.X)(nm),
        reward: tm.f.getReward(mm),
        creatorGameName: null,
        companion: am
      } : (console.warn(`No achievement ${mm} to announce`), null)
    }

    function Nm(mm) {
      return mm.reduce(((mm, xm) => Jm.g.indexOf(xm.difficulty) > Jm.g.indexOf(mm.difficulty) ? xm : mm))
    }

    function wm(mm) {
      return mm.filter((mm => null !== mm && "" !== mm)).join(" \xb7 ")
    }

    function Im(mm, xm, Qm, am, Xm, Om) {
      const nm = am.length.toLocaleString(xm);
      if ("claimed" === Qm.kind) {
        const Xm = wm((0, sm.T)(mm, xm, Qm.claimed.xp, Qm.claimed.rewards)),
          Om = "" === Xm ? null : Xm;
        return 1 === am.length ? {
          name: am[0].title,
          happened: mm("achievements:toastClaimedOne"),
          gains: Om,
          description: null
        } : {
          name: mm("achievements:toastClaimedMany", {
            count: nm
          }),
          happened: null,
          gains: Om,
          description: null
        }
      }
      const gm = function(mm, xm, Qm, am) {
          const Xm = Qm.filter((mm => am.unclaimed.includes(mm.key)));
          let Om = 0;
          for (const cm of Xm) Om += cm.claimXp;
          const nm = mm => am.rewardScopes.includes(mm.scope),
            [gm] = Xm;
          if (1 === Xm.length && gm.reward && !nm(gm)) return (0, sm.M)(mm, xm, Om, [gm.reward], gm.scope);
          const Ym = (0, em.e)(Xm.map((mm => nm(mm) ? mm.reward : null)));
          return (0, sm.M)(mm, xm, Om, Ym, null)
        }(mm, xm, am, Xm),
        Ym = Om && null !== gm ? mm("achievements:toastToClaim", {
          what: gm
        }) : gm;
      if ("backfill" === Qm.kind) return {
        name: (0, sm.I)(mm, xm, Qm.backfill.scope, Qm.backfill.keys),
        happened: null,
        gains: Ym,
        description: null
      };
      if ("unlock" === Qm.kind || 1 === am.length) {
        const [xm] = am;
        if (null !== xm.creatorGameName) return {
          name: xm.title,
          happened: (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsx)(Tm.g, {}), wm([mm("achievements:toastCreator"), xm.creatorGameName])]
          }),
          gains: null,
          description: xm.description
        };
        const Qm = null === xm.companion ? mm("achievements:toastUnlocked") : mm("achievements:toastUnlockedWith", {
          name: xm.companion
        });
        return {
          name: xm.title,
          happened: (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsx)(dm.e, {
              difficulty: xm.difficulty,
              labelShown: !1
            }), Qm]
          }),
          gains: Ym,
          description: `${(0,sm.y)(mm,xm.scope)} \xb7 ${xm.description}`
        }
      }
      return {
        name: mm("achievements:toastMoreUnlocked", {
          count: nm
        }),
        happened: null,
        gains: Ym,
        description: null
      }
    }

    function Em(mm, xm) {
      return "claimed" !== mm.kind && Fm(mm).some((mm => xm.claimable.includes(mm)))
    }

    function Bm(mm) {
      const xm = function(mm, xm) {
        const Qm = Fm(mm).flatMap((mm => {
          var Qm;
          return xm.claimable.includes(mm) && null !== (Qm = Um(mm, xm)) && void 0 !== Qm ? Qm : []
        }));
        return Qm.length > 0 ? Nm(Qm).key : null
      }(mm, cm.achievementClientState.getSnapshot());
      null !== xm && (0, Sm.g)(xm), gm.d.openPageOver(Om.H)
    }
    var pm = Qm(1391),
      lm = Qm(1136),
      Mm = Qm(5252),
      im = Qm(32);
    (0, Vm.h)({
      View: function(mm) {
        let {
          toastKey: xm,
          card: Qm,
          showKeys: am,
          hide: Om
        } = mm;
        const {
          t: nm,
          selectedLanguage: gm
        } = (0, Am.A)(), Ym = (0, om.f)(), cm = Em(Qm, Ym);
        (0, Xm.useEffect)((() => {
          am && cm && ym.i.noteActionShown(xm, km.H)
        }), [xm, Qm, am, cm]);
        const Km = Fm(Qm).flatMap((mm => {
          var xm;
          return null !== (xm = Um(mm, Ym)) && void 0 !== xm ? xm : []
        }));
        if (0 === Km.length) return null;
        const em = Nm(Km),
          {
            name: bm,
            happened: Vm,
            gains: Dm,
            description: Pm
          } = Im(nm, gm.code, Qm, Km, Ym, cm);
        return (0, hm.jsxs)(fm.b, {
          className: um()("NotificationToastNamed AchievementNotificationToast", (0, dm.f)(em.difficulty)),
          children: [(0, hm.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, hm.jsx)(rm.e, {
              className: "AchievementNotificationToastIcon",
              scope: em.scope,
              id: em.id,
              locked: !1
            })
          }), (0, hm.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Pm && void 0 !== Pm ? Pm : void 0,
            children: [(0, hm.jsx)("div", {
              className: "NotificationToastName",
              children: bm
            }), [{
              line: Vm,
              phoneHidden: !1
            }, {
              line: Dm,
              phoneHidden: null !== Vm
            }].map(((mm, xm) => {
              let {
                line: Qm,
                phoneHidden: am
              } = mm;
              return Qm && (0, hm.jsx)("div", {
                className: um()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: am
                }),
                children: (0, hm.jsx)("span", {
                  children: Qm
                })
              }, xm)
            }))]
          }), (0, hm.jsx)(Zm.c, {
            action: cm ? {
              label: nm("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Bm(Qm), Om()
              }
            } : null,
            showKeys: am,
            hide: Om
          })]
        })
      },
      isClaimable: mm => Em(mm, cm.achievementClientState.getSnapshot()),
      show: Bm
    });
    const Wm = "achievementToastsHeldForReplay",
      jm = 5e3,
      qm = new class {
        constructor(mm) {
          this.options = mm, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.oF = [], this.isFeedScheduled = !1, this.replayHolds = !1, this.state = null, this.mayHoldForReplay = !0
        }
        attach(mm) {
          var xm = this;
          this.state = mm;
          const Qm = [mm.onUnlock((mm => {
            this.push(mm)
          })), mm.onBackfill((mm => {
            this.pushBackfill(mm)
          })), mm.onClaimed((mm => {
            this.pushClaimed(mm)
          })), mm.subscribe((() => {
            !0 === mm.getSnapshot().hidden ? (this.clear(), this.keepForLater(null)) : this.announceHeldForReplay()
          })), ym.i.addListener((() => {
            this.scheduleFeed()
          }))];
          this.announceHeldForReplay();
          const am = this.oF.splice(0);
          if (!0 !== mm.getSnapshot().hidden)
            for (const Xm of am) this.announceAgain(Xm);
          return function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const xm of Qm) xm();
            const am = [...xm.waiting, ...xm.pending.map((mm => ({
              kind: "unlock",
              event: mm
            })))];
            xm.clear(), xm.state = null, xm.oF = mm ? am : []
          }
        }
        setReplayHolds(mm) {
          if (this.replayHolds === mm) return;
          if (this.replayHolds = mm, !mm) return this.announceHeldForReplay(), void this.feed();
          const xm = this.pending,
            Qm = this.getCards();
          this.clear();
          for (const am of Qm) this.announceAgain(am);
          this.keepUnlocks(xm)
        }
        setHeld(mm) {
          this.isHeld = mm, this.announceHeldForReplay(), this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((mm => "claimed" === mm.kind)), ym.i.hideAchievements((mm => "claimed" !== mm.kind))
        }
        push(mm) {
          this.replayHolds ? this.keepUnlocks([mm]) : (this.pending.push(mm), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250))
        }
        pushBackfill(mm) {
          this.replayHolds ? this.keepMoreForLater([], [
            [mm.scope, mm.keys]
          ]) : !this.options.isAchievementsMenuOpen() && mm.keys.some(this.options.isAnnounceable) && this.enqueue({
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
        keepUnlocks(mm) {
          if (mm.length > 0) {
            const xm = mm.map((mm => mm.key));
            this.keepMoreForLater(xm, [])
          }
        }
        keepMoreForLater() {
          for (var mm, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
          let [Xm, Om] = Qm;
          const [nm, gm] = null !== (mm = this.options.heldForReplay.load()) && void 0 !== mm ? mm : [
            [],
            []
          ];
          this.keepForLater([
            [...new Set([...nm, ...Xm])],
            [...gm, ...Om]
          ])
        }
        keepForLater(mm) {
          this.mayHoldForReplay = null !== mm, this.options.heldForReplay.save(mm)
        }
        announceHeldForReplay() {
          var mm;
          const xm = null === (mm = this.state) || void 0 === mm ? void 0 : mm.getSnapshot();
          if (!this.mayHoldForReplay || this.replayHolds || this.isHeld || !0 !== (null === xm || void 0 === xm ? void 0 : xm.hasRecord)) return;
          const Qm = this.options.heldForReplay.load();
          if (null === Qm) return void(this.mayHoldForReplay = !1);
          this.keepForLater(null);
          const am = mm => Object.hasOwn(xm.unlocks, mm) && !Object.hasOwn(xm.claims, mm),
            [Xm, Om] = Qm;
          for (const gm of Xm.filter(am)) {
            var nm;
            this.push({
              key: gm,
              unlockedAt: xm.unlocks[gm],
              companion: null !== (nm = (0, Km.b)(xm.companions, gm)) && void 0 !== nm ? nm : null
            })
          }
          for (const [gm, Ym] of Om) {
            const mm = Ym.filter(am);
            mm.length > 0 && this.pushBackfill({
              scope: gm,
              keys: mm
            })
          }
        }
        announceAgain(mm) {
          switch (mm.kind) {
            case "unlock":
              this.push(mm.event);
              break;
            case "moreUnlocks":
              for (const xm of mm.events) this.push(xm);
              break;
            case "backfill":
              this.pushBackfill(mm.backfill);
              break;
            case "claimed":
              this.pushClaimed(mm.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], ym.i.hideAchievements((() => !0))
        }
        flush() {
          const mm = this.pending.filter((mm => {
            var xm, Qm, am;
            return this.options.isAnnounceable(mm.key) && (null === (xm = null === (Qm = (am = this.options).announcesUnlock) || void 0 === Qm ? void 0 : Qm.call(am, mm.key)) || void 0 === xm || xm)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const xm of mm) {
              const mm = this.getCards(),
                Qm = mm.filter((mm => "unlock" === mm.kind)).length < 3 && !mm.some((mm => "moreUnlocks" === mm.kind));
              this.enqueue(Qm ? {
                kind: "unlock",
                event: xm
              } : {
                kind: "moreUnlocks",
                events: [xm]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return ym.i.getToasts().flatMap((mm => "achievement" === mm.kind ? [mm.card] : []))
        }
        enqueue(mm) {
          for (const [xm, Qm] of this.waiting.entries()) {
            const am = bm(Qm, mm);
            if (am) return void(this.waiting[xm] = am)
          }
          this.waiting.push(mm), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && !this.replayHolds && (this.waiting = this.waiting.filter((mm => !!Fm(mm).some(this.options.isAnnounceable) && !ym.i.joinAchievement((xm => bm(xm, mm))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && ym.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [mm, ...xm] = this.waiting;
              this.waiting = xm, ym.i.showAchievement("moreUnlocks" === mm.kind && 1 === mm.events.length ? {
                kind: "unlock",
                event: mm.events[0]
              } : mm)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, Ym.o)(gm.d.stack(), Om.H),
        isAnnounceable: mm => null !== Um(mm, cm.achievementClientState.getSnapshot()),
        announcesUnlock: Mm.g,
        getShownLimit: () => nm.e.get("isTouchScreen") ? 2 : 3,
        heldForReplay: {
          load: () => im.i.getItem(Wm),
          save: mm => {
            null === mm ? im.i.removeItem(Wm) : im.i.setItem(Wm, mm)
          }
        }
      });

    function zm(mm) {
      let {
        replayHolds: xm = !1
      } = mm;
      const {
        loadingOverlayVisible: Qm,
        menuStack: am,
        deathScreenShown: gm
      } = (0, nm.s)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), Km = function(mm) {
        const xm = (0, lm.k)(pm.v) && mm,
          [Qm, am] = (0, Xm.useState)(!1);
        return (0, Xm.useEffect)((() => {
          if (!xm) return void am(!1);
          const mm = setTimeout((() => {
            am(!0)
          }), jm);
          return () => {
            clearTimeout(mm)
          }
        }), [xm]), xm && !Qm
      }(gm), ym = (0, Ym.o)(am, Om.H);
      (0, Xm.useEffect)((() => {
        qm.setReplayHolds(xm)
      }), [xm]), (0, Xm.useEffect)((() => {
        qm.setHeld(Qm || ym || Km)
      }), [Qm, ym, Km]);
      const em = (0, Xm.useRef)(Km);
      return em.current = Km, (0, Xm.useEffect)((() => {
        const mm = qm.attach(cm.achievementClientState);
        return () => {
          mm(em.current)
        }
      }), []), (0, Xm.useEffect)((() => {
        ym && qm.achievementsMenuOpened()
      }), [ym]), null
    }

    function Lm() {
      return (0, hm.jsx)(zm, {
        replayHolds: (0, am.d)()
      })
    }
  },
  44831: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      f: () => cm,
      i: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(44834);

    function Om(mm) {
      let {
        achRarities: xm
      } = mm;
      return new Map(Object.entries(xm).map((mm => {
        let [xm, {
          achPercent: Qm,
          achTier: am
        }] = mm;
        return [xm, {
          percent: Qm,
          tier: am
        }]
      })))
    }
    var nm = Qm(1994),
      gm = Qm(1397),
      Ym = Qm(16);

    function cm() {
      const [mm, xm] = (0, am.useState)((() => Xm.achievementClientState.getSnapshot()));
      return (0, am.useEffect)((() => (xm(Xm.achievementClientState.getSnapshot()), Xm.achievementClientState.subscribe((() => {
        xm(Xm.achievementClientState.getSnapshot())
      })))), []), mm
    }
    const Km = new class {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = mm, this.now = xm, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(Om(mm))
        }), (mm => {
          console.error("Failed to load achievement rarities", mm)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(mm) {
        this.mocked = !0, this.set(Om(mm))
      }
      set(mm) {
        this.rarities = mm;
        for (const xm of this.listeners) xm()
      }
    }((async () => nm.b.makeSocialApiRequest("/social/get-achievement-rarity", await gm.userContextManager.getCurrentUserContext())));

    function ym() {
      const [mm, xm] = (0, am.useState)((() => Km.get()));
      return (0, am.useEffect)((() => (Km.load(), xm(Km.get()), Km.subscribe((() => {
        xm(Km.get())
      })))), []), mm
    }
    const em = (0, am.createContext)(null);

    function Fm() {
      const mm = (0, am.useContext)(em),
        {
          gameState: xm
        } = (0, Ym.s)(["gameState"]),
        {
          hasRecord: Qm
        } = cm();
      return null !== mm && void 0 !== mm ? mm : "inGame" === xm && Qm
    }
  },
  44975: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => nm,
      g: () => Om
    });
    const am = 5e3;
    let Xm = null;

    function Om(mm) {
      Xm = {
        key: mm,
        atMs: performance.now()
      }
    }

    function nm() {
      return Xm && performance.now() - Xm.atMs < am ? Xm.key : null
    }

    function gm() {
      Xm = null
    }
  },
  44964: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      f: () => Om
    });
    var am = Qm(5261);

    function Xm(mm, xm) {
      let Qm = 0;
      for (const Om in mm.unlocks) {
        var Xm;
        (null === (Xm = (0, am.m)(Om)) || void 0 === Xm ? void 0 : Xm.scope) === xm && Qm++
      }
      return Qm
    }

    function Om(mm) {
      const {
        creatorSet: xm
      } = mm, Qm = [];
      if (xm) {
        const {
          scope: Om,
          name: nm
        } = xm.game, gm = xm.achievements.map((xm => {
          const Qm = (0, am.h)(Om, xm.id),
            Xm = Object.hasOwn(mm.unlocks, Qm) ? mm.unlocks[Qm] : null,
            nm = Object.hasOwn(mm.counters, Qm) ? mm.counters[Qm] : 0;
          return {
            key: Qm,
            scope: Om,
            id: xm.id,
            title: xm.title,
            description: xm.description,
            unlockedAt: Xm,
            progress: null === Xm && void 0 !== xm.target ? {
              value: Math.min(nm, xm.target),
              target: xm.target
            } : null
          }
        }));
        Qm.push({
          scope: Om,
          name: nm,
          current: !0,
          unlocked: Xm(mm, Om),
          total: gm.length,
          achievements: [...gm.filter((mm => null !== mm.unlockedAt)), ...gm.filter((mm => null === mm.unlockedAt))]
        })
      }
      for (const am of mm.creatorGames) am.scope !== (null === xm || void 0 === xm ? void 0 : xm.game.scope) && Qm.push({
        scope: am.scope,
        name: am.name,
        current: !1,
        unlocked: Xm(mm, am.scope),
        total: null,
        achievements: []
      });
      return Qm
    }

    function nm(mm, xm) {
      const Qm = (0, am.m)(xm);
      if (!Qm || !(0, am.j)(Qm.scope)) return null;
      const [Xm] = Om(mm), nm = null !== Xm && void 0 !== Xm && Xm.current && Xm.scope === Qm.scope ? Xm.achievements.find((mm => mm.key === xm)) : void 0;
      return nm ? {
        ...nm,
        gameName: Xm.name
      } : null
    }
  },
  39912: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = 10
  },
  44855: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);