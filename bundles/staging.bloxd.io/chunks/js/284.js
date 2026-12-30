export const id = 284;
export const ids = [282, 284];
export const modules = {
  42957: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      openTeamRace: () => tH,
      showTeamRaceResult: () => jH
    });
    Um(5400), Um(40227), Um(40233);
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(1471),
      Bm = Um(1814),
      Pm = Um(5846),
      Lm = Um(39760),
      Fm = Um(39739),
      hm = Um(5273),
      bm = Um(4824),
      am = Um(1844),
      km = Um(4052),
      Rm = Um(1946),
      lm = Um(1585),
      Im = Um(1376),
      Nm = Um(5212),
      sm = Um(5218),
      pm = Um(5346),
      Mm = Um(1361);

    function Km(mm) {
      return (0, Nm.L)() >= mm.endsAtMs
    }

    function Qm(mm) {
      let {
        race: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Dm.I)();
      if ((0, sm.h)(!0), Km(Hm)) {
        const mm = (0, Dm.h)(dm.code, "teamRace:raceOver", Hm.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Mm.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Um("teamRace:raceOver", {
            date: mm
          })
        })
      }
      return (0, Mm.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Mm.jsx)(am.d, {
          name: "hourglass"
        }), (0, Mm.jsx)(pm.i, {
          toTime: Hm.endsAtMs,
          short: !0,
          now: Nm.L
        })]
      })
    }
    Um(5919);
    var qm = Um(2803),
      cm = Um(4771),
      Xm = Um(5610),
      tm = Um(3097),
      jm = Um(2061),
      Zm = Um(4936),
      Cm = Um(5682),
      nm = Um(4911),
      om = Um(4815),
      zm = Um(40207),
      Jm = Um(4058),
      um = Um(1965),
      Tm = Um(7788);

    function em(mm, Hm) {
      return mm(`teamRace:team_${Hm}`)
    }

    function Sm(mm) {
      return `TeamRaceTeam-${mm}`
    }

    function rm(mm) {
      let {
        team: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)();
      return (0, Mm.jsxs)("span", {
        className: xm()("TeamRaceTeamName", Sm(Hm)),
        children: [(0, Mm.jsx)(Tm.d, {
          team: Hm
        }), " ", em(Um, Hm)]
      })
    }

    function gm(mm) {
      const [Hm, Um] = mm.teams, dm = Hm.superGems + Um.superGems;
      if (dm <= 0 || Hm.superGems === Um.superGems) return [50, 50];
      const xm = Hm.superGems > Um.superGems,
        [Am, Dm] = xm ? [Hm.superGems, Um.superGems] : [Um.superGems, Hm.superGems],
        Bm = Dm > 0 ? Math.min(Math.ceil(100 * Am / dm), 99) : 100;
      return xm ? [Bm, 100 - Bm] : [100 - Bm, Bm]
    }

    function ym(mm) {
      let {
        race: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)(), [dm, Bm] = Hm.teams, Pm = gm(Hm), Lm = Pm[0], [Fm, hm] = (0, Am.useState)(50);
      return (0, Am.useEffect)((() => {
        const mm = requestAnimationFrame((() => {
          hm(Lm)
        }));
        return () => {
          cancelAnimationFrame(mm)
        }
      }), [Lm]), (0, Mm.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Mm.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: Hm.teams.map(((mm, dm) => {
            let {
              team: Dm
            } = mm;
            return (0, Mm.jsxs)(Am.Fragment, {
              children: [1 === dm && (0, Mm.jsx)("div", {
                className: "TeamRaceVs",
                children: Um("teamRace:vs")
              }), (0, Mm.jsxs)("div", {
                className: xm()("TeamRaceCrest", Sm(Dm), {
                  TeamRaceCrestOwn: Dm === Hm.own.team
                }),
                children: [(0, Mm.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Mm.jsx)(Tm.d, {
                    team: Dm,
                    large: !0
                  })
                }), (0, Mm.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Mm.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: em(Um, Dm)
                  }), (0, Mm.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Um("teamRace:share", {
                      share: Pm[dm]
                    })
                  })]
                })]
              })]
            }, Dm)
          }))
        }), (0, Mm.jsxs)("div", {
          className: xm()("TeamRaceTugBar", Sm(Bm.team)),
          role: "img",
          "aria-label": Um("teamRace:sharesA11y", {
            first: em(Um, dm.team),
            firstShare: Pm[0],
            second: em(Um, Bm.team),
            secondShare: Pm[1]
          }),
          children: [(0, Mm.jsx)("div", {
            className: xm()("TeamRaceTugFill", Sm(dm.team)),
            style: {
              transform: `scaleX(${Fm/100})`
            }
          }), (0, Mm.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Fm}%)`
            }
          })]
        })]
      })
    }
    const Em = "nova",
      Vm = "hands_0";

    function Wm(mm) {
      var Hm;
      return null !== (Hm = mm.hyperPack) && void 0 !== Hm ? Hm : null
    }

    function Om(mm, Hm) {
      return "gloves" === Hm ? {
        pack: Wm(mm),
        cut: !1
      } : "boots" === Hm && null !== mm.restPack ? {
        pack: mm.restPack,
        cut: !1
      } : {
        pack: mm.topPack,
        cut: "boots" === Hm
      }
    }

    function fm(mm, Hm) {
      return null === Om(mm, Hm).pack
    }

    function Gm(mm, Hm) {
      var Um, dm;
      if ("gloves" === Hm) {
        var xm, Am;
        const Hm = Wm(mm);
        return null !== (xm = null === Hm ? null : null === (Am = (0, Pm.k)(Hm)) || void 0 === Am ? void 0 : Am.cosmetics) && void 0 !== xm ? xm : {
          hands: Vm
        }
      }
      const {
        pack: Dm,
        cut: Bm
      } = Om(mm, Hm), Lm = null !== (Um = null === Dm ? null : null === (dm = (0, Pm.k)(Dm)) || void 0 === dm ? void 0 : dm.cosmetics) && void 0 !== Um ? Um : jm.c[Em].cosmetics;
      return Bm ? {
        shoes: Lm.shoes
      } : Lm
    }

    function wm(mm) {
      var Hm;
      let {
        prizes: Um,
        piece: dm,
        className: Am,
        onOpen: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Dm.I)(), {
        pack: Lm,
        cut: Fm
      } = Om(Um, dm), hm = "gloves" === dm ? function(mm) {
        var Hm, Um;
        const dm = Wm(mm);
        return null !== (Hm = null !== (Um = null === dm ? null : (0, Cm.c)(dm)) && void 0 !== Um ? Um : (0, Cm.f)("hands", Vm)) && void 0 !== Hm ? Hm : (0, Jm.j)(Em)
      }(Um) : null !== (Hm = null === Lm ? null : (0, Cm.c)(Lm)) && void 0 !== Hm ? Hm : (0, Jm.j)(Em), bm = xm()("TeamRaceArt", Am, {
        TeamRaceArtFeet: Fm
      }), km = (0, Mm.jsx)("img", {
        src: hm,
        alt: "",
        draggable: !1
      });
      return void 0 === Bm ? (0, Mm.jsx)("div", {
        className: bm,
        children: km
      }) : (0, Mm.jsxs)("button", {
        type: "button",
        className: xm()(bm, "TeamRaceArtButton"),
        "aria-label": Pm("teamRace:seePrize"),
        onClick: Bm,
        children: [km, (0, Mm.jsx)(am.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Ym(mm, Hm) {
      const {
        topPack: Um,
        restPack: dm
      } = mm, xm = Wm(mm);
      return (0, Am.useMemo)((() => ({
        cosmetics: Gm({
          topPack: Um,
          restPack: dm,
          hyperPack: xm
        }, Hm),
        emote: null
      })), [Um, dm, xm, Hm])
    }

    function im(mm) {
      let {
        prizes: Hm,
        piece: Um,
        name: dm
      } = mm;
      const xm = Ym(Hm, Um);
      return (0, Mm.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": dm,
        children: (0, Mm.jsx)(zm.c, {
          outfit: xm,
          fallback: (0, Mm.jsx)(wm, {
            prizes: Hm,
            piece: Um,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function mH(mm, Hm) {
      return "gloves" === Hm || "boots" === Hm && (null !== mm.restPack || null === mm.topPack)
    }

    function HH(mm) {
      let {
        prizes: Hm,
        piece: Um,
        reveal: dm = !1,
        onOpen: Bm,
        name: Pm = "",
        children: Lm
      } = mm;
      const {
        t: Fm
      } = (0, Dm.I)(), hm = (0, Am.useRef)(null);
      return (0, um.e)(hm), (0, Mm.jsxs)("div", {
        className: xm()("TeamRaceHero", {
          TeamRaceHeroReveal: dm
        }),
        children: [(0, Mm.jsx)("div", {
          ref: hm,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), dm && (0, Mm.jsx)(UH, {}), dm && mH(Hm, Um) ? (0, Mm.jsx)(im, {
          prizes: Hm,
          piece: Um,
          name: Pm
        }) : (0, Mm.jsx)(wm, {
          prizes: Hm,
          piece: Um,
          className: "TeamRaceHeroArt",
          onOpen: Bm
        }), fm(Hm, Um) && (0, Mm.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Fm("teamRace:artComingSoon")
        }), void 0 !== Lm && (0, Mm.jsx)("div", {
          className: "TeamRaceHeroText",
          children: Lm
        })]
      })
    }

    function UH() {
      return (0, Mm.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((mm, Hm) => (0, Mm.jsx)("span", {
          style: {
            transform: `rotate(${45*Hm}deg)`
          }
        }, Hm)))
      })
    }

    function dH(mm) {
      let {
        team: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)();
      return (0, Mm.jsxs)("span", {
        className: xm()("TeamRaceBadge", Sm(Hm)),
        children: [(0, Mm.jsx)(am.d, {
          name: "award"
        }), Um("teamRace:profileBadge")]
      })
    }

    function xH(mm, Hm) {
      return "rest" !== mm && (0, Zm.k)(Hm) ? "skin" : "boots"
    }

    function AH(mm, Hm, Um) {
      return "gloves" === Um ? function(mm, Hm) {
        return null === Hm ? mm("teamRace:skinGloves") : (0, om.i)(Hm)
      }(mm, Wm(Hm)) : "boots" === Um ? function(mm, Hm) {
        return null === Hm ? mm("teamRace:skinBoots") : (0, om.i)(Hm)
      }(mm, Hm.restPack) : function(mm, Hm) {
        return null === Hm ? mm("teamRace:fullSkin") : (0, om.i)(Hm)
      }(mm, Hm.topPack)
    }
    const DH = "\0";

    function BH(mm) {
      let {
        labelKey: Hm,
        gems: Um,
        options: dm
      } = mm;
      const {
        t: xm
      } = (0, Dm.I)(), [Am, Bm = ""] = xm(Hm, {
        ...dm,
        gems: DH
      }).split(DH).map((mm => mm.replace(/^ | $/g, "\xa0")));
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [Am, void 0 === Um ? (0, Mm.jsx)(nm.g, {}) : (0, Mm.jsx)(nm.d, {
          amount: Um
        }), Bm]
      })
    }

    function PH(mm, Hm) {
      return null !== Hm && Hm <= mm.topPlaces ? "top" : null !== Hm && Hm <= mm.prizePlaces ? "skin" : "rest"
    }

    function LH(mm) {
      var Hm, Um;
      let {
        race: dm,
        team: xm,
        openPrize: Am
      } = mm;
      const {
        t: Bm
      } = (0, Dm.I)(), Pm = dm.prizes[xm], Lm = em(Bm, xm), Fm = null === dm.result && dm.own.team === xm && dm.own.superGems > 0 ? xH(PH(dm, dm.own.place), Pm) : null, hm = (0, Zm.k)(Pm), bm = hm ? [{
        piece: "skin",
        title: Bm("teamRace:topPlayers", {
          places: dm.prizePlaces
        })
      }, {
        piece: "boots",
        title: Bm("teamRace:everyoneElse", {
          places: dm.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: Bm("teamRace:everyoneOnTeam", {
          places: dm.prizePlaces
        })
      }];
      return null !== (null !== (Hm = dm.hyperBonus) && void 0 !== Hm ? Hm : null) && null !== (null !== (Um = Pm.hyperPack) && void 0 !== Um ? Um : null) && bm.push({
        piece: "gloves",
        title: hm ? Bm("teamRace:hyperRest") : Bm("teamRace:hyperRestNoSkin", {
          places: dm.prizePlaces
        })
      }), (0, Mm.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Mm.jsx)(HH, {
          prizes: Pm,
          piece: hm ? "skin" : "boots",
          onOpen: () => {
            Am(hm ? "skin" : "boots")
          },
          children: (0, Mm.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Mm.jsx)(Tm.d, {
              team: xm
            }), " ", Bm("teamRace:ifTeamWins", {
              team: Lm
            })]
          })
        }), (0, Mm.jsx)("div", {
          className: "TeamRaceTiers",
          children: bm.map((mm => {
            let {
              piece: Hm,
              title: Um
            } = mm;
            return (0, Mm.jsx)(FH, {
              prizes: Pm,
              piece: Hm,
              title: Um,
              own: Fm === Hm,
              onOpen: Am
            }, Hm)
          }))
        })]
      })
    }

    function FH(mm) {
      let {
        prizes: Hm,
        piece: Um,
        title: dm,
        own: Am = !1,
        className: Bm,
        onOpen: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Dm.I)(), Fm = AH(Lm, Hm, Um);
      return (0, Mm.jsxs)("button", {
        type: "button",
        className: xm()("TeamRaceTier", `TeamRaceTier-${Um}`, Bm, {
          TeamRaceTierOwn: Am
        }),
        "aria-label": `${dm}: ${Fm}. ${Lm("teamRace:seePrize")}`,
        onClick: () => {
          Pm(Um)
        },
        children: [(0, Mm.jsx)(wm, {
          prizes: Hm,
          piece: Um
        }), (0, Mm.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Mm.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: dm
          }), (0, Mm.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: Fm
          })]
        }), (0, Mm.jsx)(am.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), Am && (0, Mm.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Lm("teamRace:you")
        })]
      })
    }

    function hH(mm) {
      var Hm;
      let {
        race: Um,
        close: dm
      } = mm;
      (0, qm.usePurchasesAllowed)(), (0, Xm.i)();
      const xm = null !== (Hm = Um.hyperBonus) && void 0 !== Hm ? Hm : null;
      return null === xm || Km(Um) ? null : xm.subscribed ? (0, Mm.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Mm.jsx)(BH, {
          labelKey: "teamRace:hyperYours",
          gems: xm.dailySuperGems
        })
      }) : (0, cm.m)() && (0, qm.subscriptionsSold)() ? (0, Mm.jsx)(tm.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          dm(), (0, cm.s)(void 0, "teamRaceHyperRank")
        },
        children: (0, Mm.jsx)(BH, {
          labelKey: "teamRace:hyperAdds",
          gems: xm.dailySuperGems
        })
      }) : null
    }

    function bH(mm) {
      let {
        prizes: Hm,
        openPrize: Um
      } = mm;
      const {
        t: dm
      } = (0, Dm.I)();
      return (0, Mm.jsx)(FH, {
        prizes: Hm,
        piece: "gloves",
        title: dm("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Um
      })
    }
    var aH = Um(1957),
      kH = Um(3420),
      RH = Um(5755);

    function lH(mm) {
      let {
        race: Hm,
        team: Um,
        piece: dm,
        back: Am
      } = mm;
      const {
        t: Bm
      } = (0, Dm.I)(), Pm = Hm.prizes[Um], Lm = em(Bm, Um), Fm = Ym(Pm, dm), hm = (0, Zm.k)(Pm), bm = dm === (hm ? "skin" : "boots");
      return (0, Mm.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Mm.jsx)(lm.b, {
          children: AH(Bm, Pm, dm)
        }), (0, Mm.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Mm.jsx)(zm.c, {
            outfit: Fm
          }), fm(Pm, dm) && (0, Mm.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: Bm("teamRace:artComingSoon")
          })]
        }), null === Hm.result && (0, Mm.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === dm && Bm(hm ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: Lm
          }), "boots" === dm && (0, Mm.jsx)("span", {
            children: Bm("teamRace:bootsLosingTop", {
              team: Lm,
              places: Hm.prizePlaces
            })
          }), "skin" === dm && Bm("teamRace:skinGoesTo", {
            team: Lm,
            places: Hm.prizePlaces
          }), "gloves" === dm && Bm("teamRace:glovesGoTo", {
            team: Lm,
            places: Hm.prizePlaces
          }), bm && (0, Mm.jsxs)("span", {
            className: xm()("TeamRacePrizeDetailBadge", Sm(Um)),
            children: [(0, Mm.jsx)(am.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Mm.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Mm.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: Bm("teamRace:profileBadge")
              }), Bm("teamRace:badgeGoesTo", {
                team: Lm,
                places: Hm.topPlaces
              })]
            })]
          })]
        }), (0, Mm.jsx)(Rm.X, {
          className: "TeamRaceAction",
          onClick: Am,
          children: Bm("teamRace:back")
        })]
      })
    }

    function IH(mm, Hm) {
      const [Um, dm] = (0, Am.useState)(null);
      return [null === Um ? null : (0, Mm.jsx)(lH, {
        race: mm,
        team: Um.team,
        piece: Um.piece,
        back: () => {
          dm(null)
        }
      }), function(mm) {
        dm({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hm,
          piece: mm
        })
      }]
    }

    function NH(mm) {
      let {
        race: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)(), {
        team: dm,
        place: xm,
        prizeCutoff: Am,
        superGems: Bm
      } = Hm.own, Pm = em(Um, dm);
      if (null !== Hm.result) return null;
      if (Bm > 0 && "rest" !== PH(Hm, xm) || null === Am) return null;
      const Lm = Math.max(Am - Bm + 1, 1);
      return (0, Mm.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Mm.jsx)(BH, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Lm,
          options: {
            team: Pm,
            places: Hm.prizePlaces
          }
        })
      })
    }
    const sH = -1,
      pH = ["gold", "silver", "bronze"];

    function MH(mm) {
      let {
        race: Hm,
        team: Um,
        row: dm,
        rowKey: Am,
        open: Bm,
        toggle: Pm,
        openPrize: Lm,
        rowRef: Fm
      } = mm;
      const {
        t: hm
      } = (0, Dm.I)(), {
        place: bm,
        superGems: km,
        isOwn: Rm,
        player: lm
      } = dm, Im = PH(Hm, bm), Nm = null !== bm && bm <= pH.length ? pH[bm - 1] : null, sm = null === Hm.result, pm = Hm.prizes[Um], Km = xH(Im, pm), Qm = em(hm, Um), qm = xm()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Rm,
        SeasonGiftingOwnRow: null === lm
      }), cm = (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsx)("span", {
          className: xm()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Nm
          }, null !== Nm && `TeamRaceMedal-${Nm}`),
          children: null === bm ? "-" : bm.toLocaleString()
        }), null === lm ? (0, Mm.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: hm("teamRace:you")
        }) : (0, Mm.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Mm.jsx)(kH.e, {
            playerSocialPreview: {
              ...lm,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !sm
          })
        }), (0, Mm.jsx)(nm.d, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: km
        })]
      });
      return (0, Mm.jsxs)("li", {
        ref: Fm,
        className: xm()("TeamRaceRow", {
          TeamRaceRowOpen: Bm,
          TeamRaceRowBadgePlace: "top" === Im,
          TeamRaceRowLastBadgePlace: bm === Hm.topPlaces
        }),
        children: [sm ? (0, Mm.jsx)("button", {
          type: "button",
          className: xm()(qm, "TeamRaceRowButton"),
          "aria-expanded": Bm,
          onClick: () => {
            Pm(Am)
          },
          children: cm
        }) : (0, Mm.jsx)("div", {
          className: qm,
          children: cm
        }), sm && Bm && (0, Mm.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Mm.jsx)(wm, {
            prizes: pm,
            piece: Km,
            onOpen: () => {
              Lm(Km, Um)
            }
          }), (0, Mm.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Mm.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: AH(hm, pm, Km)
            }), "top" === Im && (0, Mm.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Mm.jsx)(am.d, {
                name: "award"
              }), " ", hm("teamRace:profileBadge")]
            }), (0, Mm.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === Im && hm("teamRace:bootsGoTo", {
                team: Qm
              }), "rest" !== Im && "skin" === Km && hm("teamRace:skinGoesTo", {
                team: Qm,
                places: Hm.prizePlaces
              }), "rest" !== Im && "boots" === Km && hm("teamRace:bootsEitherWay", {
                team: Qm,
                places: Hm.prizePlaces
              })]
            }), "rest" !== Im && "skin" === Km && (0, Mm.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: hm("teamRace:bootsInsteadIfLoses", {
                team: Qm,
                places: Hm.prizePlaces,
                prize: AH(hm, pm, "boots")
              })
            }), "top" === Im && (0, Mm.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: hm("teamRace:badgeEitherWay", {
                team: Qm,
                places: Hm.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function KH(mm) {
      let {
        race: Hm,
        teamState: Um,
        share: dm,
        lists: Bm,
        shown: Pm,
        openPrize: Lm,
        openKey: Fm,
        setOpenKey: hm,
        scrollMemory: bm
      } = mm;
      const {
        t: am
      } = (0, Dm.I)(), {
        team: km,
        top: Rm
      } = Um, lm = mm => {
        hm(km, Fm === mm ? null : mm)
      }, Im = "loaded" === Bm, Nm = Im && Rm.some((mm => mm.isOwn)), sm = Im && Hm.own.team === km && !Nm && Hm.own.superGems > 0, pm = (0, Am.useRef)(null), Km = (0, Am.useRef)(null), Qm = (0, Am.useRef)(!1);
      return (0, Am.useEffect)((() => {
        const mm = pm.current,
          Hm = Km.current;
        if (Qm.current || null === mm || 0 === mm.clientHeight) return;
        const Um = bm[km];
        null !== Um ? (mm.scrollTop = Um, Qm.current = !0) : null !== Hm && (mm.scrollTop = Hm.offsetTop - mm.offsetTop - mm.clientHeight / 2, Qm.current = !0)
      }), [Nm, Pm, Im, bm, km]), (0, Mm.jsxs)("section", {
        className: xm()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", Sm(km)),
        children: [(0, Mm.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Mm.jsx)(rm, {
            team: km
          }), (0, Mm.jsx)("span", {
            className: "TeamRaceListShare",
            children: am("teamRace:share", {
              share: dm
            })
          })]
        }), !Im && (0, Mm.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === Bm ? am("teamRace:leaderboardError") : (0, Mm.jsx)(aH.e, {})
        }), Im && 0 === Rm.length && !sm && (0, Mm.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: am("teamRace:noScoreYet")
        }), Im && Rm.length > 0 && (0, Mm.jsx)("ol", {
          ref: pm,
          className: "SeasonGiftingRows",
          onScroll: mm => {
            bm[km] = mm.currentTarget.scrollTop
          },
          children: Rm.map((mm => (0, Mm.jsx)(MH, {
            race: Hm,
            team: km,
            row: {
              place: mm.place,
              superGems: mm.superGems,
              isOwn: mm.isOwn,
              player: mm.player
            },
            rowKey: mm.place,
            open: Fm === mm.place,
            toggle: lm,
            openPrize: Lm,
            rowRef: mm.isOwn ? Km : void 0
          }, mm.place)))
        }), sm && (0, Mm.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Mm.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Mm.jsx)(MH, {
              race: Hm,
              team: km,
              row: {
                place: Hm.own.place,
                superGems: Hm.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: sH,
              open: Fm === sH,
              toggle: lm,
              openPrize: Lm
            })
          }), (0, Mm.jsx)(NH, {
            race: Hm
          })]
        })]
      })
    }

    function QH(mm) {
      let {
        race: Hm,
        lists: Um
      } = mm;
      const {
        t: dm
      } = (0, Dm.I)(), [Bm, Pm] = (0, Am.useState)(Hm.own.team), [Lm, Fm] = IH(Hm, Hm.own.team), [hm, bm] = (0, Am.useState)({
        sun: null,
        moon: null
      }), am = (mm, Hm) => {
        bm((Um => ({
          ...Um,
          [mm]: Hm
        })))
      }, km = (0, Am.useRef)({
        sun: null,
        moon: null
      }), Rm = gm(Hm);
      return null !== Lm ? Lm : (0, Mm.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Mm.jsxs)(lm.b, {
          className: "TeamRaceHead",
          children: [(0, Mm.jsx)("span", {
            children: dm("teamRace:leaderboard")
          }), null === Hm.result && (0, Mm.jsx)(Qm, {
            race: Hm
          })]
        }), (0, Mm.jsx)(RH.e, {
          className: "TeamRaceTabs",
          ariaLabel: dm("teamRace:teamTabs"),
          value: Bm,
          onChange: Pm,
          options: Hm.teams.map(((mm, Hm) => {
            let {
              team: Um
            } = mm;
            return {
              value: Um,
              label: (0, Mm.jsxs)(Mm.Fragment, {
                children: [(0, Mm.jsx)(rm, {
                  team: Um
                }), " ", dm("teamRace:share", {
                  share: Rm[Hm]
                })]
              })
            }
          }))
        }), (0, Mm.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: Hm.teams.map(((mm, dm) => (0, Mm.jsx)("div", {
            className: xm()("TeamRaceListSlot", {
              TeamRaceListShown: mm.team === Bm
            }),
            children: (0, Mm.jsx)(KH, {
              race: Hm,
              teamState: mm,
              share: Rm[dm],
              lists: Um,
              shown: mm.team === Bm,
              openPrize: Fm,
              openKey: hm[mm.team],
              setOpenKey: am,
              scrollMemory: km.current
            })
          }, mm.team)))
        })]
      })
    }
    var qH = Um(7791),
      cH = Um(7796);

    function vH(mm) {
      (0, Am.useEffect)((() => {
        mm && Lm.soundManager.play("exp_levelup", .6)
      }), [mm])
    }

    function XH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      Bm.NotificationProvider.showCustomPopup({
        body: mm,
        middleScreenPopupClassName: xm()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: Hm
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function tH(mm, Hm) {
      null !== mm.result ? ((0, qH.f)("result", mm.raceId, Hm), jH(mm, mm.result, !0)) : (0, qH.b)("intro", mm.raceId, Hm) ? ZH(mm) : ((0, qH.f)("intro", mm.raceId, Hm), XH((Hm => (0, Mm.jsx)(nH, {
        race: mm,
        close: Hm
      }))))
    }

    function jH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      XH((dm => (0, Mm.jsx)(TH, {
        race: mm,
        result: Hm,
        close: dm,
        sting: Um
      })))
    }

    function ZH(mm) {
      XH((Hm => (0, Mm.jsx)(JH, {
        opened: mm,
        close: Hm
      })))
    }

    function CH(mm) {
      let {
        opened: Hm
      } = mm;
      const Um = (0, cH.e)(!0, !0),
        dm = "loaded" === Um.status && Um.race.raceId === Hm.raceId;
      return (0, Mm.jsx)(QH, {
        race: dm ? Um.race : Hm,
        lists: dm ? "loaded" : "loading" === Um.status ? "loading" : "error"
      })
    }

    function nH(mm) {
      let {
        race: Hm,
        close: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: Am
      } = (0, Dm.I)(), Bm = Hm.own.team, Pm = em(dm, Bm), [Lm, Fm] = IH(Hm, Bm);
      if (vH(!0), null !== Lm) return Lm;
      const hm = mm => (0, Dm.h)(Am.code, "teamRace:dates", mm, {
        day: "numeric",
        month: "short"
      });
      return (0, Mm.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Mm.jsxs)(lm.b, {
          children: [(0, Mm.jsx)("div", {
            className: "TeamRaceKicker",
            children: dm("teamRace:dates", {
              from: hm(Hm.startsAtMs),
              to: hm(Hm.endsAtMs)
            })
          }), (0, Mm.jsxs)("div", {
            className: xm()("TeamRaceReveal", Sm(Bm)),
            children: [(0, Mm.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, Mm.jsx)(UH, {}), (0, Mm.jsx)(Tm.d, {
                team: Bm,
                large: !0
              })]
            }), (0, Mm.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: dm("teamRace:yourTeam", {
                team: Pm
              })
            })]
          })]
        }), (0, Mm.jsx)(ym, {
          race: Hm
        }), (0, Mm.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Mm.jsx)(BH, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Mm.jsx)("div", {
          className: "TeamRaceLine",
          children: dm("teamRace:howItScores", {
            team: Pm
          })
        }), (0, Mm.jsx)(LH, {
          race: Hm,
          team: Bm,
          openPrize: Fm
        }), (0, Mm.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Mm.jsx)(Rm.h, {
            className: "TeamRaceAction",
            onClick: () => {
              Um(), ZH(Hm)
            },
            children: dm("teamRace:letsGo")
          })
        })]
      })
    }

    function oH(mm) {
      let {
        race: Hm,
        close: Um,
        from: dm
      } = mm;
      const {
        t: xm
      } = (0, Dm.I)();
      return (0, Mm.jsxs)(Rm.X, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: dm
        },
        onClick: () => {
          Um(),
            function(mm) {
              XH((() => (0, Mm.jsx)(CH, {
                opened: mm
              })), !0)
            }(Hm)
        },
        children: [(0, Mm.jsx)(am.d, {
          name: "ranking-star"
        }), " ", xm("teamRace:leaderboard")]
      })
    }

    function zH(mm) {
      let {
        race: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Dm.I)(), {
        team: Am,
        superGems: Bm,
        place: Pm
      } = Hm.own, Lm = em(dm, Am);
      return (0, Mm.jsxs)("div", {
        className: xm()("TeamRaceYou SmallTextBold", Sm(Am)),
        children: [(0, Mm.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Mm.jsx)(Tm.d, {
            team: Am
          }), 0 === Bm && dm("teamRace:yourTeam", {
            team: Lm
          }), Bm > 0 && (0, Mm.jsxs)(Mm.Fragment, {
            children: [(0, Mm.jsx)(BH, {
              labelKey: "teamRace:yourScore",
              gems: Bm
            }), null !== Pm && (0, Mm.jsx)("span", {
              className: "TeamRacePlace",
              children: dm("teamRace:placeOnTeam", {
                place: Pm.toLocaleString(),
                team: Lm
              })
            })]
          })]
        }), (0, Mm.jsx)(oH, {
          race: Hm,
          close: Um,
          from: "panel"
        }), (0, Mm.jsx)(NH, {
          race: Hm
        })]
      })
    }

    function JH(mm) {
      let {
        opened: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Dm.I)(), xm = function(mm) {
        const Hm = (0, cH.e)(!0);
        return "loaded" === Hm.status && Hm.race.raceId === mm.raceId ? Hm.race : mm
      }(Hm), [Am, Bm] = IH(xm, xm.own.team);
      return null !== Am ? Am : (0, Mm.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Mm.jsxs)(lm.b, {
          className: "TeamRaceHead",
          children: [(0, Mm.jsx)("span", {
            children: dm("teamRace:title")
          }), (0, Mm.jsx)(Qm, {
            race: xm
          })]
        }), (0, Mm.jsx)(ym, {
          race: xm
        }), (0, Mm.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Mm.jsx)(BH, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Mm.jsx)(zH, {
          race: xm,
          close: Um
        }), (0, Mm.jsx)(LH, {
          race: xm,
          team: xm.own.team,
          openPrize: Bm
        }), !Km(xm) && (0, Mm.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Mm.jsx)(Rm.h, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              Um(), (0, km.r)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: dm("teamRace:openStore")
          })
        }), (0, Mm.jsx)(hH, {
          race: xm,
          close: Um
        })]
      })
    }

    function uH(mm) {
      let {
        race: Hm,
        result: Um,
        className: dm
      } = mm;
      const {
        t: Am
      } = (0, Dm.I)(), {
        team: Bm,
        superGems: Pm,
        place: Lm
      } = Hm.own, Fm = !(Um.winningTeam === Bm ? "top" === Um.ownPrize || "skin" === Um.ownPrize : "rest" === Um.ownPrize) && null !== Lm && Lm <= Hm.prizePlaces, hm = null !== Lm && !Fm;
      return (0, Mm.jsxs)("span", {
        className: xm()("TeamRaceFinalScore", dm, Sm(Bm)),
        children: [(0, Mm.jsx)(BH, {
          labelKey: "teamRace:yourScore",
          gems: Pm
        }), hm && (0, Mm.jsx)("span", {
          className: "TeamRacePlace",
          children: Am("teamRace:placeOnTeam", {
            place: Lm.toLocaleString(),
            team: em(Am, Bm)
          })
        })]
      })
    }

    function TH(mm) {
      let {
        race: Hm,
        result: Um,
        close: dm,
        sting: Am
      } = mm;
      const {
        t: Bm
      } = (0, Dm.I)(), {
        winningTeam: Lm,
        ownPrize: km,
        restPrizeTo: Nm
      } = Um, {
        team: sm,
        superGems: pm
      } = Hm.own, Km = Lm === sm, Qm = Hm.prizes[sm], qm = em(Bm, sm), cm = xH(null !== km && void 0 !== km ? km : "skin", Qm), Xm = AH(Bm, Qm, cm), tm = null === km ? null : "boots" === cm ? Qm.restPack : Qm.topPack, jm = Km && "rest" === km && !0 === Um.ownHyperPiece, {
        userContext: Zm
      } = (0, Im.e)(), [Cm, nm] = IH(Hm, sm);
      return vH(Am && null !== km), null !== Cm ? Cm : (0, Mm.jsxs)("div", {
        className: xm()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Km
        }),
        children: [(0, Mm.jsx)(lm.b, {
          children: (0, Mm.jsxs)("div", {
            className: xm()("TeamRaceOwnTeam TeamRaceResultTitle", Sm(Lm)),
            children: [Km && (0, Mm.jsxs)(Mm.Fragment, {
              children: [(0, Mm.jsx)(am.d, {
                name: "trophy"
              }), " ", Bm("teamRace:won", {
                team: qm
              })]
            }), !Km && (0, Mm.jsxs)(Mm.Fragment, {
              children: [(0, Mm.jsx)(Tm.d, {
                team: Lm
              }), " ", Bm("teamRace:otherTeamWon", {
                team: em(Bm, Lm)
              })]
            })]
          })
        }), null !== km && (0, Mm.jsxs)(HH, {
          prizes: Qm,
          piece: cm,
          reveal: !0,
          name: Xm,
          onOpen: () => {
            nm(cm)
          },
          children: [(0, Mm.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: Bm("teamRace:youGot")
          }), (0, Mm.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Xm
          }), "top" === km && (0, Mm.jsx)(dH, {
            team: sm
          }), pm > 0 && (0, Mm.jsx)(uH, {
            className: "TeamRaceHeroScore",
            race: Hm,
            result: Um
          })]
        }), jm && (0, Mm.jsx)(bH, {
          prizes: Qm,
          openPrize: nm
        }), (0, Mm.jsx)(ym, {
          race: Hm
        }), Km && null === km && (0, Mm.jsx)("div", {
          className: "TeamRaceLine",
          children: Bm("spentDuringRace" === Nm ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: qm
          })
        }), !Km && (0, Mm.jsx)("div", {
          className: "TeamRaceLine",
          children: Bm("teamRace:lostThanks", {
            team: qm
          })
        }), !Km && null === km && pm > 0 && (0, Mm.jsx)(uH, {
          className: "TeamRaceLine",
          race: Hm,
          result: Um
        }), !Km && null === km && (0, Mm.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: Bm("teamRace:lostNoPrize")
        }), !Km && Um.ownBadge && (0, Mm.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Mm.jsx)(dH, {
            team: sm
          }), Bm("teamRace:lostBadge", {
            team: qm,
            places: Hm.topPlaces
          })]
        }), (0, Mm.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Mm.jsx)(oH, {
            race: Hm,
            close: dm,
            from: "result"
          }), (0, Mm.jsx)(Rm.h, {
            className: "TeamRaceAction",
            analyticsClick: null !== tm ? {
              id: "team_race.wear_it",
              value: null !== km && void 0 !== km ? km : void 0
            } : void 0,
            onClick: () => {
              var mm;
              (dm(), null !== tm) && (! function(mm, Hm) {
                for (const Am of Hm) null !== Am && mm.addOwnedCosmeticPack(Am);
                const Um = mm.getOwnedCosmeticPacks(),
                  dm = Object.assign({}, ...Hm.map((mm => {
                    var Hm, Um;
                    return null !== (Hm = null === mm ? null : null === (Um = (0, Pm.k)(mm)) || void 0 === Um ? void 0 : Um.cosmetics) && void 0 !== Hm ? Hm : {}
                  }))),
                  xm = (0, hm.w)(mm, dm, Um);
                xm.length > 0 && (0, Fm.b)(mm, xm)
              }(Zm, [tm, jm && null !== (mm = Qm.hyperPack) && void 0 !== mm ? mm : null]), (0, bm.d)("packGranted"))
            },
            children: Bm(null !== tm ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39760: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      soundManager: () => Im,
      soundVolumes: () => Rm
    });
    var dm = Um(14223),
      xm = Um(8652),
      Am = Um(14212),
      Dm = Um(39766),
      Bm = Um(39786),
      Pm = Um(17),
      Lm = Um(14),
      Fm = Um(39775),
      hm = Um(14225),
      bm = Um(14233),
      am = Um(14215),
      km = Um(39778);
    const Rm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class lm {
      constructor(mm, Hm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
          src: [...(0, dm.u)(mm).src],
          pool: 15
        }), "sound")
      }
      play() {
        const mm = this._howl.play(Am.e);
        (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
        const Hm = {
          stop: () => {
            var Um;
            return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
          },
          fade: (Um, dm, xm) => {
            var Am;
            return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
          },
          rate: Um => {
            var dm;
            return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
          },
          setRelativeVolume: Um => {
            if (Um > 1) throw new Error("Volume should be <= 1");
            const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
              xm = this.liveHowl();
            return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
          }
        };
        return Hm
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Am.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const Im = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
        }))
      }
      play(mm, Hm) {
        const Um = this.loadSound(this.stereoSounds, mm).play();
        return Um.setRelativeVolume(Hm), Um
      }
      preload(mm) {
        const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
        if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
      }
      preloadAtIdle(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
        const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const xm of Um) this.idlePreloads.add(xm);
        const dm = this.idlePreloadGeneration;
        (0, hm.e)(Um, {
          ...Hm,
          Pm: () => dm !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (Hm) {
              return Promise.reject(Hm)
            }
          }
        })
      }
      loadSound(mm, Hm) {
        const Um = mm[Hm];
        if (Um) return Um;
        const xm = this.makeSound(mm, Hm);
        for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
          var Am;
          mm[Dm] || this.makeSound(mm, Dm)
        }
        return xm
      }
      makeSound(mm, Hm) {
        (0, am.i)(Hm);
        const Um = new lm(Hm, Lm.d.get("soundVolume"));
        return mm[Hm] = Um, Um
      }
      freeSoundsAfterGame() {
        (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);