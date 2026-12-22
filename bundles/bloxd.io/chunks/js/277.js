export const id = 277;
export const ids = [275, 277];
export const modules = {
  42029: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      openTeamRace: () => wL,
      showTeamRaceResult: () => mL
    });
    eI(4599), eI(39364), eI(39366);
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(1438),
      SI = eI(1736),
      fI = eI(5034),
      GI = eI(38881),
      uI = eI(38864),
      yI = eI(4473),
      TI = eI(4014),
      HI = eI(1771),
      vI = eI(3137),
      cI = eI(1853),
      JI = eI(1367),
      BI = (eI(5111), eI(2629)),
      hI = eI(3853),
      pI = eI(4793),
      zI = eI(2896),
      dI = eI(1977),
      CI = eI(5538),
      wI = eI(4895),
      mI = eI(4089),
      UI = eI(3917),
      sI = eI(39342),
      WI = eI(3143),
      FI = eI(4546),
      lI = eI(1871),
      nI = eI(6980),
      DI = eI(1336);

    function OI(II, LI) {
      return II(`teamRace:team_${LI}`)
    }

    function MI(II) {
      return `TeamRaceTeam-${II}`
    }

    function NI(II) {
      let {
        team: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return (0, DI.jsxs)("span", {
        className: XI()("TeamRaceTeamName", MI(LI)),
        children: [(0, DI.jsx)(nI.c, {
          team: LI
        }), " ", OI(eI, LI)]
      })
    }

    function ZI(II) {
      const [LI, eI] = II.teams, AI = LI.superGems + eI.superGems;
      if (AI <= 0 || LI.superGems === eI.superGems) return [50, 50];
      const XI = LI.superGems > eI.superGems,
        [aI, KI] = XI ? [LI.superGems, eI.superGems] : [eI.superGems, LI.superGems],
        SI = KI > 0 ? Math.min(Math.ceil(100 * aI / AI), 99) : 100;
      return XI ? [SI, 100 - SI] : [100 - SI, SI]
    }

    function jI(II) {
      let {
        race: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), [AI, SI] = LI.teams, fI = ZI(LI), GI = fI[0], [uI, yI] = (0, aI.useState)(50);
      return (0, aI.useEffect)((() => {
        const II = requestAnimationFrame((() => {
          yI(GI)
        }));
        return () => {
          cancelAnimationFrame(II)
        }
      }), [GI]), (0, DI.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, DI.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: LI.teams.map(((II, AI) => {
            let {
              team: KI
            } = II;
            return (0, DI.jsxs)(aI.Fragment, {
              children: [1 === AI && (0, DI.jsx)("div", {
                className: "TeamRaceVs",
                children: eI("teamRace:vs")
              }), (0, DI.jsxs)("div", {
                className: XI()("TeamRaceCrest", MI(KI), {
                  TeamRaceCrestOwn: KI === LI.own.team
                }),
                children: [(0, DI.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, DI.jsx)(nI.c, {
                    team: KI,
                    large: !0
                  })
                }), (0, DI.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, DI.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: OI(eI, KI)
                  }), (0, DI.jsx)("span", {
                    className: "TeamRaceShare",
                    children: eI("teamRace:share", {
                      share: fI[AI]
                    })
                  })]
                })]
              })]
            }, KI)
          }))
        }), (0, DI.jsxs)("div", {
          className: XI()("TeamRaceTugBar", MI(SI.team)),
          role: "img",
          "aria-label": eI("teamRace:sharesA11y", {
            first: OI(eI, AI.team),
            firstShare: fI[0],
            second: OI(eI, SI.team),
            secondShare: fI[1]
          }),
          children: [(0, DI.jsx)("div", {
            className: XI()("TeamRaceTugFill", MI(AI.team)),
            style: {
              transform: `scaleX(${uI/100})`
            }
          }), (0, DI.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${uI}%)`
            }
          })]
        })]
      })
    }

    function QI(II) {
      let {
        race: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, KI.C)();
      if (Date.now() >= LI.endsAtMs) {
        const II = (0, KI.c)(AI.code, "teamRace:raceOver", LI.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, DI.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: eI("teamRace:raceOver", {
            date: II
          })
        })
      }
      return (0, DI.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, DI.jsx)(HI.d, {
          name: "hourglass"
        }), (0, DI.jsx)(FI.d, {
          toTime: LI.endsAtMs,
          short: !0
        })]
      })
    }
    const iI = "nova",
      VI = "hands_0";

    function EI(II) {
      var LI;
      return null !== (LI = II.hyperPack) && void 0 !== LI ? LI : null
    }

    function xI(II, LI) {
      return "gloves" === LI ? {
        pack: EI(II),
        cut: !1
      } : "boots" === LI && null !== II.restPack ? {
        pack: II.restPack,
        cut: !1
      } : {
        pack: II.topPack,
        cut: "boots" === LI
      }
    }

    function YI(II, LI) {
      return null === xI(II, LI).pack
    }

    function rI(II, LI) {
      var eI, AI;
      if ("gloves" === LI) {
        var XI, aI;
        const LI = EI(II);
        return null !== (XI = null === LI ? null : null === (aI = (0, fI.i)(LI)) || void 0 === aI ? void 0 : aI.cosmetics) && void 0 !== XI ? XI : {
          hands: VI
        }
      }
      const {
        pack: KI,
        cut: SI
      } = xI(II, LI), GI = null !== (eI = null === KI ? null : null === (AI = (0, fI.i)(KI)) || void 0 === AI ? void 0 : AI.cosmetics) && void 0 !== eI ? eI : dI.c[iI].cosmetics;
      return SI ? {
        shoes: GI.shoes
      } : GI
    }

    function RI(II) {
      var LI;
      let {
        prizes: eI,
        piece: AI,
        className: aI,
        onOpen: SI
      } = II;
      const {
        t: fI
      } = (0, KI.C)(), {
        pack: GI,
        cut: uI
      } = xI(eI, AI), yI = "gloves" === AI ? function(II) {
        var LI, eI;
        const AI = EI(II);
        return null !== (LI = null !== (eI = null === AI ? null : (0, wI.d)(AI)) && void 0 !== eI ? eI : (0, wI.g)("hands", VI)) && void 0 !== LI ? LI : (0, WI.h)(iI)
      }(eI) : null !== (LI = null === GI ? null : (0, wI.d)(GI)) && void 0 !== LI ? LI : (0, WI.h)(iI), TI = XI()("TeamRaceArt", aI, {
        TeamRaceArtFeet: uI
      }), vI = (0, DI.jsx)("img", {
        src: yI,
        alt: "",
        draggable: !1
      });
      return void 0 === SI ? (0, DI.jsx)("div", {
        className: TI,
        children: vI
      }) : (0, DI.jsxs)("button", {
        type: "button",
        className: XI()(TI, "TeamRaceArtButton"),
        "aria-label": fI("teamRace:seePrize"),
        onClick: SI,
        children: [vI, (0, DI.jsx)(HI.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function qI(II, LI) {
      const {
        topPack: eI,
        restPack: AI
      } = II, XI = EI(II);
      return (0, aI.useMemo)((() => ({
        cosmetics: rI({
          topPack: eI,
          restPack: AI,
          hyperPack: XI
        }, LI),
        emote: null
      })), [eI, AI, XI, LI])
    }

    function tI(II) {
      let {
        prizes: LI,
        piece: eI,
        name: AI
      } = II;
      const XI = qI(LI, eI);
      return (0, DI.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": AI,
        children: (0, DI.jsx)(sI.c, {
          outfit: XI,
          fallback: (0, DI.jsx)(RI, {
            prizes: LI,
            piece: eI,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function gI(II, LI) {
      return "gloves" === LI || "boots" === LI && (null !== II.restPack || null === II.topPack)
    }

    function PI(II) {
      let {
        prizes: LI,
        piece: eI,
        reveal: AI = !1,
        onOpen: SI,
        name: fI = "",
        children: GI
      } = II;
      const {
        t: uI
      } = (0, KI.C)(), yI = (0, aI.useRef)(null);
      return (0, lI.e)(yI), (0, DI.jsxs)("div", {
        className: XI()("TeamRaceHero", {
          TeamRaceHeroReveal: AI
        }),
        children: [(0, DI.jsx)("div", {
          ref: yI,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), AI && (0, DI.jsx)(bI, {}), AI && gI(LI, eI) ? (0, DI.jsx)(tI, {
          prizes: LI,
          piece: eI,
          name: fI
        }) : (0, DI.jsx)(RI, {
          prizes: LI,
          piece: eI,
          className: "TeamRaceHeroArt",
          onOpen: SI
        }), YI(LI, eI) && (0, DI.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: uI("teamRace:artComingSoon")
        }), void 0 !== GI && (0, DI.jsx)("div", {
          className: "TeamRaceHeroText",
          children: GI
        })]
      })
    }

    function bI() {
      return (0, DI.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((II, LI) => (0, DI.jsx)("span", {
          style: {
            transform: `rotate(${45*LI}deg)`
          }
        }, LI)))
      })
    }

    function kI(II) {
      let {
        team: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return (0, DI.jsxs)("span", {
        className: XI()("TeamRaceBadge", MI(LI)),
        children: [(0, DI.jsx)(HI.d, {
          name: "award"
        }), eI("teamRace:profileBadge")]
      })
    }

    function oI(II, LI) {
      return "rest" !== II && (0, CI.k)(LI) ? "skin" : "boots"
    }

    function IL(II, LI, eI) {
      return "gloves" === eI ? function(II, LI) {
        return null === LI ? II("teamRace:skinGloves") : (0, UI.g)(LI)
      }(II, EI(LI)) : "boots" === eI ? function(II, LI) {
        return null === LI ? II("teamRace:skinBoots") : (0, UI.g)(LI)
      }(II, LI.restPack) : function(II, LI) {
        return null === LI ? II("teamRace:fullSkin") : (0, UI.g)(LI)
      }(II, LI.topPack)
    }
    const LL = "\0";

    function eL(II) {
      let {
        labelKey: LI,
        gems: eI,
        options: AI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), [aI, SI = ""] = XI(LI, {
        ...AI,
        gems: LL
      }).split(LL).map((II => II.replace(/^ | $/g, "\xa0")));
      return (0, DI.jsxs)(DI.Fragment, {
        children: [aI, void 0 === eI ? (0, DI.jsx)(mI.l, {}) : (0, DI.jsx)(mI.k, {
          amount: eI
        }), SI]
      })
    }

    function AL(II, LI) {
      return null !== LI && LI <= II.topPlaces ? "top" : null !== LI && LI <= II.prizePlaces ? "skin" : "rest"
    }

    function XL(II) {
      var LI, eI;
      let {
        race: AI,
        team: XI,
        openPrize: aI
      } = II;
      const {
        t: SI
      } = (0, KI.C)(), fI = AI.prizes[XI], GI = OI(SI, XI), uI = null === AI.result && AI.own.team === XI && AI.own.superGems > 0 ? oI(AL(AI, AI.own.place), fI) : null, yI = (0, CI.k)(fI), TI = yI ? [{
        piece: "skin",
        title: SI("teamRace:topPlayers", {
          places: AI.prizePlaces
        })
      }, {
        piece: "boots",
        title: SI("teamRace:everyoneElse", {
          places: AI.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: SI("teamRace:everyoneOnTeam", {
          places: AI.prizePlaces
        })
      }];
      return null !== (null !== (LI = AI.hyperBonus) && void 0 !== LI ? LI : null) && null !== (null !== (eI = fI.hyperPack) && void 0 !== eI ? eI : null) && TI.push({
        piece: "gloves",
        title: yI ? SI("teamRace:hyperRest") : SI("teamRace:hyperRestNoSkin", {
          places: AI.prizePlaces
        })
      }), (0, DI.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, DI.jsx)(PI, {
          prizes: fI,
          piece: yI ? "skin" : "boots",
          onOpen: () => {
            aI(yI ? "skin" : "boots")
          },
          children: (0, DI.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, DI.jsx)(nI.c, {
              team: XI
            }), " ", SI("teamRace:ifTeamWins", {
              team: GI
            })]
          })
        }), (0, DI.jsx)("div", {
          className: "TeamRaceTiers",
          children: TI.map((II => {
            let {
              piece: LI,
              title: eI
            } = II;
            return (0, DI.jsx)(aL, {
              prizes: fI,
              piece: LI,
              title: eI,
              own: uI === LI,
              onOpen: aI
            }, LI)
          }))
        })]
      })
    }

    function aL(II) {
      let {
        prizes: LI,
        piece: eI,
        title: AI,
        own: aI = !1,
        className: SI,
        onOpen: fI
      } = II;
      const {
        t: GI
      } = (0, KI.C)(), uI = IL(GI, LI, eI);
      return (0, DI.jsxs)("button", {
        type: "button",
        className: XI()("TeamRaceTier", `TeamRaceTier-${eI}`, SI, {
          TeamRaceTierOwn: aI
        }),
        "aria-label": `${AI}: ${uI}. ${GI("teamRace:seePrize")}`,
        onClick: () => {
          fI(eI)
        },
        children: [(0, DI.jsx)(RI, {
          prizes: LI,
          piece: eI
        }), (0, DI.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, DI.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: AI
          }), (0, DI.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: uI
          })]
        }), (0, DI.jsx)(HI.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), aI && (0, DI.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: GI("teamRace:you")
        })]
      })
    }

    function KL(II) {
      var LI;
      let {
        race: eI,
        close: AI
      } = II;
      (0, BI.usePurchasesAllowed)(), (0, pI.j)();
      const XI = null !== (LI = eI.hyperBonus) && void 0 !== LI ? LI : null;
      return null === XI || Date.now() >= eI.endsAtMs ? null : XI.subscribed ? (0, DI.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, DI.jsx)(eL, {
          labelKey: "teamRace:hyperYours",
          gems: XI.dailySuperGems
        })
      }) : (0, hI.k)() && (0, BI.subscriptionsSold)() ? (0, DI.jsx)(zI.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          AI(), (0, hI.p)(void 0, "teamRaceHyperRank")
        },
        children: (0, DI.jsx)(eL, {
          labelKey: "teamRace:hyperAdds",
          gems: XI.dailySuperGems
        })
      }) : null
    }

    function SL(II) {
      let {
        prizes: LI,
        openPrize: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)();
      return (0, DI.jsx)(aL, {
        prizes: LI,
        piece: "gloves",
        title: AI("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: eI
      })
    }
    var fL = eI(1864),
      GL = eI(4810),
      uL = eI(4953);

    function yL(II) {
      let {
        race: LI,
        team: eI,
        piece: AI,
        back: aI
      } = II;
      const {
        t: SI
      } = (0, KI.C)(), fI = LI.prizes[eI], GI = OI(SI, eI), uI = qI(fI, AI), yI = (0, CI.k)(fI), TI = AI === (yI ? "skin" : "boots");
      return (0, DI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, DI.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: IL(SI, fI, AI)
        }), (0, DI.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, DI.jsx)(sI.c, {
            outfit: uI
          }), YI(fI, AI) && (0, DI.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: SI("teamRace:artComingSoon")
          })]
        }), null === LI.result && (0, DI.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === AI && SI(yI ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: GI
          }), "boots" === AI && (0, DI.jsx)("span", {
            children: SI("teamRace:bootsLosingTop", {
              team: GI,
              places: LI.prizePlaces
            })
          }), "skin" === AI && SI("teamRace:skinGoesTo", {
            team: GI,
            places: LI.prizePlaces
          }), "gloves" === AI && SI("teamRace:glovesGoTo", {
            team: GI,
            places: LI.prizePlaces
          }), TI && (0, DI.jsxs)("span", {
            className: XI()("TeamRacePrizeDetailBadge", MI(eI)),
            children: [(0, DI.jsx)(HI.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, DI.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, DI.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: SI("teamRace:profileBadge")
              }), SI("teamRace:badgeGoesTo", {
                team: GI,
                places: LI.topPlaces
              })]
            })]
          })]
        }), (0, DI.jsx)(cI.W, {
          className: "TeamRaceAction",
          onClick: aI,
          children: SI("teamRace:back")
        })]
      })
    }

    function TL(II, LI) {
      const [eI, AI] = (0, aI.useState)(null);
      return [null === eI ? null : (0, DI.jsx)(yL, {
        race: II,
        team: eI.team,
        piece: eI.piece,
        back: () => {
          AI(null)
        }
      }), function(II) {
        AI({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LI,
          piece: II
        })
      }]
    }

    function HL(II) {
      let {
        race: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), {
        team: AI,
        place: XI,
        prizeCutoff: aI,
        superGems: SI
      } = LI.own, fI = OI(eI, AI);
      if (null !== LI.result) return null;
      if (SI > 0 && "rest" !== AL(LI, XI) || null === aI) return null;
      const GI = Math.max(aI - SI + 1, 1);
      return (0, DI.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, DI.jsx)(eL, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: GI,
          options: {
            team: fI,
            places: LI.prizePlaces
          }
        })
      })
    }
    const vL = -1,
      cL = ["gold", "silver", "bronze"];

    function JL(II) {
      let {
        race: LI,
        team: eI,
        row: AI,
        rowKey: aI,
        open: SI,
        toggle: fI,
        openPrize: GI,
        rowRef: uI
      } = II;
      const {
        t: yI
      } = (0, KI.C)(), {
        place: TI,
        superGems: vI,
        isOwn: cI,
        player: JI
      } = AI, BI = AL(LI, TI), hI = null !== TI && TI <= cL.length ? cL[TI - 1] : null, pI = null === LI.result, zI = LI.prizes[eI], dI = oI(BI, zI), CI = OI(yI, eI), wI = XI()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: cI,
        SeasonGiftingOwnRow: null === JI
      }), UI = (0, DI.jsxs)(DI.Fragment, {
        children: [(0, DI.jsx)("span", {
          className: XI()("SeasonGiftingRank", {
            TeamRaceMedal: null !== hI
          }, null !== hI && `TeamRaceMedal-${hI}`),
          children: null === TI ? "-" : TI.toLocaleString()
        }), null === JI ? (0, DI.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: yI("teamRace:you")
        }) : (0, DI.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, DI.jsx)(GL.h, {
            playerSocialPreview: {
              ...JI,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !pI
          })
        }), (0, DI.jsx)(mI.k, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: vI
        })]
      });
      return (0, DI.jsxs)("li", {
        ref: uI,
        className: XI()("TeamRaceRow", {
          TeamRaceRowOpen: SI,
          TeamRaceRowBadgePlace: "top" === BI,
          TeamRaceRowLastBadgePlace: TI === LI.topPlaces
        }),
        children: [pI ? (0, DI.jsx)("button", {
          type: "button",
          className: XI()(wI, "TeamRaceRowButton"),
          "aria-expanded": SI,
          onClick: () => {
            fI(aI)
          },
          children: UI
        }) : (0, DI.jsx)("div", {
          className: wI,
          children: UI
        }), pI && SI && (0, DI.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, DI.jsx)(RI, {
            prizes: zI,
            piece: dI,
            onOpen: () => {
              GI(dI, eI)
            }
          }), (0, DI.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, DI.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: IL(yI, zI, dI)
            }), "top" === BI && (0, DI.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, DI.jsx)(HI.d, {
                name: "award"
              }), " ", yI("teamRace:profileBadge")]
            }), (0, DI.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === BI && yI("teamRace:bootsGoTo", {
                team: CI
              }), "rest" !== BI && "skin" === dI && yI("teamRace:skinGoesTo", {
                team: CI,
                places: LI.prizePlaces
              }), "rest" !== BI && "boots" === dI && yI("teamRace:bootsEitherWay", {
                team: CI,
                places: LI.prizePlaces
              })]
            }), "rest" !== BI && "skin" === dI && (0, DI.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: yI("teamRace:bootsInsteadIfLoses", {
                team: CI,
                places: LI.prizePlaces,
                prize: IL(yI, zI, "boots")
              })
            }), "top" === BI && (0, DI.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: yI("teamRace:badgeEitherWay", {
                team: CI,
                places: LI.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function BL(II) {
      let {
        race: LI,
        teamState: eI,
        share: AI,
        lists: SI,
        shown: fI,
        openPrize: GI,
        openKey: uI,
        setOpenKey: yI,
        scrollMemory: TI
      } = II;
      const {
        t: HI
      } = (0, KI.C)(), {
        team: vI,
        top: cI
      } = eI, JI = II => {
        yI(vI, uI === II ? null : II)
      }, BI = "loaded" === SI, hI = BI && cI.some((II => II.isOwn)), pI = BI && LI.own.team === vI && !hI && LI.own.superGems > 0, zI = (0, aI.useRef)(null), dI = (0, aI.useRef)(null), CI = (0, aI.useRef)(!1);
      return (0, aI.useEffect)((() => {
        const II = zI.current,
          LI = dI.current;
        if (CI.current || null === II || 0 === II.clientHeight) return;
        const eI = TI[vI];
        null !== eI ? (II.scrollTop = eI, CI.current = !0) : null !== LI && (II.scrollTop = LI.offsetTop - II.offsetTop - II.clientHeight / 2, CI.current = !0)
      }), [hI, fI, BI, TI, vI]), (0, DI.jsxs)("section", {
        className: XI()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", MI(vI)),
        children: [(0, DI.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, DI.jsx)(NI, {
            team: vI
          }), (0, DI.jsx)("span", {
            className: "TeamRaceListShare",
            children: HI("teamRace:share", {
              share: AI
            })
          })]
        }), !BI && (0, DI.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === SI ? HI("teamRace:leaderboardError") : (0, DI.jsx)(fL.e, {})
        }), BI && 0 === cI.length && !pI && (0, DI.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: HI("teamRace:noScoreYet")
        }), BI && cI.length > 0 && (0, DI.jsx)("ol", {
          ref: zI,
          className: "SeasonGiftingRows",
          onScroll: II => {
            TI[vI] = II.currentTarget.scrollTop
          },
          children: cI.map((II => (0, DI.jsx)(JL, {
            race: LI,
            team: vI,
            row: {
              place: II.place,
              superGems: II.superGems,
              isOwn: II.isOwn,
              player: II.player
            },
            rowKey: II.place,
            open: uI === II.place,
            toggle: JI,
            openPrize: GI,
            rowRef: II.isOwn ? dI : void 0
          }, II.place)))
        }), pI && (0, DI.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, DI.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, DI.jsx)(JL, {
              race: LI,
              team: vI,
              row: {
                place: LI.own.place,
                superGems: LI.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: vL,
              open: uI === vL,
              toggle: JI,
              openPrize: GI
            })
          }), (0, DI.jsx)(HL, {
            race: LI
          })]
        })]
      })
    }

    function hL(II) {
      let {
        race: LI,
        lists: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)(), [SI, fI] = (0, aI.useState)(LI.own.team), [GI, uI] = TL(LI, LI.own.team), [yI, TI] = (0, aI.useState)({
        sun: null,
        moon: null
      }), HI = (II, LI) => {
        TI((eI => ({
          ...eI,
          [II]: LI
        })))
      }, vI = (0, aI.useRef)({
        sun: null,
        moon: null
      }), cI = ZI(LI);
      return null !== GI ? GI : (0, DI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, DI.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, DI.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: AI("teamRace:leaderboard")
          }), null === LI.result && (0, DI.jsx)(QI, {
            race: LI
          })]
        }), (0, DI.jsx)(uL.b, {
          className: "TeamRaceTabs",
          ariaLabel: AI("teamRace:teamTabs"),
          value: SI,
          onChange: fI,
          options: LI.teams.map(((II, LI) => {
            let {
              team: eI
            } = II;
            return {
              value: eI,
              label: (0, DI.jsxs)(DI.Fragment, {
                children: [(0, DI.jsx)(NI, {
                  team: eI
                }), " ", AI("teamRace:share", {
                  share: cI[LI]
                })]
              })
            }
          }))
        }), (0, DI.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: LI.teams.map(((II, AI) => (0, DI.jsx)("div", {
            className: XI()("TeamRaceListSlot", {
              TeamRaceListShown: II.team === SI
            }),
            children: (0, DI.jsx)(BL, {
              race: LI,
              teamState: II,
              share: cI[AI],
              lists: eI,
              shown: II.team === SI,
              openPrize: uI,
              openKey: yI[II.team],
              setOpenKey: HI,
              scrollMemory: vI.current
            })
          }, II.team)))
        })]
      })
    }
    var pL = eI(6986),
      zL = eI(6993);

    function dL(II) {
      (0, aI.useEffect)((() => {
        II && GI.soundManager.play("exp_levelup", .6)
      }), [II])
    }

    function CL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      SI.NotificationProvider.showCustomPopup({
        body: II,
        middleScreenPopupClassName: XI()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: LI
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function wL(II, LI) {
      null !== II.result ? ((0, pL.e)("result", II.raceId, LI), mL(II, II.result, !0)) : (0, pL.d)("intro", II.raceId, LI) ? UL(II) : ((0, pL.e)("intro", II.raceId, LI), CL((LI => (0, DI.jsx)(WL, {
        race: II,
        close: LI
      }))))
    }

    function mL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      CL((AI => (0, DI.jsx)(OL, {
        race: II,
        result: LI,
        close: AI,
        sting: eI
      })))
    }

    function UL(II) {
      CL((LI => (0, DI.jsx)(nL, {
        opened: II,
        close: LI
      })))
    }

    function sL(II) {
      let {
        opened: LI
      } = II;
      const eI = (0, zL.c)(!0, !0),
        AI = "loaded" === eI.status && eI.race.raceId === LI.raceId;
      return (0, DI.jsx)(hL, {
        race: AI ? eI.race : LI,
        lists: AI ? "loaded" : "loading" === eI.status ? "loading" : "error"
      })
    }

    function WL(II) {
      let {
        race: LI,
        close: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: aI
      } = (0, KI.C)(), SI = LI.own.team, fI = OI(AI, SI), [GI, uI] = TL(LI, SI);
      if (dL(!0), null !== GI) return GI;
      const yI = II => (0, KI.c)(aI.code, "teamRace:dates", II, {
        day: "numeric",
        month: "short"
      });
      return (0, DI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, DI.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: AI("teamRace:dates", {
            from: yI(LI.startsAtMs),
            to: yI(LI.endsAtMs)
          })
        }), (0, DI.jsxs)("div", {
          className: XI()("TeamRaceReveal", MI(SI)),
          children: [(0, DI.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, DI.jsx)(bI, {}), (0, DI.jsx)(nI.c, {
              team: SI,
              large: !0
            })]
          }), (0, DI.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: AI("teamRace:yourTeam", {
              team: fI
            })
          })]
        }), (0, DI.jsx)(jI, {
          race: LI
        }), (0, DI.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, DI.jsx)(eL, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, DI.jsx)("div", {
          className: "TeamRaceLine",
          children: AI("teamRace:howItScores", {
            team: fI
          })
        }), (0, DI.jsx)(XL, {
          race: LI,
          team: SI,
          openPrize: uI
        }), (0, DI.jsx)(cI.k, {
          className: "TeamRaceAction",
          onClick: () => {
            eI(), UL(LI)
          },
          children: AI("teamRace:letsGo")
        })]
      })
    }

    function FL(II) {
      let {
        race: LI,
        close: eI,
        from: AI
      } = II;
      const {
        t: XI
      } = (0, KI.C)();
      return (0, DI.jsxs)(cI.W, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: AI
        },
        onClick: () => {
          eI(),
            function(II) {
              CL((() => (0, DI.jsx)(sL, {
                opened: II
              })), !0)
            }(LI)
        },
        children: [(0, DI.jsx)(HI.d, {
          name: "ranking-star"
        }), " ", XI("teamRace:leaderboard")]
      })
    }

    function lL(II) {
      let {
        race: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)(), {
        team: aI,
        superGems: SI,
        place: fI
      } = LI.own, GI = OI(AI, aI);
      return (0, DI.jsxs)("div", {
        className: XI()("TeamRaceYou SmallTextBold", MI(aI)),
        children: [(0, DI.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, DI.jsx)(nI.c, {
            team: aI
          }), 0 === SI && AI("teamRace:yourTeam", {
            team: GI
          }), SI > 0 && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)(eL, {
              labelKey: "teamRace:yourScore",
              gems: SI
            }), null !== fI && (0, DI.jsx)("span", {
              className: "TeamRacePlace",
              children: AI("teamRace:placeOnTeam", {
                place: fI.toLocaleString(),
                team: GI
              })
            })]
          })]
        }), (0, DI.jsx)(FL, {
          race: LI,
          close: eI,
          from: "panel"
        }), (0, DI.jsx)(HL, {
          race: LI
        })]
      })
    }

    function nL(II) {
      let {
        opened: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)(), XI = function(II) {
        const LI = (0, zL.c)(!0);
        return "loaded" === LI.status && LI.race.raceId === II.raceId ? LI.race : II
      }(LI), [aI, SI] = TL(XI, XI.own.team);
      return null !== aI ? aI : (0, DI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, DI.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, DI.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: AI("teamRace:title")
          }), (0, DI.jsx)(QI, {
            race: XI
          })]
        }), (0, DI.jsx)(jI, {
          race: XI
        }), (0, DI.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, DI.jsx)(eL, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, DI.jsx)(lL, {
          race: XI,
          close: eI
        }), (0, DI.jsx)(XL, {
          race: XI,
          team: XI.own.team,
          openPrize: SI
        }), Date.now() < XI.endsAtMs && (0, DI.jsx)(cI.k, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            eI(), (0, vI.r)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: AI("teamRace:openStore")
        }), (0, DI.jsx)(KL, {
          race: XI,
          close: eI
        })]
      })
    }

    function DL(II) {
      let {
        race: LI,
        result: eI,
        className: AI
      } = II;
      const {
        t: aI
      } = (0, KI.C)(), {
        team: SI,
        superGems: fI,
        place: GI
      } = LI.own, uI = !(eI.winningTeam === SI ? "top" === eI.ownPrize || "skin" === eI.ownPrize : "rest" === eI.ownPrize) && null !== GI && GI <= LI.prizePlaces, yI = null !== GI && !uI;
      return (0, DI.jsxs)("span", {
        className: XI()("TeamRaceFinalScore", AI, MI(SI)),
        children: [(0, DI.jsx)(eL, {
          labelKey: "teamRace:yourScore",
          gems: fI
        }), yI && (0, DI.jsx)("span", {
          className: "TeamRacePlace",
          children: aI("teamRace:placeOnTeam", {
            place: GI.toLocaleString(),
            team: OI(aI, SI)
          })
        })]
      })
    }

    function OL(II) {
      let {
        race: LI,
        result: eI,
        close: AI,
        sting: aI
      } = II;
      const {
        t: SI
      } = (0, KI.C)(), {
        winningTeam: GI,
        ownPrize: vI,
        restPrizeTo: BI
      } = eI, {
        team: hI,
        superGems: pI
      } = LI.own, zI = GI === hI, dI = LI.prizes[hI], CI = OI(SI, hI), wI = oI(null !== vI && void 0 !== vI ? vI : "skin", dI), mI = IL(SI, dI, wI), UI = null === vI ? null : "boots" === wI ? dI.restPack : dI.topPack, sI = zI && "rest" === vI && !0 === eI.ownHyperPiece, {
        userContext: WI
      } = (0, JI.d)(), [FI, lI] = TL(LI, hI);
      return dL(aI && null !== vI), null !== FI ? FI : (0, DI.jsxs)("div", {
        className: XI()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !zI
        }),
        children: [(0, DI.jsxs)("div", {
          className: XI()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", MI(GI)),
          children: [zI && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)(HI.d, {
              name: "trophy"
            }), " ", SI("teamRace:won", {
              team: CI
            })]
          }), !zI && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)(nI.c, {
              team: GI
            }), " ", SI("teamRace:otherTeamWon", {
              team: OI(SI, GI)
            })]
          })]
        }), null !== vI && (0, DI.jsxs)(PI, {
          prizes: dI,
          piece: wI,
          reveal: !0,
          name: mI,
          onOpen: () => {
            lI(wI)
          },
          children: [(0, DI.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: SI("teamRace:youGot")
          }), (0, DI.jsx)("div", {
            className: "TeamRaceHeroName",
            children: mI
          }), "top" === vI && (0, DI.jsx)(kI, {
            team: hI
          }), pI > 0 && (0, DI.jsx)(DL, {
            className: "TeamRaceHeroScore",
            race: LI,
            result: eI
          })]
        }), sI && (0, DI.jsx)(SL, {
          prizes: dI,
          openPrize: lI
        }), (0, DI.jsx)(jI, {
          race: LI
        }), zI && null === vI && (0, DI.jsx)("div", {
          className: "TeamRaceLine",
          children: SI("spentDuringRace" === BI ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: CI
          })
        }), !zI && (0, DI.jsx)("div", {
          className: "TeamRaceLine",
          children: SI("teamRace:lostThanks", {
            team: CI
          })
        }), !zI && null === vI && pI > 0 && (0, DI.jsx)(DL, {
          className: "TeamRaceLine",
          race: LI,
          result: eI
        }), !zI && null === vI && (0, DI.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: SI("teamRace:lostNoPrize")
        }), !zI && eI.ownBadge && (0, DI.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, DI.jsx)(kI, {
            team: hI
          }), SI("teamRace:lostBadge", {
            team: CI,
            places: LI.topPlaces
          })]
        }), (0, DI.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, DI.jsx)(FL, {
            race: LI,
            close: AI,
            from: "result"
          }), (0, DI.jsx)(cI.k, {
            className: "TeamRaceAction",
            analyticsClick: null !== UI ? {
              id: "team_race.wear_it",
              value: null !== vI && void 0 !== vI ? vI : void 0
            } : void 0,
            onClick: () => {
              var II;
              (AI(), null !== UI) && (! function(II, LI) {
                for (const aI of LI) null !== aI && II.addOwnedCosmeticPack(aI);
                const eI = II.getOwnedCosmeticPacks(),
                  AI = Object.assign({}, ...LI.map((II => {
                    var LI, eI;
                    return null !== (LI = null === II ? null : null === (eI = (0, fI.i)(II)) || void 0 === eI ? void 0 : eI.cosmetics) && void 0 !== LI ? LI : {}
                  }))),
                  XI = (0, yI.q)(II, AI, eI);
                XI.length > 0 && (0, uI.e)(II, XI)
              }(WI, [UI, sI && null !== (II = dI.hyperPack) && void 0 !== II ? II : null]), (0, TI.c)("packGranted"))
            },
            children: SI(null !== UI ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38881: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      soundManager: () => BI,
      soundVolumes: () => cI
    });
    var AI = eI(13280),
      XI = eI(7735),
      aI = eI(13274),
      KI = eI(38887),
      SI = eI(38941),
      fI = eI(29),
      GI = eI(26),
      uI = eI(38895),
      yI = eI(38901),
      TI = eI(38909),
      HI = eI(38925),
      vI = eI(38933);
    const cI = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class JI {
      constructor(II, LI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
          src: [...(0, AI.u)(II).src],
          pool: 15
        }), "sound")
      }
      play() {
        const II = this._howl.play(aI.c);
        (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
        const LI = {
          stop: () => {
            var eI;
            return null === (eI = this.liveHowl()) || void 0 === eI || eI.stop(II), LI
          },
          fade: (eI, AI, XI) => {
            var aI;
            return null === (aI = this.liveHowl()) || void 0 === aI || aI.fade(eI, AI, XI, II), LI
          },
          rate: eI => {
            var AI;
            return null === (AI = this.liveHowl()) || void 0 === AI || AI.rate(eI, II), LI
          },
          setRelativeVolume: eI => {
            if (eI > 1) throw new Error("Volume should be <= 1");
            const AI = GI.e.get("soundOnFromAd") ? eI : 0,
              XI = this.liveHowl();
            return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
          }
        };
        return LI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, aI.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
    }
    const BI = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fI.i.subscribe("appManagerUpdated|soundVolume", (II => {
          for (const LI of Object.values(this.stereoSounds)) LI.setGlobalVolume(II)
        }))
      }
      play(II, LI) {
        const eI = this.loadSound(this.stereoSounds, II).play();
        return eI.setRelativeVolume(LI), eI
      }
      preload(II) {
        const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
        if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const eI of LI) this.loadSound(this.stereoSounds, eI)
      }
      preloadAtIdle(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
        const eI = II.filter((II => !this.idlePreloads.has(II)));
        for (const XI of eI) this.idlePreloads.add(XI);
        const AI = this.idlePreloadGeneration;
        (0, yI.b)(eI, {
          ...LI,
          VL: () => AI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (LI) {
              return Promise.reject(LI)
            }
          }
        })
      }
      loadSound(II, LI) {
        const eI = II[LI];
        if (eI) return eI;
        const XI = this.makeSound(II, LI);
        for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
          var aI;
          II[KI] || this.makeSound(II, KI)
        }
        return XI
      }
      makeSound(II, LI) {
        (0, HI.e)(LI);
        const eI = new JI(LI, GI.e.get("soundVolume"));
        return II[LI] = eI, eI
      }
      freeSoundsAfterGame() {
        (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);