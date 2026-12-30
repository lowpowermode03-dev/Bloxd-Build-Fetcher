export const id = 284;
export const ids = [282, 284];
export const modules = {
  42684: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      openTeamRace: () => pd,
      showTeamRaceResult: () => Td
    });
    xw(5438), xw(40077), xw(40084);
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(1567),
      Ow = xw(1897),
      Ww = xw(5863),
      Sw = xw(39608),
      Cw = xw(39586),
      Hw = xw(5330),
      bw = xw(4864),
      mw = xw(1943),
      Dw = xw(4065),
      Yw = xw(2053),
      tw = xw(1685),
      Mw = xw(1473),
      nw = xw(5266),
      Vw = xw(5275),
      Iw = xw(5395),
      Nw = xw(1446);

    function Pw(ww) {
      return (0, nw.D)() >= ww.endsAtMs
    }

    function yw(ww) {
      let {
        race: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, vw.I)();
      if ((0, Vw.j)(!0), Pw(dw)) {
        const ww = (0, vw.h)(sw.code, "teamRace:raceOver", dw.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Nw.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: xw("teamRace:raceOver", {
            date: ww
          })
        })
      }
      return (0, Nw.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Nw.jsx)(mw.b, {
          name: "hourglass"
        }), (0, Nw.jsx)(Iw.g, {
          toTime: dw.endsAtMs,
          short: !0,
          now: nw.D
        })]
      })
    }
    xw(5935);
    var Ew = xw(2911),
      fw = xw(4803),
      Jw = xw(5644),
      pw = xw(3179),
      Tw = xw(2185),
      Uw = xw(4961),
      iw = xw(5703),
      aw = xw(4943),
      Aw = xw(4855),
      jw = xw(40050),
      hw = xw(4069),
      qw = xw(2063),
      uw = xw(7761);

    function rw(ww, dw) {
      return ww(`teamRace:team_${dw}`)
    }

    function lw(ww) {
      return `TeamRaceTeam-${ww}`
    }

    function kw(ww) {
      let {
        team: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)();
      return (0, Nw.jsxs)("span", {
        className: Kw()("TeamRaceTeamName", lw(dw)),
        children: [(0, Nw.jsx)(uw.d, {
          team: dw
        }), " ", rw(xw, dw)]
      })
    }

    function Qw(ww) {
      const [dw, xw] = ww.teams, sw = dw.superGems + xw.superGems;
      if (sw <= 0 || dw.superGems === xw.superGems) return [50, 50];
      const Kw = dw.superGems > xw.superGems,
        [ow, vw] = Kw ? [dw.superGems, xw.superGems] : [xw.superGems, dw.superGems],
        Ow = vw > 0 ? Math.min(Math.ceil(100 * ow / sw), 99) : 100;
      return Kw ? [Ow, 100 - Ow] : [100 - Ow, Ow]
    }

    function Rw(ww) {
      let {
        race: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)(), [sw, Ow] = dw.teams, Ww = Qw(dw), Sw = Ww[0], [Cw, Hw] = (0, ow.useState)(50);
      return (0, ow.useEffect)((() => {
        const ww = requestAnimationFrame((() => {
          Hw(Sw)
        }));
        return () => {
          cancelAnimationFrame(ww)
        }
      }), [Sw]), (0, Nw.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Nw.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: dw.teams.map(((ww, sw) => {
            let {
              team: vw
            } = ww;
            return (0, Nw.jsxs)(ow.Fragment, {
              children: [1 === sw && (0, Nw.jsx)("div", {
                className: "TeamRaceVs",
                children: xw("teamRace:vs")
              }), (0, Nw.jsxs)("div", {
                className: Kw()("TeamRaceCrest", lw(vw), {
                  TeamRaceCrestOwn: vw === dw.own.team
                }),
                children: [(0, Nw.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Nw.jsx)(uw.d, {
                    team: vw,
                    large: !0
                  })
                }), (0, Nw.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Nw.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: rw(xw, vw)
                  }), (0, Nw.jsx)("span", {
                    className: "TeamRaceShare",
                    children: xw("teamRace:share", {
                      share: Ww[sw]
                    })
                  })]
                })]
              })]
            }, vw)
          }))
        }), (0, Nw.jsxs)("div", {
          className: Kw()("TeamRaceTugBar", lw(Ow.team)),
          role: "img",
          "aria-label": xw("teamRace:sharesA11y", {
            first: rw(xw, sw.team),
            firstShare: Ww[0],
            second: rw(xw, Ow.team),
            secondShare: Ww[1]
          }),
          children: [(0, Nw.jsx)("div", {
            className: Kw()("TeamRaceTugFill", lw(sw.team)),
            style: {
              transform: `scaleX(${Cw/100})`
            }
          }), (0, Nw.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Cw}%)`
            }
          })]
        })]
      })
    }
    const zw = "nova",
      ew = "hands_0";

    function Gw(ww) {
      var dw;
      return null !== (dw = ww.hyperPack) && void 0 !== dw ? dw : null
    }

    function Fw(ww, dw) {
      return "gloves" === dw ? {
        pack: Gw(ww),
        cut: !1
      } : "boots" === dw && null !== ww.restPack ? {
        pack: ww.restPack,
        cut: !1
      } : {
        pack: ww.topPack,
        cut: "boots" === dw
      }
    }

    function Zw(ww, dw) {
      return null === Fw(ww, dw).pack
    }

    function Xw(ww, dw) {
      var xw, sw;
      if ("gloves" === dw) {
        var Kw, ow;
        const dw = Gw(ww);
        return null !== (Kw = null === dw ? null : null === (ow = (0, Ww.l)(dw)) || void 0 === ow ? void 0 : ow.cosmetics) && void 0 !== Kw ? Kw : {
          hands: ew
        }
      }
      const {
        pack: vw,
        cut: Ow
      } = Fw(ww, dw), Sw = null !== (xw = null === vw ? null : null === (sw = (0, Ww.l)(vw)) || void 0 === sw ? void 0 : sw.cosmetics) && void 0 !== xw ? xw : Tw.b[zw].cosmetics;
      return Ow ? {
        shoes: Sw.shoes
      } : Sw
    }

    function Bw(ww) {
      var dw;
      let {
        prizes: xw,
        piece: sw,
        className: ow,
        onOpen: Ow
      } = ww;
      const {
        t: Ww
      } = (0, vw.I)(), {
        pack: Sw,
        cut: Cw
      } = Fw(xw, sw), Hw = "gloves" === sw ? function(ww) {
        var dw, xw;
        const sw = Gw(ww);
        return null !== (dw = null !== (xw = null === sw ? null : (0, iw.e)(sw)) && void 0 !== xw ? xw : (0, iw.h)("hands", ew)) && void 0 !== dw ? dw : (0, hw.g)(zw)
      }(xw) : null !== (dw = null === Sw ? null : (0, iw.e)(Sw)) && void 0 !== dw ? dw : (0, hw.g)(zw), bw = Kw()("TeamRaceArt", ow, {
        TeamRaceArtFeet: Cw
      }), Dw = (0, Nw.jsx)("img", {
        src: Hw,
        alt: "",
        draggable: !1
      });
      return void 0 === Ow ? (0, Nw.jsx)("div", {
        className: bw,
        children: Dw
      }) : (0, Nw.jsxs)("button", {
        type: "button",
        className: Kw()(bw, "TeamRaceArtButton"),
        "aria-label": Ww("teamRace:seePrize"),
        onClick: Ow,
        children: [Dw, (0, Nw.jsx)(mw.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Lw(ww, dw) {
      const {
        topPack: xw,
        restPack: sw
      } = ww, Kw = Gw(ww);
      return (0, ow.useMemo)((() => ({
        cosmetics: Xw({
          topPack: xw,
          restPack: sw,
          hyperPack: Kw
        }, dw),
        emote: null
      })), [xw, sw, Kw, dw])
    }

    function gw(ww) {
      let {
        prizes: dw,
        piece: xw,
        name: sw
      } = ww;
      const Kw = Lw(dw, xw);
      return (0, Nw.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": sw,
        children: (0, Nw.jsx)(jw.c, {
          outfit: Kw,
          fallback: (0, Nw.jsx)(Bw, {
            prizes: dw,
            piece: xw,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function wd(ww, dw) {
      return "gloves" === dw || "boots" === dw && (null !== ww.restPack || null === ww.topPack)
    }

    function dd(ww) {
      let {
        prizes: dw,
        piece: xw,
        reveal: sw = !1,
        onOpen: Ow,
        name: Ww = "",
        children: Sw
      } = ww;
      const {
        t: Cw
      } = (0, vw.I)(), Hw = (0, ow.useRef)(null);
      return (0, qw.e)(Hw), (0, Nw.jsxs)("div", {
        className: Kw()("TeamRaceHero", {
          TeamRaceHeroReveal: sw
        }),
        children: [(0, Nw.jsx)("div", {
          ref: Hw,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), sw && (0, Nw.jsx)(xd, {}), sw && wd(dw, xw) ? (0, Nw.jsx)(gw, {
          prizes: dw,
          piece: xw,
          name: Ww
        }) : (0, Nw.jsx)(Bw, {
          prizes: dw,
          piece: xw,
          className: "TeamRaceHeroArt",
          onOpen: Ow
        }), Zw(dw, xw) && (0, Nw.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Cw("teamRace:artComingSoon")
        }), void 0 !== Sw && (0, Nw.jsx)("div", {
          className: "TeamRaceHeroText",
          children: Sw
        })]
      })
    }

    function xd() {
      return (0, Nw.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ww, dw) => (0, Nw.jsx)("span", {
          style: {
            transform: `rotate(${45*dw}deg)`
          }
        }, dw)))
      })
    }

    function sd(ww) {
      let {
        team: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)();
      return (0, Nw.jsxs)("span", {
        className: Kw()("TeamRaceBadge", lw(dw)),
        children: [(0, Nw.jsx)(mw.b, {
          name: "award"
        }), xw("teamRace:profileBadge")]
      })
    }

    function Kd(ww, dw) {
      return "rest" !== ww && (0, Uw.g)(dw) ? "skin" : "boots"
    }

    function od(ww, dw, xw) {
      return "gloves" === xw ? function(ww, dw) {
        return null === dw ? ww("teamRace:skinGloves") : (0, Aw.l)(dw)
      }(ww, Gw(dw)) : "boots" === xw ? function(ww, dw) {
        return null === dw ? ww("teamRace:skinBoots") : (0, Aw.l)(dw)
      }(ww, dw.restPack) : function(ww, dw) {
        return null === dw ? ww("teamRace:fullSkin") : (0, Aw.l)(dw)
      }(ww, dw.topPack)
    }
    const vd = "\0";

    function Od(ww) {
      let {
        labelKey: dw,
        gems: xw,
        options: sw
      } = ww;
      const {
        t: Kw
      } = (0, vw.I)(), [ow, Ow = ""] = Kw(dw, {
        ...sw,
        gems: vd
      }).split(vd).map((ww => ww.replace(/^ | $/g, "\xa0")));
      return (0, Nw.jsxs)(Nw.Fragment, {
        children: [ow, void 0 === xw ? (0, Nw.jsx)(aw.m, {}) : (0, Nw.jsx)(aw.i, {
          amount: xw
        }), Ow]
      })
    }

    function Wd(ww, dw) {
      return null !== dw && dw <= ww.topPlaces ? "top" : null !== dw && dw <= ww.prizePlaces ? "skin" : "rest"
    }

    function Sd(ww) {
      var dw, xw;
      let {
        race: sw,
        team: Kw,
        openPrize: ow
      } = ww;
      const {
        t: Ow
      } = (0, vw.I)(), Ww = sw.prizes[Kw], Sw = rw(Ow, Kw), Cw = null === sw.result && sw.own.team === Kw && sw.own.superGems > 0 ? Kd(Wd(sw, sw.own.place), Ww) : null, Hw = (0, Uw.g)(Ww), bw = Hw ? [{
        piece: "skin",
        title: Ow("teamRace:topPlayers", {
          places: sw.prizePlaces
        })
      }, {
        piece: "boots",
        title: Ow("teamRace:everyoneElse", {
          places: sw.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: Ow("teamRace:everyoneOnTeam", {
          places: sw.prizePlaces
        })
      }];
      return null !== (null !== (dw = sw.hyperBonus) && void 0 !== dw ? dw : null) && null !== (null !== (xw = Ww.hyperPack) && void 0 !== xw ? xw : null) && bw.push({
        piece: "gloves",
        title: Hw ? Ow("teamRace:hyperRest") : Ow("teamRace:hyperRestNoSkin", {
          places: sw.prizePlaces
        })
      }), (0, Nw.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Nw.jsx)(dd, {
          prizes: Ww,
          piece: Hw ? "skin" : "boots",
          onOpen: () => {
            ow(Hw ? "skin" : "boots")
          },
          children: (0, Nw.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Nw.jsx)(uw.d, {
              team: Kw
            }), " ", Ow("teamRace:ifTeamWins", {
              team: Sw
            })]
          })
        }), (0, Nw.jsx)("div", {
          className: "TeamRaceTiers",
          children: bw.map((ww => {
            let {
              piece: dw,
              title: xw
            } = ww;
            return (0, Nw.jsx)(Cd, {
              prizes: Ww,
              piece: dw,
              title: xw,
              own: Cw === dw,
              onOpen: ow
            }, dw)
          }))
        })]
      })
    }

    function Cd(ww) {
      let {
        prizes: dw,
        piece: xw,
        title: sw,
        own: ow = !1,
        className: Ow,
        onOpen: Ww
      } = ww;
      const {
        t: Sw
      } = (0, vw.I)(), Cw = od(Sw, dw, xw);
      return (0, Nw.jsxs)("button", {
        type: "button",
        className: Kw()("TeamRaceTier", `TeamRaceTier-${xw}`, Ow, {
          TeamRaceTierOwn: ow
        }),
        "aria-label": `${sw}: ${Cw}. ${Sw("teamRace:seePrize")}`,
        onClick: () => {
          Ww(xw)
        },
        children: [(0, Nw.jsx)(Bw, {
          prizes: dw,
          piece: xw
        }), (0, Nw.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Nw.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: sw
          }), (0, Nw.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: Cw
          })]
        }), (0, Nw.jsx)(mw.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), ow && (0, Nw.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Sw("teamRace:you")
        })]
      })
    }

    function Hd(ww) {
      var dw;
      let {
        race: xw,
        close: sw
      } = ww;
      (0, Ew.usePurchasesAllowed)(), (0, Jw.i)();
      const Kw = null !== (dw = xw.hyperBonus) && void 0 !== dw ? dw : null;
      return null === Kw || Pw(xw) ? null : Kw.subscribed ? (0, Nw.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Nw.jsx)(Od, {
          labelKey: "teamRace:hyperYours",
          gems: Kw.dailySuperGems
        })
      }) : (0, fw.g)() && (0, Ew.subscriptionsSold)() ? (0, Nw.jsx)(pw.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          sw(), (0, fw.o)(void 0, "teamRaceHyperRank")
        },
        children: (0, Nw.jsx)(Od, {
          labelKey: "teamRace:hyperAdds",
          gems: Kw.dailySuperGems
        })
      }) : null
    }

    function bd(ww) {
      let {
        prizes: dw,
        openPrize: xw
      } = ww;
      const {
        t: sw
      } = (0, vw.I)();
      return (0, Nw.jsx)(Cd, {
        prizes: dw,
        piece: "gloves",
        title: sw("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: xw
      })
    }
    var md = xw(2059),
      Dd = xw(3440),
      Yd = xw(5756);

    function td(ww) {
      let {
        race: dw,
        team: xw,
        piece: sw,
        back: ow
      } = ww;
      const {
        t: Ow
      } = (0, vw.I)(), Ww = dw.prizes[xw], Sw = rw(Ow, xw), Cw = Lw(Ww, sw), Hw = (0, Uw.g)(Ww), bw = sw === (Hw ? "skin" : "boots");
      return (0, Nw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Nw.jsx)(tw.d, {
          children: od(Ow, Ww, sw)
        }), (0, Nw.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Nw.jsx)(jw.c, {
            outfit: Cw
          }), Zw(Ww, sw) && (0, Nw.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: Ow("teamRace:artComingSoon")
          })]
        }), null === dw.result && (0, Nw.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === sw && Ow(Hw ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: Sw
          }), "boots" === sw && (0, Nw.jsx)("span", {
            children: Ow("teamRace:bootsLosingTop", {
              team: Sw,
              places: dw.prizePlaces
            })
          }), "skin" === sw && Ow("teamRace:skinGoesTo", {
            team: Sw,
            places: dw.prizePlaces
          }), "gloves" === sw && Ow("teamRace:glovesGoTo", {
            team: Sw,
            places: dw.prizePlaces
          }), bw && (0, Nw.jsxs)("span", {
            className: Kw()("TeamRacePrizeDetailBadge", lw(xw)),
            children: [(0, Nw.jsx)(mw.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Nw.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Nw.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: Ow("teamRace:profileBadge")
              }), Ow("teamRace:badgeGoesTo", {
                team: Sw,
                places: dw.topPlaces
              })]
            })]
          })]
        }), (0, Nw.jsx)(Yw.Y, {
          className: "TeamRaceAction",
          onClick: ow,
          children: Ow("teamRace:back")
        })]
      })
    }

    function cd(ww, dw) {
      const [xw, sw] = (0, ow.useState)(null);
      return [null === xw ? null : (0, Nw.jsx)(td, {
        race: ww,
        team: xw.team,
        piece: xw.piece,
        back: () => {
          sw(null)
        }
      }), function(ww) {
        sw({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dw,
          piece: ww
        })
      }]
    }

    function Md(ww) {
      let {
        race: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)(), {
        team: sw,
        place: Kw,
        prizeCutoff: ow,
        superGems: Ow
      } = dw.own, Ww = rw(xw, sw);
      if (null !== dw.result) return null;
      if (Ow > 0 && "rest" !== Wd(dw, Kw) || null === ow) return null;
      const Sw = Math.max(ow - Ow + 1, 1);
      return (0, Nw.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Nw.jsx)(Od, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Sw,
          options: {
            team: Ww,
            places: dw.prizePlaces
          }
        })
      })
    }
    const nd = -1,
      Vd = ["gold", "silver", "bronze"];

    function Id(ww) {
      let {
        race: dw,
        team: xw,
        row: sw,
        rowKey: ow,
        open: Ow,
        toggle: Ww,
        openPrize: Sw,
        rowRef: Cw
      } = ww;
      const {
        t: Hw
      } = (0, vw.I)(), {
        place: bw,
        superGems: Dw,
        isOwn: Yw,
        player: tw
      } = sw, Mw = Wd(dw, bw), nw = null !== bw && bw <= Vd.length ? Vd[bw - 1] : null, Vw = null === dw.result, Iw = dw.prizes[xw], Pw = Kd(Mw, Iw), yw = rw(Hw, xw), Ew = Kw()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Yw,
        SeasonGiftingOwnRow: null === tw
      }), fw = (0, Nw.jsxs)(Nw.Fragment, {
        children: [(0, Nw.jsx)("span", {
          className: Kw()("SeasonGiftingRank", {
            TeamRaceMedal: null !== nw
          }, null !== nw && `TeamRaceMedal-${nw}`),
          children: null === bw ? "-" : bw.toLocaleString()
        }), null === tw ? (0, Nw.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: Hw("teamRace:you")
        }) : (0, Nw.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Nw.jsx)(Dd.d, {
            playerSocialPreview: {
              ...tw,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !Vw
          })
        }), (0, Nw.jsx)(aw.i, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: Dw
        })]
      });
      return (0, Nw.jsxs)("li", {
        ref: Cw,
        className: Kw()("TeamRaceRow", {
          TeamRaceRowOpen: Ow,
          TeamRaceRowBadgePlace: "top" === Mw,
          TeamRaceRowLastBadgePlace: bw === dw.topPlaces
        }),
        children: [Vw ? (0, Nw.jsx)("button", {
          type: "button",
          className: Kw()(Ew, "TeamRaceRowButton"),
          "aria-expanded": Ow,
          onClick: () => {
            Ww(ow)
          },
          children: fw
        }) : (0, Nw.jsx)("div", {
          className: Ew,
          children: fw
        }), Vw && Ow && (0, Nw.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Nw.jsx)(Bw, {
            prizes: Iw,
            piece: Pw,
            onOpen: () => {
              Sw(Pw, xw)
            }
          }), (0, Nw.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Nw.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: od(Hw, Iw, Pw)
            }), "top" === Mw && (0, Nw.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Nw.jsx)(mw.b, {
                name: "award"
              }), " ", Hw("teamRace:profileBadge")]
            }), (0, Nw.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === Mw && Hw("teamRace:bootsGoTo", {
                team: yw
              }), "rest" !== Mw && "skin" === Pw && Hw("teamRace:skinGoesTo", {
                team: yw,
                places: dw.prizePlaces
              }), "rest" !== Mw && "boots" === Pw && Hw("teamRace:bootsEitherWay", {
                team: yw,
                places: dw.prizePlaces
              })]
            }), "rest" !== Mw && "skin" === Pw && (0, Nw.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: Hw("teamRace:bootsInsteadIfLoses", {
                team: yw,
                places: dw.prizePlaces,
                prize: od(Hw, Iw, "boots")
              })
            }), "top" === Mw && (0, Nw.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: Hw("teamRace:badgeEitherWay", {
                team: yw,
                places: dw.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Nd(ww) {
      let {
        race: dw,
        teamState: xw,
        share: sw,
        lists: Ow,
        shown: Ww,
        openPrize: Sw,
        openKey: Cw,
        setOpenKey: Hw,
        scrollMemory: bw
      } = ww;
      const {
        t: mw
      } = (0, vw.I)(), {
        team: Dw,
        top: Yw
      } = xw, tw = ww => {
        Hw(Dw, Cw === ww ? null : ww)
      }, Mw = "loaded" === Ow, nw = Mw && Yw.some((ww => ww.isOwn)), Vw = Mw && dw.own.team === Dw && !nw && dw.own.superGems > 0, Iw = (0, ow.useRef)(null), Pw = (0, ow.useRef)(null), yw = (0, ow.useRef)(!1);
      return (0, ow.useEffect)((() => {
        const ww = Iw.current,
          dw = Pw.current;
        if (yw.current || null === ww || 0 === ww.clientHeight) return;
        const xw = bw[Dw];
        null !== xw ? (ww.scrollTop = xw, yw.current = !0) : null !== dw && (ww.scrollTop = dw.offsetTop - ww.offsetTop - ww.clientHeight / 2, yw.current = !0)
      }), [nw, Ww, Mw, bw, Dw]), (0, Nw.jsxs)("section", {
        className: Kw()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", lw(Dw)),
        children: [(0, Nw.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Nw.jsx)(kw, {
            team: Dw
          }), (0, Nw.jsx)("span", {
            className: "TeamRaceListShare",
            children: mw("teamRace:share", {
              share: sw
            })
          })]
        }), !Mw && (0, Nw.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === Ow ? mw("teamRace:leaderboardError") : (0, Nw.jsx)(md.b, {})
        }), Mw && 0 === Yw.length && !Vw && (0, Nw.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: mw("teamRace:noScoreYet")
        }), Mw && Yw.length > 0 && (0, Nw.jsx)("ol", {
          ref: Iw,
          className: "SeasonGiftingRows",
          onScroll: ww => {
            bw[Dw] = ww.currentTarget.scrollTop
          },
          children: Yw.map((ww => (0, Nw.jsx)(Id, {
            race: dw,
            team: Dw,
            row: {
              place: ww.place,
              superGems: ww.superGems,
              isOwn: ww.isOwn,
              player: ww.player
            },
            rowKey: ww.place,
            open: Cw === ww.place,
            toggle: tw,
            openPrize: Sw,
            rowRef: ww.isOwn ? Pw : void 0
          }, ww.place)))
        }), Vw && (0, Nw.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Nw.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Nw.jsx)(Id, {
              race: dw,
              team: Dw,
              row: {
                place: dw.own.place,
                superGems: dw.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: nd,
              open: Cw === nd,
              toggle: tw,
              openPrize: Sw
            })
          }), (0, Nw.jsx)(Md, {
            race: dw
          })]
        })]
      })
    }

    function Pd(ww) {
      let {
        race: dw,
        lists: xw
      } = ww;
      const {
        t: sw
      } = (0, vw.I)(), [Ow, Ww] = (0, ow.useState)(dw.own.team), [Sw, Cw] = cd(dw, dw.own.team), [Hw, bw] = (0, ow.useState)({
        sun: null,
        moon: null
      }), mw = (ww, dw) => {
        bw((xw => ({
          ...xw,
          [ww]: dw
        })))
      }, Dw = (0, ow.useRef)({
        sun: null,
        moon: null
      }), Yw = Qw(dw);
      return null !== Sw ? Sw : (0, Nw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Nw.jsxs)(tw.d, {
          className: "TeamRaceHead",
          children: [(0, Nw.jsx)("span", {
            children: sw("teamRace:leaderboard")
          }), null === dw.result && (0, Nw.jsx)(yw, {
            race: dw
          })]
        }), (0, Nw.jsx)(Yd.b, {
          className: "TeamRaceTabs",
          ariaLabel: sw("teamRace:teamTabs"),
          value: Ow,
          onChange: Ww,
          options: dw.teams.map(((ww, dw) => {
            let {
              team: xw
            } = ww;
            return {
              value: xw,
              label: (0, Nw.jsxs)(Nw.Fragment, {
                children: [(0, Nw.jsx)(kw, {
                  team: xw
                }), " ", sw("teamRace:share", {
                  share: Yw[dw]
                })]
              })
            }
          }))
        }), (0, Nw.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: dw.teams.map(((ww, sw) => (0, Nw.jsx)("div", {
            className: Kw()("TeamRaceListSlot", {
              TeamRaceListShown: ww.team === Ow
            }),
            children: (0, Nw.jsx)(Nd, {
              race: dw,
              teamState: ww,
              share: Yw[sw],
              lists: xw,
              shown: ww.team === Ow,
              openPrize: Cw,
              openKey: Hw[ww.team],
              setOpenKey: mw,
              scrollMemory: Dw.current
            })
          }, ww.team)))
        })]
      })
    }
    var yd = xw(7770),
      Ed = xw(7777);

    function fd(ww) {
      (0, ow.useEffect)((() => {
        ww && Sw.soundManager.play("exp_levelup", .6)
      }), [ww])
    }

    function Jd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      Ow.NotificationProvider.showCustomPopup({
        body: ww,
        middleScreenPopupClassName: Kw()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: dw
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function pd(ww, dw) {
      null !== ww.result ? ((0, yd.f)("result", ww.raceId, dw), Td(ww, ww.result, !0)) : (0, yd.c)("intro", ww.raceId, dw) ? Ud(ww) : ((0, yd.f)("intro", ww.raceId, dw), Jd((dw => (0, Nw.jsx)(jd, {
        race: ww,
        close: dw
      }))))
    }

    function Td(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Jd((sw => (0, Nw.jsx)(ld, {
        race: ww,
        result: dw,
        close: sw,
        sting: xw
      })))
    }

    function Ud(ww) {
      Jd((dw => (0, Nw.jsx)(ud, {
        opened: ww,
        close: dw
      })))
    }

    function Ad(ww) {
      let {
        opened: dw
      } = ww;
      const xw = (0, Ed.d)(!0, !0),
        sw = "loaded" === xw.status && xw.race.raceId === dw.raceId;
      return (0, Nw.jsx)(Pd, {
        race: sw ? xw.race : dw,
        lists: sw ? "loaded" : "loading" === xw.status ? "loading" : "error"
      })
    }

    function jd(ww) {
      let {
        race: dw,
        close: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: ow
      } = (0, vw.I)(), Ow = dw.own.team, Ww = rw(sw, Ow), [Sw, Cw] = cd(dw, Ow);
      if (fd(!0), null !== Sw) return Sw;
      const Hw = ww => (0, vw.h)(ow.code, "teamRace:dates", ww, {
        day: "numeric",
        month: "short"
      });
      return (0, Nw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Nw.jsxs)(tw.d, {
          children: [(0, Nw.jsx)("div", {
            className: "TeamRaceKicker",
            children: sw("teamRace:dates", {
              from: Hw(dw.startsAtMs),
              to: Hw(dw.endsAtMs)
            })
          }), (0, Nw.jsxs)("div", {
            className: Kw()("TeamRaceReveal", lw(Ow)),
            children: [(0, Nw.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, Nw.jsx)(xd, {}), (0, Nw.jsx)(uw.d, {
                team: Ow,
                large: !0
              })]
            }), (0, Nw.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: sw("teamRace:yourTeam", {
                team: Ww
              })
            })]
          })]
        }), (0, Nw.jsx)(Rw, {
          race: dw
        }), (0, Nw.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Nw.jsx)(Od, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Nw.jsx)("div", {
          className: "TeamRaceLine",
          children: sw("teamRace:howItScores", {
            team: Ww
          })
        }), (0, Nw.jsx)(Sd, {
          race: dw,
          team: Ow,
          openPrize: Cw
        }), (0, Nw.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Nw.jsx)(Yw.m, {
            className: "TeamRaceAction",
            onClick: () => {
              xw(), Ud(dw)
            },
            children: sw("teamRace:letsGo")
          })
        })]
      })
    }

    function hd(ww) {
      let {
        race: dw,
        close: xw,
        from: sw
      } = ww;
      const {
        t: Kw
      } = (0, vw.I)();
      return (0, Nw.jsxs)(Yw.Y, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: sw
        },
        onClick: () => {
          xw(),
            function(ww) {
              Jd((() => (0, Nw.jsx)(Ad, {
                opened: ww
              })), !0)
            }(dw)
        },
        children: [(0, Nw.jsx)(mw.b, {
          name: "ranking-star"
        }), " ", Kw("teamRace:leaderboard")]
      })
    }

    function qd(ww) {
      let {
        race: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, vw.I)(), {
        team: ow,
        superGems: Ow,
        place: Ww
      } = dw.own, Sw = rw(sw, ow);
      return (0, Nw.jsxs)("div", {
        className: Kw()("TeamRaceYou SmallTextBold", lw(ow)),
        children: [(0, Nw.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Nw.jsx)(uw.d, {
            team: ow
          }), 0 === Ow && sw("teamRace:yourTeam", {
            team: Sw
          }), Ow > 0 && (0, Nw.jsxs)(Nw.Fragment, {
            children: [(0, Nw.jsx)(Od, {
              labelKey: "teamRace:yourScore",
              gems: Ow
            }), null !== Ww && (0, Nw.jsx)("span", {
              className: "TeamRacePlace",
              children: sw("teamRace:placeOnTeam", {
                place: Ww.toLocaleString(),
                team: Sw
              })
            })]
          })]
        }), (0, Nw.jsx)(hd, {
          race: dw,
          close: xw,
          from: "panel"
        }), (0, Nw.jsx)(Md, {
          race: dw
        })]
      })
    }

    function ud(ww) {
      let {
        opened: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, vw.I)(), Kw = function(ww) {
        const dw = (0, Ed.d)(!0);
        return "loaded" === dw.status && dw.race.raceId === ww.raceId ? dw.race : ww
      }(dw), [ow, Ow] = cd(Kw, Kw.own.team);
      return null !== ow ? ow : (0, Nw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Nw.jsxs)(tw.d, {
          className: "TeamRaceHead",
          children: [(0, Nw.jsx)("span", {
            children: sw("teamRace:title")
          }), (0, Nw.jsx)(yw, {
            race: Kw
          })]
        }), (0, Nw.jsx)(Rw, {
          race: Kw
        }), (0, Nw.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Nw.jsx)(Od, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Nw.jsx)(qd, {
          race: Kw,
          close: xw
        }), (0, Nw.jsx)(Sd, {
          race: Kw,
          team: Kw.own.team,
          openPrize: Ow
        }), !Pw(Kw) && (0, Nw.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Nw.jsx)(Yw.m, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              xw(), (0, Dw.t)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: sw("teamRace:openStore")
          })
        }), (0, Nw.jsx)(Hd, {
          race: Kw,
          close: xw
        })]
      })
    }

    function rd(ww) {
      let {
        race: dw,
        result: xw,
        className: sw
      } = ww;
      const {
        t: ow
      } = (0, vw.I)(), {
        team: Ow,
        superGems: Ww,
        place: Sw
      } = dw.own, Cw = !(xw.winningTeam === Ow ? "top" === xw.ownPrize || "skin" === xw.ownPrize : "rest" === xw.ownPrize) && null !== Sw && Sw <= dw.prizePlaces, Hw = null !== Sw && !Cw;
      return (0, Nw.jsxs)("span", {
        className: Kw()("TeamRaceFinalScore", sw, lw(Ow)),
        children: [(0, Nw.jsx)(Od, {
          labelKey: "teamRace:yourScore",
          gems: Ww
        }), Hw && (0, Nw.jsx)("span", {
          className: "TeamRacePlace",
          children: ow("teamRace:placeOnTeam", {
            place: Sw.toLocaleString(),
            team: rw(ow, Ow)
          })
        })]
      })
    }

    function ld(ww) {
      let {
        race: dw,
        result: xw,
        close: sw,
        sting: ow
      } = ww;
      const {
        t: Ow
      } = (0, vw.I)(), {
        winningTeam: Sw,
        ownPrize: Dw,
        restPrizeTo: nw
      } = xw, {
        team: Vw,
        superGems: Iw
      } = dw.own, Pw = Sw === Vw, yw = dw.prizes[Vw], Ew = rw(Ow, Vw), fw = Kd(null !== Dw && void 0 !== Dw ? Dw : "skin", yw), Jw = od(Ow, yw, fw), pw = null === Dw ? null : "boots" === fw ? yw.restPack : yw.topPack, Tw = Pw && "rest" === Dw && !0 === xw.ownHyperPiece, {
        userContext: Uw
      } = (0, Mw.b)(), [iw, aw] = cd(dw, Vw);
      return fd(ow && null !== Dw), null !== iw ? iw : (0, Nw.jsxs)("div", {
        className: Kw()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Pw
        }),
        children: [(0, Nw.jsx)(tw.d, {
          children: (0, Nw.jsxs)("div", {
            className: Kw()("TeamRaceOwnTeam TeamRaceResultTitle", lw(Sw)),
            children: [Pw && (0, Nw.jsxs)(Nw.Fragment, {
              children: [(0, Nw.jsx)(mw.b, {
                name: "trophy"
              }), " ", Ow("teamRace:won", {
                team: Ew
              })]
            }), !Pw && (0, Nw.jsxs)(Nw.Fragment, {
              children: [(0, Nw.jsx)(uw.d, {
                team: Sw
              }), " ", Ow("teamRace:otherTeamWon", {
                team: rw(Ow, Sw)
              })]
            })]
          })
        }), null !== Dw && (0, Nw.jsxs)(dd, {
          prizes: yw,
          piece: fw,
          reveal: !0,
          name: Jw,
          onOpen: () => {
            aw(fw)
          },
          children: [(0, Nw.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: Ow("teamRace:youGot")
          }), (0, Nw.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Jw
          }), "top" === Dw && (0, Nw.jsx)(sd, {
            team: Vw
          }), Iw > 0 && (0, Nw.jsx)(rd, {
            className: "TeamRaceHeroScore",
            race: dw,
            result: xw
          })]
        }), Tw && (0, Nw.jsx)(bd, {
          prizes: yw,
          openPrize: aw
        }), (0, Nw.jsx)(Rw, {
          race: dw
        }), Pw && null === Dw && (0, Nw.jsx)("div", {
          className: "TeamRaceLine",
          children: Ow("spentDuringRace" === nw ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: Ew
          })
        }), !Pw && (0, Nw.jsx)("div", {
          className: "TeamRaceLine",
          children: Ow("teamRace:lostThanks", {
            team: Ew
          })
        }), !Pw && null === Dw && Iw > 0 && (0, Nw.jsx)(rd, {
          className: "TeamRaceLine",
          race: dw,
          result: xw
        }), !Pw && null === Dw && (0, Nw.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: Ow("teamRace:lostNoPrize")
        }), !Pw && xw.ownBadge && (0, Nw.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Nw.jsx)(sd, {
            team: Vw
          }), Ow("teamRace:lostBadge", {
            team: Ew,
            places: dw.topPlaces
          })]
        }), (0, Nw.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Nw.jsx)(hd, {
            race: dw,
            close: sw,
            from: "result"
          }), (0, Nw.jsx)(Yw.m, {
            className: "TeamRaceAction",
            analyticsClick: null !== pw ? {
              id: "team_race.wear_it",
              value: null !== Dw && void 0 !== Dw ? Dw : void 0
            } : void 0,
            onClick: () => {
              var ww;
              (sw(), null !== pw) && (! function(ww, dw) {
                for (const ow of dw) null !== ow && ww.addOwnedCosmeticPack(ow);
                const xw = ww.getOwnedCosmeticPacks(),
                  sw = Object.assign({}, ...dw.map((ww => {
                    var dw, xw;
                    return null !== (dw = null === ww ? null : null === (xw = (0, Ww.l)(ww)) || void 0 === xw ? void 0 : xw.cosmetics) && void 0 !== dw ? dw : {}
                  }))),
                  Kw = (0, Hw.t)(ww, sw, xw);
                Kw.length > 0 && (0, Cw.e)(ww, Kw)
              }(Uw, [pw, Tw && null !== (ww = yw.hyperPack) && void 0 !== ww ? ww : null]), (0, bw.e)("packGranted"))
            },
            children: Ow(null !== pw ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39608: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      soundManager: () => Mw,
      soundVolumes: () => Yw
    });
    var sw = xw(14125),
      Kw = xw(8592),
      ow = xw(14115),
      vw = xw(39610),
      Ow = xw(39625),
      Ww = xw(17),
      Sw = xw(14),
      Cw = xw(39612),
      Hw = xw(14128),
      bw = xw(14136),
      mw = xw(14120),
      Dw = xw(39620);
    const Yw = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tw {
      constructor(ww, dw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Ow.f, this._volumeMultiplier.setMultiplierType("globalVolume", dw), this._howl = (0, vw.countDecodesAs)(new Kw.Howl({
          src: [...(0, sw.q)(ww).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ww = this._howl.play(ow.c);
        (0, ow.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ww);
        const dw = {
          stop: () => {
            var xw;
            return null === (xw = this.liveHowl()) || void 0 === xw || xw.stop(ww), dw
          },
          fade: (xw, sw, Kw) => {
            var ow;
            return null === (ow = this.liveHowl()) || void 0 === ow || ow.fade(xw, sw, Kw, ww), dw
          },
          rate: xw => {
            var sw;
            return null === (sw = this.liveHowl()) || void 0 === sw || sw.rate(xw, ww), dw
          },
          setRelativeVolume: xw => {
            if (xw > 1) throw new Error("Volume should be <= 1");
            const sw = Sw.c.get("soundOnFromAd") ? xw : 0,
              Kw = this.liveHowl();
            return Kw && (0, ow.d)(Kw, Math.min(1, sw * this._volumeMultiplier.getTotalMultipliedVal()), ww), dw
          }
        };
        return dw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ow.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ww.m.subscribe("appManagerUpdated|soundVolume", (ww => {
          for (const dw of Object.values(this.stereoSounds)) dw.setGlobalVolume(ww)
        }))
      }
      play(ww, dw) {
        const xw = this.loadSound(this.stereoSounds, ww).play();
        return xw.setRelativeVolume(dw), xw
      }
      preload(ww) {
        const dw = (0, sw.n)(ww) ? [ww] : (0, sw.r)(ww);
        if (0 === dw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const xw of dw) this.loadSound(this.stereoSounds, xw)
      }
      preloadAtIdle(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bw.f;
        const xw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Kw of xw) this.idlePreloads.add(Kw);
        const sw = this.idlePreloadGeneration;
        (0, Hw.d)(xw, {
          ...dw,
          Sw: () => sw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (dw) {
              return Promise.reject(dw)
            }
          }
        })
      }
      loadSound(ww, dw) {
        const xw = ww[dw];
        if (xw) return xw;
        const Kw = this.makeSound(ww, dw);
        for (const vw of null !== (ow = (0, sw.o)(dw)) && void 0 !== ow ? ow : []) {
          var ow;
          ww[vw] || this.makeSound(ww, vw)
        }
        return Kw
      }
      makeSound(ww, dw) {
        (0, mw.g)(dw);
        const xw = new tw(dw, Sw.c.get("soundVolume"));
        return ww[dw] = xw, xw
      }
      freeSoundsAfterGame() {
        (0, Dw.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ww, dw] of Object.entries(this.stereoSounds)) !Cw.e.has((0, sw.k)(ww)) && dw.loaded() && (dw.unloadOnceIdle(), delete this.stereoSounds[ww])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);