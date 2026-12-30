export const id = 301;
export const ids = [298, 301];
export const modules = {
  45374: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      i: () => SD
    });
    aD(45285);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1583),
      nD = aD(42823),
      sD = aD(45283),
      ID = aD(42854),
      uD = aD(45381),
      yD = aD(1435);

    function SD() {
      const {
        t: DD
      } = (0, TD.H)();
      return (0, yD.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: DD("achievements:unverifiedHint"),
        children: DD("achievements:unverified")
      })
    }

    function CD(DD) {
      let {
        snapshot: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, TD.H)(), mD = cD.code, vD = (0, uD.e)(ED);
      return (0, yD.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, yD.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === vD.length ? aD("achievements:creatorGamesEmpty") : aD((0, ID.T)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), vD.map((DD => (0, yD.jsxs)("section", {
          className: kD()("AchievementCreatorGame", {
            Current: DD.current
          }),
          children: [(0, yD.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, yD.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: DD.name
            }), (0, yD.jsx)(SD, {}), (0, yD.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === DD.total ? aD("achievements:creatorUnlockedCount", {
                count: DD.unlocked.toLocaleString(mD)
              }) : aD("achievements:unlockedCount", {
                unlocked: DD.unlocked.toLocaleString(mD),
                total: DD.total.toLocaleString(mD)
              })
            })]
          }), DD.achievements.map((DD => (0, yD.jsx)(jD, {
            view: DD
          }, DD.key)))]
        }, DD.scope)))]
      })
    }
    const FD = (0, cD.memo)((function(DD) {
      let {
        snapshot: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)();
      return 0 === (0, uD.e)(ED).length ? null : (0, yD.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, yD.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: aD("achievements:creatorGames")
        }), (0, yD.jsx)(CD, {
          snapshot: ED
        })]
      })
    }));

    function jD(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, TD.H)(), mD = null === ED.unlockedAt;
      return (0, yD.jsxs)(vD.c, {
        level: 2,
        surface: mD ? "panel" : "card",
        className: kD()("AchievementRow", {
          Locked: mD
        }),
        children: [(0, yD.jsx)(nD.d, {
          className: "AchievementRowIcon",
          scope: ED.scope,
          id: ED.id,
          locked: mD
        }), (0, yD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, yD.jsx)("span", {
            className: "AchievementRowTitle",
            children: ED.title
          }), (0, yD.jsx)("span", {
            className: "AchievementRowDescription",
            children: ED.description
          }), (0, yD.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ED.progress && (0, yD.jsx)(sD.e, {
              value: ED.progress.value,
              target: ED.progress.target
            }), null !== ED.unlockedAt && (0, yD.jsx)("span", {
              children: aD("achievements:unlockedOn", {
                date: (0, ID.c)(cD.code, ED.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45292: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      e: () => vD
    });
    var cD = aD(5182),
      mD = aD(1522),
      kD = aD(42854),
      TD = aD(1435);

    function vD(DD) {
      return `AchievementDifficulty-${DD}`
    }

    function nD(DD) {
      let {
        difficulty: ED,
        labelShown: aD = !0
      } = DD;
      const {
        t: nD
      } = (0, mD.H)(), sD = cD.e.indexOf(ED) + 1;
      return (0, TD.jsxs)("span", {
        className: `AchievementDifficultyPips ${vD(ED)}`,
        children: [(0, TD.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: cD.e.map(((DD, ED) => (0, TD.jsx)("span", {
            className: ED < sD ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, DD)))
        }), (0, TD.jsx)("span", {
          className: aD ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, kD.n)(nD, ED)
        })]
      })
    }
  },
  45283: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(1435);

    function vD(DD) {
      let {
        value: ED,
        target: aD,
        compact: cD = !1
      } = DD;
      const {
        t: vD,
        selectedLanguage: nD
      } = (0, kD.H)(), sD = vD("achievements:progress", {
        value: ED.toLocaleString(nD.code),
        target: aD.toLocaleString(nD.code)
      });
      return (0, TD.jsxs)("div", {
        className: mD()("AchievementProgress", {
          Compact: cD
        }),
        children: [(0, TD.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aD,
          "aria-valuenow": ED,
          "aria-valuetext": sD,
          children: (0, TD.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ED/aD)}%`
            }
          })
        }), (0, TD.jsx)("span", {
          className: "AchievementProgressLabel",
          children: sD
        })]
      })
    }
  },
  55500: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => pD
    });
    var cD = aD(40291),
      mD = aD(70),
      kD = aD(442),
      TD = aD(25),
      vD = aD(1407),
      nD = aD(1415),
      sD = aD(45266),
      ID = aD(140),
      uD = aD(2255),
      yD = aD(45273);

    function SD(DD) {
      switch (DD.kind) {
        case "unlock":
          return [DD.event.key];
        case "moreUnlocks":
          return DD.events.map((DD => DD.key));
        case "backfill":
          return DD.backfill.keys;
        case "claimed":
          return DD.claimed.keys
      }
    }

    function CD(DD, ED) {
      return "moreUnlocks" === DD.kind && "moreUnlocks" === ED.kind ? {
        kind: "moreUnlocks",
        events: [...DD.events, ...ED.events]
      } : "claimed" === DD.kind && "claimed" === ED.kind ? {
        kind: "claimed",
        claimed: (0, yD.d)(DD.claimed, ED.claimed)
      } : null
    }
    var FD = aD(2273),
      jD = (aD(42806), aD(1399)),
      VD = aD.n(jD),
      eD = aD(5173),
      bD = aD(42840),
      WD = aD(5182),
      wD = aD(1522),
      MD = aD(3207),
      AD = aD(3209),
      PD = aD(45263),
      ND = aD(45389),
      GD = aD(45374),
      tD = aD(42823),
      KD = aD(45292),
      HD = aD(42854),
      QD = aD(45381),
      rD = aD(4797),
      qD = aD(1435);

    function BD(DD, ED) {
      var aD;
      const cD = null !== (aD = (0, ID.b)(ED.companions, DD)) && void 0 !== aD ? aD : null,
        mD = (0, QD.b)(ED, DD);
      if (mD) {
        const {
          scope: ED,
          id: aD,
          title: kD,
          description: TD,
          gameName: vD
        } = mD;
        return {
          key: DD,
          scope: ED,
          id: aD,
          title: kD,
          description: TD,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: vD,
          companion: cD
        }
      }
      const kD = (0, eD.k)(DD),
        TD = bD.d.getDefinition(DD);
      return kD && TD ? {
        key: DD,
        scope: kD.scope,
        id: kD.name,
        title: TD.title,
        description: TD.description,
        difficulty: (0, WD.K)(TD),
        claimXp: (0, WD._)(TD),
        reward: bD.d.getReward(DD),
        creatorGameName: null,
        companion: cD
      } : (console.warn(`No achievement ${DD} to announce`), null)
    }

    function JD(DD) {
      return DD.reduce(((DD, ED) => WD.e.indexOf(ED.difficulty) > WD.e.indexOf(DD.difficulty) ? ED : DD))
    }

    function RD(DD) {
      return DD.filter((DD => null !== DD && "" !== DD)).join(" \xb7 ")
    }

    function XD(DD, ED, aD, cD, mD, kD) {
      const TD = cD.length.toLocaleString(ED);
      if ("claimed" === aD.kind) {
        const mD = RD((0, HD.Q)(DD, ED, aD.claimed.xp, aD.claimed.rewards)),
          kD = "" === mD ? null : mD;
        return 1 === cD.length ? {
          name: cD[0].title,
          happened: DD("achievements:toastClaimedOne"),
          gains: kD,
          description: null
        } : {
          name: DD("achievements:toastClaimedMany", {
            count: TD
          }),
          happened: null,
          gains: kD,
          description: null
        }
      }
      const vD = function(DD, ED, aD, cD) {
          const mD = aD.filter((DD => cD.unclaimed.includes(DD.key)));
          let kD = 0;
          for (const sD of mD) kD += sD.claimXp;
          const TD = DD => cD.rewardScopes.includes(DD.scope),
            [vD] = mD;
          if (1 === mD.length && vD.reward && !TD(vD)) return (0, HD.J)(DD, ED, kD, [vD.reward], vD.scope);
          const nD = (0, yD.g)(mD.map((DD => TD(DD) ? DD.reward : null)));
          return (0, HD.J)(DD, ED, kD, nD, null)
        }(DD, ED, cD, mD),
        nD = kD && null !== vD ? DD("achievements:toastToClaim", {
          what: vD
        }) : vD;
      if ("backfill" === aD.kind) return {
        name: (0, HD.F)(DD, ED, aD.backfill.scope, aD.backfill.keys),
        happened: null,
        gains: nD,
        description: null
      };
      if ("unlock" === aD.kind || 1 === cD.length) {
        const [ED] = cD;
        if (null !== ED.creatorGameName) return {
          name: ED.title,
          happened: (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(GD.i, {}), RD([DD("achievements:toastCreator"), ED.creatorGameName])]
          }),
          gains: null,
          description: ED.description
        };
        const aD = null === ED.companion ? DD("achievements:toastUnlocked") : DD("achievements:toastUnlockedWith", {
          name: ED.companion
        });
        return {
          name: ED.title,
          happened: (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(KD.c, {
              difficulty: ED.difficulty,
              labelShown: !1
            }), aD]
          }),
          gains: nD,
          description: `${(0,HD.w)(DD,ED.scope)} \xb7 ${ED.description}`
        }
      }
      return {
        name: DD("achievements:toastMoreUnlocked", {
          count: TD
        }),
        happened: null,
        gains: nD,
        description: null
      }
    }

    function oD(DD, ED) {
      return "claimed" !== DD.kind && SD(DD).some((DD => ED.claimable.includes(DD)))
    }

    function LD(DD) {
      const ED = function(DD, ED) {
        const aD = SD(DD).flatMap((DD => {
          var aD;
          return ED.claimable.includes(DD) && null !== (aD = BD(DD, ED)) && void 0 !== aD ? aD : []
        }));
        return aD.length > 0 ? JD(aD).key : null
      }(DD, sD.achievementClientState.getSnapshot());
      null !== ED && (0, ND.g)(ED), vD.f.openPageOver(kD.G)
    }
    var xD = aD(1450),
      iD = aD(1170),
      zD = aD(5162),
      fD = aD(44);
    (0, FD.l)({
      View: function(DD) {
        let {
          toastKey: ED,
          card: aD,
          showKeys: cD,
          hide: kD
        } = DD;
        const {
          t: TD,
          selectedLanguage: vD
        } = (0, wD.H)(), nD = (0, PD.h)(), sD = oD(aD, nD);
        (0, mD.useEffect)((() => {
          cD && sD && uD.h.noteActionShown(ED, AD.K)
        }), [ED, aD, cD, sD]);
        const ID = SD(aD).flatMap((DD => {
          var ED;
          return null !== (ED = BD(DD, nD)) && void 0 !== ED ? ED : []
        }));
        if (0 === ID.length) return null;
        const yD = JD(ID),
          {
            name: CD,
            happened: FD,
            gains: jD,
            description: eD
          } = XD(TD, vD.code, aD, ID, nD, sD);
        return (0, qD.jsxs)(rD.d, {
          className: VD()("NotificationToastNamed AchievementNotificationToast", (0, KD.e)(yD.difficulty)),
          children: [(0, qD.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, qD.jsx)(tD.d, {
              className: "AchievementNotificationToastIcon",
              scope: yD.scope,
              id: yD.id,
              locked: !1
            })
          }), (0, qD.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== eD && void 0 !== eD ? eD : void 0,
            children: [(0, qD.jsx)("div", {
              className: "NotificationToastName",
              children: CD
            }), [{
              line: FD,
              phoneHidden: !1
            }, {
              line: jD,
              phoneHidden: null !== FD
            }].map(((DD, ED) => {
              let {
                line: aD,
                phoneHidden: cD
              } = DD;
              return aD && (0, qD.jsx)("div", {
                className: VD()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: cD
                }),
                children: (0, qD.jsx)("span", {
                  children: aD
                })
              }, ED)
            }))]
          }), (0, qD.jsx)(MD.d, {
            action: sD ? {
              label: TD("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                LD(aD), kD()
              }
            } : null,
            showKeys: cD,
            hide: kD
          })]
        })
      },
      isClaimable: DD => oD(DD, sD.achievementClientState.getSnapshot()),
      show: LD
    });
    const lD = "achievementToastsHeldForReplay",
      hD = 5e3,
      YD = new class {
        constructor(DD) {
          this.options = DD, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.fC = [], this.isFeedScheduled = !1, this.replayHolds = !1, this.state = null, this.mayHoldForReplay = !0
        }
        attach(DD) {
          var ED = this;
          this.state = DD;
          const aD = [DD.onUnlock((DD => {
            this.push(DD)
          })), DD.onBackfill((DD => {
            this.pushBackfill(DD)
          })), DD.onClaimed((DD => {
            this.pushClaimed(DD)
          })), DD.subscribe((() => {
            !0 === DD.getSnapshot().hidden ? (this.clear(), this.keepForLater(null)) : this.announceHeldForReplay()
          })), uD.h.addListener((() => {
            this.scheduleFeed()
          }))];
          this.announceHeldForReplay();
          const cD = this.fC.splice(0);
          if (!0 !== DD.getSnapshot().hidden)
            for (const mD of cD) this.announceAgain(mD);
          return function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const ED of aD) ED();
            const cD = [...ED.waiting, ...ED.pending.map((DD => ({
              kind: "unlock",
              event: DD
            })))];
            ED.clear(), ED.state = null, ED.fC = DD ? cD : []
          }
        }
        setReplayHolds(DD) {
          if (this.replayHolds === DD) return;
          if (this.replayHolds = DD, !DD) return this.announceHeldForReplay(), void this.feed();
          const ED = this.pending,
            aD = this.getCards();
          this.clear();
          for (const cD of aD) this.announceAgain(cD);
          this.keepUnlocks(ED)
        }
        setHeld(DD) {
          this.isHeld = DD, this.announceHeldForReplay(), this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((DD => "claimed" === DD.kind)), uD.h.hideAchievements((DD => "claimed" !== DD.kind))
        }
        push(DD) {
          this.replayHolds ? this.keepUnlocks([DD]) : (this.pending.push(DD), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250))
        }
        pushBackfill(DD) {
          this.replayHolds ? this.keepMoreForLater([], [
            [DD.scope, DD.keys]
          ]) : !this.options.isAchievementsMenuOpen() && DD.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: DD
          })
        }
        pushClaimed(DD) {
          DD.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: DD
          })
        }
        keepUnlocks(DD) {
          if (DD.length > 0) {
            const ED = DD.map((DD => DD.key));
            this.keepMoreForLater(ED, [])
          }
        }
        keepMoreForLater() {
          for (var DD, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
          let [mD, kD] = aD;
          const [TD, vD] = null !== (DD = this.options.heldForReplay.load()) && void 0 !== DD ? DD : [
            [],
            []
          ];
          this.keepForLater([
            [...new Set([...TD, ...mD])],
            [...vD, ...kD]
          ])
        }
        keepForLater(DD) {
          this.mayHoldForReplay = null !== DD, this.options.heldForReplay.save(DD)
        }
        announceHeldForReplay() {
          var DD;
          const ED = null === (DD = this.state) || void 0 === DD ? void 0 : DD.getSnapshot();
          if (!this.mayHoldForReplay || this.replayHolds || this.isHeld || !0 !== (null === ED || void 0 === ED ? void 0 : ED.hasRecord)) return;
          const aD = this.options.heldForReplay.load();
          if (null === aD) return void(this.mayHoldForReplay = !1);
          this.keepForLater(null);
          const cD = DD => Object.hasOwn(ED.unlocks, DD) && !Object.hasOwn(ED.claims, DD),
            [mD, kD] = aD;
          for (const vD of mD.filter(cD)) {
            var TD;
            this.push({
              key: vD,
              unlockedAt: ED.unlocks[vD],
              companion: null !== (TD = (0, ID.b)(ED.companions, vD)) && void 0 !== TD ? TD : null
            })
          }
          for (const [vD, nD] of kD) {
            const DD = nD.filter(cD);
            DD.length > 0 && this.pushBackfill({
              scope: vD,
              keys: DD
            })
          }
        }
        announceAgain(DD) {
          switch (DD.kind) {
            case "unlock":
              this.push(DD.event);
              break;
            case "moreUnlocks":
              for (const ED of DD.events) this.push(ED);
              break;
            case "backfill":
              this.pushBackfill(DD.backfill);
              break;
            case "claimed":
              this.pushClaimed(DD.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], uD.h.hideAchievements((() => !0))
        }
        flush() {
          const DD = this.pending.filter((DD => {
            var ED, aD, cD;
            return this.options.isAnnounceable(DD.key) && (null === (ED = null === (aD = (cD = this.options).announcesUnlock) || void 0 === aD ? void 0 : aD.call(cD, DD.key)) || void 0 === ED || ED)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const ED of DD) {
              const DD = this.getCards(),
                aD = DD.filter((DD => "unlock" === DD.kind)).length < 3 && !DD.some((DD => "moreUnlocks" === DD.kind));
              this.enqueue(aD ? {
                kind: "unlock",
                event: ED
              } : {
                kind: "moreUnlocks",
                events: [ED]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return uD.h.getToasts().flatMap((DD => "achievement" === DD.kind ? [DD.card] : []))
        }
        enqueue(DD) {
          for (const [ED, aD] of this.waiting.entries()) {
            const cD = CD(aD, DD);
            if (cD) return void(this.waiting[ED] = cD)
          }
          this.waiting.push(DD), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && !this.replayHolds && (this.waiting = this.waiting.filter((DD => !!SD(DD).some(this.options.isAnnounceable) && !uD.h.joinAchievement((ED => CD(ED, DD))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && uD.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [DD, ...ED] = this.waiting;
              this.waiting = ED, uD.h.showAchievement("moreUnlocks" === DD.kind && 1 === DD.events.length ? {
                kind: "unlock",
                event: DD.events[0]
              } : DD)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, nD.g)(vD.f.stack(), kD.G),
        isAnnounceable: DD => null !== BD(DD, sD.achievementClientState.getSnapshot()),
        announcesUnlock: zD.e,
        getShownLimit: () => TD.d.get("isTouchScreen") ? 2 : 3,
        heldForReplay: {
          load: () => fD.j.getItem(lD),
          save: DD => {
            null === DD ? fD.j.removeItem(lD) : fD.j.setItem(lD, DD)
          }
        }
      });

    function UD(DD) {
      let {
        replayHolds: ED = !1
      } = DD;
      const {
        loadingOverlayVisible: aD,
        menuStack: cD,
        deathScreenShown: vD
      } = (0, TD.n)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), ID = function(DD) {
        const ED = (0, iD.k)(xD.o) && DD,
          [aD, cD] = (0, mD.useState)(!1);
        return (0, mD.useEffect)((() => {
          if (!ED) return void cD(!1);
          const DD = setTimeout((() => {
            cD(!0)
          }), hD);
          return () => {
            clearTimeout(DD)
          }
        }), [ED]), ED && !aD
      }(vD), uD = (0, nD.g)(cD, kD.G);
      (0, mD.useEffect)((() => {
        YD.setReplayHolds(ED)
      }), [ED]), (0, mD.useEffect)((() => {
        YD.setHeld(aD || uD || ID)
      }), [aD, uD, ID]);
      const yD = (0, mD.useRef)(ID);
      return yD.current = ID, (0, mD.useEffect)((() => {
        const DD = YD.attach(sD.achievementClientState);
        return () => {
          DD(yD.current)
        }
      }), []), (0, mD.useEffect)((() => {
        uD && YD.achievementsMenuOpened()
      }), [uD]), null
    }

    function pD() {
      return (0, qD.jsx)(UD, {
        replayHolds: (0, cD.e)()
      })
    }
  },
  45263: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      h: () => sD,
      k: () => SD
    });
    var cD = aD(70),
      mD = aD(45266);

    function kD(DD) {
      let {
        achRarities: ED
      } = DD;
      return new Map(Object.entries(ED).map((DD => {
        let [ED, {
          achPercent: aD,
          achTier: cD
        }] = DD;
        return [ED, {
          percent: aD,
          tier: cD
        }]
      })))
    }
    var TD = aD(2062),
      vD = aD(1456),
      nD = aD(25);

    function sD() {
      const [DD, ED] = (0, cD.useState)((() => mD.achievementClientState.getSnapshot()));
      return (0, cD.useEffect)((() => (ED(mD.achievementClientState.getSnapshot()), mD.achievementClientState.subscribe((() => {
        ED(mD.achievementClientState.getSnapshot())
      })))), []), DD
    }
    const ID = new class {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = DD, this.now = ED, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      load() {
        const DD = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
          this.mocked || this.set(kD(DD))
        }), (DD => {
          console.error("Failed to load achievement rarities", DD)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(DD) {
        this.mocked = !0, this.set(kD(DD))
      }
      set(DD) {
        this.rarities = DD;
        for (const ED of this.listeners) ED()
      }
    }((async () => TD.b.makeSocialApiRequest("/social/get-achievement-rarity", await vD.userContextManager.getCurrentUserContext())));

    function uD() {
      const [DD, ED] = (0, cD.useState)((() => ID.get()));
      return (0, cD.useEffect)((() => (ID.load(), ED(ID.get()), ID.subscribe((() => {
        ED(ID.get())
      })))), []), DD
    }
    const yD = (0, cD.createContext)(null);

    function SD() {
      const DD = (0, cD.useContext)(yD),
        {
          gameState: ED
        } = (0, nD.n)(["gameState"]),
        {
          hasRecord: aD
        } = sD();
      return null !== DD && void 0 !== DD ? DD : "inGame" === ED && aD
    }
  },
  45389: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      c: () => TD,
      g: () => kD
    });
    const cD = 5e3;
    let mD = null;

    function kD(DD) {
      mD = {
        key: DD,
        atMs: performance.now()
      }
    }

    function TD() {
      return mD && performance.now() - mD.atMs < cD ? mD.key : null
    }

    function vD() {
      mD = null
    }
  },
  45381: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => kD
    });
    var cD = aD(5173);

    function mD(DD, ED) {
      let aD = 0;
      for (const kD in DD.unlocks) {
        var mD;
        (null === (mD = (0, cD.k)(kD)) || void 0 === mD ? void 0 : mD.scope) === ED && aD++
      }
      return aD
    }

    function kD(DD) {
      const {
        creatorSet: ED
      } = DD, aD = [];
      if (ED) {
        const {
          scope: kD,
          name: TD
        } = ED.game, vD = ED.achievements.map((ED => {
          const aD = (0, cD.f)(kD, ED.id),
            mD = Object.hasOwn(DD.unlocks, aD) ? DD.unlocks[aD] : null,
            TD = Object.hasOwn(DD.counters, aD) ? DD.counters[aD] : 0;
          return {
            key: aD,
            scope: kD,
            id: ED.id,
            title: ED.title,
            description: ED.description,
            unlockedAt: mD,
            progress: null === mD && void 0 !== ED.target ? {
              value: Math.min(TD, ED.target),
              target: ED.target
            } : null
          }
        }));
        aD.push({
          scope: kD,
          name: TD,
          current: !0,
          unlocked: mD(DD, kD),
          total: vD.length,
          achievements: [...vD.filter((DD => null !== DD.unlockedAt)), ...vD.filter((DD => null === DD.unlockedAt))]
        })
      }
      for (const cD of DD.creatorGames) cD.scope !== (null === ED || void 0 === ED ? void 0 : ED.game.scope) && aD.push({
        scope: cD.scope,
        name: cD.name,
        current: !1,
        unlocked: mD(DD, cD.scope),
        total: null,
        achievements: []
      });
      return aD
    }

    function TD(DD, ED) {
      const aD = (0, cD.k)(ED);
      if (!aD || !(0, cD.j)(aD.scope)) return null;
      const [mD] = kD(DD), TD = null !== mD && void 0 !== mD && mD.current && mD.scope === aD.scope ? mD.achievements.find((DD => DD.key === ED)) : void 0;
      return TD ? {
        ...TD,
        gameName: mD.name
      } : null
    }
  },
  40229: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = 10
  },
  45285: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);