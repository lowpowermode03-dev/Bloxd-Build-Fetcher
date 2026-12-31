export const id = 287;
export const ids = [285, 287];
export const modules = {
  43167: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      openTeamRace: () => Bp,
      showTeamRaceResult: () => Np
    });
    aU(5602), aU(40528), aU(40532);
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(1609),
      HU = aU(1897),
      sU = aU(6076),
      hU = aU(40041),
      DU = aU(40021),
      vU = aU(5483),
      AU = aU(4954),
      nU = aU(1932),
      MU = aU(4122),
      KU = aU(2018),
      VU = aU(1702),
      bU = aU(1482),
      CU = aU(5405),
      rU = aU(5414),
      TU = aU(5548),
      fU = aU(1455);

    function WU(UU) {
      return (0, CU.A)() >= UU.endsAtMs
    }

    function qU(UU) {
      let {
        race: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, dU.J)();
      if ((0, rU.e)(!0), WU(pU)) {
        const UU = (0, dU.g)(EU.code, "teamRace:raceOver", pU.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, fU.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: aU("teamRace:raceOver", {
            date: UU
          })
        })
      }
      return (0, fU.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, fU.jsx)(nU.d, {
          name: "hourglass"
        }), (0, fU.jsx)(TU.f, {
          toTime: pU.endsAtMs,
          short: !0,
          now: CU.A
        })]
      })
    }
    aU(6129);
    var lU = aU(2865),
      RU = aU(4876),
      FU = aU(5854),
      PU = aU(3166),
      IU = aU(2125),
      ZU = aU(5059),
      xU = aU(5915),
      zU = aU(5038),
      BU = aU(4937),
      uU = aU(40500),
      YU = aU(4129),
      NU = aU(2032),
      LU = aU(7941);

    function GU(UU, pU) {
      return UU(`teamRace:team_${pU}`)
    }

    function SU(UU) {
      return `TeamRaceTeam-${UU}`
    }

    function iU(UU) {
      let {
        team: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)();
      return (0, fU.jsxs)("span", {
        className: cU()("TeamRaceTeamName", SU(pU)),
        children: [(0, fU.jsx)(LU.e, {
          team: pU
        }), " ", GU(aU, pU)]
      })
    }

    function jU(UU) {
      const [pU, aU] = UU.teams, EU = pU.superGems + aU.superGems;
      if (EU <= 0 || pU.superGems === aU.superGems) return [50, 50];
      const cU = pU.superGems > aU.superGems,
        [XU, dU] = cU ? [pU.superGems, aU.superGems] : [aU.superGems, pU.superGems],
        HU = dU > 0 ? Math.min(Math.ceil(100 * XU / EU), 99) : 100;
      return cU ? [HU, 100 - HU] : [100 - HU, HU]
    }

    function eU(UU) {
      let {
        race: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)(), [EU, HU] = pU.teams, sU = jU(pU), hU = sU[0], [DU, vU] = (0, XU.useState)(50);
      return (0, XU.useEffect)((() => {
        const UU = requestAnimationFrame((() => {
          vU(hU)
        }));
        return () => {
          cancelAnimationFrame(UU)
        }
      }), [hU]), (0, fU.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, fU.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: pU.teams.map(((UU, EU) => {
            let {
              team: dU
            } = UU;
            return (0, fU.jsxs)(XU.Fragment, {
              children: [1 === EU && (0, fU.jsx)("div", {
                className: "TeamRaceVs",
                children: aU("teamRace:vs")
              }), (0, fU.jsxs)("div", {
                className: cU()("TeamRaceCrest", SU(dU), {
                  TeamRaceCrestOwn: dU === pU.own.team
                }),
                children: [(0, fU.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, fU.jsx)(LU.e, {
                    team: dU,
                    large: !0
                  })
                }), (0, fU.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, fU.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: GU(aU, dU)
                  }), (0, fU.jsx)("span", {
                    className: "TeamRaceShare",
                    children: aU("teamRace:share", {
                      share: sU[EU]
                    })
                  })]
                })]
              })]
            }, dU)
          }))
        }), (0, fU.jsxs)("div", {
          className: cU()("TeamRaceTugBar", SU(HU.team)),
          role: "img",
          "aria-label": aU("teamRace:sharesA11y", {
            first: GU(aU, EU.team),
            firstShare: sU[0],
            second: GU(aU, HU.team),
            secondShare: sU[1]
          }),
          children: [(0, fU.jsx)("div", {
            className: cU()("TeamRaceTugFill", SU(EU.team)),
            style: {
              transform: `scaleX(${DU/100})`
            }
          }), (0, fU.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${DU}%)`
            }
          })]
        })]
      })
    }
    const QU = "nova",
      tU = "hands_0";

    function JU(UU) {
      var pU;
      return null !== (pU = UU.hyperPack) && void 0 !== pU ? pU : null
    }

    function yU(UU, pU) {
      return "gloves" === pU ? {
        pack: JU(UU),
        cut: !1
      } : "boots" === pU && null !== UU.restPack ? {
        pack: UU.restPack,
        cut: !1
      } : {
        pack: UU.topPack,
        cut: "boots" === pU
      }
    }

    function kU(UU, pU) {
      return null === yU(UU, pU).pack
    }

    function oU(UU, pU) {
      var aU, EU;
      if ("gloves" === pU) {
        var cU, XU;
        const pU = JU(UU);
        return null !== (cU = null === pU ? null : null === (XU = (0, sU.l)(pU)) || void 0 === XU ? void 0 : XU.cosmetics) && void 0 !== cU ? cU : {
          hands: tU
        }
      }
      const {
        pack: dU,
        cut: HU
      } = yU(UU, pU), hU = null !== (aU = null === dU ? null : null === (EU = (0, sU.l)(dU)) || void 0 === EU ? void 0 : EU.cosmetics) && void 0 !== aU ? aU : IU.c[QU].cosmetics;
      return HU ? {
        shoes: hU.shoes
      } : hU
    }

    function gU(UU) {
      var pU, aU;
      const EU = JU(UU);
      return null !== (pU = null !== (aU = null === EU ? null : (0, xU.e)(EU)) && void 0 !== aU ? aU : (0, xU.i)("hands", tU)) && void 0 !== pU ? pU : (0, YU.g)(QU)
    }

    function mU(UU) {
      var pU;
      let {
        prizes: aU,
        piece: EU,
        className: XU,
        onOpen: HU
      } = UU;
      const {
        t: sU
      } = (0, dU.J)(), {
        pack: hU,
        cut: DU
      } = yU(aU, EU), vU = "gloves" === EU ? gU(aU) : null !== (pU = null === hU ? null : (0, xU.e)(hU)) && void 0 !== pU ? pU : (0, YU.g)(QU), AU = cU()("TeamRaceArt", XU, {
        TeamRaceArtFeet: DU
      }), MU = (0, fU.jsx)("img", {
        src: vU,
        alt: "",
        draggable: !1
      });
      return void 0 === HU ? (0, fU.jsx)("div", {
        className: AU,
        children: MU
      }) : (0, fU.jsxs)("button", {
        type: "button",
        className: cU()(AU, "TeamRaceArtButton"),
        "aria-label": sU("teamRace:seePrize"),
        onClick: HU,
        children: [MU, (0, fU.jsx)(nU.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function wU(UU, pU) {
      const {
        topPack: aU,
        restPack: EU
      } = UU, cU = JU(UU);
      return (0, XU.useMemo)((() => ({
        cosmetics: oU({
          topPack: aU,
          restPack: EU,
          hyperPack: cU
        }, pU),
        emote: null
      })), [aU, EU, cU, pU])
    }

    function OU(UU) {
      let {
        prizes: pU,
        piece: aU,
        name: EU
      } = UU;
      const cU = wU(pU, aU);
      return (0, fU.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": EU,
        children: (0, fU.jsx)(uU.b, {
          outfit: cU,
          fallback: (0, fU.jsx)(mU, {
            prizes: pU,
            piece: aU,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Up(UU, pU) {
      return "gloves" === pU || "boots" === pU && (null !== UU.restPack || null === UU.topPack)
    }

    function pp(UU) {
      let {
        prizes: pU,
        piece: aU,
        reveal: EU = !1,
        onOpen: HU,
        name: sU = "",
        children: hU
      } = UU;
      const {
        t: DU
      } = (0, dU.J)(), vU = (0, XU.useRef)(null);
      return (0, NU.c)(vU), (0, fU.jsxs)("div", {
        className: cU()("TeamRaceHero", {
          TeamRaceHeroReveal: EU
        }),
        children: [(0, fU.jsx)("div", {
          ref: vU,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), EU && (0, fU.jsx)(ap, {}), EU && Up(pU, aU) ? (0, fU.jsx)(OU, {
          prizes: pU,
          piece: aU,
          name: sU
        }) : (0, fU.jsx)(mU, {
          prizes: pU,
          piece: aU,
          className: "TeamRaceHeroArt",
          onOpen: HU
        }), kU(pU, aU) && (0, fU.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: DU("teamRace:artComingSoon")
        }), void 0 !== hU && (0, fU.jsx)("div", {
          className: "TeamRaceHeroText",
          children: hU
        })]
      })
    }

    function ap() {
      return (0, fU.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((UU, pU) => (0, fU.jsx)("span", {
          style: {
            transform: `rotate(${45*pU}deg)`
          }
        }, pU)))
      })
    }

    function Ep(UU) {
      let {
        team: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)();
      return (0, fU.jsxs)("span", {
        className: cU()("TeamRaceBadge", SU(pU)),
        children: [(0, fU.jsx)(nU.d, {
          name: "award"
        }), aU("teamRace:profileBadge")]
      })
    }

    function cp(UU, pU) {
      return null === pU ? UU("teamRace:fullSkin") : (0, BU.h)(pU)
    }

    function Xp(UU, pU) {
      return null === pU ? UU("teamRace:skinBoots") : (0, BU.h)(pU)
    }

    function dp(UU, pU) {
      return null === pU ? UU("teamRace:skinGloves") : (0, BU.h)(pU)
    }

    function Hp(UU, pU) {
      return "rest" !== UU && (0, ZU.i)(pU) ? "skin" : "boots"
    }

    function sp(UU, pU, aU) {
      return "gloves" === aU ? dp(UU, JU(pU)) : "boots" === aU ? Xp(UU, pU.restPack) : cp(UU, pU.topPack)
    }
    const hp = "\0";

    function Dp(UU) {
      let {
        labelKey: pU,
        gems: aU,
        options: EU
      } = UU;
      const {
        t: cU
      } = (0, dU.J)(), [XU, HU = ""] = cU(pU, {
        ...EU,
        gems: hp
      }).split(hp).map((UU => UU.replace(/^ | $/g, "\xa0")));
      return (0, fU.jsxs)(fU.Fragment, {
        children: [XU, void 0 === aU ? (0, fU.jsx)(zU.n, {}) : (0, fU.jsx)(zU.j, {
          amount: aU
        }), HU]
      })
    }

    function vp(UU, pU) {
      return null !== pU && pU <= UU.topPlaces ? "top" : null !== pU && pU <= UU.prizePlaces ? "skin" : "rest"
    }

    function Ap(UU) {
      var pU, aU;
      let {
        race: EU,
        team: cU,
        openPrize: XU
      } = UU;
      const {
        t: HU
      } = (0, dU.J)(), sU = EU.prizes[cU], hU = GU(HU, cU), DU = null === EU.result && EU.own.team === cU && EU.own.superGems > 0 ? Hp(vp(EU, EU.own.place), sU) : null, vU = (0, ZU.i)(sU), AU = vU ? [{
        piece: "skin",
        title: HU("teamRace:topPlayers", {
          places: EU.prizePlaces
        })
      }, {
        piece: "boots",
        title: HU("teamRace:everyoneElse", {
          places: EU.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: HU("teamRace:everyoneOnTeam", {
          places: EU.prizePlaces
        })
      }];
      return null !== (null !== (pU = EU.hyperBonus) && void 0 !== pU ? pU : null) && null !== (null !== (aU = sU.hyperPack) && void 0 !== aU ? aU : null) && AU.push({
        piece: "gloves",
        title: vU ? HU("teamRace:hyperRest") : HU("teamRace:hyperRestNoSkin", {
          places: EU.prizePlaces
        })
      }), (0, fU.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, fU.jsx)(pp, {
          prizes: sU,
          piece: vU ? "skin" : "boots",
          onOpen: () => {
            XU(vU ? "skin" : "boots")
          },
          children: (0, fU.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, fU.jsx)(LU.e, {
              team: cU
            }), " ", HU("teamRace:ifTeamWins", {
              team: hU
            })]
          })
        }), (0, fU.jsx)("div", {
          className: "TeamRaceTiers",
          children: AU.map((UU => {
            let {
              piece: pU,
              title: aU
            } = UU;
            return (0, fU.jsx)(np, {
              prizes: sU,
              piece: pU,
              title: aU,
              own: DU === pU,
              onOpen: XU
            }, pU)
          }))
        })]
      })
    }

    function np(UU) {
      let {
        prizes: pU,
        piece: aU,
        title: EU,
        own: XU = !1,
        className: HU,
        onOpen: sU
      } = UU;
      const {
        t: hU
      } = (0, dU.J)(), DU = sp(hU, pU, aU);
      return (0, fU.jsxs)("button", {
        type: "button",
        className: cU()("TeamRaceTier", `TeamRaceTier-${aU}`, HU, {
          TeamRaceTierOwn: XU
        }),
        "aria-label": `${EU}: ${DU}. ${hU("teamRace:seePrize")}`,
        onClick: () => {
          sU(aU)
        },
        children: [(0, fU.jsx)(mU, {
          prizes: pU,
          piece: aU
        }), (0, fU.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, fU.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: EU
          }), (0, fU.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: DU
          })]
        }), (0, fU.jsx)(nU.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), XU && (0, fU.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: hU("teamRace:you")
        })]
      })
    }

    function Mp(UU) {
      var pU;
      let {
        race: aU,
        close: EU
      } = UU;
      (0, lU.usePurchasesAllowed)(), (0, FU.g)();
      const cU = null !== (pU = aU.hyperBonus) && void 0 !== pU ? pU : null;
      return null === cU || WU(aU) ? null : cU.subscribed ? (0, fU.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, fU.jsx)(Dp, {
          labelKey: "teamRace:hyperYours",
          gems: cU.dailySuperGems
        })
      }) : (0, RU.g)() && (0, lU.subscriptionsSold)() ? (0, fU.jsx)(PU.d, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          EU(), (0, RU.o)(void 0, "teamRaceHyperRank")
        },
        children: (0, fU.jsx)(Dp, {
          labelKey: "teamRace:hyperAdds",
          gems: cU.dailySuperGems
        })
      }) : null
    }

    function Kp(UU) {
      let {
        prizes: pU,
        openPrize: aU
      } = UU;
      const {
        t: EU
      } = (0, dU.J)();
      return (0, fU.jsx)(np, {
        prizes: pU,
        piece: "gloves",
        title: EU("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: aU
      })
    }
    var Vp = aU(2027),
      bp = aU(3450),
      Cp = aU(5980);

    function rp(UU) {
      let {
        race: pU,
        team: aU,
        piece: EU,
        back: XU
      } = UU;
      const {
        t: HU
      } = (0, dU.J)(), sU = pU.prizes[aU], hU = GU(HU, aU), DU = wU(sU, EU), vU = (0, ZU.i)(sU), AU = EU === (vU ? "skin" : "boots");
      return (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, fU.jsx)(VU.c, {
          children: sp(HU, sU, EU)
        }), (0, fU.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, fU.jsx)(uU.b, {
            outfit: DU
          }), kU(sU, EU) && (0, fU.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: HU("teamRace:artComingSoon")
          })]
        }), null === pU.result && (0, fU.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === EU && HU(vU ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: hU
          }), "boots" === EU && (0, fU.jsx)("span", {
            children: HU("teamRace:bootsLosingTop", {
              team: hU,
              places: pU.prizePlaces
            })
          }), "skin" === EU && HU("teamRace:skinGoesTo", {
            team: hU,
            places: pU.prizePlaces
          }), "gloves" === EU && HU("teamRace:glovesGoTo", {
            team: hU,
            places: pU.prizePlaces
          }), AU && (0, fU.jsxs)("span", {
            className: cU()("TeamRacePrizeDetailBadge", SU(aU)),
            children: [(0, fU.jsx)(nU.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, fU.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, fU.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: HU("teamRace:profileBadge")
              }), HU("teamRace:badgeGoesTo", {
                team: hU,
                places: pU.topPlaces
              })]
            })]
          })]
        }), (0, fU.jsx)(KU.V, {
          className: "TeamRaceAction",
          onClick: XU,
          children: HU("teamRace:back")
        })]
      })
    }

    function Tp(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null);
      return [null === aU ? null : (0, fU.jsx)(rp, {
        race: UU,
        team: aU.team,
        piece: aU.piece,
        back: () => {
          EU(null)
        }
      }), function(UU) {
        EU({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU,
          piece: UU
        })
      }]
    }

    function fp(UU) {
      let {
        race: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)(), {
        team: EU,
        place: cU,
        prizeCutoff: XU,
        superGems: HU
      } = pU.own, sU = GU(aU, EU);
      if (null !== pU.result) return null;
      if (HU > 0 && "rest" !== vp(pU, cU) || null === XU) return null;
      const hU = Math.max(XU - HU + 1, 1);
      return (0, fU.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, fU.jsx)(Dp, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: hU,
          options: {
            team: sU,
            places: pU.prizePlaces
          }
        })
      })
    }
    const Wp = -1,
      qp = ["gold", "silver", "bronze"];

    function lp(UU) {
      let {
        race: pU,
        team: aU,
        row: EU,
        rowKey: XU,
        open: HU,
        toggle: sU,
        openPrize: hU,
        rowRef: DU
      } = UU;
      const {
        t: vU
      } = (0, dU.J)(), {
        place: AU,
        superGems: MU,
        isOwn: KU,
        player: VU
      } = EU, bU = vp(pU, AU), CU = null !== AU && AU <= qp.length ? qp[AU - 1] : null, rU = null === pU.result, TU = pU.prizes[aU], WU = Hp(bU, TU), qU = GU(vU, aU), lU = cU()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: KU,
        SeasonGiftingOwnRow: null === VU
      }), RU = (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("span", {
          className: cU()("SeasonGiftingRank", {
            TeamRaceMedal: null !== CU
          }, null !== CU && `TeamRaceMedal-${CU}`),
          children: null === AU ? "-" : AU.toLocaleString()
        }), null === VU ? (0, fU.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: vU("teamRace:you")
        }) : (0, fU.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, fU.jsx)(bp.g, {
            playerSocialPreview: {
              ...VU,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !rU
          })
        }), (0, fU.jsx)(zU.j, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: MU
        })]
      });
      return (0, fU.jsxs)("li", {
        ref: DU,
        className: cU()("TeamRaceRow", {
          TeamRaceRowOpen: HU,
          TeamRaceRowBadgePlace: "top" === bU,
          TeamRaceRowLastBadgePlace: AU === pU.topPlaces
        }),
        children: [rU ? (0, fU.jsx)("button", {
          type: "button",
          className: cU()(lU, "TeamRaceRowButton"),
          "aria-expanded": HU,
          onClick: () => {
            sU(XU)
          },
          children: RU
        }) : (0, fU.jsx)("div", {
          className: lU,
          children: RU
        }), rU && HU && (0, fU.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, fU.jsx)(mU, {
            prizes: TU,
            piece: WU,
            onOpen: () => {
              hU(WU, aU)
            }
          }), (0, fU.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, fU.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: sp(vU, TU, WU)
            }), "top" === bU && (0, fU.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, fU.jsx)(nU.d, {
                name: "award"
              }), " ", vU("teamRace:profileBadge")]
            }), (0, fU.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === bU && vU("teamRace:bootsGoTo", {
                team: qU
              }), "rest" !== bU && "skin" === WU && vU("teamRace:skinGoesTo", {
                team: qU,
                places: pU.prizePlaces
              }), "rest" !== bU && "boots" === WU && vU("teamRace:bootsEitherWay", {
                team: qU,
                places: pU.prizePlaces
              })]
            }), "rest" !== bU && "skin" === WU && (0, fU.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: vU("teamRace:bootsInsteadIfLoses", {
                team: qU,
                places: pU.prizePlaces,
                prize: sp(vU, TU, "boots")
              })
            }), "top" === bU && (0, fU.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: vU("teamRace:badgeEitherWay", {
                team: qU,
                places: pU.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Rp(UU) {
      let {
        race: pU,
        teamState: aU,
        share: EU,
        lists: HU,
        shown: sU,
        openPrize: hU,
        openKey: DU,
        setOpenKey: vU,
        scrollMemory: AU
      } = UU;
      const {
        t: nU
      } = (0, dU.J)(), {
        team: MU,
        top: KU
      } = aU, VU = UU => {
        vU(MU, DU === UU ? null : UU)
      }, bU = "loaded" === HU, CU = bU && KU.some((UU => UU.isOwn)), rU = bU && pU.own.team === MU && !CU && pU.own.superGems > 0, TU = (0, XU.useRef)(null), WU = (0, XU.useRef)(null), qU = (0, XU.useRef)(!1);
      return (0, XU.useEffect)((() => {
        const UU = TU.current,
          pU = WU.current;
        if (qU.current || null === UU || 0 === UU.clientHeight) return;
        const aU = AU[MU];
        null !== aU ? (UU.scrollTop = aU, qU.current = !0) : null !== pU && (UU.scrollTop = pU.offsetTop - UU.offsetTop - UU.clientHeight / 2, qU.current = !0)
      }), [CU, sU, bU, AU, MU]), (0, fU.jsxs)("section", {
        className: cU()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", SU(MU)),
        children: [(0, fU.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, fU.jsx)(iU, {
            team: MU
          }), (0, fU.jsx)("span", {
            className: "TeamRaceListShare",
            children: nU("teamRace:share", {
              share: EU
            })
          })]
        }), !bU && (0, fU.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === HU ? nU("teamRace:leaderboardError") : (0, fU.jsx)(Vp.c, {})
        }), bU && 0 === KU.length && !rU && (0, fU.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: nU("teamRace:noScoreYet")
        }), bU && KU.length > 0 && (0, fU.jsx)("ol", {
          ref: TU,
          className: "SeasonGiftingRows",
          onScroll: UU => {
            AU[MU] = UU.currentTarget.scrollTop
          },
          children: KU.map((UU => (0, fU.jsx)(lp, {
            race: pU,
            team: MU,
            row: {
              place: UU.place,
              superGems: UU.superGems,
              isOwn: UU.isOwn,
              player: UU.player
            },
            rowKey: UU.place,
            open: DU === UU.place,
            toggle: VU,
            openPrize: hU,
            rowRef: UU.isOwn ? WU : void 0
          }, UU.place)))
        }), rU && (0, fU.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, fU.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, fU.jsx)(lp, {
              race: pU,
              team: MU,
              row: {
                place: pU.own.place,
                superGems: pU.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: Wp,
              open: DU === Wp,
              toggle: VU,
              openPrize: hU
            })
          }), (0, fU.jsx)(fp, {
            race: pU
          })]
        })]
      })
    }

    function Fp(UU) {
      let {
        race: pU,
        lists: aU
      } = UU;
      const {
        t: EU
      } = (0, dU.J)(), [HU, sU] = (0, XU.useState)(pU.own.team), [hU, DU] = Tp(pU, pU.own.team), [vU, AU] = (0, XU.useState)({
        sun: null,
        moon: null
      }), nU = (UU, pU) => {
        AU((aU => ({
          ...aU,
          [UU]: pU
        })))
      }, MU = (0, XU.useRef)({
        sun: null,
        moon: null
      }), KU = jU(pU);
      return null !== hU ? hU : (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, fU.jsxs)(VU.c, {
          className: "TeamRaceHead",
          children: [(0, fU.jsx)("span", {
            children: EU("teamRace:leaderboard")
          }), null === pU.result && (0, fU.jsx)(qU, {
            race: pU
          })]
        }), (0, fU.jsx)(Cp.e, {
          className: "TeamRaceTabs",
          ariaLabel: EU("teamRace:teamTabs"),
          value: HU,
          onChange: sU,
          options: pU.teams.map(((UU, pU) => {
            let {
              team: aU
            } = UU;
            return {
              value: aU,
              label: (0, fU.jsxs)(fU.Fragment, {
                children: [(0, fU.jsx)(iU, {
                  team: aU
                }), " ", EU("teamRace:share", {
                  share: KU[pU]
                })]
              })
            }
          }))
        }), (0, fU.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: pU.teams.map(((UU, EU) => (0, fU.jsx)("div", {
            className: cU()("TeamRaceListSlot", {
              TeamRaceListShown: UU.team === HU
            }),
            children: (0, fU.jsx)(Rp, {
              race: pU,
              teamState: UU,
              share: KU[EU],
              lists: aU,
              shown: UU.team === HU,
              openPrize: DU,
              openKey: vU[UU.team],
              setOpenKey: nU,
              scrollMemory: MU.current
            })
          }, UU.team)))
        })]
      })
    }
    var Pp = aU(7947),
      Ip = aU(7956);

    function Zp(UU) {
      const pU = (0, Ip.b)(!0);
      return "loaded" === pU.status && pU.race.raceId === UU.raceId ? pU.race : UU
    }

    function xp(UU) {
      (0, XU.useEffect)((() => {
        UU && hU.soundManager.play("exp_levelup", .6)
      }), [UU])
    }

    function zp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      HU.NotificationProvider.showCustomPopup({
        body: UU,
        middleScreenPopupClassName: cU()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: pU
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Bp(UU, pU) {
      null !== UU.result ? ((0, Pp.c)("result", UU.raceId, pU), Np(UU, UU.result, !0)) : (0, Pp.b)("intro", UU.raceId, pU) ? Lp(UU) : ((0, Pp.c)("intro", UU.raceId, pU), zp((pU => (0, fU.jsx)(ip, {
        race: UU,
        close: pU
      }))))
    }

    function Yp(UU, pU) {
      for (const XU of pU) null !== XU && UU.addOwnedCosmeticPack(XU);
      const aU = UU.getOwnedCosmeticPacks(),
        EU = Object.assign({}, ...pU.map((UU => {
          var pU, aU;
          return null !== (pU = null === UU ? null : null === (aU = (0, sU.l)(UU)) || void 0 === aU ? void 0 : aU.cosmetics) && void 0 !== pU ? pU : {}
        }))),
        cU = (0, vU.r)(UU, EU, aU);
      cU.length > 0 && (0, DU.b)(UU, cU)
    }

    function Np(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      zp((EU => (0, fU.jsx)(Jp, {
        race: UU,
        result: pU,
        close: EU,
        sting: aU
      })))
    }

    function Lp(UU) {
      zp((pU => (0, fU.jsx)(Qp, {
        opened: UU,
        close: pU
      })))
    }

    function Gp(UU) {
      zp((() => (0, fU.jsx)(Sp, {
        opened: UU
      })), !0)
    }

    function Sp(UU) {
      let {
        opened: pU
      } = UU;
      const aU = (0, Ip.b)(!0, !0),
        EU = "loaded" === aU.status && aU.race.raceId === pU.raceId;
      return (0, fU.jsx)(Fp, {
        race: EU ? aU.race : pU,
        lists: EU ? "loaded" : "loading" === aU.status ? "loading" : "error"
      })
    }

    function ip(UU) {
      let {
        race: pU,
        close: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: XU
      } = (0, dU.J)(), HU = pU.own.team, sU = GU(EU, HU), [hU, DU] = Tp(pU, HU);
      if (xp(!0), null !== hU) return hU;
      const vU = UU => (0, dU.g)(XU.code, "teamRace:dates", UU, {
        day: "numeric",
        month: "short"
      });
      return (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, fU.jsxs)(VU.c, {
          children: [(0, fU.jsx)("div", {
            className: "TeamRaceKicker",
            children: EU("teamRace:dates", {
              from: vU(pU.startsAtMs),
              to: vU(pU.endsAtMs)
            })
          }), (0, fU.jsxs)("div", {
            className: cU()("TeamRaceReveal", SU(HU)),
            children: [(0, fU.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, fU.jsx)(ap, {}), (0, fU.jsx)(LU.e, {
                team: HU,
                large: !0
              })]
            }), (0, fU.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: EU("teamRace:yourTeam", {
                team: sU
              })
            })]
          })]
        }), (0, fU.jsx)(eU, {
          race: pU
        }), (0, fU.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, fU.jsx)(Dp, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, fU.jsx)("div", {
          className: "TeamRaceLine",
          children: EU("teamRace:howItScores", {
            team: sU
          })
        }), (0, fU.jsx)(Ap, {
          race: pU,
          team: HU,
          openPrize: DU
        }), (0, fU.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, fU.jsx)(KU.j, {
            className: "TeamRaceAction",
            onClick: () => {
              aU(), Lp(pU)
            },
            children: EU("teamRace:letsGo")
          })
        })]
      })
    }

    function jp(UU) {
      let {
        race: pU,
        close: aU,
        from: EU
      } = UU;
      const {
        t: cU
      } = (0, dU.J)();
      return (0, fU.jsxs)(KU.V, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: EU
        },
        onClick: () => {
          aU(), Gp(pU)
        },
        children: [(0, fU.jsx)(nU.d, {
          name: "ranking-star"
        }), " ", cU("teamRace:leaderboard")]
      })
    }

    function ep(UU) {
      let {
        race: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, dU.J)(), {
        team: XU,
        superGems: HU,
        place: sU
      } = pU.own, hU = GU(EU, XU);
      return (0, fU.jsxs)("div", {
        className: cU()("TeamRaceYou SmallTextBold", SU(XU)),
        children: [(0, fU.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, fU.jsx)(LU.e, {
            team: XU
          }), 0 === HU && EU("teamRace:yourTeam", {
            team: hU
          }), HU > 0 && (0, fU.jsxs)(fU.Fragment, {
            children: [(0, fU.jsx)(Dp, {
              labelKey: "teamRace:yourScore",
              gems: HU
            }), null !== sU && (0, fU.jsx)("span", {
              className: "TeamRacePlace",
              children: EU("teamRace:placeOnTeam", {
                place: sU.toLocaleString(),
                team: hU
              })
            })]
          })]
        }), (0, fU.jsx)(jp, {
          race: pU,
          close: aU,
          from: "panel"
        }), (0, fU.jsx)(fp, {
          race: pU
        })]
      })
    }

    function Qp(UU) {
      let {
        opened: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, dU.J)(), cU = Zp(pU), [XU, HU] = Tp(cU, cU.own.team);
      return null !== XU ? XU : (0, fU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, fU.jsxs)(VU.c, {
          className: "TeamRaceHead",
          children: [(0, fU.jsx)("span", {
            children: EU("teamRace:title")
          }), (0, fU.jsx)(qU, {
            race: cU
          })]
        }), (0, fU.jsx)(eU, {
          race: cU
        }), (0, fU.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, fU.jsx)(Dp, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, fU.jsx)(ep, {
          race: cU,
          close: aU
        }), (0, fU.jsx)(Ap, {
          race: cU,
          team: cU.own.team,
          openPrize: HU
        }), !WU(cU) && (0, fU.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, fU.jsx)(KU.j, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              aU(), (0, MU.v)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: EU("teamRace:openStore")
          })
        }), (0, fU.jsx)(Mp, {
          race: cU,
          close: aU
        })]
      })
    }

    function tp(UU) {
      let {
        race: pU,
        result: aU,
        className: EU
      } = UU;
      const {
        t: XU
      } = (0, dU.J)(), {
        team: HU,
        superGems: sU,
        place: hU
      } = pU.own, DU = !(aU.winningTeam === HU ? "top" === aU.ownPrize || "skin" === aU.ownPrize : "rest" === aU.ownPrize) && null !== hU && hU <= pU.prizePlaces, vU = null !== hU && !DU;
      return (0, fU.jsxs)("span", {
        className: cU()("TeamRaceFinalScore", EU, SU(HU)),
        children: [(0, fU.jsx)(Dp, {
          labelKey: "teamRace:yourScore",
          gems: sU
        }), vU && (0, fU.jsx)("span", {
          className: "TeamRacePlace",
          children: XU("teamRace:placeOnTeam", {
            place: hU.toLocaleString(),
            team: GU(XU, HU)
          })
        })]
      })
    }

    function Jp(UU) {
      let {
        race: pU,
        result: aU,
        close: EU,
        sting: XU
      } = UU;
      const {
        t: HU
      } = (0, dU.J)(), {
        winningTeam: sU,
        ownPrize: hU,
        restPrizeTo: DU
      } = aU, {
        team: vU,
        superGems: MU
      } = pU.own, CU = sU === vU, rU = pU.prizes[vU], TU = GU(HU, vU), WU = Hp(null !== hU && void 0 !== hU ? hU : "skin", rU), qU = sp(HU, rU, WU), lU = null === hU ? null : "boots" === WU ? rU.restPack : rU.topPack, RU = CU && "rest" === hU && !0 === aU.ownHyperPiece, {
        userContext: FU
      } = (0, bU.d)(), [PU, IU] = Tp(pU, vU);
      return xp(XU && null !== hU), null !== PU ? PU : (0, fU.jsxs)("div", {
        className: cU()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !CU
        }),
        children: [(0, fU.jsx)(VU.c, {
          children: (0, fU.jsxs)("div", {
            className: cU()("TeamRaceOwnTeam TeamRaceResultTitle", SU(sU)),
            children: [CU && (0, fU.jsxs)(fU.Fragment, {
              children: [(0, fU.jsx)(nU.d, {
                name: "trophy"
              }), " ", HU("teamRace:won", {
                team: TU
              })]
            }), !CU && (0, fU.jsxs)(fU.Fragment, {
              children: [(0, fU.jsx)(LU.e, {
                team: sU
              }), " ", HU("teamRace:otherTeamWon", {
                team: GU(HU, sU)
              })]
            })]
          })
        }), null !== hU && (0, fU.jsxs)(pp, {
          prizes: rU,
          piece: WU,
          reveal: !0,
          name: qU,
          onOpen: () => {
            IU(WU)
          },
          children: [(0, fU.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: HU("teamRace:youGot")
          }), (0, fU.jsx)("div", {
            className: "TeamRaceHeroName",
            children: qU
          }), "top" === hU && (0, fU.jsx)(Ep, {
            team: vU
          }), MU > 0 && (0, fU.jsx)(tp, {
            className: "TeamRaceHeroScore",
            race: pU,
            result: aU
          })]
        }), RU && (0, fU.jsx)(Kp, {
          prizes: rU,
          openPrize: IU
        }), (0, fU.jsx)(eU, {
          race: pU
        }), CU && null === hU && (0, fU.jsx)("div", {
          className: "TeamRaceLine",
          children: HU("spentDuringRace" === DU ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: TU
          })
        }), !CU && (0, fU.jsx)("div", {
          className: "TeamRaceLine",
          children: HU("teamRace:lostThanks", {
            team: TU
          })
        }), !CU && null === hU && MU > 0 && (0, fU.jsx)(tp, {
          className: "TeamRaceLine",
          race: pU,
          result: aU
        }), !CU && null === hU && (0, fU.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: HU("teamRace:lostNoPrize")
        }), !CU && aU.ownBadge && (0, fU.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, fU.jsx)(Ep, {
            team: vU
          }), HU("teamRace:lostBadge", {
            team: TU,
            places: pU.topPlaces
          })]
        }), (0, fU.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, fU.jsx)(jp, {
            race: pU,
            close: EU,
            from: "result"
          }), (0, fU.jsx)(KU.j, {
            className: "TeamRaceAction",
            analyticsClick: null !== lU ? {
              id: "team_race.wear_it",
              value: null !== hU && void 0 !== hU ? hU : void 0
            } : void 0,
            onClick: () => {
              var UU;
              (EU(), null !== lU) && (Yp(FU, [lU, RU && null !== (UU = rU.hyperPack) && void 0 !== UU ? UU : null]), (0, AU.e)("packGranted"))
            },
            children: HU(null !== lU ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  40041: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      soundManager: () => bU,
      soundVolumes: () => KU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(40043),
      HU = aU(40056),
      sU = aU(31),
      hU = aU(28),
      DU = aU(40048),
      vU = aU(14398),
      AU = aU(14401),
      nU = aU(14385),
      MU = aU(40052);
    const KU = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class VU {
      constructor(UU, pU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
          src: [...(0, EU.u)(UU).src],
          pool: 15
        }), "sound")
      }
      play(UU) {
        if (UU > 1) throw new Error("Volume should be <= 1");
        const pU = hU.e.get("soundOnFromAd") ? UU : 0,
          aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
          EU = {
            stop: () => {
              var UU;
              return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(aU), EU
            },
            fade: (UU, pU, cU) => {
              var XU;
              return null === (XU = this.liveHowl()) || void 0 === XU || XU.fade(UU, pU, cU, aU), EU
            },
            rate: UU => {
              var pU;
              return null === (pU = this.liveHowl()) || void 0 === pU || pU.rate(UU, aU), EU
            }
          };
        return EU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, XU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
    }
    const bU = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
          for (const pU of Object.values(this.stereoSounds)) pU.setGlobalVolume(UU)
        }))
      }
      play(UU, pU) {
        return this.loadSound(this.stereoSounds, UU).play(pU)
      }
      preload(UU) {
        const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
        if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const aU of pU) this.loadSound(this.stereoSounds, aU)
      }
      preloadAtIdle(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU.f;
        const aU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const cU of aU) this.idlePreloads.add(cU);
        const EU = this.idlePreloadGeneration;
        (0, vU.c)(aU, {
          ...pU,
          Fp: () => EU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (pU) {
              return Promise.reject(pU)
            }
          }
        })
      }
      loadSound(UU, pU) {
        const aU = UU[pU];
        if (aU) return aU;
        const cU = this.makeSound(UU, pU);
        for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
          var XU;
          UU[dU] || this.makeSound(UU, dU)
        }
        return cU
      }
      makeSound(UU, pU) {
        (0, nU.h)(pU);
        const aU = new VU(pU, hU.e.get("soundVolume"));
        return UU[pU] = aU, aU
      }
      freeSoundsAfterGame() {
        (0, MU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [UU, pU] of Object.entries(this.stereoSounds)) !DU.d.has((0, EU.h)(UU)) && pU.loaded() && (pU.unloadOnceIdle(), delete this.stereoSounds[UU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);