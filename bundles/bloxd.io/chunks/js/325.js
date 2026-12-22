export const id = 325;
export const ids = [325];
export const modules = {
  44667: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      LobbyManageView: () => wL
    });
    var EF = yF(70),
      VF = yF(1965),
      UF = yF(42816),
      ZF = yF(4253),
      pF = yF(4255),
      uF = yF(42638),
      HF = yF(1302),
      NF = yF.n(HF),
      rF = yF(1469),
      AF = yF(39345),
      CF = yF(1824),
      JF = yF(1945),
      GF = yF(1084);
    var eF = yF(2687),
      bF = yF(5551),
      vF = yF(1936),
      QF = yF(42289),
      MF = yF(5392),
      wF = yF(5555),
      aF = yF(2683),
      RF = yF(42537),
      qF = yF(2184),
      gF = yF(5245),
      fF = yF(42808),
      tF = yF(2597),
      XF = yF(2289),
      kF = yF(1343);

    function PF(FF) {
      let {
        status: LF
      } = FF;
      return (0, kF.jsx)("span", {
        className: NF()("LobbyManageStatus", {
          LobbyManageStatusRefused: !LF.ok
        }),
        children: (0, kF.jsx)(tF.b, {
          text: LF.text
        })
      })
    }

    function nF(FF) {
      let {
        names: LF,
        cap: yF,
        filterFrom: VF,
        moreLabel: UF,
        reveal: ZF = null,
        renderRow: pF
      } = FF;
      const {
        t: uF
      } = (0, rF.H)(), [HF, NF] = (0, EF.useState)(!1), [AF, JF] = (0, EF.useState)(""), GF = HF || null !== ZF && LF.indexOf(ZF) >= yF, eF = (GF || LF.length <= yF) && null !== VF && LF.length > VF, vF = AF.trim().toLowerCase();
      let QF = GF ? LF : LF.slice(0, yF);
      return eF && "" !== vF && (QF = QF.filter((FF => FF.toLowerCase().includes(vF)))), (0, kF.jsxs)(kF.Fragment, {
        children: [eF && (0, kF.jsx)(XF.e, {
          className: "LobbyManageFilter",
          placeholderText: uF("lobbyManage:findName"),
          ariaLabel: uF("lobbyManage:findName"),
          onValueChange: FF => {
            JF(FF)
          }
        }), QF.length > 0 && (0, kF.jsx)("div", {
          className: "PlayerRows",
          children: QF.map(((FF, LF) => pF(FF, QF.length - LF)))
        }), !GF && LF.length > yF && (0, kF.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, kF.jsx)(bF.f, {
            label: (0, kF.jsxs)(kF.Fragment, {
              children: [UF, " ", (0, kF.jsx)(CF.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              NF(!0)
            }
          })
        })]
      })
    }

    function IF(FF) {
      let {
        value: LF,
        placeholder: yF,
        ariaLabel: VF,
        maxLength: UF,
        wide: ZF = !1,
        onSave: pF
      } = FF;
      const uF = (0, EF.useRef)(null),
        [HF, rF] = (0, EF.useState)(0),
        AF = (0, EF.useRef)(!0),
        CF = (0, EF.useRef)(null),
        JF = (0, EF.useRef)({
          value: LF,
          onSave: pF
        });
      JF.current = {
        value: LF,
        onSave: pF
      };
      const GF = () => {
        const FF = CF.current;
        CF.current = null, null !== FF && FF !== JF.current.value && JF.current.onSave(FF).then((() => {
          AF.current && rF((FF => FF + 1))
        }))
      };
      return (0, EF.useEffect)((() => {
        null === CF.current && uF.current && (uF.current.value = LF)
      }), [LF, HF]), (0, EF.useEffect)((() => () => {
        AF.current = !1, GF()
      }), []), (0, kF.jsx)("div", {
        className: NF()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: ZF
        }),
        onBlur: GF,
        children: (0, kF.jsx)(XF.e, {
          domRef: uF,
          defaultValue: LF,
          placeholderText: yF,
          ariaLabel: VF,
          maxLength: UF,
          onValueChange: FF => {
            CF.current = FF
          },
          onEnter: GF
        })
      })
    }
    const DF = ["mod", "coOwner"],
      WF = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function KF(FF) {
      var LF, yF, UF, ZF;
      let {
        name: pF,
        place: HF,
        openedIn: NF,
        isYou: AF,
        manage: JF,
        hiddenNames: GF,
        zIndex: eF
      } = FF;
      const {
        t: bF,
        selectedLanguage: tF
      } = (0, rF.H)(), [XF, nF] = (0, EF.useState)(null), {
        state: IF
      } = JF, KF = `player:${pF}`, cF = (0, QF.h)(HF, null !== IF.gamemodes), mF = JF.statusOf(KF), hF = JF.isPending(KF), zF = (0, uF.e)(), BF = Date.now(), oF = FF => {
        var LF, yF;
        return null !== (LF = null === (yF = (FF => IF.roles.find((LF => LF.role === FF)))(FF)) || void 0 === yF ? void 0 : yF.label) && void 0 !== LF ? LF : FF
      }, sF = FF => {
        const LF = WF[FF];
        return void 0 === LF ? void 0 : bF(LF)
      }, SF = "here" === HF.section || "away" === HF.section ? HF.player : null, lF = null !== (LF = zF.get("role")) && void 0 !== LF ? LF : null === SF || void 0 === SF ? void 0 : SF.role, OF = "here" === HF.section ? HF.player.id : null, jF = (0, aF.e)(pF), YF = null === OF ? null !== (yF = (0, wF.d)(pF)) && void 0 !== yF ? yF : (0, RF.h)(pF, null) : (0, wF.i)(OF, pF).playerSocialPreview, xF = function() {
        JF.send(...arguments)
      }, TF = (FF, LF) => {
        zF.hold("role", FF, JF.send({
          type: "setRole",
          name: pF,
          role: FF
        }, KF, LF))
      };
      let iF = null;
      if ("ban" === (null === XF || void 0 === XF ? void 0 : XF.kind)) iF = bF("lobbyManageEntry:banConfirm", {
        playerName: pF
      });
      else if ("role" === (null === XF || void 0 === XF ? void 0 : XF.kind)) {
        var dF;
        iF = `${bF("lobbyManage:roleConfirm",{playerName:pF,role:oF(XF.role)})} ${null!==(dF=sF(XF.role))&&void 0!==dF?dF:""}`
      } else if (mF) iF = (0, kF.jsx)(PF, {
        status: mF
      });
      else if (AF) iF = bF("lobbyManage:you");
      else if ("here" === HF.section) "none" === HF.player.role && BF - HF.player.at < 6e5 && (iF = (0, fF.g)(bF, tF.code, "lobbyManage:joinedAgo", HF.player.at, BF));
      else if ("away" === HF.section) {
        if (HF.player.at > 0) {
          const FF = "kicked" === HF.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          iF = (0, fF.g)(bF, tF.code, FF, HF.player.at, BF)
        }
      } else "banned" === HF.section ? null !== HF.bannedAt && (iF = (0, fF.g)(bF, tF.code, "lobbyManage:bannedAgo", HF.bannedAt, BF)) : "banned" === NF && (iF = bF("lobbyManageEntry:unbanned"));
      return (0, kF.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": pF,
        children: (0, kF.jsxs)(MF.g, {
          playerSocialPreview: YF,
          isFriend: jF,
          onFriendRemoved: FF => {
            qF.e.removeFriendFromState(FF)
          },
          status: iF,
          opensProfileCard: !AF && (0, wF.m)(!0, pF, GF),
          zIndex: eF,
          children: [null !== XF && (0, kF.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === XF.kind && (0, kF.jsxs)(vF.I, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                nF(null), xF({
                  type: "ban",
                  name: pF
                }, KF)
              },
              children: [(0, kF.jsx)(CF.b, {
                name: "gavel"
              }), (0, kF.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: bF("lobbyManageEntry:ban")
              })]
            }), "role" === XF.kind && (0, kF.jsx)(vF.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: XF.role
              },
              onClick: () => {
                nF(null), TF(XF.role)
              },
              children: bF("lobbyManage:makeRole", {
                role: oF(XF.role)
              })
            }), (0, kF.jsx)(vF.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                nF(null)
              },
              children: bF("general:cancel")
            })]
          }), null === XF && (0, kF.jsxs)(kF.Fragment, {
            children: [(0, kF.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [cF.gamemode && null !== SF && (0, kF.jsx)(gF.b, {
                options: (null !== (UF = IF.gamemodes) && void 0 !== UF ? UF : []).map((FF => ({
                  value: FF.value,
                  label: (0, fF.c)(bF, FF.label, GF)
                }))),
                value: null !== (ZF = zF.get("gamemode")) && void 0 !== ZF ? ZF : SF.gamemode,
                disabled: hF,
                revealOnOpen: !0,
                onChange: FF => {
                  (0, VF.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: FF.value
                  }), zF.hold("gamemode", FF.value, JF.send({
                    type: "setGamemode",
                    name: pF,
                    gamemode: FF.value
                  }, KF))
                }
              }), cF.roles.length > 0 && null !== SF && (0, kF.jsx)(gF.b, {
                options: [...IF.roles].reverse().filter((FF => cF.roles.includes(FF.role))).map((FF => ({
                  value: FF.role,
                  label: FF.label
                }))),
                value: "none" === lF ? void 0 : lF,
                placeholder: bF("lobbyManageEntry:giveRole"),
                disabled: hF,
                revealOnOpen: !0,
                onChange: FF => {
                  var LF;
                  (LF = FF.value) !== (null === SF || void 0 === SF ? void 0 : SF.role) && (DF.includes(LF) ? nF({
                    kind: "role",
                    role: LF
                  }) : ((0, VF.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: LF
                  }), TF(LF, sF(LF))))
                }
              }), null !== cF.fixedRole && (0, kF.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: oF(cF.fixedRole)
              })]
            }), (0, kF.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [cF.kick && (0, kF.jsxs)(vF.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${bF("lobbyManageEntry:kick")} ${pF}`,
                disabled: hF,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  xF({
                    type: "kick",
                    name: pF
                  }, KF)
                },
                children: [(0, kF.jsx)(CF.b, {
                  name: "person-falling-burst"
                }), (0, kF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bF("lobbyManageEntry:kick")
                })]
              }), cF.ban && (0, kF.jsxs)(vF.M, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${bF("lobbyManageEntry:ban")} ${pF}`,
                disabled: hF,
                padDestructive: !0,
                onClick: () => {
                  nF({
                    kind: "ban"
                  })
                },
                children: [(0, kF.jsx)(CF.b, {
                  name: "gavel"
                }), (0, kF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bF("lobbyManageEntry:ban")
                })]
              }), cF.unban && (0, kF.jsxs)(vF.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${bF("lobbyManageEntry:unban")} ${pF}`,
                disabled: hF,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  xF({
                    type: "unban",
                    name: pF
                  }, KF)
                },
                children: [(0, kF.jsx)(CF.b, {
                  name: "user-unlock"
                }), (0, kF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bF("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var cF = yF(5651);

    function mF(FF) {
      var LF, yF, VF, UF;
      let {
        manage: ZF,
        focusRequest: pF,
        onFocused: uF
      } = FF;
      const {
        t: HF
      } = (0, rF.H)(), NF = (0, eF.i)("players"), AF = (0, eF.i)("hiddenPlayerNames"), JF = (0, EF.useRef)(null), {
        state: GF
      } = ZF, MF = null === NF.localId ? null : null !== (LF = null === (yF = NF.byId[NF.localId]) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : null, [wF] = (0, EF.useState)((() => (0, QF.o)(GF, MF))), aF = (0, QF.k)(wF, GF, MF), [RF, qF] = (0, EF.useState)(!1), gF = (0, QF.g)(GF, MF), fF = ZF.statusOf("kickAll");
      (0, EF.useEffect)((() => {
        var FF, LF;
        if (null === pF) return;
        const yF = null === (FF = JF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-lobby-manage-row="${CSS.escape(pF.name)}"]`);
        null === yF || void 0 === yF || yF.scrollIntoView({
          block: "center"
        }), null === yF || void 0 === yF || null === (LF = yF.querySelector(".ProfilePreview")) || void 0 === LF || LF.focus({
          preventScroll: !0
        }), uF(pF.seq)
      }), [null === pF || void 0 === pF ? void 0 : pF.seq]);
      const tF = FF => (LF, yF) => (0, kF.jsx)(KF, {
        name: LF,
        place: (0, QF.d)(GF, LF),
        openedIn: FF,
        isYou: LF === MF,
        manage: ZF,
        hiddenNames: AF,
        zIndex: yF
      }, LF);
      return (0, kF.jsxs)("div", {
        ref: JF,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [aF.here.length > 0 && (0, kF.jsxs)(cF.e, {
          className: "LobbyManageBox",
          children: [(0, kF.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, kF.jsx)(bF.f, {
              label: HF("lobbyManage:here"),
              meta: GF.here.length
            }), gF >= QF.n && !RF && (0, kF.jsxs)(vF.M, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: ZF.isPending("kickAll"),
              onClick: () => {
                qF(!0)
              },
              children: [(0, kF.jsx)(CF.b, {
                name: "person-falling-burst"
              }), " ", HF("lobbyManage:kickAll")]
            })]
          }), RF && gF >= QF.n && (0, kF.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, kF.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: HF("lobbyManage:kickAllConfirm", {
                count: gF
              })
            }), (0, kF.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, kF.jsx)(vF.I, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  qF(!1), ZF.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: HF("lobbyManage:kickAll")
              }), (0, kF.jsx)(vF.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  qF(!1)
                },
                children: HF("general:cancel")
              })]
            })]
          }), fF && (0, kF.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, kF.jsx)(PF, {
              status: fF
            })
          }), (0, kF.jsx)(nF, {
            names: aF.here,
            cap: aF.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: tF("here")
          })]
        }), aF.away.length > 0 && (0, kF.jsxs)(cF.e, {
          className: "LobbyManageBox",
          children: [(0, kF.jsx)(bF.f, {
            label: HF("lobbyManage:notHere"),
            meta: aF.away.length
          }), (0, kF.jsx)(nF, {
            names: aF.away,
            cap: 5,
            filterFrom: null,
            moreLabel: HF("lobbyManage:allCount", {
              count: aF.away.length
            }),
            reveal: null !== (VF = null === pF || void 0 === pF ? void 0 : pF.name) && void 0 !== VF ? VF : null,
            renderRow: tF("away")
          })]
        }), aF.banned.length > 0 && (0, kF.jsxs)(cF.e, {
          className: "LobbyManageBox",
          children: [(0, kF.jsx)(bF.f, {
            label: HF("lobbyManage:banned"),
            meta: aF.banned.length
          }), (0, kF.jsx)(nF, {
            names: aF.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: HF("lobbyManage:allCount", {
              count: aF.banned.length
            }),
            reveal: null !== (UF = null === pF || void 0 === pF ? void 0 : pF.name) && void 0 !== UF ? UF : null,
            renderRow: tF("banned")
          })]
        })]
      })
    }
    var hF = yF(7080),
      zF = yF(42518),
      BF = yF(42534),
      oF = yF(42531),
      sF = yF(42523),
      SF = yF(3067),
      lF = yF(42541),
      OF = yF(42546);

    function jF(FF) {
      const LF = new Set;
      for (const yF of FF) LF.add(yF.toLowerCase());
      return LF
    }

    function YF(FF) {
      var LF, yF;
      let {
        state: VF,
        lobbyName: UF,
        listed: ZF,
        isListed: pF,
        rM: uF,
        cD: HF,
        statusOf: NF
      } = FF;
      const {
        t: AF,
        selectedLanguage: CF
      } = (0, rF.H)(), JF = (0, qF.l)(), GF = (0, eF.i)("players"), vF = null === GF.localId ? null : null !== (LF = null === (yF = GF.byId[GF.localId]) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : null, QF = (0, EF.useMemo)((() => (0, sF.h)(JF.friends, UF, VF.here.map((FF => FF.name)))), [JF.friends, UF, VF.here]), MF = new Map(QF.map((FF => [FF.friend.name.toLowerCase(), FF]))), aF = function(FF) {
        let {
          refused: LF,
          listed: yF,
          here: EF,
          friends: VF,
          excluded: UF
        } = FF;
        const ZF = jF(UF),
          pF = FF => FF.filter((FF => {
            const LF = FF.toLowerCase();
            return !ZF.has(LF) && (ZF.add(LF), !0)
          }));
        return {
          added: [],
          refused: pF(LF),
          listed: pF(yF),
          suggested: pF([...EF, ...VF])
        }
      }({
        refused: VF.refused.map((FF => FF.name)),
        listed: ZF,
        here: VF.here.map((FF => FF.name)),
        friends: QF.flatMap((FF => "here" === FF.place ? [] : [FF.friend.name])),
        excluded: [...null === vF ? [] : [vF], ...[...VF.here, ...VF.away].flatMap((FF => "none" === FF.role || (0, sF.i)(ZF, FF.name) ? [] : [FF.name]))]
      }), [gF] = (0, EF.useState)(aF), [tF, XF] = (0, EF.useState)([]), IF = function(FF, LF, yF) {
        const EF = jF(yF),
          VF = jF([...yF, ...FF.refused, ...FF.listed, ...FF.suggested]),
          UF = yF => [...FF[yF].filter((FF => !EF.has(FF.toLowerCase()))), ...LF[yF].filter((FF => {
            const LF = FF.toLowerCase();
            return !VF.has(LF) && (VF.add(LF), !0)
          }))];
        return {
          added: [...yF],
          refused: UF("refused"),
          listed: UF("listed"),
          suggested: UF("suggested")
        }
      }(gF, aF, tF), DF = (FF, LF) => {
        var yF, EF;
        const UF = FF.toLowerCase(),
          ZF = MF.get(UF),
          HF = VF.here.find((FF => FF.name.toLowerCase() === UF)),
          rF = VF.refused.find((FF => FF.name.toLowerCase() === UF)),
          JF = null !== (yF = null === NF || void 0 === NF ? void 0 : NF(FF)) && void 0 !== yF ? yF : null;
        let GF = null;
        JF ? GF = (0, kF.jsx)(PF, {
          status: JF
        }) : rF ? GF = (0, fF.g)(AF, CF.code, "lobbyManage:triedToJoinAgo", rF.at, Date.now()) : ZF && HF ? GF = AF("lobbyManage:friendHere") : ZF ? GF = "online" === ZF.place ? AF("lobbyManage:friendOnline") : AF("lobbyManage:friend") : HF && (GF = AF("lobbyManage:hereStatus"));
        let eF = null !== (EF = null === ZF || void 0 === ZF ? void 0 : ZF.friend) && void 0 !== EF ? EF : (0, RF.h)(FF, null);
        return !ZF && null !== HF && void 0 !== HF && HF.id && (eF = (0, wF.i)(HF.id, HF.name).playerSocialPreview), (0, kF.jsx)(lF.d, {
          playerSocialPreview: eF,
          isFriend: void 0 !== ZF,
          hideFriendBadge: !0,
          status: GF,
          zIndex: LF,
          Kr: {
            on: pF(FF),
            onChange: LF => {
              uF(FF, LF)
            }
          }
        }, UF)
      }, WF = [...IF.added, ...IF.refused];
      return (0, kF.jsxs)(cF.e, {
        className: "LobbyManageBox",
        children: [(0, kF.jsx)(bF.f, {
          label: AF("worldSocial:whitelist"),
          meta: ZF.length
        }), (0, kF.jsx)(OF.b, {
          label: AF("lobbyManage:add"),
          icon: "user-check",
          placeholder: AF("socialBar:enterPlayerName"),
          onSubmit: async FF => {
            const LF = await HF(FF);
            return LF.ok && XF((LF => [FF, ...LF])), LF
          }
        }), WF.length > 0 && (0, kF.jsx)("div", {
          className: "PlayerRows",
          children: WF.map(((FF, LF) => DF(FF, WF.length - LF)))
        }), (0, kF.jsx)(nF, {
          names: IF.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: AF("lobbyManage:allOnWhitelist", {
            count: IF.listed.length
          }),
          renderRow: DF
        }), (0, kF.jsx)(nF, {
          names: IF.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: AF("lobbyManage:allCount", {
            count: IF.suggested.length
          }),
          renderRow: DF
        })]
      })
    }

    function xF(FF) {
      let {
        manage: LF,
        listing: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)(), UF = (FF, yF) => ((0, VF.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: FF
      }), LF.send({
        type: "setListing",
        field: FF,
        value: yF
      }, `listing:${FF}`)), ZF = FF => {
        const yF = LF.statusOf(`listing:${FF}`);
        return yF && !yF.ok && (0, kF.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, kF.jsx)(PF, {
            status: yF
          })
        })
      };
      return (0, kF.jsxs)(cF.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, kF.jsx)(bF.f, {
          label: EF("lobbyManage:inWorldsList")
        }), (0, kF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, kF.jsx)("div", {
            className: "SliderText",
            children: EF("lobbyManage:description")
          }), (0, kF.jsx)(IF, {
            value: yF.description,
            ariaLabel: EF("lobbyManage:description"),
            wide: !0,
            onSave: FF => UF("description", FF)
          })]
        }), ZF("description"), (0, kF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, kF.jsx)("div", {
            className: "SliderText",
            children: EF("lobbyManage:emojis")
          }), (0, kF.jsx)(IF, {
            value: yF.emojis,
            ariaLabel: EF("lobbyManage:emojis"),
            onSave: FF => UF("emojis", FF)
          })]
        }), ZF("emojis"), (0, kF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, kF.jsx)("div", {
            className: "SliderText",
            children: EF("lobbyManage:colour")
          }), (0, kF.jsx)(TF, {
            value: yF.colour,
            ariaLabel: EF("lobbyManage:colour"),
            onSave: FF => {
              UF("colour", FF)
            }
          })]
        }), ZF("colour")]
      })
    }

    function TF(FF) {
      let {
        value: LF,
        ariaLabel: yF,
        onSave: VF
      } = FF;
      const UF = (0, EF.useRef)(null),
        ZF = (0, EF.useRef)({
          value: LF,
          onSave: VF
        });
      ZF.current = {
        value: LF,
        onSave: VF
      };
      const pF = (0, EF.useRef)(null),
        uF = (0, EF.useRef)(!1),
        HF = FF => {
          uF.current && FF.value !== ZF.current.value && FF.value !== pF.current && (pF.current = FF.value, ZF.current.onSave(FF.value))
        };
      return (0, EF.useEffect)((() => {
        UF.current && document.activeElement !== UF.current && (UF.current.value = LF)
      }), [LF]), (0, EF.useEffect)((() => {
        const FF = UF.current,
          LF = () => {
            HF(FF)
          };
        return FF.addEventListener("change", LF), () => {
          FF.removeEventListener("change", LF), HF(FF)
        }
      }), []), (0, kF.jsx)("input", {
        ref: UF,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: LF,
        "aria-label": yF,
        onInput: () => {
          uF.current = !0
        },
        onBlur: FF => {
          HF(FF.currentTarget)
        }
      })
    }

    function iF(FF) {
      let {
        manage: LF
      } = FF;
      const {
        lobbyName: yF,
        shownLobbyName: EF
      } = (0, eF.i)("connectedGame");
      return LF.state.you.canSetVisibility && null !== yF ? (0, kF.jsx)(FL, {
        manage: LF,
        lobbyName: yF,
        worldCode: null !== EF && void 0 !== EF ? EF : yF
      }, yF) : (0, kF.jsx)(LL, {
        manage: LF,
        lobbyName: null !== yF && void 0 !== yF ? yF : ""
      })
    }

    function dF(FF) {
      return FF.map((FF => FF.toLowerCase())).sort().join(",")
    }

    function FL(FF) {
      var LF;
      let {
        manage: yF,
        lobbyName: UF,
        worldCode: ZF
      } = FF;
      const {
        t: pF
      } = (0, rF.H)(), {
        settings: uF,
        loading: HF,
        change: NF,
        retry: AF,
        refresh: CF
      } = (0, zF.j)(UF), GF = (0, qF.l)(), {
        state: eF
      } = yF, QF = (0, EF.useRef)(uF);
      QF.current = uF;
      const MF = dF(null !== (LF = eF.whitelist) && void 0 !== LF ? LF : []),
        wF = null !== eF.whitelist;
      (0, EF.useEffect)((() => {
        const FF = QF.current;
        null !== FF && (FF.visibility !== eF.visibility || wF && dF(FF.whitelist) !== MF) && CF()
      }), [eF.visibility, MF, wF, CF]);
      const aF = async (FF, LF) => {
        let yF = null;
        return await NF(FF, LF, {
          quiet: !0,
          onAnswer: FF => {
            yF = FF
          }
        }), yF
      }, RF = (FF, LF) => {
        null !== LF && "error" in LF && yF.showStatus(FF, {
          ok: !1,
          text: [pF(LF.error)]
        })
      }, gF = async FF => {
        if (null === uF || FF === uF.visibility) return;
        (0, VF.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: FF
        });
        const LF = "whitelist" === FF ? (0, sF.e)((0, sF.h)(GF.friends, UF, eF.here.map((FF => FF.name))), SF.f.getRecentlyInvited(UF), uF.whitelist) : [],
          yF = await aF({
            setVisibility: FF
          }, (LF => ({
            ...LF,
            visibility: FF
          })));
        RF("mode", yF), null === yF || "error" in yF || await (async FF => {
          for (const LF of (0, sF.j)(FF, hF.z))
            if (!await NF({
                whitelistAdd: LF
              }, (FF => (0, sF.o)(FF, LF, !0)))) return !1;
          return !0
        })(LF)
      }, fF = (0, EF.useMemo)((() => {
        var FF;
        if (null === uF) return [];
        const LF = null !== (FF = eF.whitelist) && void 0 !== FF ? FF : [];
        return [...LF.filter((FF => (0, sF.i)(uF.whitelist, FF))), ...uF.whitelist.filter((FF => !(0, sF.i)(LF, FF)))]
      }), [uF, eF.whitelist]), tF = yF.statusOf("mode");
      return (0, kF.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, kF.jsxs)(cF.e, {
          className: "LobbyManageBox",
          children: [(0, kF.jsx)(bF.f, {
            label: pF("worldSocial:whoCanJoin")
          }), null === uF && HF && (0, kF.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, kF.jsx)(JF.c, {})
          }), null === uF && !HF && (0, kF.jsx)(vF.e, {
            className: "SmallTextLight",
            onClick: AF,
            children: pF("worldSocial:loadFailed")
          }), null !== uF && (0, kF.jsx)(BF.e, {
            visibility: uF.visibility,
            onPick: FF => {
              gF(FF)
            }
          }), tF && (0, kF.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, kF.jsx)(PF, {
              status: tF
            })
          }), null !== uF && "private" !== uF.visibility && (0, kF.jsx)(oF.e, {
            worldCode: ZF,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === uF || void 0 === uF ? void 0 : uF.visibility) && (0, kF.jsx)(YF, {
          state: eF,
          lobbyName: UF,
          listed: fF,
          isListed: FF => (0, sF.i)(uF.whitelist, FF),
          rM: (FF, LF) => {
            (0, VF.reportAnalyticsClick)(LF ? {
              id: "lobby_manage.whitelist_add",
              value: "Kr"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), aF(LF ? {
              whitelistAdd: [FF]
            } : {
              whitelistRemove: FF
            }, (yF => (0, sF.o)(yF, [FF], LF))).then((LF => {
              RF(`whitelist:${FF.toLowerCase()}`, LF)
            }))
          },
          cD: async FF => {
            (0, VF.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const LF = await aF({
              whitelistAdd: [FF]
            }, (LF => (0, sF.o)(LF, [FF], !0)));
            return null === LF ? {
              ok: !1,
              error: pF("worldSocial:changeFailed")
            } : "error" in LF ? {
              ok: !1,
              error: pF(LF.error)
            } : (0, sF.i)(LF.notFound, FF) ? {
              ok: !1,
              error: pF("lobbyManage:noPlayerCalled", {
                playerName: FF
              })
            } : {
              ok: !0
            }
          },
          statusOf: FF => yF.statusOf(`whitelist:${FF.toLowerCase()}`)
        }), "public" === (null === uF || void 0 === uF ? void 0 : uF.visibility) && null !== eF.listing && (0, kF.jsx)(xF, {
          manage: yF,
          listing: eF.listing
        })]
      })
    }

    function LL(FF) {
      var LF;
      let {
        manage: yF,
        lobbyName: EF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), {
        state: ZF
      } = yF, pF = (0, uF.e)(), HF = null !== (LF = ZF.whitelist) && void 0 !== LF ? LF : [];
      return (0, kF.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, kF.jsxs)(cF.e, {
          className: "LobbyManageBox",
          children: [(0, kF.jsx)(bF.f, {
            label: UF("worldSocial:whoCanJoin")
          }), (0, kF.jsx)("div", {
            className: "LobbyManageModeText",
            children: UF(`worldSocial:${ZF.visibility}`)
          })]
        }), "whitelist" === ZF.visibility && ZF.you.canEditWhitelist && (0, kF.jsx)(YF, {
          state: ZF,
          lobbyName: EF,
          listed: HF,
          isListed: FF => {
            var LF;
            return null !== (LF = pF.get(FF.toLowerCase())) && void 0 !== LF ? LF : (0, sF.i)(HF, FF)
          },
          rM: (FF, LF) => {
            (0, VF.reportAnalyticsClick)(LF ? {
              id: "lobby_manage.whitelist_add",
              value: "Kr"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const EF = FF.toLowerCase();
            pF.hold(EF, LF, yF.send(LF ? {
              type: "whitelistAdd",
              names: [FF]
            } : {
              type: "whitelistRemove",
              name: FF
            }, `whitelist:${EF}`))
          },
          cD: async FF => {
            (0, VF.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const LF = await yF.send({
              type: "whitelistAdd",
              names: [FF]
            }, "whitelist-field");
            return LF.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, kF.jsx)(tF.b, {
                text: LF.message
              })
            }
          },
          statusOf: FF => yF.statusOf(`whitelist:${FF.toLowerCase()}`)
        }), "public" === ZF.visibility && null !== ZF.listing && (0, kF.jsx)(xF, {
          manage: yF,
          listing: ZF.listing
        })]
      })
    }
    var yL = yF(10365),
      EL = yF(1803);
    const VL = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const UL = (0, EF.memo)((function(FF) {
      var LF;
      let {
        rule: yF,
        value: EF,
        status: VF,
        pending: UF,
        hiddenNames: ZF,
        L_: pF,
        onAction: uF
      } = FF;
      const {
        t: HF
      } = (0, rF.H)(), NF = FF => pF(yF, FF), AF = (FF, LF) => {
        uF(yF, FF, LF)
      }, CF = (0, fF.c)(HF, yF.label, ZF), JF = yF.info ? (0, fF.c)(HF, yF.info, ZF) : void 0, GF = yF.placeholder ? (0, fF.c)(HF, yF.placeholder, ZF) : void 0, eF = (null !== (LF = yF.options) && void 0 !== LF ? LF : []).map((FF => ({
        value: FF.value,
        label: (0, fF.c)(HF, FF.label, ZF)
      }))), bF = Math.max(0, ...eF.map((FF => function(FF) {
        let LF = 0;
        for (const yF of FF) LF += VL.test(yF) ? 2 : 1;
        return LF
      }(FF.label)))), QF = VF && (0, kF.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, kF.jsx)(PF, {
          status: VF
        })
      }), MF = (0, kF.jsxs)("div", {
        className: "SliderText",
        children: [CF, void 0 !== JF && (0, kF.jsx)(EL.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: JF
        })]
      });
      return "toggle" === yF.kind ? (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(yL.e, {
          label: CF,
          checked: !0 === EF,
          circleInfoText: JF,
          disabled: UF,
          onClick: NF
        }), QF]
      }) : "choice" === yF.kind && eF.length <= 3 ? (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(yL.f, {
          label: CF,
          options: eF,
          value: String(EF),
          circleInfoText: JF,
          onChange: NF
        }), QF]
      }) : (0, kF.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [MF, "choice" === yF.kind && (0, kF.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": bF
          },
          children: (0, kF.jsx)(gF.b, {
            options: eF,
            value: String(EF),
            disabled: UF,
            revealOnOpen: !0,
            onChange: FF => {
              NF(FF.value)
            }
          })
        }), ("number" === yF.kind || "text" === yF.kind) && (0, kF.jsx)(IF, {
          value: null === EF ? "" : String(EF),
          placeholder: GF,
          ariaLabel: CF,
          onSave: FF => {
            const LF = FF.trim(),
              EF = Number(LF);
            return NF("number" === yF.kind && "" !== LF && Number.isFinite(EF) ? EF : LF)
          }
        }), "action" === yF.kind && (0, kF.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [eF.length > 3 && (0, kF.jsx)(gF.b, {
            options: eF,
            value: {
              value: "",
              label: null !== GF && void 0 !== GF ? GF : CF
            },
            disabled: UF,
            revealOnOpen: !0,
            onChange: FF => {
              AF(FF.value)
            }
          }), eF.length > 0 && eF.length <= 3 && eF.map((FF => (0, kF.jsx)(vF.e, {
            className: "SmallTextLight",
            disabled: UF,
            onClick: () => {
              AF(FF.value)
            },
            children: FF.label
          }, FF.value))), 0 === eF.length && (0, kF.jsx)(vF.e, {
            className: "SmallTextLight",
            disabled: UF,
            onClick: () => {
              AF()
            },
            children: null !== GF && void 0 !== GF ? GF : CF
          })]
        }), "names" === yF.kind && (0, kF.jsx)(ZL, {
          names: Array.isArray(EF) ? EF : [],
          pending: UF,
          onAction: AF
        }), QF]
      })
    }));

    function ZL(FF) {
      let {
        names: LF,
        pending: yF,
        onAction: VF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), ZF = (0, EF.useRef)(null), [pF, uF] = (0, EF.useState)(""), HF = () => {
        const FF = pF.trim();
        "" !== FF && (VF(FF, "add"), ZF.current && (ZF.current.value = ""), uF(""))
      };
      return (0, kF.jsxs)("div", {
        className: "LobbyManageNames",
        children: [LF.map((FF => (0, kF.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, kF.jsx)("span", {
            className: "LobbyManageNameText",
            children: FF
          }), (0, kF.jsx)(vF.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: UF("lobbyManage:removeName", {
              name: FF
            }),
            disabled: yF,
            onClick: () => {
              VF(FF, "remove")
            },
            children: (0, kF.jsx)(CF.b, {
              name: "xmark"
            })
          })]
        }, FF))), (0, kF.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, kF.jsx)(XF.e, {
            domRef: ZF,
            placeholderText: UF("lobbyManage:namePlaceholder"),
            ariaLabel: UF("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: FF => {
              uF(FF)
            },
            onEnter: HF
          }), (0, kF.jsx)(vF.e, {
            className: "SmallTextLight",
            disabled: yF || "" === pF.trim(),
            onClick: HF,
            children: UF("lobbyManage:addHere")
          })]
        })]
      })
    }
    const pL = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function uL(FF, LF) {
      return pL.map((yF => {
        let {
          group: EF,
          title: VF
        } = yF;
        const UF = FF.filter((FF => FF.group === EF && void 0 === FF.parent)).map((yF => {
          const EF = !0 === LF(yF) ? FF.filter((FF => FF.parent === yF.key)) : [];
          return {
            rule: yF,
            children: EF
          }
        }));
        return {
          group: EF,
          title: VF,
          items: UF
        }
      }))
    }

    function HL(FF) {
      return FF.flatMap((FF => {
        let {
          items: LF
        } = FF;
        return LF.flatMap((FF => {
          let {
            rule: LF,
            children: yF
          } = FF;
          return [LF, ...yF]
        }))
      }))
    }

    function NL(FF) {
      let {
        manage: LF,
        rowsShown: yF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), ZF = (0, eF.i)("hiddenPlayerNames"), {
        rules: pF
      } = LF.state, HF = (0, uF.e)(), NF = FF => {
        const LF = HF.get(FF.key);
        return void 0 === LF ? FF.value : LF
      }, AF = uL(pF, NF), [CF] = (0, EF.useState)((() => HL(AF).map((FF => FF.key)))), JF = yF === 1 / 0 ? null : new Set(CF.slice(0, yF)), GF = FF => null === JF || JF.has(FF.key), {
        hold: vF
      } = HF, QF = (0, EF.useCallback)(((FF, yF) => {
        (0, VF.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: FF.key
        });
        const EF = LF.send({
          type: "setRule",
          key: FF.key,
          value: yF
        }, `rule:${FF.key}`);
        return vF(FF.key, yF, EF), EF
      }), [LF, vF]), MF = (0, EF.useCallback)(((FF, yF, EF) => {
        (0, VF.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: FF.key
        }), LF.send({
          type: "ruleAction",
          key: FF.key,
          ...void 0 === yF ? {} : {
            arg: yF
          },
          ...void 0 === EF ? {} : {
            op: EF
          }
        }, `rule:${FF.key}`, void 0 === EF ? UF("lobbyManage:setJustNow") : void 0)
      }), [LF, UF]), wF = FF => {
        const yF = `rule:${FF.key}`;
        return (0, kF.jsx)(UL, {
          rule: FF,
          value: NF(FF),
          status: LF.statusOf(yF),
          pending: LF.isPending(yF),
          hiddenNames: ZF,
          L_: QF,
          onAction: MF
        }, FF.key)
      };
      return (0, kF.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: AF.map((FF => {
          let {
            group: LF,
            title: yF,
            items: VF
          } = FF;
          const ZF = VF.filter((FF => {
            let {
              rule: LF
            } = FF;
            return GF(LF)
          }));
          return 0 === ZF.length ? null : (0, kF.jsxs)(EF.Fragment, {
            children: [(0, kF.jsx)(bF.f, {
              label: UF(yF)
            }), ZF.map((FF => {
              let {
                rule: LF,
                children: yF
              } = FF;
              return 0 === yF.length ? wF(LF) : (0, kF.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [wF(LF), yF.filter(GF).map(wF)]
              }, LF.key)
            }))]
          }, LF)
        }))
      })
    }
    var rL = yF(39078),
      AL = yF(39073);

    function CL(FF) {
      let {
        sectionRef: LF,
        held: yF,
        heading: EF,
        children: VF
      } = FF;
      return (0, kF.jsxs)("section", {
        ref: LF,
        className: "ScrollSection",
        "data-pad-initial-area": yF || void 0,
        children: [EF && (0, kF.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": yF || void 0,
          "data-pad-unavailable": yF || void 0,
          children: (0, kF.jsx)(bF.f, {
            label: EF
          })
        }), VF]
      })
    }
    var JL = yF(44607);
    const GL = {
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
      eL = 5,
      bL = (0, EF.memo)((function(FF) {
        let {
          page: LF,
          manage: yF,
          leaderboard: VF,
          focusRequest: UF,
          onFocused: ZF,
          ruleRowsShown: pF
        } = FF;
        return "leaderboard" === LF ? (0, kF.jsx)(EF.Suspense, {
          fallback: (0, kF.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, kF.jsx)(JF.c, {})
          }),
          children: VF
        }) : "joining" === LF ? (0, kF.jsx)(iF, {
          manage: yF
        }) : "rules" === LF ? (0, kF.jsx)(NL, {
          manage: yF,
          rowsShown: pF
        }) : (0, kF.jsx)(mF, {
          manage: yF,
          focusRequest: UF,
          onFocused: ZF
        })
      }));

    function vL(FF) {
      let {
        page: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)(), EF = GL[LF];
      return (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(CF.b, {
          name: EF.icon
        }), " ", yF(EF.title)]
      })
    }

    function QL(FF) {
      var LF;
      const {
        t: yF
      } = (0, rF.H)(), {
        pages: UF,
        landing: ZF
      } = FF, pF = (0, EF.useRef)(null), uF = (0, EF.useRef)(null), HF = (0, EF.useRef)(null), [CF] = (0, EF.useState)(null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.page) && void 0 !== LF ? LF : null), JF = null !== CF && UF.includes(CF) ? [CF, ...UF.filter((FF => FF !== CF))] : UF, [eF] = (0, EF.useState)((() => {
        const LF = HL(uL(FF.manage.state.rules, (FF => FF.value)));
        return Math.max(1, Math.ceil(LF.length / eL))
      })), bF = JF.flatMap((FF => "rules" === FF ? Array(eF).fill(FF) : [FF])), vF = function(FF, LF) {
        const [yF, VF] = (0, EF.useState)(FF), UF = yF >= LF;
        return UF && yF !== 1 / 0 && VF(1 / 0), (0, EF.useLayoutEffect)((() => {
          if (UF) return;
          let FF = !0;
          return (0, GF.f)().then((() => {
            FF && VF((FF => FF + 1))
          })), () => {
            FF = !1
          }
        }), [yF, UF]), UF ? 1 / 0 : yF
      }(1, bF.length), QF = bF.slice(0, vF), MF = new Set(QF), wF = vF < bF.length, aF = wF ? QF.filter((FF => "rules" === FF)).length * eL : 1 / 0, RF = (0, EF.useRef)(FF.focusRequest);
      RF.current = FF.focusRequest;
      const qF = (0, JL.b)({
          pages: UF,
          bodyRef: pF,
          innerRef: uF,
          tabsRef: HF,
          mountedCount: vF,
          lastMounted: wF ? bF[vF - 1] : null,
          placeFocused: FF => {
            const LF = document.activeElement,
              yF = RF.current,
              EF = null === yF ? null : FF.querySelector(`[data-lobby-manage-row="${CSS.escape(yF.name)}"]`);
            return !!(LF instanceof HTMLElement && null !== EF && void 0 !== EF && EF.contains(LF)) && (LF.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        gF = FF => {
          (0, VF.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: FF
          }), qF.jumpTo(FF)
        };
      (0, EF.useLayoutEffect)((() => {
        null !== ZF && UF.includes(ZF.page) && gF(ZF.page)
      }), [null === ZF || void 0 === ZF ? void 0 : ZF.seq]);
      const {
        onFocused: fF
      } = FF, {
        placeHeld: tF
      } = qF, XF = (0, EF.useCallback)((FF => {
        tF(), fF(FF)
      }), [fF]);
      return (0, kF.jsx)(AL.c, {
        children: (0, kF.jsxs)("div", {
          ref: pF,
          className: "LobbyManage",
          ...qF.scrollerProps,
          children: [UF.length > 1 && (0, kF.jsx)(rL.b, {
            tabs: UF.map((FF => ({
              value: FF,
              icon: GL[FF].icon,
              label: yF(GL[FF].title)
            }))),
            value: qF.lit,
            ariaLabel: yF("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: gF,
            rowRef: HF
          }), (0, kF.jsx)(AF.e, {}), (0, kF.jsx)("div", {
            ref: uF,
            className: NF()("ScrollSections", {
              Staging: wF
            }),
            children: UF.filter((FF => MF.has(FF))).map((LF => (0, kF.jsx)(CL, {
              sectionRef: qF.sectionRef(LF),
              held: LF === qF.held,
              heading: UF.length > 1 && (0, kF.jsx)(vL, {
                page: LF
              }),
              children: (0, kF.jsx)(bL, {
                page: LF,
                manage: FF.manage,
                leaderboard: FF.leaderboard,
                focusRequest: FF.focusRequest,
                onFocused: XF,
                ruleRowsShown: "rules" === LF ? aF : 1 / 0
              })
            }, LF)))
          })]
        })
      })
    }

    function ML(FF) {
      return void 0 === (null === FF || void 0 === FF ? void 0 : FF.page) ? null : {
        page: FF.page,
        seq: FF.seq
      }
    }

    function wL(FF) {
      let {
        leaderboard: LF
      } = FF;
      const yF = (0, uF.b)(),
        HF = (0, pF.h)((0, UF.b)()),
        NF = (0, ZF.l)(),
        [rF, AF] = (0, EF.useState)((() => ML(NF))),
        [CF, JF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        null === NF && (0, VF.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, EF.useEffect)((() => {
        null !== NF && (AF((FF => (null === FF || void 0 === FF ? void 0 : FF.seq) === NF.seq ? FF : ML(NF))), void 0 !== NF.focusName && "players" === NF.page ? JF({
          name: NF.focusName,
          seq: NF.seq
        }) : (0, ZF.h)(NF.seq))
      }), [null === NF || void 0 === NF ? void 0 : NF.seq]), null === yF ? null : (0, kF.jsx)(QL, {
        pages: (0, pF.g)(yF.state, HF),
        manage: yF,
        leaderboard: LF,
        focusRequest: CF,
        onFocused: ZF.h,
        landing: rF
      })
    }
  },
  42287: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      h: () => uF
    });
    var EF = yF(1965),
      VF = yF(2669),
      UF = yF(2639);
    const ZF = 1e4;
    let pF = 0;

    function uF(FF) {
      const LF = ++pF;
      return new Promise((yF => {
        const pF = LF => {
            uF(), clearTimeout(HF), !1 === (null === LF || void 0 === LF ? void 0 : LF.ok) && (0, EF.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: FF.type
            }), yF(LF)
          },
          uF = VF.c.subscribe("lobbyManage", (FF => {
            const yF = function(FF, LF) {
              var yF;
              return null !== (yF = null === FF || void 0 === FF ? void 0 : FF.results.find((FF => FF.requestId === LF))) && void 0 !== yF ? yF : null
            }(FF, LF);
            null !== yF && pF(yF)
          })),
          HF = setTimeout((() => {
            pF(null)
          }), ZF);
        UF.gameBridge.send("lobbyManage", {
          ...FF,
          requestId: LF
        })
      }))
    }
    const HF = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class NF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF;
        this.onChange = FF, this.sendAction = LF, this.pending = new Map, this.statuses = new Map
      }
      send(FF, LF, yF) {
        var EF;
        return this.statuses.delete(LF), this.pending.set(LF, (null !== (EF = this.pending.get(LF)) && void 0 !== EF ? EF : 0) + 1), this.sendAction(FF).then((FF => {
          var EF;
          const VF = null !== FF && void 0 !== FF ? FF : {
              requestId: -1,
              ok: !1,
              message: HF
            },
            UF = (null !== (EF = this.pending.get(LF)) && void 0 !== EF ? EF : 1) - 1;
          UF > 0 ? this.pending.set(LF, UF) : this.pending.delete(LF);
          const ZF = !VF.ok || VF.message.length > 0 ? VF.message : null === yF ? null : [yF];
          return null !== ZF && this.statuses.set(LF, {
            ok: VF.ok,
            text: ZF,
            until: Date.now() + 4e3
          }), this.onChange(), VF
        }))
      }
      show(FF, LF) {
        this.statuses.set(FF, {
          ...LF,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(FF) {
        for (const [LF, yF] of this.statuses) yF.until <= FF && this.statuses.delete(LF)
      }
      nextDeadline() {
        let FF = null;
        for (const yF of this.statuses.values()) {
          var LF;
          FF = Math.min(null !== (LF = FF) && void 0 !== LF ? LF : 1 / 0, yF.until)
        }
        return FF
      }
      statusOf(FF, LF) {
        const yF = this.statuses.get(FF);
        return !yF || yF.until <= LF ? null : {
          ok: yF.ok,
          text: yF.text
        }
      }
      isPending(FF) {
        return this.pending.has(FF)
      }
    }
  },
  42808: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      g: () => ZF
    });
    var EF = yF(439),
      VF = yF(1469);

    function UF(FF, LF, yF) {
      return LF.map((LF => {
        if ("string" === typeof LF) return LF;
        const EF = "str" in LF ? LF.str : LF;
        return "string" === typeof EF ? EF : "entityName" in EF ? EF.entityName : "translationKey" in EF ? FF(EF.translationKey, (0, VF.r)(EF.params, yF)) : ""
      })).join("")
    }

    function ZF(FF, LF, yF, UF, ZF) {
      return ZF - UF < 6e4 ? FF(`${yF}JustNow`) : FF(yF, {
        time: (0, EF.T)((0, VF.q)(LF, yF), UF, ZF)
      })
    }
  },
  42289: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      g: () => rF,
      h: () => NF,
      i: () => HF,
      k: () => ZF,
      n: () => EF,
      o: () => UF
    });
    const EF = 2;

    function VF(FF, LF, yF) {
      const EF = FF.filter((FF => FF.name !== LF)),
        VF = EF.filter((FF => "none" === FF.role)).sort(((FF, LF) => LF.at - FF.at)),
        UF = EF.filter((FF => "none" !== FF.role)).sort(((FF, LF) => yF.indexOf(FF.role) - yF.indexOf(LF.role) || LF.at - FF.at));
      return [...FF.some((FF => FF.name === LF)) && null !== LF ? [LF] : [], ...[...VF, ...UF].map((FF => FF.name))]
    }

    function UF(FF, LF) {
      const yF = FF.banned.map((FF => FF.name)),
        EF = new Set(yF);
      return {
        here: VF(FF.here, LF, FF.roles.map((FF => FF.role))),
        away: FF.away.filter((FF => !EF.has(FF.name))).map((FF => FF.name)),
        banned: yF
      }
    }

    function ZF(FF, LF, yF) {
      const EF = new Set([...FF.here, ...FF.away, ...FF.banned]),
        VF = UF(LF, yF),
        ZF = LF => {
          const yF = VF[LF].filter((FF => !EF.has(FF)));
          for (const FF of yF) EF.add(FF);
          return [...FF[LF], ...yF]
        };
      return {
        here: ZF("here"),
        away: ZF("away"),
        banned: ZF("banned")
      }
    }

    function pF(FF, LF) {
      const yF = FF.here.find((FF => FF.name === LF));
      if (yF) return {
        section: "here",
        player: yF
      };
      const EF = FF.banned.find((FF => FF.name === LF));
      if (EF) return {
        section: "banned",
        bannedAt: EF.at
      };
      const VF = FF.away.find((FF => FF.name === LF));
      return VF ? {
        section: "away",
        player: VF
      } : {
        section: "gone"
      }
    }
    const uF = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function HF(FF) {
      const LF = FF.can.roles.filter((LF => "none" !== LF || "none" !== FF.role));
      return LF.some((LF => LF !== FF.role)) ? LF : []
    }

    function NF(FF, LF) {
      if ("banned" === FF.section) return {
        ...uF,
        unban: !0
      };
      if ("gone" === FF.section) return uF;
      const {
        player: yF
      } = FF, EF = "here" === FF.section, VF = HF(yF), UF = EF && LF && null !== yF.gamemode && yF.can.gamemode;
      return {
        gamemode: UF,
        roles: VF,
        fixedRole: 0 !== VF.length || "none" === yF.role && !UF ? null : yF.role,
        kick: EF && yF.can.kick,
        ban: yF.can.ban,
        unban: !1
      }
    }

    function rF(FF, LF) {
      return FF.here.filter((FF => FF.name !== LF && "none" === FF.role && FF.can.kick)).length
    }
  },
  42638: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => pF
    });
    var EF = yF(70),
      VF = yF(4224),
      UF = yF(42287);

    function ZF() {
      const FF = (0, VF.j)("lobbyManage"),
        [LF, yF] = (0, EF.useReducer)((FF => FF + 1), 0),
        [ZF] = (0, EF.useState)((() => new UF.e(yF)));
      return (0, EF.useEffect)((() => {
        const FF = ZF.nextDeadline();
        if (null === FF) return;
        const LF = setTimeout((() => {
          ZF.expire(Date.now()), yF()
        }), Math.max(0, FF - Date.now()));
        return () => {
          clearTimeout(LF)
        }
      })), (0, EF.useMemo)((() => null === FF ? null : {
        state: FF,
        send: (FF, LF, EF) => {
          const VF = ZF.send(FF, LF, null !== EF && void 0 !== EF ? EF : null);
          return yF(), VF
        },
        statusOf: FF => ZF.statusOf(FF, Date.now()),
        showStatus: (FF, LF) => {
          ZF.show(FF, LF)
        },
        isPending: FF => ZF.isPending(FF)
      }), [FF, LF, ZF])
    }

    function pF() {
      const [FF, LF] = (0, EF.useState)(new Map);
      return {
        get: LF => FF.get(LF),
        hold: (0, EF.useCallback)(((FF, yF, EF) => {
          LF((LF => new Map(LF).set(FF, yF))), EF.then((() => {
            LF((LF => {
              const yF = new Map(LF);
              return yF.delete(FF), yF
            }))
          }))
        }), [])
      }
    }
  },
  44607: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(70);

    function VF(FF) {
      let {
        pages: LF,
        bodyRef: yF,
        innerRef: VF,
        tabsRef: UF,
        mountedCount: ZF,
        lastMounted: pF,
        placeFocused: uF
      } = FF;
      const HF = (0, EF.useRef)(new Map),
        [NF, rF] = (0, EF.useState)(null),
        AF = (0, EF.useRef)(NF),
        CF = (0, EF.useRef)(0),
        [JF, GF] = (0, EF.useState)(LF[0]),
        eF = null !== NF && void 0 !== NF ? NF : LF.includes(JF) ? JF : LF[0],
        bF = (0, EF.useRef)(uF);
      bF.current = uF;
      const vF = FF => {
          AF.current = FF, rF(FF)
        },
        QF = FF => {
          var LF;
          const EF = yF.current,
            VF = HF.current.get(FF);
          void 0 !== VF && (!0 !== (null === (LF = bF.current) || void 0 === LF ? void 0 : LF.call(bF, VF)) && (null === VF.previousElementSibling ? EF.scrollTop = 0 : VF.scrollIntoView({
            block: "start"
          })), CF.current = EF.scrollTop)
        },
        MF = () => {
          null !== AF.current && QF(AF.current)
        },
        wF = () => {
          const FF = yF.current,
            EF = FF.getBoundingClientRect().top,
            VF = LF.map((FF => {
              var LF, yF;
              return (null !== (LF = null === (yF = HF.current.get(FF)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().top) && void 0 !== LF ? LF : 1 / 0) - EF
            })),
            UF = null === pF && FF.scrollTop + FF.clientHeight >= FF.scrollHeight - 1;
          GF(LF[function(FF, LF) {
            if (LF) return FF.length - 1;
            const yF = FF.findLastIndex((FF => FF <= 1));
            return Math.max(0, yF)
          }(VF, UF)])
        },
        aF = () => {
          null !== AF.current && (vF(null), wF())
        };
      (0, EF.useLayoutEffect)((() => {
        null === AF.current || LF.includes(AF.current) || aF()
      })), (0, EF.useLayoutEffect)((() => {
        const FF = AF.current;
        null !== FF && (null === pF || LF.indexOf(pF) < LF.indexOf(FF)) && QF(FF)
      }), [ZF]), (0, EF.useEffect)((() => {
        const FF = new ResizeObserver(MF);
        return FF.observe(yF.current), FF.observe(VF.current), () => {
          FF.disconnect()
        }
      }), []);
      const RF = (0, EF.useRef)(new Map);
      return {
        lit: eF,
        held: NF,
        jumpTo: FF => {
          vF(FF), QF(FF)
        },
        placeHeld: MF,
        sectionRef: FF => {
          let LF = RF.current.get(FF);
          return void 0 === LF && (LF = LF => {
            LF ? HF.current.set(FF, LF) : HF.current.delete(FF)
          }, RF.current.set(FF, LF)), LF
        },
        scrollerProps: {
          onScroll: () => {
            null === AF.current ? wF() : Math.abs(yF.current.scrollTop - CF.current) > 1 && aF()
          },
          onClick: FF => {
            var LF;
            null !== (LF = UF.current) && void 0 !== LF && LF.contains(FF.target) || aF()
          },
          onFocus: FF => {
            var LF;
            const yF = null === AF.current ? null : HF.current.get(AF.current);
            !yF || yF.contains(FF.target) || null !== (LF = UF.current) && void 0 !== LF && LF.contains(FF.target) || aF()
          }
        }
      }
    }
  },
  42546: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(2289),
      pF = yF(1936),
      uF = yF(1945),
      HF = yF(1824),
      NF = yF(1343);

    function rF(FF) {
      let {
        label: LF,
        icon: yF,
        placeholder: VF,
        onSubmit: rF
      } = FF;
      const AF = (0, EF.useRef)(null),
        [CF, JF] = (0, EF.useState)(""),
        [GF, eF] = (0, EF.useState)("Enter"),
        [bF, vF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        if ("Success" !== GF && "Error" !== GF) return;
        const FF = setTimeout((() => {
          "Success" === GF && AF.current && (AF.current.value = "", JF("")), eF("Enter")
        }), "Success" === GF ? 1e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [GF]);
      const QF = () => {
        const FF = CF.trim();
        "" !== FF && "Enter" === GF && (eF("Loading"), rF(FF).then((FF => {
          AF.current && ("error" in FF ? null === FF.error ? eF("Enter") : (vF(FF.error), eF("Error")) : eF("Success"))
        })))
      };
      return (0, NF.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: FF => {
          FF.target === AF.current && "Escape" !== FF.key && FF.stopPropagation()
        },
        children: [(0, NF.jsxs)("div", {
          className: UF()("AddFriendBodyOverlay", `AddFriendBodyOverlay${GF}`),
          children: ["Loading" === GF && (0, NF.jsx)(uF.c, {}), "Success" === GF && (0, NF.jsx)(HF.b, {
            name: "check"
          }), "Error" === GF && bF]
        }), (0, NF.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, NF.jsx)(ZF.e, {
            className: "PlayerSearchInput",
            domRef: AF,
            maxLength: 32,
            placeholderText: VF,
            ariaLabel: VF,
            stopPropagation: !1,
            onValueChange: FF => {
              JF(FF)
            },
            onEnter: QF
          }), (0, NF.jsxs)(pF.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== GF || "" === CF.trim(),
            onClick: QF,
            children: [(0, NF.jsx)(HF.b, {
              name: yF
            }), " ", LF]
          })]
        })]
      })
    }
  },
  42534: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(1343);
    const HF = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      NF = ["unlisted", "public", "whitelist", "private"];

    function rF(FF) {
      let {
        visibility: LF,
        onPick: yF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), rF = (0, EF.useRef)([]);
      return (0, uF.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": VF("worldSocial:whoCanJoin"),
        children: NF.map(((FF, EF) => {
          const ZF = FF === LF;
          return (0, uF.jsxs)("button", {
            ref: FF => {
              rF.current[EF] = FF
            },
            type: "button",
            className: UF()("WorldSocialTile", {
              WorldSocialTileSelected: ZF
            }),
            "aria-pressed": ZF,
            tabIndex: ZF ? 0 : -1,
            onKeyDown: FF => {
              ((FF, LF) => {
                const yF = "ArrowRight" === FF.key || "ArrowDown" === FF.key ? 1 : "ArrowLeft" === FF.key || "ArrowUp" === FF.key ? -1 : 0;
                var EF;
                0 !== yF && (FF.preventDefault(), null === (EF = rF.current[(LF + yF + NF.length) % NF.length]) || void 0 === EF || EF.focus())
              })(FF, EF)
            },
            onClick: () => {
              yF(FF)
            },
            children: [(0, uF.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, uF.jsx)(pF.b, {
                name: HF[FF]
              })
            }), (0, uF.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, uF.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: VF(`worldSocial:${FF}`)
              }), (0, uF.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: VF(`worldSocial:${FF}Description`)
              })]
            })]
          }, FF)
        }))
      })
    }
  },
  42541: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(1469),
      VF = yF(5392),
      UF = yF(6751),
      ZF = yF(1343);

    function pF(FF) {
      let {
        Kr: LF,
        children: yF,
        ...pF
      } = FF;
      const {
        t: uF
      } = (0, EF.H)();
      return (0, ZF.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          LF.onChange(!LF.on)
        },
        children: (0, ZF.jsx)(VF.g, {
          ...pF,
          opensProfileCard: !1,
          children: (0, ZF.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: FF => {
              FF.stopPropagation()
            },
            children: [yF, (0, ZF.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, ZF.jsx)(UF.e, {
                checked: LF.on,
                disabled: !1,
                ariaLabel: uF("worldSocial:letJoin", {
                  playerName: pF.playerSocialPreview.name
                }),
                onChange: FF => {
                  LF.onChange(FF.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42531: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => vF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(2194),
      uF = yF(104),
      HF = yF(15),
      NF = yF(1965),
      rF = yF(5446),
      AF = yF(6666),
      CF = yF(39152),
      JF = yF(1936),
      GF = yF(1824),
      eF = yF(1546),
      bF = yF(1343);

    function vF(FF) {
      let {
        worldCode: LF,
        message: yF,
        discordInvite: VF,
        pending: vF
      } = FF;
      const {
        t: QF
      } = (0, ZF.H)(), {
        isTouchScreen: MF
      } = (0, HF.k)(["isTouchScreen"]), [wF] = (0, EF.useState)(MF), aF = uF.featureFlags.canUseInviteLinks || (0, rF.b)(), RF = (0, CF.g)(aF && null === yF), [qF, gF] = (0, rF.n)(), fF = (0, EF.useRef)(null);
      if (null !== yF) return (0, bF.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, bF.jsx)(GF.b, {
          name: "lock"
        }), (0, bF.jsx)("span", {
          children: yF
        })]
      });
      const tF = aF ? RF : LF,
        XF = wF && aF && (0, rF.f)(),
        kF = FF => {
          null !== tF && (0, rF.j)(tF, {
            useShareSheet: FF,
            shareText: QF("socialBar:worldLinkShareText"),
            onOutcome: FF => {
              if ((0, NF.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== FF || aF ? FF : "code"
                }), "copied" === FF) gF();
              else if ("failed" === FF) {
                var LF;
                null === (LF = fF.current) || void 0 === LF || LF.focus(), pF.g.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, bF.jsxs)("div", {
        className: UF()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: XF
        }),
        children: [!aF && (0, bF.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: QF("worldSocial:worldCode")
        }), (0, bF.jsx)(eF.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: fF,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== tF && void 0 !== tF ? tF : "",
          "aria-label": QF(aF ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, bF.jsxs)(JF.d, {
          className: "WorldSocialCopy",
          disabled: vF || null === tF,
          onClick: () => {
            kF(!1)
          },
          children: [(0, bF.jsx)(GF.b, {
            name: qF ? "check" : "copy"
          }), " ", QF(qF ? "general:copied" : "general:copy")]
        }), VF && (0, bF.jsxs)(JF.d, {
          className: "WorldSocialCopy",
          disabled: vF,
          onClick: AF.openDiscordInvite,
          children: [(0, bF.jsx)(GF.b, {
            name: "user-plus"
          }), " ", QF("general:invite")]
        }), XF && (0, bF.jsxs)(JF.d, {
          className: "WorldSocialShare",
          disabled: vF || null === tF,
          onClick: () => {
            kF(!0)
          },
          children: [(0, bF.jsx)(GF.b, {
            name: "up-from-bracket"
          }), " ", QF("worldSocial:share")]
        })]
      })
    }
  },
  42537: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => CF,
      g: () => AF,
      h: () => rF
    });
    var EF = yF(681),
      VF = yF(1469),
      UF = yF(2184),
      ZF = yF(5392),
      pF = yF(4887),
      uF = yF(1936),
      HF = yF(42541),
      NF = yF(1343);

    function rF(FF, LF) {
      var yF;
      return {
        isError: !1,
        name: FF,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== LF && void 0 !== LF ? LF : {},
        nameColour: null !== (yF = null === LF || void 0 === LF ? void 0 : LF.nameColour) && void 0 !== yF ? yF : EF.b,
        location: {
          status: "offline"
        }
      }
    }

    function AF(FF) {
      let {
        player: LF,
        isFriend: yF = !1,
        status: EF,
        showLocation: uF = void 0 === EF,
        Kr: rF,
        onSendFriendRequest: AF,
        actions: CF,
        zIndex: JF
      } = FF;
      const {
        t: GF
      } = (0, VF.H)();
      let eF = EF;
      null !== rF && void 0 !== rF && rF.on && (eF = (0, NF.jsxs)(NF.Fragment, {
        children: [null !== EF && void 0 !== EF ? EF : (0, NF.jsx)(pF.e, {
          socialPreview: LF
        }), (0, NF.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", GF("worldSocial:canJoin")]
        })]
      }));
      const bF = {
        playerSocialPreview: LF,
        isFriend: yF,
        hideFriendBadge: !0,
        onFriendRemoved: yF ? FF => {
          UF.e.removeFriendFromState(FF)
        } : void 0,
        status: eF,
        showLocation: uF,
        onSendFriendRequest: AF,
        zIndex: JF
      };
      return rF ? (0, NF.jsx)(HF.d, {
        ...bF,
        Kr: rF,
        children: CF
      }) : (0, NF.jsx)(ZF.g, {
        ...bF,
        opensProfileCard: !1,
        children: CF || void 0
      })
    }

    function CF(FF) {
      let {
        row: LF,
        Kr: yF,
        canInvite: EF,
        pending: UF,
        invited: ZF,
        onInvite: pF,
        zIndex: HF
      } = FF;
      const {
        t: rF
      } = (0, VF.H)(), CF = "online" === LF.place ? uF.d : uF.e;
      return (0, NF.jsx)(AF, {
        player: LF.friend,
        isFriend: !0,
        status: "here" === LF.place ? rF("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Kr: yF,
        zIndex: HF,
        actions: EF && (0, NF.jsx)(CF, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: UF || ZF,
          onClick: pF,
          ariaLabel: `${rF("worldSocial:invite")} ${LF.friend.name}`,
          children: rF(ZF ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42518: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF,
      g: () => uF,
      j: () => CF
    });
    var EF = yF(70),
      VF = yF(3086),
      UF = yF(2669),
      ZF = yF(1379),
      pF = yF(2194);

    function uF(FF) {
      const LF = {
        lobbyName: FF,
        answer: null,
        response: VF.e.getSocialSettings(FF)
      };
      return LF.response.then((FF => {
        LF.answer = FF
      })), LF
    }
    const HF = new Map;

    function NF(FF) {
      HF.set(FF.lobbyName, FF)
    }
    const rF = new Map;

    function AF() {
      var FF, LF;
      return null !== (FF = null === (LF = ZF.userContextManager.peekCurrentUserContextOwner()) || void 0 === LF ? void 0 : LF.whamm) && void 0 !== FF ? FF : null
    }

    function CF(FF) {
      const [LF] = (0, EF.useState)((() => function(FF) {
        var LF;
        const yF = null !== (LF = HF.get(FF)) && void 0 !== LF ? LF : null;
        return null !== yF && void 0 !== yF && yF.answer && "error" in yF.answer ? null : yF
      }(FF))), [yF] = (0, EF.useState)((() => function(FF, LF) {
        if (null !== LF && void 0 !== LF && LF.answer && "settings" in LF.answer) return {
          settings: LF.answer.settings,
          cached: !1
        };
        const yF = function(FF) {
          var LF;
          if (!FF) return null;
          const yF = "owner" === FF.you.role || "coOwner" === FF.you.role;
          return {
            visibility: FF.visibility,
            canManage: yF,
            whitelist: yF ? [...null !== (LF = FF.whitelist) && void 0 !== LF ? LF : []] : []
          }
        }(UF.c.get("lobbyManage"));
        if (yF) return {
          settings: yF,
          cached: !1
        };
        const EF = rF.get(FF),
          VF = AF(),
          ZF = EF && null !== VF && EF.account === VF && !EF.settings.canManage ? EF.settings : null;
        return {
          settings: ZF,
          cached: null !== ZF
        }
      }(FF, LF))), [ZF, uF] = (0, EF.useState)(yF.settings), [NF, CF] = (0, EF.useState)(null === yF.settings || yF.cached), [JF, GF] = (0, EF.useState)(!0), eF = (0, EF.useRef)(ZF);
      eF.current = ZF;
      const bF = (0, EF.useRef)(yF.cached),
        vF = (0, EF.useRef)(0),
        QF = (0, EF.useRef)(0),
        MF = (0, EF.useRef)(!1),
        wF = (0, EF.useRef)(!0),
        aF = (0, EF.useCallback)(((LF, yF) => {
          bF.current = !1, null !== yF && yF === AF() && rF.set(FF, {
            account: yF,
            settings: LF
          })
        }), [FF]),
        RF = (0, EF.useCallback)((async LF => {
          const yF = ++vF.current,
            EF = AF(),
            UF = await (null !== LF && void 0 !== LF ? LF : VF.e.getSocialSettings(FF));
          wF.current && yF === vF.current && (GF(!1), CF(!1), "error" in UF ? bF.current && (bF.current = !1, rF.delete(FF), eF.current = null, uF(null)) : (aF(UF.settings, EF), uF(UF.settings)))
        }), [FF, aF]),
        qF = (0, EF.useCallback)((() => {
          GF(!0), RF()
        }), [RF]),
        gF = (0, EF.useCallback)((() => {
          QF.current > 0 ? MF.current = !0 : RF()
        }), [RF]);
      (0, EF.useEffect)((() => (wF.current = !0, HF.delete(FF), GF(!0), RF(null === LF || void 0 === LF ? void 0 : LF.response), () => {
        wF.current = !1
      })), [RF, FF, LF]);
      const fF = FF => {
        vF.current++, bF.current = !1, GF(!1), CF(!1), eF.current = FF, uF(FF)
      };
      return {
        settings: ZF,
        unconfirmed: NF,
        loading: JF,
        retry: qF,
        refresh: gF,
        change: async function(LF, yF) {
          let {
            quiet: EF = !1,
            onAnswer: UF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const ZF = eF.current;
          if (null === ZF) return !1;
          const uF = AF();
          fF(yF(ZF)), QF.current > 0 && (MF.current = !0), QF.current++;
          const HF = await VF.e.setSocialSettings(FF, LF);
          QF.current--;
          const NF = !("error" in HF);
          if (!wF.current) return NF;
          if (null === UF || void 0 === UF || UF(HF), EF);
          else if ("error" in HF) pF.g.showMessage({
            translationKey: HF.error
          });
          else
            for (const FF of HF.notFound) pF.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: FF
              }
            });
          if (QF.current > 0) return NF;
          const rF = MF.current;
          return MF.current = !1, !rF && "settings" in HF ? (aF(HF.settings, uF), fF(HF.settings)) : (rF || fF(ZF), RF()), NF
        }
      }
    }
  },
  42523: (FF, LF, yF) => {
    function EF(FF, LF) {
      const yF = LF.toLowerCase();
      for (const EF of FF)
        if (EF.toLowerCase() === yF) return !0;
      return !1
    }

    function VF(FF, LF, yF) {
      const VF = [],
        UF = [],
        ZF = [];
      for (const pF of FF) !pF.isError && pF.name && ("inGame" === pF.location.status && pF.location.inLobbyName === LF || EF(yF, pF.name) ? UF.push({
        friend: pF,
        place: "here"
      }) : "offline" === pF.location.status ? ZF.push({
        friend: pF,
        place: "offline"
      }) : VF.push({
        friend: pF,
        place: "online"
      }));
      return [...VF, ...UF, ...ZF]
    }

    function UF(FF, LF, yF) {
      const VF = [],
        UF = FF.flatMap((FF => "here" === FF.place ? [FF.friend.name] : []));
      for (const ZF of [...UF, ...LF]) EF(VF, ZF) || EF(yF, ZF) || VF.push(ZF);
      return VF
    }

    function ZF(FF, LF) {
      return null === FF || void 0 === FF || !FF.canManage || EF(FF.whitelist, LF) ? "none" : "whitelist" === FF.visibility ? "required" : "quiet"
    }

    function pF(FF) {
      if (null === FF) return !0;
      const {
        visibility: LF
      } = FF;
      return "public" === LF || "unlisted" === LF || "whitelist" === LF && FF.canManage
    }

    function uF(FF, LF, yF) {
      if (yF) {
        const yF = LF.filter((LF => !EF(FF.whitelist, LF)));
        return {
          ...FF,
          whitelist: [...FF.whitelist, ...yF]
        }
      }
      return {
        ...FF,
        whitelist: FF.whitelist.filter((FF => !EF(LF, FF)))
      }
    }

    function HF(FF, LF) {
      const yF = [];
      for (let EF = 0; EF < FF.length; EF += LF) yF.push(FF.slice(EF, EF + LF));
      return yF
    }
    yF.d(LF, {
      c: () => pF,
      e: () => UF,
      h: () => VF,
      i: () => EF,
      j: () => HF,
      n: () => ZF,
      o: () => uF
    })
  },
  42816: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(70),
      VF = yF(4224);

    function UF() {
      const FF = (0, VF.j)("lobbyLeaderboardInfo");
      return (0, EF.useMemo)((() => function(FF) {
        if (null === FF) return null;
        const LF = Object.entries(FF),
          yF = LF.filter((FF => {
            let [, LF] = FF;
            return void 0 !== LF
          }));
        if (yF.length === LF.length) return FF;
        const EF = Object.fromEntries(yF),
          VF = Object.keys(FF).filter((FF => !Object.hasOwn(EF, FF)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${VF.join(", ")}`), EF
      }(FF)), [FF])
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);