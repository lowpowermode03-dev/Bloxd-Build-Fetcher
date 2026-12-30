export const id = 153;
export const ids = [150, 153];
export const modules = {
  45116: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      LobbyManageView: () => Nd
    });
    var sw = xw(66),
      Kw = xw(2073),
      ow = xw(43196),
      vw = xw(5014),
      Ow = xw(5020),
      Ww = xw(43042),
      Sw = xw(1412),
      Cw = xw.n(Sw),
      Hw = xw(1567),
      bw = xw(39945),
      mw = xw(1943),
      Dw = xw(2059),
      Yw = xw(1195);
    var tw = xw(2877),
      Mw = xw(4019),
      nw = xw(2053),
      Vw = xw(42844),
      Iw = xw(4008),
      Nw = xw(3957),
      Pw = xw(2875),
      yw = xw(42952),
      Ew = xw(2314),
      fw = xw(5981),
      Jw = xw(43189),
      pw = xw(2797),
      Tw = xw(2456),
      Uw = xw(1446);

    function iw(ww) {
      let {
        status: dw
      } = ww;
      return (0, Uw.jsx)("span", {
        className: Cw()("LobbyManageStatus", {
          LobbyManageStatusRefused: !dw.ok
        }),
        children: (0, Uw.jsx)(pw.c, {
          text: dw.text
        })
      })
    }

    function aw(ww) {
      let {
        names: dw,
        cap: xw,
        filterFrom: Kw,
        moreLabel: ow,
        reveal: vw = null,
        renderRow: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Hw.I)(), [Sw, Cw] = (0, sw.useState)(!1), [bw, Dw] = (0, sw.useState)(""), Yw = Sw || null !== vw && dw.indexOf(vw) >= xw, tw = (Yw || dw.length <= xw) && null !== Kw && dw.length > Kw, nw = bw.trim().toLowerCase();
      let Vw = Yw ? dw : dw.slice(0, xw);
      return tw && "" !== nw && (Vw = Vw.filter((ww => ww.toLowerCase().includes(nw)))), (0, Uw.jsxs)(Uw.Fragment, {
        children: [tw && (0, Uw.jsx)(Tw.b, {
          className: "LobbyManageFilter",
          placeholderText: Ww("lobbyManage:findName"),
          ariaLabel: Ww("lobbyManage:findName"),
          onValueChange: ww => {
            Dw(ww)
          }
        }), Vw.length > 0 && (0, Uw.jsx)("div", {
          className: "PlayerRows",
          children: Vw.map(((ww, dw) => Ow(ww, Vw.length - dw)))
        }), !Yw && dw.length > xw && (0, Uw.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Uw.jsx)(Mw.d, {
            label: (0, Uw.jsxs)(Uw.Fragment, {
              children: [ow, " ", (0, Uw.jsx)(mw.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Cw(!0)
            }
          })
        })]
      })
    }

    function Aw(ww) {
      let {
        value: dw,
        placeholder: xw,
        ariaLabel: Kw,
        maxLength: ow,
        wide: vw = !1,
        onSave: Ow
      } = ww;
      const Ww = (0, sw.useRef)(null),
        [Sw, Hw] = (0, sw.useState)(0),
        bw = (0, sw.useRef)(!0),
        mw = (0, sw.useRef)(null),
        Dw = (0, sw.useRef)({
          value: dw,
          onSave: Ow
        });
      Dw.current = {
        value: dw,
        onSave: Ow
      };
      const Yw = () => {
        const ww = mw.current;
        mw.current = null, null !== ww && ww !== Dw.current.value && Dw.current.onSave(ww).then((() => {
          bw.current && Hw((ww => ww + 1))
        }))
      };
      return (0, sw.useEffect)((() => {
        null === mw.current && Ww.current && (Ww.current.value = dw)
      }), [dw, Sw]), (0, sw.useEffect)((() => () => {
        bw.current = !1, Yw()
      }), []), (0, Uw.jsx)("div", {
        className: Cw()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: vw
        }),
        onBlur: Yw,
        children: (0, Uw.jsx)(Tw.b, {
          domRef: Ww,
          defaultValue: dw,
          placeholderText: xw,
          ariaLabel: Kw,
          maxLength: ow,
          onValueChange: ww => {
            mw.current = ww
          },
          onEnter: Yw
        })
      })
    }
    const jw = ["mod", "coOwner"],
      hw = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function qw(ww) {
      var dw, xw, ow, vw;
      let {
        name: Ow,
        place: Sw,
        openedIn: Cw,
        isYou: bw,
        manage: Dw,
        hiddenNames: Yw,
        zIndex: tw
      } = ww;
      const {
        t: Mw,
        selectedLanguage: pw
      } = (0, Hw.I)(), [Tw, aw] = (0, sw.useState)(null), {
        state: Aw
      } = Dw, qw = `player:${Ow}`, uw = (0, Vw.l)(Sw, null !== Aw.gamemodes), rw = Dw.statusOf(qw), lw = Dw.isPending(qw), kw = (0, Ww.d)(), Qw = Date.now(), Rw = ww => {
        var dw, xw;
        return null !== (dw = null === (xw = (ww => Aw.roles.find((dw => dw.role === ww)))(ww)) || void 0 === xw ? void 0 : xw.label) && void 0 !== dw ? dw : ww
      }, zw = ww => {
        const dw = hw[ww];
        return void 0 === dw ? void 0 : Mw(dw)
      }, ew = "here" === Sw.section || "away" === Sw.section ? Sw.player : null, Gw = null !== (dw = kw.get("role")) && void 0 !== dw ? dw : null === ew || void 0 === ew ? void 0 : ew.role, Fw = "here" === Sw.section ? Sw.player.id : null, Zw = (0, Pw.e)(Ow), Xw = null === Fw ? null !== (xw = (0, Nw.d)(Ow)) && void 0 !== xw ? xw : (0, yw.e)(Ow, null) : (0, Nw.k)(Fw, Ow).playerSocialPreview, Bw = function() {
        Dw.send(...arguments)
      }, Lw = (ww, dw) => {
        kw.hold("role", ww, Dw.send({
          type: "setRole",
          name: Ow,
          role: ww
        }, qw, dw))
      };
      let gw = null;
      if ("ban" === (null === Tw || void 0 === Tw ? void 0 : Tw.kind)) gw = Mw("lobbyManageEntry:banConfirm", {
        playerName: Ow
      });
      else if ("role" === (null === Tw || void 0 === Tw ? void 0 : Tw.kind)) {
        var wd;
        gw = `${Mw("lobbyManage:roleConfirm",{playerName:Ow,role:Rw(Tw.role)})} ${null!==(wd=zw(Tw.role))&&void 0!==wd?wd:""}`
      } else if (rw) gw = (0, Uw.jsx)(iw, {
        status: rw
      });
      else if (bw) gw = Mw("lobbyManage:you");
      else if ("here" === Sw.section) "none" === Sw.player.role && Qw - Sw.player.at < 6e5 && (gw = (0, Jw.e)(Mw, pw.code, "lobbyManage:joinedAgo", Sw.player.at, Qw));
      else if ("away" === Sw.section) {
        if (Sw.player.at > 0) {
          const ww = "kicked" === Sw.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          gw = (0, Jw.e)(Mw, pw.code, ww, Sw.player.at, Qw)
        }
      } else "banned" === Sw.section ? null !== Sw.bannedAt && (gw = (0, Jw.e)(Mw, pw.code, "lobbyManage:bannedAgo", Sw.bannedAt, Qw)) : "banned" === Cw && (gw = Mw("lobbyManageEntry:unbanned"));
      return (0, Uw.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Ow,
        children: (0, Uw.jsxs)(Iw.h, {
          playerSocialPreview: Xw,
          isFriend: Zw,
          onFriendRemoved: ww => {
            Ew.c.removeFriendFromState(ww)
          },
          status: gw,
          opensProfileCard: !bw && (0, Nw.l)(!0, Ow, Yw),
          zIndex: tw,
          children: [null !== Tw && (0, Uw.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Tw.kind && (0, Uw.jsxs)(nw.P, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                aw(null), Bw({
                  type: "ban",
                  name: Ow
                }, qw)
              },
              children: [(0, Uw.jsx)(mw.b, {
                name: "gavel"
              }), (0, Uw.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Mw("lobbyManageEntry:ban")
              })]
            }), "role" === Tw.kind && (0, Uw.jsx)(nw.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Tw.role
              },
              onClick: () => {
                aw(null), Lw(Tw.role)
              },
              children: Mw("lobbyManage:makeRole", {
                role: Rw(Tw.role)
              })
            }), (0, Uw.jsx)(nw.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                aw(null)
              },
              children: Mw("general:cancel")
            })]
          }), null === Tw && (0, Uw.jsxs)(Uw.Fragment, {
            children: [(0, Uw.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [uw.gamemode && null !== ew && (0, Uw.jsx)(fw.c, {
                options: (null !== (ow = Aw.gamemodes) && void 0 !== ow ? ow : []).map((ww => ({
                  value: ww.value,
                  label: (0, Jw.d)(Mw, ww.label, Yw)
                }))),
                value: null !== (vw = kw.get("gamemode")) && void 0 !== vw ? vw : ew.gamemode,
                disabled: lw,
                revealOnOpen: !0,
                onChange: ww => {
                  (0, Kw.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ww.value
                  }), kw.hold("gamemode", ww.value, Dw.send({
                    type: "setGamemode",
                    name: Ow,
                    gamemode: ww.value
                  }, qw))
                }
              }), uw.roles.length > 0 && null !== ew && (0, Uw.jsx)(fw.c, {
                options: [...Aw.roles].reverse().filter((ww => uw.roles.includes(ww.role))).map((ww => ({
                  value: ww.role,
                  label: ww.label
                }))),
                value: "none" === Gw ? void 0 : Gw,
                placeholder: Mw("lobbyManageEntry:giveRole"),
                disabled: lw,
                revealOnOpen: !0,
                onChange: ww => {
                  var dw;
                  (dw = ww.value) !== (null === ew || void 0 === ew ? void 0 : ew.role) && (jw.includes(dw) ? aw({
                    kind: "role",
                    role: dw
                  }) : ((0, Kw.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: dw
                  }), Lw(dw, zw(dw))))
                }
              }), null !== uw.fixedRole && (0, Uw.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Rw(uw.fixedRole)
              })]
            }), (0, Uw.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [uw.kick && (0, Uw.jsxs)(nw.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Mw("lobbyManageEntry:kick")} ${Ow}`,
                disabled: lw,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Bw({
                    type: "kick",
                    name: Ow
                  }, qw)
                },
                children: [(0, Uw.jsx)(mw.b, {
                  name: "person-falling-burst"
                }), (0, Uw.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Mw("lobbyManageEntry:kick")
                })]
              }), uw.ban && (0, Uw.jsxs)(nw.S, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Mw("lobbyManageEntry:ban")} ${Ow}`,
                disabled: lw,
                padDestructive: !0,
                onClick: () => {
                  aw({
                    kind: "ban"
                  })
                },
                children: [(0, Uw.jsx)(mw.b, {
                  name: "gavel"
                }), (0, Uw.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Mw("lobbyManageEntry:ban")
                })]
              }), uw.unban && (0, Uw.jsxs)(nw.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Mw("lobbyManageEntry:unban")} ${Ow}`,
                disabled: lw,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Bw({
                    type: "unban",
                    name: Ow
                  }, qw)
                },
                children: [(0, Uw.jsx)(mw.b, {
                  name: "user-unlock"
                }), (0, Uw.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Mw("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var uw = xw(4031);

    function rw(ww) {
      var dw, xw, Kw, ow;
      let {
        manage: vw,
        focusRequest: Ow,
        onFocused: Ww
      } = ww;
      const {
        t: Sw
      } = (0, Hw.I)(), Cw = (0, tw.k)("players"), bw = (0, tw.k)("hiddenPlayerNames"), Dw = (0, sw.useRef)(null), {
        state: Yw
      } = vw, Iw = null === Cw.localId ? null : null !== (dw = null === (xw = Cw.byId[Cw.localId]) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : null, [Nw] = (0, sw.useState)((() => (0, Vw.u)(Yw, Iw))), Pw = (0, Vw.p)(Nw, Yw, Iw), [yw, Ew] = (0, sw.useState)(!1), fw = (0, Vw.h)(Yw, Iw), Jw = vw.statusOf("kickAll");
      (0, sw.useEffect)((() => {
        var ww, dw;
        if (null === Ow) return;
        const xw = null === (ww = Dw.current) || void 0 === ww ? void 0 : ww.querySelector(`[data-lobby-manage-row="${CSS.escape(Ow.name)}"]`);
        null === xw || void 0 === xw || xw.scrollIntoView({
          block: "center"
        }), null === xw || void 0 === xw || null === (dw = xw.querySelector(".ProfilePreview")) || void 0 === dw || dw.focus({
          preventScroll: !0
        }), Ww(Ow.seq)
      }), [null === Ow || void 0 === Ow ? void 0 : Ow.seq]);
      const pw = ww => (dw, xw) => (0, Uw.jsx)(qw, {
        name: dw,
        place: (0, Vw.d)(Yw, dw),
        openedIn: ww,
        isYou: dw === Iw,
        manage: vw,
        hiddenNames: bw,
        zIndex: xw
      }, dw);
      return (0, Uw.jsxs)("div", {
        ref: Dw,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Pw.here.length > 0 && (0, Uw.jsxs)(uw.b, {
          className: "LobbyManageBox",
          children: [(0, Uw.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Uw.jsx)(Mw.d, {
              label: Sw("lobbyManage:here"),
              meta: Yw.here.length
            }), fw >= Vw.r && !yw && (0, Uw.jsxs)(nw.S, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: vw.isPending("kickAll"),
              onClick: () => {
                Ew(!0)
              },
              children: [(0, Uw.jsx)(mw.b, {
                name: "person-falling-burst"
              }), " ", Sw("lobbyManage:kickAll")]
            })]
          }), yw && fw >= Vw.r && (0, Uw.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Uw.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Sw("lobbyManage:kickAllConfirm", {
                count: fw
              })
            }), (0, Uw.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Uw.jsx)(nw.P, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Ew(!1), vw.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Sw("lobbyManage:kickAll")
              }), (0, Uw.jsx)(nw.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Ew(!1)
                },
                children: Sw("general:cancel")
              })]
            })]
          }), Jw && (0, Uw.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Uw.jsx)(iw, {
              status: Jw
            })
          }), (0, Uw.jsx)(aw, {
            names: Pw.here,
            cap: Pw.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: pw("here")
          })]
        }), Pw.away.length > 0 && (0, Uw.jsxs)(uw.b, {
          className: "LobbyManageBox",
          children: [(0, Uw.jsx)(Mw.d, {
            label: Sw("lobbyManage:notHere"),
            meta: Pw.away.length
          }), (0, Uw.jsx)(aw, {
            names: Pw.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Sw("lobbyManage:allCount", {
              count: Pw.away.length
            }),
            reveal: null !== (Kw = null === Ow || void 0 === Ow ? void 0 : Ow.name) && void 0 !== Kw ? Kw : null,
            renderRow: pw("away")
          })]
        }), Pw.banned.length > 0 && (0, Uw.jsxs)(uw.b, {
          className: "LobbyManageBox",
          children: [(0, Uw.jsx)(Mw.d, {
            label: Sw("lobbyManage:banned"),
            meta: Pw.banned.length
          }), (0, Uw.jsx)(aw, {
            names: Pw.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Sw("lobbyManage:allCount", {
              count: Pw.banned.length
            }),
            reveal: null !== (ow = null === Ow || void 0 === Ow ? void 0 : Ow.name) && void 0 !== ow ? ow : null,
            renderRow: pw("banned")
          })]
        })]
      })
    }
    var lw = xw(8669),
      kw = xw(42940),
      Qw = xw(42948),
      Rw = xw(42946),
      zw = xw(42942),
      ew = xw(3281),
      Gw = xw(42955),
      Fw = xw(42964);

    function Zw(ww) {
      const dw = new Set;
      for (const xw of ww) dw.add(xw.toLowerCase());
      return dw
    }

    function Xw(ww) {
      var dw, xw;
      let {
        state: Kw,
        lobbyName: ow,
        listed: vw,
        isListed: Ow,
        vI: Ww,
        gJ: Sw,
        statusOf: Cw
      } = ww;
      const {
        t: bw,
        selectedLanguage: mw
      } = (0, Hw.I)(), Dw = (0, Ew.i)(), Yw = (0, tw.k)("players"), nw = null === Yw.localId ? null : null !== (dw = null === (xw = Yw.byId[Yw.localId]) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : null, Vw = (0, sw.useMemo)((() => (0, zw.i)(Dw.friends, ow, Kw.here.map((ww => ww.name)))), [Dw.friends, ow, Kw.here]), Iw = new Map(Vw.map((ww => [ww.friend.name.toLowerCase(), ww]))), Pw = function(ww) {
        let {
          refused: dw,
          listed: xw,
          here: sw,
          friends: Kw,
          excluded: ow
        } = ww;
        const vw = Zw(ow),
          Ow = ww => ww.filter((ww => {
            const dw = ww.toLowerCase();
            return !vw.has(dw) && (vw.add(dw), !0)
          }));
        return {
          added: [],
          refused: Ow(dw),
          listed: Ow(xw),
          suggested: Ow([...sw, ...Kw])
        }
      }({
        refused: Kw.refused.map((ww => ww.name)),
        listed: vw,
        here: Kw.here.map((ww => ww.name)),
        friends: Vw.flatMap((ww => "here" === ww.place ? [] : [ww.friend.name])),
        excluded: [...null === nw ? [] : [nw], ...[...Kw.here, ...Kw.away].flatMap((ww => "none" === ww.role || (0, zw.l)(vw, ww.name) ? [] : [ww.name]))]
      }), [fw] = (0, sw.useState)(Pw), [pw, Tw] = (0, sw.useState)([]), Aw = function(ww, dw, xw) {
        const sw = Zw(xw),
          Kw = Zw([...xw, ...ww.refused, ...ww.listed, ...ww.suggested]),
          ow = xw => [...ww[xw].filter((ww => !sw.has(ww.toLowerCase()))), ...dw[xw].filter((ww => {
            const dw = ww.toLowerCase();
            return !Kw.has(dw) && (Kw.add(dw), !0)
          }))];
        return {
          added: [...xw],
          refused: ow("refused"),
          listed: ow("listed"),
          suggested: ow("suggested")
        }
      }(fw, Pw, pw), jw = (ww, dw) => {
        var xw, sw;
        const ow = ww.toLowerCase(),
          vw = Iw.get(ow),
          Sw = Kw.here.find((ww => ww.name.toLowerCase() === ow)),
          Hw = Kw.refused.find((ww => ww.name.toLowerCase() === ow)),
          Dw = null !== (xw = null === Cw || void 0 === Cw ? void 0 : Cw(ww)) && void 0 !== xw ? xw : null;
        let Yw = null;
        Dw ? Yw = (0, Uw.jsx)(iw, {
          status: Dw
        }) : Hw ? Yw = (0, Jw.e)(bw, mw.code, "lobbyManage:triedToJoinAgo", Hw.at, Date.now()) : vw && Sw ? Yw = bw("lobbyManage:friendHere") : vw ? Yw = "online" === vw.place ? bw("lobbyManage:friendOnline") : bw("lobbyManage:friend") : Sw && (Yw = bw("lobbyManage:hereStatus"));
        let tw = null !== (sw = null === vw || void 0 === vw ? void 0 : vw.friend) && void 0 !== sw ? sw : (0, yw.e)(ww, null);
        return !vw && null !== Sw && void 0 !== Sw && Sw.id && (tw = (0, Nw.k)(Sw.id, Sw.name).playerSocialPreview), (0, Uw.jsx)(Gw.d, {
          playerSocialPreview: tw,
          isFriend: void 0 !== vw,
          hideFriendBadge: !0,
          status: Yw,
          zIndex: dw,
          rb: {
            on: Ow(ww),
            onChange: dw => {
              Ww(ww, dw)
            }
          }
        }, ow)
      }, hw = [...Aw.added, ...Aw.refused];
      return (0, Uw.jsxs)(uw.b, {
        className: "LobbyManageBox",
        children: [(0, Uw.jsx)(Mw.d, {
          label: bw("worldSocial:whitelist"),
          meta: vw.length
        }), (0, Uw.jsx)(Fw.b, {
          label: bw("lobbyManage:add"),
          icon: "user-check",
          placeholder: bw("socialBar:enterPlayerName"),
          onSubmit: async ww => {
            const dw = await Sw(ww);
            return dw.ok && Tw((dw => [ww, ...dw])), dw
          }
        }), hw.length > 0 && (0, Uw.jsx)("div", {
          className: "PlayerRows",
          children: hw.map(((ww, dw) => jw(ww, hw.length - dw)))
        }), (0, Uw.jsx)(aw, {
          names: Aw.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: bw("lobbyManage:allOnWhitelist", {
            count: Aw.listed.length
          }),
          renderRow: jw
        }), (0, Uw.jsx)(aw, {
          names: Aw.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: bw("lobbyManage:allCount", {
            count: Aw.suggested.length
          }),
          renderRow: jw
        })]
      })
    }

    function Bw(ww) {
      let {
        manage: dw,
        listing: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), ow = (ww, xw) => ((0, Kw.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ww
      }), dw.send({
        type: "setListing",
        field: ww,
        value: xw
      }, `listing:${ww}`)), vw = ww => {
        const xw = dw.statusOf(`listing:${ww}`);
        return xw && !xw.ok && (0, Uw.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Uw.jsx)(iw, {
            status: xw
          })
        })
      };
      return (0, Uw.jsxs)(uw.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Uw.jsx)(Mw.d, {
          label: sw("lobbyManage:inWorldsList")
        }), (0, Uw.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Uw.jsx)("div", {
            className: "SliderText",
            children: sw("lobbyManage:description")
          }), (0, Uw.jsx)(Aw, {
            value: xw.description,
            ariaLabel: sw("lobbyManage:description"),
            wide: !0,
            onSave: ww => ow("description", ww)
          })]
        }), vw("description"), (0, Uw.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Uw.jsx)("div", {
            className: "SliderText",
            children: sw("lobbyManage:emojis")
          }), (0, Uw.jsx)(Aw, {
            value: xw.emojis,
            ariaLabel: sw("lobbyManage:emojis"),
            onSave: ww => ow("emojis", ww)
          })]
        }), vw("emojis"), (0, Uw.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Uw.jsx)("div", {
            className: "SliderText",
            children: sw("lobbyManage:colour")
          }), (0, Uw.jsx)(Lw, {
            value: xw.colour,
            ariaLabel: sw("lobbyManage:colour"),
            onSave: ww => {
              ow("colour", ww)
            }
          })]
        }), vw("colour")]
      })
    }

    function Lw(ww) {
      let {
        value: dw,
        ariaLabel: xw,
        onSave: Kw
      } = ww;
      const ow = (0, sw.useRef)(null),
        vw = (0, sw.useRef)({
          value: dw,
          onSave: Kw
        });
      vw.current = {
        value: dw,
        onSave: Kw
      };
      const Ow = (0, sw.useRef)(null),
        Ww = (0, sw.useRef)(!1),
        Sw = ww => {
          Ww.current && ww.value !== vw.current.value && ww.value !== Ow.current && (Ow.current = ww.value, vw.current.onSave(ww.value))
        };
      return (0, sw.useEffect)((() => {
        ow.current && document.activeElement !== ow.current && (ow.current.value = dw)
      }), [dw]), (0, sw.useEffect)((() => {
        const ww = ow.current,
          dw = () => {
            Sw(ww)
          };
        return ww.addEventListener("change", dw), () => {
          ww.removeEventListener("change", dw), Sw(ww)
        }
      }), []), (0, Uw.jsx)("input", {
        ref: ow,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: dw,
        "aria-label": xw,
        onInput: () => {
          Ww.current = !0
        },
        onBlur: ww => {
          Sw(ww.currentTarget)
        }
      })
    }

    function gw(ww) {
      let {
        manage: dw
      } = ww;
      const {
        lobbyName: xw,
        shownLobbyName: sw
      } = (0, tw.k)("connectedGame");
      return dw.state.you.canSetVisibility && null !== xw ? (0, Uw.jsx)(dd, {
        manage: dw,
        lobbyName: xw,
        worldCode: null !== sw && void 0 !== sw ? sw : xw
      }, xw) : (0, Uw.jsx)(xd, {
        manage: dw,
        lobbyName: null !== xw && void 0 !== xw ? xw : ""
      })
    }

    function wd(ww) {
      return ww.map((ww => ww.toLowerCase())).sort().join(",")
    }

    function dd(ww) {
      var dw;
      let {
        manage: xw,
        lobbyName: ow,
        worldCode: vw
      } = ww;
      const {
        t: Ow
      } = (0, Hw.I)(), {
        settings: Ww,
        loading: Sw,
        change: Cw,
        retry: bw,
        refresh: mw
      } = (0, kw.j)(ow), Yw = (0, Ew.i)(), {
        state: tw
      } = xw, Vw = (0, sw.useRef)(Ww);
      Vw.current = Ww;
      const Iw = wd(null !== (dw = tw.whitelist) && void 0 !== dw ? dw : []),
        Nw = null !== tw.whitelist;
      (0, sw.useEffect)((() => {
        const ww = Vw.current;
        null !== ww && (ww.visibility !== tw.visibility || Nw && wd(ww.whitelist) !== Iw) && mw()
      }), [tw.visibility, Iw, Nw, mw]);
      const Pw = async (ww, dw) => {
        let xw = null;
        return await Cw(ww, dw, {
          quiet: !0,
          onAnswer: ww => {
            xw = ww
          }
        }), xw
      }, yw = (ww, dw) => {
        null !== dw && "error" in dw && xw.showStatus(ww, {
          ok: !1,
          text: [Ow(dw.error)]
        })
      }, fw = async ww => {
        if (null === Ww || ww === Ww.visibility) return;
        (0, Kw.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ww
        });
        const dw = "whitelist" === ww ? (0, zw.f)((0, zw.i)(Yw.friends, ow, tw.here.map((ww => ww.name))), ew.f.getRecentlyInvited(ow), Ww.whitelist) : [],
          xw = await Pw({
            setVisibility: ww
          }, (dw => ({
            ...dw,
            visibility: ww
          })));
        yw("mode", xw), null === xw || "error" in xw || await (async ww => {
          for (const dw of (0, zw.n)(ww, lw.B))
            if (!await Cw({
                whitelistAdd: dw
              }, (ww => (0, zw.r)(ww, dw, !0)))) return !1;
          return !0
        })(dw)
      }, Jw = (0, sw.useMemo)((() => {
        var ww;
        if (null === Ww) return [];
        const dw = null !== (ww = tw.whitelist) && void 0 !== ww ? ww : [];
        return [...dw.filter((ww => (0, zw.l)(Ww.whitelist, ww))), ...Ww.whitelist.filter((ww => !(0, zw.l)(dw, ww)))]
      }), [Ww, tw.whitelist]), pw = xw.statusOf("mode");
      return (0, Uw.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Uw.jsxs)(uw.b, {
          className: "LobbyManageBox",
          children: [(0, Uw.jsx)(Mw.d, {
            label: Ow("worldSocial:whoCanJoin")
          }), null === Ww && Sw && (0, Uw.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Uw.jsx)(Dw.b, {})
          }), null === Ww && !Sw && (0, Uw.jsx)(nw.h, {
            className: "SmallTextLight",
            onClick: bw,
            children: Ow("worldSocial:loadFailed")
          }), null !== Ww && (0, Uw.jsx)(Qw.e, {
            visibility: Ww.visibility,
            onPick: ww => {
              fw(ww)
            }
          }), pw && (0, Uw.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Uw.jsx)(iw, {
              status: pw
            })
          }), null !== Ww && "private" !== Ww.visibility && (0, Uw.jsx)(Rw.c, {
            worldCode: vw,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Ww || void 0 === Ww ? void 0 : Ww.visibility) && (0, Uw.jsx)(Xw, {
          state: tw,
          lobbyName: ow,
          listed: Jw,
          isListed: ww => (0, zw.l)(Ww.whitelist, ww),
          vI: (ww, dw) => {
            (0, Kw.reportAnalyticsClick)(dw ? {
              id: "lobby_manage.whitelist_add",
              value: "rb"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Pw(dw ? {
              whitelistAdd: [ww]
            } : {
              whitelistRemove: ww
            }, (xw => (0, zw.r)(xw, [ww], dw))).then((dw => {
              yw(`whitelist:${ww.toLowerCase()}`, dw)
            }))
          },
          gJ: async ww => {
            (0, Kw.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const dw = await Pw({
              whitelistAdd: [ww]
            }, (dw => (0, zw.r)(dw, [ww], !0)));
            return null === dw ? {
              ok: !1,
              error: Ow("worldSocial:changeFailed")
            } : "error" in dw ? {
              ok: !1,
              error: Ow(dw.error)
            } : (0, zw.l)(dw.notFound, ww) ? {
              ok: !1,
              error: Ow("lobbyManage:noPlayerCalled", {
                playerName: ww
              })
            } : {
              ok: !0
            }
          },
          statusOf: ww => xw.statusOf(`whitelist:${ww.toLowerCase()}`)
        }), "public" === (null === Ww || void 0 === Ww ? void 0 : Ww.visibility) && null !== tw.listing && (0, Uw.jsx)(Bw, {
          manage: xw,
          listing: tw.listing
        })]
      })
    }

    function xd(ww) {
      var dw;
      let {
        manage: xw,
        lobbyName: sw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), {
        state: vw
      } = xw, Ow = (0, Ww.d)(), Sw = null !== (dw = vw.whitelist) && void 0 !== dw ? dw : [];
      return (0, Uw.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Uw.jsxs)(uw.b, {
          className: "LobbyManageBox",
          children: [(0, Uw.jsx)(Mw.d, {
            label: ow("worldSocial:whoCanJoin")
          }), (0, Uw.jsx)("div", {
            className: "LobbyManageModeText",
            children: ow(`worldSocial:${vw.visibility}`)
          })]
        }), "whitelist" === vw.visibility && vw.you.canEditWhitelist && (0, Uw.jsx)(Xw, {
          state: vw,
          lobbyName: sw,
          listed: Sw,
          isListed: ww => {
            var dw;
            return null !== (dw = Ow.get(ww.toLowerCase())) && void 0 !== dw ? dw : (0, zw.l)(Sw, ww)
          },
          vI: (ww, dw) => {
            (0, Kw.reportAnalyticsClick)(dw ? {
              id: "lobby_manage.whitelist_add",
              value: "rb"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const sw = ww.toLowerCase();
            Ow.hold(sw, dw, xw.send(dw ? {
              type: "whitelistAdd",
              names: [ww]
            } : {
              type: "whitelistRemove",
              name: ww
            }, `whitelist:${sw}`))
          },
          gJ: async ww => {
            (0, Kw.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const dw = await xw.send({
              type: "whitelistAdd",
              names: [ww]
            }, "whitelist-field");
            return dw.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Uw.jsx)(pw.c, {
                text: dw.message
              })
            }
          },
          statusOf: ww => xw.statusOf(`whitelist:${ww.toLowerCase()}`)
        }), "public" === vw.visibility && null !== vw.listing && (0, Uw.jsx)(Bw, {
          manage: xw,
          listing: vw.listing
        })]
      })
    }
    var sd = xw(11044),
      Kd = xw(1912);
    const od = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const vd = (0, sw.memo)((function(ww) {
      var dw;
      let {
        rule: xw,
        value: sw,
        status: Kw,
        pending: ow,
        hiddenNames: vw,
        jF: Ow,
        onAction: Ww
      } = ww;
      const {
        t: Sw
      } = (0, Hw.I)(), Cw = ww => Ow(xw, ww), bw = (ww, dw) => {
        Ww(xw, ww, dw)
      }, mw = (0, Jw.d)(Sw, xw.label, vw), Dw = xw.info ? (0, Jw.d)(Sw, xw.info, vw) : void 0, Yw = xw.placeholder ? (0, Jw.d)(Sw, xw.placeholder, vw) : void 0, tw = (null !== (dw = xw.options) && void 0 !== dw ? dw : []).map((ww => ({
        value: ww.value,
        label: (0, Jw.d)(Sw, ww.label, vw)
      }))), Mw = Math.max(0, ...tw.map((ww => function(ww) {
        let dw = 0;
        for (const xw of ww) dw += od.test(xw) ? 2 : 1;
        return dw
      }(ww.label)))), Vw = Kw && (0, Uw.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Uw.jsx)(iw, {
          status: Kw
        })
      }), Iw = (0, Uw.jsxs)("div", {
        className: "SliderText",
        children: [mw, void 0 !== Dw && (0, Uw.jsx)(Kd.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Dw
        })]
      });
      return "toggle" === xw.kind ? (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)(sd.d, {
          label: mw,
          checked: !0 === sw,
          circleInfoText: Dw,
          disabled: ow,
          onClick: Cw
        }), Vw]
      }) : "choice" === xw.kind && tw.length <= 3 ? (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)(sd.g, {
          label: mw,
          options: tw,
          value: String(sw),
          circleInfoText: Dw,
          onChange: Cw
        }), Vw]
      }) : (0, Uw.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Iw, "choice" === xw.kind && (0, Uw.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Mw
          },
          children: (0, Uw.jsx)(fw.c, {
            options: tw,
            value: String(sw),
            disabled: ow,
            revealOnOpen: !0,
            onChange: ww => {
              Cw(ww.value)
            }
          })
        }), ("number" === xw.kind || "text" === xw.kind) && (0, Uw.jsx)(Aw, {
          value: null === sw ? "" : String(sw),
          placeholder: Yw,
          ariaLabel: mw,
          onSave: ww => {
            const dw = ww.trim(),
              sw = Number(dw);
            return Cw("number" === xw.kind && "" !== dw && Number.isFinite(sw) ? sw : dw)
          }
        }), "action" === xw.kind && (0, Uw.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [tw.length > 3 && (0, Uw.jsx)(fw.c, {
            options: tw,
            value: {
              value: "",
              label: null !== Yw && void 0 !== Yw ? Yw : mw
            },
            disabled: ow,
            revealOnOpen: !0,
            onChange: ww => {
              bw(ww.value)
            }
          }), tw.length > 0 && tw.length <= 3 && tw.map((ww => (0, Uw.jsx)(nw.h, {
            className: "SmallTextLight",
            disabled: ow,
            onClick: () => {
              bw(ww.value)
            },
            children: ww.label
          }, ww.value))), 0 === tw.length && (0, Uw.jsx)(nw.h, {
            className: "SmallTextLight",
            disabled: ow,
            onClick: () => {
              bw()
            },
            children: null !== Yw && void 0 !== Yw ? Yw : mw
          })]
        }), "names" === xw.kind && (0, Uw.jsx)(Od, {
          names: Array.isArray(sw) ? sw : [],
          pending: ow,
          onAction: bw
        }), Vw]
      })
    }));

    function Od(ww) {
      let {
        names: dw,
        pending: xw,
        onAction: Kw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), vw = (0, sw.useRef)(null), [Ow, Ww] = (0, sw.useState)(""), Sw = () => {
        const ww = Ow.trim();
        "" !== ww && (Kw(ww, "add"), vw.current && (vw.current.value = ""), Ww(""))
      };
      return (0, Uw.jsxs)("div", {
        className: "LobbyManageNames",
        children: [dw.map((ww => (0, Uw.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Uw.jsx)("span", {
            className: "LobbyManageNameText",
            children: ww
          }), (0, Uw.jsx)(nw.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: ow("lobbyManage:removeName", {
              name: ww
            }),
            disabled: xw,
            onClick: () => {
              Kw(ww, "remove")
            },
            children: (0, Uw.jsx)(mw.b, {
              name: "xmark"
            })
          })]
        }, ww))), (0, Uw.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Uw.jsx)(Tw.b, {
            domRef: vw,
            placeholderText: ow("lobbyManage:namePlaceholder"),
            ariaLabel: ow("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ww => {
              Ww(ww)
            },
            onEnter: Sw
          }), (0, Uw.jsx)(nw.h, {
            className: "SmallTextLight",
            disabled: xw || "" === Ow.trim(),
            onClick: Sw,
            children: ow("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Wd = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Sd(ww, dw) {
      return Wd.map((xw => {
        let {
          group: sw,
          title: Kw
        } = xw;
        const ow = ww.filter((ww => ww.group === sw && void 0 === ww.parent)).map((xw => {
          const sw = !0 === dw(xw) ? ww.filter((ww => ww.parent === xw.key)) : [];
          return {
            rule: xw,
            children: sw
          }
        }));
        return {
          group: sw,
          title: Kw,
          items: ow
        }
      }))
    }

    function Cd(ww) {
      return ww.flatMap((ww => {
        let {
          items: dw
        } = ww;
        return dw.flatMap((ww => {
          let {
            rule: dw,
            children: xw
          } = ww;
          return [dw, ...xw]
        }))
      }))
    }

    function Hd(ww) {
      let {
        manage: dw,
        rowsShown: xw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), vw = (0, tw.k)("hiddenPlayerNames"), {
        rules: Ow
      } = dw.state, Sw = (0, Ww.d)(), Cw = ww => {
        const dw = Sw.get(ww.key);
        return void 0 === dw ? ww.value : dw
      }, bw = Sd(Ow, Cw), [mw] = (0, sw.useState)((() => Cd(bw).map((ww => ww.key)))), Dw = xw === 1 / 0 ? null : new Set(mw.slice(0, xw)), Yw = ww => null === Dw || Dw.has(ww.key), {
        hold: nw
      } = Sw, Vw = (0, sw.useCallback)(((ww, xw) => {
        (0, Kw.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ww.key
        });
        const sw = dw.send({
          type: "setRule",
          key: ww.key,
          value: xw
        }, `rule:${ww.key}`);
        return nw(ww.key, xw, sw), sw
      }), [dw, nw]), Iw = (0, sw.useCallback)(((ww, xw, sw) => {
        (0, Kw.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ww.key
        }), dw.send({
          type: "ruleAction",
          key: ww.key,
          ...void 0 === xw ? {} : {
            arg: xw
          },
          ...void 0 === sw ? {} : {
            op: sw
          }
        }, `rule:${ww.key}`, void 0 === sw ? ow("lobbyManage:setJustNow") : void 0)
      }), [dw, ow]), Nw = ww => {
        const xw = `rule:${ww.key}`;
        return (0, Uw.jsx)(vd, {
          rule: ww,
          value: Cw(ww),
          status: dw.statusOf(xw),
          pending: dw.isPending(xw),
          hiddenNames: vw,
          jF: Vw,
          onAction: Iw
        }, ww.key)
      };
      return (0, Uw.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: bw.map((ww => {
          let {
            group: dw,
            title: xw,
            items: Kw
          } = ww;
          const vw = Kw.filter((ww => {
            let {
              rule: dw
            } = ww;
            return Yw(dw)
          }));
          return 0 === vw.length ? null : (0, Uw.jsxs)(sw.Fragment, {
            children: [(0, Uw.jsx)(Mw.d, {
              label: ow(xw)
            }), vw.map((ww => {
              let {
                rule: dw,
                children: xw
              } = ww;
              return 0 === xw.length ? Nw(dw) : (0, Uw.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Nw(dw), xw.filter(Yw).map(Nw)]
              }, dw.key)
            }))]
          }, dw)
        }))
      })
    }
    var bd = xw(39674),
      md = xw(39671);

    function Dd(ww) {
      let {
        sectionRef: dw,
        held: xw,
        heading: sw,
        children: Kw
      } = ww;
      return (0, Uw.jsxs)("section", {
        ref: dw,
        className: "ScrollSection",
        "data-pad-initial-area": xw || void 0,
        children: [sw && (0, Uw.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": xw || void 0,
          "data-pad-unavailable": xw || void 0,
          children: (0, Uw.jsx)(Mw.d, {
            label: sw
          })
        }), Kw]
      })
    }
    var Yd = xw(45065);
    const td = {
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
      cd = 5,
      Md = (0, sw.memo)((function(ww) {
        let {
          page: dw,
          manage: xw,
          leaderboard: Kw,
          focusRequest: ow,
          onFocused: vw,
          ruleRowsShown: Ow
        } = ww;
        return "leaderboard" === dw ? (0, Uw.jsx)(sw.Suspense, {
          fallback: (0, Uw.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Uw.jsx)(Dw.b, {})
          }),
          children: Kw
        }) : "joining" === dw ? (0, Uw.jsx)(gw, {
          manage: xw
        }) : "rules" === dw ? (0, Uw.jsx)(Hd, {
          manage: xw,
          rowsShown: Ow
        }) : (0, Uw.jsx)(rw, {
          manage: xw,
          focusRequest: ow,
          onFocused: vw
        })
      }));

    function nd(ww) {
      let {
        page: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)(), sw = td[dw];
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)(mw.b, {
          name: sw.icon
        }), " ", xw(sw.title)]
      })
    }

    function Vd(ww) {
      var dw;
      const {
        t: xw
      } = (0, Hw.I)(), {
        pages: ow,
        landing: vw
      } = ww, Ow = (0, sw.useRef)(null), Ww = (0, sw.useRef)(null), Sw = (0, sw.useRef)(null), [mw] = (0, sw.useState)(null !== (dw = null === vw || void 0 === vw ? void 0 : vw.page) && void 0 !== dw ? dw : null), Dw = null !== mw && ow.includes(mw) ? [mw, ...ow.filter((ww => ww !== mw))] : ow, [tw] = (0, sw.useState)((() => {
        const dw = Cd(Sd(ww.manage.state.rules, (ww => ww.value)));
        return Math.max(1, Math.ceil(dw.length / cd))
      })), Mw = Dw.flatMap((ww => "rules" === ww ? Array(tw).fill(ww) : [ww])), nw = function(ww, dw) {
        const [xw, Kw] = (0, sw.useState)(ww), ow = xw >= dw;
        return ow && xw !== 1 / 0 && Kw(1 / 0), (0, sw.useLayoutEffect)((() => {
          if (ow) return;
          let ww = !0;
          return (0, Yw.f)().then((() => {
            ww && Kw((ww => ww + 1))
          })), () => {
            ww = !1
          }
        }), [xw, ow]), ow ? 1 / 0 : xw
      }(1, Mw.length), Vw = Mw.slice(0, nw), Iw = new Set(Vw), Nw = nw < Mw.length, Pw = Nw ? Vw.filter((ww => "rules" === ww)).length * cd : 1 / 0, yw = (0, sw.useRef)(ww.focusRequest);
      yw.current = ww.focusRequest;
      const Ew = (0, Yd.d)({
          pages: ow,
          bodyRef: Ow,
          innerRef: Ww,
          tabsRef: Sw,
          mountedCount: nw,
          lastMounted: Nw ? Mw[nw - 1] : null,
          placeFocused: ww => {
            const dw = document.activeElement,
              xw = yw.current,
              sw = null === xw ? null : ww.querySelector(`[data-lobby-manage-row="${CSS.escape(xw.name)}"]`);
            return !!(dw instanceof HTMLElement && null !== sw && void 0 !== sw && sw.contains(dw)) && (dw.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        fw = ww => {
          (0, Kw.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ww
          }), Ew.jumpTo(ww)
        };
      (0, sw.useLayoutEffect)((() => {
        null !== vw && ow.includes(vw.page) && fw(vw.page)
      }), [null === vw || void 0 === vw ? void 0 : vw.seq]);
      const {
        onFocused: Jw
      } = ww, {
        placeHeld: pw
      } = Ew, Tw = (0, sw.useCallback)((ww => {
        pw(), Jw(ww)
      }), [Jw]);
      return (0, Uw.jsx)(md.c, {
        children: (0, Uw.jsxs)("div", {
          ref: Ow,
          className: "LobbyManage",
          ...Ew.scrollerProps,
          children: [ow.length > 1 && (0, Uw.jsx)(bd.d, {
            tabs: ow.map((ww => ({
              value: ww,
              icon: td[ww].icon,
              label: xw(td[ww].title)
            }))),
            value: Ew.lit,
            ariaLabel: xw("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: fw,
            rowRef: Sw
          }), (0, Uw.jsx)(bw.e, {}), (0, Uw.jsx)("div", {
            ref: Ww,
            className: Cw()("ScrollSections", {
              Staging: Nw
            }),
            children: ow.filter((ww => Iw.has(ww))).map((dw => (0, Uw.jsx)(Dd, {
              sectionRef: Ew.sectionRef(dw),
              held: dw === Ew.held,
              heading: ow.length > 1 && (0, Uw.jsx)(nd, {
                page: dw
              }),
              children: (0, Uw.jsx)(Md, {
                page: dw,
                manage: ww.manage,
                leaderboard: ww.leaderboard,
                focusRequest: ww.focusRequest,
                onFocused: Tw,
                ruleRowsShown: "rules" === dw ? Pw : 1 / 0
              })
            }, dw)))
          })]
        })
      })
    }

    function Id(ww) {
      return void 0 === (null === ww || void 0 === ww ? void 0 : ww.page) ? null : {
        page: ww.page,
        seq: ww.seq
      }
    }

    function Nd(ww) {
      let {
        leaderboard: dw
      } = ww;
      const xw = (0, Ww.c)(),
        Sw = (0, Ow.i)((0, ow.c)()),
        Cw = (0, vw.l)(),
        [Hw, bw] = (0, sw.useState)((() => Id(Cw))),
        [mw, Dw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        null === Cw && (0, Kw.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, sw.useEffect)((() => {
        null !== Cw && (bw((ww => (null === ww || void 0 === ww ? void 0 : ww.seq) === Cw.seq ? ww : Id(Cw))), void 0 !== Cw.focusName && "players" === Cw.page ? Dw({
          name: Cw.focusName,
          seq: Cw.seq
        }) : (0, vw.i)(Cw.seq))
      }), [null === Cw || void 0 === Cw ? void 0 : Cw.seq]), null === xw ? null : (0, Uw.jsx)(Vd, {
        pages: (0, Ow.e)(xw.state, Sw),
        manage: xw,
        leaderboard: dw,
        focusRequest: mw,
        onFocused: vw.i,
        landing: Hw
      })
    }
  },
  42835: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      h: () => Ww
    });
    var sw = xw(2073),
      Kw = xw(2849),
      ow = xw(2826);
    const vw = 1e4;
    let Ow = 0;

    function Ww(ww) {
      const dw = ++Ow;
      return new Promise((xw => {
        const Ow = dw => {
            Ww(), clearTimeout(Sw), !1 === (null === dw || void 0 === dw ? void 0 : dw.ok) && (0, sw.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ww.type
            }), xw(dw)
          },
          Ww = Kw.c.subscribe("lobbyManage", (ww => {
            const xw = function(ww, dw) {
              var xw;
              return null !== (xw = null === ww || void 0 === ww ? void 0 : ww.results.find((ww => ww.requestId === dw))) && void 0 !== xw ? xw : null
            }(ww, dw);
            null !== xw && Ow(xw)
          })),
          Sw = setTimeout((() => {
            Ow(null)
          }), vw);
        ow.gameBridge.send("lobbyManage", {
          ...ww,
          requestId: dw
        })
      }))
    }
    const Sw = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Cw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ww;
        this.onChange = ww, this.sendAction = dw, this.pending = new Map, this.statuses = new Map
      }
      send(ww, dw, xw) {
        var sw;
        return this.statuses.delete(dw), this.pending.set(dw, (null !== (sw = this.pending.get(dw)) && void 0 !== sw ? sw : 0) + 1), this.sendAction(ww).then((ww => {
          var sw;
          const Kw = null !== ww && void 0 !== ww ? ww : {
              requestId: -1,
              ok: !1,
              message: Sw
            },
            ow = (null !== (sw = this.pending.get(dw)) && void 0 !== sw ? sw : 1) - 1;
          ow > 0 ? this.pending.set(dw, ow) : this.pending.delete(dw);
          const vw = !Kw.ok || Kw.message.length > 0 ? Kw.message : null === xw ? null : [xw];
          return null !== vw && this.statuses.set(dw, {
            ok: Kw.ok,
            text: vw,
            until: Date.now() + 4e3
          }), this.onChange(), Kw
        }))
      }
      show(ww, dw) {
        this.statuses.set(ww, {
          ...dw,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ww) {
        for (const [dw, xw] of this.statuses) xw.until <= ww && this.statuses.delete(dw)
      }
      nextDeadline() {
        let ww = null;
        for (const xw of this.statuses.values()) {
          var dw;
          ww = Math.min(null !== (dw = ww) && void 0 !== dw ? dw : 1 / 0, xw.until)
        }
        return ww
      }
      statusOf(ww, dw) {
        const xw = this.statuses.get(ww);
        return !xw || xw.until <= dw ? null : {
          ok: xw.ok,
          text: xw.text
        }
      }
      isPending(ww) {
        return this.pending.has(ww)
      }
    }
  },
  43189: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => vw
    });
    var sw = xw(161),
      Kw = xw(1567);

    function ow(ww, dw, xw) {
      return dw.map((dw => {
        if ("string" === typeof dw) return dw;
        const sw = "str" in dw ? dw.str : dw;
        return "string" === typeof sw ? sw : "entityName" in sw ? sw.entityName : "translationKey" in sw ? ww(sw.translationKey, (0, Kw.x)(sw.params, xw)) : ""
      })).join("")
    }

    function vw(ww, dw, xw, ow, vw) {
      return vw - ow < 6e4 ? ww(`${xw}JustNow`) : ww(xw, {
        time: (0, sw.X)((0, Kw.t)(dw, xw), ow, vw)
      })
    }
  },
  42844: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => Hw,
      l: () => Cw,
      m: () => Sw,
      p: () => vw,
      r: () => sw,
      u: () => ow
    });
    const sw = 2;

    function Kw(ww, dw, xw) {
      const sw = ww.filter((ww => ww.name !== dw)),
        Kw = sw.filter((ww => "none" === ww.role)).sort(((ww, dw) => dw.at - ww.at)),
        ow = sw.filter((ww => "none" !== ww.role)).sort(((ww, dw) => xw.indexOf(ww.role) - xw.indexOf(dw.role) || dw.at - ww.at));
      return [...ww.some((ww => ww.name === dw)) && null !== dw ? [dw] : [], ...[...Kw, ...ow].map((ww => ww.name))]
    }

    function ow(ww, dw) {
      const xw = ww.banned.map((ww => ww.name)),
        sw = new Set(xw);
      return {
        here: Kw(ww.here, dw, ww.roles.map((ww => ww.role))),
        away: ww.away.filter((ww => !sw.has(ww.name))).map((ww => ww.name)),
        banned: xw
      }
    }

    function vw(ww, dw, xw) {
      const sw = new Set([...ww.here, ...ww.away, ...ww.banned]),
        Kw = ow(dw, xw),
        vw = dw => {
          const xw = Kw[dw].filter((ww => !sw.has(ww)));
          for (const ww of xw) sw.add(ww);
          return [...ww[dw], ...xw]
        };
      return {
        here: vw("here"),
        away: vw("away"),
        banned: vw("banned")
      }
    }

    function Ow(ww, dw) {
      const xw = ww.here.find((ww => ww.name === dw));
      if (xw) return {
        section: "here",
        player: xw
      };
      const sw = ww.banned.find((ww => ww.name === dw));
      if (sw) return {
        section: "banned",
        bannedAt: sw.at
      };
      const Kw = ww.away.find((ww => ww.name === dw));
      return Kw ? {
        section: "away",
        player: Kw
      } : {
        section: "gone"
      }
    }
    const Ww = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Sw(ww) {
      const dw = ww.can.roles.filter((dw => "none" !== dw || "none" !== ww.role));
      return dw.some((dw => dw !== ww.role)) ? dw : []
    }

    function Cw(ww, dw) {
      if ("banned" === ww.section) return {
        ...Ww,
        unban: !0
      };
      if ("gone" === ww.section) return Ww;
      const {
        player: xw
      } = ww, sw = "here" === ww.section, Kw = Sw(xw), ow = sw && dw && null !== xw.gamemode && xw.can.gamemode;
      return {
        gamemode: ow,
        roles: Kw,
        fixedRole: 0 !== Kw.length || "none" === xw.role && !ow ? null : xw.role,
        kick: sw && xw.can.kick,
        ban: xw.can.ban,
        unban: !1
      }
    }

    function Hw(ww, dw) {
      return ww.here.filter((ww => ww.name !== dw && "none" === ww.role && ww.can.kick)).length
    }
  },
  43042: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Ow
    });
    var sw = xw(66),
      Kw = xw(4993),
      ow = xw(42835);

    function vw() {
      const ww = (0, Kw.l)("lobbyManage"),
        [dw, xw] = (0, sw.useReducer)((ww => ww + 1), 0),
        [vw] = (0, sw.useState)((() => new ow.e(xw)));
      return (0, sw.useEffect)((() => {
        const ww = vw.nextDeadline();
        if (null === ww) return;
        const dw = setTimeout((() => {
          vw.expire(Date.now()), xw()
        }), Math.max(0, ww - Date.now()));
        return () => {
          clearTimeout(dw)
        }
      })), (0, sw.useMemo)((() => null === ww ? null : {
        state: ww,
        send: (ww, dw, sw) => {
          const Kw = vw.send(ww, dw, null !== sw && void 0 !== sw ? sw : null);
          return xw(), Kw
        },
        statusOf: ww => vw.statusOf(ww, Date.now()),
        showStatus: (ww, dw) => {
          vw.show(ww, dw)
        },
        isPending: ww => vw.isPending(ww)
      }), [ww, dw, vw])
    }

    function Ow() {
      const [ww, dw] = (0, sw.useState)(new Map);
      return {
        get: dw => ww.get(dw),
        hold: (0, sw.useCallback)(((ww, xw, sw) => {
          dw((dw => new Map(dw).set(ww, xw))), sw.then((() => {
            dw((dw => {
              const xw = new Map(dw);
              return xw.delete(ww), xw
            }))
          }))
        }), [])
      }
    }
  },
  45065: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(66);

    function Kw(ww) {
      let {
        pages: dw,
        bodyRef: xw,
        innerRef: Kw,
        tabsRef: ow,
        mountedCount: vw,
        lastMounted: Ow,
        placeFocused: Ww
      } = ww;
      const Sw = (0, sw.useRef)(new Map),
        [Cw, Hw] = (0, sw.useState)(null),
        bw = (0, sw.useRef)(Cw),
        mw = (0, sw.useRef)(0),
        [Dw, Yw] = (0, sw.useState)(dw[0]),
        tw = null !== Cw && void 0 !== Cw ? Cw : dw.includes(Dw) ? Dw : dw[0],
        Mw = (0, sw.useRef)(Ww);
      Mw.current = Ww;
      const nw = ww => {
          bw.current = ww, Hw(ww)
        },
        Vw = ww => {
          var dw;
          const sw = xw.current,
            Kw = Sw.current.get(ww);
          void 0 !== Kw && (!0 !== (null === (dw = Mw.current) || void 0 === dw ? void 0 : dw.call(Mw, Kw)) && (null === Kw.previousElementSibling ? sw.scrollTop = 0 : Kw.scrollIntoView({
            block: "start"
          })), mw.current = sw.scrollTop)
        },
        Iw = () => {
          null !== bw.current && Vw(bw.current)
        },
        Nw = () => {
          const ww = xw.current,
            sw = ww.getBoundingClientRect().top,
            Kw = dw.map((ww => {
              var dw, xw;
              return (null !== (dw = null === (xw = Sw.current.get(ww)) || void 0 === xw ? void 0 : xw.getBoundingClientRect().top) && void 0 !== dw ? dw : 1 / 0) - sw
            })),
            ow = null === Ow && ww.scrollTop + ww.clientHeight >= ww.scrollHeight - 1;
          Yw(dw[function(ww, dw) {
            if (dw) return ww.length - 1;
            const xw = ww.findLastIndex((ww => ww <= 1));
            return Math.max(0, xw)
          }(Kw, ow)])
        },
        Pw = () => {
          null !== bw.current && (nw(null), Nw())
        };
      (0, sw.useLayoutEffect)((() => {
        null === bw.current || dw.includes(bw.current) || Pw()
      })), (0, sw.useLayoutEffect)((() => {
        const ww = bw.current;
        null !== ww && (null === Ow || dw.indexOf(Ow) < dw.indexOf(ww)) && Vw(ww)
      }), [vw]), (0, sw.useEffect)((() => {
        const ww = new ResizeObserver(Iw);
        return ww.observe(xw.current), ww.observe(Kw.current), () => {
          ww.disconnect()
        }
      }), []);
      const yw = (0, sw.useRef)(new Map);
      return {
        lit: tw,
        held: Cw,
        jumpTo: ww => {
          nw(ww), Vw(ww)
        },
        placeHeld: Iw,
        sectionRef: ww => {
          let dw = yw.current.get(ww);
          return void 0 === dw && (dw = dw => {
            dw ? Sw.current.set(ww, dw) : Sw.current.delete(ww)
          }, yw.current.set(ww, dw)), dw
        },
        scrollerProps: {
          onScroll: () => {
            null === bw.current ? Nw() : Math.abs(xw.current.scrollTop - mw.current) > 1 && Pw()
          },
          onClick: ww => {
            var dw;
            null !== (dw = ow.current) && void 0 !== dw && dw.contains(ww.target) || Pw()
          },
          onFocus: ww => {
            var dw;
            const xw = null === bw.current ? null : Sw.current.get(bw.current);
            !xw || xw.contains(ww.target) || null !== (dw = ow.current) && void 0 !== dw && dw.contains(ww.target) || Pw()
          }
        }
      }
    }
  },
  42964: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2456),
      Ow = xw(2053),
      Ww = xw(2059),
      Sw = xw(1943),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        label: dw,
        icon: xw,
        placeholder: Kw,
        onSubmit: Hw
      } = ww;
      const bw = (0, sw.useRef)(null),
        [mw, Dw] = (0, sw.useState)(""),
        [Yw, tw] = (0, sw.useState)("Enter"),
        [Mw, nw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        if ("Success" !== Yw && "Error" !== Yw) return;
        const ww = setTimeout((() => {
          "Success" === Yw && bw.current && (bw.current.value = "", Dw("")), tw("Enter")
        }), "Success" === Yw ? 1e3 : 4e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Yw]);
      const Vw = () => {
        const ww = mw.trim();
        "" !== ww && "Enter" === Yw && (tw("Loading"), Hw(ww).then((ww => {
          bw.current && ("error" in ww ? null === ww.error ? tw("Enter") : (nw(ww.error), tw("Error")) : tw("Success"))
        })))
      };
      return (0, Cw.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ww => {
          ww.target === bw.current && "Escape" !== ww.key && ww.stopPropagation()
        },
        children: [(0, Cw.jsxs)("div", {
          className: ow()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Yw}`),
          children: ["Loading" === Yw && (0, Cw.jsx)(Ww.b, {}), "Success" === Yw && (0, Cw.jsx)(Sw.b, {
            name: "check"
          }), "Error" === Yw && Mw]
        }), (0, Cw.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Cw.jsx)(vw.b, {
            className: "PlayerSearchInput",
            domRef: bw,
            maxLength: 32,
            placeholderText: Kw,
            ariaLabel: Kw,
            stopPropagation: !1,
            onValueChange: ww => {
              Dw(ww)
            },
            onEnter: Vw
          }), (0, Cw.jsxs)(Ow.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Yw || "" === mw.trim(),
            onClick: Vw,
            children: [(0, Cw.jsx)(Sw.b, {
              name: xw
            }), " ", dw]
          })]
        })]
      })
    }
  },
  42948: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1943),
      Ww = xw(1446);
    const Sw = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Cw = ["unlisted", "public", "whitelist", "private"];

    function Hw(ww) {
      let {
        visibility: dw,
        onPick: xw
      } = ww;
      const {
        t: Kw
      } = (0, vw.I)(), Hw = (0, sw.useRef)([]);
      return (0, Ww.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Kw("worldSocial:whoCanJoin"),
        children: Cw.map(((ww, sw) => {
          const vw = ww === dw;
          return (0, Ww.jsxs)("button", {
            ref: ww => {
              Hw.current[sw] = ww
            },
            type: "button",
            className: ow()("WorldSocialTile", {
              WorldSocialTileSelected: vw
            }),
            "aria-pressed": vw,
            tabIndex: vw ? 0 : -1,
            onKeyDown: ww => {
              ((ww, dw) => {
                const xw = "ArrowRight" === ww.key || "ArrowDown" === ww.key ? 1 : "ArrowLeft" === ww.key || "ArrowUp" === ww.key ? -1 : 0;
                var sw;
                0 !== xw && (ww.preventDefault(), null === (sw = Hw.current[(dw + xw + Cw.length) % Cw.length]) || void 0 === sw || sw.focus())
              })(ww, sw)
            },
            onClick: () => {
              xw(ww)
            },
            children: [(0, Ww.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Ww.jsx)(Ow.b, {
                name: Sw[ww]
              })
            }), (0, Ww.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Ww.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Kw(`worldSocial:${ww}`)
              }), (0, Ww.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Kw(`worldSocial:${ww}Description`)
              })]
            })]
          }, ww)
        }))
      })
    }
  },
  42955: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow
    });
    var sw = xw(1567),
      Kw = xw(4008),
      ow = xw(7419),
      vw = xw(1446);

    function Ow(ww) {
      let {
        rb: dw,
        children: xw,
        ...Ow
      } = ww;
      const {
        t: Ww
      } = (0, sw.I)();
      return (0, vw.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          dw.onChange(!dw.on)
        },
        children: (0, vw.jsx)(Kw.h, {
          ...Ow,
          opensProfileCard: !1,
          children: (0, vw.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: ww => {
              ww.stopPropagation()
            },
            children: [xw, (0, vw.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, vw.jsx)(ow.e, {
                checked: dw.on,
                disabled: !1,
                ariaLabel: Ww("worldSocial:letJoin", {
                  playerName: Ow.playerSocialPreview.name
                }),
                onChange: ww => {
                  dw.onChange(ww.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42946: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => nw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(2337),
      Ww = xw(106),
      Sw = xw(14),
      Cw = xw(2073),
      Hw = xw(6129),
      bw = xw(7336),
      mw = xw(39744),
      Dw = xw(2053),
      Yw = xw(1943),
      tw = xw(1649),
      Mw = xw(1446);

    function nw(ww) {
      let {
        worldCode: dw,
        message: xw,
        discordInvite: Kw,
        pending: nw
      } = ww;
      const {
        t: Vw
      } = (0, vw.I)(), {
        isTouchScreen: Iw
      } = (0, Sw.o)(["isTouchScreen"]), [Nw] = (0, sw.useState)(Iw), Pw = Ww.featureFlags.canUseInviteLinks || (0, Hw.b)(), yw = (0, mw.l)(Pw && null === xw), [Ew, fw] = (0, Hw.k)(), Jw = (0, sw.useRef)(null);
      if (null !== xw) return (0, Mw.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Mw.jsx)(Yw.b, {
          name: "lock"
        }), (0, Mw.jsx)("span", {
          children: xw
        })]
      });
      const pw = Pw ? yw : dw,
        Tw = Nw && Pw && (0, Hw.f)(),
        Uw = ww => {
          null !== pw && (0, Hw.j)(pw, {
            useShareSheet: ww,
            shareText: Vw("socialBar:worldLinkShareText"),
            onOutcome: ww => {
              if ((0, Cw.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== ww || Pw ? ww : "code"
                }), "copied" === ww) fw();
              else if ("failed" === ww) {
                var dw;
                null === (dw = Jw.current) || void 0 === dw || dw.focus(), Ow.f.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, Mw.jsxs)("div", {
        className: ow()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: Tw
        }),
        children: [!Pw && (0, Mw.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Vw("worldSocial:worldCode")
        }), (0, Mw.jsx)(tw.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Jw,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== pw && void 0 !== pw ? pw : "",
          "aria-label": Vw(Pw ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ww => {
            ww.currentTarget.select()
          }
        }), (0, Mw.jsxs)(Dw.f, {
          className: "WorldSocialCopy",
          disabled: nw || null === pw,
          onClick: () => {
            Uw(!1)
          },
          children: [(0, Mw.jsx)(Yw.b, {
            name: Ew ? "check" : "copy"
          }), " ", Vw(Ew ? "general:copied" : "general:copy")]
        }), Kw && (0, Mw.jsxs)(Dw.f, {
          className: "WorldSocialCopy",
          disabled: nw,
          onClick: bw.openDiscordInvite,
          children: [(0, Mw.jsx)(Yw.b, {
            name: "user-plus"
          }), " ", Vw("general:invite")]
        }), Tw && (0, Mw.jsxs)(Dw.f, {
          className: "WorldSocialShare",
          disabled: nw || null === pw,
          onClick: () => {
            Uw(!0)
          },
          children: [(0, Mw.jsx)(Yw.b, {
            name: "up-from-bracket"
          }), " ", Vw("worldSocial:share")]
        })]
      })
    }
  },
  42952: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw,
      d: () => bw,
      e: () => Hw
    });
    var sw = xw(448),
      Kw = xw(1567),
      ow = xw(2314),
      vw = xw(4008),
      Ow = xw(3440),
      Ww = xw(2053),
      Sw = xw(42955),
      Cw = xw(1446);

    function Hw(ww, dw) {
      var xw;
      return {
        isError: !1,
        name: ww,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== dw && void 0 !== dw ? dw : {},
        nameColour: null !== (xw = null === dw || void 0 === dw ? void 0 : dw.nameColour) && void 0 !== xw ? xw : sw.b,
        location: {
          status: "offline"
        }
      }
    }

    function bw(ww) {
      let {
        player: dw,
        isFriend: xw = !1,
        status: sw,
        showLocation: Ww = void 0 === sw,
        rb: Hw,
        onSendFriendRequest: bw,
        actions: mw,
        zIndex: Dw
      } = ww;
      const {
        t: Yw
      } = (0, Kw.I)();
      let tw = sw;
      null !== Hw && void 0 !== Hw && Hw.on && (tw = (0, Cw.jsxs)(Cw.Fragment, {
        children: [null !== sw && void 0 !== sw ? sw : (0, Cw.jsx)(Ow.c, {
          socialPreview: dw
        }), (0, Cw.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Yw("worldSocial:canJoin")]
        })]
      }));
      const Mw = {
        playerSocialPreview: dw,
        isFriend: xw,
        hideFriendBadge: !0,
        onFriendRemoved: xw ? ww => {
          ow.c.removeFriendFromState(ww)
        } : void 0,
        status: tw,
        showLocation: Ww,
        onSendFriendRequest: bw,
        zIndex: Dw
      };
      return Hw ? (0, Cw.jsx)(Sw.d, {
        ...Mw,
        rb: Hw,
        children: mw
      }) : (0, Cw.jsx)(vw.h, {
        ...Mw,
        opensProfileCard: !1,
        children: mw || void 0
      })
    }

    function mw(ww) {
      let {
        row: dw,
        rb: xw,
        canInvite: sw,
        pending: ow,
        invited: vw,
        onInvite: Ow,
        zIndex: Sw
      } = ww;
      const {
        t: Hw
      } = (0, Kw.I)(), mw = "online" === dw.place ? Ww.f : Ww.h;
      return (0, Cw.jsx)(bw, {
        player: dw.friend,
        isFriend: !0,
        status: "here" === dw.place ? Hw("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        rb: xw,
        zIndex: Sw,
        actions: sw && (0, Cw.jsx)(mw, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ow || vw,
          onClick: Ow,
          ariaLabel: `${Hw("worldSocial:invite")} ${dw.friend.name}`,
          children: Hw(vw ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42940: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Ww,
      j: () => mw
    });
    var sw = xw(66),
      Kw = xw(3292),
      ow = xw(2849),
      vw = xw(1481),
      Ow = xw(2337);

    function Ww(ww) {
      const dw = {
        lobbyName: ww,
        answer: null,
        response: Kw.c.getSocialSettings(ww)
      };
      return dw.response.then((ww => {
        dw.answer = ww
      })), dw
    }
    const Sw = new Map;

    function Cw(ww) {
      Sw.set(ww.lobbyName, ww)
    }
    const Hw = new Map;

    function bw() {
      var ww, dw;
      return null !== (ww = null === (dw = vw.userContextManager.peekCurrentUserContextOwner()) || void 0 === dw ? void 0 : dw.whamm) && void 0 !== ww ? ww : null
    }

    function mw(ww) {
      const [dw] = (0, sw.useState)((() => function(ww) {
        var dw;
        const xw = null !== (dw = Sw.get(ww)) && void 0 !== dw ? dw : null;
        return null !== xw && void 0 !== xw && xw.answer && "error" in xw.answer ? null : xw
      }(ww))), [xw] = (0, sw.useState)((() => function(ww, dw) {
        if (null !== dw && void 0 !== dw && dw.answer && "settings" in dw.answer) return {
          settings: dw.answer.settings,
          cached: !1
        };
        const xw = function(ww) {
          var dw;
          if (!ww) return null;
          const xw = "owner" === ww.you.role || "coOwner" === ww.you.role;
          return {
            visibility: ww.visibility,
            canManage: xw,
            whitelist: xw ? [...null !== (dw = ww.whitelist) && void 0 !== dw ? dw : []] : []
          }
        }(ow.c.get("lobbyManage"));
        if (xw) return {
          settings: xw,
          cached: !1
        };
        const sw = Hw.get(ww),
          Kw = bw(),
          vw = sw && null !== Kw && sw.account === Kw && !sw.settings.canManage ? sw.settings : null;
        return {
          settings: vw,
          cached: null !== vw
        }
      }(ww, dw))), [vw, Ww] = (0, sw.useState)(xw.settings), [Cw, mw] = (0, sw.useState)(null === xw.settings || xw.cached), [Dw, Yw] = (0, sw.useState)(!0), tw = (0, sw.useRef)(vw);
      tw.current = vw;
      const Mw = (0, sw.useRef)(xw.cached),
        nw = (0, sw.useRef)(0),
        Vw = (0, sw.useRef)(0),
        Iw = (0, sw.useRef)(!1),
        Nw = (0, sw.useRef)(!0),
        Pw = (0, sw.useCallback)(((dw, xw) => {
          Mw.current = !1, null !== xw && xw === bw() && Hw.set(ww, {
            account: xw,
            settings: dw
          })
        }), [ww]),
        yw = (0, sw.useCallback)((async dw => {
          const xw = ++nw.current,
            sw = bw(),
            ow = await (null !== dw && void 0 !== dw ? dw : Kw.c.getSocialSettings(ww));
          Nw.current && xw === nw.current && (Yw(!1), mw(!1), "error" in ow ? Mw.current && (Mw.current = !1, Hw.delete(ww), tw.current = null, Ww(null)) : (Pw(ow.settings, sw), Ww(ow.settings)))
        }), [ww, Pw]),
        Ew = (0, sw.useCallback)((() => {
          Yw(!0), yw()
        }), [yw]),
        fw = (0, sw.useCallback)((() => {
          Vw.current > 0 ? Iw.current = !0 : yw()
        }), [yw]);
      (0, sw.useEffect)((() => (Nw.current = !0, Sw.delete(ww), Yw(!0), yw(null === dw || void 0 === dw ? void 0 : dw.response), () => {
        Nw.current = !1
      })), [yw, ww, dw]);
      const Jw = ww => {
        nw.current++, Mw.current = !1, Yw(!1), mw(!1), tw.current = ww, Ww(ww)
      };
      return {
        settings: vw,
        unconfirmed: Cw,
        loading: Dw,
        retry: Ew,
        refresh: fw,
        change: async function(dw, xw) {
          let {
            quiet: sw = !1,
            onAnswer: ow
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const vw = tw.current;
          if (null === vw) return !1;
          const Ww = bw();
          Jw(xw(vw)), Vw.current > 0 && (Iw.current = !0), Vw.current++;
          const Sw = await Kw.c.setSocialSettings(ww, dw);
          Vw.current--;
          const Cw = !("error" in Sw);
          if (!Nw.current) return Cw;
          if (null === ow || void 0 === ow || ow(Sw), sw);
          else if ("error" in Sw) Ow.f.showMessage({
            translationKey: Sw.error
          });
          else
            for (const ww of Sw.notFound) Ow.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ww
              }
            });
          if (Vw.current > 0) return Cw;
          const Hw = Iw.current;
          return Iw.current = !1, !Hw && "settings" in Sw ? (Pw(Sw.settings, Ww), Jw(Sw.settings)) : (Hw || Jw(vw), yw()), Cw
        }
      }
    }
  },
  42942: (ww, dw, xw) => {
    function sw(ww, dw) {
      const xw = dw.toLowerCase();
      for (const sw of ww)
        if (sw.toLowerCase() === xw) return !0;
      return !1
    }

    function Kw(ww, dw, xw) {
      const Kw = [],
        ow = [],
        vw = [];
      for (const Ow of ww) !Ow.isError && Ow.name && ("inGame" === Ow.location.status && Ow.location.inLobbyName === dw || sw(xw, Ow.name) ? ow.push({
        friend: Ow,
        place: "here"
      }) : "offline" === Ow.location.status ? vw.push({
        friend: Ow,
        place: "offline"
      }) : Kw.push({
        friend: Ow,
        place: "online"
      }));
      return [...Kw, ...ow, ...vw]
    }

    function ow(ww, dw, xw) {
      const Kw = [],
        ow = ww.flatMap((ww => "here" === ww.place ? [ww.friend.name] : []));
      for (const vw of [...ow, ...dw]) sw(Kw, vw) || sw(xw, vw) || Kw.push(vw);
      return Kw
    }

    function vw(ww, dw) {
      return null === ww || void 0 === ww || !ww.canManage || sw(ww.whitelist, dw) ? "none" : "whitelist" === ww.visibility ? "required" : "quiet"
    }

    function Ow(ww) {
      if (null === ww) return !0;
      const {
        visibility: dw
      } = ww;
      return "public" === dw || "unlisted" === dw || "whitelist" === dw && ww.canManage
    }

    function Ww(ww, dw, xw) {
      if (xw) {
        const xw = dw.filter((dw => !sw(ww.whitelist, dw)));
        return {
          ...ww,
          whitelist: [...ww.whitelist, ...xw]
        }
      }
      return {
        ...ww,
        whitelist: ww.whitelist.filter((ww => !sw(dw, ww)))
      }
    }

    function Sw(ww, dw) {
      const xw = [];
      for (let sw = 0; sw < ww.length; sw += dw) xw.push(ww.slice(sw, sw + dw));
      return xw
    }
    xw.d(dw, {
      b: () => Ow,
      f: () => ow,
      i: () => Kw,
      l: () => sw,
      n: () => Sw,
      p: () => vw,
      r: () => Ww
    })
  },
  43196: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66),
      Kw = xw(4993);

    function ow() {
      const ww = (0, Kw.l)("lobbyLeaderboardInfo");
      return (0, sw.useMemo)((() => function(ww) {
        if (null === ww) return null;
        const dw = Object.entries(ww),
          xw = dw.filter((ww => {
            let [, dw] = ww;
            return void 0 !== dw
          }));
        if (xw.length === dw.length) return ww;
        const sw = Object.fromEntries(xw),
          Kw = Object.keys(ww).filter((ww => !Object.hasOwn(sw, ww)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Kw.join(", ")}`), sw
      }(ww)), [ww])
    }
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);