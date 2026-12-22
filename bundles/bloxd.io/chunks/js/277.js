export const id = 277;
export const ids = [275, 277];
export const modules = {
  42019: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      openTeamRace: () => Pm,
      showTeamRaceResult: () => Lm
    });
    Gk(4692), Gk(39316), Gk(39319);
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(1424),
      Hk = Gk(1757),
      Jk = Gk(5175),
      dk = Gk(38836),
      Zk = Gk(38809),
      jk = Gk(4576),
      Mk = Gk(4101),
      nk = Gk(1807),
      ek = Gk(3231),
      Xk = Gk(1913),
      Uk = Gk(1355),
      gk = (Gk(5271), Gk(2672)),
      lk = Gk(3942),
      pk = Gk(4904),
      qk = Gk(2948),
      Ck = Gk(2024),
      Rk = Gk(5695),
      Pk = Gk(4999),
      Lk = Gk(4204),
      ik = Gk(3999),
      Ik = Gk(39291),
      Tk = Gk(3240),
      vk = Gk(4639),
      Sk = Gk(1925),
      uk = Gk(7136),
      Dk = Gk(1322);

    function ak(kk, mk) {
      return kk(`teamRace:team_${mk}`)
    }

    function wk(kk) {
      return `TeamRaceTeam-${kk}`
    }

    function Ek(kk) {
      let {
        team: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return (0, Dk.jsxs)("span", {
        className: hk()("TeamRaceTeamName", wk(mk)),
        children: [(0, Dk.jsx)(uk.b, {
          team: mk
        }), " ", ak(Gk, mk)]
      })
    }

    function Yk(kk) {
      const [mk, Gk] = kk.teams, Qk = mk.superGems + Gk.superGems;
      if (Qk <= 0 || mk.superGems === Gk.superGems) return [50, 50];
      const hk = mk.superGems > Gk.superGems,
        [ck, xk] = hk ? [mk.superGems, Gk.superGems] : [Gk.superGems, mk.superGems],
        Hk = xk > 0 ? Math.min(Math.ceil(100 * ck / Qk), 99) : 100;
      return hk ? [Hk, 100 - Hk] : [100 - Hk, Hk]
    }

    function Ok(kk) {
      let {
        race: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), [Qk, Hk] = mk.teams, Jk = Yk(mk), dk = Jk[0], [Zk, jk] = (0, ck.useState)(50);
      return (0, ck.useEffect)((() => {
        const kk = requestAnimationFrame((() => {
          jk(dk)
        }));
        return () => {
          cancelAnimationFrame(kk)
        }
      }), [dk]), (0, Dk.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Dk.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: mk.teams.map(((kk, Qk) => {
            let {
              team: xk
            } = kk;
            return (0, Dk.jsxs)(ck.Fragment, {
              children: [1 === Qk && (0, Dk.jsx)("div", {
                className: "TeamRaceVs",
                children: Gk("teamRace:vs")
              }), (0, Dk.jsxs)("div", {
                className: hk()("TeamRaceCrest", wk(xk), {
                  TeamRaceCrestOwn: xk === mk.own.team
                }),
                children: [(0, Dk.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Dk.jsx)(uk.b, {
                    team: xk,
                    large: !0
                  })
                }), (0, Dk.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Dk.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: ak(Gk, xk)
                  }), (0, Dk.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Gk("teamRace:share", {
                      share: Jk[Qk]
                    })
                  })]
                })]
              })]
            }, xk)
          }))
        }), (0, Dk.jsxs)("div", {
          className: hk()("TeamRaceTugBar", wk(Hk.team)),
          role: "img",
          "aria-label": Gk("teamRace:sharesA11y", {
            first: ak(Gk, Qk.team),
            firstShare: Jk[0],
            second: ak(Gk, Hk.team),
            secondShare: Jk[1]
          }),
          children: [(0, Dk.jsx)("div", {
            className: hk()("TeamRaceTugFill", wk(Qk.team)),
            style: {
              transform: `scaleX(${Zk/100})`
            }
          }), (0, Dk.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Zk}%)`
            }
          })]
        })]
      })
    }

    function Kk(kk) {
      let {
        race: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, xk.F)();
      if (Date.now() >= mk.endsAtMs) {
        const kk = (0, xk.e)(Qk.code, "teamRace:raceOver", mk.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Dk.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Gk("teamRace:raceOver", {
            date: kk
          })
        })
      }
      return (0, Dk.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Dk.jsx)(nk.c, {
          name: "hourglass"
        }), (0, Dk.jsx)(vk.d, {
          toTime: mk.endsAtMs,
          short: !0
        })]
      })
    }
    const bk = "nova",
      tk = "hands_0";

    function Bk(kk) {
      var mk;
      return null !== (mk = kk.hyperPack) && void 0 !== mk ? mk : null
    }

    function Nk(kk, mk) {
      return "gloves" === mk ? {
        pack: Bk(kk),
        cut: !1
      } : "boots" === mk && null !== kk.restPack ? {
        pack: kk.restPack,
        cut: !1
      } : {
        pack: kk.topPack,
        cut: "boots" === mk
      }
    }

    function Wk(kk, mk) {
      return null === Nk(kk, mk).pack
    }

    function Vk(kk, mk) {
      var Gk, Qk;
      if ("gloves" === mk) {
        var hk, ck;
        const mk = Bk(kk);
        return null !== (hk = null === mk ? null : null === (ck = (0, Jk.m)(mk)) || void 0 === ck ? void 0 : ck.cosmetics) && void 0 !== hk ? hk : {
          hands: tk
        }
      }
      const {
        pack: xk,
        cut: Hk
      } = Nk(kk, mk), dk = null !== (Gk = null === xk ? null : null === (Qk = (0, Jk.m)(xk)) || void 0 === Qk ? void 0 : Qk.cosmetics) && void 0 !== Gk ? Gk : Ck.c[bk].cosmetics;
      return Hk ? {
        shoes: dk.shoes
      } : dk
    }

    function zk(kk) {
      var mk;
      let {
        prizes: Gk,
        piece: Qk,
        className: ck,
        onOpen: Hk
      } = kk;
      const {
        t: Jk
      } = (0, xk.F)(), {
        pack: dk,
        cut: Zk
      } = Nk(Gk, Qk), jk = "gloves" === Qk ? function(kk) {
        var mk, Gk;
        const Qk = Bk(kk);
        return null !== (mk = null !== (Gk = null === Qk ? null : (0, Pk.b)(Qk)) && void 0 !== Gk ? Gk : (0, Pk.d)("hands", tk)) && void 0 !== mk ? mk : (0, Tk.i)(bk)
      }(Gk) : null !== (mk = null === dk ? null : (0, Pk.b)(dk)) && void 0 !== mk ? mk : (0, Tk.i)(bk), Mk = hk()("TeamRaceArt", ck, {
        TeamRaceArtFeet: Zk
      }), ek = (0, Dk.jsx)("img", {
        src: jk,
        alt: "",
        draggable: !1
      });
      return void 0 === Hk ? (0, Dk.jsx)("div", {
        className: Mk,
        children: ek
      }) : (0, Dk.jsxs)("button", {
        type: "button",
        className: hk()(Mk, "TeamRaceArtButton"),
        "aria-label": Jk("teamRace:seePrize"),
        onClick: Hk,
        children: [ek, (0, Dk.jsx)(nk.c, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Ak(kk, mk) {
      const {
        topPack: Gk,
        restPack: Qk
      } = kk, hk = Bk(kk);
      return (0, ck.useMemo)((() => ({
        cosmetics: Vk({
          topPack: Gk,
          restPack: Qk,
          hyperPack: hk
        }, mk),
        emote: null
      })), [Gk, Qk, hk, mk])
    }

    function yk(kk) {
      let {
        prizes: mk,
        piece: Gk,
        name: Qk
      } = kk;
      const hk = Ak(mk, Gk);
      return (0, Dk.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": Qk,
        children: (0, Dk.jsx)(Ik.e, {
          outfit: hk,
          fallback: (0, Dk.jsx)(zk, {
            prizes: mk,
            piece: Gk,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Fk(kk, mk) {
      return "gloves" === mk || "boots" === mk && (null !== kk.restPack || null === kk.topPack)
    }

    function fk(kk) {
      let {
        prizes: mk,
        piece: Gk,
        reveal: Qk = !1,
        onOpen: Hk,
        name: Jk = "",
        children: dk
      } = kk;
      const {
        t: Zk
      } = (0, xk.F)(), jk = (0, ck.useRef)(null);
      return (0, Sk.c)(jk), (0, Dk.jsxs)("div", {
        className: hk()("TeamRaceHero", {
          TeamRaceHeroReveal: Qk
        }),
        children: [(0, Dk.jsx)("div", {
          ref: jk,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), Qk && (0, Dk.jsx)(rk, {}), Qk && Fk(mk, Gk) ? (0, Dk.jsx)(yk, {
          prizes: mk,
          piece: Gk,
          name: Jk
        }) : (0, Dk.jsx)(zk, {
          prizes: mk,
          piece: Gk,
          className: "TeamRaceHeroArt",
          onOpen: Hk
        }), Wk(mk, Gk) && (0, Dk.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Zk("teamRace:artComingSoon")
        }), void 0 !== dk && (0, Dk.jsx)("div", {
          className: "TeamRaceHeroText",
          children: dk
        })]
      })
    }

    function rk() {
      return (0, Dk.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((kk, mk) => (0, Dk.jsx)("span", {
          style: {
            transform: `rotate(${45*mk}deg)`
          }
        }, mk)))
      })
    }

    function sk(kk) {
      let {
        team: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return (0, Dk.jsxs)("span", {
        className: hk()("TeamRaceBadge", wk(mk)),
        children: [(0, Dk.jsx)(nk.c, {
          name: "award"
        }), Gk("teamRace:profileBadge")]
      })
    }

    function km(kk, mk) {
      return "rest" !== kk && (0, Rk.n)(mk) ? "skin" : "boots"
    }

    function mm(kk, mk, Gk) {
      return "gloves" === Gk ? function(kk, mk) {
        return null === mk ? kk("teamRace:skinGloves") : (0, ik.h)(mk)
      }(kk, Bk(mk)) : "boots" === Gk ? function(kk, mk) {
        return null === mk ? kk("teamRace:skinBoots") : (0, ik.h)(mk)
      }(kk, mk.restPack) : function(kk, mk) {
        return null === mk ? kk("teamRace:fullSkin") : (0, ik.h)(mk)
      }(kk, mk.topPack)
    }
    const Gm = "\0";

    function Qm(kk) {
      let {
        labelKey: mk,
        gems: Gk,
        options: Qk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), [ck, Hk = ""] = hk(mk, {
        ...Qk,
        gems: Gm
      }).split(Gm).map((kk => kk.replace(/^ | $/g, "\xa0")));
      return (0, Dk.jsxs)(Dk.Fragment, {
        children: [ck, void 0 === Gk ? (0, Dk.jsx)(Lk.g, {}) : (0, Dk.jsx)(Lk.f, {
          amount: Gk
        }), Hk]
      })
    }

    function hm(kk, mk) {
      return null !== mk && mk <= kk.topPlaces ? "top" : null !== mk && mk <= kk.prizePlaces ? "skin" : "rest"
    }

    function cm(kk) {
      var mk, Gk;
      let {
        race: Qk,
        team: hk,
        openPrize: ck
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)(), Jk = Qk.prizes[hk], dk = ak(Hk, hk), Zk = null === Qk.result && Qk.own.team === hk && Qk.own.superGems > 0 ? km(hm(Qk, Qk.own.place), Jk) : null, jk = (0, Rk.n)(Jk), Mk = jk ? [{
        piece: "skin",
        title: Hk("teamRace:topPlayers", {
          places: Qk.prizePlaces
        })
      }, {
        piece: "boots",
        title: Hk("teamRace:everyoneElse", {
          places: Qk.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: Hk("teamRace:everyoneOnTeam", {
          places: Qk.prizePlaces
        })
      }];
      return null !== (null !== (mk = Qk.hyperBonus) && void 0 !== mk ? mk : null) && null !== (null !== (Gk = Jk.hyperPack) && void 0 !== Gk ? Gk : null) && Mk.push({
        piece: "gloves",
        title: jk ? Hk("teamRace:hyperRest") : Hk("teamRace:hyperRestNoSkin", {
          places: Qk.prizePlaces
        })
      }), (0, Dk.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Dk.jsx)(fk, {
          prizes: Jk,
          piece: jk ? "skin" : "boots",
          onOpen: () => {
            ck(jk ? "skin" : "boots")
          },
          children: (0, Dk.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Dk.jsx)(uk.b, {
              team: hk
            }), " ", Hk("teamRace:ifTeamWins", {
              team: dk
            })]
          })
        }), (0, Dk.jsx)("div", {
          className: "TeamRaceTiers",
          children: Mk.map((kk => {
            let {
              piece: mk,
              title: Gk
            } = kk;
            return (0, Dk.jsx)(xm, {
              prizes: Jk,
              piece: mk,
              title: Gk,
              own: Zk === mk,
              onOpen: ck
            }, mk)
          }))
        })]
      })
    }

    function xm(kk) {
      let {
        prizes: mk,
        piece: Gk,
        title: Qk,
        own: ck = !1,
        className: Hk,
        onOpen: Jk
      } = kk;
      const {
        t: dk
      } = (0, xk.F)(), Zk = mm(dk, mk, Gk);
      return (0, Dk.jsxs)("button", {
        type: "button",
        className: hk()("TeamRaceTier", `TeamRaceTier-${Gk}`, Hk, {
          TeamRaceTierOwn: ck
        }),
        "aria-label": `${Qk}: ${Zk}. ${dk("teamRace:seePrize")}`,
        onClick: () => {
          Jk(Gk)
        },
        children: [(0, Dk.jsx)(zk, {
          prizes: mk,
          piece: Gk
        }), (0, Dk.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Dk.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: Qk
          }), (0, Dk.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: Zk
          })]
        }), (0, Dk.jsx)(nk.c, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), ck && (0, Dk.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: dk("teamRace:you")
        })]
      })
    }

    function Hm(kk) {
      var mk;
      let {
        race: Gk,
        close: Qk
      } = kk;
      (0, gk.usePurchasesAllowed)(), (0, pk.j)();
      const hk = null !== (mk = Gk.hyperBonus) && void 0 !== mk ? mk : null;
      return null === hk || Date.now() >= Gk.endsAtMs ? null : hk.subscribed ? (0, Dk.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Dk.jsx)(Qm, {
          labelKey: "teamRace:hyperYours",
          gems: hk.dailySuperGems
        })
      }) : (0, lk.k)() && (0, gk.subscriptionsSold)() ? (0, Dk.jsx)(qk.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          Qk(), (0, lk.u)(void 0, "teamRaceHyperRank")
        },
        children: (0, Dk.jsx)(Qm, {
          labelKey: "teamRace:hyperAdds",
          gems: hk.dailySuperGems
        })
      }) : null
    }

    function Jm(kk) {
      let {
        prizes: mk,
        openPrize: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)();
      return (0, Dk.jsx)(xm, {
        prizes: mk,
        piece: "gloves",
        title: Qk("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Gk
      })
    }
    var dm = Gk(1922),
      Zm = Gk(4925),
      jm = Gk(5066);

    function Mm(kk) {
      let {
        race: mk,
        team: Gk,
        piece: Qk,
        back: ck
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)(), Jk = mk.prizes[Gk], dk = ak(Hk, Gk), Zk = Ak(Jk, Qk), jk = (0, Rk.n)(Jk), Mk = Qk === (jk ? "skin" : "boots");
      return (0, Dk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Dk.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: mm(Hk, Jk, Qk)
        }), (0, Dk.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Dk.jsx)(Ik.e, {
            outfit: Zk
          }), Wk(Jk, Qk) && (0, Dk.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: Hk("teamRace:artComingSoon")
          })]
        }), null === mk.result && (0, Dk.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === Qk && Hk(jk ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: dk
          }), "boots" === Qk && (0, Dk.jsx)("span", {
            children: Hk("teamRace:bootsLosingTop", {
              team: dk,
              places: mk.prizePlaces
            })
          }), "skin" === Qk && Hk("teamRace:skinGoesTo", {
            team: dk,
            places: mk.prizePlaces
          }), "gloves" === Qk && Hk("teamRace:glovesGoTo", {
            team: dk,
            places: mk.prizePlaces
          }), Mk && (0, Dk.jsxs)("span", {
            className: hk()("TeamRacePrizeDetailBadge", wk(Gk)),
            children: [(0, Dk.jsx)(nk.c, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Dk.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Dk.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: Hk("teamRace:profileBadge")
              }), Hk("teamRace:badgeGoesTo", {
                team: dk,
                places: mk.topPlaces
              })]
            })]
          })]
        }), (0, Dk.jsx)(Xk.ab, {
          className: "TeamRaceAction",
          onClick: ck,
          children: Hk("teamRace:back")
        })]
      })
    }

    function nm(kk, mk) {
      const [Gk, Qk] = (0, ck.useState)(null);
      return [null === Gk ? null : (0, Dk.jsx)(Mm, {
        race: kk,
        team: Gk.team,
        piece: Gk.piece,
        back: () => {
          Qk(null)
        }
      }), function(kk) {
        Qk({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mk,
          piece: kk
        })
      }]
    }

    function em(kk) {
      let {
        race: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), {
        team: Qk,
        place: hk,
        prizeCutoff: ck,
        superGems: Hk
      } = mk.own, Jk = ak(Gk, Qk);
      if (null !== mk.result) return null;
      if (Hk > 0 && "rest" !== hm(mk, hk) || null === ck) return null;
      const dk = Math.max(ck - Hk + 1, 1);
      return (0, Dk.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Dk.jsx)(Qm, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: dk,
          options: {
            team: Jk,
            places: mk.prizePlaces
          }
        })
      })
    }
    const Xm = -1,
      Um = ["gold", "silver", "bronze"];

    function gm(kk) {
      let {
        race: mk,
        team: Gk,
        row: Qk,
        rowKey: ck,
        open: Hk,
        toggle: Jk,
        openPrize: dk,
        rowRef: Zk
      } = kk;
      const {
        t: jk
      } = (0, xk.F)(), {
        place: Mk,
        superGems: ek,
        isOwn: Xk,
        player: Uk
      } = Qk, gk = hm(mk, Mk), lk = null !== Mk && Mk <= Um.length ? Um[Mk - 1] : null, pk = null === mk.result, qk = mk.prizes[Gk], Ck = km(gk, qk), Rk = ak(jk, Gk), Pk = hk()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Xk,
        SeasonGiftingOwnRow: null === Uk
      }), ik = (0, Dk.jsxs)(Dk.Fragment, {
        children: [(0, Dk.jsx)("span", {
          className: hk()("SeasonGiftingRank", {
            TeamRaceMedal: null !== lk
          }, null !== lk && `TeamRaceMedal-${lk}`),
          children: null === Mk ? "-" : Mk.toLocaleString()
        }), null === Uk ? (0, Dk.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: jk("teamRace:you")
        }) : (0, Dk.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Dk.jsx)(Zm.f, {
            playerSocialPreview: {
              ...Uk,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !pk
          })
        }), (0, Dk.jsx)(Lk.f, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: ek
        })]
      });
      return (0, Dk.jsxs)("li", {
        ref: Zk,
        className: hk()("TeamRaceRow", {
          TeamRaceRowOpen: Hk,
          TeamRaceRowBadgePlace: "top" === gk,
          TeamRaceRowLastBadgePlace: Mk === mk.topPlaces
        }),
        children: [pk ? (0, Dk.jsx)("button", {
          type: "button",
          className: hk()(Pk, "TeamRaceRowButton"),
          "aria-expanded": Hk,
          onClick: () => {
            Jk(ck)
          },
          children: ik
        }) : (0, Dk.jsx)("div", {
          className: Pk,
          children: ik
        }), pk && Hk && (0, Dk.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Dk.jsx)(zk, {
            prizes: qk,
            piece: Ck,
            onOpen: () => {
              dk(Ck, Gk)
            }
          }), (0, Dk.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Dk.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: mm(jk, qk, Ck)
            }), "top" === gk && (0, Dk.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Dk.jsx)(nk.c, {
                name: "award"
              }), " ", jk("teamRace:profileBadge")]
            }), (0, Dk.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === gk && jk("teamRace:bootsGoTo", {
                team: Rk
              }), "rest" !== gk && "skin" === Ck && jk("teamRace:skinGoesTo", {
                team: Rk,
                places: mk.prizePlaces
              }), "rest" !== gk && "boots" === Ck && jk("teamRace:bootsEitherWay", {
                team: Rk,
                places: mk.prizePlaces
              })]
            }), "rest" !== gk && "skin" === Ck && (0, Dk.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: jk("teamRace:bootsInsteadIfLoses", {
                team: Rk,
                places: mk.prizePlaces,
                prize: mm(jk, qk, "boots")
              })
            }), "top" === gk && (0, Dk.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: jk("teamRace:badgeEitherWay", {
                team: Rk,
                places: mk.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function lm(kk) {
      let {
        race: mk,
        teamState: Gk,
        share: Qk,
        lists: Hk,
        shown: Jk,
        openPrize: dk,
        openKey: Zk,
        setOpenKey: jk,
        scrollMemory: Mk
      } = kk;
      const {
        t: nk
      } = (0, xk.F)(), {
        team: ek,
        top: Xk
      } = Gk, Uk = kk => {
        jk(ek, Zk === kk ? null : kk)
      }, gk = "loaded" === Hk, lk = gk && Xk.some((kk => kk.isOwn)), pk = gk && mk.own.team === ek && !lk && mk.own.superGems > 0, qk = (0, ck.useRef)(null), Ck = (0, ck.useRef)(null), Rk = (0, ck.useRef)(!1);
      return (0, ck.useEffect)((() => {
        const kk = qk.current,
          mk = Ck.current;
        if (Rk.current || null === kk || 0 === kk.clientHeight) return;
        const Gk = Mk[ek];
        null !== Gk ? (kk.scrollTop = Gk, Rk.current = !0) : null !== mk && (kk.scrollTop = mk.offsetTop - kk.offsetTop - kk.clientHeight / 2, Rk.current = !0)
      }), [lk, Jk, gk, Mk, ek]), (0, Dk.jsxs)("section", {
        className: hk()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", wk(ek)),
        children: [(0, Dk.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Dk.jsx)(Ek, {
            team: ek
          }), (0, Dk.jsx)("span", {
            className: "TeamRaceListShare",
            children: nk("teamRace:share", {
              share: Qk
            })
          })]
        }), !gk && (0, Dk.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === Hk ? nk("teamRace:leaderboardError") : (0, Dk.jsx)(dm.b, {})
        }), gk && 0 === Xk.length && !pk && (0, Dk.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: nk("teamRace:noScoreYet")
        }), gk && Xk.length > 0 && (0, Dk.jsx)("ol", {
          ref: qk,
          className: "SeasonGiftingRows",
          onScroll: kk => {
            Mk[ek] = kk.currentTarget.scrollTop
          },
          children: Xk.map((kk => (0, Dk.jsx)(gm, {
            race: mk,
            team: ek,
            row: {
              place: kk.place,
              superGems: kk.superGems,
              isOwn: kk.isOwn,
              player: kk.player
            },
            rowKey: kk.place,
            open: Zk === kk.place,
            toggle: Uk,
            openPrize: dk,
            rowRef: kk.isOwn ? Ck : void 0
          }, kk.place)))
        }), pk && (0, Dk.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Dk.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Dk.jsx)(gm, {
              race: mk,
              team: ek,
              row: {
                place: mk.own.place,
                superGems: mk.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: Xm,
              open: Zk === Xm,
              toggle: Uk,
              openPrize: dk
            })
          }), (0, Dk.jsx)(em, {
            race: mk
          })]
        })]
      })
    }

    function pm(kk) {
      let {
        race: mk,
        lists: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)(), [Hk, Jk] = (0, ck.useState)(mk.own.team), [dk, Zk] = nm(mk, mk.own.team), [jk, Mk] = (0, ck.useState)({
        sun: null,
        moon: null
      }), nk = (kk, mk) => {
        Mk((Gk => ({
          ...Gk,
          [kk]: mk
        })))
      }, ek = (0, ck.useRef)({
        sun: null,
        moon: null
      }), Xk = Yk(mk);
      return null !== dk ? dk : (0, Dk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Dk.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Dk.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Qk("teamRace:leaderboard")
          }), null === mk.result && (0, Dk.jsx)(Kk, {
            race: mk
          })]
        }), (0, Dk.jsx)(jm.d, {
          className: "TeamRaceTabs",
          ariaLabel: Qk("teamRace:teamTabs"),
          value: Hk,
          onChange: Jk,
          options: mk.teams.map(((kk, mk) => {
            let {
              team: Gk
            } = kk;
            return {
              value: Gk,
              label: (0, Dk.jsxs)(Dk.Fragment, {
                children: [(0, Dk.jsx)(Ek, {
                  team: Gk
                }), " ", Qk("teamRace:share", {
                  share: Xk[mk]
                })]
              })
            }
          }))
        }), (0, Dk.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: mk.teams.map(((kk, Qk) => (0, Dk.jsx)("div", {
            className: hk()("TeamRaceListSlot", {
              TeamRaceListShown: kk.team === Hk
            }),
            children: (0, Dk.jsx)(lm, {
              race: mk,
              teamState: kk,
              share: Xk[Qk],
              lists: Gk,
              shown: kk.team === Hk,
              openPrize: Zk,
              openKey: jk[kk.team],
              setOpenKey: nk,
              scrollMemory: ek.current
            })
          }, kk.team)))
        })]
      })
    }
    var qm = Gk(7144),
      Cm = Gk(7147);

    function om(kk) {
      (0, ck.useEffect)((() => {
        kk && dk.soundManager.play("exp_levelup", .6)
      }), [kk])
    }

    function Rm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      Hk.NotificationProvider.showCustomPopup({
        body: kk,
        middleScreenPopupClassName: hk()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: mk
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Pm(kk, mk) {
      null !== kk.result ? ((0, qm.e)("result", kk.raceId, mk), Lm(kk, kk.result, !0)) : (0, qm.b)("intro", kk.raceId, mk) ? im(kk) : ((0, qm.e)("intro", kk.raceId, mk), Rm((mk => (0, Dk.jsx)(Tm, {
        race: kk,
        close: mk
      }))))
    }

    function Lm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Rm((Qk => (0, Dk.jsx)(wm, {
        race: kk,
        result: mk,
        close: Qk,
        sting: Gk
      })))
    }

    function im(kk) {
      Rm((mk => (0, Dk.jsx)(Dm, {
        opened: kk,
        close: mk
      })))
    }

    function Im(kk) {
      let {
        opened: mk
      } = kk;
      const Gk = (0, Cm.b)(!0, !0),
        Qk = "loaded" === Gk.status && Gk.race.raceId === mk.raceId;
      return (0, Dk.jsx)(pm, {
        race: Qk ? Gk.race : mk,
        lists: Qk ? "loaded" : "loading" === Gk.status ? "loading" : "error"
      })
    }

    function Tm(kk) {
      let {
        race: mk,
        close: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: ck
      } = (0, xk.F)(), Hk = mk.own.team, Jk = ak(Qk, Hk), [dk, Zk] = nm(mk, Hk);
      if (om(!0), null !== dk) return dk;
      const jk = kk => (0, xk.e)(ck.code, "teamRace:dates", kk, {
        day: "numeric",
        month: "short"
      });
      return (0, Dk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Dk.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: Qk("teamRace:dates", {
            from: jk(mk.startsAtMs),
            to: jk(mk.endsAtMs)
          })
        }), (0, Dk.jsxs)("div", {
          className: hk()("TeamRaceReveal", wk(Hk)),
          children: [(0, Dk.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, Dk.jsx)(rk, {}), (0, Dk.jsx)(uk.b, {
              team: Hk,
              large: !0
            })]
          }), (0, Dk.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: Qk("teamRace:yourTeam", {
              team: Jk
            })
          })]
        }), (0, Dk.jsx)(Ok, {
          race: mk
        }), (0, Dk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Dk.jsx)(Qm, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Dk.jsx)("div", {
          className: "TeamRaceLine",
          children: Qk("teamRace:howItScores", {
            team: Jk
          })
        }), (0, Dk.jsx)(cm, {
          race: mk,
          team: Hk,
          openPrize: Zk
        }), (0, Dk.jsx)(Xk.k, {
          className: "TeamRaceAction",
          onClick: () => {
            Gk(), im(mk)
          },
          children: Qk("teamRace:letsGo")
        })]
      })
    }

    function Sm(kk) {
      let {
        race: mk,
        close: Gk,
        from: Qk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)();
      return (0, Dk.jsxs)(Xk.ab, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: Qk
        },
        onClick: () => {
          Gk(),
            function(kk) {
              Rm((() => (0, Dk.jsx)(Im, {
                opened: kk
              })), !0)
            }(mk)
        },
        children: [(0, Dk.jsx)(nk.c, {
          name: "ranking-star"
        }), " ", hk("teamRace:leaderboard")]
      })
    }

    function um(kk) {
      let {
        race: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)(), {
        team: ck,
        superGems: Hk,
        place: Jk
      } = mk.own, dk = ak(Qk, ck);
      return (0, Dk.jsxs)("div", {
        className: hk()("TeamRaceYou SmallTextBold", wk(ck)),
        children: [(0, Dk.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Dk.jsx)(uk.b, {
            team: ck
          }), 0 === Hk && Qk("teamRace:yourTeam", {
            team: dk
          }), Hk > 0 && (0, Dk.jsxs)(Dk.Fragment, {
            children: [(0, Dk.jsx)(Qm, {
              labelKey: "teamRace:yourScore",
              gems: Hk
            }), null !== Jk && (0, Dk.jsx)("span", {
              className: "TeamRacePlace",
              children: Qk("teamRace:placeOnTeam", {
                place: Jk.toLocaleString(),
                team: dk
              })
            })]
          })]
        }), (0, Dk.jsx)(Sm, {
          race: mk,
          close: Gk,
          from: "panel"
        }), (0, Dk.jsx)(em, {
          race: mk
        })]
      })
    }

    function Dm(kk) {
      let {
        opened: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)(), hk = function(kk) {
        const mk = (0, Cm.b)(!0);
        return "loaded" === mk.status && mk.race.raceId === kk.raceId ? mk.race : kk
      }(mk), [ck, Hk] = nm(hk, hk.own.team);
      return null !== ck ? ck : (0, Dk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Dk.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Dk.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Qk("teamRace:title")
          }), (0, Dk.jsx)(Kk, {
            race: hk
          })]
        }), (0, Dk.jsx)(Ok, {
          race: hk
        }), (0, Dk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Dk.jsx)(Qm, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Dk.jsx)(um, {
          race: hk,
          close: Gk
        }), (0, Dk.jsx)(cm, {
          race: hk,
          team: hk.own.team,
          openPrize: Hk
        }), Date.now() < hk.endsAtMs && (0, Dk.jsx)(Xk.k, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            Gk(), (0, ek.p)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: Qk("teamRace:openStore")
        }), (0, Dk.jsx)(Hm, {
          race: hk,
          close: Gk
        })]
      })
    }

    function am(kk) {
      let {
        race: mk,
        result: Gk,
        className: Qk
      } = kk;
      const {
        t: ck
      } = (0, xk.F)(), {
        team: Hk,
        superGems: Jk,
        place: dk
      } = mk.own, Zk = !(Gk.winningTeam === Hk ? "top" === Gk.ownPrize || "skin" === Gk.ownPrize : "rest" === Gk.ownPrize) && null !== dk && dk <= mk.prizePlaces, jk = null !== dk && !Zk;
      return (0, Dk.jsxs)("span", {
        className: hk()("TeamRaceFinalScore", Qk, wk(Hk)),
        children: [(0, Dk.jsx)(Qm, {
          labelKey: "teamRace:yourScore",
          gems: Jk
        }), jk && (0, Dk.jsx)("span", {
          className: "TeamRacePlace",
          children: ck("teamRace:placeOnTeam", {
            place: dk.toLocaleString(),
            team: ak(ck, Hk)
          })
        })]
      })
    }

    function wm(kk) {
      let {
        race: mk,
        result: Gk,
        close: Qk,
        sting: ck
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)(), {
        winningTeam: dk,
        ownPrize: ek,
        restPrizeTo: gk
      } = Gk, {
        team: lk,
        superGems: pk
      } = mk.own, qk = dk === lk, Ck = mk.prizes[lk], Rk = ak(Hk, lk), Pk = km(null !== ek && void 0 !== ek ? ek : "skin", Ck), Lk = mm(Hk, Ck, Pk), ik = null === ek ? null : "boots" === Pk ? Ck.restPack : Ck.topPack, Ik = qk && "rest" === ek && !0 === Gk.ownHyperPiece, {
        userContext: Tk
      } = (0, Uk.b)(), [vk, Sk] = nm(mk, lk);
      return om(ck && null !== ek), null !== vk ? vk : (0, Dk.jsxs)("div", {
        className: hk()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !qk
        }),
        children: [(0, Dk.jsxs)("div", {
          className: hk()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", wk(dk)),
          children: [qk && (0, Dk.jsxs)(Dk.Fragment, {
            children: [(0, Dk.jsx)(nk.c, {
              name: "trophy"
            }), " ", Hk("teamRace:won", {
              team: Rk
            })]
          }), !qk && (0, Dk.jsxs)(Dk.Fragment, {
            children: [(0, Dk.jsx)(uk.b, {
              team: dk
            }), " ", Hk("teamRace:otherTeamWon", {
              team: ak(Hk, dk)
            })]
          })]
        }), null !== ek && (0, Dk.jsxs)(fk, {
          prizes: Ck,
          piece: Pk,
          reveal: !0,
          name: Lk,
          onOpen: () => {
            Sk(Pk)
          },
          children: [(0, Dk.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: Hk("teamRace:youGot")
          }), (0, Dk.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Lk
          }), "top" === ek && (0, Dk.jsx)(sk, {
            team: lk
          }), pk > 0 && (0, Dk.jsx)(am, {
            className: "TeamRaceHeroScore",
            race: mk,
            result: Gk
          })]
        }), Ik && (0, Dk.jsx)(Jm, {
          prizes: Ck,
          openPrize: Sk
        }), (0, Dk.jsx)(Ok, {
          race: mk
        }), qk && null === ek && (0, Dk.jsx)("div", {
          className: "TeamRaceLine",
          children: Hk("spentDuringRace" === gk ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: Rk
          })
        }), !qk && (0, Dk.jsx)("div", {
          className: "TeamRaceLine",
          children: Hk("teamRace:lostThanks", {
            team: Rk
          })
        }), !qk && null === ek && pk > 0 && (0, Dk.jsx)(am, {
          className: "TeamRaceLine",
          race: mk,
          result: Gk
        }), !qk && null === ek && (0, Dk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: Hk("teamRace:lostNoPrize")
        }), !qk && Gk.ownBadge && (0, Dk.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Dk.jsx)(sk, {
            team: lk
          }), Hk("teamRace:lostBadge", {
            team: Rk,
            places: mk.topPlaces
          })]
        }), (0, Dk.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Dk.jsx)(Sm, {
            race: mk,
            close: Qk,
            from: "result"
          }), (0, Dk.jsx)(Xk.k, {
            className: "TeamRaceAction",
            analyticsClick: null !== ik ? {
              id: "team_race.wear_it",
              value: null !== ek && void 0 !== ek ? ek : void 0
            } : void 0,
            onClick: () => {
              var kk;
              (Qk(), null !== ik) && (! function(kk, mk) {
                for (const ck of mk) null !== ck && kk.addOwnedCosmeticPack(ck);
                const Gk = kk.getOwnedCosmeticPacks(),
                  Qk = Object.assign({}, ...mk.map((kk => {
                    var mk, Gk;
                    return null !== (mk = null === kk ? null : null === (Gk = (0, Jk.m)(kk)) || void 0 === Gk ? void 0 : Gk.cosmetics) && void 0 !== mk ? mk : {}
                  }))),
                  hk = (0, jk.u)(kk, Qk, Gk);
                hk.length > 0 && (0, Zk.c)(kk, hk)
              }(Tk, [ik, Ik && null !== (kk = Ck.hyperPack) && void 0 !== kk ? kk : null]), (0, Mk.c)("packGranted"))
            },
            children: Hk(null !== ik ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38836: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      soundManager: () => gk,
      soundVolumes: () => Xk
    });
    var Qk = Gk(13480),
      hk = Gk(7847),
      ck = Gk(13473),
      xk = Gk(38839),
      Hk = Gk(38873),
      Jk = Gk(27),
      dk = Gk(19),
      Zk = Gk(38841),
      jk = Gk(38843),
      Mk = Gk(38849),
      nk = Gk(38858),
      ek = Gk(38871);
    const Xk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Uk {
      constructor(kk, mk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
          src: [...(0, Qk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(ck.c);
        (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const mk = {
          stop: () => {
            var Gk;
            return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
          },
          fade: (Gk, Qk, hk) => {
            var ck;
            return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
          },
          rate: Gk => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
          },
          setRelativeVolume: Gk => {
            if (Gk > 1) throw new Error("Volume should be <= 1");
            const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
              hk = this.liveHowl();
            return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
          }
        };
        return mk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ck.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const gk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
        }))
      }
      play(kk, mk) {
        const Gk = this.loadSound(this.stereoSounds, kk).play();
        return Gk.setRelativeVolume(mk), Gk
      }
      preload(kk) {
        const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
        if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
      }
      preloadAtIdle(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
        const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const hk of Gk) this.idlePreloads.add(hk);
        const Qk = this.idlePreloadGeneration;
        (0, jk.d)(Gk, {
          ...mk,
          Nm: () => Qk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (mk) {
              return Promise.reject(mk)
            }
          }
        })
      }
      loadSound(kk, mk) {
        const Gk = kk[mk];
        if (Gk) return Gk;
        const hk = this.makeSound(kk, mk);
        for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
          var ck;
          kk[xk] || this.makeSound(kk, xk)
        }
        return hk
      }
      makeSound(kk, mk) {
        (0, nk.e)(mk);
        const Gk = new Uk(mk, dk.b.get("soundVolume"));
        return kk[mk] = Gk, Gk
      }
      freeSoundsAfterGame() {
        (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);