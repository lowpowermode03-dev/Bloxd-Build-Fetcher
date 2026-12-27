export const id = 297;
export const ids = [294, 297];
export const modules = {
  45096: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      g: () => KZ
    });
    QZ(44987);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1581),
      rZ = QZ(42560),
      NZ = QZ(44979),
      gZ = QZ(42598),
      IZ = QZ(45099),
      CZ = QZ(1395);

    function KZ() {
      const {
        t: ZZ
      } = (0, pZ.J)();
      return (0, CZ.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ZZ("achievements:unverifiedHint"),
        children: ZZ("achievements:unverified")
      })
    }

    function vZ(ZZ) {
      let {
        snapshot: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, pZ.J)(), sZ = aZ.code, yZ = (0, IZ.g)(fZ);
      return (0, CZ.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, CZ.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === yZ.length ? QZ("achievements:creatorGamesEmpty") : QZ((0, gZ.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), yZ.map((ZZ => (0, CZ.jsxs)("section", {
          className: GZ()("AchievementCreatorGame", {
            Current: ZZ.current
          }),
          children: [(0, CZ.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, CZ.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ZZ.name
            }), (0, CZ.jsx)(KZ, {}), (0, CZ.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ZZ.total ? QZ("achievements:creatorUnlockedCount", {
                count: ZZ.unlocked.toLocaleString(sZ)
              }) : QZ("achievements:unlockedCount", {
                unlocked: ZZ.unlocked.toLocaleString(sZ),
                total: ZZ.total.toLocaleString(sZ)
              })
            })]
          }), ZZ.achievements.map((ZZ => (0, CZ.jsx)(qZ, {
            view: ZZ
          }, ZZ.key)))]
        }, ZZ.scope)))]
      })
    }
    const uZ = (0, aZ.memo)((function(ZZ) {
      let {
        snapshot: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)();
      return 0 === (0, IZ.g)(fZ).length ? null : (0, CZ.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, CZ.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: QZ("achievements:creatorGames")
        }), (0, CZ.jsx)(vZ, {
          snapshot: fZ
        })]
      })
    }));

    function qZ(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
      return (0, CZ.jsxs)(yZ.d, {
        level: 2,
        surface: sZ ? "panel" : "card",
        className: GZ()("AchievementRow", {
          Locked: sZ
        }),
        children: [(0, CZ.jsx)(rZ.d, {
          className: "AchievementRowIcon",
          scope: fZ.scope,
          id: fZ.id,
          locked: sZ
        }), (0, CZ.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, CZ.jsx)("span", {
            className: "AchievementRowTitle",
            children: fZ.title
          }), (0, CZ.jsx)("span", {
            className: "AchievementRowDescription",
            children: fZ.description
          }), (0, CZ.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [fZ.progress && (0, CZ.jsx)(NZ.c, {
              value: fZ.progress.value,
              target: fZ.progress.target
            }), null !== fZ.unlockedAt && (0, CZ.jsx)("span", {
              children: QZ("achievements:unlockedOn", {
                date: (0, gZ.c)(aZ.code, fZ.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44994: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      f: () => yZ
    });
    var aZ = QZ(4775),
      sZ = QZ(1509),
      GZ = QZ(42598),
      pZ = QZ(1395);

    function yZ(ZZ) {
      return `AchievementDifficulty-${ZZ}`
    }

    function rZ(ZZ) {
      let {
        difficulty: fZ,
        labelShown: QZ = !0
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
      return (0, pZ.jsxs)("span", {
        className: `AchievementDifficultyPips ${yZ(fZ)}`,
        children: [(0, pZ.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
            className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ZZ)))
        }), (0, pZ.jsx)("span", {
          className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, GZ.n)(rZ, fZ)
        })]
      })
    }
  },
  44979: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        value: fZ,
        target: QZ,
        compact: aZ = !1
      } = ZZ;
      const {
        t: yZ,
        selectedLanguage: rZ
      } = (0, GZ.J)(), NZ = yZ("achievements:progress", {
        value: fZ.toLocaleString(rZ.code),
        target: QZ.toLocaleString(rZ.code)
      });
      return (0, pZ.jsxs)("div", {
        className: sZ()("AchievementProgress", {
          Compact: aZ
        }),
        children: [(0, pZ.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": QZ,
          "aria-valuenow": fZ,
          "aria-valuetext": NZ,
          children: (0, pZ.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*fZ/QZ)}%`
            }
          })
        }), (0, pZ.jsx)("span", {
          className: "AchievementProgressLabel",
          children: NZ
        })]
      })
    }
  },
  55086: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => FZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(20),
      pZ = QZ(1364),
      yZ = QZ(1381),
      rZ = QZ(44959),
      NZ = QZ(2158),
      gZ = QZ(44962);

    function IZ(ZZ) {
      switch (ZZ.kind) {
        case "unlock":
          return [ZZ.event.key];
        case "moreUnlocks":
          return ZZ.events.map((ZZ => ZZ.key));
        case "backfill":
          return ZZ.backfill.keys;
        case "claimed":
          return ZZ.claimed.keys
      }
    }

    function CZ(ZZ, fZ) {
      return "moreUnlocks" === ZZ.kind && "moreUnlocks" === fZ.kind ? {
        kind: "moreUnlocks",
        events: [...ZZ.events, ...fZ.events]
      } : "claimed" === ZZ.kind && "claimed" === fZ.kind ? {
        kind: "claimed",
        claimed: (0, gZ.g)(ZZ.claimed, fZ.claimed)
      } : null
    }
    var KZ = QZ(2168),
      vZ = (QZ(42554), QZ(1360)),
      uZ = QZ.n(vZ),
      qZ = QZ(155),
      zZ = QZ(4768),
      hZ = QZ(42574),
      oZ = QZ(4775),
      nZ = QZ(1509),
      JZ = QZ(3095),
      cZ = QZ(3103),
      bZ = QZ(44955),
      AZ = QZ(45114),
      WZ = QZ(45096),
      SZ = QZ(42560),
      LZ = QZ(44994),
      eZ = QZ(42598),
      MZ = QZ(45099),
      XZ = QZ(4062),
      dZ = QZ(1395);

    function EZ(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = (0, qZ.e)(fZ.companions, ZZ)) && void 0 !== QZ ? QZ : null,
        sZ = (0, MZ.d)(fZ, ZZ);
      if (sZ) {
        const {
          scope: fZ,
          id: QZ,
          title: GZ,
          description: pZ,
          gameName: yZ
        } = sZ;
        return {
          key: ZZ,
          scope: fZ,
          id: QZ,
          title: GZ,
          description: pZ,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: yZ,
          companion: aZ
        }
      }
      const GZ = (0, zZ.i)(ZZ),
        pZ = hZ.e.getDefinition(ZZ);
      return GZ && pZ ? {
        key: ZZ,
        scope: GZ.scope,
        id: GZ.name,
        title: pZ.title,
        description: pZ.description,
        difficulty: (0, oZ.T)(pZ),
        claimXp: (0, oZ.ib)(pZ),
        reward: hZ.e.getReward(ZZ),
        creatorGameName: null,
        companion: aZ
      } : (console.warn(`No achievement ${ZZ} to announce`), null)
    }

    function tZ(ZZ) {
      return ZZ.reduce(((ZZ, fZ) => oZ.f.indexOf(fZ.difficulty) > oZ.f.indexOf(ZZ.difficulty) ? fZ : ZZ))
    }

    function iZ(ZZ) {
      return ZZ.filter((ZZ => null !== ZZ && "" !== ZZ)).join(" \xb7 ")
    }

    function HZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = aZ.length.toLocaleString(fZ);
      if ("claimed" === QZ.kind) {
        const sZ = iZ((0, eZ.Q)(ZZ, fZ, QZ.claimed.xp, QZ.claimed.rewards)),
          GZ = "" === sZ ? null : sZ;
        return 1 === aZ.length ? {
          name: aZ[0].title,
          happened: ZZ("achievements:toastClaimedOne"),
          gains: GZ,
          description: null
        } : {
          name: ZZ("achievements:toastClaimedMany", {
            count: pZ
          }),
          happened: null,
          gains: GZ,
          description: null
        }
      }
      const yZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = QZ.filter((ZZ => aZ.unclaimed.includes(ZZ.key)));
          let GZ = 0;
          for (const NZ of sZ) GZ += NZ.claimXp;
          const pZ = ZZ => aZ.rewardScopes.includes(ZZ.scope),
            [yZ] = sZ;
          if (1 === sZ.length && yZ.reward && !pZ(yZ)) return (0, eZ.L)(ZZ, fZ, GZ, [yZ.reward], yZ.scope);
          const rZ = (0, gZ.h)(sZ.map((ZZ => pZ(ZZ) ? ZZ.reward : null)));
          return (0, eZ.L)(ZZ, fZ, GZ, rZ, null)
        }(ZZ, fZ, aZ, sZ),
        rZ = GZ && null !== yZ ? ZZ("achievements:toastToClaim", {
          what: yZ
        }) : yZ;
      if ("backfill" === QZ.kind) return {
        name: (0, eZ.H)(ZZ, fZ, QZ.backfill.scope, QZ.backfill.keys),
        happened: null,
        gains: rZ,
        description: null
      };
      if ("unlock" === QZ.kind || 1 === aZ.length) {
        const [fZ] = aZ;
        if (null !== fZ.creatorGameName) return {
          name: fZ.title,
          happened: (0, dZ.jsxs)(dZ.Fragment, {
            children: [(0, dZ.jsx)(WZ.g, {}), iZ([ZZ("achievements:toastCreator"), fZ.creatorGameName])]
          }),
          gains: null,
          description: fZ.description
        };
        const QZ = null === fZ.companion ? ZZ("achievements:toastUnlocked") : ZZ("achievements:toastUnlockedWith", {
          name: fZ.companion
        });
        return {
          name: fZ.title,
          happened: (0, dZ.jsxs)(dZ.Fragment, {
            children: [(0, dZ.jsx)(LZ.e, {
              difficulty: fZ.difficulty,
              labelShown: !1
            }), QZ]
          }),
          gains: rZ,
          description: `${(0,eZ.z)(ZZ,fZ.scope)} \xb7 ${fZ.description}`
        }
      }
      return {
        name: ZZ("achievements:toastMoreUnlocked", {
          count: pZ
        }),
        happened: null,
        gains: rZ,
        description: null
      }
    }

    function PZ(ZZ, fZ) {
      return "claimed" !== ZZ.kind && IZ(ZZ).some((ZZ => fZ.claimable.includes(ZZ)))
    }

    function UZ(ZZ) {
      const fZ = function(ZZ, fZ) {
        const QZ = IZ(ZZ).flatMap((ZZ => {
          var QZ;
          return fZ.claimable.includes(ZZ) && null !== (QZ = EZ(ZZ, fZ)) && void 0 !== QZ ? QZ : []
        }));
        return QZ.length > 0 ? tZ(QZ).key : null
      }(ZZ, rZ.achievementClientState.getSnapshot());
      null !== fZ && (0, AZ.k)(fZ), pZ.f.openPageOver(sZ.D)
    }
    var kZ = QZ(1415),
      VZ = QZ(1167),
      DZ = QZ(4753);
    (0, KZ.h)({
      View: function(ZZ) {
        let {
          toastKey: fZ,
          card: QZ,
          showKeys: sZ,
          hide: GZ
        } = ZZ;
        const {
          t: pZ,
          selectedLanguage: yZ
        } = (0, nZ.J)(), rZ = (0, bZ.e)(), gZ = PZ(QZ, rZ);
        (0, aZ.useEffect)((() => {
          sZ && gZ && NZ.k.noteActionShown(fZ, cZ.z)
        }), [fZ, QZ, sZ, gZ]);
        const CZ = IZ(QZ).flatMap((ZZ => {
          var fZ;
          return null !== (fZ = EZ(ZZ, rZ)) && void 0 !== fZ ? fZ : []
        }));
        if (0 === CZ.length) return null;
        const KZ = tZ(CZ),
          {
            name: vZ,
            happened: qZ,
            gains: zZ,
            description: hZ
          } = HZ(pZ, yZ.code, QZ, CZ, rZ, gZ);
        return (0, dZ.jsxs)(XZ.d, {
          className: uZ()("NotificationToastNamed AchievementNotificationToast", (0, LZ.f)(KZ.difficulty)),
          children: [(0, dZ.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, dZ.jsx)(SZ.d, {
              className: "AchievementNotificationToastIcon",
              scope: KZ.scope,
              id: KZ.id,
              locked: !1
            })
          }), (0, dZ.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== hZ && void 0 !== hZ ? hZ : void 0,
            children: [(0, dZ.jsx)("div", {
              className: "NotificationToastName",
              children: vZ
            }), [{
              line: qZ,
              phoneHidden: !1
            }, {
              line: zZ,
              phoneHidden: null !== qZ
            }].map(((ZZ, fZ) => {
              let {
                line: QZ,
                phoneHidden: aZ
              } = ZZ;
              return QZ && (0, dZ.jsx)("div", {
                className: uZ()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: aZ
                }),
                children: (0, dZ.jsx)("span", {
                  children: QZ
                })
              }, fZ)
            }))]
          }), (0, dZ.jsx)(JZ.d, {
            action: gZ ? {
              label: pZ("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                UZ(QZ), GZ()
              }
            } : null,
            showKeys: sZ,
            hide: GZ
          })]
        })
      },
      isClaimable: ZZ => PZ(ZZ, rZ.achievementClientState.getSnapshot()),
      show: UZ
    });
    const YZ = 5e3,
      OZ = new class {
        constructor(ZZ) {
          this.options = ZZ, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.vv = [], this.isFeedScheduled = !1
        }
        attach(ZZ) {
          var fZ = this;
          const QZ = [ZZ.onUnlock((ZZ => {
              this.push(ZZ)
            })), ZZ.onBackfill((ZZ => {
              this.pushBackfill(ZZ)
            })), ZZ.onClaimed((ZZ => {
              this.pushClaimed(ZZ)
            })), ZZ.subscribe((() => {
              !0 === ZZ.getSnapshot().hidden && this.clear()
            })), NZ.k.addListener((() => {
              this.scheduleFeed()
            }))],
            aZ = this.vv.splice(0);
          if (!0 !== ZZ.getSnapshot().hidden)
            for (const sZ of aZ) this.announceAgain(sZ);
          return function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const fZ of QZ) fZ();
            const aZ = [...fZ.waiting, ...fZ.pending.map((ZZ => ({
              kind: "unlock",
              event: ZZ
            })))];
            fZ.clear(), fZ.vv = ZZ ? aZ : []
          }
        }
        setHeld(ZZ) {
          this.isHeld = ZZ, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((ZZ => "claimed" === ZZ.kind)), NZ.k.hideAchievements((ZZ => "claimed" !== ZZ.kind))
        }
        push(ZZ) {
          this.pending.push(ZZ), this.flushTimeout ??= setTimeout((() => {
            this.flushTimeout = null, this.flush()
          }), 250)
        }
        pushBackfill(ZZ) {
          !this.options.isAchievementsMenuOpen() && ZZ.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "backfill",
            backfill: ZZ
          })
        }
        pushClaimed(ZZ) {
          ZZ.keys.some(this.options.isAnnounceable) && this.enqueue({
            kind: "claimed",
            claimed: ZZ
          })
        }
        announceAgain(ZZ) {
          switch (ZZ.kind) {
            case "unlock":
              this.push(ZZ.event);
              break;
            case "moreUnlocks":
              for (const fZ of ZZ.events) this.push(fZ);
              break;
            case "backfill":
              this.pushBackfill(ZZ.backfill);
              break;
            case "claimed":
              this.pushClaimed(ZZ.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], NZ.k.hideAchievements((() => !0))
        }
        flush() {
          const ZZ = this.pending.filter((ZZ => {
            var fZ, QZ, aZ;
            return this.options.isAnnounceable(ZZ.key) && (null === (fZ = null === (QZ = (aZ = this.options).announcesUnlock) || void 0 === QZ ? void 0 : QZ.call(aZ, ZZ.key)) || void 0 === fZ || fZ)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const fZ of ZZ) {
              const ZZ = this.getCards(),
                QZ = ZZ.filter((ZZ => "unlock" === ZZ.kind)).length < 3 && !ZZ.some((ZZ => "moreUnlocks" === ZZ.kind));
              this.enqueue(QZ ? {
                kind: "unlock",
                event: fZ
              } : {
                kind: "moreUnlocks",
                events: [fZ]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return NZ.k.getToasts().flatMap((ZZ => "achievement" === ZZ.kind ? [ZZ.card] : []))
        }
        enqueue(ZZ) {
          for (const [fZ, QZ] of this.waiting.entries()) {
            const aZ = CZ(QZ, ZZ);
            if (aZ) return void(this.waiting[fZ] = aZ)
          }
          this.waiting.push(ZZ), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((ZZ => !!IZ(ZZ).some(this.options.isAnnounceable) && !NZ.k.joinAchievement((fZ => CZ(fZ, ZZ))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && NZ.k.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [ZZ, ...fZ] = this.waiting;
              this.waiting = fZ, NZ.k.showAchievement("moreUnlocks" === ZZ.kind && 1 === ZZ.events.length ? {
                kind: "unlock",
                event: ZZ.events[0]
              } : ZZ)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, yZ.m)(pZ.f.stack(), sZ.D),
        isAnnounceable: ZZ => null !== EZ(ZZ, rZ.achievementClientState.getSnapshot()),
        announcesUnlock: DZ.d,
        getShownLimit: () => GZ.e.get("isTouchScreen") ? 2 : 3
      });

    function FZ() {
      const {
        loadingOverlayVisible: ZZ,
        menuStack: fZ,
        deathScreenShown: QZ
      } = (0, GZ.p)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), pZ = function(ZZ) {
        const fZ = (0, VZ.o)(kZ.r) && ZZ,
          [QZ, sZ] = (0, aZ.useState)(!1);
        return (0, aZ.useEffect)((() => {
          if (!fZ) return void sZ(!1);
          const ZZ = setTimeout((() => {
            sZ(!0)
          }), YZ);
          return () => {
            clearTimeout(ZZ)
          }
        }), [fZ]), fZ && !QZ
      }(QZ), NZ = (0, yZ.m)(fZ, sZ.D);
      (0, aZ.useEffect)((() => {
        OZ.setHeld(ZZ || NZ || pZ)
      }), [ZZ, NZ, pZ]);
      const gZ = (0, aZ.useRef)(pZ);
      return gZ.current = pZ, (0, aZ.useEffect)((() => {
        const ZZ = OZ.attach(rZ.achievementClientState);
        return () => {
          ZZ(gZ.current)
        }
      }), []), (0, aZ.useEffect)((() => {
        NZ && OZ.achievementsMenuOpened()
      }), [NZ]), null
    }
  },
  44955: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      e: () => NZ,
      g: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(44959);

    function GZ(ZZ) {
      let {
        achRarities: fZ
      } = ZZ;
      return new Map(Object.entries(fZ).map((ZZ => {
        let [fZ, {
          achPercent: QZ,
          achTier: aZ
        }] = ZZ;
        return [fZ, {
          percent: QZ,
          tier: aZ
        }]
      })))
    }
    var pZ = QZ(1957),
      yZ = QZ(1428),
      rZ = QZ(20);

    function NZ() {
      const [ZZ, fZ] = (0, aZ.useState)((() => sZ.achievementClientState.getSnapshot()));
      return (0, aZ.useEffect)((() => (fZ(sZ.achievementClientState.getSnapshot()), sZ.achievementClientState.subscribe((() => {
        fZ(sZ.achievementClientState.getSnapshot())
      })))), []), ZZ
    }
    const gZ = new class {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ZZ, this.now = fZ, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      load() {
        const ZZ = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ZZ - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ZZ, this.fetchRarities().then((ZZ => {
          this.mocked || this.set(GZ(ZZ))
        }), (ZZ => {
          console.error("Failed to load achievement rarities", ZZ)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ZZ) {
        this.mocked = !0, this.set(GZ(ZZ))
      }
      set(ZZ) {
        this.rarities = ZZ;
        for (const fZ of this.listeners) fZ()
      }
    }((async () => pZ.c.makeSocialApiRequest("/social/get-achievement-rarity", await yZ.userContextManager.getCurrentUserContext())));

    function IZ() {
      const [ZZ, fZ] = (0, aZ.useState)((() => gZ.get()));
      return (0, aZ.useEffect)((() => (gZ.load(), fZ(gZ.get()), gZ.subscribe((() => {
        fZ(gZ.get())
      })))), []), ZZ
    }
    const CZ = (0, aZ.createContext)(null);

    function KZ() {
      const ZZ = (0, aZ.useContext)(CZ),
        {
          gameState: fZ
        } = (0, rZ.p)(["gameState"]),
        {
          hasRecord: QZ
        } = NZ();
      return null !== ZZ && void 0 !== ZZ ? ZZ : "inGame" === fZ && QZ
    }
  },
  45114: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => pZ,
      k: () => GZ
    });
    const aZ = 5e3;
    let sZ = null;

    function GZ(ZZ) {
      sZ = {
        key: ZZ,
        atMs: performance.now()
      }
    }

    function pZ() {
      return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
    }

    function yZ() {
      sZ = null
    }
  },
  45099: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      g: () => GZ
    });
    var aZ = QZ(4768);

    function sZ(ZZ, fZ) {
      let QZ = 0;
      for (const GZ in ZZ.unlocks) {
        var sZ;
        (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
      }
      return QZ
    }

    function GZ(ZZ) {
      const {
        creatorSet: fZ
      } = ZZ, QZ = [];
      if (fZ) {
        const {
          scope: GZ,
          name: pZ
        } = fZ.game, yZ = fZ.achievements.map((fZ => {
          const QZ = (0, aZ.e)(GZ, fZ.id),
            sZ = Object.hasOwn(ZZ.unlocks, QZ) ? ZZ.unlocks[QZ] : null,
            pZ = Object.hasOwn(ZZ.counters, QZ) ? ZZ.counters[QZ] : 0;
          return {
            key: QZ,
            scope: GZ,
            id: fZ.id,
            title: fZ.title,
            description: fZ.description,
            unlockedAt: sZ,
            progress: null === sZ && void 0 !== fZ.target ? {
              value: Math.min(pZ, fZ.target),
              target: fZ.target
            } : null
          }
        }));
        QZ.push({
          scope: GZ,
          name: pZ,
          current: !0,
          unlocked: sZ(ZZ, GZ),
          total: yZ.length,
          achievements: [...yZ.filter((ZZ => null !== ZZ.unlockedAt)), ...yZ.filter((ZZ => null === ZZ.unlockedAt))]
        })
      }
      for (const aZ of ZZ.creatorGames) aZ.scope !== (null === fZ || void 0 === fZ ? void 0 : fZ.game.scope) && QZ.push({
        scope: aZ.scope,
        name: aZ.name,
        current: !1,
        unlocked: sZ(ZZ, aZ.scope),
        total: null,
        achievements: []
      });
      return QZ
    }

    function pZ(ZZ, fZ) {
      const QZ = (0, aZ.i)(fZ);
      if (!QZ || !(0, aZ.f)(QZ.scope)) return null;
      const [sZ] = GZ(ZZ), pZ = null !== sZ && void 0 !== sZ && sZ.current && sZ.scope === QZ.scope ? sZ.achievements.find((ZZ => ZZ.key === fZ)) : void 0;
      return pZ ? {
        ...pZ,
        gameName: sZ.name
      } : null
    }
  },
  39965: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = 10
  },
  44987: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);