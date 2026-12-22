export const id = 170;
export const ids = [170];
export const modules = {
  13320: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => qk
    });
    var Qk = Gk(1500),
      hk = Gk(1288),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(68),
      Jk = Gk(1958),
      dk = Gk(4999),
      Zk = Gk(1424),
      jk = Gk(4002),
      Mk = Gk(1922),
      nk = Gk(4925),
      ek = Gk(4639),
      Xk = Gk(5066),
      Uk = Gk(1355),
      gk = Gk(1322);
    const lk = 15e3,
      pk = 2500;

    function qk(kk) {
      var mk;
      let {
        eventName: Gk,
        inPlace: ck = !1,
        children: qk
      } = kk;
      const {
        t: Rk
      } = (0, Zk.F)(), Pk = hk.h[Gk], [Lk, ik] = (0, Hk.useState)((() => Date.now() >= Pk.endsAt.getTime())), [Ik, Tk] = (0, Hk.useState)("overall"), vk = function(kk, mk) {
        const {
          userContext: Gk,
          isUserContextUpdating: Qk
        } = (0, Uk.b)(), hk = `${kk}:${mk}`, [ck, xk] = (0, Hk.useState)({
          requestKey: hk,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Hk.useEffect)((() => {
          if (Qk) return;
          let ck, Hk = !1;
          const dk = async () => {
            if ("visible" === document.visibilityState) try {
              const Qk = await Jk.b.getGameEventLeaderboard(Gk, {
                event: kk,
                scope: mk
              });
              Hk || xk({
                requestKey: hk,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Qk
                }
              })
            } catch {
              Hk || xk((kk => kk.requestKey === hk && "loaded" === kk.leaderboard.status ? kk : {
                requestKey: hk,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Hk || (ck = setTimeout(dk, lk))
          };
          return dk(), () => {
            Hk = !0, clearTimeout(ck)
          }
        }), [kk, mk, hk, Gk, Qk]), ck.requestKey === hk ? ck.leaderboard : {
          status: "loading"
        }
      }(Gk, Ik), Sk = function(kk) {
        const mk = (0, Hk.useRef)(null),
          Gk = (0, Hk.useRef)(0),
          Qk = (0, Hk.useRef)(),
          [hk, ck] = (0, Hk.useState)({});
        return (0, Hk.useEffect)((() => {
          const hk = null === kk || void 0 === kk ? void 0 : kk.entries;
          if (!hk) return;
          const xk = new Map(hk.map((kk => [kk.player.name, kk.value]))),
            Hk = mk.current;
          if (mk.current = xk, null === Hk) return;
          const Jk = {};
          for (const [kk, mk] of xk) {
            const Qk = Hk.get(kk);
            void 0 !== Qk && mk > Qk && (Jk[kk] = {
              amount: mk - Qk,
              key: Gk.current++
            })
          }
          0 !== Object.keys(Jk).length && (ck(Jk), clearTimeout(Qk.current), Qk.current = setTimeout((() => {
            ck({})
          }), pk))
        }), [kk]), (0, Hk.useEffect)((() => () => {
          clearTimeout(Qk.current)
        }), []), hk
      }("loaded" === vk.status ? vk.leaderboard : null), uk = function(kk) {
        const [mk, Gk] = (0, Hk.useState)(null), Qk = "loaded" === kk.status ? kk.leaderboard.goalProgress : void 0;
        return (0, Hk.useEffect)((() => {
          Qk && Gk(Qk)
        }), [Qk]), mk
      }(vk), Dk = jk.g[`profileEffect_${Pk.prizePack}`], ak = Dk ? null : (0, dk.b)(Pk.prizePack);
      if (Lk) return null;
      const wk = "loaded" === vk.status ? vk.leaderboard : null,
        Ek = null !== (mk = null === wk || void 0 === wk ? void 0 : wk.entries) && void 0 !== mk ? mk : null,
        Yk = null !== wk && void 0 !== wk && wk.own && null !== Ek && !Ek.some((kk => kk.isOwn)) ? wk.own : null;
      return (0, gk.jsx)("section", {
        className: xk()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: ck
        }),
        children: (0, gk.jsxs)(Qk.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, gk.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, gk.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, gk.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, gk.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Rk("gameEvents:live")]
              }), (0, gk.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Rk("gameEvents:endsIn"), (0, gk.jsx)(ek.c, {
                  toTime: Pk.endsAt,
                  onReachEndOfCountdown: () => {
                    ik(!0)
                  }
                })]
              })]
            }), (0, gk.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Rk(Pk.titleKey)
            }), Pk.descriptionKey && (0, gk.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Rk(Pk.descriptionKey)
            }), (0, gk.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, gk.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Dk || ak) && (0, gk.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Dk && (0, gk.jsx)(Dk, {}), ak && (0, gk.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: ak,
                    alt: ""
                  })]
                }), (0, gk.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, gk.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Rk("gameEvents:prize")
                  }), (0, gk.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Rk(Pk.prizeNameKey)
                  })]
                })]
              }), (0, gk.jsx)(Ck, {
                event: Pk,
                progress: uk
              })]
            })]
          }), (0, gk.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, gk.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, gk.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Rk(Pk.leaderboard.titleKey)
              }), (0, gk.jsx)(Xk.d, {
                ariaLabel: Rk("gameEvents:leaderboardScope"),
                options: hk.e.map((kk => ({
                  value: kk,
                  label: Rk(`gameEvents:${kk}Scope`)
                }))),
                value: Ik,
                onChange: Tk
              })]
            }), "loading" === vk.status && (0, gk.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, gk.jsx)(Mk.b, {})
            }), ("unavailable" === vk.status || "loaded" === vk.status && null === Ek) && (0, gk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rk("gameEvents:leaderboardUnavailable")
            }), null !== Ek && 0 === Ek.length && (0, gk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rk("friends" === Ik ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ek && Ek.length > 0 && (0, gk.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ek.map((kk => {
                const mk = Sk[kk.player.name];
                return (0, gk.jsxs)("li", {
                  className: xk()("GameEventPanelRow", {
                    GameEventPanelRowOwn: kk.isOwn,
                    GameEventPanelRowTop: kk.rank <= 3
                  }),
                  children: [(0, gk.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", kk.rank]
                  }), (0, gk.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, gk.jsx)(nk.f, {
                      playerSocialPreview: {
                        ...kk.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== mk && (0, gk.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", mk.amount.toLocaleString()]
                  }, mk.key), (0, gk.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: kk.value.toLocaleString()
                  })]
                }, kk.player.name)
              }))
            }), Yk && (0, gk.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, gk.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Yk.rank.toLocaleString()]
              }), (0, gk.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Rk("gameEvents:yourPlace")
              }), (0, gk.jsx)("span", {
                className: "GameEventPanelScore",
                children: Yk.value.toLocaleString()
              })]
            })]
          }), qk]
        })
      })
    }

    function Ck(kk) {
      let {
        event: mk,
        progress: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)(), hk = null !== Gk && mk.prizeGoals.some(((kk, mk) => Gk[mk] >= kk.target));
      let ck = 1 === mk.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return hk && (ck = "gameEvents:prizeEarned"), (0, gk.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, gk.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Qk(ck)
        }), (0, gk.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: mk.prizeGoals.map(((kk, mk) => {
            const hk = null === Gk ? null : Math.min(Gk[mk], kk.target);
            return (0, gk.jsxs)(Hk.Fragment, {
              children: [mk > 0 && (0, gk.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Qk("gameEvents:goalsOr")
              }), (0, gk.jsxs)("div", {
                className: xk()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: hk === kk.target
                }),
                children: [(0, gk.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Qk(kk.labelKey)
                }), (0, gk.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, gk.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== hk && void 0 !== hk ? hk : 0) / kk.target * 100 + "%"
                    }
                  }), null !== hk && (0, gk.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [hk.toLocaleString(), " / ", kk.target.toLocaleString()]
                  })]
                })]
              })]
            }, kk.board)
          }))
        })]
      })
    }
  },
  13314: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => tm
    });
    var Qk = Gk(1500),
      hk = Gk(439),
      ck = Gk(5240),
      xk = Gk(5189),
      Hk = Gk(5259),
      Jk = Gk(6507),
      dk = Gk(1424),
      Zk = Gk(39),
      jk = Gk(2300),
      Mk = Gk(1770),
      nk = Gk(1913),
      ek = Gk(1291),
      Xk = Gk.n(ek),
      Uk = Gk(2214),
      gk = Gk(68),
      lk = Gk(87),
      pk = Gk(3087),
      qk = Gk(128),
      Ck = Gk(2077),
      Rk = Gk(1355),
      Pk = Gk(6113),
      Lk = Gk(6983),
      ik = Gk(4639),
      Ik = Gk(2548),
      Tk = Gk(6487),
      vk = Gk(13320),
      Sk = Gk(2010),
      uk = Gk(2054),
      Dk = Gk(1274),
      ak = Gk(1114),
      wk = Gk(1186),
      Ek = Gk(6471),
      Yk = Gk(1322);

    function Ok(kk) {
      let {
        gameNameWithVariation: mk
      } = kk;
      const Gk = (0, Sk.C)(mk),
        [Qk, hk] = (0, gk.useState)(null);
      if ((0, gk.useEffect)((() => {
          if (!Gk) return;
          let kk = !0;
          return Promise.all([(0, uk.h)(Gk), (0, ak.d)()]).then((mk => {
            let [Gk] = mk;
            kk && hk(Gk)
          })).catch((kk => {
            console.error(`Failed to load the page copy for ${Gk.name}`, kk)
          })), () => {
            kk = !1
          }
        }), [Gk]), !Gk || !Qk || Qk.name !== Gk.name) return null;
      const ck = (0, uk.d)(Qk),
        xk = new Set((0, Dk.d)((0, wk.s)()).map((kk => (0, Sk.s)(kk)))),
        Hk = Qk.similarGames.filter((kk => xk.has((0, Sk.s)(kk))));
      return (0, Yk.jsx)("div", {
        className: "GamePageContent",
        children: (0, Yk.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Yk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Yk.jsx)("h2", {
              children: ck.whatIs
            }), Qk.whatIs.map((kk => (0, Yk.jsx)("p", {
              children: kk
            }, kk)))]
          }), (0, Yk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Yk.jsx)("h2", {
              children: ck.howToPlay
            }), Qk.howToPlay.map((kk => (0, Yk.jsx)("p", {
              children: kk
            }, kk)))]
          }), (0, Yk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Yk.jsx)("h2", {
              children: ck.features
            }), (0, Yk.jsx)("ul", {
              children: Qk.features.map((kk => (0, Yk.jsx)("li", {
                children: kk
              }, kk)))
            })]
          }), (0, Yk.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Yk.jsx)("h2", {
              children: ck.tips
            }), (0, Yk.jsx)("ul", {
              children: Qk.tips.map((kk => (0, Yk.jsx)("li", {
                children: kk
              }, kk)))
            })]
          }), (0, Yk.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Yk.jsx)("h2", {
              children: ck.faq
            }), Qk.faq.map((kk => {
              let {
                question: mk,
                answer: Gk
              } = kk;
              return (0, Yk.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Yk.jsx)("h3", {
                  children: mk
                }), (0, Yk.jsx)("p", {
                  children: Gk
                })]
              }, mk)
            }))]
          }), Hk.length > 0 && (0, Yk.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Yk.jsx)("h2", {
              children: ck.similarGames
            }), (0, Yk.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Hk.map((kk => (0, Yk.jsx)("li", {
                children: (0, Yk.jsx)(Ek.c, {
                  source: {
                    type: "game",
                    gameNameWithVariation: kk
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, kk)))
            })]
          })]
        })
      })
    }
    var Kk = Gk(1922),
      bk = Gk(1807),
      tk = Gk(110),
      Bk = Gk(1958),
      Nk = Gk(1362),
      Wk = Gk(7187),
      Vk = Gk(2163),
      zk = Gk(1991),
      Ak = Gk(1976),
      yk = Gk(2068),
      Fk = Gk(1301),
      fk = Gk(1757),
      rk = Gk(3061),
      sk = Gk(4925),
      km = Gk(763),
      mm = Gk(757),
      Gm = Gk(450),
      Qm = Gk(1266),
      hm = Gk(2005),
      cm = Gk(1148),
      xm = Gk(1145),
      Hm = Gk(19),
      Jm = Gk(4475),
      dm = Gk(1263),
      Zm = Gk(131),
      jm = Gk(4466),
      Mm = Gk(434),
      nm = Gk(9634),
      em = Gk(2983),
      Xm = Gk(1533);

    function Um(kk) {
      let {
        preview: mk,
        isBroken: Gk
      } = kk;
      const Qk = null === mk ? null : (0, xk.c)(mk, "small"),
        hk = (0, ck.e)(null !== Qk && void 0 !== Qk ? Qk : xk.n);
      return null === mk ? (0, Yk.jsx)("div", {
        className: Xk()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Gk
        }),
        children: (0, Yk.jsx)(bk.c, {
          name: Gk ? "triangle-exclamation" : "star"
        })
      }) : (0, Yk.jsx)("div", {
        className: Xk()("FeaturedGamesPopupSlotThumbnail", Jk.f),
        style: (0, Jk.d)(hk),
        role: "img",
        "aria-label": mk.name,
        children: (0, Yk.jsx)(Jk.b, {
          image: hk
        })
      })
    }

    function gm(kk) {
      let {
        schematicId: mk,
        gameName: Gk
      } = kk;
      const {
        userContext: Qk
      } = (0, Rk.b)(), ck = (0, em.b)(), [xk, Hk] = (0, gk.useState)(null), [Jk, dk] = (0, gk.useState)(null), [Zk, jk] = (0, gk.useState)(!1), Mk = (0, gk.useCallback)((() => {
        dk(null), Bk.b.getFeaturedGames(Qk).then((kk => {
          ck.current && Hk(kk.slots)
        })).catch((kk => {
          console.error("Failed to get featured games", kk), ck.current && dk("Failed to load featured games")
        }))
      }), [Qk, ck]);
      (0, gk.useEffect)((() => {
        Mk()
      }), [Mk]);
      const ek = (kk, mk) => {
        Zk || (jk(!0), Bk.b.setFeaturedGame(Qk, kk, mk).then((() => {
          ck.current && Mk()
        })).catch((kk => {
          console.error("Failed to set featured game", kk), ck.current && dk("Failed to update the featured slot")
        })).finally((() => {
          ck.current && jk(!1)
        })))
      };
      return (0, Yk.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Yk.jsx)(Xm.d, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !xk && !Jk && (0, Yk.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Yk.jsx)(Kk.b, {})
        }), Jk && (0, Yk.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Jk
        }), xk && (0, Yk.jsxs)(Yk.Fragment, {
          children: [(0, Yk.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: xk.map((kk => {
              const Gk = kk.schematicId === mk,
                Qk = null === kk.schematicId,
                {
                  categoryGroup: ck
                } = hk.W[kk.slotId];
              return (0, Yk.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Yk.jsx)(Um, {
                  preview: kk.preview,
                  isBroken: !Qk
                }), (0, Yk.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Yk.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, hk.Bb)(ck), " \xb7 position", " ", (0, hk.Y)(kk.slotId, hk.jc) + 1, " of", " ", (0, hk.ic)(ck, hk.jc)]
                  }), Qk && (0, Yk.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Qk && null !== kk.preview && (0, Yk.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: kk.preview.name
                  }), !Qk && null === kk.preview && (0, Yk.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Yk.jsx)(bk.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Yk.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Qk && (0, Yk.jsxs)(nk.p, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      ek(kk.slotId, mk)
                    },
                    disabled: Zk,
                    children: [(0, Yk.jsx)(bk.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !Qk && !Gk && (0, Yk.jsxs)(nk.ab, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      ek(kk.slotId, mk)
                    },
                    disabled: Zk,
                    children: [(0, Yk.jsx)(bk.c, {
                      name: "star"
                    }), " Replace"]
                  }), !Qk && (0, Yk.jsxs)(nk.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      ek(kk.slotId, null)
                    },
                    disabled: Zk,
                    children: [(0, Yk.jsx)(bk.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, kk.slotId)
            }))
          }), (0, Yk.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var lm = Gk(7296),
      pm = Gk(7030);
    const qm = 8,
      Cm = 12;

    function om(kk) {
      let {
        customLobbies: mk,
        favouriteLobbies: Gk,
        toggleLikeLobby: Qk,
        showReport: hk
      } = kk;
      const [ck, xk] = (0, gk.useState)(qm);
      return (0, gk.useEffect)((() => {
        if (ck >= mk.length) return;
        let kk = !0;
        return (0, ak.d)().then((() => {
          kk && xk(ck + Cm)
        })), () => {
          kk = !1
        }
      }), [ck, mk.length]), (0, Yk.jsx)(Yk.Fragment, {
        children: mk.slice(0, ck).map((kk => (0, Yk.jsx)(pm.f, {
          customLobby: kk,
          favouriteLobbies: Gk,
          toggleLikeLobby: Qk,
          showReport: hk
        }, kk.name)))
      })
    }
    var Rm = Gk(7039),
      Pm = Gk(7055),
      Lm = Gk(7008),
      im = Gk(2095),
      Im = Gk(7225),
      Tm = Gk(3083),
      Sm = Gk(1247),
      um = Gk(2122);
    var Dm = Gk(13102);
    var am = Gk(133);
    const wm = {
      skyblock: [Gk(13324).d]
    };
    var Em = Gk(745);
    const Ym = {
      listedVariations: null,
      backgroundImage: xk.n,
      badges: [],
      category: null,
      title: null,
      variationTitle: null,
      description: null,
      ownerSocialPreviewWithoutLocation: null,
      ccu: null,
      favourites: null,
      isFavourite: null,
      useRejoinLastLobbyButton: null,
      showWorldsInsteadOfCustomLobbies: null,
      canCreateCustomLobbies: null,
      countdownInformation: null
    };

    function Om(kk, mk) {
      const Gk = Zm.i[kk.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, xk.c)(kk, "large"),
        badges: [],
        category: kk.gameCategory,
        title: void 0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.title) ? mk(Gk.title) : kk.name,
        variationTitle: null,
        description: void 0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.description) ? mk(Gk.description) : kk.description,
        ownerSocialPreviewWithoutLocation: "owner" in kk ? kk.owner : null,
        ccu: kk.ccu,
        favourites: kk.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in kk ? kk.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Km(kk) {
      var mk, Gk, Qk;
      return null !== (mk = null !== (Gk = (0, am.k)() ? function(kk) {
        for (const [mk, Gk] of Object.entries(wm)) {
          const Qk = [mk, ...Gk.map((kk => (0, Gm.Ab)(mk, kk)))];
          if (Qk.includes(kk)) return Qk
        }
        return null
      }(kk) : null) && void 0 !== Gk ? Gk : null === (Qk = Zm.e[kk]) || void 0 === Qk ? void 0 : Qk.listedVariations) && void 0 !== mk ? mk : null
    }
    const bm = (0, jm.e)() ? (0, gk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(295)]).then((() => Gk(44382))))) : null;

    function tm() {
      const {
        gameNameWithVariation: kk
      } = (0, zk.v)();
      if ((0, gk.useEffect)(im.m, []), kk && (0, km.o)(kk)) return (0, Yk.jsx)(Bm, {
        urlId: kk
      }, kk);
      const mk = kk && (0, mm.j)(kk) ? kk : "firstParty";
      return (0, Yk.jsx)(Wm, {}, mk)
    }

    function Bm(kk) {
      let {
        urlId: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), {
        userContext: Qk,
        isUserContextUpdating: hk
      } = (0, Rk.b)(), ck = (0, gk.useMemo)((() => (0, Vk.g)(mk)), [mk]);
      (0, gk.useMemo)((() => {
        if (null === ck) return;
        const kk = Nk.userContextManager.peekCurrentUserContext();
        (null !== kk ? Bk.b.getGame(kk, ck.schematicId) : Nk.userContextManager.getCurrentUserContext().then((kk => Bk.b.getGame(kk, ck.schematicId)))).catch((kk => {
          null === (0, Bk.g)(kk) && console.error(`Failed to get the custom game ${ck.schematicId}`, kk), (0, Vk.c)(mk)
        }))
      }), [ck, mk]);
      const [xk, Hk] = (0, gk.useState)(null), Jk = (0, Wk.b)();
      (0, gk.useEffect)((() => {
        if (null !== ck || hk) return;
        let kk = !0;
        return Bk.b.getGameByUrlId(Qk, mk).then((Qk => {
          kk && (Qk.takenDown ? Nm(Gk, Qk) : Hk({
            urlId: mk,
            game: Qk
          }))
        })).catch((Qk => {
          const hk = null !== (0, Bk.g)(Qk);
          hk || console.error(`Failed to find the custom game with urlId ${mk}`, Qk), kk && (hk ? Nm(Gk, null) : (0, Ak.navigateToHomePage)())
        })), () => {
          kk = !1
        }
      }), [mk, ck, hk, Qk, Gk]);
      const Zk = null !== ck && void 0 !== ck ? ck : (null === xk || void 0 === xk ? void 0 : xk.urlId) === mk ? xk.game : null;
      return null === Zk ? (0, Yk.jsx)(Kk.b, {}) : Jk ? (0, Yk.jsx)(Wm, {
        gameNameWithVariation: (0, mm.A)(Zk.schematicId),
        knownCustomGame: Zk
      }, Zk.schematicId) : null
    }

    function Nm(kk, mk) {
      (0, Ak.navigateToHomePage)(), (0, Dm.h)(kk, mk)
    }

    function Wm(kk) {
      var mk, Gk, Hk, ek, uk, Dk, ak, wk;
      let {
        gameNameWithVariation: Ek,
        knownCustomGame: Kk = null
      } = kk;
      const {
        t: Nk
      } = (0, dk.F)();
      (0, Jm.i)();
      const Wk = (0, Jm.q)(),
        {
          userContext: Vk,
          isUserContextUpdating: Fk
        } = (0, Rk.b)(),
        km = (0, Lm.h)(),
        jm = (0, Ak.useNavigatePreserveSearch)(),
        em = (0, zk.v)(),
        Xm = (0, gk.useMemo)((() => Ek ? {
          gameNameWithVariation: Ek
        } : em), [Ek, em]),
        Um = (0, cm.m)(Xm),
        qm = (0, gk.useMemo)((() => {
          const kk = function(kk) {
            var mk, Gk;
            const Qk = Km(kk);
            if (!Qk || 0 === Qk.length || Qk.includes(kk)) return kk;
            const hk = Zk.j.getItem((0, pk.o)(kk));
            return hk && Qk.includes(hk) ? hk : null !== (mk = null === (Gk = Zm.e[kk]) || void 0 === Gk ? void 0 : Gk.defaultListedVariation) && void 0 !== mk ? mk : Qk[0]
          }(Um.gameNameWithVariation);
          return kk === Um.gameNameWithVariation ? Um : {
            ...Um,
            gameNameWithVariation: kk
          }
        }), [Um]);
      (0, gk.useEffect)((() => {
        const kk = Um.gameNameWithVariation;
        qm.gameNameWithVariation !== kk && kk !== (0, Gm.Cb)(kk) && jm((0, Sk.w)(qm.gameNameWithVariation), {
          replace: !0
        })
      }), [qm.gameNameWithVariation, Um.gameNameWithVariation, jm]);
      const Cm = (0, Tm.p)({
        kind: "play",
        gameNameWithVariation: qm.gameNameWithVariation,
        lobbyName: null
      });
      var im;
      im = Um.gameNameWithVariation, (0, gk.useEffect)((() => {
        if (!Sm.e.has(im)) return um.d.setViewingGame(im), () => {
          um.d.setViewingGame(null)
        }
      }), [im]);
      const [Dm, am] = (0, gk.useState)(""), wm = gk.useRef(null), [tm, Bm] = (0, gk.useState)(), Wm = (0, mm.j)(qm.gameNameWithVariation), zm = (0, gk.useMemo)((() => Wm ? null : function(kk, mk, Gk) {
        var Qk, hk;
        const ck = Zm.e[kk];
        return (0, Em.F)(ck) ? null : {
          listedVariations: Km(kk),
          backgroundImage: (0, xk.i)(kk, (0, xk.b)(ck)),
          badges: (0, jk.filterBadges)(ck.badges),
          category: ck.type,
          title: Gk(ck.title),
          variationTitle: ck.variationTitle ? Gk(ck.variationTitle) : null,
          description: Gk(ck.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== mk ? null !== (Qk = mk[kk]) && void 0 !== Qk ? Qk : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: ck.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: ck.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (hk = ck.canCreateCustomLobbies) || void 0 === hk || hk,
          countdownInformation: (0, pk.m)(kk)
        }
      }(qm.gameNameWithVariation, Wk, Nk)), [Wm, qm.gameNameWithVariation, Wk, Nk]), [Am, ym] = (0, gk.useState)(!1), [Fm, fm] = (0, gk.useState)(null), [rm, sm] = (0, gk.useState)((() => Kk ? Om(Kk, Nk) : Ym)), kG = null !== zm && void 0 !== zm ? zm : rm, [mG] = (0, gk.useState)(kG === Ym), GG = (0, ck.e)(kG.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: QG,
        recentlyPlayedCustomLobbies: hG
      } = (0, gk.useMemo)((() => function(kk, mk, Gk, Qk) {
        var hk;
        const ck = kk => {
            const Gk = (0, mm.t)(kk),
              Qk = mk.find((mk => "custom" === mk.type ? mk.schematicId === Gk : mk.gameNameWithVariation === kk));
            return Qk ? [...Qk.recentLobbies] : []
          },
          xk = (0, jk.getRecentGameNameWithVariationLobbiesKey)(kk),
          Hk = null !== (hk = Zk.j.getItem(xk)) && void 0 !== hk ? hk : [],
          Jk = [...ck(kk), ...Hk],
          dk = [];
        for (const Zk of Jk)(0, Mm.t)(Zk) && !dk.includes(Zk) && dk.push(Zk);
        let Mk = Jk;
        if (Gk) {
          const kk = ck("classic_worlds"),
            mk = Jk.filter((mk => !kk.includes(mk)));
          Mk = [...kk, ...mk]
        }
        const nk = [],
          ek = !1 === Qk ? [] : Mk;
        for (const Zk of ek)(0, Mm.t)(Zk) || nk.includes(Zk) || nk.push(Zk);
        return {
          recentlyPlayedPublicLobbies: dk,
          recentlyPlayedCustomLobbies: nk
        }
      }(qm.gameNameWithVariation, km, kG.showWorldsInsteadOfCustomLobbies, kG.canCreateCustomLobbies)), [qm.gameNameWithVariation, km, kG.showWorldsInsteadOfCustomLobbies, kG.canCreateCustomLobbies]), [cG, xG] = (0, gk.useState)(!0), [HG, JG] = (0, gk.useState)([]), [dG, ZG] = (0, gk.useState)(null), [jG, MG] = (0, gk.useState)("explore"), nG = (0, gk.useRef)(!1), eG = (0, gk.useCallback)((kk => {
        (0, lk.unstable_batchedUpdates)((() => {
          Bm(kk), sm((mk => ({
            ...Om(kk, Nk),
            isFavourite: mk.isFavourite
          })))
        }))
      }), [Nk]);
      (0, gk.useEffect)((() => {
        null === Hm.b.get("gameEntrySource") && (0, Hm.l)("gameInformationPageDirect")
      }), []);
      const XG = (0, gk.useRef)(null);
      (0, gk.useEffect)((() => {
        const kk = kk => {
            XG.current = kk.target instanceof Element ? kk.target.closest("a, button") : null
          },
          mk = kk => {
            "Tab" === kk.key && (XG.current = null)
          };
        return document.addEventListener("pointerdown", kk, !0), document.addEventListener("keydown", mk, !0), () => {
          document.removeEventListener("pointerdown", kk, !0), document.removeEventListener("keydown", mk, !0)
        }
      }), []), (0, Pk.e)("Enter", (kk => {
        const mk = kk.target instanceof Element ? kk.target : null;
        if (kk.defaultPrevented || null !== mk && void 0 !== mk && mk.closest("input, textarea, select")) return;
        const Gk = null === mk || void 0 === mk ? void 0 : mk.closest("a, button");
        Gk && Gk !== XG.current || (kk.preventDefault(), IG())
      })), (0, Lk.c)(Ak.navigateToHomePage);
      const UG = QG.length > 0 || hG.length > 0,
        gG = QG[0],
        lG = Cm.asksLeader || !kG.useRejoinLastLobbyButton || 0 === QG.length,
        pG = Wm && null === kG.ownerSocialPreviewWithoutLocation,
        qG = Vk.getPlayerName() === (null === tm || void 0 === tm || null === (mk = tm.owner) || void 0 === mk ? void 0 : mk.name),
        CG = Vk.playerHasRank("developer") || Vk.playerHasRank("admin") && qG ? (0, Qm.f)(qm.gameNameWithVariation, !0) : null,
        oG = null !== (Gk = null === (Hk = kG.badges.find((kk => "event" === kk.type))) || void 0 === Hk ? void 0 : Hk.event) && void 0 !== Gk ? Gk : null,
        RG = lG ? nk.k : nk.d,
        PG = function(kk, mk, Gk, Qk) {
          const hk = void 0 === mk || Gk ? null : Qk("homePage:rejoinLobbyNumber", {
            number: mk
          });
          return kk.length > 0 ? {
            target: kk,
            label: Qk("general:join"),
            reserveLabel: hk
          } : {
            target: mk,
            label: null !== hk && void 0 !== hk ? hk : Qk("general:join"),
            reserveLabel: null
          }
        }(Dm, gG, !lG, Nk),
        LG = (0, Yk.jsx)(Mk.h, {
          tooltipInner: (0, Yk.jsx)("div", {
            children: Nk("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Yk.jsx)(RG, {
            className: "GameInformationButton",
            padDefaultFocus: lG,
            disabled: Cm.requested,
            onClick: () => {
              IG()
            },
            children: (0, Yk.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [lG && !Cm.requested && (0, Yk.jsxs)(Yk.Fragment, {
                children: [(0, Yk.jsx)(bk.c, {
                  name: "play"
                }), " "]
              }), (0, Tm.c)(Nk, Cm, "homePage:quickPlay")]
            })
          })
        });
      (0, gk.useEffect)((() => {
        if (!Wm || Fk) return;
        let kk = !0;
        const mk = (0, mm.t)(qm.gameNameWithVariation);
        return Bk.b.getGame(Vk, mk).then((mk => {
          kk && (mk.takenDown ? fm({
            ownGame: mk
          }) : eG(mk))
        })).catch((mk => {
          const Gk = null !== (0, Bk.g)(mk);
          Gk || console.error("Failed to get Custom Game information", mk), kk && (Gk ? fm({
            ownGame: null
          }) : (0, Ak.navigateToHomePage)())
        })), Bk.b.getFavouriteGames(Vk).then((Gk => {
          kk && sm((kk => ({
            ...kk,
            isFavourite: Gk.includes(mk)
          })))
        })).catch((mk => {
          console.error("Failed to get favourite games", mk), kk && ym(!0)
        })), () => {
          kk = !1
        }
      }), [Wm, Fk, qm.gameNameWithVariation, eG, Vk]), (0, gk.useEffect)((() => {
        null !== Fm && Nm(Nk, Fm.ownGame)
      }), [Fm, Nk]);
      const iG = !Wm && null === zm;

      function IG(kk) {
        (0, Tm.m)(qm.gameNameWithVariation, null !== kk && void 0 !== kk ? kk : null, "game_page", void 0 !== kk) || function(kk) {
          (0, Im.d)();
          const mk = void 0 === kk ? (0, xm.j)() : null;
          jm(null !== mk && void 0 !== mk ? mk : (0, qk.b)(qm.gameNameWithVariation, kk))
        }(kk)
      }(0, gk.useEffect)((() => {
        iG && (0, Ak.navigateToHomePage)()
      }), [iG]), (0, gk.useEffect)((() => {
        if (!1 === kG.canCreateCustomLobbies) return;
        let kk = !0;
        return null !== kG.showWorldsInsteadOfCustomLobbies && !1 === Fk && (xG(!0), Bk.b.getFavouriteLobbies(Vk).then((kk => {
          ZG(kk)
        })), Bk.b.getOpenCustomLobbies(Vk, {
          gameNameWithVariation: kG.showWorldsInsteadOfCustomLobbies ? "classic" : qm.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === jG,
          onlyFavouriteLobbies: "favourite" === jG
        }).then((mk => {
          kk && (0, lk.unstable_batchedUpdates)((() => {
            JG(mk), xG(!1)
          }))
        })).catch((mk => {
          console.error("Failed to get open custom lobbies", mk), kk && xG(!1)
        }))), () => {
          kk = !1
        }
      }), [Fk, qm, jG, kG.showWorldsInsteadOfCustomLobbies, kG.canCreateCustomLobbies, Vk]);
      const TG = (0, gk.useCallback)((async kk => {
          try {
            if (!dG) return;
            dG.includes(kk) ? (Bk.b.unfavouriteLobby(Vk, kk), ZG(dG.filter((mk => mk !== kk)))) : (Bk.b.favouriteLobby(Vk, kk).catch((kk => {
              console.error("Failed to favourite lobby", kk)
            })), ZG([...dG, kk]))
          } catch (mk) {
            console.error("Failed to like lobby", mk)
          }
        }), [Vk, dG]),
        vG = (null === tm || void 0 === tm ? void 0 : tm.schematicId) === (0, mm.t)(Um.gameNameWithVariation) ? tm : null,
        SG = vG && (0, Sk.E)(Um.gameNameWithVariation, (kk => Nk(kk)), vG);
      (0, yk.f)(vG && (0, Sk.w)(Um.gameNameWithVariation, vG));
      const uG = tk.featureFlags.canUseCustomLobbies && !0 === kG.canCreateCustomLobbies;
      (0, gk.useEffect)((() => {
        uG && (0, rk.j)()
      }), [uG]);
      const DG = (0, Yk.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Yk.jsx)(Ok, {
          gameNameWithVariation: qm.gameNameWithVariation
        })
      });
      return (0, Yk.jsx)(Yk.Fragment, {
        children: (0, Yk.jsxs)("article", {
          className: Xk()("GameInformation", {
            GameInformationFadeIn: mG,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (ek = kG.countdownInformation) || void 0 === ek ? void 0 : ek.type)
          }),
          children: [SG && (0, Yk.jsx)(Ck.c, {
            meta: SG
          }), (0, Yk.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Yk.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Yk.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Yk.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Yk.jsx)("div", {
                  className: Xk()("GameInformationTopBackgroundImage", Jk.f),
                  style: (0, Jk.d)(GG),
                  children: (0, Yk.jsx)(Jk.b, {
                    image: GG
                  })
                })]
              }), (0, Yk.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Yk.jsx)(lm.b, {
                  gamePage: !0
                }), (0, Yk.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Yk.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Yk.jsxs)("div", {
                      className: Xk()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: pG
                      }),
                      children: [kG.badges.map((kk => (0, Yk.jsx)(Qk.c, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${kk.type}`,
                        children: (0, Yk.jsx)(Tk.e, {
                          badge: kk
                        })
                      }, kk.type))), Wm && (0, Yk.jsx)(Qk.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Yk.jsx)(Ik.d, {
                          text: (0, hk.wb)({
                            type: "playerCrafted"
                          })
                        })
                      }), kG.category && (0, Yk.jsx)(Qk.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Yk.jsx)(Ik.d, {
                          text: [{
                            str: (0, hk.xb)(kG.category).toUpperCase()
                          }]
                        })
                      }), null !== kG.ccu && (0, Yk.jsxs)(Qk.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Yk.jsx)(bk.c, {
                          name: "user"
                        }), (0, Mm.x)(kG.ccu), " online"]
                      }), null !== kG.ownerSocialPreviewWithoutLocation && (0, Yk.jsxs)(Qk.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Yk.jsx)("span", {
                          children: "Made by"
                        }), (0, Yk.jsx)(sk.f, {
                          playerSocialPreview: {
                            ...kG.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), pG && (0, Yk.jsxs)(Qk.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Yk.jsx)("span", {
                          children: "Made by"
                        }), (0, Yk.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== kG.favourites && (null !== kG.isFavourite || Wm && !Am) && (0, Yk.jsx)(nk.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== nG.current && (nG.current = !0, null !== kG.isFavourite)) {
                              const kk = (0, mm.t)(qm.gameNameWithVariation);
                              let mk;
                              kG.isFavourite ? (mk = -1, Bk.b.unfavouriteGame(Vk, kk).catch((kk => {
                                console.error("Failed to get unfavourite game", kk)
                              })).finally((() => {
                                nG.current = !1
                              }))) : (mk = 1, Bk.b.favouriteGame(Vk, kk).catch((kk => {
                                console.error("Failed to get favourite game", kk)
                              })).finally((() => {
                                nG.current = !1
                              }))), sm((kk => ({
                                ...kk,
                                isFavourite: !kk.isFavourite
                              }))), sm((kk => ({
                                ...kk,
                                favourites: kk.favourites + mk
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (uk = kG.isFavourite) && void 0 !== uk && uk,
                        disabled: null === kG.isFavourite,
                        className: Xk()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === kG.isFavourite
                        })
                      }, null === kG.isFavourite ? "pending" : "known"), Wm && !pG && tk.featureFlags.useSocialFeatures && !qG && (0, Yk.jsx)(Rm.c, {
                        targetType: "customGame",
                        targetId: (0, mm.t)(qm.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), CG && (Wm || (0, dm.h)(CG)) && (0, Yk.jsxs)(nk.k, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          jm((0, hm.p)(CG))
                        },
                        children: [(0, Yk.jsx)(bk.c, {
                          name: "star-christmas"
                        }), " ", Nk("studio:viewInStudio")]
                      }), Wm && Vk.playerHasRank("developer") && (0, Yk.jsxs)(nk.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, nm.d)({
                            schematicId: (0, mm.t)(qm.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Yk.jsx)(bk.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Wm && Vk.playerHasRank("developer") && (0, Yk.jsxs)(nk.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          fk.NotificationProvider.showCustomPopup({
                            body: () => (0, Yk.jsx)(gm, {
                              schematicId: (0, mm.t)(qm.gameNameWithVariation),
                              gameName: kG.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Yk.jsx)(bk.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Dk = kG.countdownInformation) || void 0 === Dk ? void 0 : Dk.type) && (0, Yk.jsxs)(Qk.c, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Yk.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Yk.jsx)(ik.c, {
                            toTime: kG.countdownInformation.countdownToTime
                          })]
                        }), (0, Yk.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: kG.countdownInformation.previewText
                        })]
                      })]
                    }, pG ? "pending" : "shown"), (0, Yk.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Yk.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Yk.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [kG.title, " ", kG.variationTitle && (null === (ak = Zm.e[qm.gameNameWithVariation]) || void 0 === ak ? void 0 : ak.variationThumbnailUseBigRatio) && (0, Yk.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: kG.variationTitle
                          })]
                        })
                      }), kG.listedVariations && kG.listedVariations.length > 1 && (0, Yk.jsx)("div", {
                        className: Xk()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (wk = Zm.e[qm.gameNameWithVariation]) || void 0 === wk ? void 0 : wk.variationThumbnailUseBigRatio
                        }),
                        children: kG.listedVariations.map((kk => {
                          var mk, Gk;
                          return (0, Yk.jsxs)(Vm, {
                            variation: kk,
                            isSelected: qm.gameNameWithVariation === kk,
                            children: [null !== Wk && (0, Yk.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Yk.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Yk.jsx)(bk.c, {
                                  name: "user"
                                }), " ", (0, Mm.x)(null !== (mk = Wk[kk]) && void 0 !== mk ? mk : 0)]
                              })
                            }), (0, Yk.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Nk(null !== (Gk = Zm.e[kk].variationTitle) && void 0 !== Gk ? Gk : Zm.e[kk].title)
                            }), (0, Yk.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, jk.filterBadges)(Zm.e[kk].badges).map((kk => (0, Yk.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + kk.type,
                                children: (0, Yk.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Yk.jsx)(Tk.e, {
                                    badge: kk
                                  })
                                })
                              }, kk.type)))
                            })]
                          }, kk)
                        }))
                      })]
                    }), kG.description && (0, Yk.jsx)("p", {
                      className: "GameInformationDescription",
                      children: kG.description
                    })]
                  }), (0, Yk.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Yk.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!lG && (0, Yk.jsx)(Mk.h, {
                        tooltipInner: (0, Yk.jsx)("div", {
                          children: Nk("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Yk.jsx)(nk.k, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            IG(gG)
                          },
                          children: (0, Yk.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Yk.jsx)(bk.c, {
                              name: "play"
                            }), " ", Nk("homePage:rejoinLobbyNumber", {
                              number: gG
                            })]
                          })
                        })
                      }), lG && LG]
                    }), (0, Yk.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!lG && LG, (0, Yk.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Yk.jsx)(bk.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Yk.jsx)(Uk.d, {
                          className: "JoinLobbyInput",
                          placeholderText: Nk("homePage:lobbyName"),
                          maxLength: Mm.w,
                          domRef: wm,
                          onValueChange: kk => {
                            kk = (0, Mm.W)(kk), am(kk)
                          },
                          onEnter: () => {
                            IG(PG.target)
                          }
                        }), (0, Yk.jsx)(nk.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            IG(PG.target)
                          },
                          children: (0, Yk.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Yk.jsx)("span", {
                              children: PG.label
                            }), null !== PG.reserveLabel && (0, Yk.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: PG.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Yk.jsxs)("section", {
                      className: Xk()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !UG
                      }),
                      children: [(0, Yk.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Yk.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Yk.jsx)(bk.c, {
                            name: "clock-rotate-left"
                          }), UG && (0, Yk.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Nk("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Yk.jsx)(Pm.e, {
                        lobbyGroups: [QG, hG],
                        onLobbyClick: kk => {
                          IG(kk)
                        },
                        keyPrefix: qm.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== oG && (0, Yk.jsx)(vk.d, {
                eventName: oG,
                children: bm && !Wm && (0, Yk.jsx)(gk.Suspense, {
                  fallback: null,
                  children: (0, Yk.jsx)(bm, {
                    gameNameWithVariation: qm.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), kG.description && (0, Yk.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: kG.description
              }), bm && null === oG && !Wm && (0, Yk.jsx)(gk.Suspense, {
                fallback: null,
                children: (0, Yk.jsx)(bm, {
                  gameNameWithVariation: qm.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), uG && (0, Yk.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Yk.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Yk.jsxs)("div", {
                  className: Xk()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === kG.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === kG.showWorldsInsteadOfCustomLobbies && (0, Yk.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Yk.jsx)(bk.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Yk.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Yk.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Nk("game:worlds")]
                    })]
                  }), !1 === kG.showWorldsInsteadOfCustomLobbies && (0, Yk.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Yk.jsx)(bk.c, {
                      name: "joystick"
                    }), (0, Yk.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Yk.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Nk("homePage:customLobbies")]
                    })]
                  }), (0, Yk.jsx)(nk.ab, {
                    onClick: () => {
                      MG("explore")
                    },
                    active: "explore" === jG,
                    children: Nk("general:explore")
                  }), (0, Yk.jsx)(nk.ab, {
                    onClick: () => {
                      MG("favourite")
                    },
                    active: "favourite" === jG,
                    children: Nk("homePage:favouriteLobbies")
                  }), (0, Yk.jsx)(nk.ab, {
                    onClick: () => {
                      MG("owned")
                    },
                    active: "owned" === jG,
                    children: Nk("homePage:ownedLobbies")
                  })]
                }), (0, Yk.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Yk.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Yk.jsx)(pm.b, {
                      label: "Create",
                      gameNameWithVariation: qm.gameNameWithVariation,
                      onClick: () => {
                        (0, rk.f)(qm.gameNameWithVariation)
                      }
                    }), !0 === cG && (0, Yk.jsx)(pm.j, {}), !1 === cG && (0, Yk.jsx)(om, {
                      customLobbies: HG,
                      favouriteLobbies: dG,
                      toggleLikeLobby: TG,
                      showReport: tk.featureFlags.useSocialFeatures && "owned" !== jG
                    })]
                  }), DG]
                })]
              })
            })]
          }), !uG && DG]
        })
      })
    }

    function Vm(kk) {
      let {
        variation: mk,
        isSelected: Gk,
        children: hk
      } = kk;
      const dk = Zm.e[mk],
        jk = (0, xk.i)(mk, (0, xk.l)(dk)),
        Mk = (0, ck.e)(jk),
        nk = (0, Hk.g)([(0, xk.e)(mk, (0, xk.b)(dk))]);
      return (0, Yk.jsxs)(Qk.c, {
        as: Ak.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Sk.w)(mk),
        replace: !0,
        className: Xk()("GameInformationVariation", Jk.f, {
          SelectedGameInformationVariation: Gk
        }),
        onClick: kk => {
          if (!(0, Fk.c)(kk)) return;
          const Gk = (0, pk.o)(mk);
          Zk.j.setItem(Gk, mk)
        },
        onMouseEnter: nk.start,
        onMouseLeave: nk.cancel,
        onFocus: nk.start,
        onBlur: nk.cancel,
        style: null !== Mk.src ? {
          "--variation-art": `url(${Mk.src})`
        } : void 0,
        children: [(0, Yk.jsx)(Jk.b, {
          image: Mk
        }), hk]
      })
    }
  },
  9634: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => pk
    });
    var Qk = Gk(68),
      hk = Gk(1913),
      ck = Gk(1958),
      xk = Gk(2983),
      Hk = Gk(1355),
      Jk = Gk(1922),
      dk = Gk(1770),
      Zk = Gk(1807),
      jk = Gk(1291),
      Mk = Gk.n(jk),
      nk = Gk(9629),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        info: mk,
        className: Gk
      } = kk;
      const {
        statusText: Qk,
        rowText: hk
      } = (0, nk.e)();
      return (0, ek.jsxs)("div", {
        className: Mk()("GameApprovalInfoDetails", Gk),
        children: [(0, ek.jsxs)("div", {
          className: Mk()("GameApprovalInfoSummary", mk.overallPassed ? "Passed" : "Failed"),
          children: [(0, ek.jsx)(Zk.c, {
            name: mk.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, ek.jsx)("span", {
            children: Qk(mk.status)
          })]
        }), mk.rows.length > 0 && (0, ek.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: mk.rows.map((kk => {
            const {
              label: mk,
              value: Gk
            } = hk(kk);
            return (0, ek.jsxs)("div", {
              className: Mk()("GameApprovalInfoRow", kk.passed ? "Passed" : "Failed"),
              children: [(0, ek.jsx)(Zk.c, {
                name: kk.passed ? "check" : "xmark"
              }), (0, ek.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, ek.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: mk
                }), null !== Gk && (0, ek.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Gk
                })]
              })]
            }, kk.kind)
          }))
        })]
      })
    }
    var Uk = Gk(1424),
      gk = Gk(1757),
      lk = Gk(1533);

    function pk(kk) {
      gk.NotificationProvider.showCustomPopup({
        body: () => (0, ek.jsx)(qk, {
          ...kk
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function qk(kk) {
      let {
        schematicId: mk,
        canOverride: Gk,
        onApprovalChanged: jk
      } = kk;
      const {
        t: Mk
      } = (0, Uk.F)(), {
        userContext: nk
      } = (0, Hk.b)(), gk = (0, xk.b)(), [pk, qk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(null), [Pk, Lk] = (0, Qk.useState)(!1), ik = (0, Qk.useCallback)((() => {
        Rk(null), ck.b.getGameApprovalInfo(nk, mk).then((kk => {
          gk.current && qk(kk)
        })).catch((kk => {
          console.error("Failed to get game approval info", kk), gk.current && Rk(Mk("studio:approvalLoadFailed"))
        }))
      }), [nk, mk, gk, Mk]);
      (0, Qk.useEffect)((() => {
        ik()
      }), [ik]);
      const Ik = kk => {
        Pk || (Lk(!0), ck.b.setGameApproval(nk, mk, kk).then((() => {
          null === jk || void 0 === jk || jk(), gk.current && ik()
        })).catch((kk => {
          console.error("Failed to set game approval", kk)
        })).finally((() => {
          gk.current && Lk(!1)
        })))
      };
      return (0, ek.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, ek.jsx)(lk.d, {
          role: "heading",
          "aria-level": 1,
          children: Mk("studio:approvalTitle")
        }), !pk && !Ck && (0, ek.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, ek.jsx)(Jk.b, {})
        }), Ck && (0, ek.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Ck
        }), pk && (0, ek.jsxs)(ek.Fragment, {
          children: [(0, ek.jsx)(Xk, {
            info: pk
          }), Gk && (0, ek.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== pk.manualOverride && (0, ek.jsx)(dk.h, {
              tooltipInner: (0, ek.jsx)("div", {
                children: Mk("studio:approvalApproveTooltip")
              }),
              children: (0, ek.jsxs)(hk.k, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Ik(!0)
                },
                disabled: Pk,
                children: [(0, ek.jsx)(Zk.c, {
                  name: "check"
                }), " ", Mk("studio:approvalApprove")]
              })
            }), !1 !== pk.manualOverride && (0, ek.jsx)(dk.h, {
              tooltipInner: (0, ek.jsx)("div", {
                children: Mk("studio:approvalDenyTooltip")
              }),
              children: (0, ek.jsxs)(hk.S, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Ik(!1)
                },
                disabled: Pk,
                children: [(0, ek.jsx)(Zk.c, {
                  name: "xmark"
                }), " ", Mk("studio:approvalDeny")]
              })
            }), null !== pk.manualOverride && (0, ek.jsx)(dk.h, {
              tooltipInner: (0, ek.jsx)("div", {
                children: Mk("studio:approvalClearOverrideTooltip")
              }),
              children: (0, ek.jsxs)(hk.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Ik(null)
                },
                disabled: Pk,
                children: [(0, ek.jsx)(Zk.c, {
                  name: "arrows-rotate"
                }), " ", Mk("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9629: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      e: () => xk
    });
    var Qk = Gk(450),
      hk = Gk(1424);
    const ck = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function xk() {
      const {
        t: kk,
        selectedLanguage: mk
      } = (0, hk.F)();
      return {
        statusText: mk => kk(ck[mk]),
        rowText: Gk => {
          const ck = (kk, Gk) => (0, Qk.V)((0, hk.o)(mk.code, kk), 0, Gk),
            xk = (mk, Gk) => null === Gk ? mk : kk("studio:approvalWithMinDays", {
              value: mk,
              days: Gk
            });
          switch (Gk.kind) {
            case "ownerAccountAge": {
              const mk = Gk.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: kk("studio:approvalAccountAgeLabel"),
                value: xk(kk(mk, {
                  age: ck(mk, Gk.accountAgeMs)
                }), Gk.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: kk("studio:approvalSinceUnbannedLabel"), value: xk(ck("studio:approvalSinceUnbannedLabel", Gk.sinceMs), Gk.minDays)
              };
            case "reportHold": {
              const {
                detail: mk
              } = Gk;
              if (null === mk) return {
                label: kk("studio:approvalUnderInvestigation"),
                value: null
              };
              const Qk = mk.weightedReporters.toFixed(1),
                hk = mk.threshold.toFixed(1),
                xk = kk("studio:approvalReportHoldLabel", {
                  hours: mk.windowHours
                });
              if (null === mk.heldUntil) return {
                label: xk,
                value: kk("studio:approvalReportHoldValue", {
                  weightedReporters: Qk,
                  threshold: hk
                })
              };
              const Hk = "studio:approvalReportHoldValueHeld";
              return {
                label: xk,
                value: kk(Hk, {
                  weightedReporters: Qk,
                  threshold: hk,
                  time: ck(Hk, mk.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Hk(kk) {
      return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
    }
  },
  13102: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk,
      h: () => gk
    });
    var Qk = Gk(730),
      hk = Gk(906),
      ck = Gk(757),
      xk = Gk(1266),
      Hk = Gk(434),
      Jk = Gk(2579),
      dk = Gk(3087),
      Zk = Gk(1958),
      jk = Gk(1757),
      Mk = Gk(1362),
      nk = Gk(13099),
      ek = Gk(1976),
      Xk = Gk(2005);

    function Uk(kk, mk) {
      const Gk = !0 === mk.debugResult.gameRefused,
        ck = Gk || mk.code === Qk.i.REQUEST_TO_MATCHMAKING ? (0, nk.p)(mk.message) : null;
      if (null !== ck) return Ck(kk, kk((0, nk.t)(ck)), kk(nk.r[ck])), !0;
      if (Gk) return async function(kk) {
        const {
          gameNameWithVariation: mk,
          lobbyName: Gk,
          shownLobbyName: Qk
        } = Jk.gameBridge.latest("connectedGame"), hk = "classic" === mk && (0, Hk.r)(Gk) ? Qk : await (0, dk.j)(kk, mk, Gk);
        return "" !== hk ? kk("general:cantJoinGame", {
          game: hk
        }) : kk("general:cantJoinThisGame")
      }(kk).then((Gk => {
        Ck(kk, Gk, mk.message)
      })), !0;
      const {
        joinFailure: xk
      } = mk.debugResult, Zk = "refused" === (null === xk || void 0 === xk ? void 0 : xk.at) ? xk.code : null;
      return Zk === hk.c.reviewLobbyEmpty.code ? (Ck(kk, kk("general:cantJoinThisGame"), hk.c.reviewLobbyEmpty.text), !0) : Zk === hk.c.schematicNotPublished.code ? (async function(kk, mk) {
        const Gk = lk(),
          Qk = await qk(Gk);
        if (null === Qk || Qk.gamePublished || !await async function(kk) {
            const mk = await Mk.userContextManager.getCurrentUserContext();
            return !mk.playerHasRank("developer") || mk.getPlayerName() === kk.owner.name
          }(Qk)) return void Ck(kk, kk("general:cantJoinThisGame"), mk);
        await pk(kk, "rocket-launch", kk("studio:gameNotPublishedTitle", {
          game: Qk.name
        }), kk("studio:publishInStudio"), Gk)
      }(kk, mk.message), !0) : (Zk === hk.c.schematicBanned.code || Zk === hk.c.customGameTakenDown.code) && (qk(lk()).then((mk => {
        gk(kk, mk)
      })), !0)
    }

    function gk(kk, mk) {
      !0 !== (null === mk || void 0 === mk ? void 0 : mk.takenDown) ? Ck(kk, kk("general:cantJoinThisGame"), hk.c.customGameTakenDown.text) : pk(kk, "lock", kk("studio:gameTakenDownTitle", {
        game: mk.name
      }), kk("studio:viewInStudio"), mk.schematicId)
    }

    function lk() {
      return (0, ck.t)(Jk.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pk(kk, mk, Gk, Qk, hk) {
      !0 === await jk.NotificationProvider.showPromptPopup({
        icon: mk,
        title: Gk,
        confirmText: Qk,
        cancelText: kk("general:cancel")
      }).getResult() && (0, ek.navigatePreserveSearch)((0, Xk.p)((0, xk.e)(hk), "manage"))
    }
    async function qk(kk) {
      try {
        return await Zk.b.getGame(await Mk.userContextManager.getCurrentUserContext(), kk, !0)
      } catch (mk) {
        return (0, Zk.f)(mk) || console.error(`Failed to get game ${kk}`, mk), null
      }
    }

    function Ck(kk, mk, Gk) {
      jk.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: mk,
        subtitle: Gk,
        confirmText: kk("general:ok"),
        cancelText: ""
      })
    }
  },
  13099: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => Jk,
      h: () => xk,
      l: () => Zk,
      p: () => jk,
      r: () => nk,
      t: () => Mk
    });
    var Qk = Gk(906),
      hk = Gk(7066);

    function ck(kk) {
      return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function xk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const Hk = new Set([Qk.c.failedConnectionArgs.code, Qk.c.failedConnectionArgs2.code, Qk.c.failedConnectionArgs4.code, Qk.c.failedConnectionArgs5.code]);

    function Jk(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
    }
    let dk = 0;

    function Zk() {
      return dk++, 1 === dk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function jk(kk) {
      var mk;
      return null !== (mk = Object.keys(hk.b).find((mk => hk.b[mk] === kk))) && void 0 !== mk ? mk : null
    }

    function Mk(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const nk = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13324: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      e: () => Qk
    });
    const Qk = "skyblockSkills",
      hk = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);