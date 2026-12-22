export const id = 277;
export const ids = [275, 277];
export const modules = {
  42154: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      openTeamRace: () => RL,
      showTeamRaceResult: () => qL
    });
    yF(4683), yF(39479), yF(39483);
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(1469),
      pF = yF(1789),
      uF = yF(5120),
      HF = yF(38972),
      NF = yF(38949),
      rF = yF(4570),
      AF = yF(4070),
      CF = yF(1824),
      JF = yF(3234),
      GF = yF(1936),
      eF = yF(1374),
      bF = (yF(5210), yF(2718)),
      vF = yF(3909),
      QF = yF(4865),
      MF = yF(2950),
      wF = yF(2063),
      aF = yF(5664),
      RF = yF(4963),
      qF = yF(4183),
      gF = yF(3960),
      fF = yF(39447),
      tF = yF(3239),
      XF = yF(4633),
      kF = yF(1952),
      PF = yF(7132),
      nF = yF(1343);

    function IF(FF, LF) {
      return FF(`teamRace:team_${LF}`)
    }

    function DF(FF) {
      return `TeamRaceTeam-${FF}`
    }

    function WF(FF) {
      let {
        team: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return (0, nF.jsxs)("span", {
        className: VF()("TeamRaceTeamName", DF(LF)),
        children: [(0, nF.jsx)(PF.d, {
          team: LF
        }), " ", IF(yF, LF)]
      })
    }

    function KF(FF) {
      const [LF, yF] = FF.teams, EF = LF.superGems + yF.superGems;
      if (EF <= 0 || LF.superGems === yF.superGems) return [50, 50];
      const VF = LF.superGems > yF.superGems,
        [UF, ZF] = VF ? [LF.superGems, yF.superGems] : [yF.superGems, LF.superGems],
        pF = ZF > 0 ? Math.min(Math.ceil(100 * UF / EF), 99) : 100;
      return VF ? [pF, 100 - pF] : [100 - pF, pF]
    }

    function cF(FF) {
      let {
        race: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), [EF, pF] = LF.teams, uF = KF(LF), HF = uF[0], [NF, rF] = (0, UF.useState)(50);
      return (0, UF.useEffect)((() => {
        const FF = requestAnimationFrame((() => {
          rF(HF)
        }));
        return () => {
          cancelAnimationFrame(FF)
        }
      }), [HF]), (0, nF.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, nF.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: LF.teams.map(((FF, EF) => {
            let {
              team: ZF
            } = FF;
            return (0, nF.jsxs)(UF.Fragment, {
              children: [1 === EF && (0, nF.jsx)("div", {
                className: "TeamRaceVs",
                children: yF("teamRace:vs")
              }), (0, nF.jsxs)("div", {
                className: VF()("TeamRaceCrest", DF(ZF), {
                  TeamRaceCrestOwn: ZF === LF.own.team
                }),
                children: [(0, nF.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, nF.jsx)(PF.d, {
                    team: ZF,
                    large: !0
                  })
                }), (0, nF.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, nF.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: IF(yF, ZF)
                  }), (0, nF.jsx)("span", {
                    className: "TeamRaceShare",
                    children: yF("teamRace:share", {
                      share: uF[EF]
                    })
                  })]
                })]
              })]
            }, ZF)
          }))
        }), (0, nF.jsxs)("div", {
          className: VF()("TeamRaceTugBar", DF(pF.team)),
          role: "img",
          "aria-label": yF("teamRace:sharesA11y", {
            first: IF(yF, EF.team),
            firstShare: uF[0],
            second: IF(yF, pF.team),
            secondShare: uF[1]
          }),
          children: [(0, nF.jsx)("div", {
            className: VF()("TeamRaceTugFill", DF(EF.team)),
            style: {
              transform: `scaleX(${NF/100})`
            }
          }), (0, nF.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${NF}%)`
            }
          })]
        })]
      })
    }

    function mF(FF) {
      let {
        race: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, ZF.H)();
      if (Date.now() >= LF.endsAtMs) {
        const FF = (0, ZF.f)(EF.code, "teamRace:raceOver", LF.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, nF.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: yF("teamRace:raceOver", {
            date: FF
          })
        })
      }
      return (0, nF.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, nF.jsx)(CF.b, {
          name: "hourglass"
        }), (0, nF.jsx)(XF.h, {
          toTime: LF.endsAtMs,
          short: !0
        })]
      })
    }
    const hF = "nova",
      zF = "hands_0";

    function BF(FF) {
      var LF;
      return null !== (LF = FF.hyperPack) && void 0 !== LF ? LF : null
    }

    function oF(FF, LF) {
      return "gloves" === LF ? {
        pack: BF(FF),
        cut: !1
      } : "boots" === LF && null !== FF.restPack ? {
        pack: FF.restPack,
        cut: !1
      } : {
        pack: FF.topPack,
        cut: "boots" === LF
      }
    }

    function sF(FF, LF) {
      return null === oF(FF, LF).pack
    }

    function SF(FF, LF) {
      var yF, EF;
      if ("gloves" === LF) {
        var VF, UF;
        const LF = BF(FF);
        return null !== (VF = null === LF ? null : null === (UF = (0, uF.k)(LF)) || void 0 === UF ? void 0 : UF.cosmetics) && void 0 !== VF ? VF : {
          hands: zF
        }
      }
      const {
        pack: ZF,
        cut: pF
      } = oF(FF, LF), HF = null !== (yF = null === ZF ? null : null === (EF = (0, uF.k)(ZF)) || void 0 === EF ? void 0 : EF.cosmetics) && void 0 !== yF ? yF : wF.b[hF].cosmetics;
      return pF ? {
        shoes: HF.shoes
      } : HF
    }

    function lF(FF) {
      var LF;
      let {
        prizes: yF,
        piece: EF,
        className: UF,
        onOpen: pF
      } = FF;
      const {
        t: uF
      } = (0, ZF.H)(), {
        pack: HF,
        cut: NF
      } = oF(yF, EF), rF = "gloves" === EF ? function(FF) {
        var LF, yF;
        const EF = BF(FF);
        return null !== (LF = null !== (yF = null === EF ? null : (0, RF.c)(EF)) && void 0 !== yF ? yF : (0, RF.d)("hands", zF)) && void 0 !== LF ? LF : (0, tF.h)(hF)
      }(yF) : null !== (LF = null === HF ? null : (0, RF.c)(HF)) && void 0 !== LF ? LF : (0, tF.h)(hF), AF = VF()("TeamRaceArt", UF, {
        TeamRaceArtFeet: NF
      }), JF = (0, nF.jsx)("img", {
        src: rF,
        alt: "",
        draggable: !1
      });
      return void 0 === pF ? (0, nF.jsx)("div", {
        className: AF,
        children: JF
      }) : (0, nF.jsxs)("button", {
        type: "button",
        className: VF()(AF, "TeamRaceArtButton"),
        "aria-label": uF("teamRace:seePrize"),
        onClick: pF,
        children: [JF, (0, nF.jsx)(CF.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function OF(FF, LF) {
      const {
        topPack: yF,
        restPack: EF
      } = FF, VF = BF(FF);
      return (0, UF.useMemo)((() => ({
        cosmetics: SF({
          topPack: yF,
          restPack: EF,
          hyperPack: VF
        }, LF),
        emote: null
      })), [yF, EF, VF, LF])
    }

    function jF(FF) {
      let {
        prizes: LF,
        piece: yF,
        name: EF
      } = FF;
      const VF = OF(LF, yF);
      return (0, nF.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": EF,
        children: (0, nF.jsx)(fF.e, {
          outfit: VF,
          fallback: (0, nF.jsx)(lF, {
            prizes: LF,
            piece: yF,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function YF(FF, LF) {
      return "gloves" === LF || "boots" === LF && (null !== FF.restPack || null === FF.topPack)
    }

    function xF(FF) {
      let {
        prizes: LF,
        piece: yF,
        reveal: EF = !1,
        onOpen: pF,
        name: uF = "",
        children: HF
      } = FF;
      const {
        t: NF
      } = (0, ZF.H)(), rF = (0, UF.useRef)(null);
      return (0, kF.e)(rF), (0, nF.jsxs)("div", {
        className: VF()("TeamRaceHero", {
          TeamRaceHeroReveal: EF
        }),
        children: [(0, nF.jsx)("div", {
          ref: rF,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), EF && (0, nF.jsx)(TF, {}), EF && YF(LF, yF) ? (0, nF.jsx)(jF, {
          prizes: LF,
          piece: yF,
          name: uF
        }) : (0, nF.jsx)(lF, {
          prizes: LF,
          piece: yF,
          className: "TeamRaceHeroArt",
          onOpen: pF
        }), sF(LF, yF) && (0, nF.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: NF("teamRace:artComingSoon")
        }), void 0 !== HF && (0, nF.jsx)("div", {
          className: "TeamRaceHeroText",
          children: HF
        })]
      })
    }

    function TF() {
      return (0, nF.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((FF, LF) => (0, nF.jsx)("span", {
          style: {
            transform: `rotate(${45*LF}deg)`
          }
        }, LF)))
      })
    }

    function iF(FF) {
      let {
        team: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return (0, nF.jsxs)("span", {
        className: VF()("TeamRaceBadge", DF(LF)),
        children: [(0, nF.jsx)(CF.b, {
          name: "award"
        }), yF("teamRace:profileBadge")]
      })
    }

    function dF(FF, LF) {
      return "rest" !== FF && (0, aF.n)(LF) ? "skin" : "boots"
    }

    function FL(FF, LF, yF) {
      return "gloves" === yF ? function(FF, LF) {
        return null === LF ? FF("teamRace:skinGloves") : (0, gF.i)(LF)
      }(FF, BF(LF)) : "boots" === yF ? function(FF, LF) {
        return null === LF ? FF("teamRace:skinBoots") : (0, gF.i)(LF)
      }(FF, LF.restPack) : function(FF, LF) {
        return null === LF ? FF("teamRace:fullSkin") : (0, gF.i)(LF)
      }(FF, LF.topPack)
    }
    const LL = "\0";

    function yL(FF) {
      let {
        labelKey: LF,
        gems: yF,
        options: EF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), [UF, pF = ""] = VF(LF, {
        ...EF,
        gems: LL
      }).split(LL).map((FF => FF.replace(/^ | $/g, "\xa0")));
      return (0, nF.jsxs)(nF.Fragment, {
        children: [UF, void 0 === yF ? (0, nF.jsx)(qF.n, {}) : (0, nF.jsx)(qF.j, {
          amount: yF
        }), pF]
      })
    }

    function EL(FF, LF) {
      return null !== LF && LF <= FF.topPlaces ? "top" : null !== LF && LF <= FF.prizePlaces ? "skin" : "rest"
    }

    function VL(FF) {
      var LF, yF;
      let {
        race: EF,
        team: VF,
        openPrize: UF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)(), uF = EF.prizes[VF], HF = IF(pF, VF), NF = null === EF.result && EF.own.team === VF && EF.own.superGems > 0 ? dF(EL(EF, EF.own.place), uF) : null, rF = (0, aF.n)(uF), AF = rF ? [{
        piece: "skin",
        title: pF("teamRace:topPlayers", {
          places: EF.prizePlaces
        })
      }, {
        piece: "boots",
        title: pF("teamRace:everyoneElse", {
          places: EF.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: pF("teamRace:everyoneOnTeam", {
          places: EF.prizePlaces
        })
      }];
      return null !== (null !== (LF = EF.hyperBonus) && void 0 !== LF ? LF : null) && null !== (null !== (yF = uF.hyperPack) && void 0 !== yF ? yF : null) && AF.push({
        piece: "gloves",
        title: rF ? pF("teamRace:hyperRest") : pF("teamRace:hyperRestNoSkin", {
          places: EF.prizePlaces
        })
      }), (0, nF.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, nF.jsx)(xF, {
          prizes: uF,
          piece: rF ? "skin" : "boots",
          onOpen: () => {
            UF(rF ? "skin" : "boots")
          },
          children: (0, nF.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, nF.jsx)(PF.d, {
              team: VF
            }), " ", pF("teamRace:ifTeamWins", {
              team: HF
            })]
          })
        }), (0, nF.jsx)("div", {
          className: "TeamRaceTiers",
          children: AF.map((FF => {
            let {
              piece: LF,
              title: yF
            } = FF;
            return (0, nF.jsx)(UL, {
              prizes: uF,
              piece: LF,
              title: yF,
              own: NF === LF,
              onOpen: UF
            }, LF)
          }))
        })]
      })
    }

    function UL(FF) {
      let {
        prizes: LF,
        piece: yF,
        title: EF,
        own: UF = !1,
        className: pF,
        onOpen: uF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)(), NF = FL(HF, LF, yF);
      return (0, nF.jsxs)("button", {
        type: "button",
        className: VF()("TeamRaceTier", `TeamRaceTier-${yF}`, pF, {
          TeamRaceTierOwn: UF
        }),
        "aria-label": `${EF}: ${NF}. ${HF("teamRace:seePrize")}`,
        onClick: () => {
          uF(yF)
        },
        children: [(0, nF.jsx)(lF, {
          prizes: LF,
          piece: yF
        }), (0, nF.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, nF.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: EF
          }), (0, nF.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: NF
          })]
        }), (0, nF.jsx)(CF.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), UF && (0, nF.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: HF("teamRace:you")
        })]
      })
    }

    function ZL(FF) {
      var LF;
      let {
        race: yF,
        close: EF
      } = FF;
      (0, bF.usePurchasesAllowed)(), (0, QF.j)();
      const VF = null !== (LF = yF.hyperBonus) && void 0 !== LF ? LF : null;
      return null === VF || Date.now() >= yF.endsAtMs ? null : VF.subscribed ? (0, nF.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, nF.jsx)(yL, {
          labelKey: "teamRace:hyperYours",
          gems: VF.dailySuperGems
        })
      }) : (0, vF.k)() && (0, bF.subscriptionsSold)() ? (0, nF.jsx)(MF.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          EF(), (0, vF.s)(void 0, "teamRaceHyperRank")
        },
        children: (0, nF.jsx)(yL, {
          labelKey: "teamRace:hyperAdds",
          gems: VF.dailySuperGems
        })
      }) : null
    }

    function pL(FF) {
      let {
        prizes: LF,
        openPrize: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)();
      return (0, nF.jsx)(UL, {
        prizes: LF,
        piece: "gloves",
        title: EF("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: yF
      })
    }
    var uL = yF(1945),
      HL = yF(4887),
      NL = yF(5022);

    function rL(FF) {
      let {
        race: LF,
        team: yF,
        piece: EF,
        back: UF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)(), uF = LF.prizes[yF], HF = IF(pF, yF), NF = OF(uF, EF), rF = (0, aF.n)(uF), AF = EF === (rF ? "skin" : "boots");
      return (0, nF.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, nF.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: FL(pF, uF, EF)
        }), (0, nF.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, nF.jsx)(fF.e, {
            outfit: NF
          }), sF(uF, EF) && (0, nF.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: pF("teamRace:artComingSoon")
          })]
        }), null === LF.result && (0, nF.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === EF && pF(rF ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: HF
          }), "boots" === EF && (0, nF.jsx)("span", {
            children: pF("teamRace:bootsLosingTop", {
              team: HF,
              places: LF.prizePlaces
            })
          }), "skin" === EF && pF("teamRace:skinGoesTo", {
            team: HF,
            places: LF.prizePlaces
          }), "gloves" === EF && pF("teamRace:glovesGoTo", {
            team: HF,
            places: LF.prizePlaces
          }), AF && (0, nF.jsxs)("span", {
            className: VF()("TeamRacePrizeDetailBadge", DF(yF)),
            children: [(0, nF.jsx)(CF.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, nF.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, nF.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: pF("teamRace:profileBadge")
              }), pF("teamRace:badgeGoesTo", {
                team: HF,
                places: LF.topPlaces
              })]
            })]
          })]
        }), (0, nF.jsx)(GF.R, {
          className: "TeamRaceAction",
          onClick: UF,
          children: pF("teamRace:back")
        })]
      })
    }

    function AL(FF, LF) {
      const [yF, EF] = (0, UF.useState)(null);
      return [null === yF ? null : (0, nF.jsx)(rL, {
        race: FF,
        team: yF.team,
        piece: yF.piece,
        back: () => {
          EF(null)
        }
      }), function(FF) {
        EF({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LF,
          piece: FF
        })
      }]
    }

    function CL(FF) {
      let {
        race: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), {
        team: EF,
        place: VF,
        prizeCutoff: UF,
        superGems: pF
      } = LF.own, uF = IF(yF, EF);
      if (null !== LF.result) return null;
      if (pF > 0 && "rest" !== EL(LF, VF) || null === UF) return null;
      const HF = Math.max(UF - pF + 1, 1);
      return (0, nF.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, nF.jsx)(yL, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: HF,
          options: {
            team: uF,
            places: LF.prizePlaces
          }
        })
      })
    }
    const JL = -1,
      GL = ["gold", "silver", "bronze"];

    function eL(FF) {
      let {
        race: LF,
        team: yF,
        row: EF,
        rowKey: UF,
        open: pF,
        toggle: uF,
        openPrize: HF,
        rowRef: NF
      } = FF;
      const {
        t: rF
      } = (0, ZF.H)(), {
        place: AF,
        superGems: JF,
        isOwn: GF,
        player: eF
      } = EF, bF = EL(LF, AF), vF = null !== AF && AF <= GL.length ? GL[AF - 1] : null, QF = null === LF.result, MF = LF.prizes[yF], wF = dF(bF, MF), aF = IF(rF, yF), RF = VF()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: GF,
        SeasonGiftingOwnRow: null === eF
      }), gF = (0, nF.jsxs)(nF.Fragment, {
        children: [(0, nF.jsx)("span", {
          className: VF()("SeasonGiftingRank", {
            TeamRaceMedal: null !== vF
          }, null !== vF && `TeamRaceMedal-${vF}`),
          children: null === AF ? "-" : AF.toLocaleString()
        }), null === eF ? (0, nF.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: rF("teamRace:you")
        }) : (0, nF.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, nF.jsx)(HL.i, {
            playerSocialPreview: {
              ...eF,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !QF
          })
        }), (0, nF.jsx)(qF.j, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: JF
        })]
      });
      return (0, nF.jsxs)("li", {
        ref: NF,
        className: VF()("TeamRaceRow", {
          TeamRaceRowOpen: pF,
          TeamRaceRowBadgePlace: "top" === bF,
          TeamRaceRowLastBadgePlace: AF === LF.topPlaces
        }),
        children: [QF ? (0, nF.jsx)("button", {
          type: "button",
          className: VF()(RF, "TeamRaceRowButton"),
          "aria-expanded": pF,
          onClick: () => {
            uF(UF)
          },
          children: gF
        }) : (0, nF.jsx)("div", {
          className: RF,
          children: gF
        }), QF && pF && (0, nF.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, nF.jsx)(lF, {
            prizes: MF,
            piece: wF,
            onOpen: () => {
              HF(wF, yF)
            }
          }), (0, nF.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, nF.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: FL(rF, MF, wF)
            }), "top" === bF && (0, nF.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, nF.jsx)(CF.b, {
                name: "award"
              }), " ", rF("teamRace:profileBadge")]
            }), (0, nF.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === bF && rF("teamRace:bootsGoTo", {
                team: aF
              }), "rest" !== bF && "skin" === wF && rF("teamRace:skinGoesTo", {
                team: aF,
                places: LF.prizePlaces
              }), "rest" !== bF && "boots" === wF && rF("teamRace:bootsEitherWay", {
                team: aF,
                places: LF.prizePlaces
              })]
            }), "rest" !== bF && "skin" === wF && (0, nF.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: rF("teamRace:bootsInsteadIfLoses", {
                team: aF,
                places: LF.prizePlaces,
                prize: FL(rF, MF, "boots")
              })
            }), "top" === bF && (0, nF.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: rF("teamRace:badgeEitherWay", {
                team: aF,
                places: LF.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function bL(FF) {
      let {
        race: LF,
        teamState: yF,
        share: EF,
        lists: pF,
        shown: uF,
        openPrize: HF,
        openKey: NF,
        setOpenKey: rF,
        scrollMemory: AF
      } = FF;
      const {
        t: CF
      } = (0, ZF.H)(), {
        team: JF,
        top: GF
      } = yF, eF = FF => {
        rF(JF, NF === FF ? null : FF)
      }, bF = "loaded" === pF, vF = bF && GF.some((FF => FF.isOwn)), QF = bF && LF.own.team === JF && !vF && LF.own.superGems > 0, MF = (0, UF.useRef)(null), wF = (0, UF.useRef)(null), aF = (0, UF.useRef)(!1);
      return (0, UF.useEffect)((() => {
        const FF = MF.current,
          LF = wF.current;
        if (aF.current || null === FF || 0 === FF.clientHeight) return;
        const yF = AF[JF];
        null !== yF ? (FF.scrollTop = yF, aF.current = !0) : null !== LF && (FF.scrollTop = LF.offsetTop - FF.offsetTop - FF.clientHeight / 2, aF.current = !0)
      }), [vF, uF, bF, AF, JF]), (0, nF.jsxs)("section", {
        className: VF()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", DF(JF)),
        children: [(0, nF.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, nF.jsx)(WF, {
            team: JF
          }), (0, nF.jsx)("span", {
            className: "TeamRaceListShare",
            children: CF("teamRace:share", {
              share: EF
            })
          })]
        }), !bF && (0, nF.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === pF ? CF("teamRace:leaderboardError") : (0, nF.jsx)(uL.c, {})
        }), bF && 0 === GF.length && !QF && (0, nF.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: CF("teamRace:noScoreYet")
        }), bF && GF.length > 0 && (0, nF.jsx)("ol", {
          ref: MF,
          className: "SeasonGiftingRows",
          onScroll: FF => {
            AF[JF] = FF.currentTarget.scrollTop
          },
          children: GF.map((FF => (0, nF.jsx)(eL, {
            race: LF,
            team: JF,
            row: {
              place: FF.place,
              superGems: FF.superGems,
              isOwn: FF.isOwn,
              player: FF.player
            },
            rowKey: FF.place,
            open: NF === FF.place,
            toggle: eF,
            openPrize: HF,
            rowRef: FF.isOwn ? wF : void 0
          }, FF.place)))
        }), QF && (0, nF.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, nF.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, nF.jsx)(eL, {
              race: LF,
              team: JF,
              row: {
                place: LF.own.place,
                superGems: LF.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: JL,
              open: NF === JL,
              toggle: eF,
              openPrize: HF
            })
          }), (0, nF.jsx)(CL, {
            race: LF
          })]
        })]
      })
    }

    function vL(FF) {
      let {
        race: LF,
        lists: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)(), [pF, uF] = (0, UF.useState)(LF.own.team), [HF, NF] = AL(LF, LF.own.team), [rF, AF] = (0, UF.useState)({
        sun: null,
        moon: null
      }), CF = (FF, LF) => {
        AF((yF => ({
          ...yF,
          [FF]: LF
        })))
      }, JF = (0, UF.useRef)({
        sun: null,
        moon: null
      }), GF = KF(LF);
      return null !== HF ? HF : (0, nF.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, nF.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, nF.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: EF("teamRace:leaderboard")
          }), null === LF.result && (0, nF.jsx)(mF, {
            race: LF
          })]
        }), (0, nF.jsx)(NL.b, {
          className: "TeamRaceTabs",
          ariaLabel: EF("teamRace:teamTabs"),
          value: pF,
          onChange: uF,
          options: LF.teams.map(((FF, LF) => {
            let {
              team: yF
            } = FF;
            return {
              value: yF,
              label: (0, nF.jsxs)(nF.Fragment, {
                children: [(0, nF.jsx)(WF, {
                  team: yF
                }), " ", EF("teamRace:share", {
                  share: GF[LF]
                })]
              })
            }
          }))
        }), (0, nF.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: LF.teams.map(((FF, EF) => (0, nF.jsx)("div", {
            className: VF()("TeamRaceListSlot", {
              TeamRaceListShown: FF.team === pF
            }),
            children: (0, nF.jsx)(bL, {
              race: LF,
              teamState: FF,
              share: GF[EF],
              lists: yF,
              shown: FF.team === pF,
              openPrize: NF,
              openKey: rF[FF.team],
              setOpenKey: CF,
              scrollMemory: JF.current
            })
          }, FF.team)))
        })]
      })
    }
    var QL = yF(7135),
      ML = yF(7137);

    function wL(FF) {
      (0, UF.useEffect)((() => {
        FF && HF.soundManager.play("exp_levelup", .6)
      }), [FF])
    }

    function aL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      pF.NotificationProvider.showCustomPopup({
        body: FF,
        middleScreenPopupClassName: VF()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: LF
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function RL(FF, LF) {
      null !== FF.result ? ((0, QL.f)("result", FF.raceId, LF), qL(FF, FF.result, !0)) : (0, QL.e)("intro", FF.raceId, LF) ? gL(FF) : ((0, QL.f)("intro", FF.raceId, LF), aL((LF => (0, nF.jsx)(tL, {
        race: FF,
        close: LF
      }))))
    }

    function qL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      aL((EF => (0, nF.jsx)(IL, {
        race: FF,
        result: LF,
        close: EF,
        sting: yF
      })))
    }

    function gL(FF) {
      aL((LF => (0, nF.jsx)(PL, {
        opened: FF,
        close: LF
      })))
    }

    function fL(FF) {
      let {
        opened: LF
      } = FF;
      const yF = (0, ML.c)(!0, !0),
        EF = "loaded" === yF.status && yF.race.raceId === LF.raceId;
      return (0, nF.jsx)(vL, {
        race: EF ? yF.race : LF,
        lists: EF ? "loaded" : "loading" === yF.status ? "loading" : "error"
      })
    }

    function tL(FF) {
      let {
        race: LF,
        close: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: UF
      } = (0, ZF.H)(), pF = LF.own.team, uF = IF(EF, pF), [HF, NF] = AL(LF, pF);
      if (wL(!0), null !== HF) return HF;
      const rF = FF => (0, ZF.f)(UF.code, "teamRace:dates", FF, {
        day: "numeric",
        month: "short"
      });
      return (0, nF.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, nF.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: EF("teamRace:dates", {
            from: rF(LF.startsAtMs),
            to: rF(LF.endsAtMs)
          })
        }), (0, nF.jsxs)("div", {
          className: VF()("TeamRaceReveal", DF(pF)),
          children: [(0, nF.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, nF.jsx)(TF, {}), (0, nF.jsx)(PF.d, {
              team: pF,
              large: !0
            })]
          }), (0, nF.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: EF("teamRace:yourTeam", {
              team: uF
            })
          })]
        }), (0, nF.jsx)(cF, {
          race: LF
        }), (0, nF.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, nF.jsx)(yL, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, nF.jsx)("div", {
          className: "TeamRaceLine",
          children: EF("teamRace:howItScores", {
            team: uF
          })
        }), (0, nF.jsx)(VL, {
          race: LF,
          team: pF,
          openPrize: NF
        }), (0, nF.jsx)(GF.i, {
          className: "TeamRaceAction",
          onClick: () => {
            yF(), gL(LF)
          },
          children: EF("teamRace:letsGo")
        })]
      })
    }

    function XL(FF) {
      let {
        race: LF,
        close: yF,
        from: EF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)();
      return (0, nF.jsxs)(GF.R, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: EF
        },
        onClick: () => {
          yF(),
            function(FF) {
              aL((() => (0, nF.jsx)(fL, {
                opened: FF
              })), !0)
            }(LF)
        },
        children: [(0, nF.jsx)(CF.b, {
          name: "ranking-star"
        }), " ", VF("teamRace:leaderboard")]
      })
    }

    function kL(FF) {
      let {
        race: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)(), {
        team: UF,
        superGems: pF,
        place: uF
      } = LF.own, HF = IF(EF, UF);
      return (0, nF.jsxs)("div", {
        className: VF()("TeamRaceYou SmallTextBold", DF(UF)),
        children: [(0, nF.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, nF.jsx)(PF.d, {
            team: UF
          }), 0 === pF && EF("teamRace:yourTeam", {
            team: HF
          }), pF > 0 && (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)(yL, {
              labelKey: "teamRace:yourScore",
              gems: pF
            }), null !== uF && (0, nF.jsx)("span", {
              className: "TeamRacePlace",
              children: EF("teamRace:placeOnTeam", {
                place: uF.toLocaleString(),
                team: HF
              })
            })]
          })]
        }), (0, nF.jsx)(XL, {
          race: LF,
          close: yF,
          from: "panel"
        }), (0, nF.jsx)(CL, {
          race: LF
        })]
      })
    }

    function PL(FF) {
      let {
        opened: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)(), VF = function(FF) {
        const LF = (0, ML.c)(!0);
        return "loaded" === LF.status && LF.race.raceId === FF.raceId ? LF.race : FF
      }(LF), [UF, pF] = AL(VF, VF.own.team);
      return null !== UF ? UF : (0, nF.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, nF.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, nF.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: EF("teamRace:title")
          }), (0, nF.jsx)(mF, {
            race: VF
          })]
        }), (0, nF.jsx)(cF, {
          race: VF
        }), (0, nF.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, nF.jsx)(yL, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, nF.jsx)(kL, {
          race: VF,
          close: yF
        }), (0, nF.jsx)(VL, {
          race: VF,
          team: VF.own.team,
          openPrize: pF
        }), Date.now() < VF.endsAtMs && (0, nF.jsx)(GF.i, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            yF(), (0, JF.p)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: EF("teamRace:openStore")
        }), (0, nF.jsx)(ZL, {
          race: VF,
          close: yF
        })]
      })
    }

    function nL(FF) {
      let {
        race: LF,
        result: yF,
        className: EF
      } = FF;
      const {
        t: UF
      } = (0, ZF.H)(), {
        team: pF,
        superGems: uF,
        place: HF
      } = LF.own, NF = !(yF.winningTeam === pF ? "top" === yF.ownPrize || "skin" === yF.ownPrize : "rest" === yF.ownPrize) && null !== HF && HF <= LF.prizePlaces, rF = null !== HF && !NF;
      return (0, nF.jsxs)("span", {
        className: VF()("TeamRaceFinalScore", EF, DF(pF)),
        children: [(0, nF.jsx)(yL, {
          labelKey: "teamRace:yourScore",
          gems: uF
        }), rF && (0, nF.jsx)("span", {
          className: "TeamRacePlace",
          children: UF("teamRace:placeOnTeam", {
            place: HF.toLocaleString(),
            team: IF(UF, pF)
          })
        })]
      })
    }

    function IL(FF) {
      let {
        race: LF,
        result: yF,
        close: EF,
        sting: UF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)(), {
        winningTeam: HF,
        ownPrize: JF,
        restPrizeTo: bF
      } = yF, {
        team: vF,
        superGems: QF
      } = LF.own, MF = HF === vF, wF = LF.prizes[vF], aF = IF(pF, vF), RF = dF(null !== JF && void 0 !== JF ? JF : "skin", wF), qF = FL(pF, wF, RF), gF = null === JF ? null : "boots" === RF ? wF.restPack : wF.topPack, fF = MF && "rest" === JF && !0 === yF.ownHyperPiece, {
        userContext: tF
      } = (0, eF.e)(), [XF, kF] = AL(LF, vF);
      return wL(UF && null !== JF), null !== XF ? XF : (0, nF.jsxs)("div", {
        className: VF()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !MF
        }),
        children: [(0, nF.jsxs)("div", {
          className: VF()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", DF(HF)),
          children: [MF && (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)(CF.b, {
              name: "trophy"
            }), " ", pF("teamRace:won", {
              team: aF
            })]
          }), !MF && (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)(PF.d, {
              team: HF
            }), " ", pF("teamRace:otherTeamWon", {
              team: IF(pF, HF)
            })]
          })]
        }), null !== JF && (0, nF.jsxs)(xF, {
          prizes: wF,
          piece: RF,
          reveal: !0,
          name: qF,
          onOpen: () => {
            kF(RF)
          },
          children: [(0, nF.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: pF("teamRace:youGot")
          }), (0, nF.jsx)("div", {
            className: "TeamRaceHeroName",
            children: qF
          }), "top" === JF && (0, nF.jsx)(iF, {
            team: vF
          }), QF > 0 && (0, nF.jsx)(nL, {
            className: "TeamRaceHeroScore",
            race: LF,
            result: yF
          })]
        }), fF && (0, nF.jsx)(pL, {
          prizes: wF,
          openPrize: kF
        }), (0, nF.jsx)(cF, {
          race: LF
        }), MF && null === JF && (0, nF.jsx)("div", {
          className: "TeamRaceLine",
          children: pF("spentDuringRace" === bF ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: aF
          })
        }), !MF && (0, nF.jsx)("div", {
          className: "TeamRaceLine",
          children: pF("teamRace:lostThanks", {
            team: aF
          })
        }), !MF && null === JF && QF > 0 && (0, nF.jsx)(nL, {
          className: "TeamRaceLine",
          race: LF,
          result: yF
        }), !MF && null === JF && (0, nF.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: pF("teamRace:lostNoPrize")
        }), !MF && yF.ownBadge && (0, nF.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, nF.jsx)(iF, {
            team: vF
          }), pF("teamRace:lostBadge", {
            team: aF,
            places: LF.topPlaces
          })]
        }), (0, nF.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, nF.jsx)(XL, {
            race: LF,
            close: EF,
            from: "result"
          }), (0, nF.jsx)(GF.i, {
            className: "TeamRaceAction",
            analyticsClick: null !== gF ? {
              id: "team_race.wear_it",
              value: null !== JF && void 0 !== JF ? JF : void 0
            } : void 0,
            onClick: () => {
              var FF;
              (EF(), null !== gF) && (! function(FF, LF) {
                for (const UF of LF) null !== UF && FF.addOwnedCosmeticPack(UF);
                const yF = FF.getOwnedCosmeticPacks(),
                  EF = Object.assign({}, ...LF.map((FF => {
                    var LF, yF;
                    return null !== (LF = null === FF ? null : null === (yF = (0, uF.k)(FF)) || void 0 === yF ? void 0 : yF.cosmetics) && void 0 !== LF ? LF : {}
                  }))),
                  VF = (0, rF.w)(FF, EF, yF);
                VF.length > 0 && (0, NF.b)(FF, VF)
              }(tF, [gF, fF && null !== (FF = wF.hyperPack) && void 0 !== FF ? FF : null]), (0, AF.c)("packGranted"))
            },
            children: pF(null !== gF ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38972: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      soundManager: () => bF,
      soundVolumes: () => GF
    });
    var EF = yF(13462),
      VF = yF(7838),
      UF = yF(13456),
      ZF = yF(38974),
      pF = yF(39019),
      uF = yF(22),
      HF = yF(15),
      NF = yF(38979),
      rF = yF(38987),
      AF = yF(38995),
      CF = yF(39002),
      JF = yF(39011);
    const GF = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eF {
      constructor(FF, LF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new pF.e, this._volumeMultiplier.setMultiplierType("globalVolume", LF), this._howl = (0, ZF.countDecodesAs)(new VF.Howl({
          src: [...(0, EF.q)(FF).src],
          pool: 15
        }), "sound")
      }
      play() {
        const FF = this._howl.play(UF.c);
        (0, UF.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), FF);
        const LF = {
          stop: () => {
            var yF;
            return null === (yF = this.liveHowl()) || void 0 === yF || yF.stop(FF), LF
          },
          fade: (yF, EF, VF) => {
            var UF;
            return null === (UF = this.liveHowl()) || void 0 === UF || UF.fade(yF, EF, VF, FF), LF
          },
          rate: yF => {
            var EF;
            return null === (EF = this.liveHowl()) || void 0 === EF || EF.rate(yF, FF), LF
          },
          setRelativeVolume: yF => {
            if (yF > 1) throw new Error("Volume should be <= 1");
            const EF = HF.b.get("soundOnFromAd") ? yF : 0,
              VF = this.liveHowl();
            return VF && (0, UF.d)(VF, Math.min(1, EF * this._volumeMultiplier.getTotalMultipliedVal()), FF), LF
          }
        };
        return LF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, UF.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
    }
    const bF = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, uF.j.subscribe("appManagerUpdated|soundVolume", (FF => {
          for (const LF of Object.values(this.stereoSounds)) LF.setGlobalVolume(FF)
        }))
      }
      play(FF, LF) {
        const yF = this.loadSound(this.stereoSounds, FF).play();
        return yF.setRelativeVolume(LF), yF
      }
      preload(FF) {
        const LF = (0, EF.j)(FF) ? [FF] : (0, EF.u)(FF);
        if (0 === LF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const yF of LF) this.loadSound(this.stereoSounds, yF)
      }
      preloadAtIdle(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.g;
        const yF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const VF of yF) this.idlePreloads.add(VF);
        const EF = this.idlePreloadGeneration;
        (0, rF.d)(yF, {
          ...LF,
          hL: () => EF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (LF) {
              return Promise.reject(LF)
            }
          }
        })
      }
      loadSound(FF, LF) {
        const yF = FF[LF];
        if (yF) return yF;
        const VF = this.makeSound(FF, LF);
        for (const ZF of null !== (UF = (0, EF.m)(LF)) && void 0 !== UF ? UF : []) {
          var UF;
          FF[ZF] || this.makeSound(FF, ZF)
        }
        return VF
      }
      makeSound(FF, LF) {
        (0, CF.e)(LF);
        const yF = new eF(LF, HF.b.get("soundVolume"));
        return FF[LF] = yF, yF
      }
      freeSoundsAfterGame() {
        (0, JF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [FF, LF] of Object.entries(this.stereoSounds)) !NF.d.has((0, EF.g)(FF)) && LF.loaded() && (LF.unloadOnceIdle(), delete this.stereoSounds[FF])
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);