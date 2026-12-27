export const id = 282;
export const ids = [280, 282];
export const modules = {
  42672: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      openTeamRace: () => ef,
      showTeamRaceResult: () => Mf
    });
    QZ(5034), QZ(39993), QZ(39997);
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(1509),
      yZ = QZ(1782),
      rZ = QZ(5591),
      NZ = QZ(39528),
      gZ = QZ(39508),
      IZ = QZ(4910),
      CZ = QZ(4414),
      KZ = QZ(1829),
      vZ = QZ(3283),
      uZ = QZ(1909),
      qZ = QZ(1599),
      zZ = QZ(1422),
      hZ = QZ(5046),
      oZ = QZ(5055),
      nZ = QZ(4977),
      JZ = QZ(1395);

    function cZ(ZZ) {
      return (0, hZ.x)() >= ZZ.endsAtMs
    }

    function bZ(ZZ) {
      let {
        race: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, pZ.J)();
      if ((0, oZ.h)(!0), cZ(fZ)) {
        const ZZ = (0, pZ.i)(aZ.code, "teamRace:raceOver", fZ.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, JZ.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: QZ("teamRace:raceOver", {
            date: ZZ
          })
        })
      }
      return (0, JZ.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, JZ.jsx)(KZ.d, {
          name: "hourglass"
        }), (0, JZ.jsx)(nZ.e, {
          toTime: fZ.endsAtMs,
          short: !0,
          now: hZ.x
        })]
      })
    }
    QZ(5653);
    var AZ = QZ(2737),
      WZ = QZ(4015),
      SZ = QZ(5305),
      LZ = QZ(3012),
      eZ = QZ(2017),
      MZ = QZ(4537),
      XZ = QZ(5396),
      dZ = QZ(4513),
      EZ = QZ(4066),
      tZ = QZ(39969),
      iZ = QZ(3289),
      HZ = QZ(1932),
      PZ = QZ(7580);

    function UZ(ZZ, fZ) {
      return ZZ(`teamRace:team_${fZ}`)
    }

    function kZ(ZZ) {
      return `TeamRaceTeam-${ZZ}`
    }

    function VZ(ZZ) {
      let {
        team: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)();
      return (0, JZ.jsxs)("span", {
        className: sZ()("TeamRaceTeamName", kZ(fZ)),
        children: [(0, JZ.jsx)(PZ.c, {
          team: fZ
        }), " ", UZ(QZ, fZ)]
      })
    }

    function DZ(ZZ) {
      const [fZ, QZ] = ZZ.teams, aZ = fZ.superGems + QZ.superGems;
      if (aZ <= 0 || fZ.superGems === QZ.superGems) return [50, 50];
      const sZ = fZ.superGems > QZ.superGems,
        [GZ, pZ] = sZ ? [fZ.superGems, QZ.superGems] : [QZ.superGems, fZ.superGems],
        yZ = pZ > 0 ? Math.min(Math.ceil(100 * GZ / aZ), 99) : 100;
      return sZ ? [yZ, 100 - yZ] : [100 - yZ, yZ]
    }

    function YZ(ZZ) {
      let {
        race: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)(), [aZ, yZ] = fZ.teams, rZ = DZ(fZ), NZ = rZ[0], [gZ, IZ] = (0, GZ.useState)(50);
      return (0, GZ.useEffect)((() => {
        const ZZ = requestAnimationFrame((() => {
          IZ(NZ)
        }));
        return () => {
          cancelAnimationFrame(ZZ)
        }
      }), [NZ]), (0, JZ.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, JZ.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: fZ.teams.map(((ZZ, aZ) => {
            let {
              team: pZ
            } = ZZ;
            return (0, JZ.jsxs)(GZ.Fragment, {
              children: [1 === aZ && (0, JZ.jsx)("div", {
                className: "TeamRaceVs",
                children: QZ("teamRace:vs")
              }), (0, JZ.jsxs)("div", {
                className: sZ()("TeamRaceCrest", kZ(pZ), {
                  TeamRaceCrestOwn: pZ === fZ.own.team
                }),
                children: [(0, JZ.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, JZ.jsx)(PZ.c, {
                    team: pZ,
                    large: !0
                  })
                }), (0, JZ.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, JZ.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: UZ(QZ, pZ)
                  }), (0, JZ.jsx)("span", {
                    className: "TeamRaceShare",
                    children: QZ("teamRace:share", {
                      share: rZ[aZ]
                    })
                  })]
                })]
              })]
            }, pZ)
          }))
        }), (0, JZ.jsxs)("div", {
          className: sZ()("TeamRaceTugBar", kZ(yZ.team)),
          role: "img",
          "aria-label": QZ("teamRace:sharesA11y", {
            first: UZ(QZ, aZ.team),
            firstShare: rZ[0],
            second: UZ(QZ, yZ.team),
            secondShare: rZ[1]
          }),
          children: [(0, JZ.jsx)("div", {
            className: sZ()("TeamRaceTugFill", kZ(aZ.team)),
            style: {
              transform: `scaleX(${gZ/100})`
            }
          }), (0, JZ.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${gZ}%)`
            }
          })]
        })]
      })
    }
    const OZ = "nova",
      FZ = "hands_0";

    function TZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.hyperPack) && void 0 !== fZ ? fZ : null
    }

    function RZ(ZZ, fZ) {
      return "gloves" === fZ ? {
        pack: TZ(ZZ),
        cut: !1
      } : "boots" === fZ && null !== ZZ.restPack ? {
        pack: ZZ.restPack,
        cut: !1
      } : {
        pack: ZZ.topPack,
        cut: "boots" === fZ
      }
    }

    function mZ(ZZ, fZ) {
      return null === RZ(ZZ, fZ).pack
    }

    function lZ(ZZ, fZ) {
      var QZ, aZ;
      if ("gloves" === fZ) {
        var sZ, GZ;
        const fZ = TZ(ZZ);
        return null !== (sZ = null === fZ ? null : null === (GZ = (0, rZ.k)(fZ)) || void 0 === GZ ? void 0 : GZ.cosmetics) && void 0 !== sZ ? sZ : {
          hands: FZ
        }
      }
      const {
        pack: pZ,
        cut: yZ
      } = RZ(ZZ, fZ), NZ = null !== (QZ = null === pZ ? null : null === (aZ = (0, rZ.k)(pZ)) || void 0 === aZ ? void 0 : aZ.cosmetics) && void 0 !== QZ ? QZ : eZ.e[OZ].cosmetics;
      return yZ ? {
        shoes: NZ.shoes
      } : NZ
    }

    function xZ(ZZ) {
      var fZ;
      let {
        prizes: QZ,
        piece: aZ,
        className: GZ,
        onOpen: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, pZ.J)(), {
        pack: NZ,
        cut: gZ
      } = RZ(QZ, aZ), IZ = "gloves" === aZ ? function(ZZ) {
        var fZ, QZ;
        const aZ = TZ(ZZ);
        return null !== (fZ = null !== (QZ = null === aZ ? null : (0, XZ.b)(aZ)) && void 0 !== QZ ? QZ : (0, XZ.e)("hands", FZ)) && void 0 !== fZ ? fZ : (0, iZ.j)(OZ)
      }(QZ) : null !== (fZ = null === NZ ? null : (0, XZ.b)(NZ)) && void 0 !== fZ ? fZ : (0, iZ.j)(OZ), CZ = sZ()("TeamRaceArt", GZ, {
        TeamRaceArtFeet: gZ
      }), vZ = (0, JZ.jsx)("img", {
        src: IZ,
        alt: "",
        draggable: !1
      });
      return void 0 === yZ ? (0, JZ.jsx)("div", {
        className: CZ,
        children: vZ
      }) : (0, JZ.jsxs)("button", {
        type: "button",
        className: sZ()(CZ, "TeamRaceArtButton"),
        "aria-label": rZ("teamRace:seePrize"),
        onClick: yZ,
        children: [vZ, (0, JZ.jsx)(KZ.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function wZ(ZZ, fZ) {
      const {
        topPack: QZ,
        restPack: aZ
      } = ZZ, sZ = TZ(ZZ);
      return (0, GZ.useMemo)((() => ({
        cosmetics: lZ({
          topPack: QZ,
          restPack: aZ,
          hyperPack: sZ
        }, fZ),
        emote: null
      })), [QZ, aZ, sZ, fZ])
    }

    function jZ(ZZ) {
      let {
        prizes: fZ,
        piece: QZ,
        name: aZ
      } = ZZ;
      const sZ = wZ(fZ, QZ);
      return (0, JZ.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": aZ,
        children: (0, JZ.jsx)(tZ.c, {
          outfit: sZ,
          fallback: (0, JZ.jsx)(xZ, {
            prizes: fZ,
            piece: QZ,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function BZ(ZZ, fZ) {
      return "gloves" === fZ || "boots" === fZ && (null !== ZZ.restPack || null === ZZ.topPack)
    }

    function Zf(ZZ) {
      let {
        prizes: fZ,
        piece: QZ,
        reveal: aZ = !1,
        onOpen: yZ,
        name: rZ = "",
        children: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, pZ.J)(), IZ = (0, GZ.useRef)(null);
      return (0, HZ.e)(IZ), (0, JZ.jsxs)("div", {
        className: sZ()("TeamRaceHero", {
          TeamRaceHeroReveal: aZ
        }),
        children: [(0, JZ.jsx)("div", {
          ref: IZ,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), aZ && (0, JZ.jsx)(ff, {}), aZ && BZ(fZ, QZ) ? (0, JZ.jsx)(jZ, {
          prizes: fZ,
          piece: QZ,
          name: rZ
        }) : (0, JZ.jsx)(xZ, {
          prizes: fZ,
          piece: QZ,
          className: "TeamRaceHeroArt",
          onOpen: yZ
        }), mZ(fZ, QZ) && (0, JZ.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: gZ("teamRace:artComingSoon")
        }), void 0 !== NZ && (0, JZ.jsx)("div", {
          className: "TeamRaceHeroText",
          children: NZ
        })]
      })
    }

    function ff() {
      return (0, JZ.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ZZ, fZ) => (0, JZ.jsx)("span", {
          style: {
            transform: `rotate(${45*fZ}deg)`
          }
        }, fZ)))
      })
    }

    function Qf(ZZ) {
      let {
        team: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)();
      return (0, JZ.jsxs)("span", {
        className: sZ()("TeamRaceBadge", kZ(fZ)),
        children: [(0, JZ.jsx)(KZ.d, {
          name: "award"
        }), QZ("teamRace:profileBadge")]
      })
    }

    function af(ZZ, fZ) {
      return "rest" !== ZZ && (0, MZ.h)(fZ) ? "skin" : "boots"
    }

    function sf(ZZ, fZ, QZ) {
      return "gloves" === QZ ? function(ZZ, fZ) {
        return null === fZ ? ZZ("teamRace:skinGloves") : (0, EZ.i)(fZ)
      }(ZZ, TZ(fZ)) : "boots" === QZ ? function(ZZ, fZ) {
        return null === fZ ? ZZ("teamRace:skinBoots") : (0, EZ.i)(fZ)
      }(ZZ, fZ.restPack) : function(ZZ, fZ) {
        return null === fZ ? ZZ("teamRace:fullSkin") : (0, EZ.i)(fZ)
      }(ZZ, fZ.topPack)
    }
    const Gf = "\0";

    function pf(ZZ) {
      let {
        labelKey: fZ,
        gems: QZ,
        options: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, pZ.J)(), [GZ, yZ = ""] = sZ(fZ, {
        ...aZ,
        gems: Gf
      }).split(Gf).map((ZZ => ZZ.replace(/^ | $/g, "\xa0")));
      return (0, JZ.jsxs)(JZ.Fragment, {
        children: [GZ, void 0 === QZ ? (0, JZ.jsx)(dZ.g, {}) : (0, JZ.jsx)(dZ.f, {
          amount: QZ
        }), yZ]
      })
    }

    function yf(ZZ, fZ) {
      return null !== fZ && fZ <= ZZ.topPlaces ? "top" : null !== fZ && fZ <= ZZ.prizePlaces ? "skin" : "rest"
    }

    function rf(ZZ) {
      var fZ, QZ;
      let {
        race: aZ,
        team: sZ,
        openPrize: GZ
      } = ZZ;
      const {
        t: yZ
      } = (0, pZ.J)(), rZ = aZ.prizes[sZ], NZ = UZ(yZ, sZ), gZ = null === aZ.result && aZ.own.team === sZ && aZ.own.superGems > 0 ? af(yf(aZ, aZ.own.place), rZ) : null, IZ = (0, MZ.h)(rZ), CZ = IZ ? [{
        piece: "skin",
        title: yZ("teamRace:topPlayers", {
          places: aZ.prizePlaces
        })
      }, {
        piece: "boots",
        title: yZ("teamRace:everyoneElse", {
          places: aZ.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: yZ("teamRace:everyoneOnTeam", {
          places: aZ.prizePlaces
        })
      }];
      return null !== (null !== (fZ = aZ.hyperBonus) && void 0 !== fZ ? fZ : null) && null !== (null !== (QZ = rZ.hyperPack) && void 0 !== QZ ? QZ : null) && CZ.push({
        piece: "gloves",
        title: IZ ? yZ("teamRace:hyperRest") : yZ("teamRace:hyperRestNoSkin", {
          places: aZ.prizePlaces
        })
      }), (0, JZ.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, JZ.jsx)(Zf, {
          prizes: rZ,
          piece: IZ ? "skin" : "boots",
          onOpen: () => {
            GZ(IZ ? "skin" : "boots")
          },
          children: (0, JZ.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, JZ.jsx)(PZ.c, {
              team: sZ
            }), " ", yZ("teamRace:ifTeamWins", {
              team: NZ
            })]
          })
        }), (0, JZ.jsx)("div", {
          className: "TeamRaceTiers",
          children: CZ.map((ZZ => {
            let {
              piece: fZ,
              title: QZ
            } = ZZ;
            return (0, JZ.jsx)(Nf, {
              prizes: rZ,
              piece: fZ,
              title: QZ,
              own: gZ === fZ,
              onOpen: GZ
            }, fZ)
          }))
        })]
      })
    }

    function Nf(ZZ) {
      let {
        prizes: fZ,
        piece: QZ,
        title: aZ,
        own: GZ = !1,
        className: yZ,
        onOpen: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, pZ.J)(), gZ = sf(NZ, fZ, QZ);
      return (0, JZ.jsxs)("button", {
        type: "button",
        className: sZ()("TeamRaceTier", `TeamRaceTier-${QZ}`, yZ, {
          TeamRaceTierOwn: GZ
        }),
        "aria-label": `${aZ}: ${gZ}. ${NZ("teamRace:seePrize")}`,
        onClick: () => {
          rZ(QZ)
        },
        children: [(0, JZ.jsx)(xZ, {
          prizes: fZ,
          piece: QZ
        }), (0, JZ.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, JZ.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: aZ
          }), (0, JZ.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: gZ
          })]
        }), (0, JZ.jsx)(KZ.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), GZ && (0, JZ.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: NZ("teamRace:you")
        })]
      })
    }

    function gf(ZZ) {
      var fZ;
      let {
        race: QZ,
        close: aZ
      } = ZZ;
      (0, AZ.usePurchasesAllowed)(), (0, SZ.i)();
      const sZ = null !== (fZ = QZ.hyperBonus) && void 0 !== fZ ? fZ : null;
      return null === sZ || cZ(QZ) ? null : sZ.subscribed ? (0, JZ.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, JZ.jsx)(pf, {
          labelKey: "teamRace:hyperYours",
          gems: sZ.dailySuperGems
        })
      }) : (0, WZ.h)() && (0, AZ.subscriptionsSold)() ? (0, JZ.jsx)(LZ.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          aZ(), (0, WZ.r)(void 0, "teamRaceHyperRank")
        },
        children: (0, JZ.jsx)(pf, {
          labelKey: "teamRace:hyperAdds",
          gems: sZ.dailySuperGems
        })
      }) : null
    }

    function If(ZZ) {
      let {
        prizes: fZ,
        openPrize: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, pZ.J)();
      return (0, JZ.jsx)(Nf, {
        prizes: fZ,
        piece: "gloves",
        title: aZ("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: QZ
      })
    }
    var Cf = QZ(1923),
      Kf = QZ(5331),
      vf = QZ(5467);

    function uf(ZZ) {
      let {
        race: fZ,
        team: QZ,
        piece: aZ,
        back: GZ
      } = ZZ;
      const {
        t: yZ
      } = (0, pZ.J)(), rZ = fZ.prizes[QZ], NZ = UZ(yZ, QZ), gZ = wZ(rZ, aZ), IZ = (0, MZ.h)(rZ), CZ = aZ === (IZ ? "skin" : "boots");
      return (0, JZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, JZ.jsx)(qZ.d, {
          children: sf(yZ, rZ, aZ)
        }), (0, JZ.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, JZ.jsx)(tZ.c, {
            outfit: gZ
          }), mZ(rZ, aZ) && (0, JZ.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: yZ("teamRace:artComingSoon")
          })]
        }), null === fZ.result && (0, JZ.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === aZ && yZ(IZ ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: NZ
          }), "boots" === aZ && (0, JZ.jsx)("span", {
            children: yZ("teamRace:bootsLosingTop", {
              team: NZ,
              places: fZ.prizePlaces
            })
          }), "skin" === aZ && yZ("teamRace:skinGoesTo", {
            team: NZ,
            places: fZ.prizePlaces
          }), "gloves" === aZ && yZ("teamRace:glovesGoTo", {
            team: NZ,
            places: fZ.prizePlaces
          }), CZ && (0, JZ.jsxs)("span", {
            className: sZ()("TeamRacePrizeDetailBadge", kZ(QZ)),
            children: [(0, JZ.jsx)(KZ.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, JZ.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, JZ.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: yZ("teamRace:profileBadge")
              }), yZ("teamRace:badgeGoesTo", {
                team: NZ,
                places: fZ.topPlaces
              })]
            })]
          })]
        }), (0, JZ.jsx)(uZ.U, {
          className: "TeamRaceAction",
          onClick: GZ,
          children: yZ("teamRace:back")
        })]
      })
    }

    function qf(ZZ, fZ) {
      const [QZ, aZ] = (0, GZ.useState)(null);
      return [null === QZ ? null : (0, JZ.jsx)(uf, {
        race: ZZ,
        team: QZ.team,
        piece: QZ.piece,
        back: () => {
          aZ(null)
        }
      }), function(ZZ) {
        aZ({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fZ,
          piece: ZZ
        })
      }]
    }

    function zf(ZZ) {
      let {
        race: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)(), {
        team: aZ,
        place: sZ,
        prizeCutoff: GZ,
        superGems: yZ
      } = fZ.own, rZ = UZ(QZ, aZ);
      if (null !== fZ.result) return null;
      if (yZ > 0 && "rest" !== yf(fZ, sZ) || null === GZ) return null;
      const NZ = Math.max(GZ - yZ + 1, 1);
      return (0, JZ.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, JZ.jsx)(pf, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: NZ,
          options: {
            team: rZ,
            places: fZ.prizePlaces
          }
        })
      })
    }
    const hf = -1,
      of = ["gold", "silver", "bronze"];

    function nf(ZZ) {
      let {
        race: fZ,
        team: QZ,
        row: aZ,
        rowKey: GZ,
        open: yZ,
        toggle: rZ,
        openPrize: NZ,
        rowRef: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, pZ.J)(), {
        place: CZ,
        superGems: vZ,
        isOwn: uZ,
        player: qZ
      } = aZ, zZ = yf(fZ, CZ), hZ = null !== CZ && CZ <= of.length ? of [CZ - 1] : null, oZ = null === fZ.result, nZ = fZ.prizes[QZ], cZ = af(zZ, nZ), bZ = UZ(IZ, QZ), AZ = sZ()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: uZ,
        SeasonGiftingOwnRow: null === qZ
      }), WZ = (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsx)("span", {
          className: sZ()("SeasonGiftingRank", {
            TeamRaceMedal: null !== hZ
          }, null !== hZ && `TeamRaceMedal-${hZ}`),
          children: null === CZ ? "-" : CZ.toLocaleString()
        }), null === qZ ? (0, JZ.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: IZ("teamRace:you")
        }) : (0, JZ.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, JZ.jsx)(Kf.h, {
            playerSocialPreview: {
              ...qZ,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !oZ
          })
        }), (0, JZ.jsx)(dZ.f, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: vZ
        })]
      });
      return (0, JZ.jsxs)("li", {
        ref: gZ,
        className: sZ()("TeamRaceRow", {
          TeamRaceRowOpen: yZ,
          TeamRaceRowBadgePlace: "top" === zZ,
          TeamRaceRowLastBadgePlace: CZ === fZ.topPlaces
        }),
        children: [oZ ? (0, JZ.jsx)("button", {
          type: "button",
          className: sZ()(AZ, "TeamRaceRowButton"),
          "aria-expanded": yZ,
          onClick: () => {
            rZ(GZ)
          },
          children: WZ
        }) : (0, JZ.jsx)("div", {
          className: AZ,
          children: WZ
        }), oZ && yZ && (0, JZ.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, JZ.jsx)(xZ, {
            prizes: nZ,
            piece: cZ,
            onOpen: () => {
              NZ(cZ, QZ)
            }
          }), (0, JZ.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, JZ.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: sf(IZ, nZ, cZ)
            }), "top" === zZ && (0, JZ.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, JZ.jsx)(KZ.d, {
                name: "award"
              }), " ", IZ("teamRace:profileBadge")]
            }), (0, JZ.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === zZ && IZ("teamRace:bootsGoTo", {
                team: bZ
              }), "rest" !== zZ && "skin" === cZ && IZ("teamRace:skinGoesTo", {
                team: bZ,
                places: fZ.prizePlaces
              }), "rest" !== zZ && "boots" === cZ && IZ("teamRace:bootsEitherWay", {
                team: bZ,
                places: fZ.prizePlaces
              })]
            }), "rest" !== zZ && "skin" === cZ && (0, JZ.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: IZ("teamRace:bootsInsteadIfLoses", {
                team: bZ,
                places: fZ.prizePlaces,
                prize: sf(IZ, nZ, "boots")
              })
            }), "top" === zZ && (0, JZ.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: IZ("teamRace:badgeEitherWay", {
                team: bZ,
                places: fZ.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Jf(ZZ) {
      let {
        race: fZ,
        teamState: QZ,
        share: aZ,
        lists: yZ,
        shown: rZ,
        openPrize: NZ,
        openKey: gZ,
        setOpenKey: IZ,
        scrollMemory: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, pZ.J)(), {
        team: vZ,
        top: uZ
      } = QZ, qZ = ZZ => {
        IZ(vZ, gZ === ZZ ? null : ZZ)
      }, zZ = "loaded" === yZ, hZ = zZ && uZ.some((ZZ => ZZ.isOwn)), oZ = zZ && fZ.own.team === vZ && !hZ && fZ.own.superGems > 0, nZ = (0, GZ.useRef)(null), cZ = (0, GZ.useRef)(null), bZ = (0, GZ.useRef)(!1);
      return (0, GZ.useEffect)((() => {
        const ZZ = nZ.current,
          fZ = cZ.current;
        if (bZ.current || null === ZZ || 0 === ZZ.clientHeight) return;
        const QZ = CZ[vZ];
        null !== QZ ? (ZZ.scrollTop = QZ, bZ.current = !0) : null !== fZ && (ZZ.scrollTop = fZ.offsetTop - ZZ.offsetTop - ZZ.clientHeight / 2, bZ.current = !0)
      }), [hZ, rZ, zZ, CZ, vZ]), (0, JZ.jsxs)("section", {
        className: sZ()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", kZ(vZ)),
        children: [(0, JZ.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, JZ.jsx)(VZ, {
            team: vZ
          }), (0, JZ.jsx)("span", {
            className: "TeamRaceListShare",
            children: KZ("teamRace:share", {
              share: aZ
            })
          })]
        }), !zZ && (0, JZ.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === yZ ? KZ("teamRace:leaderboardError") : (0, JZ.jsx)(Cf.d, {})
        }), zZ && 0 === uZ.length && !oZ && (0, JZ.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: KZ("teamRace:noScoreYet")
        }), zZ && uZ.length > 0 && (0, JZ.jsx)("ol", {
          ref: nZ,
          className: "SeasonGiftingRows",
          onScroll: ZZ => {
            CZ[vZ] = ZZ.currentTarget.scrollTop
          },
          children: uZ.map((ZZ => (0, JZ.jsx)(nf, {
            race: fZ,
            team: vZ,
            row: {
              place: ZZ.place,
              superGems: ZZ.superGems,
              isOwn: ZZ.isOwn,
              player: ZZ.player
            },
            rowKey: ZZ.place,
            open: gZ === ZZ.place,
            toggle: qZ,
            openPrize: NZ,
            rowRef: ZZ.isOwn ? cZ : void 0
          }, ZZ.place)))
        }), oZ && (0, JZ.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, JZ.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, JZ.jsx)(nf, {
              race: fZ,
              team: vZ,
              row: {
                place: fZ.own.place,
                superGems: fZ.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: hf,
              open: gZ === hf,
              toggle: qZ,
              openPrize: NZ
            })
          }), (0, JZ.jsx)(zf, {
            race: fZ
          })]
        })]
      })
    }

    function bf(ZZ) {
      let {
        race: fZ,
        lists: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, pZ.J)(), [yZ, rZ] = (0, GZ.useState)(fZ.own.team), [NZ, gZ] = qf(fZ, fZ.own.team), [IZ, CZ] = (0, GZ.useState)({
        sun: null,
        moon: null
      }), KZ = (ZZ, fZ) => {
        CZ((QZ => ({
          ...QZ,
          [ZZ]: fZ
        })))
      }, vZ = (0, GZ.useRef)({
        sun: null,
        moon: null
      }), uZ = DZ(fZ);
      return null !== NZ ? NZ : (0, JZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, JZ.jsxs)(qZ.d, {
          className: "TeamRaceHead",
          children: [(0, JZ.jsx)("span", {
            children: aZ("teamRace:leaderboard")
          }), null === fZ.result && (0, JZ.jsx)(bZ, {
            race: fZ
          })]
        }), (0, JZ.jsx)(vf.d, {
          className: "TeamRaceTabs",
          ariaLabel: aZ("teamRace:teamTabs"),
          value: yZ,
          onChange: rZ,
          options: fZ.teams.map(((ZZ, fZ) => {
            let {
              team: QZ
            } = ZZ;
            return {
              value: QZ,
              label: (0, JZ.jsxs)(JZ.Fragment, {
                children: [(0, JZ.jsx)(VZ, {
                  team: QZ
                }), " ", aZ("teamRace:share", {
                  share: uZ[fZ]
                })]
              })
            }
          }))
        }), (0, JZ.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: fZ.teams.map(((ZZ, aZ) => (0, JZ.jsx)("div", {
            className: sZ()("TeamRaceListSlot", {
              TeamRaceListShown: ZZ.team === yZ
            }),
            children: (0, JZ.jsx)(Jf, {
              race: fZ,
              teamState: ZZ,
              share: uZ[aZ],
              lists: QZ,
              shown: ZZ.team === yZ,
              openPrize: gZ,
              openKey: IZ[ZZ.team],
              setOpenKey: KZ,
              scrollMemory: vZ.current
            })
          }, ZZ.team)))
        })]
      })
    }
    var Af = QZ(7584),
      Wf = QZ(7588);

    function Sf(ZZ) {
      (0, GZ.useEffect)((() => {
        ZZ && NZ.soundManager.play("exp_levelup", .6)
      }), [ZZ])
    }

    function Lf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      yZ.NotificationProvider.showCustomPopup({
        body: ZZ,
        middleScreenPopupClassName: sZ()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: fZ
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function ef(ZZ, fZ) {
      null !== ZZ.result ? ((0, Af.d)("result", ZZ.raceId, fZ), Mf(ZZ, ZZ.result, !0)) : (0, Af.c)("intro", ZZ.raceId, fZ) ? Xf(ZZ) : ((0, Af.d)("intro", ZZ.raceId, fZ), Lf((fZ => (0, JZ.jsx)(Ef, {
        race: ZZ,
        close: fZ
      }))))
    }

    function Mf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Lf((aZ => (0, JZ.jsx)(kf, {
        race: ZZ,
        result: fZ,
        close: aZ,
        sting: QZ
      })))
    }

    function Xf(ZZ) {
      Lf((fZ => (0, JZ.jsx)(Pf, {
        opened: ZZ,
        close: fZ
      })))
    }

    function df(ZZ) {
      let {
        opened: fZ
      } = ZZ;
      const QZ = (0, Wf.b)(!0, !0),
        aZ = "loaded" === QZ.status && QZ.race.raceId === fZ.raceId;
      return (0, JZ.jsx)(bf, {
        race: aZ ? QZ.race : fZ,
        lists: aZ ? "loaded" : "loading" === QZ.status ? "loading" : "error"
      })
    }

    function Ef(ZZ) {
      let {
        race: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: GZ
      } = (0, pZ.J)(), yZ = fZ.own.team, rZ = UZ(aZ, yZ), [NZ, gZ] = qf(fZ, yZ);
      if (Sf(!0), null !== NZ) return NZ;
      const IZ = ZZ => (0, pZ.i)(GZ.code, "teamRace:dates", ZZ, {
        day: "numeric",
        month: "short"
      });
      return (0, JZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, JZ.jsxs)(qZ.d, {
          children: [(0, JZ.jsx)("div", {
            className: "TeamRaceKicker",
            children: aZ("teamRace:dates", {
              from: IZ(fZ.startsAtMs),
              to: IZ(fZ.endsAtMs)
            })
          }), (0, JZ.jsxs)("div", {
            className: sZ()("TeamRaceReveal", kZ(yZ)),
            children: [(0, JZ.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, JZ.jsx)(ff, {}), (0, JZ.jsx)(PZ.c, {
                team: yZ,
                large: !0
              })]
            }), (0, JZ.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: aZ("teamRace:yourTeam", {
                team: rZ
              })
            })]
          })]
        }), (0, JZ.jsx)(YZ, {
          race: fZ
        }), (0, JZ.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, JZ.jsx)(pf, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, JZ.jsx)("div", {
          className: "TeamRaceLine",
          children: aZ("teamRace:howItScores", {
            team: rZ
          })
        }), (0, JZ.jsx)(rf, {
          race: fZ,
          team: yZ,
          openPrize: gZ
        }), (0, JZ.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, JZ.jsx)(uZ.k, {
            className: "TeamRaceAction",
            onClick: () => {
              QZ(), Xf(fZ)
            },
            children: aZ("teamRace:letsGo")
          })
        })]
      })
    }

    function tf(ZZ) {
      let {
        race: fZ,
        close: QZ,
        from: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, pZ.J)();
      return (0, JZ.jsxs)(uZ.U, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: aZ
        },
        onClick: () => {
          QZ(),
            function(ZZ) {
              Lf((() => (0, JZ.jsx)(df, {
                opened: ZZ
              })), !0)
            }(fZ)
        },
        children: [(0, JZ.jsx)(KZ.d, {
          name: "ranking-star"
        }), " ", sZ("teamRace:leaderboard")]
      })
    }

    function Hf(ZZ) {
      let {
        race: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, pZ.J)(), {
        team: GZ,
        superGems: yZ,
        place: rZ
      } = fZ.own, NZ = UZ(aZ, GZ);
      return (0, JZ.jsxs)("div", {
        className: sZ()("TeamRaceYou SmallTextBold", kZ(GZ)),
        children: [(0, JZ.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, JZ.jsx)(PZ.c, {
            team: GZ
          }), 0 === yZ && aZ("teamRace:yourTeam", {
            team: NZ
          }), yZ > 0 && (0, JZ.jsxs)(JZ.Fragment, {
            children: [(0, JZ.jsx)(pf, {
              labelKey: "teamRace:yourScore",
              gems: yZ
            }), null !== rZ && (0, JZ.jsx)("span", {
              className: "TeamRacePlace",
              children: aZ("teamRace:placeOnTeam", {
                place: rZ.toLocaleString(),
                team: NZ
              })
            })]
          })]
        }), (0, JZ.jsx)(tf, {
          race: fZ,
          close: QZ,
          from: "panel"
        }), (0, JZ.jsx)(zf, {
          race: fZ
        })]
      })
    }

    function Pf(ZZ) {
      let {
        opened: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, pZ.J)(), sZ = function(ZZ) {
        const fZ = (0, Wf.b)(!0);
        return "loaded" === fZ.status && fZ.race.raceId === ZZ.raceId ? fZ.race : ZZ
      }(fZ), [GZ, yZ] = qf(sZ, sZ.own.team);
      return null !== GZ ? GZ : (0, JZ.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, JZ.jsxs)(qZ.d, {
          className: "TeamRaceHead",
          children: [(0, JZ.jsx)("span", {
            children: aZ("teamRace:title")
          }), (0, JZ.jsx)(bZ, {
            race: sZ
          })]
        }), (0, JZ.jsx)(YZ, {
          race: sZ
        }), (0, JZ.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, JZ.jsx)(pf, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, JZ.jsx)(Hf, {
          race: sZ,
          close: QZ
        }), (0, JZ.jsx)(rf, {
          race: sZ,
          team: sZ.own.team,
          openPrize: yZ
        }), !cZ(sZ) && (0, JZ.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, JZ.jsx)(uZ.k, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              QZ(), (0, vZ.t)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: aZ("teamRace:openStore")
          })
        }), (0, JZ.jsx)(gf, {
          race: sZ,
          close: QZ
        })]
      })
    }

    function Uf(ZZ) {
      let {
        race: fZ,
        result: QZ,
        className: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, pZ.J)(), {
        team: yZ,
        superGems: rZ,
        place: NZ
      } = fZ.own, gZ = !(QZ.winningTeam === yZ ? "top" === QZ.ownPrize || "skin" === QZ.ownPrize : "rest" === QZ.ownPrize) && null !== NZ && NZ <= fZ.prizePlaces, IZ = null !== NZ && !gZ;
      return (0, JZ.jsxs)("span", {
        className: sZ()("TeamRaceFinalScore", aZ, kZ(yZ)),
        children: [(0, JZ.jsx)(pf, {
          labelKey: "teamRace:yourScore",
          gems: rZ
        }), IZ && (0, JZ.jsx)("span", {
          className: "TeamRacePlace",
          children: GZ("teamRace:placeOnTeam", {
            place: NZ.toLocaleString(),
            team: UZ(GZ, yZ)
          })
        })]
      })
    }

    function kf(ZZ) {
      let {
        race: fZ,
        result: QZ,
        close: aZ,
        sting: GZ
      } = ZZ;
      const {
        t: yZ
      } = (0, pZ.J)(), {
        winningTeam: NZ,
        ownPrize: vZ,
        restPrizeTo: hZ
      } = QZ, {
        team: oZ,
        superGems: nZ
      } = fZ.own, cZ = NZ === oZ, bZ = fZ.prizes[oZ], AZ = UZ(yZ, oZ), WZ = af(null !== vZ && void 0 !== vZ ? vZ : "skin", bZ), SZ = sf(yZ, bZ, WZ), LZ = null === vZ ? null : "boots" === WZ ? bZ.restPack : bZ.topPack, eZ = cZ && "rest" === vZ && !0 === QZ.ownHyperPiece, {
        userContext: MZ
      } = (0, zZ.d)(), [XZ, dZ] = qf(fZ, oZ);
      return Sf(GZ && null !== vZ), null !== XZ ? XZ : (0, JZ.jsxs)("div", {
        className: sZ()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !cZ
        }),
        children: [(0, JZ.jsx)(qZ.d, {
          children: (0, JZ.jsxs)("div", {
            className: sZ()("TeamRaceOwnTeam TeamRaceResultTitle", kZ(NZ)),
            children: [cZ && (0, JZ.jsxs)(JZ.Fragment, {
              children: [(0, JZ.jsx)(KZ.d, {
                name: "trophy"
              }), " ", yZ("teamRace:won", {
                team: AZ
              })]
            }), !cZ && (0, JZ.jsxs)(JZ.Fragment, {
              children: [(0, JZ.jsx)(PZ.c, {
                team: NZ
              }), " ", yZ("teamRace:otherTeamWon", {
                team: UZ(yZ, NZ)
              })]
            })]
          })
        }), null !== vZ && (0, JZ.jsxs)(Zf, {
          prizes: bZ,
          piece: WZ,
          reveal: !0,
          name: SZ,
          onOpen: () => {
            dZ(WZ)
          },
          children: [(0, JZ.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: yZ("teamRace:youGot")
          }), (0, JZ.jsx)("div", {
            className: "TeamRaceHeroName",
            children: SZ
          }), "top" === vZ && (0, JZ.jsx)(Qf, {
            team: oZ
          }), nZ > 0 && (0, JZ.jsx)(Uf, {
            className: "TeamRaceHeroScore",
            race: fZ,
            result: QZ
          })]
        }), eZ && (0, JZ.jsx)(If, {
          prizes: bZ,
          openPrize: dZ
        }), (0, JZ.jsx)(YZ, {
          race: fZ
        }), cZ && null === vZ && (0, JZ.jsx)("div", {
          className: "TeamRaceLine",
          children: yZ("spentDuringRace" === hZ ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: AZ
          })
        }), !cZ && (0, JZ.jsx)("div", {
          className: "TeamRaceLine",
          children: yZ("teamRace:lostThanks", {
            team: AZ
          })
        }), !cZ && null === vZ && nZ > 0 && (0, JZ.jsx)(Uf, {
          className: "TeamRaceLine",
          race: fZ,
          result: QZ
        }), !cZ && null === vZ && (0, JZ.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: yZ("teamRace:lostNoPrize")
        }), !cZ && QZ.ownBadge && (0, JZ.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, JZ.jsx)(Qf, {
            team: oZ
          }), yZ("teamRace:lostBadge", {
            team: AZ,
            places: fZ.topPlaces
          })]
        }), (0, JZ.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, JZ.jsx)(tf, {
            race: fZ,
            close: aZ,
            from: "result"
          }), (0, JZ.jsx)(uZ.k, {
            className: "TeamRaceAction",
            analyticsClick: null !== LZ ? {
              id: "team_race.wear_it",
              value: null !== vZ && void 0 !== vZ ? vZ : void 0
            } : void 0,
            onClick: () => {
              var ZZ;
              (aZ(), null !== LZ) && (! function(ZZ, fZ) {
                for (const GZ of fZ) null !== GZ && ZZ.addOwnedCosmeticPack(GZ);
                const QZ = ZZ.getOwnedCosmeticPacks(),
                  aZ = Object.assign({}, ...fZ.map((ZZ => {
                    var fZ, QZ;
                    return null !== (fZ = null === ZZ ? null : null === (QZ = (0, rZ.k)(ZZ)) || void 0 === QZ ? void 0 : QZ.cosmetics) && void 0 !== fZ ? fZ : {}
                  }))),
                  sZ = (0, IZ.p)(ZZ, aZ, QZ);
                sZ.length > 0 && (0, gZ.e)(ZZ, sZ)
              }(MZ, [LZ, eZ && null !== (ZZ = bZ.hyperPack) && void 0 !== ZZ ? ZZ : null]), (0, CZ.c)("packGranted"))
            },
            children: yZ(null !== LZ ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39528: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      soundManager: () => zZ,
      soundVolumes: () => uZ
    });
    var aZ = QZ(13968),
      sZ = QZ(8451),
      GZ = QZ(13962),
      pZ = QZ(39533),
      yZ = QZ(39577),
      rZ = QZ(23),
      NZ = QZ(20),
      gZ = QZ(39538),
      IZ = QZ(39545),
      CZ = QZ(39554),
      KZ = QZ(39564),
      vZ = QZ(39569);
    const uZ = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class qZ {
      constructor(ZZ, fZ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
          src: [...(0, aZ.q)(ZZ).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ZZ = this._howl.play(GZ.b);
        (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
        const fZ = {
          stop: () => {
            var QZ;
            return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
          },
          fade: (QZ, aZ, sZ) => {
            var GZ;
            return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
          },
          rate: QZ => {
            var aZ;
            return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
          },
          setRelativeVolume: QZ => {
            if (QZ > 1) throw new Error("Volume should be <= 1");
            const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
              sZ = this.liveHowl();
            return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
          }
        };
        return fZ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, GZ.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ZZ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
      }
    }
    const zZ = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
          for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
        }))
      }
      play(ZZ, fZ) {
        const QZ = this.loadSound(this.stereoSounds, ZZ).play();
        return QZ.setRelativeVolume(fZ), QZ
      }
      preload(ZZ) {
        const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
        if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
        for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
      }
      preloadAtIdle(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
        const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
        for (const sZ of QZ) this.idlePreloads.add(sZ);
        const aZ = this.idlePreloadGeneration;
        (0, IZ.b)(QZ, {
          ...fZ,
          GZ: () => aZ !== this.idlePreloadGeneration,
          fetchFile: ZZ => {
            this.idlePreloads.delete(ZZ);
            try {
              return this.preload(ZZ), Promise.resolve()
            } catch (fZ) {
              return Promise.reject(fZ)
            }
          }
        })
      }
      loadSound(ZZ, fZ) {
        const QZ = ZZ[fZ];
        if (QZ) return QZ;
        const sZ = this.makeSound(ZZ, fZ);
        for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
          var GZ;
          ZZ[pZ] || this.makeSound(ZZ, pZ)
        }
        return sZ
      }
      makeSound(ZZ, fZ) {
        (0, KZ.c)(fZ);
        const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
        return ZZ[fZ] = QZ, QZ
      }
      freeSoundsAfterGame() {
        (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);