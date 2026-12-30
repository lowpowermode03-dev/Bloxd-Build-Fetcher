export const id = 286;
export const ids = [284, 286];
export const modules = {
  42912: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      openTeamRace: () => tE,
      showTeamRaceResult: () => KE
    });
    aD(5479), aD(40260), aD(40263);
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(1522),
      vD = aD(1870),
      nD = aD(5972),
      sD = aD(39774),
      ID = aD(39753),
      uD = aD(5362),
      yD = aD(4813),
      SD = aD(1911),
      CD = aD(4070),
      FD = aD(2012),
      jD = aD(1642),
      VD = aD(1454),
      eD = aD(5279),
      bD = aD(5288),
      WD = aD(5418),
      wD = aD(1435);

    function MD(DD) {
      return (0, eD.A)() >= DD.endsAtMs
    }

    function AD(DD) {
      let {
        race: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, TD.H)();
      if ((0, bD.j)(!0), MD(ED)) {
        const DD = (0, TD.d)(cD.code, "teamRace:raceOver", ED.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, wD.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: aD("teamRace:raceOver", {
            date: DD
          })
        })
      }
      return (0, wD.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, wD.jsx)(SD.e, {
          name: "hourglass"
        }), (0, wD.jsx)(WD.d, {
          toTime: ED.endsAtMs,
          short: !0,
          now: eD.A
        })]
      })
    }
    aD(6046);
    var PD = aD(2852),
      ND = aD(4737),
      GD = aD(5741),
      tD = aD(3132),
      KD = aD(2134),
      HD = aD(4928),
      QD = aD(5801),
      rD = aD(4904),
      qD = aD(4800),
      BD = aD(40235),
      JD = aD(4072),
      RD = aD(2032),
      XD = aD(7827);

    function oD(DD, ED) {
      return DD(`teamRace:team_${ED}`)
    }

    function LD(DD) {
      return `TeamRaceTeam-${DD}`
    }

    function xD(DD) {
      let {
        team: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)();
      return (0, wD.jsxs)("span", {
        className: mD()("TeamRaceTeamName", LD(ED)),
        children: [(0, wD.jsx)(XD.c, {
          team: ED
        }), " ", oD(aD, ED)]
      })
    }

    function iD(DD) {
      const [ED, aD] = DD.teams, cD = ED.superGems + aD.superGems;
      if (cD <= 0 || ED.superGems === aD.superGems) return [50, 50];
      const mD = ED.superGems > aD.superGems,
        [kD, TD] = mD ? [ED.superGems, aD.superGems] : [aD.superGems, ED.superGems],
        vD = TD > 0 ? Math.min(Math.ceil(100 * kD / cD), 99) : 100;
      return mD ? [vD, 100 - vD] : [100 - vD, vD]
    }

    function zD(DD) {
      let {
        race: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)(), [cD, vD] = ED.teams, nD = iD(ED), sD = nD[0], [ID, uD] = (0, kD.useState)(50);
      return (0, kD.useEffect)((() => {
        const DD = requestAnimationFrame((() => {
          uD(sD)
        }));
        return () => {
          cancelAnimationFrame(DD)
        }
      }), [sD]), (0, wD.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, wD.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: ED.teams.map(((DD, cD) => {
            let {
              team: TD
            } = DD;
            return (0, wD.jsxs)(kD.Fragment, {
              children: [1 === cD && (0, wD.jsx)("div", {
                className: "TeamRaceVs",
                children: aD("teamRace:vs")
              }), (0, wD.jsxs)("div", {
                className: mD()("TeamRaceCrest", LD(TD), {
                  TeamRaceCrestOwn: TD === ED.own.team
                }),
                children: [(0, wD.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, wD.jsx)(XD.c, {
                    team: TD,
                    large: !0
                  })
                }), (0, wD.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, wD.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: oD(aD, TD)
                  }), (0, wD.jsx)("span", {
                    className: "TeamRaceShare",
                    children: aD("teamRace:share", {
                      share: nD[cD]
                    })
                  })]
                })]
              })]
            }, TD)
          }))
        }), (0, wD.jsxs)("div", {
          className: mD()("TeamRaceTugBar", LD(vD.team)),
          role: "img",
          "aria-label": aD("teamRace:sharesA11y", {
            first: oD(aD, cD.team),
            firstShare: nD[0],
            second: oD(aD, vD.team),
            secondShare: nD[1]
          }),
          children: [(0, wD.jsx)("div", {
            className: mD()("TeamRaceTugFill", LD(cD.team)),
            style: {
              transform: `scaleX(${ID/100})`
            }
          }), (0, wD.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${ID}%)`
            }
          })]
        })]
      })
    }
    const fD = "nova",
      lD = "hands_0";

    function hD(DD) {
      var ED;
      return null !== (ED = DD.hyperPack) && void 0 !== ED ? ED : null
    }

    function YD(DD, ED) {
      return "gloves" === ED ? {
        pack: hD(DD),
        cut: !1
      } : "boots" === ED && null !== DD.restPack ? {
        pack: DD.restPack,
        cut: !1
      } : {
        pack: DD.topPack,
        cut: "boots" === ED
      }
    }

    function UD(DD, ED) {
      return null === YD(DD, ED).pack
    }

    function pD(DD, ED) {
      var aD, cD;
      if ("gloves" === ED) {
        var mD, kD;
        const ED = hD(DD);
        return null !== (mD = null === ED ? null : null === (kD = (0, nD.m)(ED)) || void 0 === kD ? void 0 : kD.cosmetics) && void 0 !== mD ? mD : {
          hands: lD
        }
      }
      const {
        pack: TD,
        cut: vD
      } = YD(DD, ED), sD = null !== (aD = null === TD ? null : null === (cD = (0, nD.m)(TD)) || void 0 === cD ? void 0 : cD.cosmetics) && void 0 !== aD ? aD : KD.d[fD].cosmetics;
      return vD ? {
        shoes: sD.shoes
      } : sD
    }

    function gD(DD) {
      var ED;
      let {
        prizes: aD,
        piece: cD,
        className: kD,
        onOpen: vD
      } = DD;
      const {
        t: nD
      } = (0, TD.H)(), {
        pack: sD,
        cut: ID
      } = YD(aD, cD), uD = "gloves" === cD ? function(DD) {
        var ED, aD;
        const cD = hD(DD);
        return null !== (ED = null !== (aD = null === cD ? null : (0, QD.e)(cD)) && void 0 !== aD ? aD : (0, QD.f)("hands", lD)) && void 0 !== ED ? ED : (0, JD.h)(fD)
      }(aD) : null !== (ED = null === sD ? null : (0, QD.e)(sD)) && void 0 !== ED ? ED : (0, JD.h)(fD), yD = mD()("TeamRaceArt", kD, {
        TeamRaceArtFeet: ID
      }), CD = (0, wD.jsx)("img", {
        src: uD,
        alt: "",
        draggable: !1
      });
      return void 0 === vD ? (0, wD.jsx)("div", {
        className: yD,
        children: CD
      }) : (0, wD.jsxs)("button", {
        type: "button",
        className: mD()(yD, "TeamRaceArtButton"),
        "aria-label": nD("teamRace:seePrize"),
        onClick: vD,
        children: [CD, (0, wD.jsx)(SD.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function ZD(DD, ED) {
      const {
        topPack: aD,
        restPack: cD
      } = DD, mD = hD(DD);
      return (0, kD.useMemo)((() => ({
        cosmetics: pD({
          topPack: aD,
          restPack: cD,
          hyperPack: mD
        }, ED),
        emote: null
      })), [aD, cD, mD, ED])
    }

    function OD(DD) {
      let {
        prizes: ED,
        piece: aD,
        name: cD
      } = DD;
      const mD = ZD(ED, aD);
      return (0, wD.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": cD,
        children: (0, wD.jsx)(BD.d, {
          outfit: mD,
          fallback: (0, wD.jsx)(gD, {
            prizes: ED,
            piece: aD,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function dD(DD, ED) {
      return "gloves" === ED || "boots" === ED && (null !== DD.restPack || null === DD.topPack)
    }

    function DE(DD) {
      let {
        prizes: ED,
        piece: aD,
        reveal: cD = !1,
        onOpen: vD,
        name: nD = "",
        children: sD
      } = DD;
      const {
        t: ID
      } = (0, TD.H)(), uD = (0, kD.useRef)(null);
      return (0, RD.b)(uD), (0, wD.jsxs)("div", {
        className: mD()("TeamRaceHero", {
          TeamRaceHeroReveal: cD
        }),
        children: [(0, wD.jsx)("div", {
          ref: uD,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), cD && (0, wD.jsx)(EE, {}), cD && dD(ED, aD) ? (0, wD.jsx)(OD, {
          prizes: ED,
          piece: aD,
          name: nD
        }) : (0, wD.jsx)(gD, {
          prizes: ED,
          piece: aD,
          className: "TeamRaceHeroArt",
          onOpen: vD
        }), UD(ED, aD) && (0, wD.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: ID("teamRace:artComingSoon")
        }), void 0 !== sD && (0, wD.jsx)("div", {
          className: "TeamRaceHeroText",
          children: sD
        })]
      })
    }

    function EE() {
      return (0, wD.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((DD, ED) => (0, wD.jsx)("span", {
          style: {
            transform: `rotate(${45*ED}deg)`
          }
        }, ED)))
      })
    }

    function aE(DD) {
      let {
        team: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)();
      return (0, wD.jsxs)("span", {
        className: mD()("TeamRaceBadge", LD(ED)),
        children: [(0, wD.jsx)(SD.e, {
          name: "award"
        }), aD("teamRace:profileBadge")]
      })
    }

    function cE(DD, ED) {
      return "rest" !== DD && (0, HD.k)(ED) ? "skin" : "boots"
    }

    function mE(DD, ED, aD) {
      return "gloves" === aD ? function(DD, ED) {
        return null === ED ? DD("teamRace:skinGloves") : (0, qD.k)(ED)
      }(DD, hD(ED)) : "boots" === aD ? function(DD, ED) {
        return null === ED ? DD("teamRace:skinBoots") : (0, qD.k)(ED)
      }(DD, ED.restPack) : function(DD, ED) {
        return null === ED ? DD("teamRace:fullSkin") : (0, qD.k)(ED)
      }(DD, ED.topPack)
    }
    const kE = "\0";

    function TE(DD) {
      let {
        labelKey: ED,
        gems: aD,
        options: cD
      } = DD;
      const {
        t: mD
      } = (0, TD.H)(), [kD, vD = ""] = mD(ED, {
        ...cD,
        gems: kE
      }).split(kE).map((DD => DD.replace(/^ | $/g, "\xa0")));
      return (0, wD.jsxs)(wD.Fragment, {
        children: [kD, void 0 === aD ? (0, wD.jsx)(rD.g, {}) : (0, wD.jsx)(rD.f, {
          amount: aD
        }), vD]
      })
    }

    function vE(DD, ED) {
      return null !== ED && ED <= DD.topPlaces ? "top" : null !== ED && ED <= DD.prizePlaces ? "skin" : "rest"
    }

    function nE(DD) {
      var ED, aD;
      let {
        race: cD,
        team: mD,
        openPrize: kD
      } = DD;
      const {
        t: vD
      } = (0, TD.H)(), nD = cD.prizes[mD], sD = oD(vD, mD), ID = null === cD.result && cD.own.team === mD && cD.own.superGems > 0 ? cE(vE(cD, cD.own.place), nD) : null, uD = (0, HD.k)(nD), yD = uD ? [{
        piece: "skin",
        title: vD("teamRace:topPlayers", {
          places: cD.prizePlaces
        })
      }, {
        piece: "boots",
        title: vD("teamRace:everyoneElse", {
          places: cD.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: vD("teamRace:everyoneOnTeam", {
          places: cD.prizePlaces
        })
      }];
      return null !== (null !== (ED = cD.hyperBonus) && void 0 !== ED ? ED : null) && null !== (null !== (aD = nD.hyperPack) && void 0 !== aD ? aD : null) && yD.push({
        piece: "gloves",
        title: uD ? vD("teamRace:hyperRest") : vD("teamRace:hyperRestNoSkin", {
          places: cD.prizePlaces
        })
      }), (0, wD.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, wD.jsx)(DE, {
          prizes: nD,
          piece: uD ? "skin" : "boots",
          onOpen: () => {
            kD(uD ? "skin" : "boots")
          },
          children: (0, wD.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, wD.jsx)(XD.c, {
              team: mD
            }), " ", vD("teamRace:ifTeamWins", {
              team: sD
            })]
          })
        }), (0, wD.jsx)("div", {
          className: "TeamRaceTiers",
          children: yD.map((DD => {
            let {
              piece: ED,
              title: aD
            } = DD;
            return (0, wD.jsx)(sE, {
              prizes: nD,
              piece: ED,
              title: aD,
              own: ID === ED,
              onOpen: kD
            }, ED)
          }))
        })]
      })
    }

    function sE(DD) {
      let {
        prizes: ED,
        piece: aD,
        title: cD,
        own: kD = !1,
        className: vD,
        onOpen: nD
      } = DD;
      const {
        t: sD
      } = (0, TD.H)(), ID = mE(sD, ED, aD);
      return (0, wD.jsxs)("button", {
        type: "button",
        className: mD()("TeamRaceTier", `TeamRaceTier-${aD}`, vD, {
          TeamRaceTierOwn: kD
        }),
        "aria-label": `${cD}: ${ID}. ${sD("teamRace:seePrize")}`,
        onClick: () => {
          nD(aD)
        },
        children: [(0, wD.jsx)(gD, {
          prizes: ED,
          piece: aD
        }), (0, wD.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, wD.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: cD
          }), (0, wD.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: ID
          })]
        }), (0, wD.jsx)(SD.e, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), kD && (0, wD.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: sD("teamRace:you")
        })]
      })
    }

    function IE(DD) {
      var ED;
      let {
        race: aD,
        close: cD
      } = DD;
      (0, PD.usePurchasesAllowed)(), (0, GD.g)();
      const mD = null !== (ED = aD.hyperBonus) && void 0 !== ED ? ED : null;
      return null === mD || MD(aD) ? null : mD.subscribed ? (0, wD.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, wD.jsx)(TE, {
          labelKey: "teamRace:hyperYours",
          gems: mD.dailySuperGems
        })
      }) : (0, ND.q)() && (0, PD.subscriptionsSold)() ? (0, wD.jsx)(tD.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          cD(), (0, ND.t)(void 0, "teamRaceHyperRank")
        },
        children: (0, wD.jsx)(TE, {
          labelKey: "teamRace:hyperAdds",
          gems: mD.dailySuperGems
        })
      }) : null
    }

    function uE(DD) {
      let {
        prizes: ED,
        openPrize: aD
      } = DD;
      const {
        t: cD
      } = (0, TD.H)();
      return (0, wD.jsx)(sE, {
        prizes: ED,
        piece: "gloves",
        title: cD("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: aD
      })
    }
    var yE = aD(2025),
      SE = aD(3401),
      CE = aD(5867);

    function FE(DD) {
      let {
        race: ED,
        team: aD,
        piece: cD,
        back: kD
      } = DD;
      const {
        t: vD
      } = (0, TD.H)(), nD = ED.prizes[aD], sD = oD(vD, aD), ID = ZD(nD, cD), uD = (0, HD.k)(nD), yD = cD === (uD ? "skin" : "boots");
      return (0, wD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, wD.jsx)(jD.e, {
          children: mE(vD, nD, cD)
        }), (0, wD.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, wD.jsx)(BD.d, {
            outfit: ID
          }), UD(nD, cD) && (0, wD.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: vD("teamRace:artComingSoon")
          })]
        }), null === ED.result && (0, wD.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === cD && vD(uD ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: sD
          }), "boots" === cD && (0, wD.jsx)("span", {
            children: vD("teamRace:bootsLosingTop", {
              team: sD,
              places: ED.prizePlaces
            })
          }), "skin" === cD && vD("teamRace:skinGoesTo", {
            team: sD,
            places: ED.prizePlaces
          }), "gloves" === cD && vD("teamRace:glovesGoTo", {
            team: sD,
            places: ED.prizePlaces
          }), yD && (0, wD.jsxs)("span", {
            className: mD()("TeamRacePrizeDetailBadge", LD(aD)),
            children: [(0, wD.jsx)(SD.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, wD.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, wD.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: vD("teamRace:profileBadge")
              }), vD("teamRace:badgeGoesTo", {
                team: sD,
                places: ED.topPlaces
              })]
            })]
          })]
        }), (0, wD.jsx)(FD.Y, {
          className: "TeamRaceAction",
          onClick: kD,
          children: vD("teamRace:back")
        })]
      })
    }

    function jE(DD, ED) {
      const [aD, cD] = (0, kD.useState)(null);
      return [null === aD ? null : (0, wD.jsx)(FE, {
        race: DD,
        team: aD.team,
        piece: aD.piece,
        back: () => {
          cD(null)
        }
      }), function(DD) {
        cD({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ED,
          piece: DD
        })
      }]
    }

    function VE(DD) {
      let {
        race: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)(), {
        team: cD,
        place: mD,
        prizeCutoff: kD,
        superGems: vD
      } = ED.own, nD = oD(aD, cD);
      if (null !== ED.result) return null;
      if (vD > 0 && "rest" !== vE(ED, mD) || null === kD) return null;
      const sD = Math.max(kD - vD + 1, 1);
      return (0, wD.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, wD.jsx)(TE, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: sD,
          options: {
            team: nD,
            places: ED.prizePlaces
          }
        })
      })
    }
    const eE = -1,
      bE = ["gold", "silver", "bronze"];

    function WE(DD) {
      let {
        race: ED,
        team: aD,
        row: cD,
        rowKey: kD,
        open: vD,
        toggle: nD,
        openPrize: sD,
        rowRef: ID
      } = DD;
      const {
        t: uD
      } = (0, TD.H)(), {
        place: yD,
        superGems: CD,
        isOwn: FD,
        player: jD
      } = cD, VD = vE(ED, yD), eD = null !== yD && yD <= bE.length ? bE[yD - 1] : null, bD = null === ED.result, WD = ED.prizes[aD], MD = cE(VD, WD), AD = oD(uD, aD), PD = mD()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: FD,
        SeasonGiftingOwnRow: null === jD
      }), ND = (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsx)("span", {
          className: mD()("SeasonGiftingRank", {
            TeamRaceMedal: null !== eD
          }, null !== eD && `TeamRaceMedal-${eD}`),
          children: null === yD ? "-" : yD.toLocaleString()
        }), null === jD ? (0, wD.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: uD("teamRace:you")
        }) : (0, wD.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, wD.jsx)(SE.c, {
            playerSocialPreview: {
              ...jD,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !bD
          })
        }), (0, wD.jsx)(rD.f, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: CD
        })]
      });
      return (0, wD.jsxs)("li", {
        ref: ID,
        className: mD()("TeamRaceRow", {
          TeamRaceRowOpen: vD,
          TeamRaceRowBadgePlace: "top" === VD,
          TeamRaceRowLastBadgePlace: yD === ED.topPlaces
        }),
        children: [bD ? (0, wD.jsx)("button", {
          type: "button",
          className: mD()(PD, "TeamRaceRowButton"),
          "aria-expanded": vD,
          onClick: () => {
            nD(kD)
          },
          children: ND
        }) : (0, wD.jsx)("div", {
          className: PD,
          children: ND
        }), bD && vD && (0, wD.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, wD.jsx)(gD, {
            prizes: WD,
            piece: MD,
            onOpen: () => {
              sD(MD, aD)
            }
          }), (0, wD.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, wD.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: mE(uD, WD, MD)
            }), "top" === VD && (0, wD.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, wD.jsx)(SD.e, {
                name: "award"
              }), " ", uD("teamRace:profileBadge")]
            }), (0, wD.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === VD && uD("teamRace:bootsGoTo", {
                team: AD
              }), "rest" !== VD && "skin" === MD && uD("teamRace:skinGoesTo", {
                team: AD,
                places: ED.prizePlaces
              }), "rest" !== VD && "boots" === MD && uD("teamRace:bootsEitherWay", {
                team: AD,
                places: ED.prizePlaces
              })]
            }), "rest" !== VD && "skin" === MD && (0, wD.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: uD("teamRace:bootsInsteadIfLoses", {
                team: AD,
                places: ED.prizePlaces,
                prize: mE(uD, WD, "boots")
              })
            }), "top" === VD && (0, wD.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: uD("teamRace:badgeEitherWay", {
                team: AD,
                places: ED.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function wE(DD) {
      let {
        race: ED,
        teamState: aD,
        share: cD,
        lists: vD,
        shown: nD,
        openPrize: sD,
        openKey: ID,
        setOpenKey: uD,
        scrollMemory: yD
      } = DD;
      const {
        t: SD
      } = (0, TD.H)(), {
        team: CD,
        top: FD
      } = aD, jD = DD => {
        uD(CD, ID === DD ? null : DD)
      }, VD = "loaded" === vD, eD = VD && FD.some((DD => DD.isOwn)), bD = VD && ED.own.team === CD && !eD && ED.own.superGems > 0, WD = (0, kD.useRef)(null), MD = (0, kD.useRef)(null), AD = (0, kD.useRef)(!1);
      return (0, kD.useEffect)((() => {
        const DD = WD.current,
          ED = MD.current;
        if (AD.current || null === DD || 0 === DD.clientHeight) return;
        const aD = yD[CD];
        null !== aD ? (DD.scrollTop = aD, AD.current = !0) : null !== ED && (DD.scrollTop = ED.offsetTop - DD.offsetTop - DD.clientHeight / 2, AD.current = !0)
      }), [eD, nD, VD, yD, CD]), (0, wD.jsxs)("section", {
        className: mD()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", LD(CD)),
        children: [(0, wD.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, wD.jsx)(xD, {
            team: CD
          }), (0, wD.jsx)("span", {
            className: "TeamRaceListShare",
            children: SD("teamRace:share", {
              share: cD
            })
          })]
        }), !VD && (0, wD.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === vD ? SD("teamRace:leaderboardError") : (0, wD.jsx)(yE.c, {})
        }), VD && 0 === FD.length && !bD && (0, wD.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: SD("teamRace:noScoreYet")
        }), VD && FD.length > 0 && (0, wD.jsx)("ol", {
          ref: WD,
          className: "SeasonGiftingRows",
          onScroll: DD => {
            yD[CD] = DD.currentTarget.scrollTop
          },
          children: FD.map((DD => (0, wD.jsx)(WE, {
            race: ED,
            team: CD,
            row: {
              place: DD.place,
              superGems: DD.superGems,
              isOwn: DD.isOwn,
              player: DD.player
            },
            rowKey: DD.place,
            open: ID === DD.place,
            toggle: jD,
            openPrize: sD,
            rowRef: DD.isOwn ? MD : void 0
          }, DD.place)))
        }), bD && (0, wD.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, wD.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, wD.jsx)(WE, {
              race: ED,
              team: CD,
              row: {
                place: ED.own.place,
                superGems: ED.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: eE,
              open: ID === eE,
              toggle: jD,
              openPrize: sD
            })
          }), (0, wD.jsx)(VE, {
            race: ED
          })]
        })]
      })
    }

    function ME(DD) {
      let {
        race: ED,
        lists: aD
      } = DD;
      const {
        t: cD
      } = (0, TD.H)(), [vD, nD] = (0, kD.useState)(ED.own.team), [sD, ID] = jE(ED, ED.own.team), [uD, yD] = (0, kD.useState)({
        sun: null,
        moon: null
      }), SD = (DD, ED) => {
        yD((aD => ({
          ...aD,
          [DD]: ED
        })))
      }, CD = (0, kD.useRef)({
        sun: null,
        moon: null
      }), FD = iD(ED);
      return null !== sD ? sD : (0, wD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, wD.jsxs)(jD.e, {
          className: "TeamRaceHead",
          children: [(0, wD.jsx)("span", {
            children: cD("teamRace:leaderboard")
          }), null === ED.result && (0, wD.jsx)(AD, {
            race: ED
          })]
        }), (0, wD.jsx)(CE.c, {
          className: "TeamRaceTabs",
          ariaLabel: cD("teamRace:teamTabs"),
          value: vD,
          onChange: nD,
          options: ED.teams.map(((DD, ED) => {
            let {
              team: aD
            } = DD;
            return {
              value: aD,
              label: (0, wD.jsxs)(wD.Fragment, {
                children: [(0, wD.jsx)(xD, {
                  team: aD
                }), " ", cD("teamRace:share", {
                  share: FD[ED]
                })]
              })
            }
          }))
        }), (0, wD.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: ED.teams.map(((DD, cD) => (0, wD.jsx)("div", {
            className: mD()("TeamRaceListSlot", {
              TeamRaceListShown: DD.team === vD
            }),
            children: (0, wD.jsx)(wE, {
              race: ED,
              teamState: DD,
              share: FD[cD],
              lists: aD,
              shown: DD.team === vD,
              openPrize: ID,
              openKey: uD[DD.team],
              setOpenKey: SD,
              scrollMemory: CD.current
            })
          }, DD.team)))
        })]
      })
    }
    var AE = aD(7830),
      PE = aD(7832);

    function NE(DD) {
      (0, kD.useEffect)((() => {
        DD && sD.soundManager.play("exp_levelup", .6)
      }), [DD])
    }

    function GE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      vD.NotificationProvider.showCustomPopup({
        body: DD,
        middleScreenPopupClassName: mD()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: ED
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function tE(DD, ED) {
      null !== DD.result ? ((0, AE.e)("result", DD.raceId, ED), KE(DD, DD.result, !0)) : (0, AE.c)("intro", DD.raceId, ED) ? HE(DD) : ((0, AE.e)("intro", DD.raceId, ED), GE((ED => (0, wD.jsx)(rE, {
        race: DD,
        close: ED
      }))))
    }

    function KE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      GE((cD => (0, wD.jsx)(XE, {
        race: DD,
        result: ED,
        close: cD,
        sting: aD
      })))
    }

    function HE(DD) {
      GE((ED => (0, wD.jsx)(JE, {
        opened: DD,
        close: ED
      })))
    }

    function QE(DD) {
      let {
        opened: ED
      } = DD;
      const aD = (0, PE.b)(!0, !0),
        cD = "loaded" === aD.status && aD.race.raceId === ED.raceId;
      return (0, wD.jsx)(ME, {
        race: cD ? aD.race : ED,
        lists: cD ? "loaded" : "loading" === aD.status ? "loading" : "error"
      })
    }

    function rE(DD) {
      let {
        race: ED,
        close: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: kD
      } = (0, TD.H)(), vD = ED.own.team, nD = oD(cD, vD), [sD, ID] = jE(ED, vD);
      if (NE(!0), null !== sD) return sD;
      const uD = DD => (0, TD.d)(kD.code, "teamRace:dates", DD, {
        day: "numeric",
        month: "short"
      });
      return (0, wD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, wD.jsxs)(jD.e, {
          children: [(0, wD.jsx)("div", {
            className: "TeamRaceKicker",
            children: cD("teamRace:dates", {
              from: uD(ED.startsAtMs),
              to: uD(ED.endsAtMs)
            })
          }), (0, wD.jsxs)("div", {
            className: mD()("TeamRaceReveal", LD(vD)),
            children: [(0, wD.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, wD.jsx)(EE, {}), (0, wD.jsx)(XD.c, {
                team: vD,
                large: !0
              })]
            }), (0, wD.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: cD("teamRace:yourTeam", {
                team: nD
              })
            })]
          })]
        }), (0, wD.jsx)(zD, {
          race: ED
        }), (0, wD.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, wD.jsx)(TE, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, wD.jsx)("div", {
          className: "TeamRaceLine",
          children: cD("teamRace:howItScores", {
            team: nD
          })
        }), (0, wD.jsx)(nE, {
          race: ED,
          team: vD,
          openPrize: ID
        }), (0, wD.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, wD.jsx)(FD.m, {
            className: "TeamRaceAction",
            onClick: () => {
              aD(), HE(ED)
            },
            children: cD("teamRace:letsGo")
          })
        })]
      })
    }

    function qE(DD) {
      let {
        race: ED,
        close: aD,
        from: cD
      } = DD;
      const {
        t: mD
      } = (0, TD.H)();
      return (0, wD.jsxs)(FD.Y, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: cD
        },
        onClick: () => {
          aD(),
            function(DD) {
              GE((() => (0, wD.jsx)(QE, {
                opened: DD
              })), !0)
            }(ED)
        },
        children: [(0, wD.jsx)(SD.e, {
          name: "ranking-star"
        }), " ", mD("teamRace:leaderboard")]
      })
    }

    function BE(DD) {
      let {
        race: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, TD.H)(), {
        team: kD,
        superGems: vD,
        place: nD
      } = ED.own, sD = oD(cD, kD);
      return (0, wD.jsxs)("div", {
        className: mD()("TeamRaceYou SmallTextBold", LD(kD)),
        children: [(0, wD.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, wD.jsx)(XD.c, {
            team: kD
          }), 0 === vD && cD("teamRace:yourTeam", {
            team: sD
          }), vD > 0 && (0, wD.jsxs)(wD.Fragment, {
            children: [(0, wD.jsx)(TE, {
              labelKey: "teamRace:yourScore",
              gems: vD
            }), null !== nD && (0, wD.jsx)("span", {
              className: "TeamRacePlace",
              children: cD("teamRace:placeOnTeam", {
                place: nD.toLocaleString(),
                team: sD
              })
            })]
          })]
        }), (0, wD.jsx)(qE, {
          race: ED,
          close: aD,
          from: "panel"
        }), (0, wD.jsx)(VE, {
          race: ED
        })]
      })
    }

    function JE(DD) {
      let {
        opened: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, TD.H)(), mD = function(DD) {
        const ED = (0, PE.b)(!0);
        return "loaded" === ED.status && ED.race.raceId === DD.raceId ? ED.race : DD
      }(ED), [kD, vD] = jE(mD, mD.own.team);
      return null !== kD ? kD : (0, wD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, wD.jsxs)(jD.e, {
          className: "TeamRaceHead",
          children: [(0, wD.jsx)("span", {
            children: cD("teamRace:title")
          }), (0, wD.jsx)(AD, {
            race: mD
          })]
        }), (0, wD.jsx)(zD, {
          race: mD
        }), (0, wD.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, wD.jsx)(TE, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, wD.jsx)(BE, {
          race: mD,
          close: aD
        }), (0, wD.jsx)(nE, {
          race: mD,
          team: mD.own.team,
          openPrize: vD
        }), !MD(mD) && (0, wD.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, wD.jsx)(FD.m, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              aD(), (0, CD.s)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: cD("teamRace:openStore")
          })
        }), (0, wD.jsx)(IE, {
          race: mD,
          close: aD
        })]
      })
    }

    function RE(DD) {
      let {
        race: ED,
        result: aD,
        className: cD
      } = DD;
      const {
        t: kD
      } = (0, TD.H)(), {
        team: vD,
        superGems: nD,
        place: sD
      } = ED.own, ID = !(aD.winningTeam === vD ? "top" === aD.ownPrize || "skin" === aD.ownPrize : "rest" === aD.ownPrize) && null !== sD && sD <= ED.prizePlaces, uD = null !== sD && !ID;
      return (0, wD.jsxs)("span", {
        className: mD()("TeamRaceFinalScore", cD, LD(vD)),
        children: [(0, wD.jsx)(TE, {
          labelKey: "teamRace:yourScore",
          gems: nD
        }), uD && (0, wD.jsx)("span", {
          className: "TeamRacePlace",
          children: kD("teamRace:placeOnTeam", {
            place: sD.toLocaleString(),
            team: oD(kD, vD)
          })
        })]
      })
    }

    function XE(DD) {
      let {
        race: ED,
        result: aD,
        close: cD,
        sting: kD
      } = DD;
      const {
        t: vD
      } = (0, TD.H)(), {
        winningTeam: sD,
        ownPrize: CD,
        restPrizeTo: eD
      } = aD, {
        team: bD,
        superGems: WD
      } = ED.own, MD = sD === bD, AD = ED.prizes[bD], PD = oD(vD, bD), ND = cE(null !== CD && void 0 !== CD ? CD : "skin", AD), GD = mE(vD, AD, ND), tD = null === CD ? null : "boots" === ND ? AD.restPack : AD.topPack, KD = MD && "rest" === CD && !0 === aD.ownHyperPiece, {
        userContext: HD
      } = (0, VD.d)(), [QD, rD] = jE(ED, bD);
      return NE(kD && null !== CD), null !== QD ? QD : (0, wD.jsxs)("div", {
        className: mD()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !MD
        }),
        children: [(0, wD.jsx)(jD.e, {
          children: (0, wD.jsxs)("div", {
            className: mD()("TeamRaceOwnTeam TeamRaceResultTitle", LD(sD)),
            children: [MD && (0, wD.jsxs)(wD.Fragment, {
              children: [(0, wD.jsx)(SD.e, {
                name: "trophy"
              }), " ", vD("teamRace:won", {
                team: PD
              })]
            }), !MD && (0, wD.jsxs)(wD.Fragment, {
              children: [(0, wD.jsx)(XD.c, {
                team: sD
              }), " ", vD("teamRace:otherTeamWon", {
                team: oD(vD, sD)
              })]
            })]
          })
        }), null !== CD && (0, wD.jsxs)(DE, {
          prizes: AD,
          piece: ND,
          reveal: !0,
          name: GD,
          onOpen: () => {
            rD(ND)
          },
          children: [(0, wD.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: vD("teamRace:youGot")
          }), (0, wD.jsx)("div", {
            className: "TeamRaceHeroName",
            children: GD
          }), "top" === CD && (0, wD.jsx)(aE, {
            team: bD
          }), WD > 0 && (0, wD.jsx)(RE, {
            className: "TeamRaceHeroScore",
            race: ED,
            result: aD
          })]
        }), KD && (0, wD.jsx)(uE, {
          prizes: AD,
          openPrize: rD
        }), (0, wD.jsx)(zD, {
          race: ED
        }), MD && null === CD && (0, wD.jsx)("div", {
          className: "TeamRaceLine",
          children: vD("spentDuringRace" === eD ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: PD
          })
        }), !MD && (0, wD.jsx)("div", {
          className: "TeamRaceLine",
          children: vD("teamRace:lostThanks", {
            team: PD
          })
        }), !MD && null === CD && WD > 0 && (0, wD.jsx)(RE, {
          className: "TeamRaceLine",
          race: ED,
          result: aD
        }), !MD && null === CD && (0, wD.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: vD("teamRace:lostNoPrize")
        }), !MD && aD.ownBadge && (0, wD.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, wD.jsx)(aE, {
            team: bD
          }), vD("teamRace:lostBadge", {
            team: PD,
            places: ED.topPlaces
          })]
        }), (0, wD.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, wD.jsx)(qE, {
            race: ED,
            close: cD,
            from: "result"
          }), (0, wD.jsx)(FD.m, {
            className: "TeamRaceAction",
            analyticsClick: null !== tD ? {
              id: "team_race.wear_it",
              value: null !== CD && void 0 !== CD ? CD : void 0
            } : void 0,
            onClick: () => {
              var DD;
              (cD(), null !== tD) && (! function(DD, ED) {
                for (const kD of ED) null !== kD && DD.addOwnedCosmeticPack(kD);
                const aD = DD.getOwnedCosmeticPacks(),
                  cD = Object.assign({}, ...ED.map((DD => {
                    var ED, aD;
                    return null !== (ED = null === DD ? null : null === (aD = (0, nD.m)(DD)) || void 0 === aD ? void 0 : aD.cosmetics) && void 0 !== ED ? ED : {}
                  }))),
                  mD = (0, uD.s)(DD, cD, aD);
                mD.length > 0 && (0, ID.d)(DD, mD)
              }(HD, [tD, KD && null !== (DD = AD.hyperPack) && void 0 !== DD ? DD : null]), (0, yD.b)("packGranted"))
            },
            children: vD(null !== tD ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39774: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      soundManager: () => VD,
      soundVolumes: () => FD
    });
    var cD = aD(14255),
      mD = aD(8652),
      kD = aD(14245),
      TD = aD(39778),
      vD = aD(39803),
      nD = aD(28),
      sD = aD(25),
      ID = aD(39785),
      uD = aD(14260),
      yD = aD(14264),
      SD = aD(14253),
      CD = aD(39794);
    const FD = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class jD {
      constructor(DD, ED) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vD.e, this._volumeMultiplier.setMultiplierType("globalVolume", ED), this._howl = (0, TD.countDecodesAs)(new mD.Howl({
          src: [...(0, cD.s)(DD).src],
          pool: 15
        }), "sound")
      }
      play(DD) {
        if (DD > 1) throw new Error("Volume should be <= 1");
        const ED = sD.d.get("soundOnFromAd") ? DD : 0,
          aD = (0, kD.c)(this._howl, Math.min(1, ED * this._volumeMultiplier.getTotalMultipliedVal())),
          cD = {
            stop: () => {
              var DD;
              return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(aD), cD
            },
            fade: (DD, ED, mD) => {
              var kD;
              return null === (kD = this.liveHowl()) || void 0 === kD || kD.fade(DD, ED, mD, aD), cD
            },
            rate: DD => {
              var ED;
              return null === (ED = this.liveHowl()) || void 0 === ED || ED.rate(DD, aD), cD
            }
          };
        return cD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
    }
    const VD = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, nD.l.subscribe("appManagerUpdated|soundVolume", (DD => {
          for (const ED of Object.values(this.stereoSounds)) ED.setGlobalVolume(DD)
        }))
      }
      play(DD, ED) {
        return this.loadSound(this.stereoSounds, DD).play(ED)
      }
      preload(DD) {
        const ED = (0, cD.p)(DD) ? [DD] : (0, cD.u)(DD);
        if (0 === ED.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const aD of ED) this.loadSound(this.stereoSounds, aD)
      }
      preloadAtIdle(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD.g;
        const aD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const mD of aD) this.idlePreloads.add(mD);
        const cD = this.idlePreloadGeneration;
        (0, uD.d)(aD, {
          ...ED,
          ka: () => cD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (ED) {
              return Promise.reject(ED)
            }
          }
        })
      }
      loadSound(DD, ED) {
        const aD = DD[ED];
        if (aD) return aD;
        const mD = this.makeSound(DD, ED);
        for (const TD of null !== (kD = (0, cD.r)(ED)) && void 0 !== kD ? kD : []) {
          var kD;
          DD[TD] || this.makeSound(DD, TD)
        }
        return mD
      }
      makeSound(DD, ED) {
        (0, SD.e)(ED);
        const aD = new jD(ED, sD.d.get("soundVolume"));
        return DD[ED] = aD, aD
      }
      freeSoundsAfterGame() {
        (0, CD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [DD, ED] of Object.entries(this.stereoSounds)) !ID.e.has((0, cD.l)(DD)) && ED.loaded() && (ED.unloadOnceIdle(), delete this.stereoSounds[DD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);