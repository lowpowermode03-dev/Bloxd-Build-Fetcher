export const id = 287;
export const ids = [285, 287];
export const modules = {
  42901: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      openTeamRace: () => QF,
      showTeamRaceResult: () => uF
    });
    zC(5583), zC(40216), zC(40219);
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(1598),
      yC = zC(1874),
      kC = zC(6063),
      GC = zC(39734),
      vC = zC(39703),
      pC = zC(5466),
      nC = zC(4956),
      MC = zC(1918),
      NC = zC(4113),
      iC = zC(1992),
      tC = zC(1692),
      JC = zC(1473),
      fC = zC(5401),
      UC = zC(5406),
      SC = zC(5531),
      PC = zC(1449);

    function WC(CC) {
      return (0, fC.y)() >= CC.endsAtMs
    }

    function VC(CC) {
      let {
        race: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, gC.D)();
      if ((0, UC.f)(!0), WC(FC)) {
        const CC = (0, gC.i)(IC.code, "teamRace:raceOver", FC.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, PC.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: zC("teamRace:raceOver", {
            date: CC
          })
        })
      }
      return (0, PC.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, PC.jsx)(MC.d, {
          name: "hourglass"
        }), (0, PC.jsx)(SC.g, {
          toTime: FC.endsAtMs,
          short: !0,
          now: fC.y
        })]
      })
    }
    zC(6134);
    var aC = zC(2846),
      HC = zC(4891),
      RC = zC(5828),
      OC = zC(3168),
      bC = zC(2124),
      xC = zC(5065),
      ZC = zC(5884),
      EC = zC(5043),
      QC = zC(4947),
      DC = zC(40193),
      uC = zC(4117),
      qC = zC(2014),
      dC = zC(7961);

    function hC(CC, FC) {
      return CC(`teamRace:team_${FC}`)
    }

    function TC(CC) {
      return `TeamRaceTeam-${CC}`
    }

    function BC(CC) {
      let {
        team: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)();
      return (0, PC.jsxs)("span", {
        className: wC()("TeamRaceTeamName", TC(FC)),
        children: [(0, PC.jsx)(dC.e, {
          team: FC
        }), " ", hC(zC, FC)]
      })
    }

    function XC(CC) {
      const [FC, zC] = CC.teams, IC = FC.superGems + zC.superGems;
      if (IC <= 0 || FC.superGems === zC.superGems) return [50, 50];
      const wC = FC.superGems > zC.superGems,
        [cC, gC] = wC ? [FC.superGems, zC.superGems] : [zC.superGems, FC.superGems],
        yC = gC > 0 ? Math.min(Math.ceil(100 * cC / IC), 99) : 100;
      return wC ? [yC, 100 - yC] : [100 - yC, yC]
    }

    function mC(CC) {
      let {
        race: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)(), [IC, yC] = FC.teams, kC = XC(FC), GC = kC[0], [vC, pC] = (0, cC.useState)(50);
      return (0, cC.useEffect)((() => {
        const CC = requestAnimationFrame((() => {
          pC(GC)
        }));
        return () => {
          cancelAnimationFrame(CC)
        }
      }), [GC]), (0, PC.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, PC.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: FC.teams.map(((CC, IC) => {
            let {
              team: gC
            } = CC;
            return (0, PC.jsxs)(cC.Fragment, {
              children: [1 === IC && (0, PC.jsx)("div", {
                className: "TeamRaceVs",
                children: zC("teamRace:vs")
              }), (0, PC.jsxs)("div", {
                className: wC()("TeamRaceCrest", TC(gC), {
                  TeamRaceCrestOwn: gC === FC.own.team
                }),
                children: [(0, PC.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, PC.jsx)(dC.e, {
                    team: gC,
                    large: !0
                  })
                }), (0, PC.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, PC.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: hC(zC, gC)
                  }), (0, PC.jsx)("span", {
                    className: "TeamRaceShare",
                    children: zC("teamRace:share", {
                      share: kC[IC]
                    })
                  })]
                })]
              })]
            }, gC)
          }))
        }), (0, PC.jsxs)("div", {
          className: wC()("TeamRaceTugBar", TC(yC.team)),
          role: "img",
          "aria-label": zC("teamRace:sharesA11y", {
            first: hC(zC, IC.team),
            firstShare: kC[0],
            second: hC(zC, yC.team),
            secondShare: kC[1]
          }),
          children: [(0, PC.jsx)("div", {
            className: wC()("TeamRaceTugFill", TC(IC.team)),
            style: {
              transform: `scaleX(${vC/100})`
            }
          }), (0, PC.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${vC}%)`
            }
          })]
        })]
      })
    }
    const LC = "nova",
      lC = "hands_0";

    function eC(CC) {
      var FC;
      return null !== (FC = CC.hyperPack) && void 0 !== FC ? FC : null
    }

    function sC(CC, FC) {
      return "gloves" === FC ? {
        pack: eC(CC),
        cut: !1
      } : "boots" === FC && null !== CC.restPack ? {
        pack: CC.restPack,
        cut: !1
      } : {
        pack: CC.topPack,
        cut: "boots" === FC
      }
    }

    function jC(CC, FC) {
      return null === sC(CC, FC).pack
    }

    function KC(CC, FC) {
      var zC, IC;
      if ("gloves" === FC) {
        var wC, cC;
        const FC = eC(CC);
        return null !== (wC = null === FC ? null : null === (cC = (0, kC.o)(FC)) || void 0 === cC ? void 0 : cC.cosmetics) && void 0 !== wC ? wC : {
          hands: lC
        }
      }
      const {
        pack: gC,
        cut: yC
      } = sC(CC, FC), GC = null !== (zC = null === gC ? null : null === (IC = (0, kC.o)(gC)) || void 0 === IC ? void 0 : IC.cosmetics) && void 0 !== zC ? zC : bC.c[LC].cosmetics;
      return yC ? {
        shoes: GC.shoes
      } : GC
    }

    function YC(CC) {
      var FC, zC;
      const IC = eC(CC);
      return null !== (FC = null !== (zC = null === IC ? null : (0, ZC.e)(IC)) && void 0 !== zC ? zC : (0, ZC.g)("hands", lC)) && void 0 !== FC ? FC : (0, uC.i)(LC)
    }

    function rC(CC) {
      var FC;
      let {
        prizes: zC,
        piece: IC,
        className: cC,
        onOpen: yC
      } = CC;
      const {
        t: kC
      } = (0, gC.D)(), {
        pack: GC,
        cut: vC
      } = sC(zC, IC), pC = "gloves" === IC ? YC(zC) : null !== (FC = null === GC ? null : (0, ZC.e)(GC)) && void 0 !== FC ? FC : (0, uC.i)(LC), nC = wC()("TeamRaceArt", cC, {
        TeamRaceArtFeet: vC
      }), NC = (0, PC.jsx)("img", {
        src: pC,
        alt: "",
        draggable: !1
      });
      return void 0 === yC ? (0, PC.jsx)("div", {
        className: nC,
        children: NC
      }) : (0, PC.jsxs)("button", {
        type: "button",
        className: wC()(nC, "TeamRaceArtButton"),
        "aria-label": kC("teamRace:seePrize"),
        onClick: yC,
        children: [NC, (0, PC.jsx)(MC.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function AC(CC, FC) {
      const {
        topPack: zC,
        restPack: IC
      } = CC, wC = eC(CC);
      return (0, cC.useMemo)((() => ({
        cosmetics: KC({
          topPack: zC,
          restPack: IC,
          hyperPack: wC
        }, FC),
        emote: null
      })), [zC, IC, wC, FC])
    }

    function oC(CC) {
      let {
        prizes: FC,
        piece: zC,
        name: IC
      } = CC;
      const wC = AC(FC, zC);
      return (0, PC.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": IC,
        children: (0, PC.jsx)(DC.d, {
          outfit: wC,
          fallback: (0, PC.jsx)(rC, {
            prizes: FC,
            piece: zC,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function CF(CC, FC) {
      return "gloves" === FC || "boots" === FC && (null !== CC.restPack || null === CC.topPack)
    }

    function FF(CC) {
      let {
        prizes: FC,
        piece: zC,
        reveal: IC = !1,
        onOpen: yC,
        name: kC = "",
        children: GC
      } = CC;
      const {
        t: vC
      } = (0, gC.D)(), pC = (0, cC.useRef)(null);
      return (0, qC.e)(pC), (0, PC.jsxs)("div", {
        className: wC()("TeamRaceHero", {
          TeamRaceHeroReveal: IC
        }),
        children: [(0, PC.jsx)("div", {
          ref: pC,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), IC && (0, PC.jsx)(zF, {}), IC && CF(FC, zC) ? (0, PC.jsx)(oC, {
          prizes: FC,
          piece: zC,
          name: kC
        }) : (0, PC.jsx)(rC, {
          prizes: FC,
          piece: zC,
          className: "TeamRaceHeroArt",
          onOpen: yC
        }), jC(FC, zC) && (0, PC.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: vC("teamRace:artComingSoon")
        }), void 0 !== GC && (0, PC.jsx)("div", {
          className: "TeamRaceHeroText",
          children: GC
        })]
      })
    }

    function zF() {
      return (0, PC.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((CC, FC) => (0, PC.jsx)("span", {
          style: {
            transform: `rotate(${45*FC}deg)`
          }
        }, FC)))
      })
    }

    function IF(CC) {
      let {
        team: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)();
      return (0, PC.jsxs)("span", {
        className: wC()("TeamRaceBadge", TC(FC)),
        children: [(0, PC.jsx)(MC.d, {
          name: "award"
        }), zC("teamRace:profileBadge")]
      })
    }

    function wF(CC, FC) {
      return null === FC ? CC("teamRace:fullSkin") : (0, QC.j)(FC)
    }

    function cF(CC, FC) {
      return null === FC ? CC("teamRace:skinBoots") : (0, QC.j)(FC)
    }

    function gF(CC, FC) {
      return null === FC ? CC("teamRace:skinGloves") : (0, QC.j)(FC)
    }

    function yF(CC, FC) {
      return "rest" !== CC && (0, xC.j)(FC) ? "skin" : "boots"
    }

    function kF(CC, FC, zC) {
      return "gloves" === zC ? gF(CC, eC(FC)) : "boots" === zC ? cF(CC, FC.restPack) : wF(CC, FC.topPack)
    }
    const GF = "\0";

    function vF(CC) {
      let {
        labelKey: FC,
        gems: zC,
        options: IC
      } = CC;
      const {
        t: wC
      } = (0, gC.D)(), [cC, yC = ""] = wC(FC, {
        ...IC,
        gems: GF
      }).split(GF).map((CC => CC.replace(/^ | $/g, "\xa0")));
      return (0, PC.jsxs)(PC.Fragment, {
        children: [cC, void 0 === zC ? (0, PC.jsx)(EC.h, {}) : (0, PC.jsx)(EC.g, {
          amount: zC
        }), yC]
      })
    }

    function pF(CC, FC) {
      return null !== FC && FC <= CC.topPlaces ? "top" : null !== FC && FC <= CC.prizePlaces ? "skin" : "rest"
    }

    function nF(CC) {
      var FC, zC;
      let {
        race: IC,
        team: wC,
        openPrize: cC
      } = CC;
      const {
        t: yC
      } = (0, gC.D)(), kC = IC.prizes[wC], GC = hC(yC, wC), vC = null === IC.result && IC.own.team === wC && IC.own.superGems > 0 ? yF(pF(IC, IC.own.place), kC) : null, pC = (0, xC.j)(kC), nC = pC ? [{
        piece: "skin",
        title: yC("teamRace:topPlayers", {
          places: IC.prizePlaces
        })
      }, {
        piece: "boots",
        title: yC("teamRace:everyoneElse", {
          places: IC.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: yC("teamRace:everyoneOnTeam", {
          places: IC.prizePlaces
        })
      }];
      return null !== (null !== (FC = IC.hyperBonus) && void 0 !== FC ? FC : null) && null !== (null !== (zC = kC.hyperPack) && void 0 !== zC ? zC : null) && nC.push({
        piece: "gloves",
        title: pC ? yC("teamRace:hyperRest") : yC("teamRace:hyperRestNoSkin", {
          places: IC.prizePlaces
        })
      }), (0, PC.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, PC.jsx)(FF, {
          prizes: kC,
          piece: pC ? "skin" : "boots",
          onOpen: () => {
            cC(pC ? "skin" : "boots")
          },
          children: (0, PC.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, PC.jsx)(dC.e, {
              team: wC
            }), " ", yC("teamRace:ifTeamWins", {
              team: GC
            })]
          })
        }), (0, PC.jsx)("div", {
          className: "TeamRaceTiers",
          children: nC.map((CC => {
            let {
              piece: FC,
              title: zC
            } = CC;
            return (0, PC.jsx)(MF, {
              prizes: kC,
              piece: FC,
              title: zC,
              own: vC === FC,
              onOpen: cC
            }, FC)
          }))
        })]
      })
    }

    function MF(CC) {
      let {
        prizes: FC,
        piece: zC,
        title: IC,
        own: cC = !1,
        className: yC,
        onOpen: kC
      } = CC;
      const {
        t: GC
      } = (0, gC.D)(), vC = kF(GC, FC, zC);
      return (0, PC.jsxs)("button", {
        type: "button",
        className: wC()("TeamRaceTier", `TeamRaceTier-${zC}`, yC, {
          TeamRaceTierOwn: cC
        }),
        "aria-label": `${IC}: ${vC}. ${GC("teamRace:seePrize")}`,
        onClick: () => {
          kC(zC)
        },
        children: [(0, PC.jsx)(rC, {
          prizes: FC,
          piece: zC
        }), (0, PC.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, PC.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: IC
          }), (0, PC.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: vC
          })]
        }), (0, PC.jsx)(MC.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), cC && (0, PC.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: GC("teamRace:you")
        })]
      })
    }

    function NF(CC) {
      var FC;
      let {
        race: zC,
        close: IC
      } = CC;
      (0, aC.usePurchasesAllowed)(), (0, RC.j)();
      const wC = null !== (FC = zC.hyperBonus) && void 0 !== FC ? FC : null;
      return null === wC || WC(zC) ? null : wC.subscribed ? (0, PC.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, PC.jsx)(vF, {
          labelKey: "teamRace:hyperYours",
          gems: wC.dailySuperGems
        })
      }) : (0, HC.l)() && (0, aC.subscriptionsSold)() ? (0, PC.jsx)(OC.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          IC(), (0, HC.u)(void 0, "teamRaceHyperRank")
        },
        children: (0, PC.jsx)(vF, {
          labelKey: "teamRace:hyperAdds",
          gems: wC.dailySuperGems
        })
      }) : null
    }

    function iF(CC) {
      let {
        prizes: FC,
        openPrize: zC
      } = CC;
      const {
        t: IC
      } = (0, gC.D)();
      return (0, PC.jsx)(MF, {
        prizes: FC,
        piece: "gloves",
        title: IC("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: zC
      })
    }
    var tF = zC(2009),
      JF = zC(3487),
      fF = zC(5950);

    function UF(CC) {
      let {
        race: FC,
        team: zC,
        piece: IC,
        back: cC
      } = CC;
      const {
        t: yC
      } = (0, gC.D)(), kC = FC.prizes[zC], GC = hC(yC, zC), vC = AC(kC, IC), pC = (0, xC.j)(kC), nC = IC === (pC ? "skin" : "boots");
      return (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, PC.jsx)(tC.c, {
          children: kF(yC, kC, IC)
        }), (0, PC.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, PC.jsx)(DC.d, {
            outfit: vC
          }), jC(kC, IC) && (0, PC.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: yC("teamRace:artComingSoon")
          })]
        }), null === FC.result && (0, PC.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === IC && yC(pC ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: GC
          }), "boots" === IC && (0, PC.jsx)("span", {
            children: yC("teamRace:bootsLosingTop", {
              team: GC,
              places: FC.prizePlaces
            })
          }), "skin" === IC && yC("teamRace:skinGoesTo", {
            team: GC,
            places: FC.prizePlaces
          }), "gloves" === IC && yC("teamRace:glovesGoTo", {
            team: GC,
            places: FC.prizePlaces
          }), nC && (0, PC.jsxs)("span", {
            className: wC()("TeamRacePrizeDetailBadge", TC(zC)),
            children: [(0, PC.jsx)(MC.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, PC.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, PC.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: yC("teamRace:profileBadge")
              }), yC("teamRace:badgeGoesTo", {
                team: GC,
                places: FC.topPlaces
              })]
            })]
          })]
        }), (0, PC.jsx)(iC.bb, {
          className: "TeamRaceAction",
          onClick: cC,
          children: yC("teamRace:back")
        })]
      })
    }

    function SF(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null);
      return [null === zC ? null : (0, PC.jsx)(UF, {
        race: CC,
        team: zC.team,
        piece: zC.piece,
        back: () => {
          IC(null)
        }
      }), function(CC) {
        IC({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FC,
          piece: CC
        })
      }]
    }

    function PF(CC) {
      let {
        race: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)(), {
        team: IC,
        place: wC,
        prizeCutoff: cC,
        superGems: yC
      } = FC.own, kC = hC(zC, IC);
      if (null !== FC.result) return null;
      if (yC > 0 && "rest" !== pF(FC, wC) || null === cC) return null;
      const GC = Math.max(cC - yC + 1, 1);
      return (0, PC.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, PC.jsx)(vF, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: GC,
          options: {
            team: kC,
            places: FC.prizePlaces
          }
        })
      })
    }
    const WF = -1,
      VF = ["gold", "silver", "bronze"];

    function aF(CC) {
      let {
        race: FC,
        team: zC,
        row: IC,
        rowKey: cC,
        open: yC,
        toggle: kC,
        openPrize: GC,
        rowRef: vC
      } = CC;
      const {
        t: pC
      } = (0, gC.D)(), {
        place: nC,
        superGems: NC,
        isOwn: iC,
        player: tC
      } = IC, JC = pF(FC, nC), fC = null !== nC && nC <= VF.length ? VF[nC - 1] : null, UC = null === FC.result, SC = FC.prizes[zC], WC = yF(JC, SC), VC = hC(pC, zC), aC = wC()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: iC,
        SeasonGiftingOwnRow: null === tC
      }), HC = (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("span", {
          className: wC()("SeasonGiftingRank", {
            TeamRaceMedal: null !== fC
          }, null !== fC && `TeamRaceMedal-${fC}`),
          children: null === nC ? "-" : nC.toLocaleString()
        }), null === tC ? (0, PC.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: pC("teamRace:you")
        }) : (0, PC.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, PC.jsx)(JF.g, {
            playerSocialPreview: {
              ...tC,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !UC
          })
        }), (0, PC.jsx)(EC.g, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: NC
        })]
      });
      return (0, PC.jsxs)("li", {
        ref: vC,
        className: wC()("TeamRaceRow", {
          TeamRaceRowOpen: yC,
          TeamRaceRowBadgePlace: "top" === JC,
          TeamRaceRowLastBadgePlace: nC === FC.topPlaces
        }),
        children: [UC ? (0, PC.jsx)("button", {
          type: "button",
          className: wC()(aC, "TeamRaceRowButton"),
          "aria-expanded": yC,
          onClick: () => {
            kC(cC)
          },
          children: HC
        }) : (0, PC.jsx)("div", {
          className: aC,
          children: HC
        }), UC && yC && (0, PC.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, PC.jsx)(rC, {
            prizes: SC,
            piece: WC,
            onOpen: () => {
              GC(WC, zC)
            }
          }), (0, PC.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, PC.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: kF(pC, SC, WC)
            }), "top" === JC && (0, PC.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, PC.jsx)(MC.d, {
                name: "award"
              }), " ", pC("teamRace:profileBadge")]
            }), (0, PC.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === JC && pC("teamRace:bootsGoTo", {
                team: VC
              }), "rest" !== JC && "skin" === WC && pC("teamRace:skinGoesTo", {
                team: VC,
                places: FC.prizePlaces
              }), "rest" !== JC && "boots" === WC && pC("teamRace:bootsEitherWay", {
                team: VC,
                places: FC.prizePlaces
              })]
            }), "rest" !== JC && "skin" === WC && (0, PC.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: pC("teamRace:bootsInsteadIfLoses", {
                team: VC,
                places: FC.prizePlaces,
                prize: kF(pC, SC, "boots")
              })
            }), "top" === JC && (0, PC.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: pC("teamRace:badgeEitherWay", {
                team: VC,
                places: FC.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function HF(CC) {
      let {
        race: FC,
        teamState: zC,
        share: IC,
        lists: yC,
        shown: kC,
        openPrize: GC,
        openKey: vC,
        setOpenKey: pC,
        scrollMemory: nC
      } = CC;
      const {
        t: MC
      } = (0, gC.D)(), {
        team: NC,
        top: iC
      } = zC, tC = CC => {
        pC(NC, vC === CC ? null : CC)
      }, JC = "loaded" === yC, fC = JC && iC.some((CC => CC.isOwn)), UC = JC && FC.own.team === NC && !fC && FC.own.superGems > 0, SC = (0, cC.useRef)(null), WC = (0, cC.useRef)(null), VC = (0, cC.useRef)(!1);
      return (0, cC.useEffect)((() => {
        const CC = SC.current,
          FC = WC.current;
        if (VC.current || null === CC || 0 === CC.clientHeight) return;
        const zC = nC[NC];
        null !== zC ? (CC.scrollTop = zC, VC.current = !0) : null !== FC && (CC.scrollTop = FC.offsetTop - CC.offsetTop - CC.clientHeight / 2, VC.current = !0)
      }), [fC, kC, JC, nC, NC]), (0, PC.jsxs)("section", {
        className: wC()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", TC(NC)),
        children: [(0, PC.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, PC.jsx)(BC, {
            team: NC
          }), (0, PC.jsx)("span", {
            className: "TeamRaceListShare",
            children: MC("teamRace:share", {
              share: IC
            })
          })]
        }), !JC && (0, PC.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === yC ? MC("teamRace:leaderboardError") : (0, PC.jsx)(tF.b, {})
        }), JC && 0 === iC.length && !UC && (0, PC.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: MC("teamRace:noScoreYet")
        }), JC && iC.length > 0 && (0, PC.jsx)("ol", {
          ref: SC,
          className: "SeasonGiftingRows",
          onScroll: CC => {
            nC[NC] = CC.currentTarget.scrollTop
          },
          children: iC.map((CC => (0, PC.jsx)(aF, {
            race: FC,
            team: NC,
            row: {
              place: CC.place,
              superGems: CC.superGems,
              isOwn: CC.isOwn,
              player: CC.player
            },
            rowKey: CC.place,
            open: vC === CC.place,
            toggle: tC,
            openPrize: GC,
            rowRef: CC.isOwn ? WC : void 0
          }, CC.place)))
        }), UC && (0, PC.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, PC.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, PC.jsx)(aF, {
              race: FC,
              team: NC,
              row: {
                place: FC.own.place,
                superGems: FC.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: WF,
              open: vC === WF,
              toggle: tC,
              openPrize: GC
            })
          }), (0, PC.jsx)(PF, {
            race: FC
          })]
        })]
      })
    }

    function RF(CC) {
      let {
        race: FC,
        lists: zC
      } = CC;
      const {
        t: IC
      } = (0, gC.D)(), [yC, kC] = (0, cC.useState)(FC.own.team), [GC, vC] = SF(FC, FC.own.team), [pC, nC] = (0, cC.useState)({
        sun: null,
        moon: null
      }), MC = (CC, FC) => {
        nC((zC => ({
          ...zC,
          [CC]: FC
        })))
      }, NC = (0, cC.useRef)({
        sun: null,
        moon: null
      }), iC = XC(FC);
      return null !== GC ? GC : (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, PC.jsxs)(tC.c, {
          className: "TeamRaceHead",
          children: [(0, PC.jsx)("span", {
            children: IC("teamRace:leaderboard")
          }), null === FC.result && (0, PC.jsx)(VC, {
            race: FC
          })]
        }), (0, PC.jsx)(fF.d, {
          className: "TeamRaceTabs",
          ariaLabel: IC("teamRace:teamTabs"),
          value: yC,
          onChange: kC,
          options: FC.teams.map(((CC, FC) => {
            let {
              team: zC
            } = CC;
            return {
              value: zC,
              label: (0, PC.jsxs)(PC.Fragment, {
                children: [(0, PC.jsx)(BC, {
                  team: zC
                }), " ", IC("teamRace:share", {
                  share: iC[FC]
                })]
              })
            }
          }))
        }), (0, PC.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: FC.teams.map(((CC, IC) => (0, PC.jsx)("div", {
            className: wC()("TeamRaceListSlot", {
              TeamRaceListShown: CC.team === yC
            }),
            children: (0, PC.jsx)(HF, {
              race: FC,
              teamState: CC,
              share: iC[IC],
              lists: zC,
              shown: CC.team === yC,
              openPrize: vC,
              openKey: pC[CC.team],
              setOpenKey: MC,
              scrollMemory: NC.current
            })
          }, CC.team)))
        })]
      })
    }
    var OF = zC(7965),
      bF = zC(7967);

    function xF(CC) {
      const FC = (0, bF.c)(!0);
      return "loaded" === FC.status && FC.race.raceId === CC.raceId ? FC.race : CC
    }

    function ZF(CC) {
      (0, cC.useEffect)((() => {
        CC && GC.soundManager.play("exp_levelup", .6)
      }), [CC])
    }

    function EF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      yC.NotificationProvider.showCustomPopup({
        body: CC,
        middleScreenPopupClassName: wC()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: FC
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function QF(CC, FC) {
      null !== CC.result ? ((0, OF.e)("result", CC.raceId, FC), uF(CC, CC.result, !0)) : (0, OF.b)("intro", CC.raceId, FC) ? qF(CC) : ((0, OF.e)("intro", CC.raceId, FC), EF((FC => (0, PC.jsx)(TF, {
        race: CC,
        close: FC
      }))))
    }

    function DF(CC, FC) {
      for (const cC of FC) null !== cC && CC.addOwnedCosmeticPack(cC);
      const zC = CC.getOwnedCosmeticPacks(),
        IC = Object.assign({}, ...FC.map((CC => {
          var FC, zC;
          return null !== (FC = null === CC ? null : null === (zC = (0, kC.o)(CC)) || void 0 === zC ? void 0 : zC.cosmetics) && void 0 !== FC ? FC : {}
        }))),
        wC = (0, pC.u)(CC, IC, zC);
      wC.length > 0 && (0, vC.b)(CC, wC)
    }

    function uF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      EF((IC => (0, PC.jsx)(lF, {
        race: CC,
        result: FC,
        close: IC,
        sting: zC
      })))
    }

    function qF(CC) {
      EF((FC => (0, PC.jsx)(mF, {
        opened: CC,
        close: FC
      })))
    }

    function dF(CC) {
      EF((() => (0, PC.jsx)(hF, {
        opened: CC
      })), !0)
    }

    function hF(CC) {
      let {
        opened: FC
      } = CC;
      const zC = (0, bF.c)(!0, !0),
        IC = "loaded" === zC.status && zC.race.raceId === FC.raceId;
      return (0, PC.jsx)(RF, {
        race: IC ? zC.race : FC,
        lists: IC ? "loaded" : "loading" === zC.status ? "loading" : "error"
      })
    }

    function TF(CC) {
      let {
        race: FC,
        close: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: cC
      } = (0, gC.D)(), yC = FC.own.team, kC = hC(IC, yC), [GC, vC] = SF(FC, yC);
      if (ZF(!0), null !== GC) return GC;
      const pC = CC => (0, gC.i)(cC.code, "teamRace:dates", CC, {
        day: "numeric",
        month: "short"
      });
      return (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, PC.jsxs)(tC.c, {
          children: [(0, PC.jsx)("div", {
            className: "TeamRaceKicker",
            children: IC("teamRace:dates", {
              from: pC(FC.startsAtMs),
              to: pC(FC.endsAtMs)
            })
          }), (0, PC.jsxs)("div", {
            className: wC()("TeamRaceReveal", TC(yC)),
            children: [(0, PC.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, PC.jsx)(zF, {}), (0, PC.jsx)(dC.e, {
                team: yC,
                large: !0
              })]
            }), (0, PC.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: IC("teamRace:yourTeam", {
                team: kC
              })
            })]
          })]
        }), (0, PC.jsx)(mC, {
          race: FC
        }), (0, PC.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, PC.jsx)(vF, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, PC.jsx)("div", {
          className: "TeamRaceLine",
          children: IC("teamRace:howItScores", {
            team: kC
          })
        }), (0, PC.jsx)(nF, {
          race: FC,
          team: yC,
          openPrize: vC
        }), (0, PC.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, PC.jsx)(iC.q, {
            className: "TeamRaceAction",
            onClick: () => {
              zC(), qF(FC)
            },
            children: IC("teamRace:letsGo")
          })
        })]
      })
    }

    function BF(CC) {
      let {
        race: FC,
        close: zC,
        from: IC
      } = CC;
      const {
        t: wC
      } = (0, gC.D)();
      return (0, PC.jsxs)(iC.bb, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: IC
        },
        onClick: () => {
          zC(), dF(FC)
        },
        children: [(0, PC.jsx)(MC.d, {
          name: "ranking-star"
        }), " ", wC("teamRace:leaderboard")]
      })
    }

    function XF(CC) {
      let {
        race: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, gC.D)(), {
        team: cC,
        superGems: yC,
        place: kC
      } = FC.own, GC = hC(IC, cC);
      return (0, PC.jsxs)("div", {
        className: wC()("TeamRaceYou SmallTextBold", TC(cC)),
        children: [(0, PC.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, PC.jsx)(dC.e, {
            team: cC
          }), 0 === yC && IC("teamRace:yourTeam", {
            team: GC
          }), yC > 0 && (0, PC.jsxs)(PC.Fragment, {
            children: [(0, PC.jsx)(vF, {
              labelKey: "teamRace:yourScore",
              gems: yC
            }), null !== kC && (0, PC.jsx)("span", {
              className: "TeamRacePlace",
              children: IC("teamRace:placeOnTeam", {
                place: kC.toLocaleString(),
                team: GC
              })
            })]
          })]
        }), (0, PC.jsx)(BF, {
          race: FC,
          close: zC,
          from: "panel"
        }), (0, PC.jsx)(PF, {
          race: FC
        })]
      })
    }

    function mF(CC) {
      let {
        opened: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, gC.D)(), wC = xF(FC), [cC, yC] = SF(wC, wC.own.team);
      return null !== cC ? cC : (0, PC.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, PC.jsxs)(tC.c, {
          className: "TeamRaceHead",
          children: [(0, PC.jsx)("span", {
            children: IC("teamRace:title")
          }), (0, PC.jsx)(VC, {
            race: wC
          })]
        }), (0, PC.jsx)(mC, {
          race: wC
        }), (0, PC.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, PC.jsx)(vF, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, PC.jsx)(XF, {
          race: wC,
          close: zC
        }), (0, PC.jsx)(nF, {
          race: wC,
          team: wC.own.team,
          openPrize: yC
        }), !WC(wC) && (0, PC.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, PC.jsx)(iC.q, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              zC(), (0, NC.o)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: IC("teamRace:openStore")
          })
        }), (0, PC.jsx)(NF, {
          race: wC,
          close: zC
        })]
      })
    }

    function LF(CC) {
      let {
        race: FC,
        result: zC,
        className: IC
      } = CC;
      const {
        t: cC
      } = (0, gC.D)(), {
        team: yC,
        superGems: kC,
        place: GC
      } = FC.own, vC = !(zC.winningTeam === yC ? "top" === zC.ownPrize || "skin" === zC.ownPrize : "rest" === zC.ownPrize) && null !== GC && GC <= FC.prizePlaces, pC = null !== GC && !vC;
      return (0, PC.jsxs)("span", {
        className: wC()("TeamRaceFinalScore", IC, TC(yC)),
        children: [(0, PC.jsx)(vF, {
          labelKey: "teamRace:yourScore",
          gems: kC
        }), pC && (0, PC.jsx)("span", {
          className: "TeamRacePlace",
          children: cC("teamRace:placeOnTeam", {
            place: GC.toLocaleString(),
            team: hC(cC, yC)
          })
        })]
      })
    }

    function lF(CC) {
      let {
        race: FC,
        result: zC,
        close: IC,
        sting: cC
      } = CC;
      const {
        t: yC
      } = (0, gC.D)(), {
        winningTeam: kC,
        ownPrize: GC,
        restPrizeTo: vC
      } = zC, {
        team: pC,
        superGems: NC
      } = FC.own, fC = kC === pC, UC = FC.prizes[pC], SC = hC(yC, pC), WC = yF(null !== GC && void 0 !== GC ? GC : "skin", UC), VC = kF(yC, UC, WC), aC = null === GC ? null : "boots" === WC ? UC.restPack : UC.topPack, HC = fC && "rest" === GC && !0 === zC.ownHyperPiece, {
        userContext: RC
      } = (0, JC.d)(), [OC, bC] = SF(FC, pC);
      return ZF(cC && null !== GC), null !== OC ? OC : (0, PC.jsxs)("div", {
        className: wC()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !fC
        }),
        children: [(0, PC.jsx)(tC.c, {
          children: (0, PC.jsxs)("div", {
            className: wC()("TeamRaceOwnTeam TeamRaceResultTitle", TC(kC)),
            children: [fC && (0, PC.jsxs)(PC.Fragment, {
              children: [(0, PC.jsx)(MC.d, {
                name: "trophy"
              }), " ", yC("teamRace:won", {
                team: SC
              })]
            }), !fC && (0, PC.jsxs)(PC.Fragment, {
              children: [(0, PC.jsx)(dC.e, {
                team: kC
              }), " ", yC("teamRace:otherTeamWon", {
                team: hC(yC, kC)
              })]
            })]
          })
        }), null !== GC && (0, PC.jsxs)(FF, {
          prizes: UC,
          piece: WC,
          reveal: !0,
          name: VC,
          onOpen: () => {
            bC(WC)
          },
          children: [(0, PC.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: yC("teamRace:youGot")
          }), (0, PC.jsx)("div", {
            className: "TeamRaceHeroName",
            children: VC
          }), "top" === GC && (0, PC.jsx)(IF, {
            team: pC
          }), NC > 0 && (0, PC.jsx)(LF, {
            className: "TeamRaceHeroScore",
            race: FC,
            result: zC
          })]
        }), HC && (0, PC.jsx)(iF, {
          prizes: UC,
          openPrize: bC
        }), (0, PC.jsx)(mC, {
          race: FC
        }), fC && null === GC && (0, PC.jsx)("div", {
          className: "TeamRaceLine",
          children: yC("spentDuringRace" === vC ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: SC
          })
        }), !fC && (0, PC.jsx)("div", {
          className: "TeamRaceLine",
          children: yC("teamRace:lostThanks", {
            team: SC
          })
        }), !fC && null === GC && NC > 0 && (0, PC.jsx)(LF, {
          className: "TeamRaceLine",
          race: FC,
          result: zC
        }), !fC && null === GC && (0, PC.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: yC("teamRace:lostNoPrize")
        }), !fC && zC.ownBadge && (0, PC.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, PC.jsx)(IF, {
            team: pC
          }), yC("teamRace:lostBadge", {
            team: SC,
            places: FC.topPlaces
          })]
        }), (0, PC.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, PC.jsx)(BF, {
            race: FC,
            close: IC,
            from: "result"
          }), (0, PC.jsx)(iC.q, {
            className: "TeamRaceAction",
            analyticsClick: null !== aC ? {
              id: "team_race.wear_it",
              value: null !== GC && void 0 !== GC ? GC : void 0
            } : void 0,
            onClick: () => {
              var CC;
              (IC(), null !== aC) && (DF(RC, [aC, HC && null !== (CC = UC.hyperPack) && void 0 !== CC ? CC : null]), (0, nC.c)("packGranted"))
            },
            children: yC(null !== aC ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39734: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      soundManager: () => JC,
      soundVolumes: () => iC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(39736),
      yC = zC(39748),
      kC = zC(37),
      GC = zC(29),
      vC = zC(39738),
      pC = zC(14467),
      nC = zC(14475),
      MC = zC(14455),
      NC = zC(39740);
    const iC = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tC {
      constructor(CC, FC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yC.h, this._volumeMultiplier.setMultiplierType("globalVolume", FC), this._howl = (0, gC.countDecodesAs)(new wC.Howl({
          src: [...(0, IC.l)(CC).src],
          pool: 15
        }), "sound")
      }
      play(CC) {
        if (CC > 1) throw new Error("Volume should be <= 1");
        const FC = GC.b.get("soundOnFromAd") ? CC : 0,
          zC = (0, cC.e)(this._howl, Math.min(1, FC * this._volumeMultiplier.getTotalMultipliedVal())),
          IC = {
            stop: () => {
              var CC;
              return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(zC), IC
            },
            fade: (CC, FC, wC) => {
              var cC;
              return null === (cC = this.liveHowl()) || void 0 === cC || cC.fade(CC, FC, wC, zC), IC
            },
            rate: CC => {
              var FC;
              return null === (FC = this.liveHowl()) || void 0 === FC || FC.rate(CC, zC), IC
            }
          };
        return IC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cC.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
    }
    const JC = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, kC.k.subscribe("appManagerUpdated|soundVolume", (CC => {
          for (const FC of Object.values(this.stereoSounds)) FC.setGlobalVolume(CC)
        }))
      }
      play(CC, FC) {
        return this.loadSound(this.stereoSounds, CC).play(FC)
      }
      preload(CC) {
        const FC = (0, IC.i)(CC) ? [CC] : (0, IC.p)(CC);
        if (0 === FC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const zC of FC) this.loadSound(this.stereoSounds, zC)
      }
      preloadAtIdle(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nC.g;
        const zC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const wC of zC) this.idlePreloads.add(wC);
        const IC = this.idlePreloadGeneration;
        (0, pC.b)(zC, {
          ...FC,
          EF: () => IC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (FC) {
              return Promise.reject(FC)
            }
          }
        })
      }
      loadSound(CC, FC) {
        const zC = CC[FC];
        if (zC) return zC;
        const wC = this.makeSound(CC, FC);
        for (const gC of null !== (cC = (0, IC.j)(FC)) && void 0 !== cC ? cC : []) {
          var cC;
          CC[gC] || this.makeSound(CC, gC)
        }
        return wC
      }
      makeSound(CC, FC) {
        (0, MC.h)(FC);
        const zC = new tC(FC, GC.b.get("soundVolume"));
        return CC[FC] = zC, zC
      }
      freeSoundsAfterGame() {
        (0, NC.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [CC, FC] of Object.entries(this.stereoSounds)) !vC.e.has((0, IC.d)(CC)) && FC.loaded() && (FC.unloadOnceIdle(), delete this.stereoSounds[CC])
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);