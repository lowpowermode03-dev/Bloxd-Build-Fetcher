export const id = 284;
export const ids = [282, 284];
export const modules = {
  42605: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      openTeamRace: () => bw,
      showTeamRaceResult: () => Cw
    });
    iK(5507), iK(39995), iK(39997);
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(1496),
      VK = iK(1854),
      rK = iK(5921),
      QK = iK(39513),
      WK = iK(39494),
      UK = iK(5373),
      vK = iK(4860),
      sK = iK(1884),
      jK = iK(4029),
      tK = iK(1974),
      RK = iK(1606),
      cK = iK(1397),
      PK = iK(5300),
      uK = iK(5309),
      YK = iK(5444),
      qK = iK(1368);

    function gK(KK) {
      return (0, PK.B)() >= KK.endsAtMs
    }

    function IK(KK) {
      let {
        race: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, XK.C)();
      if ((0, uK.g)(!0), gK(wK)) {
        const KK = (0, XK.g)(pK.code, "teamRace:raceOver", wK.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, qK.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: iK("teamRace:raceOver", {
            date: KK
          })
        })
      }
      return (0, qK.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, qK.jsx)(sK.b, {
          name: "hourglass"
        }), (0, qK.jsx)(YK.g, {
          toTime: wK.endsAtMs,
          short: !0,
          now: PK.B
        })]
      })
    }
    iK(5982);
    var LK = iK(2836),
      HK = iK(4794),
      hK = iK(5721),
      NK = iK(3135),
      bK = iK(2083),
      CK = iK(4960),
      DK = iK(5766),
      JK = iK(4942),
      MK = iK(4844),
      OK = iK(39974),
      dK = iK(4031),
      fK = iK(1995),
      eK = iK(7843);

    function oK(KK, wK) {
      return KK(`teamRace:team_${wK}`)
    }

    function FK(KK) {
      return `TeamRaceTeam-${KK}`
    }

    function ZK(KK) {
      let {
        team: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)();
      return (0, qK.jsxs)("span", {
        className: aK()("TeamRaceTeamName", FK(wK)),
        children: [(0, qK.jsx)(eK.e, {
          team: wK
        }), " ", oK(iK, wK)]
      })
    }

    function xK(KK) {
      const [wK, iK] = KK.teams, pK = wK.superGems + iK.superGems;
      if (pK <= 0 || wK.superGems === iK.superGems) return [50, 50];
      const aK = wK.superGems > iK.superGems,
        [AK, XK] = aK ? [wK.superGems, iK.superGems] : [iK.superGems, wK.superGems],
        VK = XK > 0 ? Math.min(Math.ceil(100 * AK / pK), 99) : 100;
      return aK ? [VK, 100 - VK] : [100 - VK, VK]
    }

    function yK(KK) {
      let {
        race: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)(), [pK, VK] = wK.teams, rK = xK(wK), QK = rK[0], [WK, UK] = (0, AK.useState)(50);
      return (0, AK.useEffect)((() => {
        const KK = requestAnimationFrame((() => {
          UK(QK)
        }));
        return () => {
          cancelAnimationFrame(KK)
        }
      }), [QK]), (0, qK.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, qK.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: wK.teams.map(((KK, pK) => {
            let {
              team: XK
            } = KK;
            return (0, qK.jsxs)(AK.Fragment, {
              children: [1 === pK && (0, qK.jsx)("div", {
                className: "TeamRaceVs",
                children: iK("teamRace:vs")
              }), (0, qK.jsxs)("div", {
                className: aK()("TeamRaceCrest", FK(XK), {
                  TeamRaceCrestOwn: XK === wK.own.team
                }),
                children: [(0, qK.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, qK.jsx)(eK.e, {
                    team: XK,
                    large: !0
                  })
                }), (0, qK.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, qK.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: oK(iK, XK)
                  }), (0, qK.jsx)("span", {
                    className: "TeamRaceShare",
                    children: iK("teamRace:share", {
                      share: rK[pK]
                    })
                  })]
                })]
              })]
            }, XK)
          }))
        }), (0, qK.jsxs)("div", {
          className: aK()("TeamRaceTugBar", FK(VK.team)),
          role: "img",
          "aria-label": iK("teamRace:sharesA11y", {
            first: oK(iK, pK.team),
            firstShare: rK[0],
            second: oK(iK, VK.team),
            secondShare: rK[1]
          }),
          children: [(0, qK.jsx)("div", {
            className: aK()("TeamRaceTugFill", FK(pK.team)),
            style: {
              transform: `scaleX(${WK/100})`
            }
          }), (0, qK.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${WK}%)`
            }
          })]
        })]
      })
    }
    const zK = "nova",
      SK = "hands_0";

    function mK(KK) {
      var wK;
      return null !== (wK = KK.hyperPack) && void 0 !== wK ? wK : null
    }

    function TK(KK, wK) {
      return "gloves" === wK ? {
        pack: mK(KK),
        cut: !1
      } : "boots" === wK && null !== KK.restPack ? {
        pack: KK.restPack,
        cut: !1
      } : {
        pack: KK.topPack,
        cut: "boots" === wK
      }
    }

    function GK(KK, wK) {
      return null === TK(KK, wK).pack
    }

    function EK(KK, wK) {
      var iK, pK;
      if ("gloves" === wK) {
        var aK, AK;
        const wK = mK(KK);
        return null !== (aK = null === wK ? null : null === (AK = (0, rK.m)(wK)) || void 0 === AK ? void 0 : AK.cosmetics) && void 0 !== aK ? aK : {
          hands: SK
        }
      }
      const {
        pack: XK,
        cut: VK
      } = TK(KK, wK), QK = null !== (iK = null === XK ? null : null === (pK = (0, rK.m)(XK)) || void 0 === pK ? void 0 : pK.cosmetics) && void 0 !== iK ? iK : bK.d[zK].cosmetics;
      return VK ? {
        shoes: QK.shoes
      } : QK
    }

    function kK(KK) {
      var wK;
      let {
        prizes: iK,
        piece: pK,
        className: AK,
        onOpen: VK
      } = KK;
      const {
        t: rK
      } = (0, XK.C)(), {
        pack: QK,
        cut: WK
      } = TK(iK, pK), UK = "gloves" === pK ? function(KK) {
        var wK, iK;
        const pK = mK(KK);
        return null !== (wK = null !== (iK = null === pK ? null : (0, DK.d)(pK)) && void 0 !== iK ? iK : (0, DK.e)("hands", SK)) && void 0 !== wK ? wK : (0, dK.k)(zK)
      }(iK) : null !== (wK = null === QK ? null : (0, DK.d)(QK)) && void 0 !== wK ? wK : (0, dK.k)(zK), vK = aK()("TeamRaceArt", AK, {
        TeamRaceArtFeet: WK
      }), jK = (0, qK.jsx)("img", {
        src: UK,
        alt: "",
        draggable: !1
      });
      return void 0 === VK ? (0, qK.jsx)("div", {
        className: vK,
        children: jK
      }) : (0, qK.jsxs)("button", {
        type: "button",
        className: aK()(vK, "TeamRaceArtButton"),
        "aria-label": rK("teamRace:seePrize"),
        onClick: VK,
        children: [jK, (0, qK.jsx)(sK.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function lK(KK, wK) {
      const {
        topPack: iK,
        restPack: pK
      } = KK, aK = mK(KK);
      return (0, AK.useMemo)((() => ({
        cosmetics: EK({
          topPack: iK,
          restPack: pK,
          hyperPack: aK
        }, wK),
        emote: null
      })), [iK, pK, aK, wK])
    }

    function nK(KK) {
      let {
        prizes: wK,
        piece: iK,
        name: pK
      } = KK;
      const aK = lK(wK, iK);
      return (0, qK.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": pK,
        children: (0, qK.jsx)(OK.b, {
          outfit: aK,
          fallback: (0, qK.jsx)(kK, {
            prizes: wK,
            piece: iK,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function BK(KK, wK) {
      return "gloves" === wK || "boots" === wK && (null !== KK.restPack || null === KK.topPack)
    }

    function Kw(KK) {
      let {
        prizes: wK,
        piece: iK,
        reveal: pK = !1,
        onOpen: VK,
        name: rK = "",
        children: QK
      } = KK;
      const {
        t: WK
      } = (0, XK.C)(), UK = (0, AK.useRef)(null);
      return (0, fK.b)(UK), (0, qK.jsxs)("div", {
        className: aK()("TeamRaceHero", {
          TeamRaceHeroReveal: pK
        }),
        children: [(0, qK.jsx)("div", {
          ref: UK,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), pK && (0, qK.jsx)(ww, {}), pK && BK(wK, iK) ? (0, qK.jsx)(nK, {
          prizes: wK,
          piece: iK,
          name: rK
        }) : (0, qK.jsx)(kK, {
          prizes: wK,
          piece: iK,
          className: "TeamRaceHeroArt",
          onOpen: VK
        }), GK(wK, iK) && (0, qK.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: WK("teamRace:artComingSoon")
        }), void 0 !== QK && (0, qK.jsx)("div", {
          className: "TeamRaceHeroText",
          children: QK
        })]
      })
    }

    function ww() {
      return (0, qK.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((KK, wK) => (0, qK.jsx)("span", {
          style: {
            transform: `rotate(${45*wK}deg)`
          }
        }, wK)))
      })
    }

    function iw(KK) {
      let {
        team: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)();
      return (0, qK.jsxs)("span", {
        className: aK()("TeamRaceBadge", FK(wK)),
        children: [(0, qK.jsx)(sK.b, {
          name: "award"
        }), iK("teamRace:profileBadge")]
      })
    }

    function pw(KK, wK) {
      return "rest" !== KK && (0, CK.g)(wK) ? "skin" : "boots"
    }

    function aw(KK, wK, iK) {
      return "gloves" === iK ? function(KK, wK) {
        return null === wK ? KK("teamRace:skinGloves") : (0, MK.k)(wK)
      }(KK, mK(wK)) : "boots" === iK ? function(KK, wK) {
        return null === wK ? KK("teamRace:skinBoots") : (0, MK.k)(wK)
      }(KK, wK.restPack) : function(KK, wK) {
        return null === wK ? KK("teamRace:fullSkin") : (0, MK.k)(wK)
      }(KK, wK.topPack)
    }
    const Aw = "\0";

    function Xw(KK) {
      let {
        labelKey: wK,
        gems: iK,
        options: pK
      } = KK;
      const {
        t: aK
      } = (0, XK.C)(), [AK, VK = ""] = aK(wK, {
        ...pK,
        gems: Aw
      }).split(Aw).map((KK => KK.replace(/^ | $/g, "\xa0")));
      return (0, qK.jsxs)(qK.Fragment, {
        children: [AK, void 0 === iK ? (0, qK.jsx)(JK.n, {}) : (0, qK.jsx)(JK.k, {
          amount: iK
        }), VK]
      })
    }

    function Vw(KK, wK) {
      return null !== wK && wK <= KK.topPlaces ? "top" : null !== wK && wK <= KK.prizePlaces ? "skin" : "rest"
    }

    function rw(KK) {
      var wK, iK;
      let {
        race: pK,
        team: aK,
        openPrize: AK
      } = KK;
      const {
        t: VK
      } = (0, XK.C)(), rK = pK.prizes[aK], QK = oK(VK, aK), WK = null === pK.result && pK.own.team === aK && pK.own.superGems > 0 ? pw(Vw(pK, pK.own.place), rK) : null, UK = (0, CK.g)(rK), vK = UK ? [{
        piece: "skin",
        title: VK("teamRace:topPlayers", {
          places: pK.prizePlaces
        })
      }, {
        piece: "boots",
        title: VK("teamRace:everyoneElse", {
          places: pK.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: VK("teamRace:everyoneOnTeam", {
          places: pK.prizePlaces
        })
      }];
      return null !== (null !== (wK = pK.hyperBonus) && void 0 !== wK ? wK : null) && null !== (null !== (iK = rK.hyperPack) && void 0 !== iK ? iK : null) && vK.push({
        piece: "gloves",
        title: UK ? VK("teamRace:hyperRest") : VK("teamRace:hyperRestNoSkin", {
          places: pK.prizePlaces
        })
      }), (0, qK.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, qK.jsx)(Kw, {
          prizes: rK,
          piece: UK ? "skin" : "boots",
          onOpen: () => {
            AK(UK ? "skin" : "boots")
          },
          children: (0, qK.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, qK.jsx)(eK.e, {
              team: aK
            }), " ", VK("teamRace:ifTeamWins", {
              team: QK
            })]
          })
        }), (0, qK.jsx)("div", {
          className: "TeamRaceTiers",
          children: vK.map((KK => {
            let {
              piece: wK,
              title: iK
            } = KK;
            return (0, qK.jsx)(Qw, {
              prizes: rK,
              piece: wK,
              title: iK,
              own: WK === wK,
              onOpen: AK
            }, wK)
          }))
        })]
      })
    }

    function Qw(KK) {
      let {
        prizes: wK,
        piece: iK,
        title: pK,
        own: AK = !1,
        className: VK,
        onOpen: rK
      } = KK;
      const {
        t: QK
      } = (0, XK.C)(), WK = aw(QK, wK, iK);
      return (0, qK.jsxs)("button", {
        type: "button",
        className: aK()("TeamRaceTier", `TeamRaceTier-${iK}`, VK, {
          TeamRaceTierOwn: AK
        }),
        "aria-label": `${pK}: ${WK}. ${QK("teamRace:seePrize")}`,
        onClick: () => {
          rK(iK)
        },
        children: [(0, qK.jsx)(kK, {
          prizes: wK,
          piece: iK
        }), (0, qK.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, qK.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: pK
          }), (0, qK.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: WK
          })]
        }), (0, qK.jsx)(sK.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), AK && (0, qK.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: QK("teamRace:you")
        })]
      })
    }

    function Ww(KK) {
      var wK;
      let {
        race: iK,
        close: pK
      } = KK;
      (0, LK.usePurchasesAllowed)(), (0, hK.h)();
      const aK = null !== (wK = iK.hyperBonus) && void 0 !== wK ? wK : null;
      return null === aK || gK(iK) ? null : aK.subscribed ? (0, qK.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, qK.jsx)(Xw, {
          labelKey: "teamRace:hyperYours",
          gems: aK.dailySuperGems
        })
      }) : (0, HK.m)() && (0, LK.subscriptionsSold)() ? (0, qK.jsx)(NK.c, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          pK(), (0, HK.v)(void 0, "teamRaceHyperRank")
        },
        children: (0, qK.jsx)(Xw, {
          labelKey: "teamRace:hyperAdds",
          gems: aK.dailySuperGems
        })
      }) : null
    }

    function Uw(KK) {
      let {
        prizes: wK,
        openPrize: iK
      } = KK;
      const {
        t: pK
      } = (0, XK.C)();
      return (0, qK.jsx)(Qw, {
        prizes: wK,
        piece: "gloves",
        title: pK("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: iK
      })
    }
    var vw = iK(1988),
      sw = iK(3406),
      jw = iK(5819);

    function tw(KK) {
      let {
        race: wK,
        team: iK,
        piece: pK,
        back: AK
      } = KK;
      const {
        t: VK
      } = (0, XK.C)(), rK = wK.prizes[iK], QK = oK(VK, iK), WK = lK(rK, pK), UK = (0, CK.g)(rK), vK = pK === (UK ? "skin" : "boots");
      return (0, qK.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, qK.jsx)(RK.d, {
          children: aw(VK, rK, pK)
        }), (0, qK.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, qK.jsx)(OK.b, {
            outfit: WK
          }), GK(rK, pK) && (0, qK.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: VK("teamRace:artComingSoon")
          })]
        }), null === wK.result && (0, qK.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === pK && VK(UK ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: QK
          }), "boots" === pK && (0, qK.jsx)("span", {
            children: VK("teamRace:bootsLosingTop", {
              team: QK,
              places: wK.prizePlaces
            })
          }), "skin" === pK && VK("teamRace:skinGoesTo", {
            team: QK,
            places: wK.prizePlaces
          }), "gloves" === pK && VK("teamRace:glovesGoTo", {
            team: QK,
            places: wK.prizePlaces
          }), vK && (0, qK.jsxs)("span", {
            className: aK()("TeamRacePrizeDetailBadge", FK(iK)),
            children: [(0, qK.jsx)(sK.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, qK.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, qK.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: VK("teamRace:profileBadge")
              }), VK("teamRace:badgeGoesTo", {
                team: QK,
                places: wK.topPlaces
              })]
            })]
          })]
        }), (0, qK.jsx)(tK._, {
          className: "TeamRaceAction",
          onClick: AK,
          children: VK("teamRace:back")
        })]
      })
    }

    function Rw(KK, wK) {
      const [iK, pK] = (0, AK.useState)(null);
      return [null === iK ? null : (0, qK.jsx)(tw, {
        race: KK,
        team: iK.team,
        piece: iK.piece,
        back: () => {
          pK(null)
        }
      }), function(KK) {
        pK({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wK,
          piece: KK
        })
      }]
    }

    function Pw(KK) {
      let {
        race: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)(), {
        team: pK,
        place: aK,
        prizeCutoff: AK,
        superGems: VK
      } = wK.own, rK = oK(iK, pK);
      if (null !== wK.result) return null;
      if (VK > 0 && "rest" !== Vw(wK, aK) || null === AK) return null;
      const QK = Math.max(AK - VK + 1, 1);
      return (0, qK.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, qK.jsx)(Xw, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: QK,
          options: {
            team: rK,
            places: wK.prizePlaces
          }
        })
      })
    }
    const uw = -1,
      Yw = ["gold", "silver", "bronze"];

    function qw(KK) {
      let {
        race: wK,
        team: iK,
        row: pK,
        rowKey: AK,
        open: VK,
        toggle: rK,
        openPrize: QK,
        rowRef: WK
      } = KK;
      const {
        t: UK
      } = (0, XK.C)(), {
        place: vK,
        superGems: jK,
        isOwn: tK,
        player: RK
      } = pK, cK = Vw(wK, vK), PK = null !== vK && vK <= Yw.length ? Yw[vK - 1] : null, uK = null === wK.result, YK = wK.prizes[iK], gK = pw(cK, YK), IK = oK(UK, iK), LK = aK()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: tK,
        SeasonGiftingOwnRow: null === RK
      }), HK = (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)("span", {
          className: aK()("SeasonGiftingRank", {
            TeamRaceMedal: null !== PK
          }, null !== PK && `TeamRaceMedal-${PK}`),
          children: null === vK ? "-" : vK.toLocaleString()
        }), null === RK ? (0, qK.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: UK("teamRace:you")
        }) : (0, qK.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, qK.jsx)(sw.c, {
            playerSocialPreview: {
              ...RK,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !uK
          })
        }), (0, qK.jsx)(JK.k, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: jK
        })]
      });
      return (0, qK.jsxs)("li", {
        ref: WK,
        className: aK()("TeamRaceRow", {
          TeamRaceRowOpen: VK,
          TeamRaceRowBadgePlace: "top" === cK,
          TeamRaceRowLastBadgePlace: vK === wK.topPlaces
        }),
        children: [uK ? (0, qK.jsx)("button", {
          type: "button",
          className: aK()(LK, "TeamRaceRowButton"),
          "aria-expanded": VK,
          onClick: () => {
            rK(AK)
          },
          children: HK
        }) : (0, qK.jsx)("div", {
          className: LK,
          children: HK
        }), uK && VK && (0, qK.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, qK.jsx)(kK, {
            prizes: YK,
            piece: gK,
            onOpen: () => {
              QK(gK, iK)
            }
          }), (0, qK.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, qK.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: aw(UK, YK, gK)
            }), "top" === cK && (0, qK.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, qK.jsx)(sK.b, {
                name: "award"
              }), " ", UK("teamRace:profileBadge")]
            }), (0, qK.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === cK && UK("teamRace:bootsGoTo", {
                team: IK
              }), "rest" !== cK && "skin" === gK && UK("teamRace:skinGoesTo", {
                team: IK,
                places: wK.prizePlaces
              }), "rest" !== cK && "boots" === gK && UK("teamRace:bootsEitherWay", {
                team: IK,
                places: wK.prizePlaces
              })]
            }), "rest" !== cK && "skin" === gK && (0, qK.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: UK("teamRace:bootsInsteadIfLoses", {
                team: IK,
                places: wK.prizePlaces,
                prize: aw(UK, YK, "boots")
              })
            }), "top" === cK && (0, qK.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: UK("teamRace:badgeEitherWay", {
                team: IK,
                places: wK.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function gw(KK) {
      let {
        race: wK,
        teamState: iK,
        share: pK,
        lists: VK,
        shown: rK,
        openPrize: QK,
        openKey: WK,
        setOpenKey: UK,
        scrollMemory: vK
      } = KK;
      const {
        t: sK
      } = (0, XK.C)(), {
        team: jK,
        top: tK
      } = iK, RK = KK => {
        UK(jK, WK === KK ? null : KK)
      }, cK = "loaded" === VK, PK = cK && tK.some((KK => KK.isOwn)), uK = cK && wK.own.team === jK && !PK && wK.own.superGems > 0, YK = (0, AK.useRef)(null), gK = (0, AK.useRef)(null), IK = (0, AK.useRef)(!1);
      return (0, AK.useEffect)((() => {
        const KK = YK.current,
          wK = gK.current;
        if (IK.current || null === KK || 0 === KK.clientHeight) return;
        const iK = vK[jK];
        null !== iK ? (KK.scrollTop = iK, IK.current = !0) : null !== wK && (KK.scrollTop = wK.offsetTop - KK.offsetTop - KK.clientHeight / 2, IK.current = !0)
      }), [PK, rK, cK, vK, jK]), (0, qK.jsxs)("section", {
        className: aK()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", FK(jK)),
        children: [(0, qK.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, qK.jsx)(ZK, {
            team: jK
          }), (0, qK.jsx)("span", {
            className: "TeamRaceListShare",
            children: sK("teamRace:share", {
              share: pK
            })
          })]
        }), !cK && (0, qK.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === VK ? sK("teamRace:leaderboardError") : (0, qK.jsx)(vw.e, {})
        }), cK && 0 === tK.length && !uK && (0, qK.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: sK("teamRace:noScoreYet")
        }), cK && tK.length > 0 && (0, qK.jsx)("ol", {
          ref: YK,
          className: "SeasonGiftingRows",
          onScroll: KK => {
            vK[jK] = KK.currentTarget.scrollTop
          },
          children: tK.map((KK => (0, qK.jsx)(qw, {
            race: wK,
            team: jK,
            row: {
              place: KK.place,
              superGems: KK.superGems,
              isOwn: KK.isOwn,
              player: KK.player
            },
            rowKey: KK.place,
            open: WK === KK.place,
            toggle: RK,
            openPrize: QK,
            rowRef: KK.isOwn ? gK : void 0
          }, KK.place)))
        }), uK && (0, qK.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, qK.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, qK.jsx)(qw, {
              race: wK,
              team: jK,
              row: {
                place: wK.own.place,
                superGems: wK.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: uw,
              open: WK === uw,
              toggle: RK,
              openPrize: QK
            })
          }), (0, qK.jsx)(Pw, {
            race: wK
          })]
        })]
      })
    }

    function Iw(KK) {
      let {
        race: wK,
        lists: iK
      } = KK;
      const {
        t: pK
      } = (0, XK.C)(), [VK, rK] = (0, AK.useState)(wK.own.team), [QK, WK] = Rw(wK, wK.own.team), [UK, vK] = (0, AK.useState)({
        sun: null,
        moon: null
      }), sK = (KK, wK) => {
        vK((iK => ({
          ...iK,
          [KK]: wK
        })))
      }, jK = (0, AK.useRef)({
        sun: null,
        moon: null
      }), tK = xK(wK);
      return null !== QK ? QK : (0, qK.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, qK.jsxs)(RK.d, {
          className: "TeamRaceHead",
          children: [(0, qK.jsx)("span", {
            children: pK("teamRace:leaderboard")
          }), null === wK.result && (0, qK.jsx)(IK, {
            race: wK
          })]
        }), (0, qK.jsx)(jw.e, {
          className: "TeamRaceTabs",
          ariaLabel: pK("teamRace:teamTabs"),
          value: VK,
          onChange: rK,
          options: wK.teams.map(((KK, wK) => {
            let {
              team: iK
            } = KK;
            return {
              value: iK,
              label: (0, qK.jsxs)(qK.Fragment, {
                children: [(0, qK.jsx)(ZK, {
                  team: iK
                }), " ", pK("teamRace:share", {
                  share: tK[wK]
                })]
              })
            }
          }))
        }), (0, qK.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: wK.teams.map(((KK, pK) => (0, qK.jsx)("div", {
            className: aK()("TeamRaceListSlot", {
              TeamRaceListShown: KK.team === VK
            }),
            children: (0, qK.jsx)(gw, {
              race: wK,
              teamState: KK,
              share: tK[pK],
              lists: iK,
              shown: KK.team === VK,
              openPrize: WK,
              openKey: UK[KK.team],
              setOpenKey: sK,
              scrollMemory: jK.current
            })
          }, KK.team)))
        })]
      })
    }
    var Lw = iK(7851),
      Hw = iK(7854);

    function hw(KK) {
      (0, AK.useEffect)((() => {
        KK && QK.soundManager.play("exp_levelup", .6)
      }), [KK])
    }

    function Nw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      VK.NotificationProvider.showCustomPopup({
        body: KK,
        middleScreenPopupClassName: aK()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: wK
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function bw(KK, wK) {
      null !== KK.result ? ((0, Lw.d)("result", KK.raceId, wK), Cw(KK, KK.result, !0)) : (0, Lw.c)("intro", KK.raceId, wK) ? Dw(KK) : ((0, Lw.d)("intro", KK.raceId, wK), Nw((wK => (0, qK.jsx)(Mw, {
        race: KK,
        close: wK
      }))))
    }

    function Cw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Nw((pK => (0, qK.jsx)(ow, {
        race: KK,
        result: wK,
        close: pK,
        sting: iK
      })))
    }

    function Dw(KK) {
      Nw((wK => (0, qK.jsx)(fw, {
        opened: KK,
        close: wK
      })))
    }

    function Jw(KK) {
      let {
        opened: wK
      } = KK;
      const iK = (0, Hw.d)(!0, !0),
        pK = "loaded" === iK.status && iK.race.raceId === wK.raceId;
      return (0, qK.jsx)(Iw, {
        race: pK ? iK.race : wK,
        lists: pK ? "loaded" : "loading" === iK.status ? "loading" : "error"
      })
    }

    function Mw(KK) {
      let {
        race: wK,
        close: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: AK
      } = (0, XK.C)(), VK = wK.own.team, rK = oK(pK, VK), [QK, WK] = Rw(wK, VK);
      if (hw(!0), null !== QK) return QK;
      const UK = KK => (0, XK.g)(AK.code, "teamRace:dates", KK, {
        day: "numeric",
        month: "short"
      });
      return (0, qK.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, qK.jsxs)(RK.d, {
          children: [(0, qK.jsx)("div", {
            className: "TeamRaceKicker",
            children: pK("teamRace:dates", {
              from: UK(wK.startsAtMs),
              to: UK(wK.endsAtMs)
            })
          }), (0, qK.jsxs)("div", {
            className: aK()("TeamRaceReveal", FK(VK)),
            children: [(0, qK.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, qK.jsx)(ww, {}), (0, qK.jsx)(eK.e, {
                team: VK,
                large: !0
              })]
            }), (0, qK.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: pK("teamRace:yourTeam", {
                team: rK
              })
            })]
          })]
        }), (0, qK.jsx)(yK, {
          race: wK
        }), (0, qK.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, qK.jsx)(Xw, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, qK.jsx)("div", {
          className: "TeamRaceLine",
          children: pK("teamRace:howItScores", {
            team: rK
          })
        }), (0, qK.jsx)(rw, {
          race: wK,
          team: VK,
          openPrize: WK
        }), (0, qK.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, qK.jsx)(tK.k, {
            className: "TeamRaceAction",
            onClick: () => {
              iK(), Dw(wK)
            },
            children: pK("teamRace:letsGo")
          })
        })]
      })
    }

    function Ow(KK) {
      let {
        race: wK,
        close: iK,
        from: pK
      } = KK;
      const {
        t: aK
      } = (0, XK.C)();
      return (0, qK.jsxs)(tK._, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: pK
        },
        onClick: () => {
          iK(),
            function(KK) {
              Nw((() => (0, qK.jsx)(Jw, {
                opened: KK
              })), !0)
            }(wK)
        },
        children: [(0, qK.jsx)(sK.b, {
          name: "ranking-star"
        }), " ", aK("teamRace:leaderboard")]
      })
    }

    function dw(KK) {
      let {
        race: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, XK.C)(), {
        team: AK,
        superGems: VK,
        place: rK
      } = wK.own, QK = oK(pK, AK);
      return (0, qK.jsxs)("div", {
        className: aK()("TeamRaceYou SmallTextBold", FK(AK)),
        children: [(0, qK.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, qK.jsx)(eK.e, {
            team: AK
          }), 0 === VK && pK("teamRace:yourTeam", {
            team: QK
          }), VK > 0 && (0, qK.jsxs)(qK.Fragment, {
            children: [(0, qK.jsx)(Xw, {
              labelKey: "teamRace:yourScore",
              gems: VK
            }), null !== rK && (0, qK.jsx)("span", {
              className: "TeamRacePlace",
              children: pK("teamRace:placeOnTeam", {
                place: rK.toLocaleString(),
                team: QK
              })
            })]
          })]
        }), (0, qK.jsx)(Ow, {
          race: wK,
          close: iK,
          from: "panel"
        }), (0, qK.jsx)(Pw, {
          race: wK
        })]
      })
    }

    function fw(KK) {
      let {
        opened: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, XK.C)(), aK = function(KK) {
        const wK = (0, Hw.d)(!0);
        return "loaded" === wK.status && wK.race.raceId === KK.raceId ? wK.race : KK
      }(wK), [AK, VK] = Rw(aK, aK.own.team);
      return null !== AK ? AK : (0, qK.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, qK.jsxs)(RK.d, {
          className: "TeamRaceHead",
          children: [(0, qK.jsx)("span", {
            children: pK("teamRace:title")
          }), (0, qK.jsx)(IK, {
            race: aK
          })]
        }), (0, qK.jsx)(yK, {
          race: aK
        }), (0, qK.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, qK.jsx)(Xw, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, qK.jsx)(dw, {
          race: aK,
          close: iK
        }), (0, qK.jsx)(rw, {
          race: aK,
          team: aK.own.team,
          openPrize: VK
        }), !gK(aK) && (0, qK.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, qK.jsx)(tK.k, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              iK(), (0, jK.r)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: pK("teamRace:openStore")
          })
        }), (0, qK.jsx)(Ww, {
          race: aK,
          close: iK
        })]
      })
    }

    function ew(KK) {
      let {
        race: wK,
        result: iK,
        className: pK
      } = KK;
      const {
        t: AK
      } = (0, XK.C)(), {
        team: VK,
        superGems: rK,
        place: QK
      } = wK.own, WK = !(iK.winningTeam === VK ? "top" === iK.ownPrize || "skin" === iK.ownPrize : "rest" === iK.ownPrize) && null !== QK && QK <= wK.prizePlaces, UK = null !== QK && !WK;
      return (0, qK.jsxs)("span", {
        className: aK()("TeamRaceFinalScore", pK, FK(VK)),
        children: [(0, qK.jsx)(Xw, {
          labelKey: "teamRace:yourScore",
          gems: rK
        }), UK && (0, qK.jsx)("span", {
          className: "TeamRacePlace",
          children: AK("teamRace:placeOnTeam", {
            place: QK.toLocaleString(),
            team: oK(AK, VK)
          })
        })]
      })
    }

    function ow(KK) {
      let {
        race: wK,
        result: iK,
        close: pK,
        sting: AK
      } = KK;
      const {
        t: VK
      } = (0, XK.C)(), {
        winningTeam: QK,
        ownPrize: jK,
        restPrizeTo: PK
      } = iK, {
        team: uK,
        superGems: YK
      } = wK.own, gK = QK === uK, IK = wK.prizes[uK], LK = oK(VK, uK), HK = pw(null !== jK && void 0 !== jK ? jK : "skin", IK), hK = aw(VK, IK, HK), NK = null === jK ? null : "boots" === HK ? IK.restPack : IK.topPack, bK = gK && "rest" === jK && !0 === iK.ownHyperPiece, {
        userContext: CK
      } = (0, cK.c)(), [DK, JK] = Rw(wK, uK);
      return hw(AK && null !== jK), null !== DK ? DK : (0, qK.jsxs)("div", {
        className: aK()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !gK
        }),
        children: [(0, qK.jsx)(RK.d, {
          children: (0, qK.jsxs)("div", {
            className: aK()("TeamRaceOwnTeam TeamRaceResultTitle", FK(QK)),
            children: [gK && (0, qK.jsxs)(qK.Fragment, {
              children: [(0, qK.jsx)(sK.b, {
                name: "trophy"
              }), " ", VK("teamRace:won", {
                team: LK
              })]
            }), !gK && (0, qK.jsxs)(qK.Fragment, {
              children: [(0, qK.jsx)(eK.e, {
                team: QK
              }), " ", VK("teamRace:otherTeamWon", {
                team: oK(VK, QK)
              })]
            })]
          })
        }), null !== jK && (0, qK.jsxs)(Kw, {
          prizes: IK,
          piece: HK,
          reveal: !0,
          name: hK,
          onOpen: () => {
            JK(HK)
          },
          children: [(0, qK.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: VK("teamRace:youGot")
          }), (0, qK.jsx)("div", {
            className: "TeamRaceHeroName",
            children: hK
          }), "top" === jK && (0, qK.jsx)(iw, {
            team: uK
          }), YK > 0 && (0, qK.jsx)(ew, {
            className: "TeamRaceHeroScore",
            race: wK,
            result: iK
          })]
        }), bK && (0, qK.jsx)(Uw, {
          prizes: IK,
          openPrize: JK
        }), (0, qK.jsx)(yK, {
          race: wK
        }), gK && null === jK && (0, qK.jsx)("div", {
          className: "TeamRaceLine",
          children: VK("spentDuringRace" === PK ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: LK
          })
        }), !gK && (0, qK.jsx)("div", {
          className: "TeamRaceLine",
          children: VK("teamRace:lostThanks", {
            team: LK
          })
        }), !gK && null === jK && YK > 0 && (0, qK.jsx)(ew, {
          className: "TeamRaceLine",
          race: wK,
          result: iK
        }), !gK && null === jK && (0, qK.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: VK("teamRace:lostNoPrize")
        }), !gK && iK.ownBadge && (0, qK.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, qK.jsx)(iw, {
            team: uK
          }), VK("teamRace:lostBadge", {
            team: LK,
            places: wK.topPlaces
          })]
        }), (0, qK.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, qK.jsx)(Ow, {
            race: wK,
            close: pK,
            from: "result"
          }), (0, qK.jsx)(tK.k, {
            className: "TeamRaceAction",
            analyticsClick: null !== NK ? {
              id: "team_race.wear_it",
              value: null !== jK && void 0 !== jK ? jK : void 0
            } : void 0,
            onClick: () => {
              var KK;
              (pK(), null !== NK) && (! function(KK, wK) {
                for (const AK of wK) null !== AK && KK.addOwnedCosmeticPack(AK);
                const iK = KK.getOwnedCosmeticPacks(),
                  pK = Object.assign({}, ...wK.map((KK => {
                    var wK, iK;
                    return null !== (wK = null === KK ? null : null === (iK = (0, rK.m)(KK)) || void 0 === iK ? void 0 : iK.cosmetics) && void 0 !== wK ? wK : {}
                  }))),
                  aK = (0, UK.s)(KK, pK, iK);
                aK.length > 0 && (0, WK.d)(KK, aK)
              }(CK, [NK, bK && null !== (KK = IK.hyperPack) && void 0 !== KK ? KK : null]), (0, vK.b)("packGranted"))
            },
            children: VK(null !== NK ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39513: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      soundManager: () => cK,
      soundVolumes: () => tK
    });
    var pK = iK(14391),
      aK = iK(8708),
      AK = iK(14377),
      XK = iK(39517),
      VK = iK(39542),
      rK = iK(29),
      QK = iK(26),
      WK = iK(39526),
      UK = iK(14398),
      vK = iK(14400),
      sK = iK(14385),
      jK = iK(39535);
    const tK = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class RK {
      constructor(KK, wK) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new VK.h, this._volumeMultiplier.setMultiplierType("globalVolume", wK), this._howl = (0, XK.countDecodesAs)(new aK.Howl({
          src: [...(0, pK.w)(KK).src],
          pool: 15
        }), "sound")
      }
      play() {
        const KK = this._howl.play(AK.b);
        (0, AK.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), KK);
        const wK = {
          stop: () => {
            var iK;
            return null === (iK = this.liveHowl()) || void 0 === iK || iK.stop(KK), wK
          },
          fade: (iK, pK, aK) => {
            var AK;
            return null === (AK = this.liveHowl()) || void 0 === AK || AK.fade(iK, pK, aK, KK), wK
          },
          rate: iK => {
            var pK;
            return null === (pK = this.liveHowl()) || void 0 === pK || pK.rate(iK, KK), wK
          },
          setRelativeVolume: iK => {
            if (iK > 1) throw new Error("Volume should be <= 1");
            const pK = QK.e.get("soundOnFromAd") ? iK : 0,
              aK = this.liveHowl();
            return aK && (0, AK.d)(aK, Math.min(1, pK * this._volumeMultiplier.getTotalMultipliedVal()), KK), wK
          }
        };
        return wK
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AK.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(KK) {
        this._volumeMultiplier.setMultiplierType("globalVolume", KK), this._howl.volume(KK)
      }
    }
    const cK = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rK.m.subscribe("appManagerUpdated|soundVolume", (KK => {
          for (const wK of Object.values(this.stereoSounds)) wK.setGlobalVolume(KK)
        }))
      }
      play(KK, wK) {
        const iK = this.loadSound(this.stereoSounds, KK).play();
        return iK.setRelativeVolume(wK), iK
      }
      preload(KK) {
        const wK = (0, pK.o)(KK) ? [KK] : (0, pK.z)(KK);
        if (0 === wK.length) throw new Error(`Invalid sound name ${KK} (no sound has it or starts with it)`);
        for (const iK of wK) this.loadSound(this.stereoSounds, iK)
      }
      preloadAtIdle(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vK.g;
        const iK = KK.filter((KK => !this.idlePreloads.has(KK)));
        for (const aK of iK) this.idlePreloads.add(aK);
        const pK = this.idlePreloadGeneration;
        (0, UK.c)(iK, {
          ...wK,
          VK: () => pK !== this.idlePreloadGeneration,
          fetchFile: KK => {
            this.idlePreloads.delete(KK);
            try {
              return this.preload(KK), Promise.resolve()
            } catch (wK) {
              return Promise.reject(wK)
            }
          }
        })
      }
      loadSound(KK, wK) {
        const iK = KK[wK];
        if (iK) return iK;
        const aK = this.makeSound(KK, wK);
        for (const XK of null !== (AK = (0, pK.s)(wK)) && void 0 !== AK ? AK : []) {
          var AK;
          KK[XK] || this.makeSound(KK, XK)
        }
        return aK
      }
      makeSound(KK, wK) {
        (0, sK.f)(wK);
        const iK = new RK(wK, QK.e.get("soundVolume"));
        return KK[wK] = iK, iK
      }
      freeSoundsAfterGame() {
        (0, jK.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [KK, wK] of Object.entries(this.stereoSounds)) !WK.d.has((0, pK.j)(KK)) && wK.loaded() && (wK.unloadOnceIdle(), delete this.stereoSounds[KK])
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);