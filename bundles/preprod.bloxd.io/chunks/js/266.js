export const id = 266;
export const ids = [264, 266];
export const modules = {
  41636: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      openTeamRace: () => Hm,
      showTeamRaceResult: () => hm
    });
    XE(4690), XE(38996), XE(38999);
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(1530),
      UE = XE(1850),
      DE = XE(5136),
      qE = XE(38393),
      CE = XE(38375),
      IE = XE(4559),
      cE = XE(4124),
      LE = XE(1897),
      ME = XE(3223),
      eE = XE(1991),
      AE = XE(1441),
      PE = (XE(5226), XE(2714)),
      oE = XE(3960),
      JE = XE(4890),
      TE = XE(2936),
      yE = XE(2093),
      bE = XE(5617),
      HE = XE(4976),
      hE = XE(4216),
      jE = XE(4016),
      zE = XE(38976),
      QE = XE(3229),
      SE = XE(4623),
      iE = XE(2007),
      sE = XE(7166),
      RE = XE(1412);

    function BE(EE, mE) {
      return EE(`teamRace:team_${mE}`)
    }

    function fE(EE) {
      return `TeamRaceTeam-${EE}`
    }

    function KE(EE) {
      let {
        team: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)();
      return (0, RE.jsxs)("span", {
        className: OE()("TeamRaceTeamName", fE(mE)),
        children: [(0, RE.jsx)(sE.c, {
          team: mE
        }), " ", BE(XE, mE)]
      })
    }

    function gE(EE) {
      const [mE, XE] = EE.teams, uE = mE.superGems + XE.superGems;
      if (uE <= 0 || mE.superGems === XE.superGems) return [50, 50];
      const OE = mE.superGems > XE.superGems,
        [pE, lE] = OE ? [mE.superGems, XE.superGems] : [XE.superGems, mE.superGems],
        UE = lE > 0 ? Math.min(Math.ceil(100 * pE / uE), 99) : 100;
      return OE ? [UE, 100 - UE] : [100 - UE, UE]
    }

    function WE(EE) {
      let {
        race: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)(), [uE, UE] = mE.teams, DE = gE(mE), qE = DE[0], [CE, IE] = (0, pE.useState)(50);
      return (0, pE.useEffect)((() => {
        const EE = requestAnimationFrame((() => {
          IE(qE)
        }));
        return () => {
          cancelAnimationFrame(EE)
        }
      }), [qE]), (0, RE.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, RE.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: mE.teams.map(((EE, uE) => {
            let {
              team: lE
            } = EE;
            return (0, RE.jsxs)(pE.Fragment, {
              children: [1 === uE && (0, RE.jsx)("div", {
                className: "TeamRaceVs",
                children: XE("teamRace:vs")
              }), (0, RE.jsxs)("div", {
                className: OE()("TeamRaceCrest", fE(lE), {
                  TeamRaceCrestOwn: lE === mE.own.team
                }),
                children: [(0, RE.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, RE.jsx)(sE.c, {
                    team: lE,
                    large: !0
                  })
                }), (0, RE.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, RE.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: BE(XE, lE)
                  }), (0, RE.jsx)("span", {
                    className: "TeamRaceShare",
                    children: XE("teamRace:share", {
                      share: DE[uE]
                    })
                  })]
                })]
              })]
            }, lE)
          }))
        }), (0, RE.jsxs)("div", {
          className: OE()("TeamRaceTugBar", fE(UE.team)),
          role: "img",
          "aria-label": XE("teamRace:sharesA11y", {
            first: BE(XE, uE.team),
            firstShare: DE[0],
            second: BE(XE, UE.team),
            secondShare: DE[1]
          }),
          children: [(0, RE.jsx)("div", {
            className: OE()("TeamRaceTugFill", fE(uE.team)),
            style: {
              transform: `scaleX(${CE/100})`
            }
          }), (0, RE.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${CE}%)`
            }
          })]
        })]
      })
    }

    function xE(EE) {
      let {
        race: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, lE.F)();
      if (Date.now() >= mE.endsAtMs) {
        const EE = (0, lE.e)(uE.code, "teamRace:raceOver", mE.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, RE.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: XE("teamRace:raceOver", {
            date: EE
          })
        })
      }
      return (0, RE.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, RE.jsx)(LE.d, {
          name: "hourglass"
        }), (0, RE.jsx)(SE.g, {
          toTime: mE.endsAtMs,
          short: !0
        })]
      })
    }
    const NE = "nova",
      FE = "hands_0";

    function wE(EE) {
      var mE;
      return null !== (mE = EE.hyperPack) && void 0 !== mE ? mE : null
    }

    function GE(EE, mE) {
      return "gloves" === mE ? {
        pack: wE(EE),
        cut: !1
      } : "boots" === mE && null !== EE.restPack ? {
        pack: EE.restPack,
        cut: !1
      } : {
        pack: EE.topPack,
        cut: "boots" === mE
      }
    }

    function vE(EE, mE) {
      return null === GE(EE, mE).pack
    }

    function nE(EE, mE) {
      var XE, uE;
      if ("gloves" === mE) {
        var OE, pE;
        const mE = wE(EE);
        return null !== (OE = null === mE ? null : null === (pE = (0, DE.l)(mE)) || void 0 === pE ? void 0 : pE.cosmetics) && void 0 !== OE ? OE : {
          hands: FE
        }
      }
      const {
        pack: lE,
        cut: UE
      } = GE(EE, mE), qE = null !== (XE = null === lE ? null : null === (uE = (0, DE.l)(lE)) || void 0 === uE ? void 0 : uE.cosmetics) && void 0 !== XE ? XE : yE.d[NE].cosmetics;
      return UE ? {
        shoes: qE.shoes
      } : qE
    }

    function VE(EE) {
      var mE;
      let {
        prizes: XE,
        piece: uE,
        className: pE,
        onOpen: UE
      } = EE;
      const {
        t: DE
      } = (0, lE.F)(), {
        pack: qE,
        cut: CE
      } = GE(XE, uE), IE = "gloves" === uE ? function(EE) {
        var mE, XE;
        const uE = wE(EE);
        return null !== (mE = null !== (XE = null === uE ? null : (0, HE.c)(uE)) && void 0 !== XE ? XE : (0, HE.e)("hands", FE)) && void 0 !== mE ? mE : (0, QE.i)(NE)
      }(XE) : null !== (mE = null === qE ? null : (0, HE.c)(qE)) && void 0 !== mE ? mE : (0, QE.i)(NE), cE = OE()("TeamRaceArt", pE, {
        TeamRaceArtFeet: CE
      }), ME = (0, RE.jsx)("img", {
        src: IE,
        alt: "",
        draggable: !1
      });
      return void 0 === UE ? (0, RE.jsx)("div", {
        className: cE,
        children: ME
      }) : (0, RE.jsxs)("button", {
        type: "button",
        className: OE()(cE, "TeamRaceArtButton"),
        "aria-label": DE("teamRace:seePrize"),
        onClick: UE,
        children: [ME, (0, RE.jsx)(LE.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function YE(EE, mE) {
      const {
        topPack: XE,
        restPack: uE
      } = EE, OE = wE(EE);
      return (0, pE.useMemo)((() => ({
        cosmetics: nE({
          topPack: XE,
          restPack: uE,
          hyperPack: OE
        }, mE),
        emote: null
      })), [XE, uE, OE, mE])
    }

    function kE(EE) {
      let {
        prizes: mE,
        piece: XE,
        name: uE
      } = EE;
      const OE = YE(mE, XE);
      return (0, RE.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": uE,
        children: (0, RE.jsx)(zE.d, {
          outfit: OE,
          fallback: (0, RE.jsx)(VE, {
            prizes: mE,
            piece: XE,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function rE(EE, mE) {
      return "gloves" === mE || "boots" === mE && (null !== EE.restPack || null === EE.topPack)
    }

    function ZE(EE) {
      let {
        prizes: mE,
        piece: XE,
        reveal: uE = !1,
        onOpen: UE,
        name: DE = "",
        children: qE
      } = EE;
      const {
        t: CE
      } = (0, lE.F)(), IE = (0, pE.useRef)(null);
      return (0, iE.d)(IE), (0, RE.jsxs)("div", {
        className: OE()("TeamRaceHero", {
          TeamRaceHeroReveal: uE
        }),
        children: [(0, RE.jsx)("div", {
          ref: IE,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), uE && (0, RE.jsx)(dE, {}), uE && rE(mE, XE) ? (0, RE.jsx)(kE, {
          prizes: mE,
          piece: XE,
          name: DE
        }) : (0, RE.jsx)(VE, {
          prizes: mE,
          piece: XE,
          className: "TeamRaceHeroArt",
          onOpen: UE
        }), vE(mE, XE) && (0, RE.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: CE("teamRace:artComingSoon")
        }), void 0 !== qE && (0, RE.jsx)("div", {
          className: "TeamRaceHeroText",
          children: qE
        })]
      })
    }

    function dE() {
      return (0, RE.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((EE, mE) => (0, RE.jsx)("span", {
          style: {
            transform: `rotate(${45*mE}deg)`
          }
        }, mE)))
      })
    }

    function aE(EE) {
      let {
        team: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)();
      return (0, RE.jsxs)("span", {
        className: OE()("TeamRaceBadge", fE(mE)),
        children: [(0, RE.jsx)(LE.d, {
          name: "award"
        }), XE("teamRace:profileBadge")]
      })
    }

    function tE(EE, mE) {
      return "rest" !== EE && (0, bE.k)(mE) ? "skin" : "boots"
    }

    function Em(EE, mE, XE) {
      return "gloves" === XE ? function(EE, mE) {
        return null === mE ? EE("teamRace:skinGloves") : (0, jE.e)(mE)
      }(EE, wE(mE)) : "boots" === XE ? function(EE, mE) {
        return null === mE ? EE("teamRace:skinBoots") : (0, jE.e)(mE)
      }(EE, mE.restPack) : function(EE, mE) {
        return null === mE ? EE("teamRace:fullSkin") : (0, jE.e)(mE)
      }(EE, mE.topPack)
    }
    const mm = "\0";

    function Xm(EE) {
      let {
        labelKey: mE,
        gems: XE,
        options: uE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)(), [pE, UE = ""] = OE(mE, {
        ...uE,
        gems: mm
      }).split(mm).map((EE => EE.replace(/^ | $/g, "\xa0")));
      return (0, RE.jsxs)(RE.Fragment, {
        children: [pE, void 0 === XE ? (0, RE.jsx)(hE.g, {}) : (0, RE.jsx)(hE.f, {
          amount: XE
        }), UE]
      })
    }

    function um(EE, mE) {
      return null !== mE && mE <= EE.topPlaces ? "top" : null !== mE && mE <= EE.prizePlaces ? "skin" : "rest"
    }

    function Om(EE) {
      var mE, XE;
      let {
        race: uE,
        team: OE,
        openPrize: pE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)(), DE = uE.prizes[OE], qE = BE(UE, OE), CE = null === uE.result && uE.own.team === OE && uE.own.superGems > 0 ? tE(um(uE, uE.own.place), DE) : null, IE = (0, bE.k)(DE), cE = IE ? [{
        piece: "skin",
        title: UE("teamRace:topPlayers", {
          places: uE.prizePlaces
        })
      }, {
        piece: "boots",
        title: UE("teamRace:everyoneElse", {
          places: uE.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: UE("teamRace:everyoneOnTeam", {
          places: uE.prizePlaces
        })
      }];
      return null !== (null !== (mE = uE.hyperBonus) && void 0 !== mE ? mE : null) && null !== (null !== (XE = DE.hyperPack) && void 0 !== XE ? XE : null) && cE.push({
        piece: "gloves",
        title: IE ? UE("teamRace:hyperRest") : UE("teamRace:hyperRestNoSkin", {
          places: uE.prizePlaces
        })
      }), (0, RE.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, RE.jsx)(ZE, {
          prizes: DE,
          piece: IE ? "skin" : "boots",
          onOpen: () => {
            pE(IE ? "skin" : "boots")
          },
          children: (0, RE.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, RE.jsx)(sE.c, {
              team: OE
            }), " ", UE("teamRace:ifTeamWins", {
              team: qE
            })]
          })
        }), (0, RE.jsx)("div", {
          className: "TeamRaceTiers",
          children: cE.map((EE => {
            let {
              piece: mE,
              title: XE
            } = EE;
            return (0, RE.jsx)(pm, {
              prizes: DE,
              piece: mE,
              title: XE,
              own: CE === mE,
              onOpen: pE
            }, mE)
          }))
        })]
      })
    }

    function pm(EE) {
      let {
        prizes: mE,
        piece: XE,
        title: uE,
        own: pE = !1,
        className: UE,
        onOpen: DE
      } = EE;
      const {
        t: qE
      } = (0, lE.F)(), CE = Em(qE, mE, XE);
      return (0, RE.jsxs)("button", {
        type: "button",
        className: OE()("TeamRaceTier", `TeamRaceTier-${XE}`, UE, {
          TeamRaceTierOwn: pE
        }),
        "aria-label": `${uE}: ${CE}. ${qE("teamRace:seePrize")}`,
        onClick: () => {
          DE(XE)
        },
        children: [(0, RE.jsx)(VE, {
          prizes: mE,
          piece: XE
        }), (0, RE.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, RE.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: uE
          }), (0, RE.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: CE
          })]
        }), (0, RE.jsx)(LE.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), pE && (0, RE.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: qE("teamRace:you")
        })]
      })
    }

    function lm(EE) {
      var mE;
      let {
        race: XE,
        close: uE
      } = EE;
      (0, PE.usePurchasesAllowed)(), (0, JE.i)();
      const OE = null !== (mE = XE.hyperBonus) && void 0 !== mE ? mE : null;
      return null === OE || Date.now() >= XE.endsAtMs ? null : OE.subscribed ? (0, RE.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, RE.jsx)(Xm, {
          labelKey: "teamRace:hyperYours",
          gems: OE.dailySuperGems
        })
      }) : (0, oE.i)() && (0, PE.subscriptionsSold)() ? (0, RE.jsx)(TE.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          uE(), (0, oE.q)(void 0, "teamRaceHyperRank")
        },
        children: (0, RE.jsx)(Xm, {
          labelKey: "teamRace:hyperAdds",
          gems: OE.dailySuperGems
        })
      }) : null
    }

    function Um(EE) {
      let {
        prizes: mE,
        openPrize: XE
      } = EE;
      const {
        t: uE
      } = (0, lE.F)();
      return (0, RE.jsx)(pm, {
        prizes: mE,
        piece: "gloves",
        title: uE("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: XE
      })
    }
    var Dm = XE(2001),
      qm = XE(4915),
      Cm = XE(5044);

    function Im(EE) {
      let {
        race: mE,
        team: XE,
        piece: uE,
        back: pE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)(), DE = mE.prizes[XE], qE = BE(UE, XE), CE = YE(DE, uE), IE = (0, bE.k)(DE), cE = uE === (IE ? "skin" : "boots");
      return (0, RE.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, RE.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: Em(UE, DE, uE)
        }), (0, RE.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, RE.jsx)(zE.d, {
            outfit: CE
          }), vE(DE, uE) && (0, RE.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: UE("teamRace:artComingSoon")
          })]
        }), null === mE.result && (0, RE.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === uE && UE(IE ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: qE
          }), "boots" === uE && (0, RE.jsx)("span", {
            children: UE("teamRace:bootsLosingTop", {
              team: qE,
              places: mE.prizePlaces
            })
          }), "skin" === uE && UE("teamRace:skinGoesTo", {
            team: qE,
            places: mE.prizePlaces
          }), "gloves" === uE && UE("teamRace:glovesGoTo", {
            team: qE,
            places: mE.prizePlaces
          }), cE && (0, RE.jsxs)("span", {
            className: OE()("TeamRacePrizeDetailBadge", fE(XE)),
            children: [(0, RE.jsx)(LE.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, RE.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, RE.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: UE("teamRace:profileBadge")
              }), UE("teamRace:badgeGoesTo", {
                team: qE,
                places: mE.topPlaces
              })]
            })]
          })]
        }), (0, RE.jsx)(eE.V, {
          className: "TeamRaceAction",
          onClick: pE,
          children: UE("teamRace:back")
        })]
      })
    }

    function cm(EE, mE) {
      const [XE, uE] = (0, pE.useState)(null);
      return [null === XE ? null : (0, RE.jsx)(Im, {
        race: EE,
        team: XE.team,
        piece: XE.piece,
        back: () => {
          uE(null)
        }
      }), function(EE) {
        uE({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mE,
          piece: EE
        })
      }]
    }

    function Lm(EE) {
      let {
        race: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)(), {
        team: uE,
        place: OE,
        prizeCutoff: pE,
        superGems: UE
      } = mE.own, DE = BE(XE, uE);
      if (null !== mE.result) return null;
      if (UE > 0 && "rest" !== um(mE, OE) || null === pE) return null;
      const qE = Math.max(pE - UE + 1, 1);
      return (0, RE.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, RE.jsx)(Xm, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: qE,
          options: {
            team: DE,
            places: mE.prizePlaces
          }
        })
      })
    }
    const Mm = -1,
      em = ["gold", "silver", "bronze"];

    function Am(EE) {
      let {
        race: mE,
        team: XE,
        row: uE,
        rowKey: pE,
        open: UE,
        toggle: DE,
        openPrize: qE,
        rowRef: CE
      } = EE;
      const {
        t: IE
      } = (0, lE.F)(), {
        place: cE,
        superGems: ME,
        isOwn: eE,
        player: AE
      } = uE, PE = um(mE, cE), oE = null !== cE && cE <= em.length ? em[cE - 1] : null, JE = null === mE.result, TE = mE.prizes[XE], yE = tE(PE, TE), bE = BE(IE, XE), HE = OE()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: eE,
        SeasonGiftingOwnRow: null === AE
      }), jE = (0, RE.jsxs)(RE.Fragment, {
        children: [(0, RE.jsx)("span", {
          className: OE()("SeasonGiftingRank", {
            TeamRaceMedal: null !== oE
          }, null !== oE && `TeamRaceMedal-${oE}`),
          children: null === cE ? "-" : cE.toLocaleString()
        }), null === AE ? (0, RE.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: IE("teamRace:you")
        }) : (0, RE.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, RE.jsx)(qm.h, {
            playerSocialPreview: {
              ...AE,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !JE
          })
        }), (0, RE.jsx)(hE.f, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: ME
        })]
      });
      return (0, RE.jsxs)("li", {
        ref: CE,
        className: OE()("TeamRaceRow", {
          TeamRaceRowOpen: UE,
          TeamRaceRowBadgePlace: "top" === PE,
          TeamRaceRowLastBadgePlace: cE === mE.topPlaces
        }),
        children: [JE ? (0, RE.jsx)("button", {
          type: "button",
          className: OE()(HE, "TeamRaceRowButton"),
          "aria-expanded": UE,
          onClick: () => {
            DE(pE)
          },
          children: jE
        }) : (0, RE.jsx)("div", {
          className: HE,
          children: jE
        }), JE && UE && (0, RE.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, RE.jsx)(VE, {
            prizes: TE,
            piece: yE,
            onOpen: () => {
              qE(yE, XE)
            }
          }), (0, RE.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, RE.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Em(IE, TE, yE)
            }), "top" === PE && (0, RE.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, RE.jsx)(LE.d, {
                name: "award"
              }), " ", IE("teamRace:profileBadge")]
            }), (0, RE.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === PE && IE("teamRace:bootsGoTo", {
                team: bE
              }), "rest" !== PE && "skin" === yE && IE("teamRace:skinGoesTo", {
                team: bE,
                places: mE.prizePlaces
              }), "rest" !== PE && "boots" === yE && IE("teamRace:bootsEitherWay", {
                team: bE,
                places: mE.prizePlaces
              })]
            }), "rest" !== PE && "skin" === yE && (0, RE.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: IE("teamRace:bootsInsteadIfLoses", {
                team: bE,
                places: mE.prizePlaces,
                prize: Em(IE, TE, "boots")
              })
            }), "top" === PE && (0, RE.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: IE("teamRace:badgeEitherWay", {
                team: bE,
                places: mE.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Pm(EE) {
      let {
        race: mE,
        teamState: XE,
        share: uE,
        lists: UE,
        shown: DE,
        openPrize: qE,
        openKey: CE,
        setOpenKey: IE,
        scrollMemory: cE
      } = EE;
      const {
        t: LE
      } = (0, lE.F)(), {
        team: ME,
        top: eE
      } = XE, AE = EE => {
        IE(ME, CE === EE ? null : EE)
      }, PE = "loaded" === UE, oE = PE && eE.some((EE => EE.isOwn)), JE = PE && mE.own.team === ME && !oE && mE.own.superGems > 0, TE = (0, pE.useRef)(null), yE = (0, pE.useRef)(null), bE = (0, pE.useRef)(!1);
      return (0, pE.useEffect)((() => {
        const EE = TE.current,
          mE = yE.current;
        if (bE.current || null === EE || 0 === EE.clientHeight) return;
        const XE = cE[ME];
        null !== XE ? (EE.scrollTop = XE, bE.current = !0) : null !== mE && (EE.scrollTop = mE.offsetTop - EE.offsetTop - EE.clientHeight / 2, bE.current = !0)
      }), [oE, DE, PE, cE, ME]), (0, RE.jsxs)("section", {
        className: OE()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", fE(ME)),
        children: [(0, RE.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, RE.jsx)(KE, {
            team: ME
          }), (0, RE.jsx)("span", {
            className: "TeamRaceListShare",
            children: LE("teamRace:share", {
              share: uE
            })
          })]
        }), !PE && (0, RE.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === UE ? LE("teamRace:leaderboardError") : (0, RE.jsx)(Dm.b, {})
        }), PE && 0 === eE.length && !JE && (0, RE.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: LE("teamRace:noScoreYet")
        }), PE && eE.length > 0 && (0, RE.jsx)("ol", {
          ref: TE,
          className: "SeasonGiftingRows",
          onScroll: EE => {
            cE[ME] = EE.currentTarget.scrollTop
          },
          children: eE.map((EE => (0, RE.jsx)(Am, {
            race: mE,
            team: ME,
            row: {
              place: EE.place,
              superGems: EE.superGems,
              isOwn: EE.isOwn,
              player: EE.player
            },
            rowKey: EE.place,
            open: CE === EE.place,
            toggle: AE,
            openPrize: qE,
            rowRef: EE.isOwn ? yE : void 0
          }, EE.place)))
        }), JE && (0, RE.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, RE.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, RE.jsx)(Am, {
              race: mE,
              team: ME,
              row: {
                place: mE.own.place,
                superGems: mE.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: Mm,
              open: CE === Mm,
              toggle: AE,
              openPrize: qE
            })
          }), (0, RE.jsx)(Lm, {
            race: mE
          })]
        })]
      })
    }

    function om(EE) {
      let {
        race: mE,
        lists: XE
      } = EE;
      const {
        t: uE
      } = (0, lE.F)(), [UE, DE] = (0, pE.useState)(mE.own.team), [qE, CE] = cm(mE, mE.own.team), [IE, cE] = (0, pE.useState)({
        sun: null,
        moon: null
      }), LE = (EE, mE) => {
        cE((XE => ({
          ...XE,
          [EE]: mE
        })))
      }, ME = (0, pE.useRef)({
        sun: null,
        moon: null
      }), eE = gE(mE);
      return null !== qE ? qE : (0, RE.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, RE.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, RE.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: uE("teamRace:leaderboard")
          }), null === mE.result && (0, RE.jsx)(xE, {
            race: mE
          })]
        }), (0, RE.jsx)(Cm.c, {
          className: "TeamRaceTabs",
          ariaLabel: uE("teamRace:teamTabs"),
          value: UE,
          onChange: DE,
          options: mE.teams.map(((EE, mE) => {
            let {
              team: XE
            } = EE;
            return {
              value: XE,
              label: (0, RE.jsxs)(RE.Fragment, {
                children: [(0, RE.jsx)(KE, {
                  team: XE
                }), " ", uE("teamRace:share", {
                  share: eE[mE]
                })]
              })
            }
          }))
        }), (0, RE.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: mE.teams.map(((EE, uE) => (0, RE.jsx)("div", {
            className: OE()("TeamRaceListSlot", {
              TeamRaceListShown: EE.team === UE
            }),
            children: (0, RE.jsx)(Pm, {
              race: mE,
              teamState: EE,
              share: eE[uE],
              lists: XE,
              shown: EE.team === UE,
              openPrize: CE,
              openKey: IE[EE.team],
              setOpenKey: LE,
              scrollMemory: ME.current
            })
          }, EE.team)))
        })]
      })
    }
    var Jm = XE(7172),
      Tm = XE(7180);

    function ym(EE) {
      (0, pE.useEffect)((() => {
        EE && qE.soundManager.play("exp_levelup", .6)
      }), [EE])
    }

    function bm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      UE.NotificationProvider.showCustomPopup({
        body: EE,
        middleScreenPopupClassName: OE()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: mE
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Hm(EE, mE) {
      null !== EE.result ? ((0, Jm.g)("result", EE.raceId, mE), hm(EE, EE.result, !0)) : (0, Jm.e)("intro", EE.raceId, mE) ? jm(EE) : ((0, Jm.g)("intro", EE.raceId, mE), bm((mE => (0, RE.jsx)(Qm, {
        race: EE,
        close: mE
      }))))
    }

    function hm(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      bm((uE => (0, RE.jsx)(Bm, {
        race: EE,
        result: mE,
        close: uE,
        sting: XE
      })))
    }

    function jm(EE) {
      bm((mE => (0, RE.jsx)(sm, {
        opened: EE,
        close: mE
      })))
    }

    function zm(EE) {
      let {
        opened: mE
      } = EE;
      const XE = (0, Tm.e)(!0, !0),
        uE = "loaded" === XE.status && XE.race.raceId === mE.raceId;
      return (0, RE.jsx)(om, {
        race: uE ? XE.race : mE,
        lists: uE ? "loaded" : "loading" === XE.status ? "loading" : "error"
      })
    }

    function Qm(EE) {
      let {
        race: mE,
        close: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: pE
      } = (0, lE.F)(), UE = mE.own.team, DE = BE(uE, UE), [qE, CE] = cm(mE, UE);
      if (ym(!0), null !== qE) return qE;
      const IE = EE => (0, lE.e)(pE.code, "teamRace:dates", EE, {
        day: "numeric",
        month: "short"
      });
      return (0, RE.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, RE.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: uE("teamRace:dates", {
            from: IE(mE.startsAtMs),
            to: IE(mE.endsAtMs)
          })
        }), (0, RE.jsxs)("div", {
          className: OE()("TeamRaceReveal", fE(UE)),
          children: [(0, RE.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, RE.jsx)(dE, {}), (0, RE.jsx)(sE.c, {
              team: UE,
              large: !0
            })]
          }), (0, RE.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: uE("teamRace:yourTeam", {
              team: DE
            })
          })]
        }), (0, RE.jsx)(WE, {
          race: mE
        }), (0, RE.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, RE.jsx)(Xm, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, RE.jsx)("div", {
          className: "TeamRaceLine",
          children: uE("teamRace:howItScores", {
            team: DE
          })
        }), (0, RE.jsx)(Om, {
          race: mE,
          team: UE,
          openPrize: CE
        }), (0, RE.jsx)(eE.o, {
          className: "TeamRaceAction",
          onClick: () => {
            XE(), jm(mE)
          },
          children: uE("teamRace:letsGo")
        })]
      })
    }

    function Sm(EE) {
      let {
        race: mE,
        close: XE,
        from: uE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)();
      return (0, RE.jsxs)(eE.V, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: uE
        },
        onClick: () => {
          XE(),
            function(EE) {
              bm((() => (0, RE.jsx)(zm, {
                opened: EE
              })), !0)
            }(mE)
        },
        children: [(0, RE.jsx)(LE.d, {
          name: "ranking-star"
        }), " ", OE("teamRace:leaderboard")]
      })
    }

    function im(EE) {
      let {
        race: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, lE.F)(), {
        team: pE,
        superGems: UE,
        place: DE
      } = mE.own, qE = BE(uE, pE);
      return (0, RE.jsxs)("div", {
        className: OE()("TeamRaceYou SmallTextBold", fE(pE)),
        children: [(0, RE.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, RE.jsx)(sE.c, {
            team: pE
          }), 0 === UE && uE("teamRace:yourTeam", {
            team: qE
          }), UE > 0 && (0, RE.jsxs)(RE.Fragment, {
            children: [(0, RE.jsx)(Xm, {
              labelKey: "teamRace:yourScore",
              gems: UE
            }), null !== DE && (0, RE.jsx)("span", {
              className: "TeamRacePlace",
              children: uE("teamRace:placeOnTeam", {
                place: DE.toLocaleString(),
                team: qE
              })
            })]
          })]
        }), (0, RE.jsx)(Sm, {
          race: mE,
          close: XE,
          from: "panel"
        }), (0, RE.jsx)(Lm, {
          race: mE
        })]
      })
    }

    function sm(EE) {
      let {
        opened: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, lE.F)(), OE = function(EE) {
        const mE = (0, Tm.e)(!0);
        return "loaded" === mE.status && mE.race.raceId === EE.raceId ? mE.race : EE
      }(mE), [pE, UE] = cm(OE, OE.own.team);
      return null !== pE ? pE : (0, RE.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, RE.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, RE.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: uE("teamRace:title")
          }), (0, RE.jsx)(xE, {
            race: OE
          })]
        }), (0, RE.jsx)(WE, {
          race: OE
        }), (0, RE.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, RE.jsx)(Xm, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, RE.jsx)(im, {
          race: OE,
          close: XE
        }), (0, RE.jsx)(Om, {
          race: OE,
          team: OE.own.team,
          openPrize: UE
        }), Date.now() < OE.endsAtMs && (0, RE.jsx)(eE.o, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            XE(), (0, ME.i)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: uE("teamRace:openStore")
        }), (0, RE.jsx)(lm, {
          race: OE,
          close: XE
        })]
      })
    }

    function Rm(EE) {
      let {
        race: mE,
        result: XE,
        className: uE
      } = EE;
      const {
        t: pE
      } = (0, lE.F)(), {
        team: UE,
        superGems: DE,
        place: qE
      } = mE.own, CE = !(XE.winningTeam === UE ? "top" === XE.ownPrize || "skin" === XE.ownPrize : "rest" === XE.ownPrize) && null !== qE && qE <= mE.prizePlaces, IE = null !== qE && !CE;
      return (0, RE.jsxs)("span", {
        className: OE()("TeamRaceFinalScore", uE, fE(UE)),
        children: [(0, RE.jsx)(Xm, {
          labelKey: "teamRace:yourScore",
          gems: DE
        }), IE && (0, RE.jsx)("span", {
          className: "TeamRacePlace",
          children: pE("teamRace:placeOnTeam", {
            place: qE.toLocaleString(),
            team: BE(pE, UE)
          })
        })]
      })
    }

    function Bm(EE) {
      let {
        race: mE,
        result: XE,
        close: uE,
        sting: pE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)(), {
        winningTeam: qE,
        ownPrize: ME,
        restPrizeTo: PE
      } = XE, {
        team: oE,
        superGems: JE
      } = mE.own, TE = qE === oE, yE = mE.prizes[oE], bE = BE(UE, oE), HE = tE(null !== ME && void 0 !== ME ? ME : "skin", yE), hE = Em(UE, yE, HE), jE = null === ME ? null : "boots" === HE ? yE.restPack : yE.topPack, zE = TE && "rest" === ME && !0 === XE.ownHyperPiece, {
        userContext: QE
      } = (0, AE.d)(), [SE, iE] = cm(mE, oE);
      return ym(pE && null !== ME), null !== SE ? SE : (0, RE.jsxs)("div", {
        className: OE()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !TE
        }),
        children: [(0, RE.jsxs)("div", {
          className: OE()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", fE(qE)),
          children: [TE && (0, RE.jsxs)(RE.Fragment, {
            children: [(0, RE.jsx)(LE.d, {
              name: "trophy"
            }), " ", UE("teamRace:won", {
              team: bE
            })]
          }), !TE && (0, RE.jsxs)(RE.Fragment, {
            children: [(0, RE.jsx)(sE.c, {
              team: qE
            }), " ", UE("teamRace:otherTeamWon", {
              team: BE(UE, qE)
            })]
          })]
        }), null !== ME && (0, RE.jsxs)(ZE, {
          prizes: yE,
          piece: HE,
          reveal: !0,
          name: hE,
          onOpen: () => {
            iE(HE)
          },
          children: [(0, RE.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: UE("teamRace:youGot")
          }), (0, RE.jsx)("div", {
            className: "TeamRaceHeroName",
            children: hE
          }), "top" === ME && (0, RE.jsx)(aE, {
            team: oE
          }), JE > 0 && (0, RE.jsx)(Rm, {
            className: "TeamRaceHeroScore",
            race: mE,
            result: XE
          })]
        }), zE && (0, RE.jsx)(Um, {
          prizes: yE,
          openPrize: iE
        }), (0, RE.jsx)(WE, {
          race: mE
        }), TE && null === ME && (0, RE.jsx)("div", {
          className: "TeamRaceLine",
          children: UE("spentDuringRace" === PE ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: bE
          })
        }), !TE && (0, RE.jsx)("div", {
          className: "TeamRaceLine",
          children: UE("teamRace:lostThanks", {
            team: bE
          })
        }), !TE && null === ME && JE > 0 && (0, RE.jsx)(Rm, {
          className: "TeamRaceLine",
          race: mE,
          result: XE
        }), !TE && null === ME && (0, RE.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: UE("teamRace:lostNoPrize")
        }), !TE && XE.ownBadge && (0, RE.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, RE.jsx)(aE, {
            team: oE
          }), UE("teamRace:lostBadge", {
            team: bE,
            places: mE.topPlaces
          })]
        }), (0, RE.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, RE.jsx)(Sm, {
            race: mE,
            close: uE,
            from: "result"
          }), (0, RE.jsx)(eE.o, {
            className: "TeamRaceAction",
            analyticsClick: null !== jE ? {
              id: "team_race.wear_it",
              value: null !== ME && void 0 !== ME ? ME : void 0
            } : void 0,
            onClick: () => {
              var EE;
              (uE(), null !== jE) && (! function(EE, mE) {
                for (const pE of mE) null !== pE && EE.addOwnedCosmeticPack(pE);
                const XE = EE.getOwnedCosmeticPacks(),
                  uE = Object.assign({}, ...mE.map((EE => {
                    var mE, XE;
                    return null !== (mE = null === EE ? null : null === (XE = (0, DE.l)(EE)) || void 0 === XE ? void 0 : XE.cosmetics) && void 0 !== mE ? mE : {}
                  }))),
                  OE = (0, IE.s)(EE, uE, XE);
                OE.length > 0 && (0, CE.d)(EE, OE)
              }(QE, [jE, zE && null !== (EE = yE.hyperPack) && void 0 !== EE ? EE : null]), (0, cE.d)("packGranted"))
            },
            children: UE(null !== jE ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38393: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      soundManager: () => SE,
      soundVolumes: () => jE
    });
    var uE = XE(13259),
      OE = XE(939),
      pE = XE(7917),
      lE = XE(13256),
      UE = XE(38398),
      DE = XE(38456),
      qE = XE(3359);

    function CE(EE) {
      return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
    }
    var IE = XE(475),
      cE = XE.n(IE),
      LE = XE(38453),
      ME = XE(33),
      eE = XE(25),
      AE = XE(38407),
      PE = XE(38410),
      oE = XE(38414),
      JE = XE(38422),
      TE = XE(38427),
      yE = XE(38439),
      bE = XE(38446),
      HE = XE(38448);
    const hE = new Set(["note"]),
      jE = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const zE = {
      stop: () => zE,
      fade: () => zE,
      rate: () => zE,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => zE,
      setPannerAttr: () => zE,
      setPosition: () => zE,
      setMuffle: () => zE
    };
    class QE {
      constructor(EE, mE) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
          src: [...(0, uE.k)(EE).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mE = this._howl.play(lE.b);
        EE && this._howl.loop(!0, mE);
        let XE = 1;
        (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
        const uE = {
          stop: () => {
            var EE;
            return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
          },
          fade: (EE, XE, OE) => {
            var pE;
            return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
          },
          rate: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.rate(EE, mE), uE
          },
          stopsAtOnce: () => this._howl.playing(mE) && !this._howl._playLock,
          isAlive: () => {
            const EE = this._howl._soundById(mE);
            return !this._loadFailed && !!EE && !EE._ended
          },
          getDurationMs: () => this._howl._soundById(mE) ? 1e3 * this._howl.duration(mE) / this._howl.rate(mE) : 0,
          getVolume: () => XE * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => XE,
          setRelativeVolume: EE => {
            if (EE > 1) throw new Error("Volume should be <= 1");
            XE = eE.e.get("soundOnFromAd") ? EE : 0;
            const OE = this.liveHowl();
            return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
          },
          setPannerAttr: EE => {
            let {
              coneInnerAngle: XE,
              coneOuterAngle: OE = 360,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            } = EE;
            return this._setPannerAttr({
              id: mE,
              coneInnerAngle: XE,
              coneOuterAngle: OE,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            }), uE
          },
          setPosition: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.pos(EE[2], EE[1], EE[0], mE), uE
          },
          setMuffle: EE => {
            const XE = this.liveHowl();
            return XE && (0, HE.c)(XE, mE, EE), uE
          }
        };
        return uE
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lE.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(EE) {
        this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
      }
      _setPannerAttr(EE) {
        let {
          id: mE,
          coneInnerAngle: XE = 360,
          coneOuterAngle: uE = 360,
          coneOuterGain: OE = 0,
          distanceModel: pE = "inverse",
          maxDistance: lE = 1e3,
          panningModel: UE = "HRTF",
          refDistance: DE = LE.f,
          rolloffFactor: qE = 1
        } = EE;
        const CE = this.liveHowl();
        if (null === CE) return;
        CE.pannerAttr({
          coneOuterAngle: uE
        }, mE);
        const IE = {
          coneInnerAngle: XE,
          coneOuterAngle: uE,
          coneOuterGain: OE,
          distanceModel: pE,
          maxDistance: lE,
          panningModel: UE,
          refDistance: DE,
          rolloffFactor: qE
        };
        CE.pannerAttr(IE, mE)
      }
    }
    const SE = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
          const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const XE of mE) XE.setGlobalVolume(EE)
        }))
      }
      play(EE, mE) {
        var XE;
        let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
          UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
          DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
          IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var ME;
        (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
        const eE = (0, uE.d)(EE),
          PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
        if (!pE) {
          const EE = PE.play(IE);
          return EE.setRelativeVolume(mE), EE
        }
        const oE = (0, qE.h)(),
          JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
          TE = oE.iW.Fy(oE.sG);
        if (!JE || cE().sqrDist(JE, TE) > UE * UE) return zE;
        let yE;
        if (!IE) {
          if (!this.spatialVoices.admit({
              group: hE.has(eE) ? null : (0, AE.j)(EE),
              loudness: (0, AE.f)(mE, cE().YD(JE, TE), DE),
              startMs: performance.now(),
              getDurationMs: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.getDurationMs()) && void 0 !== EE ? EE : 0
              },
              isAlive: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.isAlive()) && void 0 !== EE && EE
              },
              canStop: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.stopsAtOnce()) && void 0 !== EE && EE
              },
              stop: () => {
                var EE;
                null === (EE = yE) || void 0 === EE || EE.stop()
              }
            })) return zE
        }
        return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
          refDistance: DE
        }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
      }
      preload(EE) {
        const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
        if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
        for (const XE of mE) this.loadSound(this.stereoSounds, XE)
      }
      preloadAtIdle(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
        const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
        for (const OE of XE) this.idlePreloads.add(OE);
        const uE = this.idlePreloadGeneration;
        (0, oE.e)(XE, {
          ...mE,
          zu: () => uE !== this.idlePreloadGeneration,
          fetchFile: EE => {
            this.idlePreloads.delete(EE);
            try {
              return this.preload(EE), Promise.resolve()
            } catch (mE) {
              return Promise.reject(mE)
            }
          }
        })
      }
      loadSound(EE, mE) {
        const XE = EE[mE];
        if (XE) return XE;
        const OE = this.makeSound(EE, mE);
        for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
          var pE;
          EE[lE] || this.makeSound(EE, lE)
        }
        return OE
      }
      makeSound(EE, mE) {
        (0, TE.d)(mE);
        const XE = new QE(mE, eE.e.get("soundVolume"));
        return EE[mE] = XE, XE
      }
      freeSoundsAfterGame() {
        (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const EE of [this.stereoSounds, this.spatialSounds])
          for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);