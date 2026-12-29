export const id = 284;
export const ids = [282, 284];
export const modules = {
  42632: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      openTeamRace: () => pb,
      showTeamRaceResult: () => db
    });
    Bh(5341), Bh(39968), Bh(39971);
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(1467),
      vh = Bh(1804),
      Zh = Bh(5760),
      Rh = Bh(39489),
      nh = Bh(39464),
      oh = Bh(5219),
      Wh = Bh(4732),
      Th = Bh(1835),
      Hh = Bh(3920),
      th = Bh(1924),
      fh = Bh(1569),
      Xh = Bh(1388),
      Kh = Bh(5157),
      mh = Bh(5160),
      wh = Bh(5287),
      lh = Bh(1364);

    function Ch(hh) {
      return (0, Kh.C)() >= hh.endsAtMs
    }

    function ih(hh) {
      let {
        race: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Oh.D)();
      if ((0, mh.i)(!0), Ch(bh)) {
        const hh = (0, Oh.g)(xh.code, "teamRace:raceOver", bh.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, lh.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Bh("teamRace:raceOver", {
            date: hh
          })
        })
      }
      return (0, lh.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, lh.jsx)(Th.b, {
          name: "hourglass"
        }), (0, lh.jsx)(wh.c, {
          toTime: bh.endsAtMs,
          short: !0,
          now: Kh.C
        })]
      })
    }
    Bh(5814);
    var Yh = Bh(2748),
      Qh = Bh(4659),
      Lh = Bh(5537),
      ph = Bh(2989),
      dh = Bh(2022),
      Ih = Bh(4830),
      Jh = Bh(5596),
      Sh = Bh(4803),
      ah = Bh(4715),
      Nh = Bh(39940),
      gh = Bh(3928),
      Fh = Bh(1941),
      sh = Bh(7621);

    function qh(hh, bh) {
      return hh(`teamRace:team_${bh}`)
    }

    function zh(hh) {
      return `TeamRaceTeam-${hh}`
    }

    function ch(hh) {
      let {
        team: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)();
      return (0, lh.jsxs)("span", {
        className: Vh()("TeamRaceTeamName", zh(bh)),
        children: [(0, lh.jsx)(sh.b, {
          team: bh
        }), " ", qh(Bh, bh)]
      })
    }

    function Dh(hh) {
      const [bh, Bh] = hh.teams, xh = bh.superGems + Bh.superGems;
      if (xh <= 0 || bh.superGems === Bh.superGems) return [50, 50];
      const Vh = bh.superGems > Bh.superGems,
        [kh, Oh] = Vh ? [bh.superGems, Bh.superGems] : [Bh.superGems, bh.superGems],
        vh = Oh > 0 ? Math.min(Math.ceil(100 * kh / xh), 99) : 100;
      return Vh ? [vh, 100 - vh] : [100 - vh, vh]
    }

    function jh(hh) {
      let {
        race: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)(), [xh, vh] = bh.teams, Zh = Dh(bh), Rh = Zh[0], [nh, oh] = (0, kh.useState)(50);
      return (0, kh.useEffect)((() => {
        const hh = requestAnimationFrame((() => {
          oh(Rh)
        }));
        return () => {
          cancelAnimationFrame(hh)
        }
      }), [Rh]), (0, lh.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, lh.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: bh.teams.map(((hh, xh) => {
            let {
              team: Oh
            } = hh;
            return (0, lh.jsxs)(kh.Fragment, {
              children: [1 === xh && (0, lh.jsx)("div", {
                className: "TeamRaceVs",
                children: Bh("teamRace:vs")
              }), (0, lh.jsxs)("div", {
                className: Vh()("TeamRaceCrest", zh(Oh), {
                  TeamRaceCrestOwn: Oh === bh.own.team
                }),
                children: [(0, lh.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, lh.jsx)(sh.b, {
                    team: Oh,
                    large: !0
                  })
                }), (0, lh.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, lh.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: qh(Bh, Oh)
                  }), (0, lh.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Bh("teamRace:share", {
                      share: Zh[xh]
                    })
                  })]
                })]
              })]
            }, Oh)
          }))
        }), (0, lh.jsxs)("div", {
          className: Vh()("TeamRaceTugBar", zh(vh.team)),
          role: "img",
          "aria-label": Bh("teamRace:sharesA11y", {
            first: qh(Bh, xh.team),
            firstShare: Zh[0],
            second: qh(Bh, vh.team),
            secondShare: Zh[1]
          }),
          children: [(0, lh.jsx)("div", {
            className: Vh()("TeamRaceTugFill", zh(xh.team)),
            style: {
              transform: `scaleX(${nh/100})`
            }
          }), (0, lh.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${nh}%)`
            }
          })]
        })]
      })
    }
    const eh = "nova",
      Gh = "hands_0";

    function yh(hh) {
      var bh;
      return null !== (bh = hh.hyperPack) && void 0 !== bh ? bh : null
    }

    function Ph(hh, bh) {
      return "gloves" === bh ? {
        pack: yh(hh),
        cut: !1
      } : "boots" === bh && null !== hh.restPack ? {
        pack: hh.restPack,
        cut: !1
      } : {
        pack: hh.topPack,
        cut: "boots" === bh
      }
    }

    function rh(hh, bh) {
      return null === Ph(hh, bh).pack
    }

    function Uh(hh, bh) {
      var Bh, xh;
      if ("gloves" === bh) {
        var Vh, kh;
        const bh = yh(hh);
        return null !== (Vh = null === bh ? null : null === (kh = (0, Zh.i)(bh)) || void 0 === kh ? void 0 : kh.cosmetics) && void 0 !== Vh ? Vh : {
          hands: Gh
        }
      }
      const {
        pack: Oh,
        cut: vh
      } = Ph(hh, bh), Rh = null !== (Bh = null === Oh ? null : null === (xh = (0, Zh.i)(Oh)) || void 0 === xh ? void 0 : xh.cosmetics) && void 0 !== Bh ? Bh : dh.d[eh].cosmetics;
      return vh ? {
        shoes: Rh.shoes
      } : Rh
    }

    function Ah(hh) {
      var bh;
      let {
        prizes: Bh,
        piece: xh,
        className: kh,
        onOpen: vh
      } = hh;
      const {
        t: Zh
      } = (0, Oh.D)(), {
        pack: Rh,
        cut: nh
      } = Ph(Bh, xh), oh = "gloves" === xh ? function(hh) {
        var bh, Bh;
        const xh = yh(hh);
        return null !== (bh = null !== (Bh = null === xh ? null : (0, Jh.c)(xh)) && void 0 !== Bh ? Bh : (0, Jh.d)("hands", Gh)) && void 0 !== bh ? bh : (0, gh.h)(eh)
      }(Bh) : null !== (bh = null === Rh ? null : (0, Jh.c)(Rh)) && void 0 !== bh ? bh : (0, gh.h)(eh), Wh = Vh()("TeamRaceArt", kh, {
        TeamRaceArtFeet: nh
      }), Hh = (0, lh.jsx)("img", {
        src: oh,
        alt: "",
        draggable: !1
      });
      return void 0 === vh ? (0, lh.jsx)("div", {
        className: Wh,
        children: Hh
      }) : (0, lh.jsxs)("button", {
        type: "button",
        className: Vh()(Wh, "TeamRaceArtButton"),
        "aria-label": Zh("teamRace:seePrize"),
        onClick: vh,
        children: [Hh, (0, lh.jsx)(Th.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Mh(hh, bh) {
      const {
        topPack: Bh,
        restPack: xh
      } = hh, Vh = yh(hh);
      return (0, kh.useMemo)((() => ({
        cosmetics: Uh({
          topPack: Bh,
          restPack: xh,
          hyperPack: Vh
        }, bh),
        emote: null
      })), [Bh, xh, Vh, bh])
    }

    function Eh(hh) {
      let {
        prizes: bh,
        piece: Bh,
        name: xh
      } = hh;
      const Vh = Mh(bh, Bh);
      return (0, lh.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": xh,
        children: (0, lh.jsx)(Nh.b, {
          outfit: Vh,
          fallback: (0, lh.jsx)(Ah, {
            prizes: bh,
            piece: Bh,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function uh(hh, bh) {
      return "gloves" === bh || "boots" === bh && (null !== hh.restPack || null === hh.topPack)
    }

    function hb(hh) {
      let {
        prizes: bh,
        piece: Bh,
        reveal: xh = !1,
        onOpen: vh,
        name: Zh = "",
        children: Rh
      } = hh;
      const {
        t: nh
      } = (0, Oh.D)(), oh = (0, kh.useRef)(null);
      return (0, Fh.b)(oh), (0, lh.jsxs)("div", {
        className: Vh()("TeamRaceHero", {
          TeamRaceHeroReveal: xh
        }),
        children: [(0, lh.jsx)("div", {
          ref: oh,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), xh && (0, lh.jsx)(bb, {}), xh && uh(bh, Bh) ? (0, lh.jsx)(Eh, {
          prizes: bh,
          piece: Bh,
          name: Zh
        }) : (0, lh.jsx)(Ah, {
          prizes: bh,
          piece: Bh,
          className: "TeamRaceHeroArt",
          onOpen: vh
        }), rh(bh, Bh) && (0, lh.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: nh("teamRace:artComingSoon")
        }), void 0 !== Rh && (0, lh.jsx)("div", {
          className: "TeamRaceHeroText",
          children: Rh
        })]
      })
    }

    function bb() {
      return (0, lh.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((hh, bh) => (0, lh.jsx)("span", {
          style: {
            transform: `rotate(${45*bh}deg)`
          }
        }, bh)))
      })
    }

    function Bb(hh) {
      let {
        team: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)();
      return (0, lh.jsxs)("span", {
        className: Vh()("TeamRaceBadge", zh(bh)),
        children: [(0, lh.jsx)(Th.b, {
          name: "award"
        }), Bh("teamRace:profileBadge")]
      })
    }

    function xb(hh, bh) {
      return "rest" !== hh && (0, Ih.g)(bh) ? "skin" : "boots"
    }

    function Vb(hh, bh, Bh) {
      return "gloves" === Bh ? function(hh, bh) {
        return null === bh ? hh("teamRace:skinGloves") : (0, ah.f)(bh)
      }(hh, yh(bh)) : "boots" === Bh ? function(hh, bh) {
        return null === bh ? hh("teamRace:skinBoots") : (0, ah.f)(bh)
      }(hh, bh.restPack) : function(hh, bh) {
        return null === bh ? hh("teamRace:fullSkin") : (0, ah.f)(bh)
      }(hh, bh.topPack)
    }
    const kb = "\0";

    function Ob(hh) {
      let {
        labelKey: bh,
        gems: Bh,
        options: xh
      } = hh;
      const {
        t: Vh
      } = (0, Oh.D)(), [kh, vh = ""] = Vh(bh, {
        ...xh,
        gems: kb
      }).split(kb).map((hh => hh.replace(/^ | $/g, "\xa0")));
      return (0, lh.jsxs)(lh.Fragment, {
        children: [kh, void 0 === Bh ? (0, lh.jsx)(Sh.n, {}) : (0, lh.jsx)(Sh.j, {
          amount: Bh
        }), vh]
      })
    }

    function vb(hh, bh) {
      return null !== bh && bh <= hh.topPlaces ? "top" : null !== bh && bh <= hh.prizePlaces ? "skin" : "rest"
    }

    function Zb(hh) {
      var bh, Bh;
      let {
        race: xh,
        team: Vh,
        openPrize: kh
      } = hh;
      const {
        t: vh
      } = (0, Oh.D)(), Zh = xh.prizes[Vh], Rh = qh(vh, Vh), nh = null === xh.result && xh.own.team === Vh && xh.own.superGems > 0 ? xb(vb(xh, xh.own.place), Zh) : null, oh = (0, Ih.g)(Zh), Wh = oh ? [{
        piece: "skin",
        title: vh("teamRace:topPlayers", {
          places: xh.prizePlaces
        })
      }, {
        piece: "boots",
        title: vh("teamRace:everyoneElse", {
          places: xh.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: vh("teamRace:everyoneOnTeam", {
          places: xh.prizePlaces
        })
      }];
      return null !== (null !== (bh = xh.hyperBonus) && void 0 !== bh ? bh : null) && null !== (null !== (Bh = Zh.hyperPack) && void 0 !== Bh ? Bh : null) && Wh.push({
        piece: "gloves",
        title: oh ? vh("teamRace:hyperRest") : vh("teamRace:hyperRestNoSkin", {
          places: xh.prizePlaces
        })
      }), (0, lh.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, lh.jsx)(hb, {
          prizes: Zh,
          piece: oh ? "skin" : "boots",
          onOpen: () => {
            kh(oh ? "skin" : "boots")
          },
          children: (0, lh.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, lh.jsx)(sh.b, {
              team: Vh
            }), " ", vh("teamRace:ifTeamWins", {
              team: Rh
            })]
          })
        }), (0, lh.jsx)("div", {
          className: "TeamRaceTiers",
          children: Wh.map((hh => {
            let {
              piece: bh,
              title: Bh
            } = hh;
            return (0, lh.jsx)(Rb, {
              prizes: Zh,
              piece: bh,
              title: Bh,
              own: nh === bh,
              onOpen: kh
            }, bh)
          }))
        })]
      })
    }

    function Rb(hh) {
      let {
        prizes: bh,
        piece: Bh,
        title: xh,
        own: kh = !1,
        className: vh,
        onOpen: Zh
      } = hh;
      const {
        t: Rh
      } = (0, Oh.D)(), nh = Vb(Rh, bh, Bh);
      return (0, lh.jsxs)("button", {
        type: "button",
        className: Vh()("TeamRaceTier", `TeamRaceTier-${Bh}`, vh, {
          TeamRaceTierOwn: kh
        }),
        "aria-label": `${xh}: ${nh}. ${Rh("teamRace:seePrize")}`,
        onClick: () => {
          Zh(Bh)
        },
        children: [(0, lh.jsx)(Ah, {
          prizes: bh,
          piece: Bh
        }), (0, lh.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, lh.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: xh
          }), (0, lh.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: nh
          })]
        }), (0, lh.jsx)(Th.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), kh && (0, lh.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Rh("teamRace:you")
        })]
      })
    }

    function nb(hh) {
      var bh;
      let {
        race: Bh,
        close: xh
      } = hh;
      (0, Yh.usePurchasesAllowed)(), (0, Lh.h)();
      const Vh = null !== (bh = Bh.hyperBonus) && void 0 !== bh ? bh : null;
      return null === Vh || Ch(Bh) ? null : Vh.subscribed ? (0, lh.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, lh.jsx)(Ob, {
          labelKey: "teamRace:hyperYours",
          gems: Vh.dailySuperGems
        })
      }) : (0, Qh.j)() && (0, Yh.subscriptionsSold)() ? (0, lh.jsx)(ph.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          xh(), (0, Qh.r)(void 0, "teamRaceHyperRank")
        },
        children: (0, lh.jsx)(Ob, {
          labelKey: "teamRace:hyperAdds",
          gems: Vh.dailySuperGems
        })
      }) : null
    }

    function ob(hh) {
      let {
        prizes: bh,
        openPrize: Bh
      } = hh;
      const {
        t: xh
      } = (0, Oh.D)();
      return (0, lh.jsx)(Rb, {
        prizes: bh,
        piece: "gloves",
        title: xh("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Bh
      })
    }
    var Wb = Bh(1937),
      Tb = Bh(3306),
      Hb = Bh(5662);

    function tb(hh) {
      let {
        race: bh,
        team: Bh,
        piece: xh,
        back: kh
      } = hh;
      const {
        t: vh
      } = (0, Oh.D)(), Zh = bh.prizes[Bh], Rh = qh(vh, Bh), nh = Mh(Zh, xh), oh = (0, Ih.g)(Zh), Wh = xh === (oh ? "skin" : "boots");
      return (0, lh.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, lh.jsx)(fh.e, {
          children: Vb(vh, Zh, xh)
        }), (0, lh.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, lh.jsx)(Nh.b, {
            outfit: nh
          }), rh(Zh, xh) && (0, lh.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: vh("teamRace:artComingSoon")
          })]
        }), null === bh.result && (0, lh.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === xh && vh(oh ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: Rh
          }), "boots" === xh && (0, lh.jsx)("span", {
            children: vh("teamRace:bootsLosingTop", {
              team: Rh,
              places: bh.prizePlaces
            })
          }), "skin" === xh && vh("teamRace:skinGoesTo", {
            team: Rh,
            places: bh.prizePlaces
          }), "gloves" === xh && vh("teamRace:glovesGoTo", {
            team: Rh,
            places: bh.prizePlaces
          }), Wh && (0, lh.jsxs)("span", {
            className: Vh()("TeamRacePrizeDetailBadge", zh(Bh)),
            children: [(0, lh.jsx)(Th.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, lh.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, lh.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: vh("teamRace:profileBadge")
              }), vh("teamRace:badgeGoesTo", {
                team: Rh,
                places: bh.topPlaces
              })]
            })]
          })]
        }), (0, lh.jsx)(th._, {
          className: "TeamRaceAction",
          onClick: kh,
          children: vh("teamRace:back")
        })]
      })
    }

    function fb(hh, bh) {
      const [Bh, xh] = (0, kh.useState)(null);
      return [null === Bh ? null : (0, lh.jsx)(tb, {
        race: hh,
        team: Bh.team,
        piece: Bh.piece,
        back: () => {
          xh(null)
        }
      }), function(hh) {
        xh({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bh,
          piece: hh
        })
      }]
    }

    function Xb(hh) {
      let {
        race: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)(), {
        team: xh,
        place: Vh,
        prizeCutoff: kh,
        superGems: vh
      } = bh.own, Zh = qh(Bh, xh);
      if (null !== bh.result) return null;
      if (vh > 0 && "rest" !== vb(bh, Vh) || null === kh) return null;
      const Rh = Math.max(kh - vh + 1, 1);
      return (0, lh.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, lh.jsx)(Ob, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Rh,
          options: {
            team: Zh,
            places: bh.prizePlaces
          }
        })
      })
    }
    const Kb = -1,
      mb = ["gold", "silver", "bronze"];

    function wb(hh) {
      let {
        race: bh,
        team: Bh,
        row: xh,
        rowKey: kh,
        open: vh,
        toggle: Zh,
        openPrize: Rh,
        rowRef: nh
      } = hh;
      const {
        t: oh
      } = (0, Oh.D)(), {
        place: Wh,
        superGems: Hh,
        isOwn: th,
        player: fh
      } = xh, Xh = vb(bh, Wh), Kh = null !== Wh && Wh <= mb.length ? mb[Wh - 1] : null, mh = null === bh.result, wh = bh.prizes[Bh], Ch = xb(Xh, wh), ih = qh(oh, Bh), Yh = Vh()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: th,
        SeasonGiftingOwnRow: null === fh
      }), Qh = (0, lh.jsxs)(lh.Fragment, {
        children: [(0, lh.jsx)("span", {
          className: Vh()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Kh
          }, null !== Kh && `TeamRaceMedal-${Kh}`),
          children: null === Wh ? "-" : Wh.toLocaleString()
        }), null === fh ? (0, lh.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: oh("teamRace:you")
        }) : (0, lh.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, lh.jsx)(Tb.f, {
            playerSocialPreview: {
              ...fh,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !mh
          })
        }), (0, lh.jsx)(Sh.j, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: Hh
        })]
      });
      return (0, lh.jsxs)("li", {
        ref: nh,
        className: Vh()("TeamRaceRow", {
          TeamRaceRowOpen: vh,
          TeamRaceRowBadgePlace: "top" === Xh,
          TeamRaceRowLastBadgePlace: Wh === bh.topPlaces
        }),
        children: [mh ? (0, lh.jsx)("button", {
          type: "button",
          className: Vh()(Yh, "TeamRaceRowButton"),
          "aria-expanded": vh,
          onClick: () => {
            Zh(kh)
          },
          children: Qh
        }) : (0, lh.jsx)("div", {
          className: Yh,
          children: Qh
        }), mh && vh && (0, lh.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, lh.jsx)(Ah, {
            prizes: wh,
            piece: Ch,
            onOpen: () => {
              Rh(Ch, Bh)
            }
          }), (0, lh.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, lh.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Vb(oh, wh, Ch)
            }), "top" === Xh && (0, lh.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, lh.jsx)(Th.b, {
                name: "award"
              }), " ", oh("teamRace:profileBadge")]
            }), (0, lh.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === Xh && oh("teamRace:bootsGoTo", {
                team: ih
              }), "rest" !== Xh && "skin" === Ch && oh("teamRace:skinGoesTo", {
                team: ih,
                places: bh.prizePlaces
              }), "rest" !== Xh && "boots" === Ch && oh("teamRace:bootsEitherWay", {
                team: ih,
                places: bh.prizePlaces
              })]
            }), "rest" !== Xh && "skin" === Ch && (0, lh.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: oh("teamRace:bootsInsteadIfLoses", {
                team: ih,
                places: bh.prizePlaces,
                prize: Vb(oh, wh, "boots")
              })
            }), "top" === Xh && (0, lh.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: oh("teamRace:badgeEitherWay", {
                team: ih,
                places: bh.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function lb(hh) {
      let {
        race: bh,
        teamState: Bh,
        share: xh,
        lists: vh,
        shown: Zh,
        openPrize: Rh,
        openKey: nh,
        setOpenKey: oh,
        scrollMemory: Wh
      } = hh;
      const {
        t: Th
      } = (0, Oh.D)(), {
        team: Hh,
        top: th
      } = Bh, fh = hh => {
        oh(Hh, nh === hh ? null : hh)
      }, Xh = "loaded" === vh, Kh = Xh && th.some((hh => hh.isOwn)), mh = Xh && bh.own.team === Hh && !Kh && bh.own.superGems > 0, wh = (0, kh.useRef)(null), Ch = (0, kh.useRef)(null), ih = (0, kh.useRef)(!1);
      return (0, kh.useEffect)((() => {
        const hh = wh.current,
          bh = Ch.current;
        if (ih.current || null === hh || 0 === hh.clientHeight) return;
        const Bh = Wh[Hh];
        null !== Bh ? (hh.scrollTop = Bh, ih.current = !0) : null !== bh && (hh.scrollTop = bh.offsetTop - hh.offsetTop - hh.clientHeight / 2, ih.current = !0)
      }), [Kh, Zh, Xh, Wh, Hh]), (0, lh.jsxs)("section", {
        className: Vh()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", zh(Hh)),
        children: [(0, lh.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, lh.jsx)(ch, {
            team: Hh
          }), (0, lh.jsx)("span", {
            className: "TeamRaceListShare",
            children: Th("teamRace:share", {
              share: xh
            })
          })]
        }), !Xh && (0, lh.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === vh ? Th("teamRace:leaderboardError") : (0, lh.jsx)(Wb.c, {})
        }), Xh && 0 === th.length && !mh && (0, lh.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Th("teamRace:noScoreYet")
        }), Xh && th.length > 0 && (0, lh.jsx)("ol", {
          ref: wh,
          className: "SeasonGiftingRows",
          onScroll: hh => {
            Wh[Hh] = hh.currentTarget.scrollTop
          },
          children: th.map((hh => (0, lh.jsx)(wb, {
            race: bh,
            team: Hh,
            row: {
              place: hh.place,
              superGems: hh.superGems,
              isOwn: hh.isOwn,
              player: hh.player
            },
            rowKey: hh.place,
            open: nh === hh.place,
            toggle: fh,
            openPrize: Rh,
            rowRef: hh.isOwn ? Ch : void 0
          }, hh.place)))
        }), mh && (0, lh.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, lh.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, lh.jsx)(wb, {
              race: bh,
              team: Hh,
              row: {
                place: bh.own.place,
                superGems: bh.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: Kb,
              open: nh === Kb,
              toggle: fh,
              openPrize: Rh
            })
          }), (0, lh.jsx)(Xb, {
            race: bh
          })]
        })]
      })
    }

    function Cb(hh) {
      let {
        race: bh,
        lists: Bh
      } = hh;
      const {
        t: xh
      } = (0, Oh.D)(), [vh, Zh] = (0, kh.useState)(bh.own.team), [Rh, nh] = fb(bh, bh.own.team), [oh, Wh] = (0, kh.useState)({
        sun: null,
        moon: null
      }), Th = (hh, bh) => {
        Wh((Bh => ({
          ...Bh,
          [hh]: bh
        })))
      }, Hh = (0, kh.useRef)({
        sun: null,
        moon: null
      }), th = Dh(bh);
      return null !== Rh ? Rh : (0, lh.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, lh.jsxs)(fh.e, {
          className: "TeamRaceHead",
          children: [(0, lh.jsx)("span", {
            children: xh("teamRace:leaderboard")
          }), null === bh.result && (0, lh.jsx)(ih, {
            race: bh
          })]
        }), (0, lh.jsx)(Hb.d, {
          className: "TeamRaceTabs",
          ariaLabel: xh("teamRace:teamTabs"),
          value: vh,
          onChange: Zh,
          options: bh.teams.map(((hh, bh) => {
            let {
              team: Bh
            } = hh;
            return {
              value: Bh,
              label: (0, lh.jsxs)(lh.Fragment, {
                children: [(0, lh.jsx)(ch, {
                  team: Bh
                }), " ", xh("teamRace:share", {
                  share: th[bh]
                })]
              })
            }
          }))
        }), (0, lh.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: bh.teams.map(((hh, xh) => (0, lh.jsx)("div", {
            className: Vh()("TeamRaceListSlot", {
              TeamRaceListShown: hh.team === vh
            }),
            children: (0, lh.jsx)(lb, {
              race: bh,
              teamState: hh,
              share: th[xh],
              lists: Bh,
              shown: hh.team === vh,
              openPrize: nh,
              openKey: oh[hh.team],
              setOpenKey: Th,
              scrollMemory: Hh.current
            })
          }, hh.team)))
        })]
      })
    }
    var ib = Bh(7623),
      Yb = Bh(7627);

    function Qb(hh) {
      (0, kh.useEffect)((() => {
        hh && Rh.soundManager.play("exp_levelup", .6)
      }), [hh])
    }

    function Lb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      vh.NotificationProvider.showCustomPopup({
        body: hh,
        middleScreenPopupClassName: Vh()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: bh
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function pb(hh, bh) {
      null !== hh.result ? ((0, ib.f)("result", hh.raceId, bh), db(hh, hh.result, !0)) : (0, ib.e)("intro", hh.raceId, bh) ? Ib(hh) : ((0, ib.f)("intro", hh.raceId, bh), Lb((bh => (0, lh.jsx)(Sb, {
        race: hh,
        close: bh
      }))))
    }

    function db(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Lb((xh => (0, lh.jsx)(sb, {
        race: hh,
        result: bh,
        close: xh,
        sting: Bh
      })))
    }

    function Ib(hh) {
      Lb((bh => (0, lh.jsx)(gb, {
        opened: hh,
        close: bh
      })))
    }

    function Jb(hh) {
      let {
        opened: bh
      } = hh;
      const Bh = (0, Yb.c)(!0, !0),
        xh = "loaded" === Bh.status && Bh.race.raceId === bh.raceId;
      return (0, lh.jsx)(Cb, {
        race: xh ? Bh.race : bh,
        lists: xh ? "loaded" : "loading" === Bh.status ? "loading" : "error"
      })
    }

    function Sb(hh) {
      let {
        race: bh,
        close: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: kh
      } = (0, Oh.D)(), vh = bh.own.team, Zh = qh(xh, vh), [Rh, nh] = fb(bh, vh);
      if (Qb(!0), null !== Rh) return Rh;
      const oh = hh => (0, Oh.g)(kh.code, "teamRace:dates", hh, {
        day: "numeric",
        month: "short"
      });
      return (0, lh.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, lh.jsxs)(fh.e, {
          children: [(0, lh.jsx)("div", {
            className: "TeamRaceKicker",
            children: xh("teamRace:dates", {
              from: oh(bh.startsAtMs),
              to: oh(bh.endsAtMs)
            })
          }), (0, lh.jsxs)("div", {
            className: Vh()("TeamRaceReveal", zh(vh)),
            children: [(0, lh.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, lh.jsx)(bb, {}), (0, lh.jsx)(sh.b, {
                team: vh,
                large: !0
              })]
            }), (0, lh.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: xh("teamRace:yourTeam", {
                team: Zh
              })
            })]
          })]
        }), (0, lh.jsx)(jh, {
          race: bh
        }), (0, lh.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, lh.jsx)(Ob, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, lh.jsx)("div", {
          className: "TeamRaceLine",
          children: xh("teamRace:howItScores", {
            team: Zh
          })
        }), (0, lh.jsx)(Zb, {
          race: bh,
          team: vh,
          openPrize: nh
        }), (0, lh.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, lh.jsx)(th.l, {
            className: "TeamRaceAction",
            onClick: () => {
              Bh(), Ib(bh)
            },
            children: xh("teamRace:letsGo")
          })
        })]
      })
    }

    function ab(hh) {
      let {
        race: bh,
        close: Bh,
        from: xh
      } = hh;
      const {
        t: Vh
      } = (0, Oh.D)();
      return (0, lh.jsxs)(th._, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: xh
        },
        onClick: () => {
          Bh(),
            function(hh) {
              Lb((() => (0, lh.jsx)(Jb, {
                opened: hh
              })), !0)
            }(bh)
        },
        children: [(0, lh.jsx)(Th.b, {
          name: "ranking-star"
        }), " ", Vh("teamRace:leaderboard")]
      })
    }

    function Nb(hh) {
      let {
        race: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, Oh.D)(), {
        team: kh,
        superGems: vh,
        place: Zh
      } = bh.own, Rh = qh(xh, kh);
      return (0, lh.jsxs)("div", {
        className: Vh()("TeamRaceYou SmallTextBold", zh(kh)),
        children: [(0, lh.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, lh.jsx)(sh.b, {
            team: kh
          }), 0 === vh && xh("teamRace:yourTeam", {
            team: Rh
          }), vh > 0 && (0, lh.jsxs)(lh.Fragment, {
            children: [(0, lh.jsx)(Ob, {
              labelKey: "teamRace:yourScore",
              gems: vh
            }), null !== Zh && (0, lh.jsx)("span", {
              className: "TeamRacePlace",
              children: xh("teamRace:placeOnTeam", {
                place: Zh.toLocaleString(),
                team: Rh
              })
            })]
          })]
        }), (0, lh.jsx)(ab, {
          race: bh,
          close: Bh,
          from: "panel"
        }), (0, lh.jsx)(Xb, {
          race: bh
        })]
      })
    }

    function gb(hh) {
      let {
        opened: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, Oh.D)(), Vh = function(hh) {
        const bh = (0, Yb.c)(!0);
        return "loaded" === bh.status && bh.race.raceId === hh.raceId ? bh.race : hh
      }(bh), [kh, vh] = fb(Vh, Vh.own.team);
      return null !== kh ? kh : (0, lh.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, lh.jsxs)(fh.e, {
          className: "TeamRaceHead",
          children: [(0, lh.jsx)("span", {
            children: xh("teamRace:title")
          }), (0, lh.jsx)(ih, {
            race: Vh
          })]
        }), (0, lh.jsx)(jh, {
          race: Vh
        }), (0, lh.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, lh.jsx)(Ob, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, lh.jsx)(Nb, {
          race: Vh,
          close: Bh
        }), (0, lh.jsx)(Zb, {
          race: Vh,
          team: Vh.own.team,
          openPrize: vh
        }), !Ch(Vh) && (0, lh.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, lh.jsx)(th.l, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              Bh(), (0, Hh.s)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: xh("teamRace:openStore")
          })
        }), (0, lh.jsx)(nb, {
          race: Vh,
          close: Bh
        })]
      })
    }

    function Fb(hh) {
      let {
        race: bh,
        result: Bh,
        className: xh
      } = hh;
      const {
        t: kh
      } = (0, Oh.D)(), {
        team: vh,
        superGems: Zh,
        place: Rh
      } = bh.own, nh = !(Bh.winningTeam === vh ? "top" === Bh.ownPrize || "skin" === Bh.ownPrize : "rest" === Bh.ownPrize) && null !== Rh && Rh <= bh.prizePlaces, oh = null !== Rh && !nh;
      return (0, lh.jsxs)("span", {
        className: Vh()("TeamRaceFinalScore", xh, zh(vh)),
        children: [(0, lh.jsx)(Ob, {
          labelKey: "teamRace:yourScore",
          gems: Zh
        }), oh && (0, lh.jsx)("span", {
          className: "TeamRacePlace",
          children: kh("teamRace:placeOnTeam", {
            place: Rh.toLocaleString(),
            team: qh(kh, vh)
          })
        })]
      })
    }

    function sb(hh) {
      let {
        race: bh,
        result: Bh,
        close: xh,
        sting: kh
      } = hh;
      const {
        t: vh
      } = (0, Oh.D)(), {
        winningTeam: Rh,
        ownPrize: Hh,
        restPrizeTo: Kh
      } = Bh, {
        team: mh,
        superGems: wh
      } = bh.own, Ch = Rh === mh, ih = bh.prizes[mh], Yh = qh(vh, mh), Qh = xb(null !== Hh && void 0 !== Hh ? Hh : "skin", ih), Lh = Vb(vh, ih, Qh), ph = null === Hh ? null : "boots" === Qh ? ih.restPack : ih.topPack, dh = Ch && "rest" === Hh && !0 === Bh.ownHyperPiece, {
        userContext: Ih
      } = (0, Xh.e)(), [Jh, Sh] = fb(bh, mh);
      return Qb(kh && null !== Hh), null !== Jh ? Jh : (0, lh.jsxs)("div", {
        className: Vh()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Ch
        }),
        children: [(0, lh.jsx)(fh.e, {
          children: (0, lh.jsxs)("div", {
            className: Vh()("TeamRaceOwnTeam TeamRaceResultTitle", zh(Rh)),
            children: [Ch && (0, lh.jsxs)(lh.Fragment, {
              children: [(0, lh.jsx)(Th.b, {
                name: "trophy"
              }), " ", vh("teamRace:won", {
                team: Yh
              })]
            }), !Ch && (0, lh.jsxs)(lh.Fragment, {
              children: [(0, lh.jsx)(sh.b, {
                team: Rh
              }), " ", vh("teamRace:otherTeamWon", {
                team: qh(vh, Rh)
              })]
            })]
          })
        }), null !== Hh && (0, lh.jsxs)(hb, {
          prizes: ih,
          piece: Qh,
          reveal: !0,
          name: Lh,
          onOpen: () => {
            Sh(Qh)
          },
          children: [(0, lh.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: vh("teamRace:youGot")
          }), (0, lh.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Lh
          }), "top" === Hh && (0, lh.jsx)(Bb, {
            team: mh
          }), wh > 0 && (0, lh.jsx)(Fb, {
            className: "TeamRaceHeroScore",
            race: bh,
            result: Bh
          })]
        }), dh && (0, lh.jsx)(ob, {
          prizes: ih,
          openPrize: Sh
        }), (0, lh.jsx)(jh, {
          race: bh
        }), Ch && null === Hh && (0, lh.jsx)("div", {
          className: "TeamRaceLine",
          children: vh("spentDuringRace" === Kh ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: Yh
          })
        }), !Ch && (0, lh.jsx)("div", {
          className: "TeamRaceLine",
          children: vh("teamRace:lostThanks", {
            team: Yh
          })
        }), !Ch && null === Hh && wh > 0 && (0, lh.jsx)(Fb, {
          className: "TeamRaceLine",
          race: bh,
          result: Bh
        }), !Ch && null === Hh && (0, lh.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: vh("teamRace:lostNoPrize")
        }), !Ch && Bh.ownBadge && (0, lh.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, lh.jsx)(Bb, {
            team: mh
          }), vh("teamRace:lostBadge", {
            team: Yh,
            places: bh.topPlaces
          })]
        }), (0, lh.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, lh.jsx)(ab, {
            race: bh,
            close: xh,
            from: "result"
          }), (0, lh.jsx)(th.l, {
            className: "TeamRaceAction",
            analyticsClick: null !== ph ? {
              id: "team_race.wear_it",
              value: null !== Hh && void 0 !== Hh ? Hh : void 0
            } : void 0,
            onClick: () => {
              var hh;
              (xh(), null !== ph) && (! function(hh, bh) {
                for (const kh of bh) null !== kh && hh.addOwnedCosmeticPack(kh);
                const Bh = hh.getOwnedCosmeticPacks(),
                  xh = Object.assign({}, ...bh.map((hh => {
                    var bh, Bh;
                    return null !== (bh = null === hh ? null : null === (Bh = (0, Zh.i)(hh)) || void 0 === Bh ? void 0 : Bh.cosmetics) && void 0 !== bh ? bh : {}
                  }))),
                  Vh = (0, oh.v)(hh, xh, Bh);
                Vh.length > 0 && (0, nh.d)(hh, Vh)
              }(Ih, [ph, dh && null !== (hh = ih.hyperPack) && void 0 !== hh ? hh : null]), (0, Wh.d)("packGranted"))
            },
            children: vh(null !== ph ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39489: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      soundManager: () => Xh,
      soundVolumes: () => th
    });
    var xh = Bh(14148),
      Vh = Bh(8465),
      kh = Bh(14134),
      Oh = Bh(39497),
      vh = Bh(39514),
      Zh = Bh(23),
      Rh = Bh(19),
      nh = Bh(39501),
      oh = Bh(14156),
      Wh = Bh(14162),
      Th = Bh(14142),
      Hh = Bh(39509);
    const th = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class fh {
      constructor(hh, bh) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
          src: [...(0, xh.r)(hh).src],
          pool: 15
        }), "sound")
      }
      play() {
        const hh = this._howl.play(kh.c);
        (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
        const bh = {
          stop: () => {
            var Bh;
            return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
          },
          fade: (Bh, xh, Vh) => {
            var kh;
            return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
          },
          rate: Bh => {
            var xh;
            return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
          },
          setRelativeVolume: Bh => {
            if (Bh > 1) throw new Error("Volume should be <= 1");
            const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
              Vh = this.liveHowl();
            return Vh && (0, kh.f)(Vh, Math.min(1, xh * this._volumeMultiplier.getTotalMultipliedVal()), hh), bh
          }
        };
        return bh
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kh.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(hh) {
        this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
      }
    }
    const Xh = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
          for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
        }))
      }
      play(hh, bh) {
        const Bh = this.loadSound(this.stereoSounds, hh).play();
        return Bh.setRelativeVolume(bh), Bh
      }
      preload(hh) {
        const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
        if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
        for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
      }
      preloadAtIdle(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
        const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
        for (const Vh of Bh) this.idlePreloads.add(Vh);
        const xh = this.idlePreloadGeneration;
        (0, oh.e)(Bh, {
          ...bh,
          Zh: () => xh !== this.idlePreloadGeneration,
          fetchFile: hh => {
            this.idlePreloads.delete(hh);
            try {
              return this.preload(hh), Promise.resolve()
            } catch (bh) {
              return Promise.reject(bh)
            }
          }
        })
      }
      loadSound(hh, bh) {
        const Bh = hh[bh];
        if (Bh) return Bh;
        const Vh = this.makeSound(hh, bh);
        for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
          var kh;
          hh[Oh] || this.makeSound(hh, Oh)
        }
        return Vh
      }
      makeSound(hh, bh) {
        (0, Th.e)(bh);
        const Bh = new fh(bh, Rh.d.get("soundVolume"));
        return hh[bh] = Bh, Bh
      }
      freeSoundsAfterGame() {
        (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);