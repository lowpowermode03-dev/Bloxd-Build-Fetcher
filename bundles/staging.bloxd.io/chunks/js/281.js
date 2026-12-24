export const id = 281;
export const ids = [279, 281];
export const modules = {
  42136: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      openTeamRace: () => hu,
      showTeamRaceResult: () => gu
    });
    Ui(4977), Ui(39497), Ui(39499);
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(1470),
      li = Ui(1803),
      Gi = Ui(5434),
      Ii = Ui(39004),
      vi = Ui(38983),
      Si = Ui(4864),
      Pi = Ui(4359),
      Di = Ui(1845),
      Zi = Ui(3235),
      Xi = Ui(1939),
      Qi = Ui(1397),
      zi = (Ui(5557), Ui(2696)),
      Yi = Ui(4013),
      di = Ui(5168),
      si = Ui(2990),
      Oi = Ui(2067),
      ti = Ui(4492),
      Ti = Ui(5259),
      qi = Ui(4469),
      gi = Ui(4054),
      ri = Ui(39463),
      ki = Ui(3240),
      ji = Ui(4933),
      ni = Ui(1960),
      Vi = Ui(7432),
      Hi = Ui(1366);

    function Ei(ii, ui) {
      return ii(`teamRace:team_${ui}`)
    }

    function fi(ii) {
      return `TeamRaceTeam-${ii}`
    }

    function Ni(ii) {
      let {
        team: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)();
      return (0, Hi.jsxs)("span", {
        className: Ri()("TeamRaceTeamName", fi(ui)),
        children: [(0, Hi.jsx)(Vi.b, {
          team: ui
        }), " ", Ei(Ui, ui)]
      })
    }

    function yi(ii) {
      const [ui, Ui] = ii.teams, ei = ui.superGems + Ui.superGems;
      if (ei <= 0 || ui.superGems === Ui.superGems) return [50, 50];
      const Ri = ui.superGems > Ui.superGems,
        [Wi, mi] = Ri ? [ui.superGems, Ui.superGems] : [Ui.superGems, ui.superGems],
        li = mi > 0 ? Math.min(Math.ceil(100 * Wi / ei), 99) : 100;
      return Ri ? [li, 100 - li] : [100 - li, li]
    }

    function Ki(ii) {
      let {
        race: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)(), [ei, li] = ui.teams, Gi = yi(ui), Ii = Gi[0], [vi, Si] = (0, Wi.useState)(50);
      return (0, Wi.useEffect)((() => {
        const ii = requestAnimationFrame((() => {
          Si(Ii)
        }));
        return () => {
          cancelAnimationFrame(ii)
        }
      }), [Ii]), (0, Hi.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Hi.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: ui.teams.map(((ii, ei) => {
            let {
              team: mi
            } = ii;
            return (0, Hi.jsxs)(Wi.Fragment, {
              children: [1 === ei && (0, Hi.jsx)("div", {
                className: "TeamRaceVs",
                children: Ui("teamRace:vs")
              }), (0, Hi.jsxs)("div", {
                className: Ri()("TeamRaceCrest", fi(mi), {
                  TeamRaceCrestOwn: mi === ui.own.team
                }),
                children: [(0, Hi.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Hi.jsx)(Vi.b, {
                    team: mi,
                    large: !0
                  })
                }), (0, Hi.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Hi.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: Ei(Ui, mi)
                  }), (0, Hi.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Ui("teamRace:share", {
                      share: Gi[ei]
                    })
                  })]
                })]
              })]
            }, mi)
          }))
        }), (0, Hi.jsxs)("div", {
          className: Ri()("TeamRaceTugBar", fi(li.team)),
          role: "img",
          "aria-label": Ui("teamRace:sharesA11y", {
            first: Ei(Ui, ei.team),
            firstShare: Gi[0],
            second: Ei(Ui, li.team),
            secondShare: Gi[1]
          }),
          children: [(0, Hi.jsx)("div", {
            className: Ri()("TeamRaceTugFill", fi(ei.team)),
            style: {
              transform: `scaleX(${vi/100})`
            }
          }), (0, Hi.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${vi}%)`
            }
          })]
        })]
      })
    }

    function ci(ii) {
      let {
        race: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, mi.H)();
      if (Date.now() >= ui.endsAtMs) {
        const ii = (0, mi.g)(ei.code, "teamRace:raceOver", ui.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Hi.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Ui("teamRace:raceOver", {
            date: ii
          })
        })
      }
      return (0, Hi.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Hi.jsx)(Di.e, {
          name: "hourglass"
        }), (0, Hi.jsx)(ji.e, {
          toTime: ui.endsAtMs,
          short: !0
        })]
      })
    }
    const oi = "nova",
      Fi = "hands_0";

    function xi(ii) {
      var ui;
      return null !== (ui = ii.hyperPack) && void 0 !== ui ? ui : null
    }

    function ai(ii, ui) {
      return "gloves" === ui ? {
        pack: xi(ii),
        cut: !1
      } : "boots" === ui && null !== ii.restPack ? {
        pack: ii.restPack,
        cut: !1
      } : {
        pack: ii.topPack,
        cut: "boots" === ui
      }
    }

    function Ai(ii, ui) {
      return null === ai(ii, ui).pack
    }

    function Mi(ii, ui) {
      var Ui, ei;
      if ("gloves" === ui) {
        var Ri, Wi;
        const ui = xi(ii);
        return null !== (Ri = null === ui ? null : null === (Wi = (0, Gi.m)(ui)) || void 0 === Wi ? void 0 : Wi.cosmetics) && void 0 !== Ri ? Ri : {
          hands: Fi
        }
      }
      const {
        pack: mi,
        cut: li
      } = ai(ii, ui), Ii = null !== (Ui = null === mi ? null : null === (ei = (0, Gi.m)(mi)) || void 0 === ei ? void 0 : ei.cosmetics) && void 0 !== Ui ? Ui : Oi.b[oi].cosmetics;
      return li ? {
        shoes: Ii.shoes
      } : Ii
    }

    function bi(ii) {
      var ui;
      let {
        prizes: Ui,
        piece: ei,
        className: Wi,
        onOpen: li
      } = ii;
      const {
        t: Gi
      } = (0, mi.H)(), {
        pack: Ii,
        cut: vi
      } = ai(Ui, ei), Si = "gloves" === ei ? function(ii) {
        var ui, Ui;
        const ei = xi(ii);
        return null !== (ui = null !== (Ui = null === ei ? null : (0, Ti.c)(ei)) && void 0 !== Ui ? Ui : (0, Ti.d)("hands", Fi)) && void 0 !== ui ? ui : (0, ki.f)(oi)
      }(Ui) : null !== (ui = null === Ii ? null : (0, Ti.c)(Ii)) && void 0 !== ui ? ui : (0, ki.f)(oi), Pi = Ri()("TeamRaceArt", Wi, {
        TeamRaceArtFeet: vi
      }), Zi = (0, Hi.jsx)("img", {
        src: Si,
        alt: "",
        draggable: !1
      });
      return void 0 === li ? (0, Hi.jsx)("div", {
        className: Pi,
        children: Zi
      }) : (0, Hi.jsxs)("button", {
        type: "button",
        className: Ri()(Pi, "TeamRaceArtButton"),
        "aria-label": Gi("teamRace:seePrize"),
        onClick: li,
        children: [Zi, (0, Hi.jsx)(Di.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Ji(ii, ui) {
      const {
        topPack: Ui,
        restPack: ei
      } = ii, Ri = xi(ii);
      return (0, Wi.useMemo)((() => ({
        cosmetics: Mi({
          topPack: Ui,
          restPack: ei,
          hyperPack: Ri
        }, ui),
        emote: null
      })), [Ui, ei, Ri, ui])
    }

    function wi(ii) {
      let {
        prizes: ui,
        piece: Ui,
        name: ei
      } = ii;
      const Ri = Ji(ui, Ui);
      return (0, Hi.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": ei,
        children: (0, Hi.jsx)(ri.e, {
          outfit: Ri,
          fallback: (0, Hi.jsx)(bi, {
            prizes: ui,
            piece: Ui,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Bi(ii, ui) {
      return "gloves" === ui || "boots" === ui && (null !== ii.restPack || null === ii.topPack)
    }

    function Li(ii) {
      let {
        prizes: ui,
        piece: Ui,
        reveal: ei = !1,
        onOpen: li,
        name: Gi = "",
        children: Ii
      } = ii;
      const {
        t: vi
      } = (0, mi.H)(), Si = (0, Wi.useRef)(null);
      return (0, ni.e)(Si), (0, Hi.jsxs)("div", {
        className: Ri()("TeamRaceHero", {
          TeamRaceHeroReveal: ei
        }),
        children: [(0, Hi.jsx)("div", {
          ref: Si,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), ei && (0, Hi.jsx)(Ci, {}), ei && Bi(ui, Ui) ? (0, Hi.jsx)(wi, {
          prizes: ui,
          piece: Ui,
          name: Gi
        }) : (0, Hi.jsx)(bi, {
          prizes: ui,
          piece: Ui,
          className: "TeamRaceHeroArt",
          onOpen: li
        }), Ai(ui, Ui) && (0, Hi.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: vi("teamRace:artComingSoon")
        }), void 0 !== Ii && (0, Hi.jsx)("div", {
          className: "TeamRaceHeroText",
          children: Ii
        })]
      })
    }

    function Ci() {
      return (0, Hi.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ii, ui) => (0, Hi.jsx)("span", {
          style: {
            transform: `rotate(${45*ui}deg)`
          }
        }, ui)))
      })
    }

    function iu(ii) {
      let {
        team: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)();
      return (0, Hi.jsxs)("span", {
        className: Ri()("TeamRaceBadge", fi(ui)),
        children: [(0, Hi.jsx)(Di.e, {
          name: "award"
        }), Ui("teamRace:profileBadge")]
      })
    }

    function uu(ii, ui) {
      return "rest" !== ii && (0, ti.h)(ui) ? "skin" : "boots"
    }

    function Uu(ii, ui, Ui) {
      return "gloves" === Ui ? function(ii, ui) {
        return null === ui ? ii("teamRace:skinGloves") : (0, gi.k)(ui)
      }(ii, xi(ui)) : "boots" === Ui ? function(ii, ui) {
        return null === ui ? ii("teamRace:skinBoots") : (0, gi.k)(ui)
      }(ii, ui.restPack) : function(ii, ui) {
        return null === ui ? ii("teamRace:fullSkin") : (0, gi.k)(ui)
      }(ii, ui.topPack)
    }
    const eu = "\0";

    function Ru(ii) {
      let {
        labelKey: ui,
        gems: Ui,
        options: ei
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), [Wi, li = ""] = Ri(ui, {
        ...ei,
        gems: eu
      }).split(eu).map((ii => ii.replace(/^ | $/g, "\xa0")));
      return (0, Hi.jsxs)(Hi.Fragment, {
        children: [Wi, void 0 === Ui ? (0, Hi.jsx)(qi.k, {}) : (0, Hi.jsx)(qi.h, {
          amount: Ui
        }), li]
      })
    }

    function Wu(ii, ui) {
      return null !== ui && ui <= ii.topPlaces ? "top" : null !== ui && ui <= ii.prizePlaces ? "skin" : "rest"
    }

    function mu(ii) {
      var ui, Ui;
      let {
        race: ei,
        team: Ri,
        openPrize: Wi
      } = ii;
      const {
        t: li
      } = (0, mi.H)(), Gi = ei.prizes[Ri], Ii = Ei(li, Ri), vi = null === ei.result && ei.own.team === Ri && ei.own.superGems > 0 ? uu(Wu(ei, ei.own.place), Gi) : null, Si = (0, ti.h)(Gi), Pi = Si ? [{
        piece: "skin",
        title: li("teamRace:topPlayers", {
          places: ei.prizePlaces
        })
      }, {
        piece: "boots",
        title: li("teamRace:everyoneElse", {
          places: ei.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: li("teamRace:everyoneOnTeam", {
          places: ei.prizePlaces
        })
      }];
      return null !== (null !== (ui = ei.hyperBonus) && void 0 !== ui ? ui : null) && null !== (null !== (Ui = Gi.hyperPack) && void 0 !== Ui ? Ui : null) && Pi.push({
        piece: "gloves",
        title: Si ? li("teamRace:hyperRest") : li("teamRace:hyperRestNoSkin", {
          places: ei.prizePlaces
        })
      }), (0, Hi.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Hi.jsx)(Li, {
          prizes: Gi,
          piece: Si ? "skin" : "boots",
          onOpen: () => {
            Wi(Si ? "skin" : "boots")
          },
          children: (0, Hi.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Hi.jsx)(Vi.b, {
              team: Ri
            }), " ", li("teamRace:ifTeamWins", {
              team: Ii
            })]
          })
        }), (0, Hi.jsx)("div", {
          className: "TeamRaceTiers",
          children: Pi.map((ii => {
            let {
              piece: ui,
              title: Ui
            } = ii;
            return (0, Hi.jsx)(lu, {
              prizes: Gi,
              piece: ui,
              title: Ui,
              own: vi === ui,
              onOpen: Wi
            }, ui)
          }))
        })]
      })
    }

    function lu(ii) {
      let {
        prizes: ui,
        piece: Ui,
        title: ei,
        own: Wi = !1,
        className: li,
        onOpen: Gi
      } = ii;
      const {
        t: Ii
      } = (0, mi.H)(), vi = Uu(Ii, ui, Ui);
      return (0, Hi.jsxs)("button", {
        type: "button",
        className: Ri()("TeamRaceTier", `TeamRaceTier-${Ui}`, li, {
          TeamRaceTierOwn: Wi
        }),
        "aria-label": `${ei}: ${vi}. ${Ii("teamRace:seePrize")}`,
        onClick: () => {
          Gi(Ui)
        },
        children: [(0, Hi.jsx)(bi, {
          prizes: ui,
          piece: Ui
        }), (0, Hi.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Hi.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: ei
          }), (0, Hi.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: vi
          })]
        }), (0, Hi.jsx)(Di.e, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), Wi && (0, Hi.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Ii("teamRace:you")
        })]
      })
    }

    function Gu(ii) {
      var ui;
      let {
        race: Ui,
        close: ei
      } = ii;
      (0, zi.usePurchasesAllowed)(), (0, di.i)();
      const Ri = null !== (ui = Ui.hyperBonus) && void 0 !== ui ? ui : null;
      return null === Ri || Date.now() >= Ui.endsAtMs ? null : Ri.subscribed ? (0, Hi.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Hi.jsx)(Ru, {
          labelKey: "teamRace:hyperYours",
          gems: Ri.dailySuperGems
        })
      }) : (0, Yi.j)() && (0, zi.subscriptionsSold)() ? (0, Hi.jsx)(si.d, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          ei(), (0, Yi.r)(void 0, "teamRaceHyperRank")
        },
        children: (0, Hi.jsx)(Ru, {
          labelKey: "teamRace:hyperAdds",
          gems: Ri.dailySuperGems
        })
      }) : null
    }

    function Iu(ii) {
      let {
        prizes: ui,
        openPrize: Ui
      } = ii;
      const {
        t: ei
      } = (0, mi.H)();
      return (0, Hi.jsx)(lu, {
        prizes: ui,
        piece: "gloves",
        title: ei("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Ui
      })
    }
    var vu = Ui(1956),
      Su = Ui(5191),
      Pu = Ui(5328);

    function Du(ii) {
      let {
        race: ui,
        team: Ui,
        piece: ei,
        back: Wi
      } = ii;
      const {
        t: li
      } = (0, mi.H)(), Gi = ui.prizes[Ui], Ii = Ei(li, Ui), vi = Ji(Gi, ei), Si = (0, ti.h)(Gi), Pi = ei === (Si ? "skin" : "boots");
      return (0, Hi.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Hi.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: Uu(li, Gi, ei)
        }), (0, Hi.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Hi.jsx)(ri.e, {
            outfit: vi
          }), Ai(Gi, ei) && (0, Hi.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: li("teamRace:artComingSoon")
          })]
        }), null === ui.result && (0, Hi.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === ei && li(Si ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: Ii
          }), "boots" === ei && (0, Hi.jsx)("span", {
            children: li("teamRace:bootsLosingTop", {
              team: Ii,
              places: ui.prizePlaces
            })
          }), "skin" === ei && li("teamRace:skinGoesTo", {
            team: Ii,
            places: ui.prizePlaces
          }), "gloves" === ei && li("teamRace:glovesGoTo", {
            team: Ii,
            places: ui.prizePlaces
          }), Pi && (0, Hi.jsxs)("span", {
            className: Ri()("TeamRacePrizeDetailBadge", fi(Ui)),
            children: [(0, Hi.jsx)(Di.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Hi.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Hi.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: li("teamRace:profileBadge")
              }), li("teamRace:badgeGoesTo", {
                team: Ii,
                places: ui.topPlaces
              })]
            })]
          })]
        }), (0, Hi.jsx)(Xi.U, {
          className: "TeamRaceAction",
          onClick: Wi,
          children: li("teamRace:back")
        })]
      })
    }

    function Zu(ii, ui) {
      const [Ui, ei] = (0, Wi.useState)(null);
      return [null === Ui ? null : (0, Hi.jsx)(Du, {
        race: ii,
        team: Ui.team,
        piece: Ui.piece,
        back: () => {
          ei(null)
        }
      }), function(ii) {
        ei({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ui,
          piece: ii
        })
      }]
    }

    function Xu(ii) {
      let {
        race: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)(), {
        team: ei,
        place: Ri,
        prizeCutoff: Wi,
        superGems: li
      } = ui.own, Gi = Ei(Ui, ei);
      if (null !== ui.result) return null;
      if (li > 0 && "rest" !== Wu(ui, Ri) || null === Wi) return null;
      const Ii = Math.max(Wi - li + 1, 1);
      return (0, Hi.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Hi.jsx)(Ru, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Ii,
          options: {
            team: Gi,
            places: ui.prizePlaces
          }
        })
      })
    }
    const Qu = -1,
      zu = ["gold", "silver", "bronze"];

    function Yu(ii) {
      let {
        race: ui,
        team: Ui,
        row: ei,
        rowKey: Wi,
        open: li,
        toggle: Gi,
        openPrize: Ii,
        rowRef: vi
      } = ii;
      const {
        t: Si
      } = (0, mi.H)(), {
        place: Pi,
        superGems: Zi,
        isOwn: Xi,
        player: Qi
      } = ei, zi = Wu(ui, Pi), Yi = null !== Pi && Pi <= zu.length ? zu[Pi - 1] : null, di = null === ui.result, si = ui.prizes[Ui], Oi = uu(zi, si), ti = Ei(Si, Ui), Ti = Ri()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Xi,
        SeasonGiftingOwnRow: null === Qi
      }), gi = (0, Hi.jsxs)(Hi.Fragment, {
        children: [(0, Hi.jsx)("span", {
          className: Ri()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Yi
          }, null !== Yi && `TeamRaceMedal-${Yi}`),
          children: null === Pi ? "-" : Pi.toLocaleString()
        }), null === Qi ? (0, Hi.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: Si("teamRace:you")
        }) : (0, Hi.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Hi.jsx)(Su.h, {
            playerSocialPreview: {
              ...Qi,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !di
          })
        }), (0, Hi.jsx)(qi.h, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: Zi
        })]
      });
      return (0, Hi.jsxs)("li", {
        ref: vi,
        className: Ri()("TeamRaceRow", {
          TeamRaceRowOpen: li,
          TeamRaceRowBadgePlace: "top" === zi,
          TeamRaceRowLastBadgePlace: Pi === ui.topPlaces
        }),
        children: [di ? (0, Hi.jsx)("button", {
          type: "button",
          className: Ri()(Ti, "TeamRaceRowButton"),
          "aria-expanded": li,
          onClick: () => {
            Gi(Wi)
          },
          children: gi
        }) : (0, Hi.jsx)("div", {
          className: Ti,
          children: gi
        }), di && li && (0, Hi.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Hi.jsx)(bi, {
            prizes: si,
            piece: Oi,
            onOpen: () => {
              Ii(Oi, Ui)
            }
          }), (0, Hi.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Hi.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Uu(Si, si, Oi)
            }), "top" === zi && (0, Hi.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Hi.jsx)(Di.e, {
                name: "award"
              }), " ", Si("teamRace:profileBadge")]
            }), (0, Hi.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === zi && Si("teamRace:bootsGoTo", {
                team: ti
              }), "rest" !== zi && "skin" === Oi && Si("teamRace:skinGoesTo", {
                team: ti,
                places: ui.prizePlaces
              }), "rest" !== zi && "boots" === Oi && Si("teamRace:bootsEitherWay", {
                team: ti,
                places: ui.prizePlaces
              })]
            }), "rest" !== zi && "skin" === Oi && (0, Hi.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: Si("teamRace:bootsInsteadIfLoses", {
                team: ti,
                places: ui.prizePlaces,
                prize: Uu(Si, si, "boots")
              })
            }), "top" === zi && (0, Hi.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: Si("teamRace:badgeEitherWay", {
                team: ti,
                places: ui.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function du(ii) {
      let {
        race: ui,
        teamState: Ui,
        share: ei,
        lists: li,
        shown: Gi,
        openPrize: Ii,
        openKey: vi,
        setOpenKey: Si,
        scrollMemory: Pi
      } = ii;
      const {
        t: Di
      } = (0, mi.H)(), {
        team: Zi,
        top: Xi
      } = Ui, Qi = ii => {
        Si(Zi, vi === ii ? null : ii)
      }, zi = "loaded" === li, Yi = zi && Xi.some((ii => ii.isOwn)), di = zi && ui.own.team === Zi && !Yi && ui.own.superGems > 0, si = (0, Wi.useRef)(null), Oi = (0, Wi.useRef)(null), ti = (0, Wi.useRef)(!1);
      return (0, Wi.useEffect)((() => {
        const ii = si.current,
          ui = Oi.current;
        if (ti.current || null === ii || 0 === ii.clientHeight) return;
        const Ui = Pi[Zi];
        null !== Ui ? (ii.scrollTop = Ui, ti.current = !0) : null !== ui && (ii.scrollTop = ui.offsetTop - ii.offsetTop - ii.clientHeight / 2, ti.current = !0)
      }), [Yi, Gi, zi, Pi, Zi]), (0, Hi.jsxs)("section", {
        className: Ri()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", fi(Zi)),
        children: [(0, Hi.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Hi.jsx)(Ni, {
            team: Zi
          }), (0, Hi.jsx)("span", {
            className: "TeamRaceListShare",
            children: Di("teamRace:share", {
              share: ei
            })
          })]
        }), !zi && (0, Hi.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === li ? Di("teamRace:leaderboardError") : (0, Hi.jsx)(vu.e, {})
        }), zi && 0 === Xi.length && !di && (0, Hi.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Di("teamRace:noScoreYet")
        }), zi && Xi.length > 0 && (0, Hi.jsx)("ol", {
          ref: si,
          className: "SeasonGiftingRows",
          onScroll: ii => {
            Pi[Zi] = ii.currentTarget.scrollTop
          },
          children: Xi.map((ii => (0, Hi.jsx)(Yu, {
            race: ui,
            team: Zi,
            row: {
              place: ii.place,
              superGems: ii.superGems,
              isOwn: ii.isOwn,
              player: ii.player
            },
            rowKey: ii.place,
            open: vi === ii.place,
            toggle: Qi,
            openPrize: Ii,
            rowRef: ii.isOwn ? Oi : void 0
          }, ii.place)))
        }), di && (0, Hi.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Hi.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Hi.jsx)(Yu, {
              race: ui,
              team: Zi,
              row: {
                place: ui.own.place,
                superGems: ui.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: Qu,
              open: vi === Qu,
              toggle: Qi,
              openPrize: Ii
            })
          }), (0, Hi.jsx)(Xu, {
            race: ui
          })]
        })]
      })
    }

    function su(ii) {
      let {
        race: ui,
        lists: Ui
      } = ii;
      const {
        t: ei
      } = (0, mi.H)(), [li, Gi] = (0, Wi.useState)(ui.own.team), [Ii, vi] = Zu(ui, ui.own.team), [Si, Pi] = (0, Wi.useState)({
        sun: null,
        moon: null
      }), Di = (ii, ui) => {
        Pi((Ui => ({
          ...Ui,
          [ii]: ui
        })))
      }, Zi = (0, Wi.useRef)({
        sun: null,
        moon: null
      }), Xi = yi(ui);
      return null !== Ii ? Ii : (0, Hi.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Hi.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Hi.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: ei("teamRace:leaderboard")
          }), null === ui.result && (0, Hi.jsx)(ci, {
            race: ui
          })]
        }), (0, Hi.jsx)(Pu.e, {
          className: "TeamRaceTabs",
          ariaLabel: ei("teamRace:teamTabs"),
          value: li,
          onChange: Gi,
          options: ui.teams.map(((ii, ui) => {
            let {
              team: Ui
            } = ii;
            return {
              value: Ui,
              label: (0, Hi.jsxs)(Hi.Fragment, {
                children: [(0, Hi.jsx)(Ni, {
                  team: Ui
                }), " ", ei("teamRace:share", {
                  share: Xi[ui]
                })]
              })
            }
          }))
        }), (0, Hi.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: ui.teams.map(((ii, ei) => (0, Hi.jsx)("div", {
            className: Ri()("TeamRaceListSlot", {
              TeamRaceListShown: ii.team === li
            }),
            children: (0, Hi.jsx)(du, {
              race: ui,
              teamState: ii,
              share: Xi[ei],
              lists: Ui,
              shown: ii.team === li,
              openPrize: vi,
              openKey: Si[ii.team],
              setOpenKey: Di,
              scrollMemory: Zi.current
            })
          }, ii.team)))
        })]
      })
    }
    var Ou = Ui(7434),
      tu = Ui(7438);

    function Tu(ii) {
      (0, Wi.useEffect)((() => {
        ii && Ii.soundManager.play("exp_levelup", .6)
      }), [ii])
    }

    function qu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      li.NotificationProvider.showCustomPopup({
        body: ii,
        middleScreenPopupClassName: Ri()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: ui
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function hu(ii, ui) {
      null !== ii.result ? ((0, Ou.f)("result", ii.raceId, ui), gu(ii, ii.result, !0)) : (0, Ou.d)("intro", ii.raceId, ui) ? ru(ii) : ((0, Ou.f)("intro", ii.raceId, ui), qu((ui => (0, Hi.jsx)(ju, {
        race: ii,
        close: ui
      }))))
    }

    function gu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      qu((ei => (0, Hi.jsx)(fu, {
        race: ii,
        result: ui,
        close: ei,
        sting: Ui
      })))
    }

    function ru(ii) {
      qu((ui => (0, Hi.jsx)(Hu, {
        opened: ii,
        close: ui
      })))
    }

    function ku(ii) {
      let {
        opened: ui
      } = ii;
      const Ui = (0, tu.e)(!0, !0),
        ei = "loaded" === Ui.status && Ui.race.raceId === ui.raceId;
      return (0, Hi.jsx)(su, {
        race: ei ? Ui.race : ui,
        lists: ei ? "loaded" : "loading" === Ui.status ? "loading" : "error"
      })
    }

    function ju(ii) {
      let {
        race: ui,
        close: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Wi
      } = (0, mi.H)(), li = ui.own.team, Gi = Ei(ei, li), [Ii, vi] = Zu(ui, li);
      if (Tu(!0), null !== Ii) return Ii;
      const Si = ii => (0, mi.g)(Wi.code, "teamRace:dates", ii, {
        day: "numeric",
        month: "short"
      });
      return (0, Hi.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Hi.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: ei("teamRace:dates", {
            from: Si(ui.startsAtMs),
            to: Si(ui.endsAtMs)
          })
        }), (0, Hi.jsxs)("div", {
          className: Ri()("TeamRaceReveal", fi(li)),
          children: [(0, Hi.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, Hi.jsx)(Ci, {}), (0, Hi.jsx)(Vi.b, {
              team: li,
              large: !0
            })]
          }), (0, Hi.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: ei("teamRace:yourTeam", {
              team: Gi
            })
          })]
        }), (0, Hi.jsx)(Ki, {
          race: ui
        }), (0, Hi.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Hi.jsx)(Ru, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Hi.jsx)("div", {
          className: "TeamRaceLine",
          children: ei("teamRace:howItScores", {
            team: Gi
          })
        }), (0, Hi.jsx)(mu, {
          race: ui,
          team: li,
          openPrize: vi
        }), (0, Hi.jsx)(Xi.j, {
          className: "TeamRaceAction",
          onClick: () => {
            Ui(), ru(ui)
          },
          children: ei("teamRace:letsGo")
        })]
      })
    }

    function nu(ii) {
      let {
        race: ui,
        close: Ui,
        from: ei
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)();
      return (0, Hi.jsxs)(Xi.U, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: ei
        },
        onClick: () => {
          Ui(),
            function(ii) {
              qu((() => (0, Hi.jsx)(ku, {
                opened: ii
              })), !0)
            }(ui)
        },
        children: [(0, Hi.jsx)(Di.e, {
          name: "ranking-star"
        }), " ", Ri("teamRace:leaderboard")]
      })
    }

    function Vu(ii) {
      let {
        race: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, mi.H)(), {
        team: Wi,
        superGems: li,
        place: Gi
      } = ui.own, Ii = Ei(ei, Wi);
      return (0, Hi.jsxs)("div", {
        className: Ri()("TeamRaceYou SmallTextBold", fi(Wi)),
        children: [(0, Hi.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Hi.jsx)(Vi.b, {
            team: Wi
          }), 0 === li && ei("teamRace:yourTeam", {
            team: Ii
          }), li > 0 && (0, Hi.jsxs)(Hi.Fragment, {
            children: [(0, Hi.jsx)(Ru, {
              labelKey: "teamRace:yourScore",
              gems: li
            }), null !== Gi && (0, Hi.jsx)("span", {
              className: "TeamRacePlace",
              children: ei("teamRace:placeOnTeam", {
                place: Gi.toLocaleString(),
                team: Ii
              })
            })]
          })]
        }), (0, Hi.jsx)(nu, {
          race: ui,
          close: Ui,
          from: "panel"
        }), (0, Hi.jsx)(Xu, {
          race: ui
        })]
      })
    }

    function Hu(ii) {
      let {
        opened: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, mi.H)(), Ri = function(ii) {
        const ui = (0, tu.e)(!0);
        return "loaded" === ui.status && ui.race.raceId === ii.raceId ? ui.race : ii
      }(ui), [Wi, li] = Zu(Ri, Ri.own.team);
      return null !== Wi ? Wi : (0, Hi.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Hi.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Hi.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: ei("teamRace:title")
          }), (0, Hi.jsx)(ci, {
            race: Ri
          })]
        }), (0, Hi.jsx)(Ki, {
          race: Ri
        }), (0, Hi.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Hi.jsx)(Ru, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Hi.jsx)(Vu, {
          race: Ri,
          close: Ui
        }), (0, Hi.jsx)(mu, {
          race: Ri,
          team: Ri.own.team,
          openPrize: li
        }), Date.now() < Ri.endsAtMs && (0, Hi.jsx)(Xi.j, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            Ui(), (0, Zi.s)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: ei("teamRace:openStore")
        }), (0, Hi.jsx)(Gu, {
          race: Ri,
          close: Ui
        })]
      })
    }

    function Eu(ii) {
      let {
        race: ui,
        result: Ui,
        className: ei
      } = ii;
      const {
        t: Wi
      } = (0, mi.H)(), {
        team: li,
        superGems: Gi,
        place: Ii
      } = ui.own, vi = !(Ui.winningTeam === li ? "top" === Ui.ownPrize || "skin" === Ui.ownPrize : "rest" === Ui.ownPrize) && null !== Ii && Ii <= ui.prizePlaces, Si = null !== Ii && !vi;
      return (0, Hi.jsxs)("span", {
        className: Ri()("TeamRaceFinalScore", ei, fi(li)),
        children: [(0, Hi.jsx)(Ru, {
          labelKey: "teamRace:yourScore",
          gems: Gi
        }), Si && (0, Hi.jsx)("span", {
          className: "TeamRacePlace",
          children: Wi("teamRace:placeOnTeam", {
            place: Ii.toLocaleString(),
            team: Ei(Wi, li)
          })
        })]
      })
    }

    function fu(ii) {
      let {
        race: ui,
        result: Ui,
        close: ei,
        sting: Wi
      } = ii;
      const {
        t: li
      } = (0, mi.H)(), {
        winningTeam: Ii,
        ownPrize: Zi,
        restPrizeTo: zi
      } = Ui, {
        team: Yi,
        superGems: di
      } = ui.own, si = Ii === Yi, Oi = ui.prizes[Yi], ti = Ei(li, Yi), Ti = uu(null !== Zi && void 0 !== Zi ? Zi : "skin", Oi), qi = Uu(li, Oi, Ti), gi = null === Zi ? null : "boots" === Ti ? Oi.restPack : Oi.topPack, ri = si && "rest" === Zi && !0 === Ui.ownHyperPiece, {
        userContext: ki
      } = (0, Qi.d)(), [ji, ni] = Zu(ui, Yi);
      return Tu(Wi && null !== Zi), null !== ji ? ji : (0, Hi.jsxs)("div", {
        className: Ri()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !si
        }),
        children: [(0, Hi.jsxs)("div", {
          className: Ri()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", fi(Ii)),
          children: [si && (0, Hi.jsxs)(Hi.Fragment, {
            children: [(0, Hi.jsx)(Di.e, {
              name: "trophy"
            }), " ", li("teamRace:won", {
              team: ti
            })]
          }), !si && (0, Hi.jsxs)(Hi.Fragment, {
            children: [(0, Hi.jsx)(Vi.b, {
              team: Ii
            }), " ", li("teamRace:otherTeamWon", {
              team: Ei(li, Ii)
            })]
          })]
        }), null !== Zi && (0, Hi.jsxs)(Li, {
          prizes: Oi,
          piece: Ti,
          reveal: !0,
          name: qi,
          onOpen: () => {
            ni(Ti)
          },
          children: [(0, Hi.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: li("teamRace:youGot")
          }), (0, Hi.jsx)("div", {
            className: "TeamRaceHeroName",
            children: qi
          }), "top" === Zi && (0, Hi.jsx)(iu, {
            team: Yi
          }), di > 0 && (0, Hi.jsx)(Eu, {
            className: "TeamRaceHeroScore",
            race: ui,
            result: Ui
          })]
        }), ri && (0, Hi.jsx)(Iu, {
          prizes: Oi,
          openPrize: ni
        }), (0, Hi.jsx)(Ki, {
          race: ui
        }), si && null === Zi && (0, Hi.jsx)("div", {
          className: "TeamRaceLine",
          children: li("spentDuringRace" === zi ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: ti
          })
        }), !si && (0, Hi.jsx)("div", {
          className: "TeamRaceLine",
          children: li("teamRace:lostThanks", {
            team: ti
          })
        }), !si && null === Zi && di > 0 && (0, Hi.jsx)(Eu, {
          className: "TeamRaceLine",
          race: ui,
          result: Ui
        }), !si && null === Zi && (0, Hi.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: li("teamRace:lostNoPrize")
        }), !si && Ui.ownBadge && (0, Hi.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Hi.jsx)(iu, {
            team: Yi
          }), li("teamRace:lostBadge", {
            team: ti,
            places: ui.topPlaces
          })]
        }), (0, Hi.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Hi.jsx)(nu, {
            race: ui,
            close: ei,
            from: "result"
          }), (0, Hi.jsx)(Xi.j, {
            className: "TeamRaceAction",
            analyticsClick: null !== gi ? {
              id: "team_race.wear_it",
              value: null !== Zi && void 0 !== Zi ? Zi : void 0
            } : void 0,
            onClick: () => {
              var ii;
              (ei(), null !== gi) && (! function(ii, ui) {
                for (const Wi of ui) null !== Wi && ii.addOwnedCosmeticPack(Wi);
                const Ui = ii.getOwnedCosmeticPacks(),
                  ei = Object.assign({}, ...ui.map((ii => {
                    var ui, Ui;
                    return null !== (ui = null === ii ? null : null === (Ui = (0, Gi.m)(ii)) || void 0 === Ui ? void 0 : Ui.cosmetics) && void 0 !== ui ? ui : {}
                  }))),
                  Ri = (0, Si.u)(ii, ei, Ui);
                Ri.length > 0 && (0, vi.e)(ii, Ri)
              }(ki, [gi, ri && null !== (ii = Oi.hyperPack) && void 0 !== ii ? ii : null]), (0, Pi.d)("packGranted"))
            },
            children: li(null !== gi ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39004: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      soundManager: () => zi,
      soundVolumes: () => Xi
    });
    var ei = Ui(13801),
      Ri = Ui(8195),
      Wi = Ui(13794),
      mi = Ui(39007),
      li = Ui(39046),
      Gi = Ui(31),
      Ii = Ui(22),
      vi = Ui(39015),
      Si = Ui(39018),
      Pi = Ui(39022),
      Di = Ui(39034),
      Zi = Ui(39041);
    const Xi = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Qi {
      constructor(ii, ui) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
          src: [...(0, ei.n)(ii).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ii = this._howl.play(Wi.b);
        (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
        const ui = {
          stop: () => {
            var Ui;
            return null === (Ui = this.liveHowl()) || void 0 === Ui || Ui.stop(ii), ui
          },
          fade: (Ui, ei, Ri) => {
            var Wi;
            return null === (Wi = this.liveHowl()) || void 0 === Wi || Wi.fade(Ui, ei, Ri, ii), ui
          },
          rate: Ui => {
            var ei;
            return null === (ei = this.liveHowl()) || void 0 === ei || ei.rate(Ui, ii), ui
          },
          setRelativeVolume: Ui => {
            if (Ui > 1) throw new Error("Volume should be <= 1");
            const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
              Ri = this.liveHowl();
            return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
          }
        };
        return ui
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wi.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ii) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ii), this._howl.volume(ii)
      }
    }
    const zi = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
          for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
        }))
      }
      play(ii, ui) {
        const Ui = this.loadSound(this.stereoSounds, ii).play();
        return Ui.setRelativeVolume(ui), Ui
      }
      preload(ii) {
        const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
        if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
        for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
      }
      preloadAtIdle(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
        const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
        for (const Ri of Ui) this.idlePreloads.add(Ri);
        const ei = this.idlePreloadGeneration;
        (0, Si.b)(Ui, {
          ...ui,
          YU: () => ei !== this.idlePreloadGeneration,
          fetchFile: ii => {
            this.idlePreloads.delete(ii);
            try {
              return this.preload(ii), Promise.resolve()
            } catch (ui) {
              return Promise.reject(ui)
            }
          }
        })
      }
      loadSound(ii, ui) {
        const Ui = ii[ui];
        if (Ui) return Ui;
        const Ri = this.makeSound(ii, ui);
        for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
          var Wi;
          ii[mi] || this.makeSound(ii, mi)
        }
        return Ri
      }
      makeSound(ii, ui) {
        (0, Di.b)(ui);
        const Ui = new Qi(ui, Ii.c.get("soundVolume"));
        return ii[ui] = Ui, Ui
      }
      freeSoundsAfterGame() {
        (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);