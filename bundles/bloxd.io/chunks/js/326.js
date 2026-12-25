export const id = 326;
export const ids = [326];
export const modules = {
  44586: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      LobbyManageView: () => wr
    });
    var kt = Bt(69),
      St = Bt(1938),
      Nt = Bt(42775),
      gt = Bt(4437),
      Lt = Bt(4446),
      Yt = Bt(42630),
      Dt = Bt(1313),
      dt = Bt.n(Dt),
      xt = Bt(1452),
      nt = Bt(39400),
      Ut = Bt(1815),
      Mt = Bt(1912),
      it = Bt(1120);
    var Wt = Bt(2625),
      ft = Bt(5726),
      Kt = Bt(1902),
      Zt = Bt(42383),
      Xt = Bt(5572),
      Qt = Bt(5731),
      wt = Bt(2622),
      ht = Bt(42527),
      Ot = Bt(2139),
      jt = Bt(5453),
      Pt = Bt(42771),
      ct = Bt(2532),
      bt = Bt(2241),
      mt = Bt(1338);

    function yt(tt) {
      let {
        status: rt
      } = tt;
      return (0, mt.jsx)("span", {
        className: dt()("LobbyManageStatus", {
          LobbyManageStatusRefused: !rt.ok
        }),
        children: (0, mt.jsx)(ct.c, {
          text: rt.text
        })
      })
    }

    function Ft(tt) {
      let {
        names: rt,
        cap: Bt,
        filterFrom: St,
        moreLabel: Nt,
        reveal: gt = null,
        renderRow: Lt
      } = tt;
      const {
        t: Yt
      } = (0, xt.B)(), [Dt, dt] = (0, kt.useState)(!1), [nt, Mt] = (0, kt.useState)(""), it = Dt || null !== gt && rt.indexOf(gt) >= Bt, Wt = (it || rt.length <= Bt) && null !== St && rt.length > St, Kt = nt.trim().toLowerCase();
      let Zt = it ? rt : rt.slice(0, Bt);
      return Wt && "" !== Kt && (Zt = Zt.filter((tt => tt.toLowerCase().includes(Kt)))), (0, mt.jsxs)(mt.Fragment, {
        children: [Wt && (0, mt.jsx)(bt.e, {
          className: "LobbyManageFilter",
          placeholderText: Yt("lobbyManage:findName"),
          ariaLabel: Yt("lobbyManage:findName"),
          onValueChange: tt => {
            Mt(tt)
          }
        }), Zt.length > 0 && (0, mt.jsx)("div", {
          className: "PlayerRows",
          children: Zt.map(((tt, rt) => Lt(tt, Zt.length - rt)))
        }), !it && rt.length > Bt && (0, mt.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, mt.jsx)(ft.f, {
            label: (0, mt.jsxs)(mt.Fragment, {
              children: [Nt, " ", (0, mt.jsx)(Ut.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              dt(!0)
            }
          })
        })]
      })
    }

    function pt(tt) {
      let {
        value: rt,
        placeholder: Bt,
        ariaLabel: St,
        maxLength: Nt,
        wide: gt = !1,
        onSave: Lt
      } = tt;
      const Yt = (0, kt.useRef)(null),
        [Dt, xt] = (0, kt.useState)(0),
        nt = (0, kt.useRef)(!0),
        Ut = (0, kt.useRef)(null),
        Mt = (0, kt.useRef)({
          value: rt,
          onSave: Lt
        });
      Mt.current = {
        value: rt,
        onSave: Lt
      };
      const it = () => {
        const tt = Ut.current;
        Ut.current = null, null !== tt && tt !== Mt.current.value && Mt.current.onSave(tt).then((() => {
          nt.current && xt((tt => tt + 1))
        }))
      };
      return (0, kt.useEffect)((() => {
        null === Ut.current && Yt.current && (Yt.current.value = rt)
      }), [rt, Dt]), (0, kt.useEffect)((() => () => {
        nt.current = !1, it()
      }), []), (0, mt.jsx)("div", {
        className: dt()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: gt
        }),
        onBlur: it,
        children: (0, mt.jsx)(bt.e, {
          domRef: Yt,
          defaultValue: rt,
          placeholderText: Bt,
          ariaLabel: St,
          maxLength: Nt,
          onValueChange: tt => {
            Ut.current = tt
          },
          onEnter: it
        })
      })
    }
    const st = ["mod", "coOwner"],
      Ct = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Vt(tt) {
      var rt, Bt, Nt, gt;
      let {
        name: Lt,
        place: Dt,
        openedIn: dt,
        isYou: nt,
        manage: Mt,
        hiddenNames: it,
        zIndex: Wt
      } = tt;
      const {
        t: ft,
        selectedLanguage: ct
      } = (0, xt.B)(), [bt, Ft] = (0, kt.useState)(null), {
        state: pt
      } = Mt, Vt = `player:${Lt}`, Tt = (0, Zt.h)(Dt, null !== pt.gamemodes), ut = Mt.statusOf(Vt), Jt = Mt.isPending(Vt), At = (0, Yt.g)(), qt = Date.now(), zt = tt => {
        var rt, Bt;
        return null !== (rt = null === (Bt = (tt => pt.roles.find((rt => rt.role === tt)))(tt)) || void 0 === Bt ? void 0 : Bt.label) && void 0 !== rt ? rt : tt
      }, lt = tt => {
        const rt = Ct[tt];
        return void 0 === rt ? void 0 : ft(rt)
      }, ot = "here" === Dt.section || "away" === Dt.section ? Dt.player : null, et = null !== (rt = At.get("role")) && void 0 !== rt ? rt : null === ot || void 0 === ot ? void 0 : ot.role, Ht = "here" === Dt.section ? Dt.player.id : null, vt = (0, wt.b)(Lt), It = null === Ht ? null !== (Bt = (0, Qt.b)(Lt)) && void 0 !== Bt ? Bt : (0, ht.g)(Lt, null) : (0, Qt.g)(Ht, Lt).playerSocialPreview, Gt = function() {
        Mt.send(...arguments)
      }, Rt = (tt, rt) => {
        At.hold("role", tt, Mt.send({
          type: "setRole",
          name: Lt,
          role: tt
        }, Vt, rt))
      };
      let Et = null;
      if ("ban" === (null === bt || void 0 === bt ? void 0 : bt.kind)) Et = ft("lobbyManageEntry:banConfirm", {
        playerName: Lt
      });
      else if ("role" === (null === bt || void 0 === bt ? void 0 : bt.kind)) {
        var tr;
        Et = `${ft("lobbyManage:roleConfirm",{playerName:Lt,role:zt(bt.role)})} ${null!==(tr=lt(bt.role))&&void 0!==tr?tr:""}`
      } else if (ut) Et = (0, mt.jsx)(yt, {
        status: ut
      });
      else if (nt) Et = ft("lobbyManage:you");
      else if ("here" === Dt.section) "none" === Dt.player.role && qt - Dt.player.at < 6e5 && (Et = (0, Pt.e)(ft, ct.code, "lobbyManage:joinedAgo", Dt.player.at, qt));
      else if ("away" === Dt.section) {
        if (Dt.player.at > 0) {
          const tt = "kicked" === Dt.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Et = (0, Pt.e)(ft, ct.code, tt, Dt.player.at, qt)
        }
      } else "banned" === Dt.section ? null !== Dt.bannedAt && (Et = (0, Pt.e)(ft, ct.code, "lobbyManage:bannedAgo", Dt.bannedAt, qt)) : "banned" === dt && (Et = ft("lobbyManageEntry:unbanned"));
      return (0, mt.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Lt,
        children: (0, mt.jsxs)(Xt.d, {
          playerSocialPreview: It,
          isFriend: vt,
          onFriendRemoved: tt => {
            Ot.d.removeFriendFromState(tt)
          },
          status: Et,
          opensProfileCard: !nt && (0, Qt.k)(!0, Lt, it),
          zIndex: Wt,
          children: [null !== bt && (0, mt.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === bt.kind && (0, mt.jsxs)(Kt.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Ft(null), Gt({
                  type: "ban",
                  name: Lt
                }, Vt)
              },
              children: [(0, mt.jsx)(Ut.b, {
                name: "gavel"
              }), (0, mt.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: ft("lobbyManageEntry:ban")
              })]
            }), "role" === bt.kind && (0, mt.jsx)(Kt.g, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: bt.role
              },
              onClick: () => {
                Ft(null), Rt(bt.role)
              },
              children: ft("lobbyManage:makeRole", {
                role: zt(bt.role)
              })
            }), (0, mt.jsx)(Kt.j, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Ft(null)
              },
              children: ft("general:cancel")
            })]
          }), null === bt && (0, mt.jsxs)(mt.Fragment, {
            children: [(0, mt.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Tt.gamemode && null !== ot && (0, mt.jsx)(jt.e, {
                options: (null !== (Nt = pt.gamemodes) && void 0 !== Nt ? Nt : []).map((tt => ({
                  value: tt.value,
                  label: (0, Pt.d)(ft, tt.label, it)
                }))),
                value: null !== (gt = At.get("gamemode")) && void 0 !== gt ? gt : ot.gamemode,
                disabled: Jt,
                revealOnOpen: !0,
                onChange: tt => {
                  (0, St.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: tt.value
                  }), At.hold("gamemode", tt.value, Mt.send({
                    type: "setGamemode",
                    name: Lt,
                    gamemode: tt.value
                  }, Vt))
                }
              }), Tt.roles.length > 0 && null !== ot && (0, mt.jsx)(jt.e, {
                options: [...pt.roles].reverse().filter((tt => Tt.roles.includes(tt.role))).map((tt => ({
                  value: tt.role,
                  label: tt.label
                }))),
                value: "none" === et ? void 0 : et,
                placeholder: ft("lobbyManageEntry:giveRole"),
                disabled: Jt,
                revealOnOpen: !0,
                onChange: tt => {
                  var rt;
                  (rt = tt.value) !== (null === ot || void 0 === ot ? void 0 : ot.role) && (st.includes(rt) ? Ft({
                    kind: "role",
                    role: rt
                  }) : ((0, St.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: rt
                  }), Rt(rt, lt(rt))))
                }
              }), null !== Tt.fixedRole && (0, mt.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: zt(Tt.fixedRole)
              })]
            }), (0, mt.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Tt.kick && (0, mt.jsxs)(Kt.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ft("lobbyManageEntry:kick")} ${Lt}`,
                disabled: Jt,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Gt({
                    type: "kick",
                    name: Lt
                  }, Vt)
                },
                children: [(0, mt.jsx)(Ut.b, {
                  name: "person-falling-burst"
                }), (0, mt.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ft("lobbyManageEntry:kick")
                })]
              }), Tt.ban && (0, mt.jsxs)(Kt.T, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${ft("lobbyManageEntry:ban")} ${Lt}`,
                disabled: Jt,
                padDestructive: !0,
                onClick: () => {
                  Ft({
                    kind: "ban"
                  })
                },
                children: [(0, mt.jsx)(Ut.b, {
                  name: "gavel"
                }), (0, mt.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ft("lobbyManageEntry:ban")
                })]
              }), Tt.unban && (0, mt.jsxs)(Kt.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ft("lobbyManageEntry:unban")} ${Lt}`,
                disabled: Jt,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Gt({
                    type: "unban",
                    name: Lt
                  }, Vt)
                },
                children: [(0, mt.jsx)(Ut.b, {
                  name: "user-unlock"
                }), (0, mt.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ft("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Tt = Bt(5812);

    function ut(tt) {
      var rt, Bt, St, Nt;
      let {
        manage: gt,
        focusRequest: Lt,
        onFocused: Yt
      } = tt;
      const {
        t: Dt
      } = (0, xt.B)(), dt = (0, Wt.h)("players"), nt = (0, Wt.h)("hiddenPlayerNames"), Mt = (0, kt.useRef)(null), {
        state: it
      } = gt, Xt = null === dt.localId ? null : null !== (rt = null === (Bt = dt.byId[dt.localId]) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : null, [Qt] = (0, kt.useState)((() => (0, Zt.r)(it, Xt))), wt = (0, Zt.m)(Qt, it, Xt), [ht, Ot] = (0, kt.useState)(!1), jt = (0, Zt.f)(it, Xt), Pt = gt.statusOf("kickAll");
      (0, kt.useEffect)((() => {
        var tt, rt;
        if (null === Lt) return;
        const Bt = null === (tt = Mt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Lt.name)}"]`);
        null === Bt || void 0 === Bt || Bt.scrollIntoView({
          block: "center"
        }), null === Bt || void 0 === Bt || null === (rt = Bt.querySelector(".ProfilePreview")) || void 0 === rt || rt.focus({
          preventScroll: !0
        }), Yt(Lt.seq)
      }), [null === Lt || void 0 === Lt ? void 0 : Lt.seq]);
      const ct = tt => (rt, Bt) => (0, mt.jsx)(Vt, {
        name: rt,
        place: (0, Zt.e)(it, rt),
        openedIn: tt,
        isYou: rt === Xt,
        manage: gt,
        hiddenNames: nt,
        zIndex: Bt
      }, rt);
      return (0, mt.jsxs)("div", {
        ref: Mt,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [wt.here.length > 0 && (0, mt.jsxs)(Tt.d, {
          className: "LobbyManageBox",
          children: [(0, mt.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, mt.jsx)(ft.f, {
              label: Dt("lobbyManage:here"),
              meta: it.here.length
            }), jt >= Zt.q && !ht && (0, mt.jsxs)(Kt.T, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: gt.isPending("kickAll"),
              onClick: () => {
                Ot(!0)
              },
              children: [(0, mt.jsx)(Ut.b, {
                name: "person-falling-burst"
              }), " ", Dt("lobbyManage:kickAll")]
            })]
          }), ht && jt >= Zt.q && (0, mt.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, mt.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Dt("lobbyManage:kickAllConfirm", {
                count: jt
              })
            }), (0, mt.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, mt.jsx)(Kt.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Ot(!1), gt.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Dt("lobbyManage:kickAll")
              }), (0, mt.jsx)(Kt.j, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Ot(!1)
                },
                children: Dt("general:cancel")
              })]
            })]
          }), Pt && (0, mt.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, mt.jsx)(yt, {
              status: Pt
            })
          }), (0, mt.jsx)(Ft, {
            names: wt.here,
            cap: wt.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: ct("here")
          })]
        }), wt.away.length > 0 && (0, mt.jsxs)(Tt.d, {
          className: "LobbyManageBox",
          children: [(0, mt.jsx)(ft.f, {
            label: Dt("lobbyManage:notHere"),
            meta: wt.away.length
          }), (0, mt.jsx)(Ft, {
            names: wt.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Dt("lobbyManage:allCount", {
              count: wt.away.length
            }),
            reveal: null !== (St = null === Lt || void 0 === Lt ? void 0 : Lt.name) && void 0 !== St ? St : null,
            renderRow: ct("away")
          })]
        }), wt.banned.length > 0 && (0, mt.jsxs)(Tt.d, {
          className: "LobbyManageBox",
          children: [(0, mt.jsx)(ft.f, {
            label: Dt("lobbyManage:banned"),
            meta: wt.banned.length
          }), (0, mt.jsx)(Ft, {
            names: wt.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Dt("lobbyManage:allCount", {
              count: wt.banned.length
            }),
            reveal: null !== (Nt = null === Lt || void 0 === Lt ? void 0 : Lt.name) && void 0 !== Nt ? Nt : null,
            renderRow: ct("banned")
          })]
        })]
      })
    }
    var Jt = Bt(7251),
      At = Bt(42511),
      qt = Bt(42523),
      zt = Bt(42517),
      lt = Bt(42514),
      ot = Bt(3052),
      et = Bt(42529),
      Ht = Bt(42538);

    function vt(tt) {
      const rt = new Set;
      for (const Bt of tt) rt.add(Bt.toLowerCase());
      return rt
    }

    function It(tt) {
      var rt, Bt;
      let {
        state: St,
        lobbyName: Nt,
        listed: gt,
        isListed: Lt,
        lK: Yt,
        Xp: Dt,
        statusOf: dt
      } = tt;
      const {
        t: nt,
        selectedLanguage: Ut
      } = (0, xt.B)(), Mt = (0, Ot.p)(), it = (0, Wt.h)("players"), Kt = null === it.localId ? null : null !== (rt = null === (Bt = it.byId[it.localId]) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : null, Zt = (0, kt.useMemo)((() => (0, lt.j)(Mt.friends, Nt, St.here.map((tt => tt.name)))), [Mt.friends, Nt, St.here]), Xt = new Map(Zt.map((tt => [tt.friend.name.toLowerCase(), tt]))), wt = function(tt) {
        let {
          refused: rt,
          listed: Bt,
          here: kt,
          friends: St,
          excluded: Nt
        } = tt;
        const gt = vt(Nt),
          Lt = tt => tt.filter((tt => {
            const rt = tt.toLowerCase();
            return !gt.has(rt) && (gt.add(rt), !0)
          }));
        return {
          added: [],
          refused: Lt(rt),
          listed: Lt(Bt),
          suggested: Lt([...kt, ...St])
        }
      }({
        refused: St.refused.map((tt => tt.name)),
        listed: gt,
        here: St.here.map((tt => tt.name)),
        friends: Zt.flatMap((tt => "here" === tt.place ? [] : [tt.friend.name])),
        excluded: [...null === Kt ? [] : [Kt], ...[...St.here, ...St.away].flatMap((tt => "none" === tt.role || (0, lt.m)(gt, tt.name) ? [] : [tt.name]))]
      }), [jt] = (0, kt.useState)(wt), [ct, bt] = (0, kt.useState)([]), pt = function(tt, rt, Bt) {
        const kt = vt(Bt),
          St = vt([...Bt, ...tt.refused, ...tt.listed, ...tt.suggested]),
          Nt = Bt => [...tt[Bt].filter((tt => !kt.has(tt.toLowerCase()))), ...rt[Bt].filter((tt => {
            const rt = tt.toLowerCase();
            return !St.has(rt) && (St.add(rt), !0)
          }))];
        return {
          added: [...Bt],
          refused: Nt("refused"),
          listed: Nt("listed"),
          suggested: Nt("suggested")
        }
      }(jt, wt, ct), st = (tt, rt) => {
        var Bt, kt;
        const Nt = tt.toLowerCase(),
          gt = Xt.get(Nt),
          Dt = St.here.find((tt => tt.name.toLowerCase() === Nt)),
          xt = St.refused.find((tt => tt.name.toLowerCase() === Nt)),
          Mt = null !== (Bt = null === dt || void 0 === dt ? void 0 : dt(tt)) && void 0 !== Bt ? Bt : null;
        let it = null;
        Mt ? it = (0, mt.jsx)(yt, {
          status: Mt
        }) : xt ? it = (0, Pt.e)(nt, Ut.code, "lobbyManage:triedToJoinAgo", xt.at, Date.now()) : gt && Dt ? it = nt("lobbyManage:friendHere") : gt ? it = "online" === gt.place ? nt("lobbyManage:friendOnline") : nt("lobbyManage:friend") : Dt && (it = nt("lobbyManage:hereStatus"));
        let Wt = null !== (kt = null === gt || void 0 === gt ? void 0 : gt.friend) && void 0 !== kt ? kt : (0, ht.g)(tt, null);
        return !gt && null !== Dt && void 0 !== Dt && Dt.id && (Wt = (0, Qt.g)(Dt.id, Dt.name).playerSocialPreview), (0, mt.jsx)(et.e, {
          playerSocialPreview: Wt,
          isFriend: void 0 !== gt,
          hideFriendBadge: !0,
          status: it,
          zIndex: rt,
          kn: {
            on: Lt(tt),
            onChange: rt => {
              Yt(tt, rt)
            }
          }
        }, Nt)
      }, Ct = [...pt.added, ...pt.refused];
      return (0, mt.jsxs)(Tt.d, {
        className: "LobbyManageBox",
        children: [(0, mt.jsx)(ft.f, {
          label: nt("worldSocial:whitelist"),
          meta: gt.length
        }), (0, mt.jsx)(Ht.e, {
          label: nt("lobbyManage:add"),
          icon: "user-check",
          placeholder: nt("socialBar:enterPlayerName"),
          onSubmit: async tt => {
            const rt = await Dt(tt);
            return rt.ok && bt((rt => [tt, ...rt])), rt
          }
        }), Ct.length > 0 && (0, mt.jsx)("div", {
          className: "PlayerRows",
          children: Ct.map(((tt, rt) => st(tt, Ct.length - rt)))
        }), (0, mt.jsx)(Ft, {
          names: pt.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: nt("lobbyManage:allOnWhitelist", {
            count: pt.listed.length
          }),
          renderRow: st
        }), (0, mt.jsx)(Ft, {
          names: pt.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: nt("lobbyManage:allCount", {
            count: pt.suggested.length
          }),
          renderRow: st
        })]
      })
    }

    function Gt(tt) {
      let {
        manage: rt,
        listing: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)(), Nt = (tt, Bt) => ((0, St.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: tt
      }), rt.send({
        type: "setListing",
        field: tt,
        value: Bt
      }, `listing:${tt}`)), gt = tt => {
        const Bt = rt.statusOf(`listing:${tt}`);
        return Bt && !Bt.ok && (0, mt.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, mt.jsx)(yt, {
            status: Bt
          })
        })
      };
      return (0, mt.jsxs)(Tt.d, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, mt.jsx)(ft.f, {
          label: kt("lobbyManage:inWorldsList")
        }), (0, mt.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, mt.jsx)("div", {
            className: "SliderText",
            children: kt("lobbyManage:description")
          }), (0, mt.jsx)(pt, {
            value: Bt.description,
            ariaLabel: kt("lobbyManage:description"),
            wide: !0,
            onSave: tt => Nt("description", tt)
          })]
        }), gt("description"), (0, mt.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, mt.jsx)("div", {
            className: "SliderText",
            children: kt("lobbyManage:emojis")
          }), (0, mt.jsx)(pt, {
            value: Bt.emojis,
            ariaLabel: kt("lobbyManage:emojis"),
            onSave: tt => Nt("emojis", tt)
          })]
        }), gt("emojis"), (0, mt.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, mt.jsx)("div", {
            className: "SliderText",
            children: kt("lobbyManage:colour")
          }), (0, mt.jsx)(Rt, {
            value: Bt.colour,
            ariaLabel: kt("lobbyManage:colour"),
            onSave: tt => {
              Nt("colour", tt)
            }
          })]
        }), gt("colour")]
      })
    }

    function Rt(tt) {
      let {
        value: rt,
        ariaLabel: Bt,
        onSave: St
      } = tt;
      const Nt = (0, kt.useRef)(null),
        gt = (0, kt.useRef)({
          value: rt,
          onSave: St
        });
      gt.current = {
        value: rt,
        onSave: St
      };
      const Lt = (0, kt.useRef)(null),
        Yt = (0, kt.useRef)(!1),
        Dt = tt => {
          Yt.current && tt.value !== gt.current.value && tt.value !== Lt.current && (Lt.current = tt.value, gt.current.onSave(tt.value))
        };
      return (0, kt.useEffect)((() => {
        Nt.current && document.activeElement !== Nt.current && (Nt.current.value = rt)
      }), [rt]), (0, kt.useEffect)((() => {
        const tt = Nt.current,
          rt = () => {
            Dt(tt)
          };
        return tt.addEventListener("change", rt), () => {
          tt.removeEventListener("change", rt), Dt(tt)
        }
      }), []), (0, mt.jsx)("input", {
        ref: Nt,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: rt,
        "aria-label": Bt,
        onInput: () => {
          Yt.current = !0
        },
        onBlur: tt => {
          Dt(tt.currentTarget)
        }
      })
    }

    function Et(tt) {
      let {
        manage: rt
      } = tt;
      const {
        lobbyName: Bt,
        shownLobbyName: kt
      } = (0, Wt.h)("connectedGame");
      return rt.state.you.canSetVisibility && null !== Bt ? (0, mt.jsx)(rr, {
        manage: rt,
        lobbyName: Bt,
        worldCode: null !== kt && void 0 !== kt ? kt : Bt
      }, Bt) : (0, mt.jsx)(Br, {
        manage: rt,
        lobbyName: null !== Bt && void 0 !== Bt ? Bt : ""
      })
    }

    function tr(tt) {
      return tt.map((tt => tt.toLowerCase())).sort().join(",")
    }

    function rr(tt) {
      var rt;
      let {
        manage: Bt,
        lobbyName: Nt,
        worldCode: gt
      } = tt;
      const {
        t: Lt
      } = (0, xt.B)(), {
        settings: Yt,
        loading: Dt,
        change: dt,
        retry: nt,
        refresh: Ut
      } = (0, At.l)(Nt), it = (0, Ot.p)(), {
        state: Wt
      } = Bt, Zt = (0, kt.useRef)(Yt);
      Zt.current = Yt;
      const Xt = tr(null !== (rt = Wt.whitelist) && void 0 !== rt ? rt : []),
        Qt = null !== Wt.whitelist;
      (0, kt.useEffect)((() => {
        const tt = Zt.current;
        null !== tt && (tt.visibility !== Wt.visibility || Qt && tr(tt.whitelist) !== Xt) && Ut()
      }), [Wt.visibility, Xt, Qt, Ut]);
      const wt = async (tt, rt) => {
        let Bt = null;
        return await dt(tt, rt, {
          quiet: !0,
          onAnswer: tt => {
            Bt = tt
          }
        }), Bt
      }, ht = (tt, rt) => {
        null !== rt && "error" in rt && Bt.showStatus(tt, {
          ok: !1,
          text: [Lt(rt.error)]
        })
      }, jt = async tt => {
        if (null === Yt || tt === Yt.visibility) return;
        (0, St.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: tt
        });
        const rt = "whitelist" === tt ? (0, lt.f)((0, lt.j)(it.friends, Nt, Wt.here.map((tt => tt.name))), ot.c.getRecentlyInvited(Nt), Yt.whitelist) : [],
          Bt = await wt({
            setVisibility: tt
          }, (rt => ({
            ...rt,
            visibility: tt
          })));
        ht("mode", Bt), null === Bt || "error" in Bt || await (async tt => {
          for (const rt of (0, lt.n)(tt, Jt.v))
            if (!await dt({
                whitelistAdd: rt
              }, (tt => (0, lt.t)(tt, rt, !0)))) return !1;
          return !0
        })(rt)
      }, Pt = (0, kt.useMemo)((() => {
        var tt;
        if (null === Yt) return [];
        const rt = null !== (tt = Wt.whitelist) && void 0 !== tt ? tt : [];
        return [...rt.filter((tt => (0, lt.m)(Yt.whitelist, tt))), ...Yt.whitelist.filter((tt => !(0, lt.m)(rt, tt)))]
      }), [Yt, Wt.whitelist]), ct = Bt.statusOf("mode");
      return (0, mt.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, mt.jsxs)(Tt.d, {
          className: "LobbyManageBox",
          children: [(0, mt.jsx)(ft.f, {
            label: Lt("worldSocial:whoCanJoin")
          }), null === Yt && Dt && (0, mt.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, mt.jsx)(Mt.c, {})
          }), null === Yt && !Dt && (0, mt.jsx)(Kt.j, {
            className: "SmallTextLight",
            onClick: nt,
            children: Lt("worldSocial:loadFailed")
          }), null !== Yt && (0, mt.jsx)(qt.d, {
            visibility: Yt.visibility,
            onPick: tt => {
              jt(tt)
            }
          }), ct && (0, mt.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, mt.jsx)(yt, {
              status: ct
            })
          }), null !== Yt && "private" !== Yt.visibility && (0, mt.jsx)(zt.d, {
            worldCode: gt,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Yt || void 0 === Yt ? void 0 : Yt.visibility) && (0, mt.jsx)(It, {
          state: Wt,
          lobbyName: Nt,
          listed: Pt,
          isListed: tt => (0, lt.m)(Yt.whitelist, tt),
          lK: (tt, rt) => {
            (0, St.reportAnalyticsClick)(rt ? {
              id: "lobby_manage.whitelist_add",
              value: "kn"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), wt(rt ? {
              whitelistAdd: [tt]
            } : {
              whitelistRemove: tt
            }, (Bt => (0, lt.t)(Bt, [tt], rt))).then((rt => {
              ht(`whitelist:${tt.toLowerCase()}`, rt)
            }))
          },
          Xp: async tt => {
            (0, St.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const rt = await wt({
              whitelistAdd: [tt]
            }, (rt => (0, lt.t)(rt, [tt], !0)));
            return null === rt ? {
              ok: !1,
              error: Lt("worldSocial:changeFailed")
            } : "error" in rt ? {
              ok: !1,
              error: Lt(rt.error)
            } : (0, lt.m)(rt.notFound, tt) ? {
              ok: !1,
              error: Lt("lobbyManage:noPlayerCalled", {
                playerName: tt
              })
            } : {
              ok: !0
            }
          },
          statusOf: tt => Bt.statusOf(`whitelist:${tt.toLowerCase()}`)
        }), "public" === (null === Yt || void 0 === Yt ? void 0 : Yt.visibility) && null !== Wt.listing && (0, mt.jsx)(Gt, {
          manage: Bt,
          listing: Wt.listing
        })]
      })
    }

    function Br(tt) {
      var rt;
      let {
        manage: Bt,
        lobbyName: kt
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), {
        state: gt
      } = Bt, Lt = (0, Yt.g)(), Dt = null !== (rt = gt.whitelist) && void 0 !== rt ? rt : [];
      return (0, mt.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, mt.jsxs)(Tt.d, {
          className: "LobbyManageBox",
          children: [(0, mt.jsx)(ft.f, {
            label: Nt("worldSocial:whoCanJoin")
          }), (0, mt.jsx)("div", {
            className: "LobbyManageModeText",
            children: Nt(`worldSocial:${gt.visibility}`)
          })]
        }), "whitelist" === gt.visibility && gt.you.canEditWhitelist && (0, mt.jsx)(It, {
          state: gt,
          lobbyName: kt,
          listed: Dt,
          isListed: tt => {
            var rt;
            return null !== (rt = Lt.get(tt.toLowerCase())) && void 0 !== rt ? rt : (0, lt.m)(Dt, tt)
          },
          lK: (tt, rt) => {
            (0, St.reportAnalyticsClick)(rt ? {
              id: "lobby_manage.whitelist_add",
              value: "kn"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const kt = tt.toLowerCase();
            Lt.hold(kt, rt, Bt.send(rt ? {
              type: "whitelistAdd",
              names: [tt]
            } : {
              type: "whitelistRemove",
              name: tt
            }, `whitelist:${kt}`))
          },
          Xp: async tt => {
            (0, St.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const rt = await Bt.send({
              type: "whitelistAdd",
              names: [tt]
            }, "whitelist-field");
            return rt.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, mt.jsx)(ct.c, {
                text: rt.message
              })
            }
          },
          statusOf: tt => Bt.statusOf(`whitelist:${tt.toLowerCase()}`)
        }), "public" === gt.visibility && null !== gt.listing && (0, mt.jsx)(Gt, {
          manage: Bt,
          listing: gt.listing
        })]
      })
    }
    var kr = Bt(10678),
      Sr = Bt(1787);
    const Nr = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const gr = (0, kt.memo)((function(tt) {
      var rt;
      let {
        rule: Bt,
        value: kt,
        status: St,
        pending: Nt,
        hiddenNames: gt,
        Qv: Lt,
        onAction: Yt
      } = tt;
      const {
        t: Dt
      } = (0, xt.B)(), dt = tt => Lt(Bt, tt), nt = (tt, rt) => {
        Yt(Bt, tt, rt)
      }, Ut = (0, Pt.d)(Dt, Bt.label, gt), Mt = Bt.info ? (0, Pt.d)(Dt, Bt.info, gt) : void 0, it = Bt.placeholder ? (0, Pt.d)(Dt, Bt.placeholder, gt) : void 0, Wt = (null !== (rt = Bt.options) && void 0 !== rt ? rt : []).map((tt => ({
        value: tt.value,
        label: (0, Pt.d)(Dt, tt.label, gt)
      }))), ft = Math.max(0, ...Wt.map((tt => function(tt) {
        let rt = 0;
        for (const Bt of tt) rt += Nr.test(Bt) ? 2 : 1;
        return rt
      }(tt.label)))), Zt = St && (0, mt.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, mt.jsx)(yt, {
          status: St
        })
      }), Xt = (0, mt.jsxs)("div", {
        className: "SliderText",
        children: [Ut, void 0 !== Mt && (0, mt.jsx)(Sr.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Mt
        })]
      });
      return "toggle" === Bt.kind ? (0, mt.jsxs)(mt.Fragment, {
        children: [(0, mt.jsx)(kr.c, {
          label: Ut,
          checked: !0 === kt,
          circleInfoText: Mt,
          disabled: Nt,
          onClick: dt
        }), Zt]
      }) : "choice" === Bt.kind && Wt.length <= 3 ? (0, mt.jsxs)(mt.Fragment, {
        children: [(0, mt.jsx)(kr.e, {
          label: Ut,
          options: Wt,
          value: String(kt),
          circleInfoText: Mt,
          onChange: dt
        }), Zt]
      }) : (0, mt.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Xt, "choice" === Bt.kind && (0, mt.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": ft
          },
          children: (0, mt.jsx)(jt.e, {
            options: Wt,
            value: String(kt),
            disabled: Nt,
            revealOnOpen: !0,
            onChange: tt => {
              dt(tt.value)
            }
          })
        }), ("number" === Bt.kind || "text" === Bt.kind) && (0, mt.jsx)(pt, {
          value: null === kt ? "" : String(kt),
          placeholder: it,
          ariaLabel: Ut,
          onSave: tt => {
            const rt = tt.trim(),
              kt = Number(rt);
            return dt("number" === Bt.kind && "" !== rt && Number.isFinite(kt) ? kt : rt)
          }
        }), "action" === Bt.kind && (0, mt.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Wt.length > 3 && (0, mt.jsx)(jt.e, {
            options: Wt,
            value: {
              value: "",
              label: null !== it && void 0 !== it ? it : Ut
            },
            disabled: Nt,
            revealOnOpen: !0,
            onChange: tt => {
              nt(tt.value)
            }
          }), Wt.length > 0 && Wt.length <= 3 && Wt.map((tt => (0, mt.jsx)(Kt.j, {
            className: "SmallTextLight",
            disabled: Nt,
            onClick: () => {
              nt(tt.value)
            },
            children: tt.label
          }, tt.value))), 0 === Wt.length && (0, mt.jsx)(Kt.j, {
            className: "SmallTextLight",
            disabled: Nt,
            onClick: () => {
              nt()
            },
            children: null !== it && void 0 !== it ? it : Ut
          })]
        }), "names" === Bt.kind && (0, mt.jsx)(Lr, {
          names: Array.isArray(kt) ? kt : [],
          pending: Nt,
          onAction: nt
        }), Zt]
      })
    }));

    function Lr(tt) {
      let {
        names: rt,
        pending: Bt,
        onAction: St
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), gt = (0, kt.useRef)(null), [Lt, Yt] = (0, kt.useState)(""), Dt = () => {
        const tt = Lt.trim();
        "" !== tt && (St(tt, "add"), gt.current && (gt.current.value = ""), Yt(""))
      };
      return (0, mt.jsxs)("div", {
        className: "LobbyManageNames",
        children: [rt.map((tt => (0, mt.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, mt.jsx)("span", {
            className: "LobbyManageNameText",
            children: tt
          }), (0, mt.jsx)(Kt.j, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Nt("lobbyManage:removeName", {
              name: tt
            }),
            disabled: Bt,
            onClick: () => {
              St(tt, "remove")
            },
            children: (0, mt.jsx)(Ut.b, {
              name: "xmark"
            })
          })]
        }, tt))), (0, mt.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, mt.jsx)(bt.e, {
            domRef: gt,
            placeholderText: Nt("lobbyManage:namePlaceholder"),
            ariaLabel: Nt("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: tt => {
              Yt(tt)
            },
            onEnter: Dt
          }), (0, mt.jsx)(Kt.j, {
            className: "SmallTextLight",
            disabled: Bt || "" === Lt.trim(),
            onClick: Dt,
            children: Nt("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Yr = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Dr(tt, rt) {
      return Yr.map((Bt => {
        let {
          group: kt,
          title: St
        } = Bt;
        const Nt = tt.filter((tt => tt.group === kt && void 0 === tt.parent)).map((Bt => {
          const kt = !0 === rt(Bt) ? tt.filter((tt => tt.parent === Bt.key)) : [];
          return {
            rule: Bt,
            children: kt
          }
        }));
        return {
          group: kt,
          title: St,
          items: Nt
        }
      }))
    }

    function dr(tt) {
      return tt.flatMap((tt => {
        let {
          items: rt
        } = tt;
        return rt.flatMap((tt => {
          let {
            rule: rt,
            children: Bt
          } = tt;
          return [rt, ...Bt]
        }))
      }))
    }

    function xr(tt) {
      let {
        manage: rt,
        rowsShown: Bt
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), gt = (0, Wt.h)("hiddenPlayerNames"), {
        rules: Lt
      } = rt.state, Dt = (0, Yt.g)(), dt = tt => {
        const rt = Dt.get(tt.key);
        return void 0 === rt ? tt.value : rt
      }, nt = Dr(Lt, dt), [Ut] = (0, kt.useState)((() => dr(nt).map((tt => tt.key)))), Mt = Bt === 1 / 0 ? null : new Set(Ut.slice(0, Bt)), it = tt => null === Mt || Mt.has(tt.key), {
        hold: Kt
      } = Dt, Zt = (0, kt.useCallback)(((tt, Bt) => {
        (0, St.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: tt.key
        });
        const kt = rt.send({
          type: "setRule",
          key: tt.key,
          value: Bt
        }, `rule:${tt.key}`);
        return Kt(tt.key, Bt, kt), kt
      }), [rt, Kt]), Xt = (0, kt.useCallback)(((tt, Bt, kt) => {
        (0, St.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: tt.key
        }), rt.send({
          type: "ruleAction",
          key: tt.key,
          ...void 0 === Bt ? {} : {
            arg: Bt
          },
          ...void 0 === kt ? {} : {
            op: kt
          }
        }, `rule:${tt.key}`, void 0 === kt ? Nt("lobbyManage:setJustNow") : void 0)
      }), [rt, Nt]), Qt = tt => {
        const Bt = `rule:${tt.key}`;
        return (0, mt.jsx)(gr, {
          rule: tt,
          value: dt(tt),
          status: rt.statusOf(Bt),
          pending: rt.isPending(Bt),
          hiddenNames: gt,
          Qv: Zt,
          onAction: Xt
        }, tt.key)
      };
      return (0, mt.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: nt.map((tt => {
          let {
            group: rt,
            title: Bt,
            items: St
          } = tt;
          const gt = St.filter((tt => {
            let {
              rule: rt
            } = tt;
            return it(rt)
          }));
          return 0 === gt.length ? null : (0, mt.jsxs)(kt.Fragment, {
            children: [(0, mt.jsx)(ft.f, {
              label: Nt(Bt)
            }), gt.map((tt => {
              let {
                rule: rt,
                children: Bt
              } = tt;
              return 0 === Bt.length ? Qt(rt) : (0, mt.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Qt(rt), Bt.filter(it).map(Qt)]
              }, rt.key)
            }))]
          }, rt)
        }))
      })
    }
    var nr = Bt(39160),
      Ur = Bt(39155);

    function Mr(tt) {
      let {
        sectionRef: rt,
        held: Bt,
        heading: kt,
        children: St
      } = tt;
      return (0, mt.jsxs)("section", {
        ref: rt,
        className: "ScrollSection",
        "data-pad-initial-area": Bt || void 0,
        children: [kt && (0, mt.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Bt || void 0,
          "data-pad-unavailable": Bt || void 0,
          children: (0, mt.jsx)(ft.f, {
            label: kt
          })
        }), St]
      })
    }
    var ir = Bt(44529);
    const Wr = {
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
      fr = 5,
      Kr = (0, kt.memo)((function(tt) {
        let {
          page: rt,
          manage: Bt,
          leaderboard: St,
          focusRequest: Nt,
          onFocused: gt,
          ruleRowsShown: Lt
        } = tt;
        return "leaderboard" === rt ? (0, mt.jsx)(kt.Suspense, {
          fallback: (0, mt.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, mt.jsx)(Mt.c, {})
          }),
          children: St
        }) : "joining" === rt ? (0, mt.jsx)(Et, {
          manage: Bt
        }) : "rules" === rt ? (0, mt.jsx)(xr, {
          manage: Bt,
          rowsShown: Lt
        }) : (0, mt.jsx)(ut, {
          manage: Bt,
          focusRequest: Nt,
          onFocused: gt
        })
      }));

    function Zr(tt) {
      let {
        page: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)(), kt = Wr[rt];
      return (0, mt.jsxs)(mt.Fragment, {
        children: [(0, mt.jsx)(Ut.b, {
          name: kt.icon
        }), " ", Bt(kt.title)]
      })
    }

    function Xr(tt) {
      var rt;
      const {
        t: Bt
      } = (0, xt.B)(), {
        pages: Nt,
        landing: gt
      } = tt, Lt = (0, kt.useRef)(null), Yt = (0, kt.useRef)(null), Dt = (0, kt.useRef)(null), [Ut] = (0, kt.useState)(null !== (rt = null === gt || void 0 === gt ? void 0 : gt.page) && void 0 !== rt ? rt : null), Mt = null !== Ut && Nt.includes(Ut) ? [Ut, ...Nt.filter((tt => tt !== Ut))] : Nt, [Wt] = (0, kt.useState)((() => {
        const rt = dr(Dr(tt.manage.state.rules, (tt => tt.value)));
        return Math.max(1, Math.ceil(rt.length / fr))
      })), ft = Mt.flatMap((tt => "rules" === tt ? Array(Wt).fill(tt) : [tt])), Kt = function(tt, rt) {
        const [Bt, St] = (0, kt.useState)(tt), Nt = Bt >= rt;
        return Nt && Bt !== 1 / 0 && St(1 / 0), (0, kt.useLayoutEffect)((() => {
          if (Nt) return;
          let tt = !0;
          return (0, it.g)().then((() => {
            tt && St((tt => tt + 1))
          })), () => {
            tt = !1
          }
        }), [Bt, Nt]), Nt ? 1 / 0 : Bt
      }(1, ft.length), Zt = ft.slice(0, Kt), Xt = new Set(Zt), Qt = Kt < ft.length, wt = Qt ? Zt.filter((tt => "rules" === tt)).length * fr : 1 / 0, ht = (0, kt.useRef)(tt.focusRequest);
      ht.current = tt.focusRequest;
      const Ot = (0, ir.e)({
          pages: Nt,
          bodyRef: Lt,
          innerRef: Yt,
          tabsRef: Dt,
          mountedCount: Kt,
          lastMounted: Qt ? ft[Kt - 1] : null,
          placeFocused: tt => {
            const rt = document.activeElement,
              Bt = ht.current,
              kt = null === Bt ? null : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Bt.name)}"]`);
            return !!(rt instanceof HTMLElement && null !== kt && void 0 !== kt && kt.contains(rt)) && (rt.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        jt = tt => {
          (0, St.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: tt
          }), Ot.jumpTo(tt)
        };
      (0, kt.useLayoutEffect)((() => {
        null !== gt && Nt.includes(gt.page) && jt(gt.page)
      }), [null === gt || void 0 === gt ? void 0 : gt.seq]);
      const {
        onFocused: Pt
      } = tt, {
        placeHeld: ct
      } = Ot, bt = (0, kt.useCallback)((tt => {
        ct(), Pt(tt)
      }), [Pt]);
      return (0, mt.jsx)(Ur.b, {
        children: (0, mt.jsxs)("div", {
          ref: Lt,
          className: "LobbyManage",
          ...Ot.scrollerProps,
          children: [Nt.length > 1 && (0, mt.jsx)(nr.d, {
            tabs: Nt.map((tt => ({
              value: tt,
              icon: Wr[tt].icon,
              label: Bt(Wr[tt].title)
            }))),
            value: Ot.lit,
            ariaLabel: Bt("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: jt,
            rowRef: Dt
          }), (0, mt.jsx)(nt.c, {}), (0, mt.jsx)("div", {
            ref: Yt,
            className: dt()("ScrollSections", {
              Staging: Qt
            }),
            children: Nt.filter((tt => Xt.has(tt))).map((rt => (0, mt.jsx)(Mr, {
              sectionRef: Ot.sectionRef(rt),
              held: rt === Ot.held,
              heading: Nt.length > 1 && (0, mt.jsx)(Zr, {
                page: rt
              }),
              children: (0, mt.jsx)(Kr, {
                page: rt,
                manage: tt.manage,
                leaderboard: tt.leaderboard,
                focusRequest: tt.focusRequest,
                onFocused: bt,
                ruleRowsShown: "rules" === rt ? wt : 1 / 0
              })
            }, rt)))
          })]
        })
      })
    }

    function Qr(tt) {
      return void 0 === (null === tt || void 0 === tt ? void 0 : tt.page) ? null : {
        page: tt.page,
        seq: tt.seq
      }
    }

    function wr(tt) {
      let {
        leaderboard: rt
      } = tt;
      const Bt = (0, Yt.e)(),
        Dt = (0, Lt.i)((0, Nt.e)()),
        dt = (0, gt.l)(),
        [xt, nt] = (0, kt.useState)((() => Qr(dt))),
        [Ut, Mt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        null === dt && (0, St.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, kt.useEffect)((() => {
        null !== dt && (nt((tt => (null === tt || void 0 === tt ? void 0 : tt.seq) === dt.seq ? tt : Qr(dt))), void 0 !== dt.focusName && "players" === dt.page ? Mt({
          name: dt.focusName,
          seq: dt.seq
        }) : (0, gt.i)(dt.seq))
      }), [null === dt || void 0 === dt ? void 0 : dt.seq]), null === Bt ? null : (0, mt.jsx)(Xr, {
        pages: (0, Lt.f)(Bt.state, Dt),
        manage: Bt,
        leaderboard: rt,
        focusRequest: Ut,
        onFocused: gt.i,
        landing: xt
      })
    }
  },
  42380: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      d: () => Yt
    });
    var kt = Bt(1938),
      St = Bt(2600),
      Nt = Bt(2571);
    const gt = 1e4;
    let Lt = 0;

    function Yt(tt) {
      const rt = ++Lt;
      return new Promise((Bt => {
        const Lt = rt => {
            Yt(), clearTimeout(Dt), !1 === (null === rt || void 0 === rt ? void 0 : rt.ok) && (0, kt.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: tt.type
            }), Bt(rt)
          },
          Yt = St.c.subscribe("lobbyManage", (tt => {
            const Bt = function(tt, rt) {
              var Bt;
              return null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === rt))) && void 0 !== Bt ? Bt : null
            }(tt, rt);
            null !== Bt && Lt(Bt)
          })),
          Dt = setTimeout((() => {
            Lt(null)
          }), gt);
        Nt.gameBridge.send("lobbyManage", {
          ...tt,
          requestId: rt
        })
      }))
    }
    const Dt = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class dt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yt;
        this.onChange = tt, this.sendAction = rt, this.pending = new Map, this.statuses = new Map
      }
      send(tt, rt, Bt) {
        var kt;
        return this.statuses.delete(rt), this.pending.set(rt, (null !== (kt = this.pending.get(rt)) && void 0 !== kt ? kt : 0) + 1), this.sendAction(tt).then((tt => {
          var kt;
          const St = null !== tt && void 0 !== tt ? tt : {
              requestId: -1,
              ok: !1,
              message: Dt
            },
            Nt = (null !== (kt = this.pending.get(rt)) && void 0 !== kt ? kt : 1) - 1;
          Nt > 0 ? this.pending.set(rt, Nt) : this.pending.delete(rt);
          const gt = !St.ok || St.message.length > 0 ? St.message : null === Bt ? null : [Bt];
          return null !== gt && this.statuses.set(rt, {
            ok: St.ok,
            text: gt,
            until: Date.now() + 4e3
          }), this.onChange(), St
        }))
      }
      show(tt, rt) {
        this.statuses.set(tt, {
          ...rt,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(tt) {
        for (const [rt, Bt] of this.statuses) Bt.until <= tt && this.statuses.delete(rt)
      }
      nextDeadline() {
        let tt = null;
        for (const Bt of this.statuses.values()) {
          var rt;
          tt = Math.min(null !== (rt = tt) && void 0 !== rt ? rt : 1 / 0, Bt.until)
        }
        return tt
      }
      statusOf(tt, rt) {
        const Bt = this.statuses.get(tt);
        return !Bt || Bt.until <= rt ? null : {
          ok: Bt.ok,
          text: Bt.text
        }
      }
      isPending(tt) {
        return this.pending.has(tt)
      }
    }
  },
  42771: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      e: () => gt
    });
    var kt = Bt(155),
      St = Bt(1452);

    function Nt(tt, rt, Bt) {
      return rt.map((rt => {
        if ("string" === typeof rt) return rt;
        const kt = "str" in rt ? rt.str : rt;
        return "string" === typeof kt ? kt : "entityName" in kt ? kt.entityName : "translationKey" in kt ? tt(kt.translationKey, (0, St.n)(kt.params, Bt)) : ""
      })).join("")
    }

    function gt(tt, rt, Bt, Nt, gt) {
      return gt - Nt < 6e4 ? tt(`${Bt}JustNow`) : tt(Bt, {
        time: (0, kt.O)((0, St.m)(rt, Bt), Nt, gt)
      })
    }
  },
  42383: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => xt,
      h: () => dt,
      j: () => Dt,
      m: () => gt,
      q: () => kt,
      r: () => Nt
    });
    const kt = 2;

    function St(tt, rt, Bt) {
      const kt = tt.filter((tt => tt.name !== rt)),
        St = kt.filter((tt => "none" === tt.role)).sort(((tt, rt) => rt.at - tt.at)),
        Nt = kt.filter((tt => "none" !== tt.role)).sort(((tt, rt) => Bt.indexOf(tt.role) - Bt.indexOf(rt.role) || rt.at - tt.at));
      return [...tt.some((tt => tt.name === rt)) && null !== rt ? [rt] : [], ...[...St, ...Nt].map((tt => tt.name))]
    }

    function Nt(tt, rt) {
      const Bt = tt.banned.map((tt => tt.name)),
        kt = new Set(Bt);
      return {
        here: St(tt.here, rt, tt.roles.map((tt => tt.role))),
        away: tt.away.filter((tt => !kt.has(tt.name))).map((tt => tt.name)),
        banned: Bt
      }
    }

    function gt(tt, rt, Bt) {
      const kt = new Set([...tt.here, ...tt.away, ...tt.banned]),
        St = Nt(rt, Bt),
        gt = rt => {
          const Bt = St[rt].filter((tt => !kt.has(tt)));
          for (const tt of Bt) kt.add(tt);
          return [...tt[rt], ...Bt]
        };
      return {
        here: gt("here"),
        away: gt("away"),
        banned: gt("banned")
      }
    }

    function Lt(tt, rt) {
      const Bt = tt.here.find((tt => tt.name === rt));
      if (Bt) return {
        section: "here",
        player: Bt
      };
      const kt = tt.banned.find((tt => tt.name === rt));
      if (kt) return {
        section: "banned",
        bannedAt: kt.at
      };
      const St = tt.away.find((tt => tt.name === rt));
      return St ? {
        section: "away",
        player: St
      } : {
        section: "gone"
      }
    }
    const Yt = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Dt(tt) {
      const rt = tt.can.roles.filter((rt => "none" !== rt || "none" !== tt.role));
      return rt.some((rt => rt !== tt.role)) ? rt : []
    }

    function dt(tt, rt) {
      if ("banned" === tt.section) return {
        ...Yt,
        unban: !0
      };
      if ("gone" === tt.section) return Yt;
      const {
        player: Bt
      } = tt, kt = "here" === tt.section, St = Dt(Bt), Nt = kt && rt && null !== Bt.gamemode && Bt.can.gamemode;
      return {
        gamemode: Nt,
        roles: St,
        fixedRole: 0 !== St.length || "none" === Bt.role && !Nt ? null : Bt.role,
        kick: kt && Bt.can.kick,
        ban: Bt.can.ban,
        unban: !1
      }
    }

    function xt(tt, rt) {
      return tt.here.filter((tt => tt.name !== rt && "none" === tt.role && tt.can.kick)).length
    }
  },
  42630: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Lt
    });
    var kt = Bt(69),
      St = Bt(4414),
      Nt = Bt(42380);

    function gt() {
      const tt = (0, St.n)("lobbyManage"),
        [rt, Bt] = (0, kt.useReducer)((tt => tt + 1), 0),
        [gt] = (0, kt.useState)((() => new Nt.c(Bt)));
      return (0, kt.useEffect)((() => {
        const tt = gt.nextDeadline();
        if (null === tt) return;
        const rt = setTimeout((() => {
          gt.expire(Date.now()), Bt()
        }), Math.max(0, tt - Date.now()));
        return () => {
          clearTimeout(rt)
        }
      })), (0, kt.useMemo)((() => null === tt ? null : {
        state: tt,
        send: (tt, rt, kt) => {
          const St = gt.send(tt, rt, null !== kt && void 0 !== kt ? kt : null);
          return Bt(), St
        },
        statusOf: tt => gt.statusOf(tt, Date.now()),
        showStatus: (tt, rt) => {
          gt.show(tt, rt)
        },
        isPending: tt => gt.isPending(tt)
      }), [tt, rt, gt])
    }

    function Lt() {
      const [tt, rt] = (0, kt.useState)(new Map);
      return {
        get: rt => tt.get(rt),
        hold: (0, kt.useCallback)(((tt, Bt, kt) => {
          rt((rt => new Map(rt).set(tt, Bt))), kt.then((() => {
            rt((rt => {
              const Bt = new Map(rt);
              return Bt.delete(tt), Bt
            }))
          }))
        }), [])
      }
    }
  },
  44529: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(69);

    function St(tt) {
      let {
        pages: rt,
        bodyRef: Bt,
        innerRef: St,
        tabsRef: Nt,
        mountedCount: gt,
        lastMounted: Lt,
        placeFocused: Yt
      } = tt;
      const Dt = (0, kt.useRef)(new Map),
        [dt, xt] = (0, kt.useState)(null),
        nt = (0, kt.useRef)(dt),
        Ut = (0, kt.useRef)(0),
        [Mt, it] = (0, kt.useState)(rt[0]),
        Wt = null !== dt && void 0 !== dt ? dt : rt.includes(Mt) ? Mt : rt[0],
        ft = (0, kt.useRef)(Yt);
      ft.current = Yt;
      const Kt = tt => {
          nt.current = tt, xt(tt)
        },
        Zt = tt => {
          var rt;
          const kt = Bt.current,
            St = Dt.current.get(tt);
          void 0 !== St && (!0 !== (null === (rt = ft.current) || void 0 === rt ? void 0 : rt.call(ft, St)) && (null === St.previousElementSibling ? kt.scrollTop = 0 : St.scrollIntoView({
            block: "start"
          })), Ut.current = kt.scrollTop)
        },
        Xt = () => {
          null !== nt.current && Zt(nt.current)
        },
        Qt = () => {
          const tt = Bt.current,
            kt = tt.getBoundingClientRect().top,
            St = rt.map((tt => {
              var rt, Bt;
              return (null !== (rt = null === (Bt = Dt.current.get(tt)) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect().top) && void 0 !== rt ? rt : 1 / 0) - kt
            })),
            Nt = null === Lt && tt.scrollTop + tt.clientHeight >= tt.scrollHeight - 1;
          it(rt[function(tt, rt) {
            if (rt) return tt.length - 1;
            const Bt = tt.findLastIndex((tt => tt <= 1));
            return Math.max(0, Bt)
          }(St, Nt)])
        },
        wt = () => {
          null !== nt.current && (Kt(null), Qt())
        };
      (0, kt.useLayoutEffect)((() => {
        null === nt.current || rt.includes(nt.current) || wt()
      })), (0, kt.useLayoutEffect)((() => {
        const tt = nt.current;
        null !== tt && (null === Lt || rt.indexOf(Lt) < rt.indexOf(tt)) && Zt(tt)
      }), [gt]), (0, kt.useEffect)((() => {
        const tt = new ResizeObserver(Xt);
        return tt.observe(Bt.current), tt.observe(St.current), () => {
          tt.disconnect()
        }
      }), []);
      const ht = (0, kt.useRef)(new Map);
      return {
        lit: Wt,
        held: dt,
        jumpTo: tt => {
          Kt(tt), Zt(tt)
        },
        placeHeld: Xt,
        sectionRef: tt => {
          let rt = ht.current.get(tt);
          return void 0 === rt && (rt = rt => {
            rt ? Dt.current.set(tt, rt) : Dt.current.delete(tt)
          }, ht.current.set(tt, rt)), rt
        },
        scrollerProps: {
          onScroll: () => {
            null === nt.current ? Qt() : Math.abs(Bt.current.scrollTop - Ut.current) > 1 && wt()
          },
          onClick: tt => {
            var rt;
            null !== (rt = Nt.current) && void 0 !== rt && rt.contains(tt.target) || wt()
          },
          onFocus: tt => {
            var rt;
            const Bt = null === nt.current ? null : Dt.current.get(nt.current);
            !Bt || Bt.contains(tt.target) || null !== (rt = Nt.current) && void 0 !== rt && rt.contains(tt.target) || wt()
          }
        }
      }
    }
  },
  42538: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(2241),
      Lt = Bt(1902),
      Yt = Bt(1912),
      Dt = Bt(1815),
      dt = Bt(1338);

    function xt(tt) {
      let {
        label: rt,
        icon: Bt,
        placeholder: St,
        onSubmit: xt
      } = tt;
      const nt = (0, kt.useRef)(null),
        [Ut, Mt] = (0, kt.useState)(""),
        [it, Wt] = (0, kt.useState)("Enter"),
        [ft, Kt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        if ("Success" !== it && "Error" !== it) return;
        const tt = setTimeout((() => {
          "Success" === it && nt.current && (nt.current.value = "", Mt("")), Wt("Enter")
        }), "Success" === it ? 1e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [it]);
      const Zt = () => {
        const tt = Ut.trim();
        "" !== tt && "Enter" === it && (Wt("Loading"), xt(tt).then((tt => {
          nt.current && ("error" in tt ? null === tt.error ? Wt("Enter") : (Kt(tt.error), Wt("Error")) : Wt("Success"))
        })))
      };
      return (0, dt.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: tt => {
          tt.target === nt.current && "Escape" !== tt.key && tt.stopPropagation()
        },
        children: [(0, dt.jsxs)("div", {
          className: Nt()("AddFriendBodyOverlay", `AddFriendBodyOverlay${it}`),
          children: ["Loading" === it && (0, dt.jsx)(Yt.c, {}), "Success" === it && (0, dt.jsx)(Dt.b, {
            name: "check"
          }), "Error" === it && ft]
        }), (0, dt.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, dt.jsx)(gt.e, {
            className: "PlayerSearchInput",
            domRef: nt,
            maxLength: 32,
            placeholderText: St,
            ariaLabel: St,
            stopPropagation: !1,
            onValueChange: tt => {
              Mt(tt)
            },
            onEnter: Zt
          }), (0, dt.jsxs)(Lt.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== it || "" === Ut.trim(),
            onClick: Zt,
            children: [(0, dt.jsx)(Dt.b, {
              name: Bt
            }), " ", rt]
          })]
        })]
      })
    }
  },
  42523: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1815),
      Yt = Bt(1338);
    const Dt = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      dt = ["unlisted", "public", "whitelist", "private"];

    function xt(tt) {
      let {
        visibility: rt,
        onPick: Bt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), xt = (0, kt.useRef)([]);
      return (0, Yt.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": St("worldSocial:whoCanJoin"),
        children: dt.map(((tt, kt) => {
          const gt = tt === rt;
          return (0, Yt.jsxs)("button", {
            ref: tt => {
              xt.current[kt] = tt
            },
            type: "button",
            className: Nt()("WorldSocialTile", {
              WorldSocialTileSelected: gt
            }),
            "aria-pressed": gt,
            tabIndex: gt ? 0 : -1,
            onKeyDown: tt => {
              ((tt, rt) => {
                const Bt = "ArrowRight" === tt.key || "ArrowDown" === tt.key ? 1 : "ArrowLeft" === tt.key || "ArrowUp" === tt.key ? -1 : 0;
                var kt;
                0 !== Bt && (tt.preventDefault(), null === (kt = xt.current[(rt + Bt + dt.length) % dt.length]) || void 0 === kt || kt.focus())
              })(tt, kt)
            },
            onClick: () => {
              Bt(tt)
            },
            children: [(0, Yt.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Yt.jsx)(Lt.b, {
                name: Dt[tt]
              })
            }), (0, Yt.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Yt.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: St(`worldSocial:${tt}`)
              }), (0, Yt.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: St(`worldSocial:${tt}Description`)
              })]
            })]
          }, tt)
        }))
      })
    }
  },
  42529: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt
    });
    var kt = Bt(1452),
      St = Bt(5572),
      Nt = Bt(6920),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        kn: rt,
        children: Bt,
        ...Lt
      } = tt;
      const {
        t: Yt
      } = (0, kt.B)();
      return (0, gt.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          rt.onChange(!rt.on)
        },
        children: (0, gt.jsx)(St.d, {
          ...Lt,
          opensProfileCard: !1,
          children: (0, gt.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: tt => {
              tt.stopPropagation()
            },
            children: [Bt, (0, gt.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, gt.jsx)(Nt.e, {
                checked: rt.on,
                disabled: !1,
                ariaLabel: Yt("worldSocial:letJoin", {
                  playerName: Lt.playerSocialPreview.name
                }),
                onChange: tt => {
                  rt.onChange(tt.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42517: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Kt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(2153),
      Yt = Bt(112),
      Dt = Bt(13),
      dt = Bt(1938),
      xt = Bt(5620),
      nt = Bt(6828),
      Ut = Bt(39230),
      Mt = Bt(1902),
      it = Bt(1815),
      Wt = Bt(1540),
      ft = Bt(1338);

    function Kt(tt) {
      let {
        worldCode: rt,
        message: Bt,
        discordInvite: St,
        pending: Kt
      } = tt;
      const {
        t: Zt
      } = (0, gt.B)(), {
        isTouchScreen: Xt
      } = (0, Dt.j)(["isTouchScreen"]), [Qt] = (0, kt.useState)(Xt), wt = Yt.featureFlags.canUseInviteLinks || (0, xt.e)(), ht = (0, Ut.k)(wt && null === Bt), [Ot, jt] = (0, xt.l)(), Pt = (0, kt.useRef)(null);
      if (null !== Bt) return (0, ft.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, ft.jsx)(it.b, {
          name: "lock"
        }), (0, ft.jsx)("span", {
          children: Bt
        })]
      });
      const ct = wt ? ht : rt,
        bt = Qt && wt && (0, xt.f)(),
        mt = tt => {
          null !== ct && (0, xt.h)(ct, {
            useShareSheet: tt,
            shareText: Zt("socialBar:worldLinkShareText"),
            onOutcome: tt => {
              if ((0, dt.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== tt || wt ? tt : "code"
                }), "copied" === tt) jt();
              else if ("failed" === tt) {
                var rt;
                null === (rt = Pt.current) || void 0 === rt || rt.focus(), Lt.m.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, ft.jsxs)("div", {
        className: Nt()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: bt
        }),
        children: [!wt && (0, ft.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Zt("worldSocial:worldCode")
        }), (0, ft.jsx)(Wt.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Pt,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ct && void 0 !== ct ? ct : "",
          "aria-label": Zt(wt ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, ft.jsxs)(Mt.g, {
          className: "WorldSocialCopy",
          disabled: Kt || null === ct,
          onClick: () => {
            mt(!1)
          },
          children: [(0, ft.jsx)(it.b, {
            name: Ot ? "check" : "copy"
          }), " ", Zt(Ot ? "general:copied" : "general:copy")]
        }), St && (0, ft.jsxs)(Mt.g, {
          className: "WorldSocialCopy",
          disabled: Kt,
          onClick: nt.openDiscordInvite,
          children: [(0, ft.jsx)(it.b, {
            name: "user-plus"
          }), " ", Zt("general:invite")]
        }), bt && (0, ft.jsxs)(Mt.g, {
          className: "WorldSocialShare",
          disabled: Kt || null === ct,
          onClick: () => {
            mt(!0)
          },
          children: [(0, ft.jsx)(it.b, {
            name: "up-from-bracket"
          }), " ", Zt("worldSocial:share")]
        })]
      })
    }
  },
  42527: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      e: () => nt,
      g: () => xt
    });
    var kt = Bt(455),
      St = Bt(1452),
      Nt = Bt(2139),
      gt = Bt(5572),
      Lt = Bt(5068),
      Yt = Bt(1902),
      Dt = Bt(42529),
      dt = Bt(1338);

    function xt(tt, rt) {
      var Bt;
      return {
        isError: !1,
        name: tt,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== rt && void 0 !== rt ? rt : {},
        nameColour: null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.nameColour) && void 0 !== Bt ? Bt : kt.c,
        location: {
          status: "offline"
        }
      }
    }

    function nt(tt) {
      let {
        player: rt,
        isFriend: Bt = !1,
        status: kt,
        showLocation: Yt = void 0 === kt,
        kn: xt,
        onSendFriendRequest: nt,
        actions: Ut,
        zIndex: Mt
      } = tt;
      const {
        t: it
      } = (0, St.B)();
      let Wt = kt;
      null !== xt && void 0 !== xt && xt.on && (Wt = (0, dt.jsxs)(dt.Fragment, {
        children: [null !== kt && void 0 !== kt ? kt : (0, dt.jsx)(Lt.e, {
          socialPreview: rt
        }), (0, dt.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", it("worldSocial:canJoin")]
        })]
      }));
      const ft = {
        playerSocialPreview: rt,
        isFriend: Bt,
        hideFriendBadge: !0,
        onFriendRemoved: Bt ? tt => {
          Nt.d.removeFriendFromState(tt)
        } : void 0,
        status: Wt,
        showLocation: Yt,
        onSendFriendRequest: nt,
        zIndex: Mt
      };
      return xt ? (0, dt.jsx)(Dt.e, {
        ...ft,
        kn: xt,
        children: Ut
      }) : (0, dt.jsx)(gt.d, {
        ...ft,
        opensProfileCard: !1,
        children: Ut || void 0
      })
    }

    function Ut(tt) {
      let {
        row: rt,
        kn: Bt,
        canInvite: kt,
        pending: Nt,
        invited: gt,
        onInvite: Lt,
        zIndex: Dt
      } = tt;
      const {
        t: xt
      } = (0, St.B)(), Ut = "online" === rt.place ? Yt.g : Yt.j;
      return (0, dt.jsx)(nt, {
        player: rt.friend,
        isFriend: !0,
        status: "here" === rt.place ? xt("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kn: Bt,
        zIndex: Dt,
        actions: kt && (0, dt.jsx)(Ut, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Nt || gt,
          onClick: Lt,
          ariaLabel: `${xt("worldSocial:invite")} ${rt.friend.name}`,
          children: xt(gt ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42511: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      i: () => Yt,
      l: () => Ut
    });
    var kt = Bt(69),
      St = Bt(3063),
      Nt = Bt(2600),
      gt = Bt(1375),
      Lt = Bt(2153);

    function Yt(tt) {
      const rt = {
        lobbyName: tt,
        answer: null,
        response: St.d.getSocialSettings(tt)
      };
      return rt.response.then((tt => {
        rt.answer = tt
      })), rt
    }
    const Dt = new Map;

    function dt(tt) {
      Dt.set(tt.lobbyName, tt)
    }
    const xt = new Map;

    function nt() {
      var tt, rt;
      return null !== (tt = null === (rt = gt.userContextManager.peekCurrentUserContextOwner()) || void 0 === rt ? void 0 : rt.whamm) && void 0 !== tt ? tt : null
    }

    function Ut(tt) {
      const [rt] = (0, kt.useState)((() => function(tt) {
        var rt;
        const Bt = null !== (rt = Dt.get(tt)) && void 0 !== rt ? rt : null;
        return null !== Bt && void 0 !== Bt && Bt.answer && "error" in Bt.answer ? null : Bt
      }(tt))), [Bt] = (0, kt.useState)((() => function(tt, rt) {
        if (null !== rt && void 0 !== rt && rt.answer && "settings" in rt.answer) return {
          settings: rt.answer.settings,
          cached: !1
        };
        const Bt = function(tt) {
          var rt;
          if (!tt) return null;
          const Bt = "owner" === tt.you.role || "coOwner" === tt.you.role;
          return {
            visibility: tt.visibility,
            canManage: Bt,
            whitelist: Bt ? [...null !== (rt = tt.whitelist) && void 0 !== rt ? rt : []] : []
          }
        }(Nt.c.get("lobbyManage"));
        if (Bt) return {
          settings: Bt,
          cached: !1
        };
        const kt = xt.get(tt),
          St = nt(),
          gt = kt && null !== St && kt.account === St && !kt.settings.canManage ? kt.settings : null;
        return {
          settings: gt,
          cached: null !== gt
        }
      }(tt, rt))), [gt, Yt] = (0, kt.useState)(Bt.settings), [dt, Ut] = (0, kt.useState)(null === Bt.settings || Bt.cached), [Mt, it] = (0, kt.useState)(!0), Wt = (0, kt.useRef)(gt);
      Wt.current = gt;
      const ft = (0, kt.useRef)(Bt.cached),
        Kt = (0, kt.useRef)(0),
        Zt = (0, kt.useRef)(0),
        Xt = (0, kt.useRef)(!1),
        Qt = (0, kt.useRef)(!0),
        wt = (0, kt.useCallback)(((rt, Bt) => {
          ft.current = !1, null !== Bt && Bt === nt() && xt.set(tt, {
            account: Bt,
            settings: rt
          })
        }), [tt]),
        ht = (0, kt.useCallback)((async rt => {
          const Bt = ++Kt.current,
            kt = nt(),
            Nt = await (null !== rt && void 0 !== rt ? rt : St.d.getSocialSettings(tt));
          Qt.current && Bt === Kt.current && (it(!1), Ut(!1), "error" in Nt ? ft.current && (ft.current = !1, xt.delete(tt), Wt.current = null, Yt(null)) : (wt(Nt.settings, kt), Yt(Nt.settings)))
        }), [tt, wt]),
        Ot = (0, kt.useCallback)((() => {
          it(!0), ht()
        }), [ht]),
        jt = (0, kt.useCallback)((() => {
          Zt.current > 0 ? Xt.current = !0 : ht()
        }), [ht]);
      (0, kt.useEffect)((() => (Qt.current = !0, Dt.delete(tt), it(!0), ht(null === rt || void 0 === rt ? void 0 : rt.response), () => {
        Qt.current = !1
      })), [ht, tt, rt]);
      const Pt = tt => {
        Kt.current++, ft.current = !1, it(!1), Ut(!1), Wt.current = tt, Yt(tt)
      };
      return {
        settings: gt,
        unconfirmed: dt,
        loading: Mt,
        retry: Ot,
        refresh: jt,
        change: async function(rt, Bt) {
          let {
            quiet: kt = !1,
            onAnswer: Nt
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gt = Wt.current;
          if (null === gt) return !1;
          const Yt = nt();
          Pt(Bt(gt)), Zt.current > 0 && (Xt.current = !0), Zt.current++;
          const Dt = await St.d.setSocialSettings(tt, rt);
          Zt.current--;
          const dt = !("error" in Dt);
          if (!Qt.current) return dt;
          if (null === Nt || void 0 === Nt || Nt(Dt), kt);
          else if ("error" in Dt) Lt.m.showMessage({
            translationKey: Dt.error
          });
          else
            for (const tt of Dt.notFound) Lt.m.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: tt
              }
            });
          if (Zt.current > 0) return dt;
          const xt = Xt.current;
          return Xt.current = !1, !xt && "settings" in Dt ? (wt(Dt.settings, Yt), Pt(Dt.settings)) : (xt || Pt(gt), ht()), dt
        }
      }
    }
  },
  42514: (tt, rt, Bt) => {
    function kt(tt, rt) {
      const Bt = rt.toLowerCase();
      for (const kt of tt)
        if (kt.toLowerCase() === Bt) return !0;
      return !1
    }

    function St(tt, rt, Bt) {
      const St = [],
        Nt = [],
        gt = [];
      for (const Lt of tt) !Lt.isError && Lt.name && ("inGame" === Lt.location.status && Lt.location.inLobbyName === rt || kt(Bt, Lt.name) ? Nt.push({
        friend: Lt,
        place: "here"
      }) : "offline" === Lt.location.status ? gt.push({
        friend: Lt,
        place: "offline"
      }) : St.push({
        friend: Lt,
        place: "online"
      }));
      return [...St, ...Nt, ...gt]
    }

    function Nt(tt, rt, Bt) {
      const St = [],
        Nt = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
      for (const gt of [...Nt, ...rt]) kt(St, gt) || kt(Bt, gt) || St.push(gt);
      return St
    }

    function gt(tt, rt) {
      return null === tt || void 0 === tt || !tt.canManage || kt(tt.whitelist, rt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
    }

    function Lt(tt) {
      if (null === tt) return !0;
      const {
        visibility: rt
      } = tt;
      return "public" === rt || "unlisted" === rt || "whitelist" === rt && tt.canManage
    }

    function Yt(tt, rt, Bt) {
      if (Bt) {
        const Bt = rt.filter((rt => !kt(tt.whitelist, rt)));
        return {
          ...tt,
          whitelist: [...tt.whitelist, ...Bt]
        }
      }
      return {
        ...tt,
        whitelist: tt.whitelist.filter((tt => !kt(rt, tt)))
      }
    }

    function Dt(tt, rt) {
      const Bt = [];
      for (let kt = 0; kt < tt.length; kt += rt) Bt.push(tt.slice(kt, kt + rt));
      return Bt
    }
    Bt.d(rt, {
      b: () => Lt,
      f: () => Nt,
      j: () => St,
      m: () => kt,
      n: () => Dt,
      q: () => gt,
      t: () => Yt
    })
  },
  42775: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(4414);

    function Nt() {
      const tt = (0, St.n)("lobbyLeaderboardInfo");
      return (0, kt.useMemo)((() => function(tt) {
        if (null === tt) return null;
        const rt = Object.entries(tt),
          Bt = rt.filter((tt => {
            let [, rt] = tt;
            return void 0 !== rt
          }));
        if (Bt.length === rt.length) return tt;
        const kt = Object.fromEntries(Bt),
          St = Object.keys(tt).filter((tt => !Object.hasOwn(kt, tt)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${St.join(", ")}`), kt
      }(tt)), [tt])
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);