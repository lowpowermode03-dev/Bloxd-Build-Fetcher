export const id = 281;
export const ids = [279, 281];
export const modules = {
  42220: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      openTeamRace: () => Or,
      showTeamRaceResult: () => jr
    });
    Bt(4866), Bt(39525), Bt(39533);
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(1452),
      Lt = Bt(1781),
      Yt = Bt(5304),
      Dt = Bt(39058),
      dt = Bt(39033),
      xt = Bt(4747),
      nt = Bt(4254),
      Ut = Bt(1815),
      Mt = Bt(3180),
      it = Bt(1902),
      Wt = Bt(1366),
      ft = (Bt(5425), Bt(2662)),
      Kt = Bt(3873),
      Zt = Bt(5051),
      Xt = Bt(2939),
      Qt = Bt(2018),
      wt = Bt(4379),
      ht = Bt(5139),
      Ot = Bt(4354),
      jt = Bt(3929),
      Pt = Bt(39500),
      ct = Bt(3188),
      bt = Bt(4815),
      mt = Bt(1921),
      yt = Bt(7309),
      Ft = Bt(1338);

    function pt(tt, rt) {
      return tt(`teamRace:team_${rt}`)
    }

    function st(tt) {
      return `TeamRaceTeam-${tt}`
    }

    function Ct(tt) {
      let {
        team: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)();
      return (0, Ft.jsxs)("span", {
        className: St()("TeamRaceTeamName", st(rt)),
        children: [(0, Ft.jsx)(yt.c, {
          team: rt
        }), " ", pt(Bt, rt)]
      })
    }

    function Vt(tt) {
      const [rt, Bt] = tt.teams, kt = rt.superGems + Bt.superGems;
      if (kt <= 0 || rt.superGems === Bt.superGems) return [50, 50];
      const St = rt.superGems > Bt.superGems,
        [Nt, gt] = St ? [rt.superGems, Bt.superGems] : [Bt.superGems, rt.superGems],
        Lt = gt > 0 ? Math.min(Math.ceil(100 * Nt / kt), 99) : 100;
      return St ? [Lt, 100 - Lt] : [100 - Lt, Lt]
    }

    function Tt(tt) {
      let {
        race: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)(), [kt, Lt] = rt.teams, Yt = Vt(rt), Dt = Yt[0], [dt, xt] = (0, Nt.useState)(50);
      return (0, Nt.useEffect)((() => {
        const tt = requestAnimationFrame((() => {
          xt(Dt)
        }));
        return () => {
          cancelAnimationFrame(tt)
        }
      }), [Dt]), (0, Ft.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Ft.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: rt.teams.map(((tt, kt) => {
            let {
              team: gt
            } = tt;
            return (0, Ft.jsxs)(Nt.Fragment, {
              children: [1 === kt && (0, Ft.jsx)("div", {
                className: "TeamRaceVs",
                children: Bt("teamRace:vs")
              }), (0, Ft.jsxs)("div", {
                className: St()("TeamRaceCrest", st(gt), {
                  TeamRaceCrestOwn: gt === rt.own.team
                }),
                children: [(0, Ft.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Ft.jsx)(yt.c, {
                    team: gt,
                    large: !0
                  })
                }), (0, Ft.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Ft.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: pt(Bt, gt)
                  }), (0, Ft.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Bt("teamRace:share", {
                      share: Yt[kt]
                    })
                  })]
                })]
              })]
            }, gt)
          }))
        }), (0, Ft.jsxs)("div", {
          className: St()("TeamRaceTugBar", st(Lt.team)),
          role: "img",
          "aria-label": Bt("teamRace:sharesA11y", {
            first: pt(Bt, kt.team),
            firstShare: Yt[0],
            second: pt(Bt, Lt.team),
            secondShare: Yt[1]
          }),
          children: [(0, Ft.jsx)("div", {
            className: St()("TeamRaceTugFill", st(kt.team)),
            style: {
              transform: `scaleX(${dt/100})`
            }
          }), (0, Ft.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${dt}%)`
            }
          })]
        })]
      })
    }

    function ut(tt) {
      let {
        race: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, gt.B)();
      if (Date.now() >= rt.endsAtMs) {
        const tt = (0, gt.e)(kt.code, "teamRace:raceOver", rt.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Ft.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Bt("teamRace:raceOver", {
            date: tt
          })
        })
      }
      return (0, Ft.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Ft.jsx)(Ut.b, {
          name: "hourglass"
        }), (0, Ft.jsx)(bt.e, {
          toTime: rt.endsAtMs,
          short: !0
        })]
      })
    }
    const Jt = "nova",
      At = "hands_0";

    function qt(tt) {
      var rt;
      return null !== (rt = tt.hyperPack) && void 0 !== rt ? rt : null
    }

    function zt(tt, rt) {
      return "gloves" === rt ? {
        pack: qt(tt),
        cut: !1
      } : "boots" === rt && null !== tt.restPack ? {
        pack: tt.restPack,
        cut: !1
      } : {
        pack: tt.topPack,
        cut: "boots" === rt
      }
    }

    function lt(tt, rt) {
      return null === zt(tt, rt).pack
    }

    function ot(tt, rt) {
      var Bt, kt;
      if ("gloves" === rt) {
        var St, Nt;
        const rt = qt(tt);
        return null !== (St = null === rt ? null : null === (Nt = (0, Yt.k)(rt)) || void 0 === Nt ? void 0 : Nt.cosmetics) && void 0 !== St ? St : {
          hands: At
        }
      }
      const {
        pack: gt,
        cut: Lt
      } = zt(tt, rt), Dt = null !== (Bt = null === gt ? null : null === (kt = (0, Yt.k)(gt)) || void 0 === kt ? void 0 : kt.cosmetics) && void 0 !== Bt ? Bt : Qt.c[Jt].cosmetics;
      return Lt ? {
        shoes: Dt.shoes
      } : Dt
    }

    function et(tt) {
      var rt;
      let {
        prizes: Bt,
        piece: kt,
        className: Nt,
        onOpen: Lt
      } = tt;
      const {
        t: Yt
      } = (0, gt.B)(), {
        pack: Dt,
        cut: dt
      } = zt(Bt, kt), xt = "gloves" === kt ? function(tt) {
        var rt, Bt;
        const kt = qt(tt);
        return null !== (rt = null !== (Bt = null === kt ? null : (0, ht.b)(kt)) && void 0 !== Bt ? Bt : (0, ht.f)("hands", At)) && void 0 !== rt ? rt : (0, ct.e)(Jt)
      }(Bt) : null !== (rt = null === Dt ? null : (0, ht.b)(Dt)) && void 0 !== rt ? rt : (0, ct.e)(Jt), nt = St()("TeamRaceArt", Nt, {
        TeamRaceArtFeet: dt
      }), Mt = (0, Ft.jsx)("img", {
        src: xt,
        alt: "",
        draggable: !1
      });
      return void 0 === Lt ? (0, Ft.jsx)("div", {
        className: nt,
        children: Mt
      }) : (0, Ft.jsxs)("button", {
        type: "button",
        className: St()(nt, "TeamRaceArtButton"),
        "aria-label": Yt("teamRace:seePrize"),
        onClick: Lt,
        children: [Mt, (0, Ft.jsx)(Ut.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Ht(tt, rt) {
      const {
        topPack: Bt,
        restPack: kt
      } = tt, St = qt(tt);
      return (0, Nt.useMemo)((() => ({
        cosmetics: ot({
          topPack: Bt,
          restPack: kt,
          hyperPack: St
        }, rt),
        emote: null
      })), [Bt, kt, St, rt])
    }

    function vt(tt) {
      let {
        prizes: rt,
        piece: Bt,
        name: kt
      } = tt;
      const St = Ht(rt, Bt);
      return (0, Ft.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": kt,
        children: (0, Ft.jsx)(Pt.d, {
          outfit: St,
          fallback: (0, Ft.jsx)(et, {
            prizes: rt,
            piece: Bt,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function It(tt, rt) {
      return "gloves" === rt || "boots" === rt && (null !== tt.restPack || null === tt.topPack)
    }

    function Gt(tt) {
      let {
        prizes: rt,
        piece: Bt,
        reveal: kt = !1,
        onOpen: Lt,
        name: Yt = "",
        children: Dt
      } = tt;
      const {
        t: dt
      } = (0, gt.B)(), xt = (0, Nt.useRef)(null);
      return (0, mt.e)(xt), (0, Ft.jsxs)("div", {
        className: St()("TeamRaceHero", {
          TeamRaceHeroReveal: kt
        }),
        children: [(0, Ft.jsx)("div", {
          ref: xt,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), kt && (0, Ft.jsx)(Rt, {}), kt && It(rt, Bt) ? (0, Ft.jsx)(vt, {
          prizes: rt,
          piece: Bt,
          name: Yt
        }) : (0, Ft.jsx)(et, {
          prizes: rt,
          piece: Bt,
          className: "TeamRaceHeroArt",
          onOpen: Lt
        }), lt(rt, Bt) && (0, Ft.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: dt("teamRace:artComingSoon")
        }), void 0 !== Dt && (0, Ft.jsx)("div", {
          className: "TeamRaceHeroText",
          children: Dt
        })]
      })
    }

    function Rt() {
      return (0, Ft.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((tt, rt) => (0, Ft.jsx)("span", {
          style: {
            transform: `rotate(${45*rt}deg)`
          }
        }, rt)))
      })
    }

    function Et(tt) {
      let {
        team: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)();
      return (0, Ft.jsxs)("span", {
        className: St()("TeamRaceBadge", st(rt)),
        children: [(0, Ft.jsx)(Ut.b, {
          name: "award"
        }), Bt("teamRace:profileBadge")]
      })
    }

    function tr(tt, rt) {
      return "rest" !== tt && (0, wt.g)(rt) ? "skin" : "boots"
    }

    function rr(tt, rt, Bt) {
      return "gloves" === Bt ? function(tt, rt) {
        return null === rt ? tt("teamRace:skinGloves") : (0, jt.h)(rt)
      }(tt, qt(rt)) : "boots" === Bt ? function(tt, rt) {
        return null === rt ? tt("teamRace:skinBoots") : (0, jt.h)(rt)
      }(tt, rt.restPack) : function(tt, rt) {
        return null === rt ? tt("teamRace:fullSkin") : (0, jt.h)(rt)
      }(tt, rt.topPack)
    }
    const Br = "\0";

    function kr(tt) {
      let {
        labelKey: rt,
        gems: Bt,
        options: kt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), [Nt, Lt = ""] = St(rt, {
        ...kt,
        gems: Br
      }).split(Br).map((tt => tt.replace(/^ | $/g, "\xa0")));
      return (0, Ft.jsxs)(Ft.Fragment, {
        children: [Nt, void 0 === Bt ? (0, Ft.jsx)(Ot.i, {}) : (0, Ft.jsx)(Ot.h, {
          amount: Bt
        }), Lt]
      })
    }

    function Sr(tt, rt) {
      return null !== rt && rt <= tt.topPlaces ? "top" : null !== rt && rt <= tt.prizePlaces ? "skin" : "rest"
    }

    function Nr(tt) {
      var rt, Bt;
      let {
        race: kt,
        team: St,
        openPrize: Nt
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)(), Yt = kt.prizes[St], Dt = pt(Lt, St), dt = null === kt.result && kt.own.team === St && kt.own.superGems > 0 ? tr(Sr(kt, kt.own.place), Yt) : null, xt = (0, wt.g)(Yt), nt = xt ? [{
        piece: "skin",
        title: Lt("teamRace:topPlayers", {
          places: kt.prizePlaces
        })
      }, {
        piece: "boots",
        title: Lt("teamRace:everyoneElse", {
          places: kt.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: Lt("teamRace:everyoneOnTeam", {
          places: kt.prizePlaces
        })
      }];
      return null !== (null !== (rt = kt.hyperBonus) && void 0 !== rt ? rt : null) && null !== (null !== (Bt = Yt.hyperPack) && void 0 !== Bt ? Bt : null) && nt.push({
        piece: "gloves",
        title: xt ? Lt("teamRace:hyperRest") : Lt("teamRace:hyperRestNoSkin", {
          places: kt.prizePlaces
        })
      }), (0, Ft.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Ft.jsx)(Gt, {
          prizes: Yt,
          piece: xt ? "skin" : "boots",
          onOpen: () => {
            Nt(xt ? "skin" : "boots")
          },
          children: (0, Ft.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Ft.jsx)(yt.c, {
              team: St
            }), " ", Lt("teamRace:ifTeamWins", {
              team: Dt
            })]
          })
        }), (0, Ft.jsx)("div", {
          className: "TeamRaceTiers",
          children: nt.map((tt => {
            let {
              piece: rt,
              title: Bt
            } = tt;
            return (0, Ft.jsx)(gr, {
              prizes: Yt,
              piece: rt,
              title: Bt,
              own: dt === rt,
              onOpen: Nt
            }, rt)
          }))
        })]
      })
    }

    function gr(tt) {
      let {
        prizes: rt,
        piece: Bt,
        title: kt,
        own: Nt = !1,
        className: Lt,
        onOpen: Yt
      } = tt;
      const {
        t: Dt
      } = (0, gt.B)(), dt = rr(Dt, rt, Bt);
      return (0, Ft.jsxs)("button", {
        type: "button",
        className: St()("TeamRaceTier", `TeamRaceTier-${Bt}`, Lt, {
          TeamRaceTierOwn: Nt
        }),
        "aria-label": `${kt}: ${dt}. ${Dt("teamRace:seePrize")}`,
        onClick: () => {
          Yt(Bt)
        },
        children: [(0, Ft.jsx)(et, {
          prizes: rt,
          piece: Bt
        }), (0, Ft.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Ft.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: kt
          }), (0, Ft.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: dt
          })]
        }), (0, Ft.jsx)(Ut.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), Nt && (0, Ft.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Dt("teamRace:you")
        })]
      })
    }

    function Lr(tt) {
      var rt;
      let {
        race: Bt,
        close: kt
      } = tt;
      (0, ft.usePurchasesAllowed)(), (0, Zt.h)();
      const St = null !== (rt = Bt.hyperBonus) && void 0 !== rt ? rt : null;
      return null === St || Date.now() >= Bt.endsAtMs ? null : St.subscribed ? (0, Ft.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Ft.jsx)(kr, {
          labelKey: "teamRace:hyperYours",
          gems: St.dailySuperGems
        })
      }) : (0, Kt.n)() && (0, ft.subscriptionsSold)() ? (0, Ft.jsx)(Xt.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          kt(), (0, Kt.t)(void 0, "teamRaceHyperRank")
        },
        children: (0, Ft.jsx)(kr, {
          labelKey: "teamRace:hyperAdds",
          gems: St.dailySuperGems
        })
      }) : null
    }

    function Yr(tt) {
      let {
        prizes: rt,
        openPrize: Bt
      } = tt;
      const {
        t: kt
      } = (0, gt.B)();
      return (0, Ft.jsx)(gr, {
        prizes: rt,
        piece: "gloves",
        title: kt("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Bt
      })
    }
    var Dr = Bt(1912),
      dr = Bt(5068),
      xr = Bt(5200);

    function nr(tt) {
      let {
        race: rt,
        team: Bt,
        piece: kt,
        back: Nt
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)(), Yt = rt.prizes[Bt], Dt = pt(Lt, Bt), dt = Ht(Yt, kt), xt = (0, wt.g)(Yt), nt = kt === (xt ? "skin" : "boots");
      return (0, Ft.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Ft.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: rr(Lt, Yt, kt)
        }), (0, Ft.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Ft.jsx)(Pt.d, {
            outfit: dt
          }), lt(Yt, kt) && (0, Ft.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: Lt("teamRace:artComingSoon")
          })]
        }), null === rt.result && (0, Ft.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === kt && Lt(xt ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: Dt
          }), "boots" === kt && (0, Ft.jsx)("span", {
            children: Lt("teamRace:bootsLosingTop", {
              team: Dt,
              places: rt.prizePlaces
            })
          }), "skin" === kt && Lt("teamRace:skinGoesTo", {
            team: Dt,
            places: rt.prizePlaces
          }), "gloves" === kt && Lt("teamRace:glovesGoTo", {
            team: Dt,
            places: rt.prizePlaces
          }), nt && (0, Ft.jsxs)("span", {
            className: St()("TeamRacePrizeDetailBadge", st(Bt)),
            children: [(0, Ft.jsx)(Ut.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Ft.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Ft.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: Lt("teamRace:profileBadge")
              }), Lt("teamRace:badgeGoesTo", {
                team: Dt,
                places: rt.topPlaces
              })]
            })]
          })]
        }), (0, Ft.jsx)(it.X, {
          className: "TeamRaceAction",
          onClick: Nt,
          children: Lt("teamRace:back")
        })]
      })
    }

    function Ur(tt, rt) {
      const [Bt, kt] = (0, Nt.useState)(null);
      return [null === Bt ? null : (0, Ft.jsx)(nr, {
        race: tt,
        team: Bt.team,
        piece: Bt.piece,
        back: () => {
          kt(null)
        }
      }), function(tt) {
        kt({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rt,
          piece: tt
        })
      }]
    }

    function Mr(tt) {
      let {
        race: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)(), {
        team: kt,
        place: St,
        prizeCutoff: Nt,
        superGems: Lt
      } = rt.own, Yt = pt(Bt, kt);
      if (null !== rt.result) return null;
      if (Lt > 0 && "rest" !== Sr(rt, St) || null === Nt) return null;
      const Dt = Math.max(Nt - Lt + 1, 1);
      return (0, Ft.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Ft.jsx)(kr, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Dt,
          options: {
            team: Yt,
            places: rt.prizePlaces
          }
        })
      })
    }
    const ir = -1,
      Wr = ["gold", "silver", "bronze"];

    function fr(tt) {
      let {
        race: rt,
        team: Bt,
        row: kt,
        rowKey: Nt,
        open: Lt,
        toggle: Yt,
        openPrize: Dt,
        rowRef: dt
      } = tt;
      const {
        t: xt
      } = (0, gt.B)(), {
        place: nt,
        superGems: Mt,
        isOwn: it,
        player: Wt
      } = kt, ft = Sr(rt, nt), Kt = null !== nt && nt <= Wr.length ? Wr[nt - 1] : null, Zt = null === rt.result, Xt = rt.prizes[Bt], Qt = tr(ft, Xt), wt = pt(xt, Bt), ht = St()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: it,
        SeasonGiftingOwnRow: null === Wt
      }), jt = (0, Ft.jsxs)(Ft.Fragment, {
        children: [(0, Ft.jsx)("span", {
          className: St()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Kt
          }, null !== Kt && `TeamRaceMedal-${Kt}`),
          children: null === nt ? "-" : nt.toLocaleString()
        }), null === Wt ? (0, Ft.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: xt("teamRace:you")
        }) : (0, Ft.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Ft.jsx)(dr.i, {
            playerSocialPreview: {
              ...Wt,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !Zt
          })
        }), (0, Ft.jsx)(Ot.h, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: Mt
        })]
      });
      return (0, Ft.jsxs)("li", {
        ref: dt,
        className: St()("TeamRaceRow", {
          TeamRaceRowOpen: Lt,
          TeamRaceRowBadgePlace: "top" === ft,
          TeamRaceRowLastBadgePlace: nt === rt.topPlaces
        }),
        children: [Zt ? (0, Ft.jsx)("button", {
          type: "button",
          className: St()(ht, "TeamRaceRowButton"),
          "aria-expanded": Lt,
          onClick: () => {
            Yt(Nt)
          },
          children: jt
        }) : (0, Ft.jsx)("div", {
          className: ht,
          children: jt
        }), Zt && Lt && (0, Ft.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Ft.jsx)(et, {
            prizes: Xt,
            piece: Qt,
            onOpen: () => {
              Dt(Qt, Bt)
            }
          }), (0, Ft.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Ft.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: rr(xt, Xt, Qt)
            }), "top" === ft && (0, Ft.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Ft.jsx)(Ut.b, {
                name: "award"
              }), " ", xt("teamRace:profileBadge")]
            }), (0, Ft.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === ft && xt("teamRace:bootsGoTo", {
                team: wt
              }), "rest" !== ft && "skin" === Qt && xt("teamRace:skinGoesTo", {
                team: wt,
                places: rt.prizePlaces
              }), "rest" !== ft && "boots" === Qt && xt("teamRace:bootsEitherWay", {
                team: wt,
                places: rt.prizePlaces
              })]
            }), "rest" !== ft && "skin" === Qt && (0, Ft.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: xt("teamRace:bootsInsteadIfLoses", {
                team: wt,
                places: rt.prizePlaces,
                prize: rr(xt, Xt, "boots")
              })
            }), "top" === ft && (0, Ft.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: xt("teamRace:badgeEitherWay", {
                team: wt,
                places: rt.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Kr(tt) {
      let {
        race: rt,
        teamState: Bt,
        share: kt,
        lists: Lt,
        shown: Yt,
        openPrize: Dt,
        openKey: dt,
        setOpenKey: xt,
        scrollMemory: nt
      } = tt;
      const {
        t: Ut
      } = (0, gt.B)(), {
        team: Mt,
        top: it
      } = Bt, Wt = tt => {
        xt(Mt, dt === tt ? null : tt)
      }, ft = "loaded" === Lt, Kt = ft && it.some((tt => tt.isOwn)), Zt = ft && rt.own.team === Mt && !Kt && rt.own.superGems > 0, Xt = (0, Nt.useRef)(null), Qt = (0, Nt.useRef)(null), wt = (0, Nt.useRef)(!1);
      return (0, Nt.useEffect)((() => {
        const tt = Xt.current,
          rt = Qt.current;
        if (wt.current || null === tt || 0 === tt.clientHeight) return;
        const Bt = nt[Mt];
        null !== Bt ? (tt.scrollTop = Bt, wt.current = !0) : null !== rt && (tt.scrollTop = rt.offsetTop - tt.offsetTop - tt.clientHeight / 2, wt.current = !0)
      }), [Kt, Yt, ft, nt, Mt]), (0, Ft.jsxs)("section", {
        className: St()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", st(Mt)),
        children: [(0, Ft.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Ft.jsx)(Ct, {
            team: Mt
          }), (0, Ft.jsx)("span", {
            className: "TeamRaceListShare",
            children: Ut("teamRace:share", {
              share: kt
            })
          })]
        }), !ft && (0, Ft.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === Lt ? Ut("teamRace:leaderboardError") : (0, Ft.jsx)(Dr.c, {})
        }), ft && 0 === it.length && !Zt && (0, Ft.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Ut("teamRace:noScoreYet")
        }), ft && it.length > 0 && (0, Ft.jsx)("ol", {
          ref: Xt,
          className: "SeasonGiftingRows",
          onScroll: tt => {
            nt[Mt] = tt.currentTarget.scrollTop
          },
          children: it.map((tt => (0, Ft.jsx)(fr, {
            race: rt,
            team: Mt,
            row: {
              place: tt.place,
              superGems: tt.superGems,
              isOwn: tt.isOwn,
              player: tt.player
            },
            rowKey: tt.place,
            open: dt === tt.place,
            toggle: Wt,
            openPrize: Dt,
            rowRef: tt.isOwn ? Qt : void 0
          }, tt.place)))
        }), Zt && (0, Ft.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Ft.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Ft.jsx)(fr, {
              race: rt,
              team: Mt,
              row: {
                place: rt.own.place,
                superGems: rt.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: ir,
              open: dt === ir,
              toggle: Wt,
              openPrize: Dt
            })
          }), (0, Ft.jsx)(Mr, {
            race: rt
          })]
        })]
      })
    }

    function Zr(tt) {
      let {
        race: rt,
        lists: Bt
      } = tt;
      const {
        t: kt
      } = (0, gt.B)(), [Lt, Yt] = (0, Nt.useState)(rt.own.team), [Dt, dt] = Ur(rt, rt.own.team), [xt, nt] = (0, Nt.useState)({
        sun: null,
        moon: null
      }), Ut = (tt, rt) => {
        nt((Bt => ({
          ...Bt,
          [tt]: rt
        })))
      }, Mt = (0, Nt.useRef)({
        sun: null,
        moon: null
      }), it = Vt(rt);
      return null !== Dt ? Dt : (0, Ft.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Ft.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Ft.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kt("teamRace:leaderboard")
          }), null === rt.result && (0, Ft.jsx)(ut, {
            race: rt
          })]
        }), (0, Ft.jsx)(xr.c, {
          className: "TeamRaceTabs",
          ariaLabel: kt("teamRace:teamTabs"),
          value: Lt,
          onChange: Yt,
          options: rt.teams.map(((tt, rt) => {
            let {
              team: Bt
            } = tt;
            return {
              value: Bt,
              label: (0, Ft.jsxs)(Ft.Fragment, {
                children: [(0, Ft.jsx)(Ct, {
                  team: Bt
                }), " ", kt("teamRace:share", {
                  share: it[rt]
                })]
              })
            }
          }))
        }), (0, Ft.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: rt.teams.map(((tt, kt) => (0, Ft.jsx)("div", {
            className: St()("TeamRaceListSlot", {
              TeamRaceListShown: tt.team === Lt
            }),
            children: (0, Ft.jsx)(Kr, {
              race: rt,
              teamState: tt,
              share: it[kt],
              lists: Bt,
              shown: tt.team === Lt,
              openPrize: dt,
              openKey: xt[tt.team],
              setOpenKey: Ut,
              scrollMemory: Mt.current
            })
          }, tt.team)))
        })]
      })
    }
    var Xr = Bt(7313),
      Qr = Bt(7316);

    function wr(tt) {
      (0, Nt.useEffect)((() => {
        tt && Dt.soundManager.play("exp_levelup", .6)
      }), [tt])
    }

    function hr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      Lt.NotificationProvider.showCustomPopup({
        body: tt,
        middleScreenPopupClassName: St()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: rt
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Or(tt, rt) {
      null !== tt.result ? ((0, Xr.f)("result", tt.raceId, rt), jr(tt, tt.result, !0)) : (0, Xr.c)("intro", tt.raceId, rt) ? Pr(tt) : ((0, Xr.f)("intro", tt.raceId, rt), hr((rt => (0, Ft.jsx)(br, {
        race: tt,
        close: rt
      }))))
    }

    function jr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      hr((kt => (0, Ft.jsx)(ar, {
        race: tt,
        result: rt,
        close: kt,
        sting: Bt
      })))
    }

    function Pr(tt) {
      hr((rt => (0, Ft.jsx)(Fr, {
        opened: tt,
        close: rt
      })))
    }

    function cr(tt) {
      let {
        opened: rt
      } = tt;
      const Bt = (0, Qr.d)(!0, !0),
        kt = "loaded" === Bt.status && Bt.race.raceId === rt.raceId;
      return (0, Ft.jsx)(Zr, {
        race: kt ? Bt.race : rt,
        lists: kt ? "loaded" : "loading" === Bt.status ? "loading" : "error"
      })
    }

    function br(tt) {
      let {
        race: rt,
        close: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: Nt
      } = (0, gt.B)(), Lt = rt.own.team, Yt = pt(kt, Lt), [Dt, dt] = Ur(rt, Lt);
      if (wr(!0), null !== Dt) return Dt;
      const xt = tt => (0, gt.e)(Nt.code, "teamRace:dates", tt, {
        day: "numeric",
        month: "short"
      });
      return (0, Ft.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Ft.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: kt("teamRace:dates", {
            from: xt(rt.startsAtMs),
            to: xt(rt.endsAtMs)
          })
        }), (0, Ft.jsxs)("div", {
          className: St()("TeamRaceReveal", st(Lt)),
          children: [(0, Ft.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, Ft.jsx)(Rt, {}), (0, Ft.jsx)(yt.c, {
              team: Lt,
              large: !0
            })]
          }), (0, Ft.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: kt("teamRace:yourTeam", {
              team: Yt
            })
          })]
        }), (0, Ft.jsx)(Tt, {
          race: rt
        }), (0, Ft.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Ft.jsx)(kr, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Ft.jsx)("div", {
          className: "TeamRaceLine",
          children: kt("teamRace:howItScores", {
            team: Yt
          })
        }), (0, Ft.jsx)(Nr, {
          race: rt,
          team: Lt,
          openPrize: dt
        }), (0, Ft.jsx)(it.l, {
          className: "TeamRaceAction",
          onClick: () => {
            Bt(), Pr(rt)
          },
          children: kt("teamRace:letsGo")
        })]
      })
    }

    function mr(tt) {
      let {
        race: rt,
        close: Bt,
        from: kt
      } = tt;
      const {
        t: St
      } = (0, gt.B)();
      return (0, Ft.jsxs)(it.X, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: kt
        },
        onClick: () => {
          Bt(),
            function(tt) {
              hr((() => (0, Ft.jsx)(cr, {
                opened: tt
              })), !0)
            }(rt)
        },
        children: [(0, Ft.jsx)(Ut.b, {
          name: "ranking-star"
        }), " ", St("teamRace:leaderboard")]
      })
    }

    function yr(tt) {
      let {
        race: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, gt.B)(), {
        team: Nt,
        superGems: Lt,
        place: Yt
      } = rt.own, Dt = pt(kt, Nt);
      return (0, Ft.jsxs)("div", {
        className: St()("TeamRaceYou SmallTextBold", st(Nt)),
        children: [(0, Ft.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Ft.jsx)(yt.c, {
            team: Nt
          }), 0 === Lt && kt("teamRace:yourTeam", {
            team: Dt
          }), Lt > 0 && (0, Ft.jsxs)(Ft.Fragment, {
            children: [(0, Ft.jsx)(kr, {
              labelKey: "teamRace:yourScore",
              gems: Lt
            }), null !== Yt && (0, Ft.jsx)("span", {
              className: "TeamRacePlace",
              children: kt("teamRace:placeOnTeam", {
                place: Yt.toLocaleString(),
                team: Dt
              })
            })]
          })]
        }), (0, Ft.jsx)(mr, {
          race: rt,
          close: Bt,
          from: "panel"
        }), (0, Ft.jsx)(Mr, {
          race: rt
        })]
      })
    }

    function Fr(tt) {
      let {
        opened: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, gt.B)(), St = function(tt) {
        const rt = (0, Qr.d)(!0);
        return "loaded" === rt.status && rt.race.raceId === tt.raceId ? rt.race : tt
      }(rt), [Nt, Lt] = Ur(St, St.own.team);
      return null !== Nt ? Nt : (0, Ft.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Ft.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Ft.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kt("teamRace:title")
          }), (0, Ft.jsx)(ut, {
            race: St
          })]
        }), (0, Ft.jsx)(Tt, {
          race: St
        }), (0, Ft.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Ft.jsx)(kr, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Ft.jsx)(yr, {
          race: St,
          close: Bt
        }), (0, Ft.jsx)(Nr, {
          race: St,
          team: St.own.team,
          openPrize: Lt
        }), Date.now() < St.endsAtMs && (0, Ft.jsx)(it.l, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            Bt(), (0, Mt.m)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: kt("teamRace:openStore")
        }), (0, Ft.jsx)(Lr, {
          race: St,
          close: Bt
        })]
      })
    }

    function pr(tt) {
      let {
        race: rt,
        result: Bt,
        className: kt
      } = tt;
      const {
        t: Nt
      } = (0, gt.B)(), {
        team: Lt,
        superGems: Yt,
        place: Dt
      } = rt.own, dt = !(Bt.winningTeam === Lt ? "top" === Bt.ownPrize || "skin" === Bt.ownPrize : "rest" === Bt.ownPrize) && null !== Dt && Dt <= rt.prizePlaces, xt = null !== Dt && !dt;
      return (0, Ft.jsxs)("span", {
        className: St()("TeamRaceFinalScore", kt, st(Lt)),
        children: [(0, Ft.jsx)(kr, {
          labelKey: "teamRace:yourScore",
          gems: Yt
        }), xt && (0, Ft.jsx)("span", {
          className: "TeamRacePlace",
          children: Nt("teamRace:placeOnTeam", {
            place: Dt.toLocaleString(),
            team: pt(Nt, Lt)
          })
        })]
      })
    }

    function ar(tt) {
      let {
        race: rt,
        result: Bt,
        close: kt,
        sting: Nt
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)(), {
        winningTeam: Dt,
        ownPrize: Mt,
        restPrizeTo: ft
      } = Bt, {
        team: Kt,
        superGems: Zt
      } = rt.own, Xt = Dt === Kt, Qt = rt.prizes[Kt], wt = pt(Lt, Kt), ht = tr(null !== Mt && void 0 !== Mt ? Mt : "skin", Qt), Ot = rr(Lt, Qt, ht), jt = null === Mt ? null : "boots" === ht ? Qt.restPack : Qt.topPack, Pt = Xt && "rest" === Mt && !0 === Bt.ownHyperPiece, {
        userContext: ct
      } = (0, Wt.e)(), [bt, mt] = Ur(rt, Kt);
      return wr(Nt && null !== Mt), null !== bt ? bt : (0, Ft.jsxs)("div", {
        className: St()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Xt
        }),
        children: [(0, Ft.jsxs)("div", {
          className: St()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", st(Dt)),
          children: [Xt && (0, Ft.jsxs)(Ft.Fragment, {
            children: [(0, Ft.jsx)(Ut.b, {
              name: "trophy"
            }), " ", Lt("teamRace:won", {
              team: wt
            })]
          }), !Xt && (0, Ft.jsxs)(Ft.Fragment, {
            children: [(0, Ft.jsx)(yt.c, {
              team: Dt
            }), " ", Lt("teamRace:otherTeamWon", {
              team: pt(Lt, Dt)
            })]
          })]
        }), null !== Mt && (0, Ft.jsxs)(Gt, {
          prizes: Qt,
          piece: ht,
          reveal: !0,
          name: Ot,
          onOpen: () => {
            mt(ht)
          },
          children: [(0, Ft.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: Lt("teamRace:youGot")
          }), (0, Ft.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Ot
          }), "top" === Mt && (0, Ft.jsx)(Et, {
            team: Kt
          }), Zt > 0 && (0, Ft.jsx)(pr, {
            className: "TeamRaceHeroScore",
            race: rt,
            result: Bt
          })]
        }), Pt && (0, Ft.jsx)(Yr, {
          prizes: Qt,
          openPrize: mt
        }), (0, Ft.jsx)(Tt, {
          race: rt
        }), Xt && null === Mt && (0, Ft.jsx)("div", {
          className: "TeamRaceLine",
          children: Lt("spentDuringRace" === ft ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: wt
          })
        }), !Xt && (0, Ft.jsx)("div", {
          className: "TeamRaceLine",
          children: Lt("teamRace:lostThanks", {
            team: wt
          })
        }), !Xt && null === Mt && Zt > 0 && (0, Ft.jsx)(pr, {
          className: "TeamRaceLine",
          race: rt,
          result: Bt
        }), !Xt && null === Mt && (0, Ft.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: Lt("teamRace:lostNoPrize")
        }), !Xt && Bt.ownBadge && (0, Ft.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Ft.jsx)(Et, {
            team: Kt
          }), Lt("teamRace:lostBadge", {
            team: wt,
            places: rt.topPlaces
          })]
        }), (0, Ft.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Ft.jsx)(mr, {
            race: rt,
            close: kt,
            from: "result"
          }), (0, Ft.jsx)(it.l, {
            className: "TeamRaceAction",
            analyticsClick: null !== jt ? {
              id: "team_race.wear_it",
              value: null !== Mt && void 0 !== Mt ? Mt : void 0
            } : void 0,
            onClick: () => {
              var tt;
              (kt(), null !== jt) && (! function(tt, rt) {
                for (const Nt of rt) null !== Nt && tt.addOwnedCosmeticPack(Nt);
                const Bt = tt.getOwnedCosmeticPacks(),
                  kt = Object.assign({}, ...rt.map((tt => {
                    var rt, Bt;
                    return null !== (rt = null === tt ? null : null === (Bt = (0, Yt.k)(tt)) || void 0 === Bt ? void 0 : Bt.cosmetics) && void 0 !== rt ? rt : {}
                  }))),
                  St = (0, xt.q)(tt, kt, Bt);
                St.length > 0 && (0, dt.e)(tt, St)
              }(ct, [jt, Pt && null !== (tt = Qt.hyperPack) && void 0 !== tt ? tt : null]), (0, nt.e)("packGranted"))
            },
            children: Lt(null !== jt ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39058: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      soundManager: () => ft,
      soundVolumes: () => it
    });
    var kt = Bt(13672),
      St = Bt(8159),
      Nt = Bt(13665),
      gt = Bt(39064),
      Lt = Bt(39109),
      Yt = Bt(19),
      Dt = Bt(13),
      dt = Bt(39069),
      xt = Bt(39073),
      nt = Bt(39075),
      Ut = Bt(39091),
      Mt = Bt(39103);
    const it = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Wt {
      constructor(tt, rt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Lt.e, this._volumeMultiplier.setMultiplierType("globalVolume", rt), this._howl = (0, gt.countDecodesAs)(new St.Howl({
          src: [...(0, kt.v)(tt).src],
          pool: 15
        }), "sound")
      }
      play() {
        const tt = this._howl.play(Nt.e);
        (0, Nt.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), tt);
        const rt = {
          stop: () => {
            var Bt;
            return null === (Bt = this.liveHowl()) || void 0 === Bt || Bt.stop(tt), rt
          },
          fade: (Bt, kt, St) => {
            var Nt;
            return null === (Nt = this.liveHowl()) || void 0 === Nt || Nt.fade(Bt, kt, St, tt), rt
          },
          rate: Bt => {
            var kt;
            return null === (kt = this.liveHowl()) || void 0 === kt || kt.rate(Bt, tt), rt
          },
          setRelativeVolume: Bt => {
            if (Bt > 1) throw new Error("Volume should be <= 1");
            const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
              St = this.liveHowl();
            return St && (0, Nt.f)(St, Math.min(1, kt * this._volumeMultiplier.getTotalMultipliedVal()), tt), rt
          }
        };
        return rt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Nt.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
    }
    const ft = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
          for (const rt of Object.values(this.stereoSounds)) rt.setGlobalVolume(tt)
        }))
      }
      play(tt, rt) {
        const Bt = this.loadSound(this.stereoSounds, tt).play();
        return Bt.setRelativeVolume(rt), Bt
      }
      preload(tt) {
        const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
        if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const Bt of rt) this.loadSound(this.stereoSounds, Bt)
      }
      preloadAtIdle(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
        const Bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const St of Bt) this.idlePreloads.add(St);
        const kt = this.idlePreloadGeneration;
        (0, xt.c)(Bt, {
          ...rt,
          PB: () => kt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (rt) {
              return Promise.reject(rt)
            }
          }
        })
      }
      loadSound(tt, rt) {
        const Bt = tt[rt];
        if (Bt) return Bt;
        const St = this.makeSound(tt, rt);
        for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
          var Nt;
          tt[gt] || this.makeSound(tt, gt)
        }
        return St
      }
      makeSound(tt, rt) {
        (0, Ut.c)(rt);
        const Bt = new Wt(rt, Dt.e.get("soundVolume"));
        return tt[rt] = Bt, Bt
      }
      freeSoundsAfterGame() {
        (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);