export const id = 286;
export const ids = [284, 286];
export const modules = {
  42534: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      openTeamRace: () => rx,
      showTeamRaceResult: () => dx
    });
    Qm(5567), Qm(39939), Qm(39941);
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(1469),
      gm = Qm(1805),
      Ym = Qm(6015),
      cm = Qm(39467),
      Km = Qm(39441),
      ym = Qm(5440),
      em = Qm(4907),
      Fm = Qm(1835),
      bm = Qm(4068),
      Vm = Qm(1934),
      Dm = Qm(1577),
      um = Qm(1394),
      Pm = Qm(5355),
      tm = Qm(5364),
      Jm = Qm(5508),
      Am = Qm(1375);

    function Zm(mm) {
      return (0, Pm.v)() >= mm.endsAtMs
    }

    function km(mm) {
      let {
        race: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, nm.A)();
      if ((0, tm.g)(!0), Zm(xm)) {
        const mm = (0, nm.f)(am.code, "teamRace:raceOver", xm.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Am.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Qm("teamRace:raceOver", {
            date: mm
          })
        })
      }
      return (0, Am.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Am.jsx)(Fm.d, {
          name: "hourglass"
        }), (0, Am.jsx)(Jm.h, {
          toTime: xm.endsAtMs,
          short: !0,
          now: Pm.v
        })]
      })
    }
    Qm(6084);
    var om = Qm(2798),
      Sm = Qm(4841),
      Tm = Qm(5799),
      rm = Qm(3062),
      dm = Qm(2059),
      sm = Qm(5025),
      Gm = Qm(5862),
      fm = Qm(4998),
      hm = Qm(4893),
      Um = Qm(39920),
      Nm = Qm(4073),
      wm = Qm(1955),
      Im = Qm(7798);

    function Em(mm, xm) {
      return mm(`teamRace:team_${xm}`)
    }

    function Bm(mm) {
      return `TeamRaceTeam-${mm}`
    }

    function pm(mm) {
      let {
        team: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)();
      return (0, Am.jsxs)("span", {
        className: Xm()("TeamRaceTeamName", Bm(xm)),
        children: [(0, Am.jsx)(Im.c, {
          team: xm
        }), " ", Em(Qm, xm)]
      })
    }

    function lm(mm) {
      const [xm, Qm] = mm.teams, am = xm.superGems + Qm.superGems;
      if (am <= 0 || xm.superGems === Qm.superGems) return [50, 50];
      const Xm = xm.superGems > Qm.superGems,
        [Om, nm] = Xm ? [xm.superGems, Qm.superGems] : [Qm.superGems, xm.superGems],
        gm = nm > 0 ? Math.min(Math.ceil(100 * Om / am), 99) : 100;
      return Xm ? [gm, 100 - gm] : [100 - gm, gm]
    }

    function Mm(mm) {
      let {
        race: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)(), [am, gm] = xm.teams, Ym = lm(xm), cm = Ym[0], [Km, ym] = (0, Om.useState)(50);
      return (0, Om.useEffect)((() => {
        const mm = requestAnimationFrame((() => {
          ym(cm)
        }));
        return () => {
          cancelAnimationFrame(mm)
        }
      }), [cm]), (0, Am.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Am.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: xm.teams.map(((mm, am) => {
            let {
              team: nm
            } = mm;
            return (0, Am.jsxs)(Om.Fragment, {
              children: [1 === am && (0, Am.jsx)("div", {
                className: "TeamRaceVs",
                children: Qm("teamRace:vs")
              }), (0, Am.jsxs)("div", {
                className: Xm()("TeamRaceCrest", Bm(nm), {
                  TeamRaceCrestOwn: nm === xm.own.team
                }),
                children: [(0, Am.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Am.jsx)(Im.c, {
                    team: nm,
                    large: !0
                  })
                }), (0, Am.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Am.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: Em(Qm, nm)
                  }), (0, Am.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Qm("teamRace:share", {
                      share: Ym[am]
                    })
                  })]
                })]
              })]
            }, nm)
          }))
        }), (0, Am.jsxs)("div", {
          className: Xm()("TeamRaceTugBar", Bm(gm.team)),
          role: "img",
          "aria-label": Qm("teamRace:sharesA11y", {
            first: Em(Qm, am.team),
            firstShare: Ym[0],
            second: Em(Qm, gm.team),
            secondShare: Ym[1]
          }),
          children: [(0, Am.jsx)("div", {
            className: Xm()("TeamRaceTugFill", Bm(am.team)),
            style: {
              transform: `scaleX(${Km/100})`
            }
          }), (0, Am.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Km}%)`
            }
          })]
        })]
      })
    }
    const im = "nova",
      Wm = "hands_0";

    function jm(mm) {
      var xm;
      return null !== (xm = mm.hyperPack) && void 0 !== xm ? xm : null
    }

    function qm(mm, xm) {
      return "gloves" === xm ? {
        pack: jm(mm),
        cut: !1
      } : "boots" === xm && null !== mm.restPack ? {
        pack: mm.restPack,
        cut: !1
      } : {
        pack: mm.topPack,
        cut: "boots" === xm
      }
    }

    function zm(mm, xm) {
      return null === qm(mm, xm).pack
    }

    function Lm(mm, xm) {
      var Qm, am;
      if ("gloves" === xm) {
        var Xm, Om;
        const xm = jm(mm);
        return null !== (Xm = null === xm ? null : null === (Om = (0, Ym.j)(xm)) || void 0 === Om ? void 0 : Om.cosmetics) && void 0 !== Xm ? Xm : {
          hands: Wm
        }
      }
      const {
        pack: nm,
        cut: gm
      } = qm(mm, xm), cm = null !== (Qm = null === nm ? null : null === (am = (0, Ym.j)(nm)) || void 0 === am ? void 0 : am.cosmetics) && void 0 !== Qm ? Qm : dm.d[im].cosmetics;
      return gm ? {
        shoes: cm.shoes
      } : cm
    }

    function Cm(mm) {
      var xm;
      let {
        prizes: Qm,
        piece: am,
        className: Om,
        onOpen: gm
      } = mm;
      const {
        t: Ym
      } = (0, nm.A)(), {
        pack: cm,
        cut: Km
      } = qm(Qm, am), ym = "gloves" === am ? function(mm) {
        var xm, Qm;
        const am = jm(mm);
        return null !== (xm = null !== (Qm = null === am ? null : (0, Gm.b)(am)) && void 0 !== Qm ? Qm : (0, Gm.e)("hands", Wm)) && void 0 !== xm ? xm : (0, Nm.h)(im)
      }(Qm) : null !== (xm = null === cm ? null : (0, Gm.b)(cm)) && void 0 !== xm ? xm : (0, Nm.h)(im), em = Xm()("TeamRaceArt", Om, {
        TeamRaceArtFeet: Km
      }), bm = (0, Am.jsx)("img", {
        src: ym,
        alt: "",
        draggable: !1
      });
      return void 0 === gm ? (0, Am.jsx)("div", {
        className: em,
        children: bm
      }) : (0, Am.jsxs)("button", {
        type: "button",
        className: Xm()(em, "TeamRaceArtButton"),
        "aria-label": Ym("teamRace:seePrize"),
        onClick: gm,
        children: [bm, (0, Am.jsx)(Fm.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Rm(mm, xm) {
      const {
        topPack: Qm,
        restPack: am
      } = mm, Xm = jm(mm);
      return (0, Om.useMemo)((() => ({
        cosmetics: Lm({
          topPack: Qm,
          restPack: am,
          hyperPack: Xm
        }, xm),
        emote: null
      })), [Qm, am, Xm, xm])
    }

    function Hm(mm) {
      let {
        prizes: xm,
        piece: Qm,
        name: am
      } = mm;
      const Xm = Rm(xm, Qm);
      return (0, Am.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": am,
        children: (0, Am.jsx)(Um.e, {
          outfit: Xm,
          fallback: (0, Am.jsx)(Cm, {
            prizes: xm,
            piece: Qm,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function mx(mm, xm) {
      return "gloves" === xm || "boots" === xm && (null !== mm.restPack || null === mm.topPack)
    }

    function xx(mm) {
      let {
        prizes: xm,
        piece: Qm,
        reveal: am = !1,
        onOpen: gm,
        name: Ym = "",
        children: cm
      } = mm;
      const {
        t: Km
      } = (0, nm.A)(), ym = (0, Om.useRef)(null);
      return (0, wm.c)(ym), (0, Am.jsxs)("div", {
        className: Xm()("TeamRaceHero", {
          TeamRaceHeroReveal: am
        }),
        children: [(0, Am.jsx)("div", {
          ref: ym,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), am && (0, Am.jsx)(Qx, {}), am && mx(xm, Qm) ? (0, Am.jsx)(Hm, {
          prizes: xm,
          piece: Qm,
          name: Ym
        }) : (0, Am.jsx)(Cm, {
          prizes: xm,
          piece: Qm,
          className: "TeamRaceHeroArt",
          onOpen: gm
        }), zm(xm, Qm) && (0, Am.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Km("teamRace:artComingSoon")
        }), void 0 !== cm && (0, Am.jsx)("div", {
          className: "TeamRaceHeroText",
          children: cm
        })]
      })
    }

    function Qx() {
      return (0, Am.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((mm, xm) => (0, Am.jsx)("span", {
          style: {
            transform: `rotate(${45*xm}deg)`
          }
        }, xm)))
      })
    }

    function ax(mm) {
      let {
        team: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)();
      return (0, Am.jsxs)("span", {
        className: Xm()("TeamRaceBadge", Bm(xm)),
        children: [(0, Am.jsx)(Fm.d, {
          name: "award"
        }), Qm("teamRace:profileBadge")]
      })
    }

    function Xx(mm, xm) {
      return "rest" !== mm && (0, sm.k)(xm) ? "skin" : "boots"
    }

    function Ox(mm, xm, Qm) {
      return "gloves" === Qm ? function(mm, xm) {
        return null === xm ? mm("teamRace:skinGloves") : (0, hm.k)(xm)
      }(mm, jm(xm)) : "boots" === Qm ? function(mm, xm) {
        return null === xm ? mm("teamRace:skinBoots") : (0, hm.k)(xm)
      }(mm, xm.restPack) : function(mm, xm) {
        return null === xm ? mm("teamRace:fullSkin") : (0, hm.k)(xm)
      }(mm, xm.topPack)
    }
    const nx = "\0";

    function gx(mm) {
      let {
        labelKey: xm,
        gems: Qm,
        options: am
      } = mm;
      const {
        t: Xm
      } = (0, nm.A)(), [Om, gm = ""] = Xm(xm, {
        ...am,
        gems: nx
      }).split(nx).map((mm => mm.replace(/^ | $/g, "\xa0")));
      return (0, Am.jsxs)(Am.Fragment, {
        children: [Om, void 0 === Qm ? (0, Am.jsx)(fm.l, {}) : (0, Am.jsx)(fm.j, {
          amount: Qm
        }), gm]
      })
    }

    function Yx(mm, xm) {
      return null !== xm && xm <= mm.topPlaces ? "top" : null !== xm && xm <= mm.prizePlaces ? "skin" : "rest"
    }

    function vx(mm) {
      var xm, Qm;
      let {
        race: am,
        team: Xm,
        openPrize: Om
      } = mm;
      const {
        t: gm
      } = (0, nm.A)(), Ym = am.prizes[Xm], cm = Em(gm, Xm), Km = null === am.result && am.own.team === Xm && am.own.superGems > 0 ? Xx(Yx(am, am.own.place), Ym) : null, ym = (0, sm.k)(Ym), em = ym ? [{
        piece: "skin",
        title: gm("teamRace:topPlayers", {
          places: am.prizePlaces
        })
      }, {
        piece: "boots",
        title: gm("teamRace:everyoneElse", {
          places: am.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: gm("teamRace:everyoneOnTeam", {
          places: am.prizePlaces
        })
      }];
      return null !== (null !== (xm = am.hyperBonus) && void 0 !== xm ? xm : null) && null !== (null !== (Qm = Ym.hyperPack) && void 0 !== Qm ? Qm : null) && em.push({
        piece: "gloves",
        title: ym ? gm("teamRace:hyperRest") : gm("teamRace:hyperRestNoSkin", {
          places: am.prizePlaces
        })
      }), (0, Am.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Am.jsx)(xx, {
          prizes: Ym,
          piece: ym ? "skin" : "boots",
          onOpen: () => {
            Om(ym ? "skin" : "boots")
          },
          children: (0, Am.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Am.jsx)(Im.c, {
              team: Xm
            }), " ", gm("teamRace:ifTeamWins", {
              team: cm
            })]
          })
        }), (0, Am.jsx)("div", {
          className: "TeamRaceTiers",
          children: em.map((mm => {
            let {
              piece: xm,
              title: Qm
            } = mm;
            return (0, Am.jsx)(cx, {
              prizes: Ym,
              piece: xm,
              title: Qm,
              own: Km === xm,
              onOpen: Om
            }, xm)
          }))
        })]
      })
    }

    function cx(mm) {
      let {
        prizes: xm,
        piece: Qm,
        title: am,
        own: Om = !1,
        className: gm,
        onOpen: Ym
      } = mm;
      const {
        t: cm
      } = (0, nm.A)(), Km = Ox(cm, xm, Qm);
      return (0, Am.jsxs)("button", {
        type: "button",
        className: Xm()("TeamRaceTier", `TeamRaceTier-${Qm}`, gm, {
          TeamRaceTierOwn: Om
        }),
        "aria-label": `${am}: ${Km}. ${cm("teamRace:seePrize")}`,
        onClick: () => {
          Ym(Qm)
        },
        children: [(0, Am.jsx)(Cm, {
          prizes: xm,
          piece: Qm
        }), (0, Am.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Am.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: am
          }), (0, Am.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: Km
          })]
        }), (0, Am.jsx)(Fm.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), Om && (0, Am.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: cm("teamRace:you")
        })]
      })
    }

    function Kx(mm) {
      var xm;
      let {
        race: Qm,
        close: am
      } = mm;
      (0, om.usePurchasesAllowed)(), (0, Tm.h)();
      const Xm = null !== (xm = Qm.hyperBonus) && void 0 !== xm ? xm : null;
      return null === Xm || Zm(Qm) ? null : Xm.subscribed ? (0, Am.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Am.jsx)(gx, {
          labelKey: "teamRace:hyperYours",
          gems: Xm.dailySuperGems
        })
      }) : (0, Sm.m)() && (0, om.subscriptionsSold)() ? (0, Am.jsx)(rm.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          am(), (0, Sm.v)(void 0, "teamRaceHyperRank")
        },
        children: (0, Am.jsx)(gx, {
          labelKey: "teamRace:hyperAdds",
          gems: Xm.dailySuperGems
        })
      }) : null
    }

    function yx(mm) {
      let {
        prizes: xm,
        openPrize: Qm
      } = mm;
      const {
        t: am
      } = (0, nm.A)();
      return (0, Am.jsx)(cx, {
        prizes: xm,
        piece: "gloves",
        title: am("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Qm
      })
    }
    var ex = Qm(1949),
      Fx = Qm(3392),
      bx = Qm(5911);

    function Vx(mm) {
      let {
        race: xm,
        team: Qm,
        piece: am,
        back: Om
      } = mm;
      const {
        t: gm
      } = (0, nm.A)(), Ym = xm.prizes[Qm], cm = Em(gm, Qm), Km = Rm(Ym, am), ym = (0, sm.k)(Ym), em = am === (ym ? "skin" : "boots");
      return (0, Am.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Am.jsx)(Dm.c, {
          children: Ox(gm, Ym, am)
        }), (0, Am.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Am.jsx)(Um.e, {
            outfit: Km
          }), zm(Ym, am) && (0, Am.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: gm("teamRace:artComingSoon")
          })]
        }), null === xm.result && (0, Am.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === am && gm(ym ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: cm
          }), "boots" === am && (0, Am.jsx)("span", {
            children: gm("teamRace:bootsLosingTop", {
              team: cm,
              places: xm.prizePlaces
            })
          }), "skin" === am && gm("teamRace:skinGoesTo", {
            team: cm,
            places: xm.prizePlaces
          }), "gloves" === am && gm("teamRace:glovesGoTo", {
            team: cm,
            places: xm.prizePlaces
          }), em && (0, Am.jsxs)("span", {
            className: Xm()("TeamRacePrizeDetailBadge", Bm(Qm)),
            children: [(0, Am.jsx)(Fm.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Am.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Am.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: gm("teamRace:profileBadge")
              }), gm("teamRace:badgeGoesTo", {
                team: cm,
                places: xm.topPlaces
              })]
            })]
          })]
        }), (0, Am.jsx)(Vm._, {
          className: "TeamRaceAction",
          onClick: Om,
          children: gm("teamRace:back")
        })]
      })
    }

    function Dx(mm, xm) {
      const [Qm, am] = (0, Om.useState)(null);
      return [null === Qm ? null : (0, Am.jsx)(Vx, {
        race: mm,
        team: Qm.team,
        piece: Qm.piece,
        back: () => {
          am(null)
        }
      }), function(mm) {
        am({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm,
          piece: mm
        })
      }]
    }

    function ux(mm) {
      let {
        race: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)(), {
        team: am,
        place: Xm,
        prizeCutoff: Om,
        superGems: gm
      } = xm.own, Ym = Em(Qm, am);
      if (null !== xm.result) return null;
      if (gm > 0 && "rest" !== Yx(xm, Xm) || null === Om) return null;
      const cm = Math.max(Om - gm + 1, 1);
      return (0, Am.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Am.jsx)(gx, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: cm,
          options: {
            team: Ym,
            places: xm.prizePlaces
          }
        })
      })
    }
    const Px = -1,
      tx = ["gold", "silver", "bronze"];

    function Jx(mm) {
      let {
        race: xm,
        team: Qm,
        row: am,
        rowKey: Om,
        open: gm,
        toggle: Ym,
        openPrize: cm,
        rowRef: Km
      } = mm;
      const {
        t: ym
      } = (0, nm.A)(), {
        place: em,
        superGems: bm,
        isOwn: Vm,
        player: Dm
      } = am, um = Yx(xm, em), Pm = null !== em && em <= tx.length ? tx[em - 1] : null, tm = null === xm.result, Jm = xm.prizes[Qm], Zm = Xx(um, Jm), km = Em(ym, Qm), om = Xm()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Vm,
        SeasonGiftingOwnRow: null === Dm
      }), Sm = (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)("span", {
          className: Xm()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Pm
          }, null !== Pm && `TeamRaceMedal-${Pm}`),
          children: null === em ? "-" : em.toLocaleString()
        }), null === Dm ? (0, Am.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: ym("teamRace:you")
        }) : (0, Am.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Am.jsx)(Fx.f, {
            playerSocialPreview: {
              ...Dm,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !tm
          })
        }), (0, Am.jsx)(fm.j, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: bm
        })]
      });
      return (0, Am.jsxs)("li", {
        ref: Km,
        className: Xm()("TeamRaceRow", {
          TeamRaceRowOpen: gm,
          TeamRaceRowBadgePlace: "top" === um,
          TeamRaceRowLastBadgePlace: em === xm.topPlaces
        }),
        children: [tm ? (0, Am.jsx)("button", {
          type: "button",
          className: Xm()(om, "TeamRaceRowButton"),
          "aria-expanded": gm,
          onClick: () => {
            Ym(Om)
          },
          children: Sm
        }) : (0, Am.jsx)("div", {
          className: om,
          children: Sm
        }), tm && gm && (0, Am.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Am.jsx)(Cm, {
            prizes: Jm,
            piece: Zm,
            onOpen: () => {
              cm(Zm, Qm)
            }
          }), (0, Am.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Am.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Ox(ym, Jm, Zm)
            }), "top" === um && (0, Am.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Am.jsx)(Fm.d, {
                name: "award"
              }), " ", ym("teamRace:profileBadge")]
            }), (0, Am.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === um && ym("teamRace:bootsGoTo", {
                team: km
              }), "rest" !== um && "skin" === Zm && ym("teamRace:skinGoesTo", {
                team: km,
                places: xm.prizePlaces
              }), "rest" !== um && "boots" === Zm && ym("teamRace:bootsEitherWay", {
                team: km,
                places: xm.prizePlaces
              })]
            }), "rest" !== um && "skin" === Zm && (0, Am.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ym("teamRace:bootsInsteadIfLoses", {
                team: km,
                places: xm.prizePlaces,
                prize: Ox(ym, Jm, "boots")
              })
            }), "top" === um && (0, Am.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ym("teamRace:badgeEitherWay", {
                team: km,
                places: xm.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Ax(mm) {
      let {
        race: xm,
        teamState: Qm,
        share: am,
        lists: gm,
        shown: Ym,
        openPrize: cm,
        openKey: Km,
        setOpenKey: ym,
        scrollMemory: em
      } = mm;
      const {
        t: Fm
      } = (0, nm.A)(), {
        team: bm,
        top: Vm
      } = Qm, Dm = mm => {
        ym(bm, Km === mm ? null : mm)
      }, um = "loaded" === gm, Pm = um && Vm.some((mm => mm.isOwn)), tm = um && xm.own.team === bm && !Pm && xm.own.superGems > 0, Jm = (0, Om.useRef)(null), Zm = (0, Om.useRef)(null), km = (0, Om.useRef)(!1);
      return (0, Om.useEffect)((() => {
        const mm = Jm.current,
          xm = Zm.current;
        if (km.current || null === mm || 0 === mm.clientHeight) return;
        const Qm = em[bm];
        null !== Qm ? (mm.scrollTop = Qm, km.current = !0) : null !== xm && (mm.scrollTop = xm.offsetTop - mm.offsetTop - mm.clientHeight / 2, km.current = !0)
      }), [Pm, Ym, um, em, bm]), (0, Am.jsxs)("section", {
        className: Xm()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", Bm(bm)),
        children: [(0, Am.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Am.jsx)(pm, {
            team: bm
          }), (0, Am.jsx)("span", {
            className: "TeamRaceListShare",
            children: Fm("teamRace:share", {
              share: am
            })
          })]
        }), !um && (0, Am.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === gm ? Fm("teamRace:leaderboardError") : (0, Am.jsx)(ex.c, {})
        }), um && 0 === Vm.length && !tm && (0, Am.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Fm("teamRace:noScoreYet")
        }), um && Vm.length > 0 && (0, Am.jsx)("ol", {
          ref: Jm,
          className: "SeasonGiftingRows",
          onScroll: mm => {
            em[bm] = mm.currentTarget.scrollTop
          },
          children: Vm.map((mm => (0, Am.jsx)(Jx, {
            race: xm,
            team: bm,
            row: {
              place: mm.place,
              superGems: mm.superGems,
              isOwn: mm.isOwn,
              player: mm.player
            },
            rowKey: mm.place,
            open: Km === mm.place,
            toggle: Dm,
            openPrize: cm,
            rowRef: mm.isOwn ? Zm : void 0
          }, mm.place)))
        }), tm && (0, Am.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Am.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Am.jsx)(Jx, {
              race: xm,
              team: bm,
              row: {
                place: xm.own.place,
                superGems: xm.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: Px,
              open: Km === Px,
              toggle: Dm,
              openPrize: cm
            })
          }), (0, Am.jsx)(ux, {
            race: xm
          })]
        })]
      })
    }

    function Zx(mm) {
      let {
        race: xm,
        lists: Qm
      } = mm;
      const {
        t: am
      } = (0, nm.A)(), [gm, Ym] = (0, Om.useState)(xm.own.team), [cm, Km] = Dx(xm, xm.own.team), [ym, em] = (0, Om.useState)({
        sun: null,
        moon: null
      }), Fm = (mm, xm) => {
        em((Qm => ({
          ...Qm,
          [mm]: xm
        })))
      }, bm = (0, Om.useRef)({
        sun: null,
        moon: null
      }), Vm = lm(xm);
      return null !== cm ? cm : (0, Am.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Am.jsxs)(Dm.c, {
          className: "TeamRaceHead",
          children: [(0, Am.jsx)("span", {
            children: am("teamRace:leaderboard")
          }), null === xm.result && (0, Am.jsx)(km, {
            race: xm
          })]
        }), (0, Am.jsx)(bx.d, {
          className: "TeamRaceTabs",
          ariaLabel: am("teamRace:teamTabs"),
          value: gm,
          onChange: Ym,
          options: xm.teams.map(((mm, xm) => {
            let {
              team: Qm
            } = mm;
            return {
              value: Qm,
              label: (0, Am.jsxs)(Am.Fragment, {
                children: [(0, Am.jsx)(pm, {
                  team: Qm
                }), " ", am("teamRace:share", {
                  share: Vm[xm]
                })]
              })
            }
          }))
        }), (0, Am.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: xm.teams.map(((mm, am) => (0, Am.jsx)("div", {
            className: Xm()("TeamRaceListSlot", {
              TeamRaceListShown: mm.team === gm
            }),
            children: (0, Am.jsx)(Ax, {
              race: xm,
              teamState: mm,
              share: Vm[am],
              lists: Qm,
              shown: mm.team === gm,
              openPrize: Km,
              openKey: ym[mm.team],
              setOpenKey: Fm,
              scrollMemory: bm.current
            })
          }, mm.team)))
        })]
      })
    }
    var kx = Qm(7807),
      ox = Qm(7815);

    function Sx(mm) {
      (0, Om.useEffect)((() => {
        mm && cm.soundManager.play("exp_levelup", .6)
      }), [mm])
    }

    function Tx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      gm.NotificationProvider.showCustomPopup({
        body: mm,
        middleScreenPopupClassName: Xm()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: xm
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function rx(mm, xm) {
      null !== mm.result ? ((0, kx.f)("result", mm.raceId, xm), dx(mm, mm.result, !0)) : (0, kx.e)("intro", mm.raceId, xm) ? sx(mm) : ((0, kx.f)("intro", mm.raceId, xm), Tx((xm => (0, Am.jsx)(fx, {
        race: mm,
        close: xm
      }))))
    }

    function dx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Tx((am => (0, Am.jsx)(Ix, {
        race: mm,
        result: xm,
        close: am,
        sting: Qm
      })))
    }

    function sx(mm) {
      Tx((xm => (0, Am.jsx)(Nx, {
        opened: mm,
        close: xm
      })))
    }

    function Gx(mm) {
      let {
        opened: xm
      } = mm;
      const Qm = (0, ox.c)(!0, !0),
        am = "loaded" === Qm.status && Qm.race.raceId === xm.raceId;
      return (0, Am.jsx)(Zx, {
        race: am ? Qm.race : xm,
        lists: am ? "loaded" : "loading" === Qm.status ? "loading" : "error"
      })
    }

    function fx(mm) {
      let {
        race: xm,
        close: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Om
      } = (0, nm.A)(), gm = xm.own.team, Ym = Em(am, gm), [cm, Km] = Dx(xm, gm);
      if (Sx(!0), null !== cm) return cm;
      const ym = mm => (0, nm.f)(Om.code, "teamRace:dates", mm, {
        day: "numeric",
        month: "short"
      });
      return (0, Am.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Am.jsxs)(Dm.c, {
          children: [(0, Am.jsx)("div", {
            className: "TeamRaceKicker",
            children: am("teamRace:dates", {
              from: ym(xm.startsAtMs),
              to: ym(xm.endsAtMs)
            })
          }), (0, Am.jsxs)("div", {
            className: Xm()("TeamRaceReveal", Bm(gm)),
            children: [(0, Am.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, Am.jsx)(Qx, {}), (0, Am.jsx)(Im.c, {
                team: gm,
                large: !0
              })]
            }), (0, Am.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: am("teamRace:yourTeam", {
                team: Ym
              })
            })]
          })]
        }), (0, Am.jsx)(Mm, {
          race: xm
        }), (0, Am.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Am.jsx)(gx, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Am.jsx)("div", {
          className: "TeamRaceLine",
          children: am("teamRace:howItScores", {
            team: Ym
          })
        }), (0, Am.jsx)(vx, {
          race: xm,
          team: gm,
          openPrize: Km
        }), (0, Am.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Am.jsx)(Vm.l, {
            className: "TeamRaceAction",
            onClick: () => {
              Qm(), sx(xm)
            },
            children: am("teamRace:letsGo")
          })
        })]
      })
    }

    function hx(mm) {
      let {
        race: xm,
        close: Qm,
        from: am
      } = mm;
      const {
        t: Xm
      } = (0, nm.A)();
      return (0, Am.jsxs)(Vm._, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: am
        },
        onClick: () => {
          Qm(),
            function(mm) {
              Tx((() => (0, Am.jsx)(Gx, {
                opened: mm
              })), !0)
            }(xm)
        },
        children: [(0, Am.jsx)(Fm.d, {
          name: "ranking-star"
        }), " ", Xm("teamRace:leaderboard")]
      })
    }

    function Ux(mm) {
      let {
        race: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, nm.A)(), {
        team: Om,
        superGems: gm,
        place: Ym
      } = xm.own, cm = Em(am, Om);
      return (0, Am.jsxs)("div", {
        className: Xm()("TeamRaceYou SmallTextBold", Bm(Om)),
        children: [(0, Am.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Am.jsx)(Im.c, {
            team: Om
          }), 0 === gm && am("teamRace:yourTeam", {
            team: cm
          }), gm > 0 && (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)(gx, {
              labelKey: "teamRace:yourScore",
              gems: gm
            }), null !== Ym && (0, Am.jsx)("span", {
              className: "TeamRacePlace",
              children: am("teamRace:placeOnTeam", {
                place: Ym.toLocaleString(),
                team: cm
              })
            })]
          })]
        }), (0, Am.jsx)(hx, {
          race: xm,
          close: Qm,
          from: "panel"
        }), (0, Am.jsx)(ux, {
          race: xm
        })]
      })
    }

    function Nx(mm) {
      let {
        opened: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, nm.A)(), Xm = function(mm) {
        const xm = (0, ox.c)(!0);
        return "loaded" === xm.status && xm.race.raceId === mm.raceId ? xm.race : mm
      }(xm), [Om, gm] = Dx(Xm, Xm.own.team);
      return null !== Om ? Om : (0, Am.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Am.jsxs)(Dm.c, {
          className: "TeamRaceHead",
          children: [(0, Am.jsx)("span", {
            children: am("teamRace:title")
          }), (0, Am.jsx)(km, {
            race: Xm
          })]
        }), (0, Am.jsx)(Mm, {
          race: Xm
        }), (0, Am.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Am.jsx)(gx, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Am.jsx)(Ux, {
          race: Xm,
          close: Qm
        }), (0, Am.jsx)(vx, {
          race: Xm,
          team: Xm.own.team,
          openPrize: gm
        }), !Zm(Xm) && (0, Am.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Am.jsx)(Vm.l, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              Qm(), (0, bm.t)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: am("teamRace:openStore")
          })
        }), (0, Am.jsx)(Kx, {
          race: Xm,
          close: Qm
        })]
      })
    }

    function wx(mm) {
      let {
        race: xm,
        result: Qm,
        className: am
      } = mm;
      const {
        t: Om
      } = (0, nm.A)(), {
        team: gm,
        superGems: Ym,
        place: cm
      } = xm.own, Km = !(Qm.winningTeam === gm ? "top" === Qm.ownPrize || "skin" === Qm.ownPrize : "rest" === Qm.ownPrize) && null !== cm && cm <= xm.prizePlaces, ym = null !== cm && !Km;
      return (0, Am.jsxs)("span", {
        className: Xm()("TeamRaceFinalScore", am, Bm(gm)),
        children: [(0, Am.jsx)(gx, {
          labelKey: "teamRace:yourScore",
          gems: Ym
        }), ym && (0, Am.jsx)("span", {
          className: "TeamRacePlace",
          children: Om("teamRace:placeOnTeam", {
            place: cm.toLocaleString(),
            team: Em(Om, gm)
          })
        })]
      })
    }

    function Ix(mm) {
      let {
        race: xm,
        result: Qm,
        close: am,
        sting: Om
      } = mm;
      const {
        t: gm
      } = (0, nm.A)(), {
        winningTeam: cm,
        ownPrize: bm,
        restPrizeTo: Pm
      } = Qm, {
        team: tm,
        superGems: Jm
      } = xm.own, Zm = cm === tm, km = xm.prizes[tm], om = Em(gm, tm), Sm = Xx(null !== bm && void 0 !== bm ? bm : "skin", km), Tm = Ox(gm, km, Sm), rm = null === bm ? null : "boots" === Sm ? km.restPack : km.topPack, dm = Zm && "rest" === bm && !0 === Qm.ownHyperPiece, {
        userContext: sm
      } = (0, um.d)(), [Gm, fm] = Dx(xm, tm);
      return Sx(Om && null !== bm), null !== Gm ? Gm : (0, Am.jsxs)("div", {
        className: Xm()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Zm
        }),
        children: [(0, Am.jsx)(Dm.c, {
          children: (0, Am.jsxs)("div", {
            className: Xm()("TeamRaceOwnTeam TeamRaceResultTitle", Bm(cm)),
            children: [Zm && (0, Am.jsxs)(Am.Fragment, {
              children: [(0, Am.jsx)(Fm.d, {
                name: "trophy"
              }), " ", gm("teamRace:won", {
                team: om
              })]
            }), !Zm && (0, Am.jsxs)(Am.Fragment, {
              children: [(0, Am.jsx)(Im.c, {
                team: cm
              }), " ", gm("teamRace:otherTeamWon", {
                team: Em(gm, cm)
              })]
            })]
          })
        }), null !== bm && (0, Am.jsxs)(xx, {
          prizes: km,
          piece: Sm,
          reveal: !0,
          name: Tm,
          onOpen: () => {
            fm(Sm)
          },
          children: [(0, Am.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: gm("teamRace:youGot")
          }), (0, Am.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Tm
          }), "top" === bm && (0, Am.jsx)(ax, {
            team: tm
          }), Jm > 0 && (0, Am.jsx)(wx, {
            className: "TeamRaceHeroScore",
            race: xm,
            result: Qm
          })]
        }), dm && (0, Am.jsx)(yx, {
          prizes: km,
          openPrize: fm
        }), (0, Am.jsx)(Mm, {
          race: xm
        }), Zm && null === bm && (0, Am.jsx)("div", {
          className: "TeamRaceLine",
          children: gm("spentDuringRace" === Pm ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: om
          })
        }), !Zm && (0, Am.jsx)("div", {
          className: "TeamRaceLine",
          children: gm("teamRace:lostThanks", {
            team: om
          })
        }), !Zm && null === bm && Jm > 0 && (0, Am.jsx)(wx, {
          className: "TeamRaceLine",
          race: xm,
          result: Qm
        }), !Zm && null === bm && (0, Am.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: gm("teamRace:lostNoPrize")
        }), !Zm && Qm.ownBadge && (0, Am.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Am.jsx)(ax, {
            team: tm
          }), gm("teamRace:lostBadge", {
            team: om,
            places: xm.topPlaces
          })]
        }), (0, Am.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Am.jsx)(hx, {
            race: xm,
            close: am,
            from: "result"
          }), (0, Am.jsx)(Vm.l, {
            className: "TeamRaceAction",
            analyticsClick: null !== rm ? {
              id: "team_race.wear_it",
              value: null !== bm && void 0 !== bm ? bm : void 0
            } : void 0,
            onClick: () => {
              var mm;
              (am(), null !== rm) && (! function(mm, xm) {
                for (const Om of xm) null !== Om && mm.addOwnedCosmeticPack(Om);
                const Qm = mm.getOwnedCosmeticPacks(),
                  am = Object.assign({}, ...xm.map((mm => {
                    var xm, Qm;
                    return null !== (xm = null === mm ? null : null === (Qm = (0, Ym.j)(mm)) || void 0 === Qm ? void 0 : Qm.cosmetics) && void 0 !== xm ? xm : {}
                  }))),
                  Xm = (0, ym.r)(mm, am, Qm);
                Xm.length > 0 && (0, Km.e)(mm, Xm)
              }(sm, [rm, dm && null !== (mm = km.hyperPack) && void 0 !== mm ? mm : null]), (0, em.d)("packGranted"))
            },
            children: gm(null !== rm ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39467: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      soundManager: () => um,
      soundVolumes: () => Vm
    });
    var am = Qm(14117),
      Xm = Qm(8598),
      Om = Qm(14109),
      nm = Qm(39471),
      gm = Qm(39491),
      Ym = Qm(23),
      cm = Qm(16),
      Km = Qm(39477),
      ym = Qm(14123),
      em = Qm(14127),
      Fm = Qm(14111),
      bm = Qm(39485);
    const Vm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Dm {
      constructor(mm, xm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
          src: [...(0, am.s)(mm).src],
          pool: 15
        }), "sound")
      }
      play(mm) {
        if (mm > 1) throw new Error("Volume should be <= 1");
        const xm = cm.e.get("soundOnFromAd") ? mm : 0,
          Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
          am = {
            stop: () => {
              var mm;
              return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
            },
            fade: (mm, xm, Xm) => {
              var Om;
              return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
            },
            rate: mm => {
              var xm;
              return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
            }
          };
        return am
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Om.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const um = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
        }))
      }
      play(mm, xm) {
        return this.loadSound(this.stereoSounds, mm).play(xm)
      }
      preload(mm) {
        const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
        if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
      }
      preloadAtIdle(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
        const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const Xm of Qm) this.idlePreloads.add(Xm);
        const am = this.idlePreloadGeneration;
        (0, ym.d)(Qm, {
          ...xm,
          bQ: () => am !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (xm) {
              return Promise.reject(xm)
            }
          }
        })
      }
      loadSound(mm, xm) {
        const Qm = mm[xm];
        if (Qm) return Qm;
        const Xm = this.makeSound(mm, xm);
        for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
          var Om;
          mm[nm] || this.makeSound(mm, nm)
        }
        return Xm
      }
      makeSound(mm, xm) {
        (0, Fm.e)(xm);
        const Qm = new Dm(xm, cm.e.get("soundVolume"));
        return mm[xm] = Qm, Qm
      }
      freeSoundsAfterGame() {
        (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);