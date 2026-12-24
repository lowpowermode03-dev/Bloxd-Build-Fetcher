export const id = 326;
export const ids = [326];
export const modules = {
  44554: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      LobbyManageView: () => Tu
    });
    var ei = Ui(80),
      Ri = Ui(1970),
      Wi = Ui(42694),
      mi = Ui(4558),
      li = Ui(4564),
      Gi = Ui(42508),
      Ii = Ui(1320),
      vi = Ui.n(Ii),
      Si = Ui(1470),
      Pi = Ui(39367),
      Di = Ui(1845),
      Zi = Ui(1956),
      Xi = Ui(1153);
    var Qi = Ui(2659),
      zi = Ui(5846),
      Yi = Ui(1939),
      di = Ui(42305),
      si = Ui(5701),
      Oi = Ui(5855),
      ti = Ui(2650),
      Ti = Ui(42430),
      qi = Ui(2199),
      gi = Ui(5583),
      ri = Ui(42685),
      ki = Ui(2579),
      ji = Ui(2304),
      ni = Ui(1366);

    function Vi(ii) {
      let {
        status: ui
      } = ii;
      return (0, ni.jsx)("span", {
        className: vi()("LobbyManageStatus", {
          LobbyManageStatusRefused: !ui.ok
        }),
        children: (0, ni.jsx)(ki.b, {
          text: ui.text
        })
      })
    }

    function Hi(ii) {
      let {
        names: ui,
        cap: Ui,
        filterFrom: Ri,
        moreLabel: Wi,
        reveal: mi = null,
        renderRow: li
      } = ii;
      const {
        t: Gi
      } = (0, Si.H)(), [Ii, vi] = (0, ei.useState)(!1), [Pi, Zi] = (0, ei.useState)(""), Xi = Ii || null !== mi && ui.indexOf(mi) >= Ui, Qi = (Xi || ui.length <= Ui) && null !== Ri && ui.length > Ri, Yi = Pi.trim().toLowerCase();
      let di = Xi ? ui : ui.slice(0, Ui);
      return Qi && "" !== Yi && (di = di.filter((ii => ii.toLowerCase().includes(Yi)))), (0, ni.jsxs)(ni.Fragment, {
        children: [Qi && (0, ni.jsx)(ji.c, {
          className: "LobbyManageFilter",
          placeholderText: Gi("lobbyManage:findName"),
          ariaLabel: Gi("lobbyManage:findName"),
          onValueChange: ii => {
            Zi(ii)
          }
        }), di.length > 0 && (0, ni.jsx)("div", {
          className: "PlayerRows",
          children: di.map(((ii, ui) => li(ii, di.length - ui)))
        }), !Xi && ui.length > Ui && (0, ni.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ni.jsx)(zi.e, {
            label: (0, ni.jsxs)(ni.Fragment, {
              children: [Wi, " ", (0, ni.jsx)(Di.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              vi(!0)
            }
          })
        })]
      })
    }

    function Ei(ii) {
      let {
        value: ui,
        placeholder: Ui,
        ariaLabel: Ri,
        maxLength: Wi,
        wide: mi = !1,
        onSave: li
      } = ii;
      const Gi = (0, ei.useRef)(null),
        [Ii, Si] = (0, ei.useState)(0),
        Pi = (0, ei.useRef)(!0),
        Di = (0, ei.useRef)(null),
        Zi = (0, ei.useRef)({
          value: ui,
          onSave: li
        });
      Zi.current = {
        value: ui,
        onSave: li
      };
      const Xi = () => {
        const ii = Di.current;
        Di.current = null, null !== ii && ii !== Zi.current.value && Zi.current.onSave(ii).then((() => {
          Pi.current && Si((ii => ii + 1))
        }))
      };
      return (0, ei.useEffect)((() => {
        null === Di.current && Gi.current && (Gi.current.value = ui)
      }), [ui, Ii]), (0, ei.useEffect)((() => () => {
        Pi.current = !1, Xi()
      }), []), (0, ni.jsx)("div", {
        className: vi()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: mi
        }),
        onBlur: Xi,
        children: (0, ni.jsx)(ji.c, {
          domRef: Gi,
          defaultValue: ui,
          placeholderText: Ui,
          ariaLabel: Ri,
          maxLength: Wi,
          onValueChange: ii => {
            Di.current = ii
          },
          onEnter: Xi
        })
      })
    }
    const fi = ["mod", "coOwner"],
      Ni = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function yi(ii) {
      var ui, Ui, Wi, mi;
      let {
        name: li,
        place: Ii,
        openedIn: vi,
        isYou: Pi,
        manage: Zi,
        hiddenNames: Xi,
        zIndex: Qi
      } = ii;
      const {
        t: zi,
        selectedLanguage: ki
      } = (0, Si.H)(), [ji, Hi] = (0, ei.useState)(null), {
        state: Ei
      } = Zi, yi = `player:${li}`, Ki = (0, di.h)(Ii, null !== Ei.gamemodes), ci = Zi.statusOf(yi), oi = Zi.isPending(yi), Fi = (0, Gi.f)(), xi = Date.now(), ai = ii => {
        var ui, Ui;
        return null !== (ui = null === (Ui = (ii => Ei.roles.find((ui => ui.role === ii)))(ii)) || void 0 === Ui ? void 0 : Ui.label) && void 0 !== ui ? ui : ii
      }, Ai = ii => {
        const ui = Ni[ii];
        return void 0 === ui ? void 0 : zi(ui)
      }, Mi = "here" === Ii.section || "away" === Ii.section ? Ii.player : null, bi = null !== (ui = Fi.get("role")) && void 0 !== ui ? ui : null === Mi || void 0 === Mi ? void 0 : Mi.role, Ji = "here" === Ii.section ? Ii.player.id : null, wi = (0, ti.d)(li), Bi = null === Ji ? null !== (Ui = (0, Oi.e)(li)) && void 0 !== Ui ? Ui : (0, Ti.i)(li, null) : (0, Oi.m)(Ji, li).playerSocialPreview, Li = function() {
        Zi.send(...arguments)
      }, Ci = (ii, ui) => {
        Fi.hold("role", ii, Zi.send({
          type: "setRole",
          name: li,
          role: ii
        }, yi, ui))
      };
      let iu = null;
      if ("ban" === (null === ji || void 0 === ji ? void 0 : ji.kind)) iu = zi("lobbyManageEntry:banConfirm", {
        playerName: li
      });
      else if ("role" === (null === ji || void 0 === ji ? void 0 : ji.kind)) {
        var uu;
        iu = `${zi("lobbyManage:roleConfirm",{playerName:li,role:ai(ji.role)})} ${null!==(uu=Ai(ji.role))&&void 0!==uu?uu:""}`
      } else if (ci) iu = (0, ni.jsx)(Vi, {
        status: ci
      });
      else if (Pi) iu = zi("lobbyManage:you");
      else if ("here" === Ii.section) "none" === Ii.player.role && xi - Ii.player.at < 6e5 && (iu = (0, ri.g)(zi, ki.code, "lobbyManage:joinedAgo", Ii.player.at, xi));
      else if ("away" === Ii.section) {
        if (Ii.player.at > 0) {
          const ii = "kicked" === Ii.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          iu = (0, ri.g)(zi, ki.code, ii, Ii.player.at, xi)
        }
      } else "banned" === Ii.section ? null !== Ii.bannedAt && (iu = (0, ri.g)(zi, ki.code, "lobbyManage:bannedAgo", Ii.bannedAt, xi)) : "banned" === vi && (iu = zi("lobbyManageEntry:unbanned"));
      return (0, ni.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": li,
        children: (0, ni.jsxs)(si.d, {
          playerSocialPreview: Bi,
          isFriend: wi,
          onFriendRemoved: ii => {
            qi.b.removeFriendFromState(ii)
          },
          status: iu,
          opensProfileCard: !Pi && (0, Oi.o)(!0, li, Xi),
          zIndex: Qi,
          children: [null !== ji && (0, ni.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ji.kind && (0, ni.jsxs)(Yi.N, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Hi(null), Li({
                  type: "ban",
                  name: li
                }, yi)
              },
              children: [(0, ni.jsx)(Di.e, {
                name: "gavel"
              }), (0, ni.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: zi("lobbyManageEntry:ban")
              })]
            }), "role" === ji.kind && (0, ni.jsx)(Yi.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ji.role
              },
              onClick: () => {
                Hi(null), Ci(ji.role)
              },
              children: zi("lobbyManage:makeRole", {
                role: ai(ji.role)
              })
            }), (0, ni.jsx)(Yi.f, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Hi(null)
              },
              children: zi("general:cancel")
            })]
          }), null === ji && (0, ni.jsxs)(ni.Fragment, {
            children: [(0, ni.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Ki.gamemode && null !== Mi && (0, ni.jsx)(gi.e, {
                options: (null !== (Wi = Ei.gamemodes) && void 0 !== Wi ? Wi : []).map((ii => ({
                  value: ii.value,
                  label: (0, ri.e)(zi, ii.label, Xi)
                }))),
                value: null !== (mi = Fi.get("gamemode")) && void 0 !== mi ? mi : Mi.gamemode,
                disabled: oi,
                revealOnOpen: !0,
                onChange: ii => {
                  (0, Ri.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ii.value
                  }), Fi.hold("gamemode", ii.value, Zi.send({
                    type: "setGamemode",
                    name: li,
                    gamemode: ii.value
                  }, yi))
                }
              }), Ki.roles.length > 0 && null !== Mi && (0, ni.jsx)(gi.e, {
                options: [...Ei.roles].reverse().filter((ii => Ki.roles.includes(ii.role))).map((ii => ({
                  value: ii.role,
                  label: ii.label
                }))),
                value: "none" === bi ? void 0 : bi,
                placeholder: zi("lobbyManageEntry:giveRole"),
                disabled: oi,
                revealOnOpen: !0,
                onChange: ii => {
                  var ui;
                  (ui = ii.value) !== (null === Mi || void 0 === Mi ? void 0 : Mi.role) && (fi.includes(ui) ? Hi({
                    kind: "role",
                    role: ui
                  }) : ((0, Ri.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: ui
                  }), Ci(ui, Ai(ui))))
                }
              }), null !== Ki.fixedRole && (0, ni.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: ai(Ki.fixedRole)
              })]
            }), (0, ni.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Ki.kick && (0, ni.jsxs)(Yi.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${zi("lobbyManageEntry:kick")} ${li}`,
                disabled: oi,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Li({
                    type: "kick",
                    name: li
                  }, yi)
                },
                children: [(0, ni.jsx)(Di.e, {
                  name: "person-falling-burst"
                }), (0, ni.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zi("lobbyManageEntry:kick")
                })]
              }), Ki.ban && (0, ni.jsxs)(Yi.P, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${zi("lobbyManageEntry:ban")} ${li}`,
                disabled: oi,
                padDestructive: !0,
                onClick: () => {
                  Hi({
                    kind: "ban"
                  })
                },
                children: [(0, ni.jsx)(Di.e, {
                  name: "gavel"
                }), (0, ni.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zi("lobbyManageEntry:ban")
                })]
              }), Ki.unban && (0, ni.jsxs)(Yi.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${zi("lobbyManageEntry:unban")} ${li}`,
                disabled: oi,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Li({
                    type: "unban",
                    name: li
                  }, yi)
                },
                children: [(0, ni.jsx)(Di.e, {
                  name: "user-unlock"
                }), (0, ni.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zi("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Ki = Ui(5958);

    function ci(ii) {
      var ui, Ui, Ri, Wi;
      let {
        manage: mi,
        focusRequest: li,
        onFocused: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Si.H)(), vi = (0, Qi.j)("players"), Pi = (0, Qi.j)("hiddenPlayerNames"), Zi = (0, ei.useRef)(null), {
        state: Xi
      } = mi, si = null === vi.localId ? null : null !== (ui = null === (Ui = vi.byId[vi.localId]) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : null, [Oi] = (0, ei.useState)((() => (0, di.s)(Xi, si))), ti = (0, di.o)(Oi, Xi, si), [Ti, qi] = (0, ei.useState)(!1), gi = (0, di.f)(Xi, si), ri = mi.statusOf("kickAll");
      (0, ei.useEffect)((() => {
        var ii, ui;
        if (null === li) return;
        const Ui = null === (ii = Zi.current) || void 0 === ii ? void 0 : ii.querySelector(`[data-lobby-manage-row="${CSS.escape(li.name)}"]`);
        null === Ui || void 0 === Ui || Ui.scrollIntoView({
          block: "center"
        }), null === Ui || void 0 === Ui || null === (ui = Ui.querySelector(".ProfilePreview")) || void 0 === ui || ui.focus({
          preventScroll: !0
        }), Gi(li.seq)
      }), [null === li || void 0 === li ? void 0 : li.seq]);
      const ki = ii => (ui, Ui) => (0, ni.jsx)(yi, {
        name: ui,
        place: (0, di.d)(Xi, ui),
        openedIn: ii,
        isYou: ui === si,
        manage: mi,
        hiddenNames: Pi,
        zIndex: Ui
      }, ui);
      return (0, ni.jsxs)("div", {
        ref: Zi,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [ti.here.length > 0 && (0, ni.jsxs)(Ki.c, {
          className: "LobbyManageBox",
          children: [(0, ni.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ni.jsx)(zi.e, {
              label: Ii("lobbyManage:here"),
              meta: Xi.here.length
            }), gi >= di.r && !Ti && (0, ni.jsxs)(Yi.P, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: mi.isPending("kickAll"),
              onClick: () => {
                qi(!0)
              },
              children: [(0, ni.jsx)(Di.e, {
                name: "person-falling-burst"
              }), " ", Ii("lobbyManage:kickAll")]
            })]
          }), Ti && gi >= di.r && (0, ni.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ni.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Ii("lobbyManage:kickAllConfirm", {
                count: gi
              })
            }), (0, ni.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ni.jsx)(Yi.N, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  qi(!1), mi.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Ii("lobbyManage:kickAll")
              }), (0, ni.jsx)(Yi.f, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  qi(!1)
                },
                children: Ii("general:cancel")
              })]
            })]
          }), ri && (0, ni.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ni.jsx)(Vi, {
              status: ri
            })
          }), (0, ni.jsx)(Hi, {
            names: ti.here,
            cap: ti.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: ki("here")
          })]
        }), ti.away.length > 0 && (0, ni.jsxs)(Ki.c, {
          className: "LobbyManageBox",
          children: [(0, ni.jsx)(zi.e, {
            label: Ii("lobbyManage:notHere"),
            meta: ti.away.length
          }), (0, ni.jsx)(Hi, {
            names: ti.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Ii("lobbyManage:allCount", {
              count: ti.away.length
            }),
            reveal: null !== (Ri = null === li || void 0 === li ? void 0 : li.name) && void 0 !== Ri ? Ri : null,
            renderRow: ki("away")
          })]
        }), ti.banned.length > 0 && (0, ni.jsxs)(Ki.c, {
          className: "LobbyManageBox",
          children: [(0, ni.jsx)(zi.e, {
            label: Ii("lobbyManage:banned"),
            meta: ti.banned.length
          }), (0, ni.jsx)(Hi, {
            names: ti.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Ii("lobbyManage:allCount", {
              count: ti.banned.length
            }),
            reveal: null !== (Wi = null === li || void 0 === li ? void 0 : li.name) && void 0 !== Wi ? Wi : null,
            renderRow: ki("banned")
          })]
        })]
      })
    }
    var oi = Ui(7387),
      Fi = Ui(42413),
      xi = Ui(42428),
      ai = Ui(42425),
      Ai = Ui(42419),
      Mi = Ui(3085),
      bi = Ui(42435),
      Ji = Ui(42437);

    function wi(ii) {
      const ui = new Set;
      for (const Ui of ii) ui.add(Ui.toLowerCase());
      return ui
    }

    function Bi(ii) {
      var ui, Ui;
      let {
        state: Ri,
        lobbyName: Wi,
        listed: mi,
        isListed: li,
        EY: Gi,
        TE: Ii,
        statusOf: vi
      } = ii;
      const {
        t: Pi,
        selectedLanguage: Di
      } = (0, Si.H)(), Zi = (0, qi.j)(), Xi = (0, Qi.j)("players"), Yi = null === Xi.localId ? null : null !== (ui = null === (Ui = Xi.byId[Xi.localId]) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : null, di = (0, ei.useMemo)((() => (0, Ai.e)(Zi.friends, Wi, Ri.here.map((ii => ii.name)))), [Zi.friends, Wi, Ri.here]), si = new Map(di.map((ii => [ii.friend.name.toLowerCase(), ii]))), ti = function(ii) {
        let {
          refused: ui,
          listed: Ui,
          here: ei,
          friends: Ri,
          excluded: Wi
        } = ii;
        const mi = wi(Wi),
          li = ii => ii.filter((ii => {
            const ui = ii.toLowerCase();
            return !mi.has(ui) && (mi.add(ui), !0)
          }));
        return {
          added: [],
          refused: li(ui),
          listed: li(Ui),
          suggested: li([...ei, ...Ri])
        }
      }({
        refused: Ri.refused.map((ii => ii.name)),
        listed: mi,
        here: Ri.here.map((ii => ii.name)),
        friends: di.flatMap((ii => "here" === ii.place ? [] : [ii.friend.name])),
        excluded: [...null === Yi ? [] : [Yi], ...[...Ri.here, ...Ri.away].flatMap((ii => "none" === ii.role || (0, Ai.g)(mi, ii.name) ? [] : [ii.name]))]
      }), [gi] = (0, ei.useState)(ti), [ki, ji] = (0, ei.useState)([]), Ei = function(ii, ui, Ui) {
        const ei = wi(Ui),
          Ri = wi([...Ui, ...ii.refused, ...ii.listed, ...ii.suggested]),
          Wi = Ui => [...ii[Ui].filter((ii => !ei.has(ii.toLowerCase()))), ...ui[Ui].filter((ii => {
            const ui = ii.toLowerCase();
            return !Ri.has(ui) && (Ri.add(ui), !0)
          }))];
        return {
          added: [...Ui],
          refused: Wi("refused"),
          listed: Wi("listed"),
          suggested: Wi("suggested")
        }
      }(gi, ti, ki), fi = (ii, ui) => {
        var Ui, ei;
        const Wi = ii.toLowerCase(),
          mi = si.get(Wi),
          Ii = Ri.here.find((ii => ii.name.toLowerCase() === Wi)),
          Si = Ri.refused.find((ii => ii.name.toLowerCase() === Wi)),
          Zi = null !== (Ui = null === vi || void 0 === vi ? void 0 : vi(ii)) && void 0 !== Ui ? Ui : null;
        let Xi = null;
        Zi ? Xi = (0, ni.jsx)(Vi, {
          status: Zi
        }) : Si ? Xi = (0, ri.g)(Pi, Di.code, "lobbyManage:triedToJoinAgo", Si.at, Date.now()) : mi && Ii ? Xi = Pi("lobbyManage:friendHere") : mi ? Xi = "online" === mi.place ? Pi("lobbyManage:friendOnline") : Pi("lobbyManage:friend") : Ii && (Xi = Pi("lobbyManage:hereStatus"));
        let Qi = null !== (ei = null === mi || void 0 === mi ? void 0 : mi.friend) && void 0 !== ei ? ei : (0, Ti.i)(ii, null);
        return !mi && null !== Ii && void 0 !== Ii && Ii.id && (Qi = (0, Oi.m)(Ii.id, Ii.name).playerSocialPreview), (0, ni.jsx)(bi.e, {
          playerSocialPreview: Qi,
          isFriend: void 0 !== mi,
          hideFriendBadge: !0,
          status: Xi,
          zIndex: ui,
          xS: {
            on: li(ii),
            onChange: ui => {
              Gi(ii, ui)
            }
          }
        }, Wi)
      }, Ni = [...Ei.added, ...Ei.refused];
      return (0, ni.jsxs)(Ki.c, {
        className: "LobbyManageBox",
        children: [(0, ni.jsx)(zi.e, {
          label: Pi("worldSocial:whitelist"),
          meta: mi.length
        }), (0, ni.jsx)(Ji.b, {
          label: Pi("lobbyManage:add"),
          icon: "user-check",
          placeholder: Pi("socialBar:enterPlayerName"),
          onSubmit: async ii => {
            const ui = await Ii(ii);
            return ui.ok && ji((ui => [ii, ...ui])), ui
          }
        }), Ni.length > 0 && (0, ni.jsx)("div", {
          className: "PlayerRows",
          children: Ni.map(((ii, ui) => fi(ii, Ni.length - ui)))
        }), (0, ni.jsx)(Hi, {
          names: Ei.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Pi("lobbyManage:allOnWhitelist", {
            count: Ei.listed.length
          }),
          renderRow: fi
        }), (0, ni.jsx)(Hi, {
          names: Ei.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Pi("lobbyManage:allCount", {
            count: Ei.suggested.length
          }),
          renderRow: fi
        })]
      })
    }

    function Li(ii) {
      let {
        manage: ui,
        listing: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)(), Wi = (ii, Ui) => ((0, Ri.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ii
      }), ui.send({
        type: "setListing",
        field: ii,
        value: Ui
      }, `listing:${ii}`)), mi = ii => {
        const Ui = ui.statusOf(`listing:${ii}`);
        return Ui && !Ui.ok && (0, ni.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ni.jsx)(Vi, {
            status: Ui
          })
        })
      };
      return (0, ni.jsxs)(Ki.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ni.jsx)(zi.e, {
          label: ei("lobbyManage:inWorldsList")
        }), (0, ni.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ni.jsx)("div", {
            className: "SliderText",
            children: ei("lobbyManage:description")
          }), (0, ni.jsx)(Ei, {
            value: Ui.description,
            ariaLabel: ei("lobbyManage:description"),
            wide: !0,
            onSave: ii => Wi("description", ii)
          })]
        }), mi("description"), (0, ni.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ni.jsx)("div", {
            className: "SliderText",
            children: ei("lobbyManage:emojis")
          }), (0, ni.jsx)(Ei, {
            value: Ui.emojis,
            ariaLabel: ei("lobbyManage:emojis"),
            onSave: ii => Wi("emojis", ii)
          })]
        }), mi("emojis"), (0, ni.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ni.jsx)("div", {
            className: "SliderText",
            children: ei("lobbyManage:colour")
          }), (0, ni.jsx)(Ci, {
            value: Ui.colour,
            ariaLabel: ei("lobbyManage:colour"),
            onSave: ii => {
              Wi("colour", ii)
            }
          })]
        }), mi("colour")]
      })
    }

    function Ci(ii) {
      let {
        value: ui,
        ariaLabel: Ui,
        onSave: Ri
      } = ii;
      const Wi = (0, ei.useRef)(null),
        mi = (0, ei.useRef)({
          value: ui,
          onSave: Ri
        });
      mi.current = {
        value: ui,
        onSave: Ri
      };
      const li = (0, ei.useRef)(null),
        Gi = (0, ei.useRef)(!1),
        Ii = ii => {
          Gi.current && ii.value !== mi.current.value && ii.value !== li.current && (li.current = ii.value, mi.current.onSave(ii.value))
        };
      return (0, ei.useEffect)((() => {
        Wi.current && document.activeElement !== Wi.current && (Wi.current.value = ui)
      }), [ui]), (0, ei.useEffect)((() => {
        const ii = Wi.current,
          ui = () => {
            Ii(ii)
          };
        return ii.addEventListener("change", ui), () => {
          ii.removeEventListener("change", ui), Ii(ii)
        }
      }), []), (0, ni.jsx)("input", {
        ref: Wi,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: ui,
        "aria-label": Ui,
        onInput: () => {
          Gi.current = !0
        },
        onBlur: ii => {
          Ii(ii.currentTarget)
        }
      })
    }

    function iu(ii) {
      let {
        manage: ui
      } = ii;
      const {
        lobbyName: Ui,
        shownLobbyName: ei
      } = (0, Qi.j)("connectedGame");
      return ui.state.you.canSetVisibility && null !== Ui ? (0, ni.jsx)(Uu, {
        manage: ui,
        lobbyName: Ui,
        worldCode: null !== ei && void 0 !== ei ? ei : Ui
      }, Ui) : (0, ni.jsx)(eu, {
        manage: ui,
        lobbyName: null !== Ui && void 0 !== Ui ? Ui : ""
      })
    }

    function uu(ii) {
      return ii.map((ii => ii.toLowerCase())).sort().join(",")
    }

    function Uu(ii) {
      var ui;
      let {
        manage: Ui,
        lobbyName: Wi,
        worldCode: mi
      } = ii;
      const {
        t: li
      } = (0, Si.H)(), {
        settings: Gi,
        loading: Ii,
        change: vi,
        retry: Pi,
        refresh: Di
      } = (0, Fi.h)(Wi), Xi = (0, qi.j)(), {
        state: Qi
      } = Ui, di = (0, ei.useRef)(Gi);
      di.current = Gi;
      const si = uu(null !== (ui = Qi.whitelist) && void 0 !== ui ? ui : []),
        Oi = null !== Qi.whitelist;
      (0, ei.useEffect)((() => {
        const ii = di.current;
        null !== ii && (ii.visibility !== Qi.visibility || Oi && uu(ii.whitelist) !== si) && Di()
      }), [Qi.visibility, si, Oi, Di]);
      const ti = async (ii, ui) => {
        let Ui = null;
        return await vi(ii, ui, {
          quiet: !0,
          onAnswer: ii => {
            Ui = ii
          }
        }), Ui
      }, Ti = (ii, ui) => {
        null !== ui && "error" in ui && Ui.showStatus(ii, {
          ok: !1,
          text: [li(ui.error)]
        })
      }, gi = async ii => {
        if (null === Gi || ii === Gi.visibility) return;
        (0, Ri.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ii
        });
        const ui = "whitelist" === ii ? (0, Ai.d)((0, Ai.e)(Xi.friends, Wi, Qi.here.map((ii => ii.name))), Mi.f.getRecentlyInvited(Wi), Gi.whitelist) : [],
          Ui = await ti({
            setVisibility: ii
          }, (ui => ({
            ...ui,
            visibility: ii
          })));
        Ti("mode", Ui), null === Ui || "error" in Ui || await (async ii => {
          for (const ui of (0, Ai.k)(ii, oi.C))
            if (!await vi({
                whitelistAdd: ui
              }, (ii => (0, Ai.q)(ii, ui, !0)))) return !1;
          return !0
        })(ui)
      }, ri = (0, ei.useMemo)((() => {
        var ii;
        if (null === Gi) return [];
        const ui = null !== (ii = Qi.whitelist) && void 0 !== ii ? ii : [];
        return [...ui.filter((ii => (0, Ai.g)(Gi.whitelist, ii))), ...Gi.whitelist.filter((ii => !(0, Ai.g)(ui, ii)))]
      }), [Gi, Qi.whitelist]), ki = Ui.statusOf("mode");
      return (0, ni.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ni.jsxs)(Ki.c, {
          className: "LobbyManageBox",
          children: [(0, ni.jsx)(zi.e, {
            label: li("worldSocial:whoCanJoin")
          }), null === Gi && Ii && (0, ni.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ni.jsx)(Zi.e, {})
          }), null === Gi && !Ii && (0, ni.jsx)(Yi.f, {
            className: "SmallTextLight",
            onClick: Pi,
            children: li("worldSocial:loadFailed")
          }), null !== Gi && (0, ni.jsx)(xi.d, {
            visibility: Gi.visibility,
            onPick: ii => {
              gi(ii)
            }
          }), ki && (0, ni.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ni.jsx)(Vi, {
              status: ki
            })
          }), null !== Gi && "private" !== Gi.visibility && (0, ni.jsx)(ai.c, {
            worldCode: mi,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Gi || void 0 === Gi ? void 0 : Gi.visibility) && (0, ni.jsx)(Bi, {
          state: Qi,
          lobbyName: Wi,
          listed: ri,
          isListed: ii => (0, Ai.g)(Gi.whitelist, ii),
          EY: (ii, ui) => {
            (0, Ri.reportAnalyticsClick)(ui ? {
              id: "lobby_manage.whitelist_add",
              value: "xS"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), ti(ui ? {
              whitelistAdd: [ii]
            } : {
              whitelistRemove: ii
            }, (Ui => (0, Ai.q)(Ui, [ii], ui))).then((ui => {
              Ti(`whitelist:${ii.toLowerCase()}`, ui)
            }))
          },
          TE: async ii => {
            (0, Ri.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ui = await ti({
              whitelistAdd: [ii]
            }, (ui => (0, Ai.q)(ui, [ii], !0)));
            return null === ui ? {
              ok: !1,
              error: li("worldSocial:changeFailed")
            } : "error" in ui ? {
              ok: !1,
              error: li(ui.error)
            } : (0, Ai.g)(ui.notFound, ii) ? {
              ok: !1,
              error: li("lobbyManage:noPlayerCalled", {
                playerName: ii
              })
            } : {
              ok: !0
            }
          },
          statusOf: ii => Ui.statusOf(`whitelist:${ii.toLowerCase()}`)
        }), "public" === (null === Gi || void 0 === Gi ? void 0 : Gi.visibility) && null !== Qi.listing && (0, ni.jsx)(Li, {
          manage: Ui,
          listing: Qi.listing
        })]
      })
    }

    function eu(ii) {
      var ui;
      let {
        manage: Ui,
        lobbyName: ei
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), {
        state: mi
      } = Ui, li = (0, Gi.f)(), Ii = null !== (ui = mi.whitelist) && void 0 !== ui ? ui : [];
      return (0, ni.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ni.jsxs)(Ki.c, {
          className: "LobbyManageBox",
          children: [(0, ni.jsx)(zi.e, {
            label: Wi("worldSocial:whoCanJoin")
          }), (0, ni.jsx)("div", {
            className: "LobbyManageModeText",
            children: Wi(`worldSocial:${mi.visibility}`)
          })]
        }), "whitelist" === mi.visibility && mi.you.canEditWhitelist && (0, ni.jsx)(Bi, {
          state: mi,
          lobbyName: ei,
          listed: Ii,
          isListed: ii => {
            var ui;
            return null !== (ui = li.get(ii.toLowerCase())) && void 0 !== ui ? ui : (0, Ai.g)(Ii, ii)
          },
          EY: (ii, ui) => {
            (0, Ri.reportAnalyticsClick)(ui ? {
              id: "lobby_manage.whitelist_add",
              value: "xS"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const ei = ii.toLowerCase();
            li.hold(ei, ui, Ui.send(ui ? {
              type: "whitelistAdd",
              names: [ii]
            } : {
              type: "whitelistRemove",
              name: ii
            }, `whitelist:${ei}`))
          },
          TE: async ii => {
            (0, Ri.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ui = await Ui.send({
              type: "whitelistAdd",
              names: [ii]
            }, "whitelist-field");
            return ui.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ni.jsx)(ki.b, {
                text: ui.message
              })
            }
          },
          statusOf: ii => Ui.statusOf(`whitelist:${ii.toLowerCase()}`)
        }), "public" === mi.visibility && null !== mi.listing && (0, ni.jsx)(Li, {
          manage: Ui,
          listing: mi.listing
        })]
      })
    }
    var Ru = Ui(10690),
      Wu = Ui(1815);
    const mu = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const lu = (0, ei.memo)((function(ii) {
      var ui;
      let {
        rule: Ui,
        value: ei,
        status: Ri,
        pending: Wi,
        hiddenNames: mi,
        PJ: li,
        onAction: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Si.H)(), vi = ii => li(Ui, ii), Pi = (ii, ui) => {
        Gi(Ui, ii, ui)
      }, Di = (0, ri.e)(Ii, Ui.label, mi), Zi = Ui.info ? (0, ri.e)(Ii, Ui.info, mi) : void 0, Xi = Ui.placeholder ? (0, ri.e)(Ii, Ui.placeholder, mi) : void 0, Qi = (null !== (ui = Ui.options) && void 0 !== ui ? ui : []).map((ii => ({
        value: ii.value,
        label: (0, ri.e)(Ii, ii.label, mi)
      }))), zi = Math.max(0, ...Qi.map((ii => function(ii) {
        let ui = 0;
        for (const Ui of ii) ui += mu.test(Ui) ? 2 : 1;
        return ui
      }(ii.label)))), di = Ri && (0, ni.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ni.jsx)(Vi, {
          status: Ri
        })
      }), si = (0, ni.jsxs)("div", {
        className: "SliderText",
        children: [Di, void 0 !== Zi && (0, ni.jsx)(Wu.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Zi
        })]
      });
      return "toggle" === Ui.kind ? (0, ni.jsxs)(ni.Fragment, {
        children: [(0, ni.jsx)(Ru.d, {
          label: Di,
          checked: !0 === ei,
          circleInfoText: Zi,
          disabled: Wi,
          onClick: vi
        }), di]
      }) : "choice" === Ui.kind && Qi.length <= 3 ? (0, ni.jsxs)(ni.Fragment, {
        children: [(0, ni.jsx)(Ru.f, {
          label: Di,
          options: Qi,
          value: String(ei),
          circleInfoText: Zi,
          onChange: vi
        }), di]
      }) : (0, ni.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [si, "choice" === Ui.kind && (0, ni.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": zi
          },
          children: (0, ni.jsx)(gi.e, {
            options: Qi,
            value: String(ei),
            disabled: Wi,
            revealOnOpen: !0,
            onChange: ii => {
              vi(ii.value)
            }
          })
        }), ("number" === Ui.kind || "text" === Ui.kind) && (0, ni.jsx)(Ei, {
          value: null === ei ? "" : String(ei),
          placeholder: Xi,
          ariaLabel: Di,
          onSave: ii => {
            const ui = ii.trim(),
              ei = Number(ui);
            return vi("number" === Ui.kind && "" !== ui && Number.isFinite(ei) ? ei : ui)
          }
        }), "action" === Ui.kind && (0, ni.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Qi.length > 3 && (0, ni.jsx)(gi.e, {
            options: Qi,
            value: {
              value: "",
              label: null !== Xi && void 0 !== Xi ? Xi : Di
            },
            disabled: Wi,
            revealOnOpen: !0,
            onChange: ii => {
              Pi(ii.value)
            }
          }), Qi.length > 0 && Qi.length <= 3 && Qi.map((ii => (0, ni.jsx)(Yi.f, {
            className: "SmallTextLight",
            disabled: Wi,
            onClick: () => {
              Pi(ii.value)
            },
            children: ii.label
          }, ii.value))), 0 === Qi.length && (0, ni.jsx)(Yi.f, {
            className: "SmallTextLight",
            disabled: Wi,
            onClick: () => {
              Pi()
            },
            children: null !== Xi && void 0 !== Xi ? Xi : Di
          })]
        }), "names" === Ui.kind && (0, ni.jsx)(Gu, {
          names: Array.isArray(ei) ? ei : [],
          pending: Wi,
          onAction: Pi
        }), di]
      })
    }));

    function Gu(ii) {
      let {
        names: ui,
        pending: Ui,
        onAction: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), mi = (0, ei.useRef)(null), [li, Gi] = (0, ei.useState)(""), Ii = () => {
        const ii = li.trim();
        "" !== ii && (Ri(ii, "add"), mi.current && (mi.current.value = ""), Gi(""))
      };
      return (0, ni.jsxs)("div", {
        className: "LobbyManageNames",
        children: [ui.map((ii => (0, ni.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ni.jsx)("span", {
            className: "LobbyManageNameText",
            children: ii
          }), (0, ni.jsx)(Yi.f, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Wi("lobbyManage:removeName", {
              name: ii
            }),
            disabled: Ui,
            onClick: () => {
              Ri(ii, "remove")
            },
            children: (0, ni.jsx)(Di.e, {
              name: "xmark"
            })
          })]
        }, ii))), (0, ni.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ni.jsx)(ji.c, {
            domRef: mi,
            placeholderText: Wi("lobbyManage:namePlaceholder"),
            ariaLabel: Wi("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ii => {
              Gi(ii)
            },
            onEnter: Ii
          }), (0, ni.jsx)(Yi.f, {
            className: "SmallTextLight",
            disabled: Ui || "" === li.trim(),
            onClick: Ii,
            children: Wi("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Iu = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function vu(ii, ui) {
      return Iu.map((Ui => {
        let {
          group: ei,
          title: Ri
        } = Ui;
        const Wi = ii.filter((ii => ii.group === ei && void 0 === ii.parent)).map((Ui => {
          const ei = !0 === ui(Ui) ? ii.filter((ii => ii.parent === Ui.key)) : [];
          return {
            rule: Ui,
            children: ei
          }
        }));
        return {
          group: ei,
          title: Ri,
          items: Wi
        }
      }))
    }

    function Su(ii) {
      return ii.flatMap((ii => {
        let {
          items: ui
        } = ii;
        return ui.flatMap((ii => {
          let {
            rule: ui,
            children: Ui
          } = ii;
          return [ui, ...Ui]
        }))
      }))
    }

    function Pu(ii) {
      let {
        manage: ui,
        rowsShown: Ui
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), mi = (0, Qi.j)("hiddenPlayerNames"), {
        rules: li
      } = ui.state, Ii = (0, Gi.f)(), vi = ii => {
        const ui = Ii.get(ii.key);
        return void 0 === ui ? ii.value : ui
      }, Pi = vu(li, vi), [Di] = (0, ei.useState)((() => Su(Pi).map((ii => ii.key)))), Zi = Ui === 1 / 0 ? null : new Set(Di.slice(0, Ui)), Xi = ii => null === Zi || Zi.has(ii.key), {
        hold: Yi
      } = Ii, di = (0, ei.useCallback)(((ii, Ui) => {
        (0, Ri.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ii.key
        });
        const ei = ui.send({
          type: "setRule",
          key: ii.key,
          value: Ui
        }, `rule:${ii.key}`);
        return Yi(ii.key, Ui, ei), ei
      }), [ui, Yi]), si = (0, ei.useCallback)(((ii, Ui, ei) => {
        (0, Ri.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ii.key
        }), ui.send({
          type: "ruleAction",
          key: ii.key,
          ...void 0 === Ui ? {} : {
            arg: Ui
          },
          ...void 0 === ei ? {} : {
            op: ei
          }
        }, `rule:${ii.key}`, void 0 === ei ? Wi("lobbyManage:setJustNow") : void 0)
      }), [ui, Wi]), Oi = ii => {
        const Ui = `rule:${ii.key}`;
        return (0, ni.jsx)(lu, {
          rule: ii,
          value: vi(ii),
          status: ui.statusOf(Ui),
          pending: ui.isPending(Ui),
          hiddenNames: mi,
          PJ: di,
          onAction: si
        }, ii.key)
      };
      return (0, ni.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Pi.map((ii => {
          let {
            group: ui,
            title: Ui,
            items: Ri
          } = ii;
          const mi = Ri.filter((ii => {
            let {
              rule: ui
            } = ii;
            return Xi(ui)
          }));
          return 0 === mi.length ? null : (0, ni.jsxs)(ei.Fragment, {
            children: [(0, ni.jsx)(zi.e, {
              label: Wi(Ui)
            }), mi.map((ii => {
              let {
                rule: ui,
                children: Ui
              } = ii;
              return 0 === Ui.length ? Oi(ui) : (0, ni.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Oi(ui), Ui.filter(Xi).map(Oi)]
              }, ui.key)
            }))]
          }, ui)
        }))
      })
    }
    var Du = Ui(39098),
      Zu = Ui(39094);

    function Xu(ii) {
      let {
        sectionRef: ui,
        held: Ui,
        heading: ei,
        children: Ri
      } = ii;
      return (0, ni.jsxs)("section", {
        ref: ui,
        className: "ScrollSection",
        "data-pad-initial-area": Ui || void 0,
        children: [ei && (0, ni.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Ui || void 0,
          "data-pad-unavailable": Ui || void 0,
          children: (0, ni.jsx)(zi.e, {
            label: ei
          })
        }), Ri]
      })
    }
    var Qu = Ui(44491);
    const zu = {
        players: {
          icon: "user-group",
          title: "lobbyManage:players"
        },
        joining: {
          icon: "door-open",
          title: "lobbyManage:joining"
        },
        rules: {
          icon: "list",
          title: "lobbyManage:rules"
        },
        leaderboard: {
          icon: "trophy",
          title: "lobbyManage:leaderboard"
        }
      },
      Yu = 5,
      du = (0, ei.memo)((function(ii) {
        let {
          page: ui,
          manage: Ui,
          leaderboard: Ri,
          focusRequest: Wi,
          onFocused: mi,
          ruleRowsShown: li
        } = ii;
        return "leaderboard" === ui ? (0, ni.jsx)(ei.Suspense, {
          fallback: (0, ni.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ni.jsx)(Zi.e, {})
          }),
          children: Ri
        }) : "joining" === ui ? (0, ni.jsx)(iu, {
          manage: Ui
        }) : "rules" === ui ? (0, ni.jsx)(Pu, {
          manage: Ui,
          rowsShown: li
        }) : (0, ni.jsx)(ci, {
          manage: Ui,
          focusRequest: Wi,
          onFocused: mi
        })
      }));

    function su(ii) {
      let {
        page: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)(), ei = zu[ui];
      return (0, ni.jsxs)(ni.Fragment, {
        children: [(0, ni.jsx)(Di.e, {
          name: ei.icon
        }), " ", Ui(ei.title)]
      })
    }

    function Ou(ii) {
      var ui;
      const {
        t: Ui
      } = (0, Si.H)(), {
        pages: Wi,
        landing: mi
      } = ii, li = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null), Ii = (0, ei.useRef)(null), [Di] = (0, ei.useState)(null !== (ui = null === mi || void 0 === mi ? void 0 : mi.page) && void 0 !== ui ? ui : null), Zi = null !== Di && Wi.includes(Di) ? [Di, ...Wi.filter((ii => ii !== Di))] : Wi, [Qi] = (0, ei.useState)((() => {
        const ui = Su(vu(ii.manage.state.rules, (ii => ii.value)));
        return Math.max(1, Math.ceil(ui.length / Yu))
      })), zi = Zi.flatMap((ii => "rules" === ii ? Array(Qi).fill(ii) : [ii])), Yi = function(ii, ui) {
        const [Ui, Ri] = (0, ei.useState)(ii), Wi = Ui >= ui;
        return Wi && Ui !== 1 / 0 && Ri(1 / 0), (0, ei.useLayoutEffect)((() => {
          if (Wi) return;
          let ii = !0;
          return (0, Xi.e)().then((() => {
            ii && Ri((ii => ii + 1))
          })), () => {
            ii = !1
          }
        }), [Ui, Wi]), Wi ? 1 / 0 : Ui
      }(1, zi.length), di = zi.slice(0, Yi), si = new Set(di), Oi = Yi < zi.length, ti = Oi ? di.filter((ii => "rules" === ii)).length * Yu : 1 / 0, Ti = (0, ei.useRef)(ii.focusRequest);
      Ti.current = ii.focusRequest;
      const qi = (0, Qu.b)({
          pages: Wi,
          bodyRef: li,
          innerRef: Gi,
          tabsRef: Ii,
          mountedCount: Yi,
          lastMounted: Oi ? zi[Yi - 1] : null,
          placeFocused: ii => {
            const ui = document.activeElement,
              Ui = Ti.current,
              ei = null === Ui ? null : ii.querySelector(`[data-lobby-manage-row="${CSS.escape(Ui.name)}"]`);
            return !!(ui instanceof HTMLElement && null !== ei && void 0 !== ei && ei.contains(ui)) && (ui.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        gi = ii => {
          (0, Ri.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ii
          }), qi.jumpTo(ii)
        };
      (0, ei.useLayoutEffect)((() => {
        null !== mi && Wi.includes(mi.page) && gi(mi.page)
      }), [null === mi || void 0 === mi ? void 0 : mi.seq]);
      const {
        onFocused: ri
      } = ii, {
        placeHeld: ki
      } = qi, ji = (0, ei.useCallback)((ii => {
        ki(), ri(ii)
      }), [ri]);
      return (0, ni.jsx)(Zu.c, {
        children: (0, ni.jsxs)("div", {
          ref: li,
          className: "LobbyManage",
          ...qi.scrollerProps,
          children: [Wi.length > 1 && (0, ni.jsx)(Du.d, {
            tabs: Wi.map((ii => ({
              value: ii,
              icon: zu[ii].icon,
              label: Ui(zu[ii].title)
            }))),
            value: qi.lit,
            ariaLabel: Ui("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: gi,
            rowRef: Ii
          }), (0, ni.jsx)(Pi.c, {}), (0, ni.jsx)("div", {
            ref: Gi,
            className: vi()("ScrollSections", {
              Staging: Oi
            }),
            children: Wi.filter((ii => si.has(ii))).map((ui => (0, ni.jsx)(Xu, {
              sectionRef: qi.sectionRef(ui),
              held: ui === qi.held,
              heading: Wi.length > 1 && (0, ni.jsx)(su, {
                page: ui
              }),
              children: (0, ni.jsx)(du, {
                page: ui,
                manage: ii.manage,
                leaderboard: ii.leaderboard,
                focusRequest: ii.focusRequest,
                onFocused: ji,
                ruleRowsShown: "rules" === ui ? ti : 1 / 0
              })
            }, ui)))
          })]
        })
      })
    }

    function tu(ii) {
      return void 0 === (null === ii || void 0 === ii ? void 0 : ii.page) ? null : {
        page: ii.page,
        seq: ii.seq
      }
    }

    function Tu(ii) {
      let {
        leaderboard: ui
      } = ii;
      const Ui = (0, Gi.e)(),
        Ii = (0, li.k)((0, Wi.e)()),
        vi = (0, mi.i)(),
        [Si, Pi] = (0, ei.useState)((() => tu(vi))),
        [Di, Zi] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        null === vi && (0, Ri.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, ei.useEffect)((() => {
        null !== vi && (Pi((ii => (null === ii || void 0 === ii ? void 0 : ii.seq) === vi.seq ? ii : tu(vi))), void 0 !== vi.focusName && "players" === vi.page ? Zi({
          name: vi.focusName,
          seq: vi.seq
        }) : (0, mi.g)(vi.seq))
      }), [null === vi || void 0 === vi ? void 0 : vi.seq]), null === Ui ? null : (0, ni.jsx)(Ou, {
        pages: (0, li.g)(Ui.state, Ii),
        manage: Ui,
        leaderboard: ui,
        focusRequest: Di,
        onFocused: mi.g,
        landing: Si
      })
    }
  },
  42299: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      f: () => Gi
    });
    var ei = Ui(1970),
      Ri = Ui(2633),
      Wi = Ui(2616);
    const mi = 1e4;
    let li = 0;

    function Gi(ii) {
      const ui = ++li;
      return new Promise((Ui => {
        const li = ui => {
            Gi(), clearTimeout(Ii), !1 === (null === ui || void 0 === ui ? void 0 : ui.ok) && (0, ei.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ii.type
            }), Ui(ui)
          },
          Gi = Ri.e.subscribe("lobbyManage", (ii => {
            const Ui = function(ii, ui) {
              var Ui;
              return null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.results.find((ii => ii.requestId === ui))) && void 0 !== Ui ? Ui : null
            }(ii, ui);
            null !== Ui && li(Ui)
          })),
          Ii = setTimeout((() => {
            li(null)
          }), mi);
        Wi.gameBridge.send("lobbyManage", {
          ...ii,
          requestId: ui
        })
      }))
    }
    const Ii = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class vi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gi;
        this.onChange = ii, this.sendAction = ui, this.pending = new Map, this.statuses = new Map
      }
      send(ii, ui, Ui) {
        var ei;
        return this.statuses.delete(ui), this.pending.set(ui, (null !== (ei = this.pending.get(ui)) && void 0 !== ei ? ei : 0) + 1), this.sendAction(ii).then((ii => {
          var ei;
          const Ri = null !== ii && void 0 !== ii ? ii : {
              requestId: -1,
              ok: !1,
              message: Ii
            },
            Wi = (null !== (ei = this.pending.get(ui)) && void 0 !== ei ? ei : 1) - 1;
          Wi > 0 ? this.pending.set(ui, Wi) : this.pending.delete(ui);
          const mi = !Ri.ok || Ri.message.length > 0 ? Ri.message : null === Ui ? null : [Ui];
          return null !== mi && this.statuses.set(ui, {
            ok: Ri.ok,
            text: mi,
            until: Date.now() + 4e3
          }), this.onChange(), Ri
        }))
      }
      show(ii, ui) {
        this.statuses.set(ii, {
          ...ui,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ii) {
        for (const [ui, Ui] of this.statuses) Ui.until <= ii && this.statuses.delete(ui)
      }
      nextDeadline() {
        let ii = null;
        for (const Ui of this.statuses.values()) {
          var ui;
          ii = Math.min(null !== (ui = ii) && void 0 !== ui ? ui : 1 / 0, Ui.until)
        }
        return ii
      }
      statusOf(ii, ui) {
        const Ui = this.statuses.get(ii);
        return !Ui || Ui.until <= ui ? null : {
          ok: Ui.ok,
          text: Ui.text
        }
      }
      isPending(ii) {
        return this.pending.has(ii)
      }
    }
  },
  42685: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      g: () => mi
    });
    var ei = Ui(171),
      Ri = Ui(1470);

    function Wi(ii, ui, Ui) {
      return ui.map((ui => {
        if ("string" === typeof ui) return ui;
        const ei = "str" in ui ? ui.str : ui;
        return "string" === typeof ei ? ei : "entityName" in ei ? ei.entityName : "translationKey" in ei ? ii(ei.translationKey, (0, Ri.t)(ei.params, Ui)) : ""
      })).join("")
    }

    function mi(ii, ui, Ui, Wi, mi) {
      return mi - Wi < 6e4 ? ii(`${Ui}JustNow`) : ii(Ui, {
        time: (0, ei.W)((0, Ri.s)(ui, Ui), Wi, mi)
      })
    }
  },
  42305: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      f: () => Si,
      h: () => vi,
      l: () => Ii,
      o: () => mi,
      r: () => ei,
      s: () => Wi
    });
    const ei = 2;

    function Ri(ii, ui, Ui) {
      const ei = ii.filter((ii => ii.name !== ui)),
        Ri = ei.filter((ii => "none" === ii.role)).sort(((ii, ui) => ui.at - ii.at)),
        Wi = ei.filter((ii => "none" !== ii.role)).sort(((ii, ui) => Ui.indexOf(ii.role) - Ui.indexOf(ui.role) || ui.at - ii.at));
      return [...ii.some((ii => ii.name === ui)) && null !== ui ? [ui] : [], ...[...Ri, ...Wi].map((ii => ii.name))]
    }

    function Wi(ii, ui) {
      const Ui = ii.banned.map((ii => ii.name)),
        ei = new Set(Ui);
      return {
        here: Ri(ii.here, ui, ii.roles.map((ii => ii.role))),
        away: ii.away.filter((ii => !ei.has(ii.name))).map((ii => ii.name)),
        banned: Ui
      }
    }

    function mi(ii, ui, Ui) {
      const ei = new Set([...ii.here, ...ii.away, ...ii.banned]),
        Ri = Wi(ui, Ui),
        mi = ui => {
          const Ui = Ri[ui].filter((ii => !ei.has(ii)));
          for (const ii of Ui) ei.add(ii);
          return [...ii[ui], ...Ui]
        };
      return {
        here: mi("here"),
        away: mi("away"),
        banned: mi("banned")
      }
    }

    function li(ii, ui) {
      const Ui = ii.here.find((ii => ii.name === ui));
      if (Ui) return {
        section: "here",
        player: Ui
      };
      const ei = ii.banned.find((ii => ii.name === ui));
      if (ei) return {
        section: "banned",
        bannedAt: ei.at
      };
      const Ri = ii.away.find((ii => ii.name === ui));
      return Ri ? {
        section: "away",
        player: Ri
      } : {
        section: "gone"
      }
    }
    const Gi = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Ii(ii) {
      const ui = ii.can.roles.filter((ui => "none" !== ui || "none" !== ii.role));
      return ui.some((ui => ui !== ii.role)) ? ui : []
    }

    function vi(ii, ui) {
      if ("banned" === ii.section) return {
        ...Gi,
        unban: !0
      };
      if ("gone" === ii.section) return Gi;
      const {
        player: Ui
      } = ii, ei = "here" === ii.section, Ri = Ii(Ui), Wi = ei && ui && null !== Ui.gamemode && Ui.can.gamemode;
      return {
        gamemode: Wi,
        roles: Ri,
        fixedRole: 0 !== Ri.length || "none" === Ui.role && !Wi ? null : Ui.role,
        kick: ei && Ui.can.kick,
        ban: Ui.can.ban,
        unban: !1
      }
    }

    function Si(ii, ui) {
      return ii.here.filter((ii => ii.name !== ui && "none" === ii.role && ii.can.kick)).length
    }
  },
  42508: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => li
    });
    var ei = Ui(80),
      Ri = Ui(4538),
      Wi = Ui(42299);

    function mi() {
      const ii = (0, Ri.o)("lobbyManage"),
        [ui, Ui] = (0, ei.useReducer)((ii => ii + 1), 0),
        [mi] = (0, ei.useState)((() => new Wi.d(Ui)));
      return (0, ei.useEffect)((() => {
        const ii = mi.nextDeadline();
        if (null === ii) return;
        const ui = setTimeout((() => {
          mi.expire(Date.now()), Ui()
        }), Math.max(0, ii - Date.now()));
        return () => {
          clearTimeout(ui)
        }
      })), (0, ei.useMemo)((() => null === ii ? null : {
        state: ii,
        send: (ii, ui, ei) => {
          const Ri = mi.send(ii, ui, null !== ei && void 0 !== ei ? ei : null);
          return Ui(), Ri
        },
        statusOf: ii => mi.statusOf(ii, Date.now()),
        showStatus: (ii, ui) => {
          mi.show(ii, ui)
        },
        isPending: ii => mi.isPending(ii)
      }), [ii, ui, mi])
    }

    function li() {
      const [ii, ui] = (0, ei.useState)(new Map);
      return {
        get: ui => ii.get(ui),
        hold: (0, ei.useCallback)(((ii, Ui, ei) => {
          ui((ui => new Map(ui).set(ii, Ui))), ei.then((() => {
            ui((ui => {
              const Ui = new Map(ui);
              return Ui.delete(ii), Ui
            }))
          }))
        }), [])
      }
    }
  },
  44491: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii) {
      let {
        pages: ui,
        bodyRef: Ui,
        innerRef: Ri,
        tabsRef: Wi,
        mountedCount: mi,
        lastMounted: li,
        placeFocused: Gi
      } = ii;
      const Ii = (0, ei.useRef)(new Map),
        [vi, Si] = (0, ei.useState)(null),
        Pi = (0, ei.useRef)(vi),
        Di = (0, ei.useRef)(0),
        [Zi, Xi] = (0, ei.useState)(ui[0]),
        Qi = null !== vi && void 0 !== vi ? vi : ui.includes(Zi) ? Zi : ui[0],
        zi = (0, ei.useRef)(Gi);
      zi.current = Gi;
      const Yi = ii => {
          Pi.current = ii, Si(ii)
        },
        di = ii => {
          var ui;
          const ei = Ui.current,
            Ri = Ii.current.get(ii);
          void 0 !== Ri && (!0 !== (null === (ui = zi.current) || void 0 === ui ? void 0 : ui.call(zi, Ri)) && (null === Ri.previousElementSibling ? ei.scrollTop = 0 : Ri.scrollIntoView({
            block: "start"
          })), Di.current = ei.scrollTop)
        },
        si = () => {
          null !== Pi.current && di(Pi.current)
        },
        Oi = () => {
          const ii = Ui.current,
            ei = ii.getBoundingClientRect().top,
            Ri = ui.map((ii => {
              var ui, Ui;
              return (null !== (ui = null === (Ui = Ii.current.get(ii)) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect().top) && void 0 !== ui ? ui : 1 / 0) - ei
            })),
            Wi = null === li && ii.scrollTop + ii.clientHeight >= ii.scrollHeight - 1;
          Xi(ui[function(ii, ui) {
            if (ui) return ii.length - 1;
            const Ui = ii.findLastIndex((ii => ii <= 1));
            return Math.max(0, Ui)
          }(Ri, Wi)])
        },
        ti = () => {
          null !== Pi.current && (Yi(null), Oi())
        };
      (0, ei.useLayoutEffect)((() => {
        null === Pi.current || ui.includes(Pi.current) || ti()
      })), (0, ei.useLayoutEffect)((() => {
        const ii = Pi.current;
        null !== ii && (null === li || ui.indexOf(li) < ui.indexOf(ii)) && di(ii)
      }), [mi]), (0, ei.useEffect)((() => {
        const ii = new ResizeObserver(si);
        return ii.observe(Ui.current), ii.observe(Ri.current), () => {
          ii.disconnect()
        }
      }), []);
      const Ti = (0, ei.useRef)(new Map);
      return {
        lit: Qi,
        held: vi,
        jumpTo: ii => {
          Yi(ii), di(ii)
        },
        placeHeld: si,
        sectionRef: ii => {
          let ui = Ti.current.get(ii);
          return void 0 === ui && (ui = ui => {
            ui ? Ii.current.set(ii, ui) : Ii.current.delete(ii)
          }, Ti.current.set(ii, ui)), ui
        },
        scrollerProps: {
          onScroll: () => {
            null === Pi.current ? Oi() : Math.abs(Ui.current.scrollTop - Di.current) > 1 && ti()
          },
          onClick: ii => {
            var ui;
            null !== (ui = Wi.current) && void 0 !== ui && ui.contains(ii.target) || ti()
          },
          onFocus: ii => {
            var ui;
            const Ui = null === Pi.current ? null : Ii.current.get(Pi.current);
            !Ui || Ui.contains(ii.target) || null !== (ui = Wi.current) && void 0 !== ui && ui.contains(ii.target) || ti()
          }
        }
      }
    }
  },
  42437: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(2304),
      li = Ui(1939),
      Gi = Ui(1956),
      Ii = Ui(1845),
      vi = Ui(1366);

    function Si(ii) {
      let {
        label: ui,
        icon: Ui,
        placeholder: Ri,
        onSubmit: Si
      } = ii;
      const Pi = (0, ei.useRef)(null),
        [Di, Zi] = (0, ei.useState)(""),
        [Xi, Qi] = (0, ei.useState)("Enter"),
        [zi, Yi] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        if ("Success" !== Xi && "Error" !== Xi) return;
        const ii = setTimeout((() => {
          "Success" === Xi && Pi.current && (Pi.current.value = "", Zi("")), Qi("Enter")
        }), "Success" === Xi ? 1e3 : 4e3);
        return () => {
          clearTimeout(ii)
        }
      }), [Xi]);
      const di = () => {
        const ii = Di.trim();
        "" !== ii && "Enter" === Xi && (Qi("Loading"), Si(ii).then((ii => {
          Pi.current && ("error" in ii ? null === ii.error ? Qi("Enter") : (Yi(ii.error), Qi("Error")) : Qi("Success"))
        })))
      };
      return (0, vi.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ii => {
          ii.target === Pi.current && "Escape" !== ii.key && ii.stopPropagation()
        },
        children: [(0, vi.jsxs)("div", {
          className: Wi()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Xi}`),
          children: ["Loading" === Xi && (0, vi.jsx)(Gi.e, {}), "Success" === Xi && (0, vi.jsx)(Ii.e, {
            name: "check"
          }), "Error" === Xi && zi]
        }), (0, vi.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, vi.jsx)(mi.c, {
            className: "PlayerSearchInput",
            domRef: Pi,
            maxLength: 32,
            placeholderText: Ri,
            ariaLabel: Ri,
            stopPropagation: !1,
            onValueChange: ii => {
              Zi(ii)
            },
            onEnter: di
          }), (0, vi.jsxs)(li.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Xi || "" === Di.trim(),
            onClick: di,
            children: [(0, vi.jsx)(Ii.e, {
              name: Ui
            }), " ", ui]
          })]
        })]
      })
    }
  },
  42428: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1845),
      Gi = Ui(1366);
    const Ii = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      vi = ["unlisted", "public", "whitelist", "private"];

    function Si(ii) {
      let {
        visibility: ui,
        onPick: Ui
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), Si = (0, ei.useRef)([]);
      return (0, Gi.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Ri("worldSocial:whoCanJoin"),
        children: vi.map(((ii, ei) => {
          const mi = ii === ui;
          return (0, Gi.jsxs)("button", {
            ref: ii => {
              Si.current[ei] = ii
            },
            type: "button",
            className: Wi()("WorldSocialTile", {
              WorldSocialTileSelected: mi
            }),
            "aria-pressed": mi,
            tabIndex: mi ? 0 : -1,
            onKeyDown: ii => {
              ((ii, ui) => {
                const Ui = "ArrowRight" === ii.key || "ArrowDown" === ii.key ? 1 : "ArrowLeft" === ii.key || "ArrowUp" === ii.key ? -1 : 0;
                var ei;
                0 !== Ui && (ii.preventDefault(), null === (ei = Si.current[(ui + Ui + vi.length) % vi.length]) || void 0 === ei || ei.focus())
              })(ii, ei)
            },
            onClick: () => {
              Ui(ii)
            },
            children: [(0, Gi.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Gi.jsx)(li.e, {
                name: Ii[ii]
              })
            }), (0, Gi.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Gi.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Ri(`worldSocial:${ii}`)
              }), (0, Gi.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Ri(`worldSocial:${ii}Description`)
              })]
            })]
          }, ii)
        }))
      })
    }
  },
  42435: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    var ei = Ui(1470),
      Ri = Ui(5701),
      Wi = Ui(7103),
      mi = Ui(1366);

    function li(ii) {
      let {
        xS: ui,
        children: Ui,
        ...li
      } = ii;
      const {
        t: Gi
      } = (0, ei.H)();
      return (0, mi.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          ui.onChange(!ui.on)
        },
        children: (0, mi.jsx)(Ri.d, {
          ...li,
          opensProfileCard: !1,
          children: (0, mi.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ii => {
              ii.stopPropagation()
            },
            children: [Ui, (0, mi.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, mi.jsx)(Wi.d, {
                checked: ui.on,
                disabled: !1,
                ariaLabel: Gi("worldSocial:letJoin", {
                  playerName: li.playerSocialPreview.name
                }),
                onChange: ii => {
                  ui.onChange(ii.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42425: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(2209),
      Gi = Ui(121),
      Ii = Ui(22),
      vi = Ui(1970),
      Si = Ui(5753),
      Pi = Ui(7007),
      Di = Ui(39172),
      Zi = Ui(1939),
      Xi = Ui(1845),
      Qi = Ui(1557),
      zi = Ui(1366);

    function Yi(ii) {
      let {
        worldCode: ui,
        message: Ui,
        discordInvite: Ri,
        pending: Yi
      } = ii;
      const {
        t: di
      } = (0, mi.H)(), {
        isTouchScreen: si
      } = (0, Ii.j)(["isTouchScreen"]), [Oi] = (0, ei.useState)(si), ti = Gi.featureFlags.canUseInviteLinks || (0, Si.d)(), Ti = (0, Di.f)(ti && null === Ui), [qi, gi] = (0, Si.k)(), ri = (0, ei.useRef)(null);
      if (null !== Ui) return (0, zi.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, zi.jsx)(Xi.e, {
          name: "lock"
        }), (0, zi.jsx)("span", {
          children: Ui
        })]
      });
      const ki = ti ? Ti : ui,
        ji = Oi && ti && (0, Si.f)(),
        ni = ii => {
          null !== ki && (0, Si.j)(ki, {
            useShareSheet: ii,
            shareText: di("socialBar:worldLinkShareText"),
            onOutcome: ii => {
              if ((0, vi.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== ii || ti ? ii : "code"
                }), "copied" === ii) gi();
              else if ("failed" === ii) {
                var ui;
                null === (ui = ri.current) || void 0 === ui || ui.focus(), li.h.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, zi.jsxs)("div", {
        className: Wi()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: ji
        }),
        children: [!ti && (0, zi.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: di("worldSocial:worldCode")
        }), (0, zi.jsx)(Qi.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: ri,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ki && void 0 !== ki ? ki : "",
          "aria-label": di(ti ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ii => {
            ii.currentTarget.select()
          }
        }), (0, zi.jsxs)(Zi.e, {
          className: "WorldSocialCopy",
          disabled: Yi || null === ki,
          onClick: () => {
            ni(!1)
          },
          children: [(0, zi.jsx)(Xi.e, {
            name: qi ? "check" : "copy"
          }), " ", di(qi ? "general:copied" : "general:copy")]
        }), Ri && (0, zi.jsxs)(Zi.e, {
          className: "WorldSocialCopy",
          disabled: Yi,
          onClick: Pi.openDiscordInvite,
          children: [(0, zi.jsx)(Xi.e, {
            name: "user-plus"
          }), " ", di("general:invite")]
        }), ji && (0, zi.jsxs)(Zi.e, {
          className: "WorldSocialShare",
          disabled: Yi || null === ki,
          onClick: () => {
            ni(!0)
          },
          children: [(0, zi.jsx)(Xi.e, {
            name: "up-from-bracket"
          }), " ", di("worldSocial:share")]
        })]
      })
    }
  },
  42430: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Di,
      g: () => Pi,
      i: () => Si
    });
    var ei = Ui(424),
      Ri = Ui(1470),
      Wi = Ui(2199),
      mi = Ui(5701),
      li = Ui(5191),
      Gi = Ui(1939),
      Ii = Ui(42435),
      vi = Ui(1366);

    function Si(ii, ui) {
      var Ui;
      return {
        isError: !1,
        name: ii,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ui && void 0 !== ui ? ui : {},
        nameColour: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.nameColour) && void 0 !== Ui ? Ui : ei.d,
        location: {
          status: "offline"
        }
      }
    }

    function Pi(ii) {
      let {
        player: ui,
        isFriend: Ui = !1,
        status: ei,
        showLocation: Gi = void 0 === ei,
        xS: Si,
        onSendFriendRequest: Pi,
        actions: Di,
        zIndex: Zi
      } = ii;
      const {
        t: Xi
      } = (0, Ri.H)();
      let Qi = ei;
      null !== Si && void 0 !== Si && Si.on && (Qi = (0, vi.jsxs)(vi.Fragment, {
        children: [null !== ei && void 0 !== ei ? ei : (0, vi.jsx)(li.e, {
          socialPreview: ui
        }), (0, vi.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Xi("worldSocial:canJoin")]
        })]
      }));
      const zi = {
        playerSocialPreview: ui,
        isFriend: Ui,
        hideFriendBadge: !0,
        onFriendRemoved: Ui ? ii => {
          Wi.b.removeFriendFromState(ii)
        } : void 0,
        status: Qi,
        showLocation: Gi,
        onSendFriendRequest: Pi,
        zIndex: Zi
      };
      return Si ? (0, vi.jsx)(Ii.e, {
        ...zi,
        xS: Si,
        children: Di
      }) : (0, vi.jsx)(mi.d, {
        ...zi,
        opensProfileCard: !1,
        children: Di || void 0
      })
    }

    function Di(ii) {
      let {
        row: ui,
        xS: Ui,
        canInvite: ei,
        pending: Wi,
        invited: mi,
        onInvite: li,
        zIndex: Ii
      } = ii;
      const {
        t: Si
      } = (0, Ri.H)(), Di = "online" === ui.place ? Gi.e : Gi.f;
      return (0, vi.jsx)(Pi, {
        player: ui.friend,
        isFriend: !0,
        status: "here" === ui.place ? Si("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        xS: Ui,
        zIndex: Ii,
        actions: ei && (0, vi.jsx)(Di, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Wi || mi,
          onClick: li,
          ariaLabel: `${Si("worldSocial:invite")} ${ui.friend.name}`,
          children: Si(mi ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42413: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      f: () => Gi,
      h: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(3097),
      Wi = Ui(2633),
      mi = Ui(1399),
      li = Ui(2209);

    function Gi(ii) {
      const ui = {
        lobbyName: ii,
        answer: null,
        response: Ri.e.getSocialSettings(ii)
      };
      return ui.response.then((ii => {
        ui.answer = ii
      })), ui
    }
    const Ii = new Map;

    function vi(ii) {
      Ii.set(ii.lobbyName, ii)
    }
    const Si = new Map;

    function Pi() {
      var ii, ui;
      return null !== (ii = null === (ui = mi.userContextManager.peekCurrentUserContextOwner()) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
    }

    function Di(ii) {
      const [ui] = (0, ei.useState)((() => function(ii) {
        var ui;
        const Ui = null !== (ui = Ii.get(ii)) && void 0 !== ui ? ui : null;
        return null !== Ui && void 0 !== Ui && Ui.answer && "error" in Ui.answer ? null : Ui
      }(ii))), [Ui] = (0, ei.useState)((() => function(ii, ui) {
        if (null !== ui && void 0 !== ui && ui.answer && "settings" in ui.answer) return {
          settings: ui.answer.settings,
          cached: !1
        };
        const Ui = function(ii) {
          var ui;
          if (!ii) return null;
          const Ui = "owner" === ii.you.role || "coOwner" === ii.you.role;
          return {
            visibility: ii.visibility,
            canManage: Ui,
            whitelist: Ui ? [...null !== (ui = ii.whitelist) && void 0 !== ui ? ui : []] : []
          }
        }(Wi.e.get("lobbyManage"));
        if (Ui) return {
          settings: Ui,
          cached: !1
        };
        const ei = Si.get(ii),
          Ri = Pi(),
          mi = ei && null !== Ri && ei.account === Ri && !ei.settings.canManage ? ei.settings : null;
        return {
          settings: mi,
          cached: null !== mi
        }
      }(ii, ui))), [mi, Gi] = (0, ei.useState)(Ui.settings), [vi, Di] = (0, ei.useState)(null === Ui.settings || Ui.cached), [Zi, Xi] = (0, ei.useState)(!0), Qi = (0, ei.useRef)(mi);
      Qi.current = mi;
      const zi = (0, ei.useRef)(Ui.cached),
        Yi = (0, ei.useRef)(0),
        di = (0, ei.useRef)(0),
        si = (0, ei.useRef)(!1),
        Oi = (0, ei.useRef)(!0),
        ti = (0, ei.useCallback)(((ui, Ui) => {
          zi.current = !1, null !== Ui && Ui === Pi() && Si.set(ii, {
            account: Ui,
            settings: ui
          })
        }), [ii]),
        Ti = (0, ei.useCallback)((async ui => {
          const Ui = ++Yi.current,
            ei = Pi(),
            Wi = await (null !== ui && void 0 !== ui ? ui : Ri.e.getSocialSettings(ii));
          Oi.current && Ui === Yi.current && (Xi(!1), Di(!1), "error" in Wi ? zi.current && (zi.current = !1, Si.delete(ii), Qi.current = null, Gi(null)) : (ti(Wi.settings, ei), Gi(Wi.settings)))
        }), [ii, ti]),
        qi = (0, ei.useCallback)((() => {
          Xi(!0), Ti()
        }), [Ti]),
        gi = (0, ei.useCallback)((() => {
          di.current > 0 ? si.current = !0 : Ti()
        }), [Ti]);
      (0, ei.useEffect)((() => (Oi.current = !0, Ii.delete(ii), Xi(!0), Ti(null === ui || void 0 === ui ? void 0 : ui.response), () => {
        Oi.current = !1
      })), [Ti, ii, ui]);
      const ri = ii => {
        Yi.current++, zi.current = !1, Xi(!1), Di(!1), Qi.current = ii, Gi(ii)
      };
      return {
        settings: mi,
        unconfirmed: vi,
        loading: Zi,
        retry: qi,
        refresh: gi,
        change: async function(ui, Ui) {
          let {
            quiet: ei = !1,
            onAnswer: Wi
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const mi = Qi.current;
          if (null === mi) return !1;
          const Gi = Pi();
          ri(Ui(mi)), di.current > 0 && (si.current = !0), di.current++;
          const Ii = await Ri.e.setSocialSettings(ii, ui);
          di.current--;
          const vi = !("error" in Ii);
          if (!Oi.current) return vi;
          if (null === Wi || void 0 === Wi || Wi(Ii), ei);
          else if ("error" in Ii) li.h.showMessage({
            translationKey: Ii.error
          });
          else
            for (const ii of Ii.notFound) li.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ii
              }
            });
          if (di.current > 0) return vi;
          const Si = si.current;
          return si.current = !1, !Si && "settings" in Ii ? (ti(Ii.settings, Gi), ri(Ii.settings)) : (Si || ri(mi), Ti()), vi
        }
      }
    }
  },
  42419: (ii, ui, Ui) => {
    function ei(ii, ui) {
      const Ui = ui.toLowerCase();
      for (const ei of ii)
        if (ei.toLowerCase() === Ui) return !0;
      return !1
    }

    function Ri(ii, ui, Ui) {
      const Ri = [],
        Wi = [],
        mi = [];
      for (const li of ii) !li.isError && li.name && ("inGame" === li.location.status && li.location.inLobbyName === ui || ei(Ui, li.name) ? Wi.push({
        friend: li,
        place: "here"
      }) : "offline" === li.location.status ? mi.push({
        friend: li,
        place: "offline"
      }) : Ri.push({
        friend: li,
        place: "online"
      }));
      return [...Ri, ...Wi, ...mi]
    }

    function Wi(ii, ui, Ui) {
      const Ri = [],
        Wi = ii.flatMap((ii => "here" === ii.place ? [ii.friend.name] : []));
      for (const mi of [...Wi, ...ui]) ei(Ri, mi) || ei(Ui, mi) || Ri.push(mi);
      return Ri
    }

    function mi(ii, ui) {
      return null === ii || void 0 === ii || !ii.canManage || ei(ii.whitelist, ui) ? "none" : "whitelist" === ii.visibility ? "required" : "quiet"
    }

    function li(ii) {
      if (null === ii) return !0;
      const {
        visibility: ui
      } = ii;
      return "public" === ui || "unlisted" === ui || "whitelist" === ui && ii.canManage
    }

    function Gi(ii, ui, Ui) {
      if (Ui) {
        const Ui = ui.filter((ui => !ei(ii.whitelist, ui)));
        return {
          ...ii,
          whitelist: [...ii.whitelist, ...Ui]
        }
      }
      return {
        ...ii,
        whitelist: ii.whitelist.filter((ii => !ei(ui, ii)))
      }
    }

    function Ii(ii, ui) {
      const Ui = [];
      for (let ei = 0; ei < ii.length; ei += ui) Ui.push(ii.slice(ei, ei + ui));
      return Ui
    }
    Ui.d(ui, {
      c: () => li,
      d: () => Wi,
      e: () => Ri,
      g: () => ei,
      k: () => Ii,
      n: () => mi,
      q: () => Gi
    })
  },
  42694: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(4538);

    function Wi() {
      const ii = (0, Ri.o)("lobbyLeaderboardInfo");
      return (0, ei.useMemo)((() => function(ii) {
        if (null === ii) return null;
        const ui = Object.entries(ii),
          Ui = ui.filter((ii => {
            let [, ui] = ii;
            return void 0 !== ui
          }));
        if (Ui.length === ui.length) return ii;
        const ei = Object.fromEntries(Ui),
          Ri = Object.keys(ii).filter((ii => !Object.hasOwn(ei, ii)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Ri.join(", ")}`), ei
      }(ii)), [ii])
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);