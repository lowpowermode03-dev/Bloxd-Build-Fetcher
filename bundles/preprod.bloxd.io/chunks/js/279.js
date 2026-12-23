export const id = 279;
export const ids = [277, 279];
export const modules = {
  42040: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      openTeamRace: () => qG,
      showTeamRaceResult: () => AG
    });
    FV(4759), FV(39460), FV(39469);
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(1565),
      KV = FV(1863),
      yV = FV(5167),
      IV = FV(38965),
      dV = FV(38945),
      XV = FV(4634),
      MV = FV(4170),
      LV = FV(1897),
      jV = FV(3249),
      RV = FV(1979),
      eV = FV(1472),
      gV = (FV(5265), FV(2727)),
      YV = FV(3993),
      wV = FV(4955),
      oV = FV(2991),
      OV = FV(2099),
      tV = FV(5690),
      qV = FV(5029),
      AV = FV(4260),
      TV = FV(4052),
      cV = FV(39434),
      pV = FV(3258),
      aV = FV(4703),
      BV = FV(1990),
      mV = FV(7184),
      DV = FV(1444);

    function CV(VV, GV) {
      return VV(`teamRace:team_${GV}`)
    }

    function UV(VV) {
      return `TeamRaceTeam-${VV}`
    }

    function JV(VV) {
      let {
        team: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return (0, DV.jsxs)("span", {
        className: iV()("TeamRaceTeamName", UV(GV)),
        children: [(0, DV.jsx)(mV.e, {
          team: GV
        }), " ", CV(FV, GV)]
      })
    }

    function EV(VV) {
      const [GV, FV] = VV.teams, kV = GV.superGems + FV.superGems;
      if (kV <= 0 || GV.superGems === FV.superGems) return [50, 50];
      const iV = GV.superGems > FV.superGems,
        [lV, fV] = iV ? [GV.superGems, FV.superGems] : [FV.superGems, GV.superGems],
        KV = fV > 0 ? Math.min(Math.ceil(100 * lV / kV), 99) : 100;
      return iV ? [KV, 100 - KV] : [100 - KV, KV]
    }

    function uV(VV) {
      let {
        race: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)(), [kV, KV] = GV.teams, yV = EV(GV), IV = yV[0], [dV, XV] = (0, lV.useState)(50);
      return (0, lV.useEffect)((() => {
        const VV = requestAnimationFrame((() => {
          XV(IV)
        }));
        return () => {
          cancelAnimationFrame(VV)
        }
      }), [IV]), (0, DV.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, DV.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: GV.teams.map(((VV, kV) => {
            let {
              team: fV
            } = VV;
            return (0, DV.jsxs)(lV.Fragment, {
              children: [1 === kV && (0, DV.jsx)("div", {
                className: "TeamRaceVs",
                children: FV("teamRace:vs")
              }), (0, DV.jsxs)("div", {
                className: iV()("TeamRaceCrest", UV(fV), {
                  TeamRaceCrestOwn: fV === GV.own.team
                }),
                children: [(0, DV.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, DV.jsx)(mV.e, {
                    team: fV,
                    large: !0
                  })
                }), (0, DV.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, DV.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: CV(FV, fV)
                  }), (0, DV.jsx)("span", {
                    className: "TeamRaceShare",
                    children: FV("teamRace:share", {
                      share: yV[kV]
                    })
                  })]
                })]
              })]
            }, fV)
          }))
        }), (0, DV.jsxs)("div", {
          className: iV()("TeamRaceTugBar", UV(KV.team)),
          role: "img",
          "aria-label": FV("teamRace:sharesA11y", {
            first: CV(FV, kV.team),
            firstShare: yV[0],
            second: CV(FV, KV.team),
            secondShare: yV[1]
          }),
          children: [(0, DV.jsx)("div", {
            className: iV()("TeamRaceTugFill", UV(kV.team)),
            style: {
              transform: `scaleX(${dV/100})`
            }
          }), (0, DV.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${dV}%)`
            }
          })]
        })]
      })
    }

    function rV(VV) {
      let {
        race: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, fV.D)();
      if (Date.now() >= GV.endsAtMs) {
        const VV = (0, fV.i)(kV.code, "teamRace:raceOver", GV.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, DV.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: FV("teamRace:raceOver", {
            date: VV
          })
        })
      }
      return (0, DV.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, DV.jsx)(LV.e, {
          name: "hourglass"
        }), (0, DV.jsx)(aV.e, {
          toTime: GV.endsAtMs,
          short: !0
        })]
      })
    }
    const ZV = "nova",
      WV = "hands_0";

    function vV(VV) {
      var GV;
      return null !== (GV = VV.hyperPack) && void 0 !== GV ? GV : null
    }

    function SV(VV, GV) {
      return "gloves" === GV ? {
        pack: vV(VV),
        cut: !1
      } : "boots" === GV && null !== VV.restPack ? {
        pack: VV.restPack,
        cut: !1
      } : {
        pack: VV.topPack,
        cut: "boots" === GV
      }
    }

    function PV(VV, GV) {
      return null === SV(VV, GV).pack
    }

    function HV(VV, GV) {
      var FV, kV;
      if ("gloves" === GV) {
        var iV, lV;
        const GV = vV(VV);
        return null !== (iV = null === GV ? null : null === (lV = (0, yV.k)(GV)) || void 0 === lV ? void 0 : lV.cosmetics) && void 0 !== iV ? iV : {
          hands: WV
        }
      }
      const {
        pack: fV,
        cut: KV
      } = SV(VV, GV), IV = null !== (FV = null === fV ? null : null === (kV = (0, yV.k)(fV)) || void 0 === kV ? void 0 : kV.cosmetics) && void 0 !== FV ? FV : OV.b[ZV].cosmetics;
      return KV ? {
        shoes: IV.shoes
      } : IV
    }

    function nV(VV) {
      var GV;
      let {
        prizes: FV,
        piece: kV,
        className: lV,
        onOpen: KV
      } = VV;
      const {
        t: yV
      } = (0, fV.D)(), {
        pack: IV,
        cut: dV
      } = SV(FV, kV), XV = "gloves" === kV ? function(VV) {
        var GV, FV;
        const kV = vV(VV);
        return null !== (GV = null !== (FV = null === kV ? null : (0, qV.d)(kV)) && void 0 !== FV ? FV : (0, qV.g)("hands", WV)) && void 0 !== GV ? GV : (0, pV.i)(ZV)
      }(FV) : null !== (GV = null === IV ? null : (0, qV.d)(IV)) && void 0 !== GV ? GV : (0, pV.i)(ZV), MV = iV()("TeamRaceArt", lV, {
        TeamRaceArtFeet: dV
      }), jV = (0, DV.jsx)("img", {
        src: XV,
        alt: "",
        draggable: !1
      });
      return void 0 === KV ? (0, DV.jsx)("div", {
        className: MV,
        children: jV
      }) : (0, DV.jsxs)("button", {
        type: "button",
        className: iV()(MV, "TeamRaceArtButton"),
        "aria-label": yV("teamRace:seePrize"),
        onClick: KV,
        children: [jV, (0, DV.jsx)(LV.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function xV(VV, GV) {
      const {
        topPack: FV,
        restPack: kV
      } = VV, iV = vV(VV);
      return (0, lV.useMemo)((() => ({
        cosmetics: HV({
          topPack: FV,
          restPack: kV,
          hyperPack: iV
        }, GV),
        emote: null
      })), [FV, kV, iV, GV])
    }

    function sV(VV) {
      let {
        prizes: GV,
        piece: FV,
        name: kV
      } = VV;
      const iV = xV(GV, FV);
      return (0, DV.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": kV,
        children: (0, DV.jsx)(cV.b, {
          outfit: iV,
          fallback: (0, DV.jsx)(nV, {
            prizes: GV,
            piece: FV,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function NV(VV, GV) {
      return "gloves" === GV || "boots" === GV && (null !== VV.restPack || null === VV.topPack)
    }

    function zV(VV) {
      let {
        prizes: GV,
        piece: FV,
        reveal: kV = !1,
        onOpen: KV,
        name: yV = "",
        children: IV
      } = VV;
      const {
        t: dV
      } = (0, fV.D)(), XV = (0, lV.useRef)(null);
      return (0, BV.d)(XV), (0, DV.jsxs)("div", {
        className: iV()("TeamRaceHero", {
          TeamRaceHeroReveal: kV
        }),
        children: [(0, DV.jsx)("div", {
          ref: XV,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), kV && (0, DV.jsx)(bV, {}), kV && NV(GV, FV) ? (0, DV.jsx)(sV, {
          prizes: GV,
          piece: FV,
          name: yV
        }) : (0, DV.jsx)(nV, {
          prizes: GV,
          piece: FV,
          className: "TeamRaceHeroArt",
          onOpen: KV
        }), PV(GV, FV) && (0, DV.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: dV("teamRace:artComingSoon")
        }), void 0 !== IV && (0, DV.jsx)("div", {
          className: "TeamRaceHeroText",
          children: IV
        })]
      })
    }

    function bV() {
      return (0, DV.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((VV, GV) => (0, DV.jsx)("span", {
          style: {
            transform: `rotate(${45*GV}deg)`
          }
        }, GV)))
      })
    }

    function hV(VV) {
      let {
        team: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return (0, DV.jsxs)("span", {
        className: iV()("TeamRaceBadge", UV(GV)),
        children: [(0, DV.jsx)(LV.e, {
          name: "award"
        }), FV("teamRace:profileBadge")]
      })
    }

    function QV(VV, GV) {
      return "rest" !== VV && (0, tV.m)(GV) ? "skin" : "boots"
    }

    function VG(VV, GV, FV) {
      return "gloves" === FV ? function(VV, GV) {
        return null === GV ? VV("teamRace:skinGloves") : (0, TV.d)(GV)
      }(VV, vV(GV)) : "boots" === FV ? function(VV, GV) {
        return null === GV ? VV("teamRace:skinBoots") : (0, TV.d)(GV)
      }(VV, GV.restPack) : function(VV, GV) {
        return null === GV ? VV("teamRace:fullSkin") : (0, TV.d)(GV)
      }(VV, GV.topPack)
    }
    const GG = "\0";

    function FG(VV) {
      let {
        labelKey: GV,
        gems: FV,
        options: kV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), [lV, KV = ""] = iV(GV, {
        ...kV,
        gems: GG
      }).split(GG).map((VV => VV.replace(/^ | $/g, "\xa0")));
      return (0, DV.jsxs)(DV.Fragment, {
        children: [lV, void 0 === FV ? (0, DV.jsx)(AV.l, {}) : (0, DV.jsx)(AV.j, {
          amount: FV
        }), KV]
      })
    }

    function kG(VV, GV) {
      return null !== GV && GV <= VV.topPlaces ? "top" : null !== GV && GV <= VV.prizePlaces ? "skin" : "rest"
    }

    function iG(VV) {
      var GV, FV;
      let {
        race: kV,
        team: iV,
        openPrize: lV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)(), yV = kV.prizes[iV], IV = CV(KV, iV), dV = null === kV.result && kV.own.team === iV && kV.own.superGems > 0 ? QV(kG(kV, kV.own.place), yV) : null, XV = (0, tV.m)(yV), MV = XV ? [{
        piece: "skin",
        title: KV("teamRace:topPlayers", {
          places: kV.prizePlaces
        })
      }, {
        piece: "boots",
        title: KV("teamRace:everyoneElse", {
          places: kV.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: KV("teamRace:everyoneOnTeam", {
          places: kV.prizePlaces
        })
      }];
      return null !== (null !== (GV = kV.hyperBonus) && void 0 !== GV ? GV : null) && null !== (null !== (FV = yV.hyperPack) && void 0 !== FV ? FV : null) && MV.push({
        piece: "gloves",
        title: XV ? KV("teamRace:hyperRest") : KV("teamRace:hyperRestNoSkin", {
          places: kV.prizePlaces
        })
      }), (0, DV.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, DV.jsx)(zV, {
          prizes: yV,
          piece: XV ? "skin" : "boots",
          onOpen: () => {
            lV(XV ? "skin" : "boots")
          },
          children: (0, DV.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, DV.jsx)(mV.e, {
              team: iV
            }), " ", KV("teamRace:ifTeamWins", {
              team: IV
            })]
          })
        }), (0, DV.jsx)("div", {
          className: "TeamRaceTiers",
          children: MV.map((VV => {
            let {
              piece: GV,
              title: FV
            } = VV;
            return (0, DV.jsx)(lG, {
              prizes: yV,
              piece: GV,
              title: FV,
              own: dV === GV,
              onOpen: lV
            }, GV)
          }))
        })]
      })
    }

    function lG(VV) {
      let {
        prizes: GV,
        piece: FV,
        title: kV,
        own: lV = !1,
        className: KV,
        onOpen: yV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)(), dV = VG(IV, GV, FV);
      return (0, DV.jsxs)("button", {
        type: "button",
        className: iV()("TeamRaceTier", `TeamRaceTier-${FV}`, KV, {
          TeamRaceTierOwn: lV
        }),
        "aria-label": `${kV}: ${dV}. ${IV("teamRace:seePrize")}`,
        onClick: () => {
          yV(FV)
        },
        children: [(0, DV.jsx)(nV, {
          prizes: GV,
          piece: FV
        }), (0, DV.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, DV.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: kV
          }), (0, DV.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: dV
          })]
        }), (0, DV.jsx)(LV.e, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), lV && (0, DV.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: IV("teamRace:you")
        })]
      })
    }

    function fG(VV) {
      var GV;
      let {
        race: FV,
        close: kV
      } = VV;
      (0, gV.usePurchasesAllowed)(), (0, wV.d)();
      const iV = null !== (GV = FV.hyperBonus) && void 0 !== GV ? GV : null;
      return null === iV || Date.now() >= FV.endsAtMs ? null : iV.subscribed ? (0, DV.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, DV.jsx)(FG, {
          labelKey: "teamRace:hyperYours",
          gems: iV.dailySuperGems
        })
      }) : (0, YV.j)() && (0, gV.subscriptionsSold)() ? (0, DV.jsx)(oV.c, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          kV(), (0, YV.t)(void 0, "teamRaceHyperRank")
        },
        children: (0, DV.jsx)(FG, {
          labelKey: "teamRace:hyperAdds",
          gems: iV.dailySuperGems
        })
      }) : null
    }

    function KG(VV) {
      let {
        prizes: GV,
        openPrize: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)();
      return (0, DV.jsx)(lG, {
        prizes: GV,
        piece: "gloves",
        title: kV("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: FV
      })
    }
    var yG = FV(1988),
      IG = FV(4969),
      dG = FV(5086);

    function XG(VV) {
      let {
        race: GV,
        team: FV,
        piece: kV,
        back: lV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)(), yV = GV.prizes[FV], IV = CV(KV, FV), dV = xV(yV, kV), XV = (0, tV.m)(yV), MV = kV === (XV ? "skin" : "boots");
      return (0, DV.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, DV.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: VG(KV, yV, kV)
        }), (0, DV.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, DV.jsx)(cV.b, {
            outfit: dV
          }), PV(yV, kV) && (0, DV.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: KV("teamRace:artComingSoon")
          })]
        }), null === GV.result && (0, DV.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === kV && KV(XV ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: IV
          }), "boots" === kV && (0, DV.jsx)("span", {
            children: KV("teamRace:bootsLosingTop", {
              team: IV,
              places: GV.prizePlaces
            })
          }), "skin" === kV && KV("teamRace:skinGoesTo", {
            team: IV,
            places: GV.prizePlaces
          }), "gloves" === kV && KV("teamRace:glovesGoTo", {
            team: IV,
            places: GV.prizePlaces
          }), MV && (0, DV.jsxs)("span", {
            className: iV()("TeamRacePrizeDetailBadge", UV(FV)),
            children: [(0, DV.jsx)(LV.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, DV.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, DV.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: KV("teamRace:profileBadge")
              }), KV("teamRace:badgeGoesTo", {
                team: IV,
                places: GV.topPlaces
              })]
            })]
          })]
        }), (0, DV.jsx)(RV.W, {
          className: "TeamRaceAction",
          onClick: lV,
          children: KV("teamRace:back")
        })]
      })
    }

    function MG(VV, GV) {
      const [FV, kV] = (0, lV.useState)(null);
      return [null === FV ? null : (0, DV.jsx)(XG, {
        race: VV,
        team: FV.team,
        piece: FV.piece,
        back: () => {
          kV(null)
        }
      }), function(VV) {
        kV({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GV,
          piece: VV
        })
      }]
    }

    function LG(VV) {
      let {
        race: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)(), {
        team: kV,
        place: iV,
        prizeCutoff: lV,
        superGems: KV
      } = GV.own, yV = CV(FV, kV);
      if (null !== GV.result) return null;
      if (KV > 0 && "rest" !== kG(GV, iV) || null === lV) return null;
      const IV = Math.max(lV - KV + 1, 1);
      return (0, DV.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, DV.jsx)(FG, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: IV,
          options: {
            team: yV,
            places: GV.prizePlaces
          }
        })
      })
    }
    const jG = -1,
      RG = ["gold", "silver", "bronze"];

    function eG(VV) {
      let {
        race: GV,
        team: FV,
        row: kV,
        rowKey: lV,
        open: KV,
        toggle: yV,
        openPrize: IV,
        rowRef: dV
      } = VV;
      const {
        t: XV
      } = (0, fV.D)(), {
        place: MV,
        superGems: jV,
        isOwn: RV,
        player: eV
      } = kV, gV = kG(GV, MV), YV = null !== MV && MV <= RG.length ? RG[MV - 1] : null, wV = null === GV.result, oV = GV.prizes[FV], OV = QV(gV, oV), tV = CV(XV, FV), qV = iV()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: RV,
        SeasonGiftingOwnRow: null === eV
      }), TV = (0, DV.jsxs)(DV.Fragment, {
        children: [(0, DV.jsx)("span", {
          className: iV()("SeasonGiftingRank", {
            TeamRaceMedal: null !== YV
          }, null !== YV && `TeamRaceMedal-${YV}`),
          children: null === MV ? "-" : MV.toLocaleString()
        }), null === eV ? (0, DV.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: XV("teamRace:you")
        }) : (0, DV.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, DV.jsx)(IG.f, {
            playerSocialPreview: {
              ...eV,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !wV
          })
        }), (0, DV.jsx)(AV.j, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: jV
        })]
      });
      return (0, DV.jsxs)("li", {
        ref: dV,
        className: iV()("TeamRaceRow", {
          TeamRaceRowOpen: KV,
          TeamRaceRowBadgePlace: "top" === gV,
          TeamRaceRowLastBadgePlace: MV === GV.topPlaces
        }),
        children: [wV ? (0, DV.jsx)("button", {
          type: "button",
          className: iV()(qV, "TeamRaceRowButton"),
          "aria-expanded": KV,
          onClick: () => {
            yV(lV)
          },
          children: TV
        }) : (0, DV.jsx)("div", {
          className: qV,
          children: TV
        }), wV && KV && (0, DV.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, DV.jsx)(nV, {
            prizes: oV,
            piece: OV,
            onOpen: () => {
              IV(OV, FV)
            }
          }), (0, DV.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, DV.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: VG(XV, oV, OV)
            }), "top" === gV && (0, DV.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, DV.jsx)(LV.e, {
                name: "award"
              }), " ", XV("teamRace:profileBadge")]
            }), (0, DV.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === gV && XV("teamRace:bootsGoTo", {
                team: tV
              }), "rest" !== gV && "skin" === OV && XV("teamRace:skinGoesTo", {
                team: tV,
                places: GV.prizePlaces
              }), "rest" !== gV && "boots" === OV && XV("teamRace:bootsEitherWay", {
                team: tV,
                places: GV.prizePlaces
              })]
            }), "rest" !== gV && "skin" === OV && (0, DV.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: XV("teamRace:bootsInsteadIfLoses", {
                team: tV,
                places: GV.prizePlaces,
                prize: VG(XV, oV, "boots")
              })
            }), "top" === gV && (0, DV.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: XV("teamRace:badgeEitherWay", {
                team: tV,
                places: GV.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function gG(VV) {
      let {
        race: GV,
        teamState: FV,
        share: kV,
        lists: KV,
        shown: yV,
        openPrize: IV,
        openKey: dV,
        setOpenKey: XV,
        scrollMemory: MV
      } = VV;
      const {
        t: LV
      } = (0, fV.D)(), {
        team: jV,
        top: RV
      } = FV, eV = VV => {
        XV(jV, dV === VV ? null : VV)
      }, gV = "loaded" === KV, YV = gV && RV.some((VV => VV.isOwn)), wV = gV && GV.own.team === jV && !YV && GV.own.superGems > 0, oV = (0, lV.useRef)(null), OV = (0, lV.useRef)(null), tV = (0, lV.useRef)(!1);
      return (0, lV.useEffect)((() => {
        const VV = oV.current,
          GV = OV.current;
        if (tV.current || null === VV || 0 === VV.clientHeight) return;
        const FV = MV[jV];
        null !== FV ? (VV.scrollTop = FV, tV.current = !0) : null !== GV && (VV.scrollTop = GV.offsetTop - VV.offsetTop - VV.clientHeight / 2, tV.current = !0)
      }), [YV, yV, gV, MV, jV]), (0, DV.jsxs)("section", {
        className: iV()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", UV(jV)),
        children: [(0, DV.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, DV.jsx)(JV, {
            team: jV
          }), (0, DV.jsx)("span", {
            className: "TeamRaceListShare",
            children: LV("teamRace:share", {
              share: kV
            })
          })]
        }), !gV && (0, DV.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === KV ? LV("teamRace:leaderboardError") : (0, DV.jsx)(yG.c, {})
        }), gV && 0 === RV.length && !wV && (0, DV.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: LV("teamRace:noScoreYet")
        }), gV && RV.length > 0 && (0, DV.jsx)("ol", {
          ref: oV,
          className: "SeasonGiftingRows",
          onScroll: VV => {
            MV[jV] = VV.currentTarget.scrollTop
          },
          children: RV.map((VV => (0, DV.jsx)(eG, {
            race: GV,
            team: jV,
            row: {
              place: VV.place,
              superGems: VV.superGems,
              isOwn: VV.isOwn,
              player: VV.player
            },
            rowKey: VV.place,
            open: dV === VV.place,
            toggle: eV,
            openPrize: IV,
            rowRef: VV.isOwn ? OV : void 0
          }, VV.place)))
        }), wV && (0, DV.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, DV.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, DV.jsx)(eG, {
              race: GV,
              team: jV,
              row: {
                place: GV.own.place,
                superGems: GV.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: jG,
              open: dV === jG,
              toggle: eV,
              openPrize: IV
            })
          }), (0, DV.jsx)(LG, {
            race: GV
          })]
        })]
      })
    }

    function YG(VV) {
      let {
        race: GV,
        lists: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)(), [KV, yV] = (0, lV.useState)(GV.own.team), [IV, dV] = MG(GV, GV.own.team), [XV, MV] = (0, lV.useState)({
        sun: null,
        moon: null
      }), LV = (VV, GV) => {
        MV((FV => ({
          ...FV,
          [VV]: GV
        })))
      }, jV = (0, lV.useRef)({
        sun: null,
        moon: null
      }), RV = EV(GV);
      return null !== IV ? IV : (0, DV.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, DV.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, DV.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kV("teamRace:leaderboard")
          }), null === GV.result && (0, DV.jsx)(rV, {
            race: GV
          })]
        }), (0, DV.jsx)(dG.c, {
          className: "TeamRaceTabs",
          ariaLabel: kV("teamRace:teamTabs"),
          value: KV,
          onChange: yV,
          options: GV.teams.map(((VV, GV) => {
            let {
              team: FV
            } = VV;
            return {
              value: FV,
              label: (0, DV.jsxs)(DV.Fragment, {
                children: [(0, DV.jsx)(JV, {
                  team: FV
                }), " ", kV("teamRace:share", {
                  share: RV[GV]
                })]
              })
            }
          }))
        }), (0, DV.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: GV.teams.map(((VV, kV) => (0, DV.jsx)("div", {
            className: iV()("TeamRaceListSlot", {
              TeamRaceListShown: VV.team === KV
            }),
            children: (0, DV.jsx)(gG, {
              race: GV,
              teamState: VV,
              share: RV[kV],
              lists: FV,
              shown: VV.team === KV,
              openPrize: dV,
              openKey: XV[VV.team],
              setOpenKey: LV,
              scrollMemory: jV.current
            })
          }, VV.team)))
        })]
      })
    }
    var wG = FV(7193),
      oG = FV(7195);

    function OG(VV) {
      (0, lV.useEffect)((() => {
        VV && IV.soundManager.play("exp_levelup", .6)
      }), [VV])
    }

    function tG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      KV.NotificationProvider.showCustomPopup({
        body: VV,
        middleScreenPopupClassName: iV()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: GV
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function qG(VV, GV) {
      null !== VV.result ? ((0, wG.c)("result", VV.raceId, GV), AG(VV, VV.result, !0)) : (0, wG.b)("intro", VV.raceId, GV) ? TG(VV) : ((0, wG.c)("intro", VV.raceId, GV), tG((GV => (0, DV.jsx)(pG, {
        race: VV,
        close: GV
      }))))
    }

    function AG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      tG((kV => (0, DV.jsx)(CG, {
        race: VV,
        result: GV,
        close: kV,
        sting: FV
      })))
    }

    function TG(VV) {
      tG((GV => (0, DV.jsx)(mG, {
        opened: VV,
        close: GV
      })))
    }

    function cG(VV) {
      let {
        opened: GV
      } = VV;
      const FV = (0, oG.c)(!0, !0),
        kV = "loaded" === FV.status && FV.race.raceId === GV.raceId;
      return (0, DV.jsx)(YG, {
        race: kV ? FV.race : GV,
        lists: kV ? "loaded" : "loading" === FV.status ? "loading" : "error"
      })
    }

    function pG(VV) {
      let {
        race: GV,
        close: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: lV
      } = (0, fV.D)(), KV = GV.own.team, yV = CV(kV, KV), [IV, dV] = MG(GV, KV);
      if (OG(!0), null !== IV) return IV;
      const XV = VV => (0, fV.i)(lV.code, "teamRace:dates", VV, {
        day: "numeric",
        month: "short"
      });
      return (0, DV.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, DV.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: kV("teamRace:dates", {
            from: XV(GV.startsAtMs),
            to: XV(GV.endsAtMs)
          })
        }), (0, DV.jsxs)("div", {
          className: iV()("TeamRaceReveal", UV(KV)),
          children: [(0, DV.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, DV.jsx)(bV, {}), (0, DV.jsx)(mV.e, {
              team: KV,
              large: !0
            })]
          }), (0, DV.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: kV("teamRace:yourTeam", {
              team: yV
            })
          })]
        }), (0, DV.jsx)(uV, {
          race: GV
        }), (0, DV.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, DV.jsx)(FG, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, DV.jsx)("div", {
          className: "TeamRaceLine",
          children: kV("teamRace:howItScores", {
            team: yV
          })
        }), (0, DV.jsx)(iG, {
          race: GV,
          team: KV,
          openPrize: dV
        }), (0, DV.jsx)(RV.h, {
          className: "TeamRaceAction",
          onClick: () => {
            FV(), TG(GV)
          },
          children: kV("teamRace:letsGo")
        })]
      })
    }

    function aG(VV) {
      let {
        race: GV,
        close: FV,
        from: kV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)();
      return (0, DV.jsxs)(RV.W, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: kV
        },
        onClick: () => {
          FV(),
            function(VV) {
              tG((() => (0, DV.jsx)(cG, {
                opened: VV
              })), !0)
            }(GV)
        },
        children: [(0, DV.jsx)(LV.e, {
          name: "ranking-star"
        }), " ", iV("teamRace:leaderboard")]
      })
    }

    function BG(VV) {
      let {
        race: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)(), {
        team: lV,
        superGems: KV,
        place: yV
      } = GV.own, IV = CV(kV, lV);
      return (0, DV.jsxs)("div", {
        className: iV()("TeamRaceYou SmallTextBold", UV(lV)),
        children: [(0, DV.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, DV.jsx)(mV.e, {
            team: lV
          }), 0 === KV && kV("teamRace:yourTeam", {
            team: IV
          }), KV > 0 && (0, DV.jsxs)(DV.Fragment, {
            children: [(0, DV.jsx)(FG, {
              labelKey: "teamRace:yourScore",
              gems: KV
            }), null !== yV && (0, DV.jsx)("span", {
              className: "TeamRacePlace",
              children: kV("teamRace:placeOnTeam", {
                place: yV.toLocaleString(),
                team: IV
              })
            })]
          })]
        }), (0, DV.jsx)(aG, {
          race: GV,
          close: FV,
          from: "panel"
        }), (0, DV.jsx)(LG, {
          race: GV
        })]
      })
    }

    function mG(VV) {
      let {
        opened: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)(), iV = function(VV) {
        const GV = (0, oG.c)(!0);
        return "loaded" === GV.status && GV.race.raceId === VV.raceId ? GV.race : VV
      }(GV), [lV, KV] = MG(iV, iV.own.team);
      return null !== lV ? lV : (0, DV.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, DV.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, DV.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kV("teamRace:title")
          }), (0, DV.jsx)(rV, {
            race: iV
          })]
        }), (0, DV.jsx)(uV, {
          race: iV
        }), (0, DV.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, DV.jsx)(FG, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, DV.jsx)(BG, {
          race: iV,
          close: FV
        }), (0, DV.jsx)(iG, {
          race: iV,
          team: iV.own.team,
          openPrize: KV
        }), Date.now() < iV.endsAtMs && (0, DV.jsx)(RV.h, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            FV(), (0, jV.p)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: kV("teamRace:openStore")
        }), (0, DV.jsx)(fG, {
          race: iV,
          close: FV
        })]
      })
    }

    function DG(VV) {
      let {
        race: GV,
        result: FV,
        className: kV
      } = VV;
      const {
        t: lV
      } = (0, fV.D)(), {
        team: KV,
        superGems: yV,
        place: IV
      } = GV.own, dV = !(FV.winningTeam === KV ? "top" === FV.ownPrize || "skin" === FV.ownPrize : "rest" === FV.ownPrize) && null !== IV && IV <= GV.prizePlaces, XV = null !== IV && !dV;
      return (0, DV.jsxs)("span", {
        className: iV()("TeamRaceFinalScore", kV, UV(KV)),
        children: [(0, DV.jsx)(FG, {
          labelKey: "teamRace:yourScore",
          gems: yV
        }), XV && (0, DV.jsx)("span", {
          className: "TeamRacePlace",
          children: lV("teamRace:placeOnTeam", {
            place: IV.toLocaleString(),
            team: CV(lV, KV)
          })
        })]
      })
    }

    function CG(VV) {
      let {
        race: GV,
        result: FV,
        close: kV,
        sting: lV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)(), {
        winningTeam: IV,
        ownPrize: jV,
        restPrizeTo: gV
      } = FV, {
        team: YV,
        superGems: wV
      } = GV.own, oV = IV === YV, OV = GV.prizes[YV], tV = CV(KV, YV), qV = QV(null !== jV && void 0 !== jV ? jV : "skin", OV), AV = VG(KV, OV, qV), TV = null === jV ? null : "boots" === qV ? OV.restPack : OV.topPack, cV = oV && "rest" === jV && !0 === FV.ownHyperPiece, {
        userContext: pV
      } = (0, eV.e)(), [aV, BV] = MG(GV, YV);
      return OG(lV && null !== jV), null !== aV ? aV : (0, DV.jsxs)("div", {
        className: iV()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !oV
        }),
        children: [(0, DV.jsxs)("div", {
          className: iV()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", UV(IV)),
          children: [oV && (0, DV.jsxs)(DV.Fragment, {
            children: [(0, DV.jsx)(LV.e, {
              name: "trophy"
            }), " ", KV("teamRace:won", {
              team: tV
            })]
          }), !oV && (0, DV.jsxs)(DV.Fragment, {
            children: [(0, DV.jsx)(mV.e, {
              team: IV
            }), " ", KV("teamRace:otherTeamWon", {
              team: CV(KV, IV)
            })]
          })]
        }), null !== jV && (0, DV.jsxs)(zV, {
          prizes: OV,
          piece: qV,
          reveal: !0,
          name: AV,
          onOpen: () => {
            BV(qV)
          },
          children: [(0, DV.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: KV("teamRace:youGot")
          }), (0, DV.jsx)("div", {
            className: "TeamRaceHeroName",
            children: AV
          }), "top" === jV && (0, DV.jsx)(hV, {
            team: YV
          }), wV > 0 && (0, DV.jsx)(DG, {
            className: "TeamRaceHeroScore",
            race: GV,
            result: FV
          })]
        }), cV && (0, DV.jsx)(KG, {
          prizes: OV,
          openPrize: BV
        }), (0, DV.jsx)(uV, {
          race: GV
        }), oV && null === jV && (0, DV.jsx)("div", {
          className: "TeamRaceLine",
          children: KV("spentDuringRace" === gV ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: tV
          })
        }), !oV && (0, DV.jsx)("div", {
          className: "TeamRaceLine",
          children: KV("teamRace:lostThanks", {
            team: tV
          })
        }), !oV && null === jV && wV > 0 && (0, DV.jsx)(DG, {
          className: "TeamRaceLine",
          race: GV,
          result: FV
        }), !oV && null === jV && (0, DV.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: KV("teamRace:lostNoPrize")
        }), !oV && FV.ownBadge && (0, DV.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, DV.jsx)(hV, {
            team: YV
          }), KV("teamRace:lostBadge", {
            team: tV,
            places: GV.topPlaces
          })]
        }), (0, DV.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, DV.jsx)(aG, {
            race: GV,
            close: kV,
            from: "result"
          }), (0, DV.jsx)(RV.h, {
            className: "TeamRaceAction",
            analyticsClick: null !== TV ? {
              id: "team_race.wear_it",
              value: null !== jV && void 0 !== jV ? jV : void 0
            } : void 0,
            onClick: () => {
              var VV;
              (kV(), null !== TV) && (! function(VV, GV) {
                for (const lV of GV) null !== lV && VV.addOwnedCosmeticPack(lV);
                const FV = VV.getOwnedCosmeticPacks(),
                  kV = Object.assign({}, ...GV.map((VV => {
                    var GV, FV;
                    return null !== (GV = null === VV ? null : null === (FV = (0, yV.k)(VV)) || void 0 === FV ? void 0 : FV.cosmetics) && void 0 !== GV ? GV : {}
                  }))),
                  iV = (0, XV.t)(VV, kV, FV);
                iV.length > 0 && (0, dV.e)(VV, iV)
              }(pV, [TV, cV && null !== (VV = OV.hyperPack) && void 0 !== VV ? VV : null]), (0, MV.d)("packGranted"))
            },
            children: KV(null !== TV ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38965: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      soundManager: () => gV,
      soundVolumes: () => RV
    });
    var kV = FV(13507),
      iV = FV(7941),
      lV = FV(13505),
      fV = FV(38968),
      KV = FV(39006),
      yV = FV(27),
      IV = FV(21),
      dV = FV(38974),
      XV = FV(38976),
      MV = FV(38978),
      LV = FV(38986),
      jV = FV(39001);
    const RV = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eV {
      constructor(VV, GV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
          src: [...(0, kV.v)(VV).src],
          pool: 15
        }), "sound")
      }
      play() {
        const VV = this._howl.play(lV.d);
        (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
        const GV = {
          stop: () => {
            var FV;
            return null === (FV = this.liveHowl()) || void 0 === FV || FV.stop(VV), GV
          },
          fade: (FV, kV, iV) => {
            var lV;
            return null === (lV = this.liveHowl()) || void 0 === lV || lV.fade(FV, kV, iV, VV), GV
          },
          rate: FV => {
            var kV;
            return null === (kV = this.liveHowl()) || void 0 === kV || kV.rate(FV, VV), GV
          },
          setRelativeVolume: FV => {
            if (FV > 1) throw new Error("Volume should be <= 1");
            const kV = IV.e.get("soundOnFromAd") ? FV : 0,
              iV = this.liveHowl();
            return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
          }
        };
        return GV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
    }
    const gV = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
          for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
        }))
      }
      play(VV, GV) {
        const FV = this.loadSound(this.stereoSounds, VV).play();
        return FV.setRelativeVolume(GV), FV
      }
      preload(VV) {
        const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
        if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const FV of GV) this.loadSound(this.stereoSounds, FV)
      }
      preloadAtIdle(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
        const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const iV of FV) this.idlePreloads.add(iV);
        const kV = this.idlePreloadGeneration;
        (0, XV.b)(FV, {
          ...GV,
          uG: () => kV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (GV) {
              return Promise.reject(GV)
            }
          }
        })
      }
      loadSound(VV, GV) {
        const FV = VV[GV];
        if (FV) return FV;
        const iV = this.makeSound(VV, GV);
        for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
          var lV;
          VV[fV] || this.makeSound(VV, fV)
        }
        return iV
      }
      makeSound(VV, GV) {
        (0, LV.e)(GV);
        const FV = new eV(GV, IV.e.get("soundVolume"));
        return VV[GV] = FV, FV
      }
      freeSoundsAfterGame() {
        (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);