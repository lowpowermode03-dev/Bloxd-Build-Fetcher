export const id = 290;
export const ids = [287, 290];
export const modules = {
  44085: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      d: () => LE
    });
    XE(44007);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1607),
      DE = XE(41536),
      qE = XE(44002),
      CE = XE(41565),
      IE = XE(44088),
      cE = XE(1412);

    function LE() {
      const {
        t: EE
      } = (0, lE.F)();
      return (0, cE.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: EE("achievements:unverifiedHint"),
        children: EE("achievements:unverified")
      })
    }

    function ME(EE) {
      let {
        snapshot: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, lE.F)(), OE = uE.code, UE = (0, IE.h)(mE);
      return (0, cE.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, cE.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === UE.length ? XE("achievements:creatorGamesEmpty") : XE((0, CE.X)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), UE.map((EE => (0, cE.jsxs)("section", {
          className: pE()("AchievementCreatorGame", {
            Current: EE.current
          }),
          children: [(0, cE.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, cE.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: EE.name
            }), (0, cE.jsx)(LE, {}), (0, cE.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === EE.total ? XE("achievements:creatorUnlockedCount", {
                count: EE.unlocked.toLocaleString(OE)
              }) : XE("achievements:unlockedCount", {
                unlocked: EE.unlocked.toLocaleString(OE),
                total: EE.total.toLocaleString(OE)
              })
            })]
          }), EE.achievements.map((EE => (0, cE.jsx)(AE, {
            view: EE
          }, EE.key)))]
        }, EE.scope)))]
      })
    }
    const eE = (0, uE.memo)((function(EE) {
      let {
        snapshot: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)();
      return 0 === (0, IE.h)(mE).length ? null : (0, cE.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, cE.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: XE("achievements:creatorGames")
        }), (0, cE.jsx)(ME, {
          snapshot: mE
        })]
      })
    }));

    function AE(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, lE.F)(), OE = null === mE.unlockedAt;
      return (0, cE.jsxs)(UE.e, {
        level: 2,
        surface: OE ? "panel" : "card",
        className: pE()("AchievementRow", {
          Locked: OE
        }),
        children: [(0, cE.jsx)(DE.d, {
          className: "AchievementRowIcon",
          scope: mE.scope,
          id: mE.id,
          locked: OE
        }), (0, cE.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, cE.jsx)("span", {
            className: "AchievementRowTitle",
            children: mE.title
          }), (0, cE.jsx)("span", {
            className: "AchievementRowDescription",
            children: mE.description
          }), (0, cE.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [mE.progress && (0, cE.jsx)(qE.b, {
              value: mE.progress.value,
              target: mE.progress.target
            }), null !== mE.unlockedAt && (0, cE.jsx)("span", {
              children: XE("achievements:unlockedOn", {
                date: (0, CE.c)(uE.code, mE.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44011: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      g: () => UE
    });
    var uE = XE(4444),
      OE = XE(1530),
      pE = XE(41565),
      lE = XE(1412);

    function UE(EE) {
      return `AchievementDifficulty-${EE}`
    }

    function DE(EE) {
      let {
        difficulty: mE,
        labelShown: XE = !0
      } = EE;
      const {
        t: DE
      } = (0, OE.F)(), qE = uE.d.indexOf(mE) + 1;
      return (0, lE.jsxs)("span", {
        className: `AchievementDifficultyPips ${UE(mE)}`,
        children: [(0, lE.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: uE.d.map(((EE, mE) => (0, lE.jsx)("span", {
            className: mE < qE ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, EE)))
        }), (0, lE.jsx)("span", {
          className: XE ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, pE.o)(DE, mE)
        })]
      })
    }
  },
  44002: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(1412);

    function UE(EE) {
      let {
        value: mE,
        target: XE,
        compact: uE = !1
      } = EE;
      const {
        t: UE,
        selectedLanguage: DE
      } = (0, pE.F)(), qE = UE("achievements:progress", {
        value: mE.toLocaleString(DE.code),
        target: XE.toLocaleString(DE.code)
      });
      return (0, lE.jsxs)("div", {
        className: OE()("AchievementProgress", {
          Compact: uE
        }),
        children: [(0, lE.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": XE,
          "aria-valuenow": mE,
          "aria-valuetext": qE,
          children: (0, lE.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*mE/XE)}%`
            }
          })
        }), (0, lE.jsx)("span", {
          className: "AchievementProgressLabel",
          children: qE
        })]
      })
    }
  },
  53972: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => wE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(25),
      lE = XE(1394),
      UE = XE(1401),
      DE = XE(43983),
      qE = XE(2219),
      CE = XE(43988);

    function IE(EE) {
      switch (EE.kind) {
        case "unlock":
          return [EE.event.key];
        case "moreUnlocks":
          return EE.events.map((EE => EE.key));
        case "backfill":
          return EE.backfill.keys;
        case "claimed":
          return EE.claimed.keys
      }
    }

    function cE(EE, mE) {
      return "moreUnlocks" === EE.kind && "moreUnlocks" === mE.kind ? {
        kind: "moreUnlocks",
        events: [...EE.events, ...mE.events]
      } : "claimed" === EE.kind && "claimed" === mE.kind ? {
        kind: "claimed",
        claimed: (0, CE.e)(EE.claimed, mE.claimed)
      } : null
    }
    var LE = XE(2239),
      ME = (XE(41524), XE(1392)),
      eE = XE.n(ME),
      AE = XE(170),
      PE = XE(4435),
      oE = XE(41542),
      JE = XE(4444),
      TE = XE(1530),
      yE = XE(3020),
      bE = XE(3026),
      HE = XE(43976),
      hE = XE(44094),
      jE = XE(44085),
      zE = XE(41536),
      QE = XE(44011),
      SE = XE(41565),
      iE = XE(44088),
      sE = XE(4008),
      RE = XE(1412);

    function BE(EE, mE) {
      var XE;
      const uE = null !== (XE = (0, AE.e)(mE.companions, EE)) && void 0 !== XE ? XE : null,
        OE = (0, iE.d)(mE, EE);
      if (OE) {
        const {
          scope: mE,
          id: XE,
          title: pE,
          description: lE,
          gameName: UE
        } = OE;
        return {
          key: EE,
          scope: mE,
          id: XE,
          title: pE,
          description: lE,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: UE,
          companion: uE
        }
      }
      const pE = (0, PE.f)(EE),
        lE = oE.h.getDefinition(EE);
      return pE && lE ? {
        key: EE,
        scope: pE.scope,
        id: pE.name,
        title: lE.title,
        description: lE.description,
        difficulty: (0, JE.L)(lE),
        claimXp: (0, JE.$)(lE),
        reward: oE.h.getReward(EE),
        creatorGameName: null,
        companion: uE
      } : (console.warn(`No achievement ${EE} to announce`), null)
    }

    function fE(EE) {
      return EE.reduce(((EE, mE) => JE.d.indexOf(mE.difficulty) > JE.d.indexOf(EE.difficulty) ? mE : EE))
    }

    function KE(EE) {
      return EE.filter((EE => null !== EE && "" !== EE)).join(" \xb7 ")
    }

    function gE(EE, mE, XE, uE, OE, pE) {
      const lE = uE.length.toLocaleString(mE);
      if ("claimed" === XE.kind) {
        const OE = KE((0, SE.U)(EE, mE, XE.claimed.xp, XE.claimed.rewards)),
          pE = "" === OE ? null : OE;
        return 1 === uE.length ? {
          name: uE[0].title,
          happened: EE("achievements:toastClaimedOne"),
          gains: pE,
          description: null
        } : {
          name: EE("achievements:toastClaimedMany", {
            count: lE
          }),
          happened: null,
          gains: pE,
          description: null
        }
      }
      const UE = function(EE, mE, XE, uE) {
          const OE = XE.filter((EE => uE.unclaimed.includes(EE.key)));
          let pE = 0;
          for (const qE of OE) pE += qE.claimXp;
          const lE = EE => uE.rewardScopes.includes(EE.scope),
            [UE] = OE;
          if (1 === OE.length && UE.reward && !lE(UE)) return (0, SE.Q)(EE, mE, pE, [UE.reward], UE.scope);
          const DE = (0, CE.g)(OE.map((EE => lE(EE) ? EE.reward : null)));
          return (0, SE.Q)(EE, mE, pE, DE, null)
        }(EE, mE, uE, OE),
        DE = pE && null !== UE ? EE("achievements:toastToClaim", {
          what: UE
        }) : UE;
      if ("backfill" === XE.kind) return {
        name: (0, SE.K)(EE, mE, XE.backfill.scope, XE.backfill.keys),
        happened: null,
        gains: DE,
        description: null
      };
      if ("unlock" === XE.kind || 1 === uE.length) {
        const [mE] = uE;
        if (null !== mE.creatorGameName) return {
          name: mE.title,
          happened: (0, RE.jsxs)(RE.Fragment, {
            children: [(0, RE.jsx)(jE.d, {}), KE([EE("achievements:toastCreator"), mE.creatorGameName])]
          }),
          gains: null,
          description: mE.description
        };
        const XE = null === mE.companion ? EE("achievements:toastUnlocked") : EE("achievements:toastUnlockedWith", {
          name: mE.companion
        });
        return {
          name: mE.title,
          happened: (0, RE.jsxs)(RE.Fragment, {
            children: [(0, RE.jsx)(QE.c, {
              difficulty: mE.difficulty,
              labelShown: !1
            }), XE]
          }),
          gains: DE,
          description: `${(0,SE.w)(EE,mE.scope)} \xb7 ${mE.description}`
        }
      }
      return {
        name: EE("achievements:toastMoreUnlocked", {
          count: lE
        }),
        happened: null,
        gains: DE,
        description: null
      }
    }

    function WE(EE, mE) {
      return "claimed" !== EE.kind && IE(EE).some((EE => mE.claimable.includes(EE)))
    }

    function xE(EE) {
      const mE = function(EE, mE) {
        const XE = IE(EE).flatMap((EE => {
          var XE;
          return mE.claimable.includes(EE) && null !== (XE = BE(EE, mE)) && void 0 !== XE ? XE : []
        }));
        return XE.length > 0 ? fE(XE).key : null
      }(EE, DE.achievementClientState.getSnapshot());
      null !== mE && (0, hE.g)(mE), lE.f.openPageOver(OE.D)
    }
    var NE = XE(4421);
    (0, LE.i)({
      View: function(EE) {
        let {
          toastKey: mE,
          card: XE,
          showKeys: OE,
          hide: pE
        } = EE;
        const {
          t: lE,
          selectedLanguage: UE
        } = (0, TE.F)(), DE = (0, HE.g)(), CE = WE(XE, DE);
        (0, uE.useEffect)((() => {
          OE && CE && qE.g.noteActionShown(mE, bE.G)
        }), [mE, XE, OE, CE]);
        const cE = IE(XE).flatMap((EE => {
          var mE;
          return null !== (mE = BE(EE, DE)) && void 0 !== mE ? mE : []
        }));
        if (0 === cE.length) return null;
        const LE = fE(cE),
          {
            name: ME,
            happened: AE,
            gains: PE,
            description: oE
          } = gE(lE, UE.code, XE, cE, DE, CE);
        return (0, RE.jsxs)(sE.c, {
          className: eE()("NotificationToastNamed AchievementNotificationToast", (0, QE.g)(LE.difficulty)),
          children: [(0, RE.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, RE.jsx)(zE.d, {
              className: "AchievementNotificationToastIcon",
              scope: LE.scope,
              id: LE.id,
              locked: !1
            })
          }), (0, RE.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== oE && void 0 !== oE ? oE : void 0,
            children: [(0, RE.jsx)("div", {
              className: "NotificationToastName",
              children: ME
            }), [{
              line: AE,
              phoneHidden: !1
            }, {
              line: PE,
              phoneHidden: null !== AE
            }].map(((EE, mE) => {
              let {
                line: XE,
                phoneHidden: uE
              } = EE;
              return XE && (0, RE.jsx)("div", {
                className: eE()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: uE
                }),
                children: (0, RE.jsx)("span", {
                  children: XE
                })
              }, mE)
            }))]
          }), (0, RE.jsx)(yE.e, {
            action: CE ? {
              label: lE("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                xE(XE), pE()
              }
            } : null,
            showKeys: OE,
            hide: pE
          })]
        })
      },
      isClaimable: EE => WE(EE, DE.achievementClientState.getSnapshot()),
      show: xE
    });
    const FE = new class {
      constructor(EE) {
        this.options = EE, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(EE) {
        const mE = [EE.onUnlock((EE => {
          this.push(EE)
        })), EE.onBackfill((EE => {
          this.pushBackfill(EE)
        })), EE.onClaimed((EE => {
          this.pushClaimed(EE)
        })), EE.subscribe((() => {
          !0 === EE.getSnapshot().hidden && this.clear()
        })), qE.g.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const EE of mE) EE();
          this.clear()
        }
      }
      setHeld(EE) {
        this.isHeld = EE, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((EE => "claimed" === EE.kind)), qE.g.hideAchievements((EE => "claimed" !== EE.kind))
      }
      push(EE) {
        this.pending.push(EE), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(EE) {
        !this.options.isAchievementsMenuOpen() && EE.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: EE
        })
      }
      pushClaimed(EE) {
        EE.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: EE
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], qE.g.hideAchievements((() => !0))
      }
      flush() {
        const EE = this.pending.filter((EE => {
          var mE, XE, uE;
          return this.options.isAnnounceable(EE.key) && (null === (mE = null === (XE = (uE = this.options).announcesUnlock) || void 0 === XE ? void 0 : XE.call(uE, EE.key)) || void 0 === mE || mE)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const mE of EE) {
            const EE = this.getCards(),
              XE = EE.filter((EE => "unlock" === EE.kind)).length < 3 && !EE.some((EE => "moreUnlocks" === EE.kind));
            this.enqueue(XE ? {
              kind: "unlock",
              event: mE
            } : {
              kind: "moreUnlocks",
              events: [mE]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return qE.g.getToasts().flatMap((EE => "achievement" === EE.kind ? [EE.card] : []))
      }
      enqueue(EE) {
        for (const [mE, XE] of this.waiting.entries()) {
          const uE = cE(XE, EE);
          if (uE) return void(this.waiting[mE] = uE)
        }
        this.waiting.push(EE), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((EE => !qE.g.joinAchievement((mE => cE(mE, EE))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && qE.g.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [EE, ...mE] = this.waiting;
            this.waiting = mE, qE.g.showAchievement("moreUnlocks" === EE.kind && 1 === EE.events.length ? {
              kind: "unlock",
              event: EE.events[0]
            } : EE)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, UE.l)(lE.f.stack(), OE.D),
      isAnnounceable: EE => null !== BE(EE, DE.achievementClientState.getSnapshot()),
      announcesUnlock: NE.g,
      getShownLimit: () => pE.e.get("isTouchScreen") ? 2 : 3
    });

    function wE() {
      const {
        loadingOverlayVisible: EE,
        menuStack: mE
      } = (0, pE.m)(["loadingOverlayVisible", "menuStack"]), XE = (0, UE.l)(mE, OE.D);
      return (0, uE.useEffect)((() => {
        FE.setHeld(EE || XE)
      }), [EE, XE]), (0, uE.useEffect)((() => FE.attach(DE.achievementClientState)), []), (0, uE.useEffect)((() => {
        XE && FE.achievementsMenuOpened()
      }), [XE]), null
    }
  },
  43976: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE,
      g: () => qE,
      h: () => LE
    });
    var uE = XE(86),
      OE = XE(43983);

    function pE(EE) {
      let {
        achRarities: mE
      } = EE;
      return new Map(Object.entries(mE).map((EE => {
        let [mE, {
          achPercent: XE,
          achTier: uE
        }] = EE;
        return [mE, {
          percent: XE,
          tier: uE
        }]
      })))
    }
    var lE = XE(2032),
      UE = XE(1448),
      DE = XE(25);

    function qE() {
      const [EE, mE] = (0, uE.useState)((() => OE.achievementClientState.getSnapshot()));
      return (0, uE.useEffect)((() => (mE(OE.achievementClientState.getSnapshot()), OE.achievementClientState.subscribe((() => {
        mE(OE.achievementClientState.getSnapshot())
      })))), []), EE
    }
    const CE = new class {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = EE, this.now = mE, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      load() {
        const EE = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && EE - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = EE, this.fetchRarities().then((EE => {
          this.mocked || this.set(pE(EE))
        }), (EE => {
          console.error("Failed to load achievement rarities", EE)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(EE) {
        this.mocked = !0, this.set(pE(EE))
      }
      set(EE) {
        this.rarities = EE;
        for (const mE of this.listeners) mE()
      }
    }((async () => lE.b.makeSocialApiRequest("/social/get-achievement-rarity", await UE.userContextManager.getCurrentUserContext())));

    function IE() {
      const [EE, mE] = (0, uE.useState)((() => CE.get()));
      return (0, uE.useEffect)((() => (CE.load(), mE(CE.get()), CE.subscribe((() => {
        mE(CE.get())
      })))), []), EE
    }
    const cE = (0, uE.createContext)(null);

    function LE() {
      const EE = (0, uE.useContext)(cE),
        {
          gameState: mE
        } = (0, DE.m)(["gameState"]),
        {
          hasRecord: XE
        } = qE();
      return null !== EE && void 0 !== EE ? EE : "inGame" === mE && XE
    }
  },
  44094: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => lE,
      g: () => pE
    });
    const uE = 5e3;
    let OE = null;

    function pE(EE) {
      OE = {
        key: EE,
        atMs: performance.now()
      }
    }

    function lE() {
      return OE && performance.now() - OE.atMs < uE ? OE.key : null
    }

    function UE() {
      OE = null
    }
  },
  44088: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => pE
    });
    var uE = XE(4435);

    function OE(EE, mE) {
      let XE = 0;
      for (const pE in EE.unlocks) {
        var OE;
        (null === (OE = (0, uE.f)(pE)) || void 0 === OE ? void 0 : OE.scope) === mE && XE++
      }
      return XE
    }

    function pE(EE) {
      const {
        creatorSet: mE
      } = EE, XE = [];
      if (mE) {
        const {
          scope: pE,
          name: lE
        } = mE.game, UE = mE.achievements.map((mE => {
          const XE = (0, uE.c)(pE, mE.id),
            OE = Object.hasOwn(EE.unlocks, XE) ? EE.unlocks[XE] : null,
            lE = Object.hasOwn(EE.counters, XE) ? EE.counters[XE] : 0;
          return {
            key: XE,
            scope: pE,
            id: mE.id,
            title: mE.title,
            description: mE.description,
            unlockedAt: OE,
            progress: null === OE && void 0 !== mE.target ? {
              value: Math.min(lE, mE.target),
              target: mE.target
            } : null
          }
        }));
        XE.push({
          scope: pE,
          name: lE,
          current: !0,
          unlocked: OE(EE, pE),
          total: UE.length,
          achievements: [...UE.filter((EE => null !== EE.unlockedAt)), ...UE.filter((EE => null === EE.unlockedAt))]
        })
      }
      for (const uE of EE.creatorGames) uE.scope !== (null === mE || void 0 === mE ? void 0 : mE.game.scope) && XE.push({
        scope: uE.scope,
        name: uE.name,
        current: !1,
        unlocked: OE(EE, uE.scope),
        total: null,
        achievements: []
      });
      return XE
    }

    function lE(EE, mE) {
      const XE = (0, uE.f)(mE);
      if (!XE || !(0, uE.e)(XE.scope)) return null;
      const [OE] = pE(EE), lE = null !== OE && void 0 !== OE && OE.current && OE.scope === XE.scope ? OE.achievements.find((EE => EE.key === mE)) : void 0;
      return lE ? {
        ...lE,
        gameName: OE.name
      } : null
    }
  },
  38971: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 10
  },
  44007: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);