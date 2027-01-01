export const id = 154;
export const ids = [151, 154];
export const modules = {
  45334: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      LobbyManageView: () => HF
    });
    var IC = zC(81),
      wC = zC(2028),
      cC = zC(43454),
      gC = zC(5119),
      yC = zC(5127),
      kC = zC(43284),
      GC = zC(1420),
      vC = zC.n(GC),
      pC = zC(1598),
      nC = zC(40099),
      MC = zC(1918),
      NC = zC(2009),
      iC = zC(1252);

    function tC(CC, FC) {
      const [zC, wC] = (0, IC.useState)(CC), cC = zC >= FC;
      return cC && zC !== 1 / 0 && wC(1 / 0), (0, IC.useLayoutEffect)((() => {
        if (cC) return;
        let CC = !0;
        return (0, iC.d)().then((() => {
          CC && wC((CC => CC + 1))
        })), () => {
          CC = !1
        }
      }), [zC, cC]), cC ? 1 / 0 : zC
    }
    var JC = zC(2808),
      fC = zC(4058),
      UC = zC(1992),
      SC = zC(43071),
      PC = zC(4046),
      WC = zC(3999),
      VC = zC(2803),
      aC = zC(43187),
      HC = zC(2239),
      RC = zC(6171),
      OC = zC(43448),
      bC = zC(2715),
      xC = zC(2346),
      ZC = zC(1449);

    function EC(CC) {
      let {
        status: FC
      } = CC;
      return (0, ZC.jsx)("span", {
        className: vC()("LobbyManageStatus", {
          LobbyManageStatusRefused: !FC.ok
        }),
        children: (0, ZC.jsx)(bC.d, {
          text: FC.text
        })
      })
    }

    function QC(CC) {
      let {
        names: FC,
        cap: zC,
        filterFrom: wC,
        moreLabel: cC,
        reveal: gC = null,
        renderRow: yC
      } = CC;
      const {
        t: kC
      } = (0, pC.D)(), [GC, vC] = (0, IC.useState)(!1), [nC, NC] = (0, IC.useState)(""), iC = GC || null !== gC && FC.indexOf(gC) >= zC, tC = (iC || FC.length <= zC) && null !== wC && FC.length > wC, JC = nC.trim().toLowerCase();
      let UC = iC ? FC : FC.slice(0, zC);
      return tC && "" !== JC && (UC = UC.filter((CC => CC.toLowerCase().includes(JC)))), (0, ZC.jsxs)(ZC.Fragment, {
        children: [tC && (0, ZC.jsx)(xC.e, {
          className: "LobbyManageFilter",
          placeholderText: kC("lobbyManage:findName"),
          ariaLabel: kC("lobbyManage:findName"),
          onValueChange: CC => {
            NC(CC)
          }
        }), UC.length > 0 && (0, ZC.jsx)("div", {
          className: "PlayerRows",
          children: UC.map(((CC, FC) => yC(CC, UC.length - FC)))
        }), !iC && FC.length > zC && (0, ZC.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ZC.jsx)(fC.e, {
            label: (0, ZC.jsxs)(ZC.Fragment, {
              children: [cC, " ", (0, ZC.jsx)(MC.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              vC(!0)
            }
          })
        })]
      })
    }

    function DC(CC) {
      let {
        value: FC,
        placeholder: zC,
        ariaLabel: wC,
        maxLength: cC,
        wide: gC = !1,
        onSave: yC
      } = CC;
      const kC = (0, IC.useRef)(null),
        [GC, pC] = (0, IC.useState)(0),
        nC = (0, IC.useRef)(!0),
        MC = (0, IC.useRef)(null),
        NC = (0, IC.useRef)({
          value: FC,
          onSave: yC
        });
      NC.current = {
        value: FC,
        onSave: yC
      };
      const iC = () => {
        const CC = MC.current;
        MC.current = null, null !== CC && CC !== NC.current.value && NC.current.onSave(CC).then((() => {
          nC.current && pC((CC => CC + 1))
        }))
      };
      return (0, IC.useEffect)((() => {
        null === MC.current && kC.current && (kC.current.value = FC)
      }), [FC, GC]), (0, IC.useEffect)((() => () => {
        nC.current = !1, iC()
      }), []), (0, ZC.jsx)("div", {
        className: vC()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: gC
        }),
        onBlur: iC,
        children: (0, ZC.jsx)(xC.e, {
          domRef: kC,
          defaultValue: FC,
          placeholderText: zC,
          ariaLabel: wC,
          maxLength: cC,
          onValueChange: CC => {
            MC.current = CC
          },
          onEnter: iC
        })
      })
    }
    const uC = ["mod", "coOwner"],
      qC = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function dC(CC) {
      var FC, zC, cC, gC;
      let {
        name: yC,
        place: GC,
        openedIn: vC,
        isYou: nC,
        manage: NC,
        hiddenNames: iC,
        zIndex: tC
      } = CC;
      const {
        t: JC,
        selectedLanguage: fC
      } = (0, pC.D)(), [bC, xC] = (0, IC.useState)(null), {
        state: QC
      } = NC, DC = `player:${yC}`, dC = (0, SC.h)(GC, null !== QC.gamemodes), hC = NC.statusOf(DC), TC = NC.isPending(DC), BC = (0, kC.e)(), XC = Date.now(), mC = CC => QC.roles.find((FC => FC.role === CC)), LC = CC => {
        var FC, zC;
        return null !== (FC = null === (zC = mC(CC)) || void 0 === zC ? void 0 : zC.label) && void 0 !== FC ? FC : CC
      }, lC = CC => {
        const FC = qC[CC];
        return void 0 === FC ? void 0 : JC(FC)
      }, eC = "here" === GC.section || "away" === GC.section ? GC.player : null, sC = null !== (FC = BC.get("role")) && void 0 !== FC ? FC : null === eC || void 0 === eC ? void 0 : eC.role, jC = "here" === GC.section ? GC.player.id : null, KC = (0, VC.c)(yC), YC = null === jC ? null !== (zC = (0, WC.c)(yC)) && void 0 !== zC ? zC : (0, aC.l)(yC, null) : (0, WC.g)(jC, yC).playerSocialPreview, rC = function() {
        NC.send(...arguments)
      }, AC = (CC, FC) => {
        BC.hold("role", CC, NC.send({
          type: "setRole",
          name: yC,
          role: CC
        }, DC, FC))
      };
      let oC = null;
      if ("ban" === (null === bC || void 0 === bC ? void 0 : bC.kind)) oC = JC("lobbyManageEntry:banConfirm", {
        playerName: yC
      });
      else if ("role" === (null === bC || void 0 === bC ? void 0 : bC.kind)) {
        var CF;
        oC = `${JC("lobbyManage:roleConfirm",{playerName:yC,role:LC(bC.role)})} ${null!==(CF=lC(bC.role))&&void 0!==CF?CF:""}`
      } else if (hC) oC = (0, ZC.jsx)(EC, {
        status: hC
      });
      else if (nC) oC = JC("lobbyManage:you");
      else if ("here" === GC.section) "none" === GC.player.role && XC - GC.player.at < 6e5 && (oC = (0, OC.i)(JC, fC.code, "lobbyManage:joinedAgo", GC.player.at, XC));
      else if ("away" === GC.section) {
        if (GC.player.at > 0) {
          const CC = "kicked" === GC.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          oC = (0, OC.i)(JC, fC.code, CC, GC.player.at, XC)
        }
      } else "banned" === GC.section ? null !== GC.bannedAt && (oC = (0, OC.i)(JC, fC.code, "lobbyManage:bannedAgo", GC.bannedAt, XC)) : "banned" === vC && (oC = JC("lobbyManageEntry:unbanned"));
      return (0, ZC.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": yC,
        children: (0, ZC.jsxs)(PC.f, {
          playerSocialPreview: YC,
          isFriend: KC,
          onFriendRemoved: CC => {
            HC.b.removeFriendFromState(CC)
          },
          status: oC,
          opensProfileCard: !nC && (0, WC.j)(!0, yC, iC),
          zIndex: tC,
          children: [null !== bC && (0, ZC.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === bC.kind && (0, ZC.jsxs)(UC.V, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                xC(null), rC({
                  type: "ban",
                  name: yC
                }, DC)
              },
              children: [(0, ZC.jsx)(MC.d, {
                name: "gavel"
              }), (0, ZC.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: JC("lobbyManageEntry:ban")
              })]
            }), "role" === bC.kind && (0, ZC.jsx)(UC.h, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: bC.role
              },
              onClick: () => {
                xC(null), AC(bC.role)
              },
              children: JC("lobbyManage:makeRole", {
                role: LC(bC.role)
              })
            }), (0, ZC.jsx)(UC.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                xC(null)
              },
              children: JC("general:cancel")
            })]
          }), null === bC && (0, ZC.jsxs)(ZC.Fragment, {
            children: [(0, ZC.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [dC.gamemode && null !== eC && (0, ZC.jsx)(RC.d, {
                options: (null !== (cC = QC.gamemodes) && void 0 !== cC ? cC : []).map((CC => ({
                  value: CC.value,
                  label: (0, OC.e)(JC, CC.label, iC)
                }))),
                value: null !== (gC = BC.get("gamemode")) && void 0 !== gC ? gC : eC.gamemode,
                disabled: TC,
                revealOnOpen: !0,
                onChange: CC => {
                  (0, wC.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: CC.value
                  }), BC.hold("gamemode", CC.value, NC.send({
                    type: "setGamemode",
                    name: yC,
                    gamemode: CC.value
                  }, DC))
                }
              }), dC.roles.length > 0 && null !== eC && (0, ZC.jsx)(RC.d, {
                options: [...QC.roles].reverse().filter((CC => dC.roles.includes(CC.role))).map((CC => ({
                  value: CC.role,
                  label: CC.label
                }))),
                value: "none" === sC ? void 0 : sC,
                placeholder: JC("lobbyManageEntry:giveRole"),
                disabled: TC,
                revealOnOpen: !0,
                onChange: CC => {
                  var FC;
                  (FC = CC.value) !== (null === eC || void 0 === eC ? void 0 : eC.role) && (uC.includes(FC) ? xC({
                    kind: "role",
                    role: FC
                  }) : ((0, wC.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: FC
                  }), AC(FC, lC(FC))))
                }
              }), null !== dC.fixedRole && (0, ZC.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: LC(dC.fixedRole)
              })]
            }), (0, ZC.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [dC.kick && (0, ZC.jsxs)(UC.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${JC("lobbyManageEntry:kick")} ${yC}`,
                disabled: TC,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  rC({
                    type: "kick",
                    name: yC
                  }, DC)
                },
                children: [(0, ZC.jsx)(MC.d, {
                  name: "person-falling-burst"
                }), (0, ZC.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: JC("lobbyManageEntry:kick")
                })]
              }), dC.ban && (0, ZC.jsxs)(UC.W, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${JC("lobbyManageEntry:ban")} ${yC}`,
                disabled: TC,
                padDestructive: !0,
                onClick: () => {
                  xC({
                    kind: "ban"
                  })
                },
                children: [(0, ZC.jsx)(MC.d, {
                  name: "gavel"
                }), (0, ZC.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: JC("lobbyManageEntry:ban")
                })]
              }), dC.unban && (0, ZC.jsxs)(UC.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${JC("lobbyManageEntry:unban")} ${yC}`,
                disabled: TC,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  rC({
                    type: "unban",
                    name: yC
                  }, DC)
                },
                children: [(0, ZC.jsx)(MC.d, {
                  name: "user-unlock"
                }), (0, ZC.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: JC("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var hC = zC(4071);

    function TC(CC) {
      var FC, zC, wC, cC;
      let {
        manage: gC,
        focusRequest: yC,
        onFocused: kC
      } = CC;
      const {
        t: GC
      } = (0, pC.D)(), vC = (0, JC.k)("players"), nC = (0, JC.k)("hiddenPlayerNames"), NC = (0, IC.useRef)(null), {
        state: iC
      } = gC, tC = null === vC.localId ? null : null !== (FC = null === (zC = vC.byId[vC.localId]) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : null, [PC] = (0, IC.useState)((() => (0, SC.p)(iC, tC))), WC = (0, SC.k)(PC, iC, tC), [VC, aC] = (0, IC.useState)(!1), HC = (0, SC.f)(iC, tC), RC = gC.statusOf("kickAll");
      (0, IC.useEffect)((() => {
        var CC, FC;
        if (null === yC) return;
        const zC = null === (CC = NC.current) || void 0 === CC ? void 0 : CC.querySelector(`[data-lobby-manage-row="${CSS.escape(yC.name)}"]`);
        null === zC || void 0 === zC || zC.scrollIntoView({
          block: "center"
        }), null === zC || void 0 === zC || null === (FC = zC.querySelector(".ProfilePreview")) || void 0 === FC || FC.focus({
          preventScroll: !0
        }), kC(yC.seq)
      }), [null === yC || void 0 === yC ? void 0 : yC.seq]);
      const OC = CC => (FC, zC) => (0, ZC.jsx)(dC, {
        name: FC,
        place: (0, SC.d)(iC, FC),
        openedIn: CC,
        isYou: FC === tC,
        manage: gC,
        hiddenNames: nC,
        zIndex: zC
      }, FC);
      return (0, ZC.jsxs)("div", {
        ref: NC,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [WC.here.length > 0 && (0, ZC.jsxs)(hC.c, {
          className: "LobbyManageBox",
          children: [(0, ZC.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ZC.jsx)(fC.e, {
              label: GC("lobbyManage:here"),
              meta: iC.here.length
            }), HC >= SC.n && !VC && (0, ZC.jsxs)(UC.W, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: gC.isPending("kickAll"),
              onClick: () => {
                aC(!0)
              },
              children: [(0, ZC.jsx)(MC.d, {
                name: "person-falling-burst"
              }), " ", GC("lobbyManage:kickAll")]
            })]
          }), VC && HC >= SC.n && (0, ZC.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ZC.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: GC("lobbyManage:kickAllConfirm", {
                count: HC
              })
            }), (0, ZC.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ZC.jsx)(UC.V, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  aC(!1), gC.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: GC("lobbyManage:kickAll")
              }), (0, ZC.jsx)(UC.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  aC(!1)
                },
                children: GC("general:cancel")
              })]
            })]
          }), RC && (0, ZC.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ZC.jsx)(EC, {
              status: RC
            })
          }), (0, ZC.jsx)(QC, {
            names: WC.here,
            cap: WC.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: OC("here")
          })]
        }), WC.away.length > 0 && (0, ZC.jsxs)(hC.c, {
          className: "LobbyManageBox",
          children: [(0, ZC.jsx)(fC.e, {
            label: GC("lobbyManage:notHere"),
            meta: WC.away.length
          }), (0, ZC.jsx)(QC, {
            names: WC.away,
            cap: 5,
            filterFrom: null,
            moreLabel: GC("lobbyManage:allCount", {
              count: WC.away.length
            }),
            reveal: null !== (wC = null === yC || void 0 === yC ? void 0 : yC.name) && void 0 !== wC ? wC : null,
            renderRow: OC("away")
          })]
        }), WC.banned.length > 0 && (0, ZC.jsxs)(hC.c, {
          className: "LobbyManageBox",
          children: [(0, ZC.jsx)(fC.e, {
            label: GC("lobbyManage:banned"),
            meta: WC.banned.length
          }), (0, ZC.jsx)(QC, {
            names: WC.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: GC("lobbyManage:allCount", {
              count: WC.banned.length
            }),
            reveal: null !== (cC = null === yC || void 0 === yC ? void 0 : yC.name) && void 0 !== cC ? cC : null,
            renderRow: OC("banned")
          })]
        })]
      })
    }
    var BC = zC(8861),
      XC = zC(43166),
      mC = zC(43179),
      LC = zC(43174),
      lC = zC(43171),
      eC = zC(3287),
      sC = zC(43192),
      jC = zC(43198);

    function KC(CC) {
      const FC = new Set;
      for (const zC of CC) FC.add(zC.toLowerCase());
      return FC
    }

    function YC(CC) {
      let {
        refused: FC,
        listed: zC,
        here: IC,
        friends: wC,
        excluded: cC
      } = CC;
      const gC = KC(cC),
        yC = CC => CC.filter((CC => {
          const FC = CC.toLowerCase();
          return !gC.has(FC) && (gC.add(FC), !0)
        }));
      return {
        added: [],
        refused: yC(FC),
        listed: yC(zC),
        suggested: yC([...IC, ...wC])
      }
    }

    function rC(CC, FC, zC) {
      const IC = KC(zC),
        wC = KC([...zC, ...CC.refused, ...CC.listed, ...CC.suggested]),
        cC = zC => [...CC[zC].filter((CC => !IC.has(CC.toLowerCase()))), ...FC[zC].filter((CC => {
          const FC = CC.toLowerCase();
          return !wC.has(FC) && (wC.add(FC), !0)
        }))];
      return {
        added: [...zC],
        refused: cC("refused"),
        listed: cC("listed"),
        suggested: cC("suggested")
      }
    }

    function AC(CC) {
      var FC, zC;
      let {
        state: wC,
        lobbyName: cC,
        listed: gC,
        isListed: yC,
        FW: kC,
        Kx: GC,
        statusOf: vC
      } = CC;
      const {
        t: nC,
        selectedLanguage: MC
      } = (0, pC.D)(), NC = (0, HC.h)(), iC = (0, JC.k)("players"), tC = null === iC.localId ? null : null !== (FC = null === (zC = iC.byId[iC.localId]) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : null, UC = (0, IC.useMemo)((() => (0, lC.g)(NC.friends, cC, wC.here.map((CC => CC.name)))), [NC.friends, cC, wC.here]), SC = new Map(UC.map((CC => [CC.friend.name.toLowerCase(), CC]))), PC = YC({
        refused: wC.refused.map((CC => CC.name)),
        listed: gC,
        here: wC.here.map((CC => CC.name)),
        friends: UC.flatMap((CC => "here" === CC.place ? [] : [CC.friend.name])),
        excluded: [...null === tC ? [] : [tC], ...[...wC.here, ...wC.away].flatMap((CC => "none" === CC.role || (0, lC.j)(gC, CC.name) ? [] : [CC.name]))]
      }), [VC] = (0, IC.useState)(PC), [RC, bC] = (0, IC.useState)([]), xC = rC(VC, PC, RC), DC = (CC, FC) => {
        var zC, IC;
        const cC = CC.toLowerCase(),
          gC = SC.get(cC),
          GC = wC.here.find((CC => CC.name.toLowerCase() === cC)),
          pC = wC.refused.find((CC => CC.name.toLowerCase() === cC)),
          NC = null !== (zC = null === vC || void 0 === vC ? void 0 : vC(CC)) && void 0 !== zC ? zC : null;
        let iC = null;
        NC ? iC = (0, ZC.jsx)(EC, {
          status: NC
        }) : pC ? iC = (0, OC.i)(nC, MC.code, "lobbyManage:triedToJoinAgo", pC.at, Date.now()) : gC && GC ? iC = nC("lobbyManage:friendHere") : gC ? iC = "online" === gC.place ? nC("lobbyManage:friendOnline") : nC("lobbyManage:friend") : GC && (iC = nC("lobbyManage:hereStatus"));
        let tC = null !== (IC = null === gC || void 0 === gC ? void 0 : gC.friend) && void 0 !== IC ? IC : (0, aC.l)(CC, null);
        return !gC && null !== GC && void 0 !== GC && GC.id && (tC = (0, WC.g)(GC.id, GC.name).playerSocialPreview), (0, ZC.jsx)(sC.d, {
          playerSocialPreview: tC,
          isFriend: void 0 !== gC,
          hideFriendBadge: !0,
          status: iC,
          zIndex: FC,
          tn: {
            on: yC(CC),
            onChange: FC => {
              kC(CC, FC)
            }
          }
        }, cC)
      }, uC = [...xC.added, ...xC.refused];
      return (0, ZC.jsxs)(hC.c, {
        className: "LobbyManageBox",
        children: [(0, ZC.jsx)(fC.e, {
          label: nC("worldSocial:whitelist"),
          meta: gC.length
        }), (0, ZC.jsx)(jC.b, {
          label: nC("lobbyManage:add"),
          icon: "user-check",
          placeholder: nC("socialBar:enterPlayerName"),
          onSubmit: async CC => {
            const FC = await GC(CC);
            return FC.ok && bC((FC => [CC, ...FC])), FC
          }
        }), uC.length > 0 && (0, ZC.jsx)("div", {
          className: "PlayerRows",
          children: uC.map(((CC, FC) => DC(CC, uC.length - FC)))
        }), (0, ZC.jsx)(QC, {
          names: xC.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: nC("lobbyManage:allOnWhitelist", {
            count: xC.listed.length
          }),
          renderRow: DC
        }), (0, ZC.jsx)(QC, {
          names: xC.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: nC("lobbyManage:allCount", {
            count: xC.suggested.length
          }),
          renderRow: DC
        })]
      })
    }

    function oC(CC) {
      let {
        manage: FC,
        listing: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), cC = (CC, zC) => ((0, wC.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: CC
      }), FC.send({
        type: "setListing",
        field: CC,
        value: zC
      }, `listing:${CC}`)), gC = CC => {
        const zC = FC.statusOf(`listing:${CC}`);
        return zC && !zC.ok && (0, ZC.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ZC.jsx)(EC, {
            status: zC
          })
        })
      };
      return (0, ZC.jsxs)(hC.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ZC.jsx)(fC.e, {
          label: IC("lobbyManage:inWorldsList")
        }), (0, ZC.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZC.jsx)("div", {
            className: "SliderText",
            children: IC("lobbyManage:description")
          }), (0, ZC.jsx)(DC, {
            value: zC.description,
            ariaLabel: IC("lobbyManage:description"),
            wide: !0,
            onSave: CC => cC("description", CC)
          })]
        }), gC("description"), (0, ZC.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZC.jsx)("div", {
            className: "SliderText",
            children: IC("lobbyManage:emojis")
          }), (0, ZC.jsx)(DC, {
            value: zC.emojis,
            ariaLabel: IC("lobbyManage:emojis"),
            onSave: CC => cC("emojis", CC)
          })]
        }), gC("emojis"), (0, ZC.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZC.jsx)("div", {
            className: "SliderText",
            children: IC("lobbyManage:colour")
          }), (0, ZC.jsx)(CF, {
            value: zC.colour,
            ariaLabel: IC("lobbyManage:colour"),
            onSave: CC => {
              cC("colour", CC)
            }
          })]
        }), gC("colour")]
      })
    }

    function CF(CC) {
      let {
        value: FC,
        ariaLabel: zC,
        onSave: wC
      } = CC;
      const cC = (0, IC.useRef)(null),
        gC = (0, IC.useRef)({
          value: FC,
          onSave: wC
        });
      gC.current = {
        value: FC,
        onSave: wC
      };
      const yC = (0, IC.useRef)(null),
        kC = (0, IC.useRef)(!1),
        GC = CC => {
          kC.current && CC.value !== gC.current.value && CC.value !== yC.current && (yC.current = CC.value, gC.current.onSave(CC.value))
        };
      return (0, IC.useEffect)((() => {
        cC.current && document.activeElement !== cC.current && (cC.current.value = FC)
      }), [FC]), (0, IC.useEffect)((() => {
        const CC = cC.current,
          FC = () => {
            GC(CC)
          };
        return CC.addEventListener("change", FC), () => {
          CC.removeEventListener("change", FC), GC(CC)
        }
      }), []), (0, ZC.jsx)("input", {
        ref: cC,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: FC,
        "aria-label": zC,
        onInput: () => {
          kC.current = !0
        },
        onBlur: CC => {
          GC(CC.currentTarget)
        }
      })
    }

    function FF(CC) {
      let {
        manage: FC
      } = CC;
      const {
        lobbyName: zC,
        shownLobbyName: IC
      } = (0, JC.k)("connectedGame");
      return FC.state.you.canSetVisibility && null !== zC ? (0, ZC.jsx)(IF, {
        manage: FC,
        lobbyName: zC,
        worldCode: null !== IC && void 0 !== IC ? IC : zC
      }, zC) : (0, ZC.jsx)(wF, {
        manage: FC,
        lobbyName: null !== zC && void 0 !== zC ? zC : ""
      })
    }

    function zF(CC) {
      return CC.map((CC => CC.toLowerCase())).sort().join(",")
    }

    function IF(CC) {
      var FC;
      let {
        manage: zC,
        lobbyName: cC,
        worldCode: gC
      } = CC;
      const {
        t: yC
      } = (0, pC.D)(), {
        settings: kC,
        loading: GC,
        change: vC,
        retry: nC,
        refresh: MC
      } = (0, XC.f)(cC), iC = (0, HC.h)(), {
        state: tC
      } = zC, JC = (0, IC.useRef)(kC);
      JC.current = kC;
      const SC = zF(null !== (FC = tC.whitelist) && void 0 !== FC ? FC : []),
        PC = null !== tC.whitelist;
      (0, IC.useEffect)((() => {
        const CC = JC.current;
        null !== CC && (CC.visibility !== tC.visibility || PC && zF(CC.whitelist) !== SC) && MC()
      }), [tC.visibility, SC, PC, MC]);
      const WC = async (CC, FC) => {
        let zC = null;
        return await vC(CC, FC, {
          quiet: !0,
          onAnswer: CC => {
            zC = CC
          }
        }), zC
      }, VC = (CC, FC) => {
        null !== FC && "error" in FC && zC.showStatus(CC, {
          ok: !1,
          text: [yC(FC.error)]
        })
      }, aC = async CC => {
        for (const FC of (0, lC.k)(CC, BC.s)) {
          if (!await vC({
              whitelistAdd: FC
            }, (CC => (0, lC.p)(CC, FC, !0)))) return !1
        }
        return !0
      }, RC = async CC => {
        if (null === kC || CC === kC.visibility) return;
        (0, wC.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: CC
        });
        const FC = "whitelist" === CC ? (0, lC.d)((0, lC.g)(iC.friends, cC, tC.here.map((CC => CC.name))), eC.e.getRecentlyInvited(cC), kC.whitelist) : [],
          zC = await WC({
            setVisibility: CC
          }, (FC => ({
            ...FC,
            visibility: CC
          })));
        VC("mode", zC), null === zC || "error" in zC || await aC(FC)
      }, OC = (0, IC.useMemo)((() => {
        var CC;
        if (null === kC) return [];
        const FC = null !== (CC = tC.whitelist) && void 0 !== CC ? CC : [];
        return [...FC.filter((CC => (0, lC.j)(kC.whitelist, CC))), ...kC.whitelist.filter((CC => !(0, lC.j)(FC, CC)))]
      }), [kC, tC.whitelist]), bC = zC.statusOf("mode");
      return (0, ZC.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ZC.jsxs)(hC.c, {
          className: "LobbyManageBox",
          children: [(0, ZC.jsx)(fC.e, {
            label: yC("worldSocial:whoCanJoin")
          }), null === kC && GC && (0, ZC.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZC.jsx)(NC.b, {})
          }), null === kC && !GC && (0, ZC.jsx)(UC.k, {
            className: "SmallTextLight",
            onClick: nC,
            children: yC("worldSocial:loadFailed")
          }), null !== kC && (0, ZC.jsx)(mC.d, {
            visibility: kC.visibility,
            onPick: CC => {
              RC(CC)
            }
          }), bC && (0, ZC.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ZC.jsx)(EC, {
              status: bC
            })
          }), null !== kC && "private" !== kC.visibility && (0, ZC.jsx)(LC.b, {
            worldCode: gC,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === kC || void 0 === kC ? void 0 : kC.visibility) && (0, ZC.jsx)(AC, {
          state: tC,
          lobbyName: cC,
          listed: OC,
          isListed: CC => (0, lC.j)(kC.whitelist, CC),
          FW: (CC, FC) => {
            (0, wC.reportAnalyticsClick)(FC ? {
              id: "lobby_manage.whitelist_add",
              value: "tn"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), WC(FC ? {
              whitelistAdd: [CC]
            } : {
              whitelistRemove: CC
            }, (zC => (0, lC.p)(zC, [CC], FC))).then((FC => {
              VC(`whitelist:${CC.toLowerCase()}`, FC)
            }))
          },
          Kx: async CC => {
            (0, wC.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const FC = await WC({
              whitelistAdd: [CC]
            }, (FC => (0, lC.p)(FC, [CC], !0)));
            return null === FC ? {
              ok: !1,
              error: yC("worldSocial:changeFailed")
            } : "error" in FC ? {
              ok: !1,
              error: yC(FC.error)
            } : (0, lC.j)(FC.notFound, CC) ? {
              ok: !1,
              error: yC("lobbyManage:noPlayerCalled", {
                playerName: CC
              })
            } : {
              ok: !0
            }
          },
          statusOf: CC => zC.statusOf(`whitelist:${CC.toLowerCase()}`)
        }), "public" === (null === kC || void 0 === kC ? void 0 : kC.visibility) && null !== tC.listing && (0, ZC.jsx)(oC, {
          manage: zC,
          listing: tC.listing
        })]
      })
    }

    function wF(CC) {
      var FC;
      let {
        manage: zC,
        lobbyName: IC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), {
        state: gC
      } = zC, yC = (0, kC.e)(), GC = null !== (FC = gC.whitelist) && void 0 !== FC ? FC : [];
      return (0, ZC.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ZC.jsxs)(hC.c, {
          className: "LobbyManageBox",
          children: [(0, ZC.jsx)(fC.e, {
            label: cC("worldSocial:whoCanJoin")
          }), (0, ZC.jsx)("div", {
            className: "LobbyManageModeText",
            children: cC(`worldSocial:${gC.visibility}`)
          })]
        }), "whitelist" === gC.visibility && gC.you.canEditWhitelist && (0, ZC.jsx)(AC, {
          state: gC,
          lobbyName: IC,
          listed: GC,
          isListed: CC => {
            var FC;
            return null !== (FC = yC.get(CC.toLowerCase())) && void 0 !== FC ? FC : (0, lC.j)(GC, CC)
          },
          FW: (CC, FC) => {
            (0, wC.reportAnalyticsClick)(FC ? {
              id: "lobby_manage.whitelist_add",
              value: "tn"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const IC = CC.toLowerCase();
            yC.hold(IC, FC, zC.send(FC ? {
              type: "whitelistAdd",
              names: [CC]
            } : {
              type: "whitelistRemove",
              name: CC
            }, `whitelist:${IC}`))
          },
          Kx: async CC => {
            (0, wC.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const FC = await zC.send({
              type: "whitelistAdd",
              names: [CC]
            }, "whitelist-field");
            return FC.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ZC.jsx)(bC.d, {
                text: FC.message
              })
            }
          },
          statusOf: CC => zC.statusOf(`whitelist:${CC.toLowerCase()}`)
        }), "public" === gC.visibility && null !== gC.listing && (0, ZC.jsx)(oC, {
          manage: zC,
          listing: gC.listing
        })]
      })
    }
    var cF = zC(11421),
      gF = zC(1889);
    const yF = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;

    function kF(CC) {
      let FC = 0;
      for (const zC of CC) FC += yF.test(zC) ? 2 : 1;
      return FC
    }
    const GF = (0, IC.memo)((function(CC) {
      var FC;
      let {
        rule: zC,
        value: IC,
        status: wC,
        pending: cC,
        hiddenNames: gC,
        YL: yC,
        onAction: kC
      } = CC;
      const {
        t: GC
      } = (0, pC.D)(), vC = CC => yC(zC, CC), nC = (CC, FC) => {
        kC(zC, CC, FC)
      }, MC = (0, OC.e)(GC, zC.label, gC), NC = zC.info ? (0, OC.e)(GC, zC.info, gC) : void 0, iC = zC.placeholder ? (0, OC.e)(GC, zC.placeholder, gC) : void 0, tC = (null !== (FC = zC.options) && void 0 !== FC ? FC : []).map((CC => ({
        value: CC.value,
        label: (0, OC.e)(GC, CC.label, gC)
      }))), JC = Math.max(0, ...tC.map((CC => kF(CC.label)))), fC = wC && (0, ZC.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ZC.jsx)(EC, {
          status: wC
        })
      }), SC = (0, ZC.jsxs)("div", {
        className: "SliderText",
        children: [MC, void 0 !== NC && (0, ZC.jsx)(gF.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: NC
        })]
      });
      return "toggle" === zC.kind ? (0, ZC.jsxs)(ZC.Fragment, {
        children: [(0, ZC.jsx)(cF.d, {
          label: MC,
          checked: !0 === IC,
          circleInfoText: NC,
          disabled: cC,
          onClick: vC
        }), fC]
      }) : "choice" === zC.kind && tC.length <= 3 ? (0, ZC.jsxs)(ZC.Fragment, {
        children: [(0, ZC.jsx)(cF.f, {
          label: MC,
          options: tC,
          value: String(IC),
          circleInfoText: NC,
          onChange: vC
        }), fC]
      }) : (0, ZC.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [SC, "choice" === zC.kind && (0, ZC.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": JC
          },
          children: (0, ZC.jsx)(RC.d, {
            options: tC,
            value: String(IC),
            disabled: cC,
            revealOnOpen: !0,
            onChange: CC => {
              vC(CC.value)
            }
          })
        }), ("number" === zC.kind || "text" === zC.kind) && (0, ZC.jsx)(DC, {
          value: null === IC ? "" : String(IC),
          placeholder: iC,
          ariaLabel: MC,
          onSave: CC => {
            const FC = CC.trim(),
              IC = Number(FC);
            return vC("number" === zC.kind && "" !== FC && Number.isFinite(IC) ? IC : FC)
          }
        }), "action" === zC.kind && (0, ZC.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [tC.length > 3 && (0, ZC.jsx)(RC.d, {
            options: tC,
            value: {
              value: "",
              label: null !== iC && void 0 !== iC ? iC : MC
            },
            disabled: cC,
            revealOnOpen: !0,
            onChange: CC => {
              nC(CC.value)
            }
          }), tC.length > 0 && tC.length <= 3 && tC.map((CC => (0, ZC.jsx)(UC.k, {
            className: "SmallTextLight",
            disabled: cC,
            onClick: () => {
              nC(CC.value)
            },
            children: CC.label
          }, CC.value))), 0 === tC.length && (0, ZC.jsx)(UC.k, {
            className: "SmallTextLight",
            disabled: cC,
            onClick: () => {
              nC()
            },
            children: null !== iC && void 0 !== iC ? iC : MC
          })]
        }), "names" === zC.kind && (0, ZC.jsx)(vF, {
          names: Array.isArray(IC) ? IC : [],
          pending: cC,
          onAction: nC
        }), fC]
      })
    }));

    function vF(CC) {
      let {
        names: FC,
        pending: zC,
        onAction: wC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), gC = (0, IC.useRef)(null), [yC, kC] = (0, IC.useState)(""), GC = () => {
        const CC = yC.trim();
        "" !== CC && (wC(CC, "add"), gC.current && (gC.current.value = ""), kC(""))
      };
      return (0, ZC.jsxs)("div", {
        className: "LobbyManageNames",
        children: [FC.map((CC => (0, ZC.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ZC.jsx)("span", {
            className: "LobbyManageNameText",
            children: CC
          }), (0, ZC.jsx)(UC.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: cC("lobbyManage:removeName", {
              name: CC
            }),
            disabled: zC,
            onClick: () => {
              wC(CC, "remove")
            },
            children: (0, ZC.jsx)(MC.d, {
              name: "xmark"
            })
          })]
        }, CC))), (0, ZC.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ZC.jsx)(xC.e, {
            domRef: gC,
            placeholderText: cC("lobbyManage:namePlaceholder"),
            ariaLabel: cC("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: CC => {
              kC(CC)
            },
            onEnter: GC
          }), (0, ZC.jsx)(UC.k, {
            className: "SmallTextLight",
            disabled: zC || "" === yC.trim(),
            onClick: GC,
            children: cC("lobbyManage:addHere")
          })]
        })]
      })
    }
    const pF = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function nF(CC, FC) {
      return pF.map((zC => {
        let {
          group: IC,
          title: wC
        } = zC;
        const cC = CC.filter((CC => CC.group === IC && void 0 === CC.parent)).map((zC => {
          const IC = !0 === FC(zC) ? CC.filter((CC => CC.parent === zC.key)) : [];
          return {
            rule: zC,
            children: IC
          }
        }));
        return {
          group: IC,
          title: wC,
          items: cC
        }
      }))
    }

    function MF(CC) {
      return CC.flatMap((CC => {
        let {
          items: FC
        } = CC;
        return FC.flatMap((CC => {
          let {
            rule: FC,
            children: zC
          } = CC;
          return [FC, ...zC]
        }))
      }))
    }

    function NF(CC) {
      let {
        manage: FC,
        rowsShown: zC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), gC = (0, JC.k)("hiddenPlayerNames"), {
        rules: yC
      } = FC.state, GC = (0, kC.e)(), vC = CC => {
        const FC = GC.get(CC.key);
        return void 0 === FC ? CC.value : FC
      }, nC = nF(yC, vC), [MC] = (0, IC.useState)((() => MF(nC).map((CC => CC.key)))), NC = zC === 1 / 0 ? null : new Set(MC.slice(0, zC)), iC = CC => null === NC || NC.has(CC.key), {
        hold: tC
      } = GC, UC = (0, IC.useCallback)(((CC, zC) => {
        (0, wC.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: CC.key
        });
        const IC = FC.send({
          type: "setRule",
          key: CC.key,
          value: zC
        }, `rule:${CC.key}`);
        return tC(CC.key, zC, IC), IC
      }), [FC, tC]), SC = (0, IC.useCallback)(((CC, zC, IC) => {
        (0, wC.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: CC.key
        }), FC.send({
          type: "ruleAction",
          key: CC.key,
          ...void 0 === zC ? {} : {
            arg: zC
          },
          ...void 0 === IC ? {} : {
            op: IC
          }
        }, `rule:${CC.key}`, void 0 === IC ? cC("lobbyManage:setJustNow") : void 0)
      }), [FC, cC]), PC = CC => {
        const zC = `rule:${CC.key}`;
        return (0, ZC.jsx)(GF, {
          rule: CC,
          value: vC(CC),
          status: FC.statusOf(zC),
          pending: FC.isPending(zC),
          hiddenNames: gC,
          YL: UC,
          onAction: SC
        }, CC.key)
      };
      return (0, ZC.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: nC.map((CC => {
          let {
            group: FC,
            title: zC,
            items: wC
          } = CC;
          const gC = wC.filter((CC => {
            let {
              rule: FC
            } = CC;
            return iC(FC)
          }));
          return 0 === gC.length ? null : (0, ZC.jsxs)(IC.Fragment, {
            children: [(0, ZC.jsx)(fC.e, {
              label: cC(zC)
            }), gC.map((CC => {
              let {
                rule: FC,
                children: zC
              } = CC;
              return 0 === zC.length ? PC(FC) : (0, ZC.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [PC(FC), zC.filter(iC).map(PC)]
              }, FC.key)
            }))]
          }, FC)
        }))
      })
    }
    var iF = zC(39807),
      tF = zC(39802);

    function JF(CC) {
      let {
        sectionRef: FC,
        held: zC,
        heading: IC,
        children: wC
      } = CC;
      return (0, ZC.jsxs)("section", {
        ref: FC,
        className: "ScrollSection",
        "data-pad-initial-area": zC || void 0,
        children: [IC && (0, ZC.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": zC || void 0,
          "data-pad-unavailable": zC || void 0,
          children: (0, ZC.jsx)(fC.e, {
            label: IC
          })
        }), wC]
      })
    }
    var fF = zC(45281);
    const UF = {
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
      SF = 5,
      PF = (0, IC.memo)((function(CC) {
        let {
          page: FC,
          manage: zC,
          leaderboard: wC,
          focusRequest: cC,
          onFocused: gC,
          ruleRowsShown: yC
        } = CC;
        return "leaderboard" === FC ? (0, ZC.jsx)(IC.Suspense, {
          fallback: (0, ZC.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZC.jsx)(NC.b, {})
          }),
          children: wC
        }) : "joining" === FC ? (0, ZC.jsx)(FF, {
          manage: zC
        }) : "rules" === FC ? (0, ZC.jsx)(NF, {
          manage: zC,
          rowsShown: yC
        }) : (0, ZC.jsx)(TC, {
          manage: zC,
          focusRequest: cC,
          onFocused: gC
        })
      }));

    function WF(CC) {
      let {
        page: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)(), IC = UF[FC];
      return (0, ZC.jsxs)(ZC.Fragment, {
        children: [(0, ZC.jsx)(MC.d, {
          name: IC.icon
        }), " ", zC(IC.title)]
      })
    }

    function VF(CC) {
      var FC;
      const {
        t: zC
      } = (0, pC.D)(), {
        pages: cC,
        landing: gC
      } = CC, yC = (0, IC.useRef)(null), kC = (0, IC.useRef)(null), GC = (0, IC.useRef)(null), [MC] = (0, IC.useState)(null !== (FC = null === gC || void 0 === gC ? void 0 : gC.page) && void 0 !== FC ? FC : null), NC = null !== MC && cC.includes(MC) ? [MC, ...cC.filter((CC => CC !== MC))] : cC, [iC] = (0, IC.useState)((() => {
        const FC = MF(nF(CC.manage.state.rules, (CC => CC.value)));
        return Math.max(1, Math.ceil(FC.length / SF))
      })), JC = NC.flatMap((CC => "rules" === CC ? Array(iC).fill(CC) : [CC])), fC = tC(1, JC.length), UC = JC.slice(0, fC), SC = new Set(UC), PC = fC < JC.length, WC = PC ? UC.filter((CC => "rules" === CC)).length * SF : 1 / 0, VC = (0, IC.useRef)(CC.focusRequest);
      VC.current = CC.focusRequest;
      const aC = (0, fF.d)({
          pages: cC,
          bodyRef: yC,
          innerRef: kC,
          tabsRef: GC,
          mountedCount: fC,
          lastMounted: PC ? JC[fC - 1] : null,
          placeFocused: CC => {
            const FC = document.activeElement,
              zC = VC.current,
              IC = null === zC ? null : CC.querySelector(`[data-lobby-manage-row="${CSS.escape(zC.name)}"]`);
            return !!(FC instanceof HTMLElement && null !== IC && void 0 !== IC && IC.contains(FC)) && (FC.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        HC = CC => {
          (0, wC.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: CC
          }), aC.jumpTo(CC)
        };
      (0, IC.useLayoutEffect)((() => {
        null !== gC && cC.includes(gC.page) && HC(gC.page)
      }), [null === gC || void 0 === gC ? void 0 : gC.seq]);
      const {
        onFocused: RC
      } = CC, {
        placeHeld: OC
      } = aC, bC = (0, IC.useCallback)((CC => {
        OC(), RC(CC)
      }), [RC]);
      return (0, ZC.jsx)(tF.e, {
        children: (0, ZC.jsxs)("div", {
          ref: yC,
          className: "LobbyManage",
          ...aC.scrollerProps,
          children: [cC.length > 1 && (0, ZC.jsx)(iF.e, {
            tabs: cC.map((CC => ({
              value: CC,
              icon: UF[CC].icon,
              label: zC(UF[CC].title)
            }))),
            value: aC.lit,
            ariaLabel: zC("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: HC,
            rowRef: GC
          }), (0, ZC.jsx)(nC.c, {}), (0, ZC.jsx)("div", {
            ref: kC,
            className: vC()("ScrollSections", {
              Staging: PC
            }),
            children: cC.filter((CC => SC.has(CC))).map((FC => (0, ZC.jsx)(JF, {
              sectionRef: aC.sectionRef(FC),
              held: FC === aC.held,
              heading: cC.length > 1 && (0, ZC.jsx)(WF, {
                page: FC
              }),
              children: (0, ZC.jsx)(PF, {
                page: FC,
                manage: CC.manage,
                leaderboard: CC.leaderboard,
                focusRequest: CC.focusRequest,
                onFocused: bC,
                ruleRowsShown: "rules" === FC ? WC : 1 / 0
              })
            }, FC)))
          })]
        })
      })
    }

    function aF(CC) {
      return void 0 === (null === CC || void 0 === CC ? void 0 : CC.page) ? null : {
        page: CC.page,
        seq: CC.seq
      }
    }

    function HF(CC) {
      let {
        leaderboard: FC
      } = CC;
      const zC = (0, kC.b)(),
        GC = (0, yC.e)((0, cC.e)()),
        vC = (0, gC.j)(),
        [pC, nC] = (0, IC.useState)((() => aF(vC))),
        [MC, NC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        null === vC && (0, wC.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, IC.useEffect)((() => {
        null !== vC && (nC((CC => (null === CC || void 0 === CC ? void 0 : CC.seq) === vC.seq ? CC : aF(vC))), void 0 !== vC.focusName && "players" === vC.page ? NC({
          name: vC.focusName,
          seq: vC.seq
        }) : (0, gC.g)(vC.seq))
      }), [null === vC || void 0 === vC ? void 0 : vC.seq]), null === zC ? null : (0, ZC.jsx)(VF, {
        pages: (0, yC.c)(zC.state, GC),
        manage: zC,
        leaderboard: FC,
        focusRequest: MC,
        onFocused: gC.g,
        landing: pC
      })
    }
  },
  43065: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      f: () => GC
    });
    var IC = zC(2028),
      wC = zC(2778),
      cC = zC(2744);
    const gC = 1e4;
    let yC = 0;

    function kC(CC, FC) {
      var zC;
      return null !== (zC = null === CC || void 0 === CC ? void 0 : CC.results.find((CC => CC.requestId === FC))) && void 0 !== zC ? zC : null
    }

    function GC(CC) {
      const FC = ++yC;
      return new Promise((zC => {
        const yC = FC => {
            GC(), clearTimeout(vC), !1 === (null === FC || void 0 === FC ? void 0 : FC.ok) && (0, IC.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: CC.type
            }), zC(FC)
          },
          GC = wC.d.subscribe("lobbyManage", (CC => {
            const zC = kC(CC, FC);
            null !== zC && yC(zC)
          })),
          vC = setTimeout((() => {
            yC(null)
          }), gC);
        cC.gameBridge.send("lobbyManage", {
          ...CC,
          requestId: FC
        })
      }))
    }
    const vC = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class pC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GC;
        this.onChange = CC, this.sendAction = FC, this.pending = new Map, this.statuses = new Map
      }
      send(CC, FC, zC) {
        var IC;
        return this.statuses.delete(FC), this.pending.set(FC, (null !== (IC = this.pending.get(FC)) && void 0 !== IC ? IC : 0) + 1), this.sendAction(CC).then((CC => {
          var IC;
          const wC = null !== CC && void 0 !== CC ? CC : {
              requestId: -1,
              ok: !1,
              message: vC
            },
            cC = (null !== (IC = this.pending.get(FC)) && void 0 !== IC ? IC : 1) - 1;
          cC > 0 ? this.pending.set(FC, cC) : this.pending.delete(FC);
          const gC = !wC.ok || wC.message.length > 0 ? wC.message : null === zC ? null : [zC];
          return null !== gC && this.statuses.set(FC, {
            ok: wC.ok,
            text: gC,
            until: Date.now() + 4e3
          }), this.onChange(), wC
        }))
      }
      show(CC, FC) {
        this.statuses.set(CC, {
          ...FC,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(CC) {
        for (const [FC, zC] of this.statuses) zC.until <= CC && this.statuses.delete(FC)
      }
      nextDeadline() {
        let CC = null;
        for (const zC of this.statuses.values()) {
          var FC;
          CC = Math.min(null !== (FC = CC) && void 0 !== FC ? FC : 1 / 0, zC.until)
        }
        return CC
      }
      statusOf(CC, FC) {
        const zC = this.statuses.get(CC);
        return !zC || zC.until <= FC ? null : {
          ok: zC.ok,
          text: zC.text
        }
      }
      isPending(CC) {
        return this.pending.has(CC)
      }
    }
  },
  43448: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      i: () => gC
    });
    var IC = zC(169),
      wC = zC(1598);

    function cC(CC, FC, zC) {
      return FC.map((FC => {
        if ("string" === typeof FC) return FC;
        const IC = "str" in FC ? FC.str : FC;
        return "string" === typeof IC ? IC : "entityName" in IC ? IC.entityName : "translationKey" in IC ? CC(IC.translationKey, (0, wC.r)(IC.params, zC)) : ""
      })).join("")
    }

    function gC(CC, FC, zC, cC, gC) {
      return gC - cC < 6e4 ? CC(`${zC}JustNow`) : CC(zC, {
        time: (0, IC.Y)((0, wC.q)(FC, zC), cC, gC)
      })
    }
  },
  43071: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      f: () => pC,
      h: () => vC,
      j: () => GC,
      k: () => gC,
      n: () => IC,
      p: () => cC
    });
    const IC = 2;

    function wC(CC, FC, zC) {
      const IC = CC.filter((CC => CC.name !== FC)),
        wC = IC.filter((CC => "none" === CC.role)).sort(((CC, FC) => FC.at - CC.at)),
        cC = IC.filter((CC => "none" !== CC.role)).sort(((CC, FC) => zC.indexOf(CC.role) - zC.indexOf(FC.role) || FC.at - CC.at));
      return [...CC.some((CC => CC.name === FC)) && null !== FC ? [FC] : [], ...[...wC, ...cC].map((CC => CC.name))]
    }

    function cC(CC, FC) {
      const zC = CC.banned.map((CC => CC.name)),
        IC = new Set(zC);
      return {
        here: wC(CC.here, FC, CC.roles.map((CC => CC.role))),
        away: CC.away.filter((CC => !IC.has(CC.name))).map((CC => CC.name)),
        banned: zC
      }
    }

    function gC(CC, FC, zC) {
      const IC = new Set([...CC.here, ...CC.away, ...CC.banned]),
        wC = cC(FC, zC),
        gC = FC => {
          const zC = wC[FC].filter((CC => !IC.has(CC)));
          for (const CC of zC) IC.add(CC);
          return [...CC[FC], ...zC]
        };
      return {
        here: gC("here"),
        away: gC("away"),
        banned: gC("banned")
      }
    }

    function yC(CC, FC) {
      const zC = CC.here.find((CC => CC.name === FC));
      if (zC) return {
        section: "here",
        player: zC
      };
      const IC = CC.banned.find((CC => CC.name === FC));
      if (IC) return {
        section: "banned",
        bannedAt: IC.at
      };
      const wC = CC.away.find((CC => CC.name === FC));
      return wC ? {
        section: "away",
        player: wC
      } : {
        section: "gone"
      }
    }
    const kC = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function GC(CC) {
      const FC = CC.can.roles.filter((FC => "none" !== FC || "none" !== CC.role));
      return FC.some((FC => FC !== CC.role)) ? FC : []
    }

    function vC(CC, FC) {
      if ("banned" === CC.section) return {
        ...kC,
        unban: !0
      };
      if ("gone" === CC.section) return kC;
      const {
        player: zC
      } = CC, IC = "here" === CC.section, wC = GC(zC), cC = IC && FC && null !== zC.gamemode && zC.can.gamemode;
      return {
        gamemode: cC,
        roles: wC,
        fixedRole: 0 !== wC.length || "none" === zC.role && !cC ? null : zC.role,
        kick: IC && zC.can.kick,
        ban: zC.can.ban,
        unban: !1
      }
    }

    function pC(CC, FC) {
      return CC.here.filter((CC => CC.name !== FC && "none" === CC.role && CC.can.kick)).length
    }
  },
  43284: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      e: () => yC
    });
    var IC = zC(81),
      wC = zC(5096),
      cC = zC(43065);

    function gC() {
      const CC = (0, wC.l)("lobbyManage"),
        [FC, zC] = (0, IC.useReducer)((CC => CC + 1), 0),
        [gC] = (0, IC.useState)((() => new cC.b(zC)));
      return (0, IC.useEffect)((() => {
        const CC = gC.nextDeadline();
        if (null === CC) return;
        const FC = setTimeout((() => {
          gC.expire(Date.now()), zC()
        }), Math.max(0, CC - Date.now()));
        return () => {
          clearTimeout(FC)
        }
      })), (0, IC.useMemo)((() => null === CC ? null : {
        state: CC,
        send: (CC, FC, IC) => {
          const wC = gC.send(CC, FC, null !== IC && void 0 !== IC ? IC : null);
          return zC(), wC
        },
        statusOf: CC => gC.statusOf(CC, Date.now()),
        showStatus: (CC, FC) => {
          gC.show(CC, FC)
        },
        isPending: CC => gC.isPending(CC)
      }), [CC, FC, gC])
    }

    function yC() {
      const [CC, FC] = (0, IC.useState)(new Map);
      return {
        get: FC => CC.get(FC),
        hold: (0, IC.useCallback)(((CC, zC, IC) => {
          FC((FC => new Map(FC).set(CC, zC))), IC.then((() => {
            FC((FC => {
              const zC = new Map(FC);
              return zC.delete(CC), zC
            }))
          }))
        }), [])
      }
    }
  },
  45281: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(81);

    function wC(CC, FC) {
      if (FC) return CC.length - 1;
      const zC = CC.findLastIndex((CC => CC <= 1));
      return Math.max(0, zC)
    }

    function cC(CC) {
      let {
        pages: FC,
        bodyRef: zC,
        innerRef: cC,
        tabsRef: gC,
        mountedCount: yC,
        lastMounted: kC,
        placeFocused: GC
      } = CC;
      const vC = (0, IC.useRef)(new Map),
        [pC, nC] = (0, IC.useState)(null),
        MC = (0, IC.useRef)(pC),
        NC = (0, IC.useRef)(0),
        [iC, tC] = (0, IC.useState)(FC[0]),
        JC = null !== pC && void 0 !== pC ? pC : FC.includes(iC) ? iC : FC[0],
        fC = (0, IC.useRef)(GC);
      fC.current = GC;
      const UC = CC => {
          MC.current = CC, nC(CC)
        },
        SC = CC => {
          var FC;
          const IC = zC.current,
            wC = vC.current.get(CC);
          void 0 !== wC && (!0 !== (null === (FC = fC.current) || void 0 === FC ? void 0 : FC.call(fC, wC)) && (null === wC.previousElementSibling ? IC.scrollTop = 0 : wC.scrollIntoView({
            block: "start"
          })), NC.current = IC.scrollTop)
        },
        PC = () => {
          null !== MC.current && SC(MC.current)
        },
        WC = () => {
          const CC = zC.current,
            IC = CC.getBoundingClientRect().top,
            cC = FC.map((CC => {
              var FC, zC;
              return (null !== (FC = null === (zC = vC.current.get(CC)) || void 0 === zC ? void 0 : zC.getBoundingClientRect().top) && void 0 !== FC ? FC : 1 / 0) - IC
            })),
            gC = null === kC && CC.scrollTop + CC.clientHeight >= CC.scrollHeight - 1;
          tC(FC[wC(cC, gC)])
        },
        VC = () => {
          null !== MC.current && (UC(null), WC())
        };
      (0, IC.useLayoutEffect)((() => {
        null === MC.current || FC.includes(MC.current) || VC()
      })), (0, IC.useLayoutEffect)((() => {
        const CC = MC.current;
        null !== CC && (null === kC || FC.indexOf(kC) < FC.indexOf(CC)) && SC(CC)
      }), [yC]), (0, IC.useEffect)((() => {
        const CC = new ResizeObserver(PC);
        return CC.observe(zC.current), CC.observe(cC.current), () => {
          CC.disconnect()
        }
      }), []);
      const aC = (0, IC.useRef)(new Map);
      return {
        lit: JC,
        held: pC,
        jumpTo: CC => {
          UC(CC), SC(CC)
        },
        placeHeld: PC,
        sectionRef: CC => {
          let FC = aC.current.get(CC);
          return void 0 === FC && (FC = FC => {
            FC ? vC.current.set(CC, FC) : vC.current.delete(CC)
          }, aC.current.set(CC, FC)), FC
        },
        scrollerProps: {
          onScroll: () => {
            null === MC.current ? WC() : Math.abs(zC.current.scrollTop - NC.current) > 1 && VC()
          },
          onClick: CC => {
            var FC;
            null !== (FC = gC.current) && void 0 !== FC && FC.contains(CC.target) || VC()
          },
          onFocus: CC => {
            var FC;
            const zC = null === MC.current ? null : vC.current.get(MC.current);
            !zC || zC.contains(CC.target) || null !== (FC = gC.current) && void 0 !== FC && FC.contains(CC.target) || VC()
          }
        }
      }
    }
  },
  43198: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2346),
      yC = zC(1992),
      kC = zC(2009),
      GC = zC(1918),
      vC = zC(1449);

    function pC(CC) {
      let {
        label: FC,
        icon: zC,
        placeholder: wC,
        onSubmit: pC
      } = CC;
      const nC = (0, IC.useRef)(null),
        [MC, NC] = (0, IC.useState)(""),
        [iC, tC] = (0, IC.useState)("Enter"),
        [JC, fC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        if ("Success" !== iC && "Error" !== iC) return;
        const CC = setTimeout((() => {
          "Success" === iC && nC.current && (nC.current.value = "", NC("")), tC("Enter")
        }), "Success" === iC ? 1e3 : 4e3);
        return () => {
          clearTimeout(CC)
        }
      }), [iC]);
      const UC = () => {
        const CC = MC.trim();
        "" !== CC && "Enter" === iC && (tC("Loading"), pC(CC).then((CC => {
          nC.current && ("error" in CC ? null === CC.error ? tC("Enter") : (fC(CC.error), tC("Error")) : tC("Success"))
        })))
      };
      return (0, vC.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: CC => {
          CC.target === nC.current && "Escape" !== CC.key && CC.stopPropagation()
        },
        children: [(0, vC.jsxs)("div", {
          className: cC()("AddFriendBodyOverlay", `AddFriendBodyOverlay${iC}`),
          children: ["Loading" === iC && (0, vC.jsx)(kC.b, {}), "Success" === iC && (0, vC.jsx)(GC.d, {
            name: "check"
          }), "Error" === iC && JC]
        }), (0, vC.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, vC.jsx)(gC.e, {
            className: "PlayerSearchInput",
            domRef: nC,
            maxLength: 32,
            placeholderText: wC,
            ariaLabel: wC,
            stopPropagation: !1,
            onValueChange: CC => {
              NC(CC)
            },
            onEnter: UC
          }), (0, vC.jsxs)(yC.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== iC || "" === MC.trim(),
            onClick: UC,
            children: [(0, vC.jsx)(GC.d, {
              name: zC
            }), " ", FC]
          })]
        })]
      })
    }
  },
  43179: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1918),
      kC = zC(1449);
    const GC = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      vC = ["unlisted", "public", "whitelist", "private"];

    function pC(CC) {
      let {
        visibility: FC,
        onPick: zC
      } = CC;
      const {
        t: wC
      } = (0, gC.D)(), pC = (0, IC.useRef)([]), nC = (CC, FC) => {
        const zC = "ArrowRight" === CC.key || "ArrowDown" === CC.key ? 1 : "ArrowLeft" === CC.key || "ArrowUp" === CC.key ? -1 : 0;
        var IC;
        0 !== zC && (CC.preventDefault(), null === (IC = pC.current[(FC + zC + vC.length) % vC.length]) || void 0 === IC || IC.focus())
      };
      return (0, kC.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": wC("worldSocial:whoCanJoin"),
        children: vC.map(((CC, IC) => {
          const gC = CC === FC;
          return (0, kC.jsxs)("button", {
            ref: CC => {
              pC.current[IC] = CC
            },
            type: "button",
            className: cC()("WorldSocialTile", {
              WorldSocialTileSelected: gC
            }),
            "aria-pressed": gC,
            tabIndex: gC ? 0 : -1,
            onKeyDown: CC => {
              nC(CC, IC)
            },
            onClick: () => {
              zC(CC)
            },
            children: [(0, kC.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, kC.jsx)(yC.d, {
                name: GC[CC]
              })
            }), (0, kC.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, kC.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: wC(`worldSocial:${CC}`)
              }), (0, kC.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: wC(`worldSocial:${CC}Description`)
              })]
            })]
          }, CC)
        }))
      })
    }
  },
  43192: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC
    });
    var IC = zC(1598),
      wC = zC(4046),
      cC = zC(7639),
      gC = zC(1449);

    function yC(CC) {
      let {
        tn: FC,
        children: zC,
        ...yC
      } = CC;
      const {
        t: kC
      } = (0, IC.D)();
      return (0, gC.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          FC.onChange(!FC.on)
        },
        children: (0, gC.jsx)(wC.f, {
          ...yC,
          opensProfileCard: !1,
          children: (0, gC.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: CC => {
              CC.stopPropagation()
            },
            children: [zC, (0, gC.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, gC.jsx)(cC.c, {
                checked: FC.on,
                disabled: !1,
                ariaLabel: kC("worldSocial:letJoin", {
                  playerName: yC.playerSocialPreview.name
                }),
                onChange: CC => {
                  FC.onChange(CC.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43174: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(1598),
      wC = zC(5141),
      cC = zC(7535),
      gC = zC(39877),
      yC = zC(39885),
      kC = zC(1992),
      GC = zC(1918),
      vC = zC(1449);

    function pC(CC) {
      let {
        worldCode: FC,
        message: zC,
        discordInvite: pC,
        pending: nC
      } = CC;
      const {
        t: MC
      } = (0, IC.D)(), NC = (0, wC.f)(), iC = (0, gC.g)(NC && null === zC);
      return null !== zC ? (0, vC.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, vC.jsx)(GC.d, {
          name: "lock"
        }), (0, vC.jsx)("span", {
          children: zC
        })]
      }) : (0, vC.jsx)(yC.b, {
        kind: NC ? "link" : "code",
        text: NC ? iC : FC,
        label: MC(NC ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: nC,
        extraButton: pC && (0, vC.jsxs)(kC.h, {
          className: "InviteLinkRowCopy",
          disabled: nC,
          onClick: cC.openDiscordInvite,
          children: [(0, vC.jsx)(GC.d, {
            name: "user-plus"
          }), " ", MC("general:invite")]
        })
      })
    }
  },
  43187: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => MC,
      h: () => nC,
      l: () => pC
    });
    var IC = zC(450),
      wC = zC(1598),
      cC = zC(2239),
      gC = zC(4046),
      yC = zC(3487),
      kC = zC(1992),
      GC = zC(43192),
      vC = zC(1449);

    function pC(CC, FC) {
      var zC;
      return {
        isError: !1,
        name: CC,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== FC && void 0 !== FC ? FC : {},
        nameColour: null !== (zC = null === FC || void 0 === FC ? void 0 : FC.nameColour) && void 0 !== zC ? zC : IC.c,
        location: {
          status: "offline"
        }
      }
    }

    function nC(CC) {
      let {
        player: FC,
        isFriend: zC = !1,
        status: IC,
        showLocation: kC = void 0 === IC,
        tn: pC,
        onSendFriendRequest: nC,
        actions: MC,
        zIndex: NC
      } = CC;
      const {
        t: iC
      } = (0, wC.D)();
      let tC = IC;
      null !== pC && void 0 !== pC && pC.on && (tC = (0, vC.jsxs)(vC.Fragment, {
        children: [null !== IC && void 0 !== IC ? IC : (0, vC.jsx)(yC.c, {
          socialPreview: FC
        }), (0, vC.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", iC("worldSocial:canJoin")]
        })]
      }));
      const JC = {
        playerSocialPreview: FC,
        isFriend: zC,
        hideFriendBadge: !0,
        onFriendRemoved: zC ? CC => {
          cC.b.removeFriendFromState(CC)
        } : void 0,
        status: tC,
        showLocation: kC,
        onSendFriendRequest: nC,
        zIndex: NC
      };
      return pC ? (0, vC.jsx)(GC.d, {
        ...JC,
        tn: pC,
        children: MC
      }) : (0, vC.jsx)(gC.f, {
        ...JC,
        opensProfileCard: !1,
        children: MC || void 0
      })
    }

    function MC(CC) {
      let {
        row: FC,
        tn: zC,
        canInvite: IC,
        pending: cC,
        invited: gC,
        onInvite: yC,
        zIndex: GC
      } = CC;
      const {
        t: pC
      } = (0, wC.D)(), MC = "online" === FC.place ? kC.h : kC.k;
      return (0, vC.jsx)(nC, {
        player: FC.friend,
        isFriend: !0,
        status: "here" === FC.place ? pC("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        tn: zC,
        zIndex: GC,
        actions: IC && (0, vC.jsx)(MC, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: cC || gC,
          onClick: yC,
          ariaLabel: `${pC("worldSocial:invite")} ${FC.friend.name}`,
          children: pC(gC ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43166: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => kC,
      f: () => tC
    });
    var IC = zC(81),
      wC = zC(3307),
      cC = zC(2778),
      gC = zC(1479),
      yC = zC(2251);

    function kC(CC) {
      const FC = {
        lobbyName: CC,
        answer: null,
        response: wC.b.getSocialSettings(CC)
      };
      return FC.response.then((CC => {
        FC.answer = CC
      })), FC
    }
    const GC = new Map;

    function vC(CC) {
      GC.set(CC.lobbyName, CC)
    }

    function pC(CC) {
      var FC;
      const zC = null !== (FC = GC.get(CC)) && void 0 !== FC ? FC : null;
      return null !== zC && void 0 !== zC && zC.answer && "error" in zC.answer ? null : zC
    }
    const nC = new Map;

    function MC() {
      var CC, FC;
      return null !== (CC = null === (FC = gC.userContextManager.peekCurrentUserContextOwner()) || void 0 === FC ? void 0 : FC.whamm) && void 0 !== CC ? CC : null
    }

    function NC(CC) {
      var FC;
      if (!CC) return null;
      const zC = "owner" === CC.you.role || "coOwner" === CC.you.role;
      return {
        visibility: CC.visibility,
        canManage: zC,
        whitelist: zC ? [...null !== (FC = CC.whitelist) && void 0 !== FC ? FC : []] : []
      }
    }

    function iC(CC, FC) {
      if (null !== FC && void 0 !== FC && FC.answer && "settings" in FC.answer) return {
        settings: FC.answer.settings,
        cached: !1
      };
      const zC = NC(cC.d.get("lobbyManage"));
      if (zC) return {
        settings: zC,
        cached: !1
      };
      const IC = nC.get(CC),
        wC = MC(),
        gC = IC && null !== wC && IC.account === wC && !IC.settings.canManage ? IC.settings : null;
      return {
        settings: gC,
        cached: null !== gC
      }
    }

    function tC(CC) {
      const [FC] = (0, IC.useState)((() => pC(CC))), [zC] = (0, IC.useState)((() => iC(CC, FC))), [cC, gC] = (0, IC.useState)(zC.settings), [kC, vC] = (0, IC.useState)(null === zC.settings || zC.cached), [NC, tC] = (0, IC.useState)(!0), JC = (0, IC.useRef)(cC);
      JC.current = cC;
      const fC = (0, IC.useRef)(zC.cached),
        UC = (0, IC.useRef)(0),
        SC = (0, IC.useRef)(0),
        PC = (0, IC.useRef)(!1),
        WC = (0, IC.useRef)(!0),
        VC = (0, IC.useCallback)(((FC, zC) => {
          fC.current = !1, null !== zC && zC === MC() && nC.set(CC, {
            account: zC,
            settings: FC
          })
        }), [CC]),
        aC = (0, IC.useCallback)((async FC => {
          const zC = ++UC.current,
            IC = MC(),
            cC = await (null !== FC && void 0 !== FC ? FC : wC.b.getSocialSettings(CC));
          WC.current && zC === UC.current && (tC(!1), vC(!1), "error" in cC ? fC.current && (fC.current = !1, nC.delete(CC), JC.current = null, gC(null)) : (VC(cC.settings, IC), gC(cC.settings)))
        }), [CC, VC]),
        HC = (0, IC.useCallback)((() => {
          tC(!0), aC()
        }), [aC]),
        RC = (0, IC.useCallback)((() => {
          SC.current > 0 ? PC.current = !0 : aC()
        }), [aC]);
      (0, IC.useEffect)((() => (WC.current = !0, GC.delete(CC), tC(!0), aC(null === FC || void 0 === FC ? void 0 : FC.response), () => {
        WC.current = !1
      })), [aC, CC, FC]);
      const OC = CC => {
        UC.current++, fC.current = !1, tC(!1), vC(!1), JC.current = CC, gC(CC)
      };
      return {
        settings: cC,
        unconfirmed: kC,
        loading: NC,
        retry: HC,
        refresh: RC,
        change: async function(FC, zC) {
          let {
            quiet: IC = !1,
            onAnswer: cC
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gC = JC.current;
          if (null === gC) return !1;
          const kC = MC();
          OC(zC(gC)), SC.current > 0 && (PC.current = !0), SC.current++;
          const GC = await wC.b.setSocialSettings(CC, FC);
          SC.current--;
          const vC = !("error" in GC);
          if (!WC.current) return vC;
          if (null === cC || void 0 === cC || cC(GC), IC);
          else if ("error" in GC) yC.f.showMessage({
            translationKey: GC.error
          });
          else
            for (const CC of GC.notFound) yC.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: CC
              }
            });
          if (SC.current > 0) return vC;
          const pC = PC.current;
          return PC.current = !1, !pC && "settings" in GC ? (VC(GC.settings, kC), OC(GC.settings)) : (pC || OC(gC), aC()), vC
        }
      }
    }
  },
  43171: (CC, FC, zC) => {
    function IC(CC, FC) {
      const zC = FC.toLowerCase();
      for (const IC of CC)
        if (IC.toLowerCase() === zC) return !0;
      return !1
    }

    function wC(CC, FC, zC) {
      const wC = [],
        cC = [],
        gC = [];
      for (const yC of CC) !yC.isError && yC.name && ("inGame" === yC.location.status && yC.location.inLobbyName === FC || IC(zC, yC.name) ? cC.push({
        friend: yC,
        place: "here"
      }) : "offline" === yC.location.status ? gC.push({
        friend: yC,
        place: "offline"
      }) : wC.push({
        friend: yC,
        place: "online"
      }));
      return [...wC, ...cC, ...gC]
    }

    function cC(CC, FC, zC) {
      const wC = [],
        cC = CC.flatMap((CC => "here" === CC.place ? [CC.friend.name] : []));
      for (const gC of [...cC, ...FC]) IC(wC, gC) || IC(zC, gC) || wC.push(gC);
      return wC
    }

    function gC(CC, FC) {
      return null === CC || void 0 === CC || !CC.canManage || IC(CC.whitelist, FC) ? "none" : "whitelist" === CC.visibility ? "required" : "quiet"
    }

    function yC(CC) {
      if (null === CC) return !0;
      const {
        visibility: FC
      } = CC;
      return "public" === FC || "unlisted" === FC || "whitelist" === FC && CC.canManage
    }

    function kC(CC, FC, zC) {
      if (zC) {
        const zC = FC.filter((FC => !IC(CC.whitelist, FC)));
        return {
          ...CC,
          whitelist: [...CC.whitelist, ...zC]
        }
      }
      return {
        ...CC,
        whitelist: CC.whitelist.filter((CC => !IC(FC, CC)))
      }
    }

    function GC(CC, FC) {
      const zC = [];
      for (let IC = 0; IC < CC.length; IC += FC) zC.push(CC.slice(IC, IC + FC));
      return zC
    }
    zC.d(FC, {
      c: () => yC,
      d: () => cC,
      g: () => wC,
      j: () => IC,
      k: () => GC,
      m: () => gC,
      p: () => kC
    })
  },
  43454: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(81),
      wC = zC(5096);

    function cC() {
      const CC = (0, wC.l)("lobbyLeaderboardInfo");
      return (0, IC.useMemo)((() => gC(CC)), [CC])
    }

    function gC(CC) {
      if (null === CC) return null;
      const FC = Object.entries(CC),
        zC = FC.filter((CC => {
          let [, FC] = CC;
          return void 0 !== FC
        }));
      if (zC.length === FC.length) return CC;
      const IC = Object.fromEntries(zC),
        wC = Object.keys(CC).filter((CC => !Object.hasOwn(IC, CC)));
      return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${wC.join(", ")}`), IC
    }
  },
  8861: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      d: () => pC,
      h: () => nC,
      i: () => tC,
      j: () => kC,
      k: () => IC,
      m: () => MC,
      n: () => NC,
      o: () => iC,
      s: () => cC,
      t: () => yC,
      v: () => GC
    });
    const IC = ["public", "unlisted", "private"],
      wC = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      cC = 20,
      gC = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yC = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      kC = ["default", "customSchematic"],
      GC = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      vC = ["survival", "peaceful", "creative"],
      pC = ["default", "flat", "twoDimensions", "skyGrid"],
      nC = ["dayNight", "fallDamage", "survivalGuns"],
      MC = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function NC(CC) {
      return vC.includes(CC)
    }

    function iC(CC) {
      return pC.includes(CC)
    }
    const tC = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);