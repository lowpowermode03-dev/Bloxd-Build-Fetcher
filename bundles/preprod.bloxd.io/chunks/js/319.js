export const id = 319;
export const ids = [319];
export const modules = {
  44117: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      LobbyManageView: () => Hm
    });
    var uE = XE(86),
      OE = XE(2018),
      pE = XE(42306),
      lE = XE(4269),
      UE = XE(4271),
      DE = XE(42139),
      qE = XE(1392),
      CE = XE.n(qE),
      IE = XE(1530),
      cE = XE(38879),
      LE = XE(1897),
      ME = XE(2001),
      eE = XE(1190);
    var AE = XE(2682),
      PE = XE(5504),
      oE = XE(1991),
      JE = XE(41782),
      TE = XE(5374),
      yE = XE(5513),
      bE = XE(2680),
      HE = XE(42031),
      hE = XE(2210),
      jE = XE(5262),
      zE = XE(460);

    function QE(EE, mE, XE) {
      return mE.map((mE => {
        if ("string" === typeof mE) return mE;
        const uE = "str" in mE ? mE.str : mE;
        return "string" === typeof uE ? uE : "entityName" in uE ? uE.entityName : "translationKey" in uE ? EE(uE.translationKey, (0, IE.r)(uE.params, XE)) : ""
      })).join("")
    }

    function SE(EE, mE, XE, uE, OE) {
      return OE - uE < 6e4 ? EE(`${XE}JustNow`) : EE(XE, {
        time: (0, zE.O)((0, IE.q)(mE, XE), uE, OE)
      })
    }
    var iE = XE(2599),
      sE = XE(2306),
      RE = XE(1412);

    function BE(EE) {
      let {
        status: mE
      } = EE;
      return (0, RE.jsx)("span", {
        className: CE()("LobbyManageStatus", {
          LobbyManageStatusRefused: !mE.ok
        }),
        children: (0, RE.jsx)(iE.c, {
          text: mE.text
        })
      })
    }

    function fE(EE) {
      let {
        names: mE,
        cap: XE,
        filterFrom: OE,
        moreLabel: pE,
        reveal: lE = null,
        renderRow: UE
      } = EE;
      const {
        t: DE
      } = (0, IE.F)(), [qE, CE] = (0, uE.useState)(!1), [cE, ME] = (0, uE.useState)(""), eE = qE || null !== lE && mE.indexOf(lE) >= XE, AE = (eE || mE.length <= XE) && null !== OE && mE.length > OE, oE = cE.trim().toLowerCase();
      let JE = eE ? mE : mE.slice(0, XE);
      return AE && "" !== oE && (JE = JE.filter((EE => EE.toLowerCase().includes(oE)))), (0, RE.jsxs)(RE.Fragment, {
        children: [AE && (0, RE.jsx)(sE.e, {
          className: "LobbyManageFilter",
          placeholderText: DE("lobbyManage:findName"),
          ariaLabel: DE("lobbyManage:findName"),
          onValueChange: EE => {
            ME(EE)
          }
        }), JE.length > 0 && (0, RE.jsx)("div", {
          className: "PlayerRows",
          children: JE.map(((EE, mE) => UE(EE, JE.length - mE)))
        }), !eE && mE.length > XE && (0, RE.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, RE.jsx)(PE.e, {
            label: (0, RE.jsxs)(RE.Fragment, {
              children: [pE, " ", (0, RE.jsx)(LE.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              CE(!0)
            }
          })
        })]
      })
    }

    function KE(EE) {
      let {
        value: mE,
        placeholder: XE,
        ariaLabel: OE,
        maxLength: pE,
        wide: lE = !1,
        onSave: UE
      } = EE;
      const DE = (0, uE.useRef)(null),
        [qE, IE] = (0, uE.useState)(0),
        cE = (0, uE.useRef)(!0),
        LE = (0, uE.useRef)(null),
        ME = (0, uE.useRef)({
          value: mE,
          onSave: UE
        });
      ME.current = {
        value: mE,
        onSave: UE
      };
      const eE = () => {
        const EE = LE.current;
        LE.current = null, null !== EE && EE !== ME.current.value && ME.current.onSave(EE).then((() => {
          cE.current && IE((EE => EE + 1))
        }))
      };
      return (0, uE.useEffect)((() => {
        null === LE.current && DE.current && (DE.current.value = mE)
      }), [mE, qE]), (0, uE.useEffect)((() => () => {
        cE.current = !1, eE()
      }), []), (0, RE.jsx)("div", {
        className: CE()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: lE
        }),
        onBlur: eE,
        children: (0, RE.jsx)(sE.e, {
          domRef: DE,
          defaultValue: mE,
          placeholderText: XE,
          ariaLabel: OE,
          maxLength: pE,
          onValueChange: EE => {
            LE.current = EE
          },
          onEnter: eE
        })
      })
    }
    const gE = ["mod", "coOwner"],
      WE = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function xE(EE) {
      var mE, XE, pE, lE;
      let {
        name: UE,
        place: qE,
        openedIn: CE,
        isYou: cE,
        manage: ME,
        hiddenNames: eE,
        zIndex: AE
      } = EE;
      const {
        t: PE,
        selectedLanguage: zE
      } = (0, IE.F)(), [iE, sE] = (0, uE.useState)(null), {
        state: fE
      } = ME, KE = `player:${UE}`, xE = (0, JE.h)(qE, null !== fE.gamemodes), NE = ME.statusOf(KE), FE = ME.isPending(KE), wE = (0, DE.i)(), GE = Date.now(), vE = EE => {
        var mE, XE;
        return null !== (mE = null === (XE = (EE => fE.roles.find((mE => mE.role === EE)))(EE)) || void 0 === XE ? void 0 : XE.label) && void 0 !== mE ? mE : EE
      }, nE = EE => {
        const mE = WE[EE];
        return void 0 === mE ? void 0 : PE(mE)
      }, VE = "here" === qE.section || "away" === qE.section ? qE.player : null, YE = null !== (mE = wE.get("role")) && void 0 !== mE ? mE : null === VE || void 0 === VE ? void 0 : VE.role, kE = "here" === qE.section ? qE.player.id : null, rE = (0, bE.b)(UE), ZE = null === kE ? null !== (XE = (0, yE.c)(UE)) && void 0 !== XE ? XE : (0, HE.g)(UE, null) : (0, yE.i)(kE, UE).playerSocialPreview, dE = function() {
        ME.send(...arguments)
      }, aE = (EE, mE) => {
        wE.hold("role", EE, ME.send({
          type: "setRole",
          name: UE,
          role: EE
        }, KE, mE))
      };
      let tE = null;
      if ("ban" === (null === iE || void 0 === iE ? void 0 : iE.kind)) tE = PE("lobbyManageEntry:banConfirm", {
        playerName: UE
      });
      else if ("role" === (null === iE || void 0 === iE ? void 0 : iE.kind)) {
        var Em;
        tE = `${PE("lobbyManage:roleConfirm",{playerName:UE,role:vE(iE.role)})} ${null!==(Em=nE(iE.role))&&void 0!==Em?Em:""}`
      } else if (NE) tE = (0, RE.jsx)(BE, {
        status: NE
      });
      else if (cE) tE = PE("lobbyManage:you");
      else if ("here" === qE.section) "none" === qE.player.role && GE - qE.player.at < 6e5 && (tE = SE(PE, zE.code, "lobbyManage:joinedAgo", qE.player.at, GE));
      else if ("away" === qE.section) {
        if (qE.player.at > 0) {
          const EE = "kicked" === qE.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          tE = SE(PE, zE.code, EE, qE.player.at, GE)
        }
      } else "banned" === qE.section ? null !== qE.bannedAt && (tE = SE(PE, zE.code, "lobbyManage:bannedAgo", qE.bannedAt, GE)) : "banned" === CE && (tE = PE("lobbyManageEntry:unbanned"));
      return (0, RE.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": UE,
        children: (0, RE.jsxs)(TE.g, {
          playerSocialPreview: ZE,
          isFriend: rE,
          onFriendRemoved: EE => {
            hE.e.removeFriendFromState(EE)
          },
          status: tE,
          opensProfileCard: !cE && (0, yE.k)(!0, UE, eE),
          zIndex: AE,
          children: [null !== iE && (0, RE.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === iE.kind && (0, RE.jsxs)(oE.P, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                sE(null), dE({
                  type: "ban",
                  name: UE
                }, KE)
              },
              children: [(0, RE.jsx)(LE.d, {
                name: "gavel"
              }), (0, RE.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: PE("lobbyManageEntry:ban")
              })]
            }), "role" === iE.kind && (0, RE.jsx)(oE.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: iE.role
              },
              onClick: () => {
                sE(null), aE(iE.role)
              },
              children: PE("lobbyManage:makeRole", {
                role: vE(iE.role)
              })
            }), (0, RE.jsx)(oE.j, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                sE(null)
              },
              children: PE("general:cancel")
            })]
          }), null === iE && (0, RE.jsxs)(RE.Fragment, {
            children: [(0, RE.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [xE.gamemode && null !== VE && (0, RE.jsx)(jE.e, {
                options: (null !== (pE = fE.gamemodes) && void 0 !== pE ? pE : []).map((EE => ({
                  value: EE.value,
                  label: QE(PE, EE.label, eE)
                }))),
                value: null !== (lE = wE.get("gamemode")) && void 0 !== lE ? lE : VE.gamemode,
                disabled: FE,
                revealOnOpen: !0,
                onChange: EE => {
                  (0, OE.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: EE.value
                  }), wE.hold("gamemode", EE.value, ME.send({
                    type: "setGamemode",
                    name: UE,
                    gamemode: EE.value
                  }, KE))
                }
              }), xE.roles.length > 0 && null !== VE && (0, RE.jsx)(jE.e, {
                options: [...fE.roles].reverse().filter((EE => xE.roles.includes(EE.role))).map((EE => ({
                  value: EE.role,
                  label: EE.label
                }))),
                value: "none" === YE ? void 0 : YE,
                placeholder: PE("lobbyManageEntry:giveRole"),
                disabled: FE,
                revealOnOpen: !0,
                onChange: EE => {
                  var mE;
                  (mE = EE.value) !== (null === VE || void 0 === VE ? void 0 : VE.role) && (gE.includes(mE) ? sE({
                    kind: "role",
                    role: mE
                  }) : ((0, OE.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: mE
                  }), aE(mE, nE(mE))))
                }
              }), null !== xE.fixedRole && (0, RE.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: vE(xE.fixedRole)
              })]
            }), (0, RE.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [xE.kick && (0, RE.jsxs)(oE.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${PE("lobbyManageEntry:kick")} ${UE}`,
                disabled: FE,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  dE({
                    type: "kick",
                    name: UE
                  }, KE)
                },
                children: [(0, RE.jsx)(LE.d, {
                  name: "person-falling-burst"
                }), (0, RE.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: PE("lobbyManageEntry:kick")
                })]
              }), xE.ban && (0, RE.jsxs)(oE.Q, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${PE("lobbyManageEntry:ban")} ${UE}`,
                disabled: FE,
                padDestructive: !0,
                onClick: () => {
                  sE({
                    kind: "ban"
                  })
                },
                children: [(0, RE.jsx)(LE.d, {
                  name: "gavel"
                }), (0, RE.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: PE("lobbyManageEntry:ban")
                })]
              }), xE.unban && (0, RE.jsxs)(oE.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${PE("lobbyManageEntry:unban")} ${UE}`,
                disabled: FE,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  dE({
                    type: "unban",
                    name: UE
                  }, KE)
                },
                children: [(0, RE.jsx)(LE.d, {
                  name: "user-unlock"
                }), (0, RE.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: PE("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var NE = XE(5602);

    function FE(EE) {
      var mE, XE, OE, pE;
      let {
        manage: lE,
        focusRequest: UE,
        onFocused: DE
      } = EE;
      const {
        t: qE
      } = (0, IE.F)(), CE = (0, AE.k)("players"), cE = (0, AE.k)("hiddenPlayerNames"), ME = (0, uE.useRef)(null), {
        state: eE
      } = lE, TE = null === CE.localId ? null : null !== (mE = null === (XE = CE.byId[CE.localId]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : null, [yE] = (0, uE.useState)((() => (0, JE.q)(eE, TE))), bE = (0, JE.o)(yE, eE, TE), [HE, hE] = (0, uE.useState)(!1), jE = (0, JE.f)(eE, TE), zE = lE.statusOf("kickAll");
      (0, uE.useEffect)((() => {
        var EE, mE;
        if (null === UE) return;
        const XE = null === (EE = ME.current) || void 0 === EE ? void 0 : EE.querySelector(`[data-lobby-manage-row="${CSS.escape(UE.name)}"]`);
        null === XE || void 0 === XE || XE.scrollIntoView({
          block: "center"
        }), null === XE || void 0 === XE || null === (mE = XE.querySelector(".ProfilePreview")) || void 0 === mE || mE.focus({
          preventScroll: !0
        }), DE(UE.seq)
      }), [null === UE || void 0 === UE ? void 0 : UE.seq]);
      const QE = EE => (mE, XE) => (0, RE.jsx)(xE, {
        name: mE,
        place: (0, JE.d)(eE, mE),
        openedIn: EE,
        isYou: mE === TE,
        manage: lE,
        hiddenNames: cE,
        zIndex: XE
      }, mE);
      return (0, RE.jsxs)("div", {
        ref: ME,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [bE.here.length > 0 && (0, RE.jsxs)(NE.c, {
          className: "LobbyManageBox",
          children: [(0, RE.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, RE.jsx)(PE.e, {
              label: qE("lobbyManage:here"),
              meta: eE.here.length
            }), jE >= JE.p && !HE && (0, RE.jsxs)(oE.Q, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: lE.isPending("kickAll"),
              onClick: () => {
                hE(!0)
              },
              children: [(0, RE.jsx)(LE.d, {
                name: "person-falling-burst"
              }), " ", qE("lobbyManage:kickAll")]
            })]
          }), HE && jE >= JE.p && (0, RE.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, RE.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: qE("lobbyManage:kickAllConfirm", {
                count: jE
              })
            }), (0, RE.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, RE.jsx)(oE.P, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  hE(!1), lE.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: qE("lobbyManage:kickAll")
              }), (0, RE.jsx)(oE.j, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  hE(!1)
                },
                children: qE("general:cancel")
              })]
            })]
          }), zE && (0, RE.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, RE.jsx)(BE, {
              status: zE
            })
          }), (0, RE.jsx)(fE, {
            names: bE.here,
            cap: bE.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: QE("here")
          })]
        }), bE.away.length > 0 && (0, RE.jsxs)(NE.c, {
          className: "LobbyManageBox",
          children: [(0, RE.jsx)(PE.e, {
            label: qE("lobbyManage:notHere"),
            meta: bE.away.length
          }), (0, RE.jsx)(fE, {
            names: bE.away,
            cap: 5,
            filterFrom: null,
            moreLabel: qE("lobbyManage:allCount", {
              count: bE.away.length
            }),
            reveal: null !== (OE = null === UE || void 0 === UE ? void 0 : UE.name) && void 0 !== OE ? OE : null,
            renderRow: QE("away")
          })]
        }), bE.banned.length > 0 && (0, RE.jsxs)(NE.c, {
          className: "LobbyManageBox",
          children: [(0, RE.jsx)(PE.e, {
            label: qE("lobbyManage:banned"),
            meta: bE.banned.length
          }), (0, RE.jsx)(fE, {
            names: bE.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: qE("lobbyManage:allCount", {
              count: bE.banned.length
            }),
            reveal: null !== (pE = null === UE || void 0 === UE ? void 0 : UE.name) && void 0 !== pE ? pE : null,
            renderRow: QE("banned")
          })]
        })]
      })
    }
    var wE = XE(7094),
      GE = XE(42010),
      vE = XE(42027),
      nE = XE(42019),
      VE = XE(42012),
      YE = XE(3047),
      kE = XE(42038),
      rE = XE(42044);

    function ZE(EE) {
      const mE = new Set;
      for (const XE of EE) mE.add(XE.toLowerCase());
      return mE
    }

    function dE(EE) {
      var mE, XE;
      let {
        state: OE,
        lobbyName: pE,
        listed: lE,
        isListed: UE,
        Ry: DE,
        pW: qE,
        statusOf: CE
      } = EE;
      const {
        t: cE,
        selectedLanguage: LE
      } = (0, IE.F)(), ME = (0, hE.n)(), eE = (0, AE.k)("players"), oE = null === eE.localId ? null : null !== (mE = null === (XE = eE.byId[eE.localId]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : null, JE = (0, uE.useMemo)((() => (0, VE.i)(ME.friends, pE, OE.here.map((EE => EE.name)))), [ME.friends, pE, OE.here]), TE = new Map(JE.map((EE => [EE.friend.name.toLowerCase(), EE]))), bE = function(EE) {
        let {
          refused: mE,
          listed: XE,
          here: uE,
          friends: OE,
          excluded: pE
        } = EE;
        const lE = ZE(pE),
          UE = EE => EE.filter((EE => {
            const mE = EE.toLowerCase();
            return !lE.has(mE) && (lE.add(mE), !0)
          }));
        return {
          added: [],
          refused: UE(mE),
          listed: UE(XE),
          suggested: UE([...uE, ...OE])
        }
      }({
        refused: OE.refused.map((EE => EE.name)),
        listed: lE,
        here: OE.here.map((EE => EE.name)),
        friends: JE.flatMap((EE => "here" === EE.place ? [] : [EE.friend.name])),
        excluded: [...null === oE ? [] : [oE], ...[...OE.here, ...OE.away].flatMap((EE => "none" === EE.role || (0, VE.k)(lE, EE.name) ? [] : [EE.name]))]
      }), [jE] = (0, uE.useState)(bE), [zE, QE] = (0, uE.useState)([]), iE = function(EE, mE, XE) {
        const uE = ZE(XE),
          OE = ZE([...XE, ...EE.refused, ...EE.listed, ...EE.suggested]),
          pE = XE => [...EE[XE].filter((EE => !uE.has(EE.toLowerCase()))), ...mE[XE].filter((EE => {
            const mE = EE.toLowerCase();
            return !OE.has(mE) && (OE.add(mE), !0)
          }))];
        return {
          added: [...XE],
          refused: pE("refused"),
          listed: pE("listed"),
          suggested: pE("suggested")
        }
      }(jE, bE, zE), sE = (EE, mE) => {
        var XE, uE;
        const pE = EE.toLowerCase(),
          lE = TE.get(pE),
          qE = OE.here.find((EE => EE.name.toLowerCase() === pE)),
          IE = OE.refused.find((EE => EE.name.toLowerCase() === pE)),
          ME = null !== (XE = null === CE || void 0 === CE ? void 0 : CE(EE)) && void 0 !== XE ? XE : null;
        let eE = null;
        ME ? eE = (0, RE.jsx)(BE, {
          status: ME
        }) : IE ? eE = SE(cE, LE.code, "lobbyManage:triedToJoinAgo", IE.at, Date.now()) : lE && qE ? eE = cE("lobbyManage:friendHere") : lE ? eE = "online" === lE.place ? cE("lobbyManage:friendOnline") : cE("lobbyManage:friend") : qE && (eE = cE("lobbyManage:hereStatus"));
        let AE = null !== (uE = null === lE || void 0 === lE ? void 0 : lE.friend) && void 0 !== uE ? uE : (0, HE.g)(EE, null);
        return !lE && null !== qE && void 0 !== qE && qE.id && (AE = (0, yE.i)(qE.id, qE.name).playerSocialPreview), (0, RE.jsx)(kE.e, {
          playerSocialPreview: AE,
          isFriend: void 0 !== lE,
          hideFriendBadge: !0,
          status: eE,
          zIndex: mE,
          KI: {
            on: UE(EE),
            onChange: mE => {
              DE(EE, mE)
            }
          }
        }, pE)
      }, KE = [...iE.added, ...iE.refused];
      return (0, RE.jsxs)(NE.c, {
        className: "LobbyManageBox",
        children: [(0, RE.jsx)(PE.e, {
          label: cE("worldSocial:whitelist"),
          meta: lE.length
        }), (0, RE.jsx)(rE.b, {
          label: cE("lobbyManage:add"),
          icon: "user-check",
          placeholder: cE("socialBar:enterPlayerName"),
          onSubmit: async EE => {
            const mE = await qE(EE);
            return mE.ok && QE((mE => [EE, ...mE])), mE
          }
        }), KE.length > 0 && (0, RE.jsx)("div", {
          className: "PlayerRows",
          children: KE.map(((EE, mE) => sE(EE, KE.length - mE)))
        }), (0, RE.jsx)(fE, {
          names: iE.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: cE("lobbyManage:allOnWhitelist", {
            count: iE.listed.length
          }),
          renderRow: sE
        }), (0, RE.jsx)(fE, {
          names: iE.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: cE("lobbyManage:allCount", {
            count: iE.suggested.length
          }),
          renderRow: sE
        })]
      })
    }

    function aE(EE) {
      let {
        manage: mE,
        listing: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)(), pE = (EE, XE) => ((0, OE.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: EE
      }), mE.send({
        type: "setListing",
        field: EE,
        value: XE
      }, `listing:${EE}`)), lE = EE => {
        const XE = mE.statusOf(`listing:${EE}`);
        return XE && !XE.ok && (0, RE.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, RE.jsx)(BE, {
            status: XE
          })
        })
      };
      return (0, RE.jsxs)(NE.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, RE.jsx)(PE.e, {
          label: uE("lobbyManage:inWorldsList")
        }), (0, RE.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, RE.jsx)("div", {
            className: "SliderText",
            children: uE("lobbyManage:description")
          }), (0, RE.jsx)(KE, {
            value: XE.description,
            ariaLabel: uE("lobbyManage:description"),
            wide: !0,
            onSave: EE => pE("description", EE)
          })]
        }), lE("description"), (0, RE.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, RE.jsx)("div", {
            className: "SliderText",
            children: uE("lobbyManage:emojis")
          }), (0, RE.jsx)(KE, {
            value: XE.emojis,
            ariaLabel: uE("lobbyManage:emojis"),
            onSave: EE => pE("emojis", EE)
          })]
        }), lE("emojis"), (0, RE.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, RE.jsx)("div", {
            className: "SliderText",
            children: uE("lobbyManage:colour")
          }), (0, RE.jsx)(tE, {
            value: XE.colour,
            ariaLabel: uE("lobbyManage:colour"),
            onSave: EE => {
              pE("colour", EE)
            }
          })]
        }), lE("colour")]
      })
    }

    function tE(EE) {
      let {
        value: mE,
        ariaLabel: XE,
        onSave: OE
      } = EE;
      const pE = (0, uE.useRef)(null),
        lE = (0, uE.useRef)({
          value: mE,
          onSave: OE
        });
      lE.current = {
        value: mE,
        onSave: OE
      };
      const UE = (0, uE.useRef)(null),
        DE = (0, uE.useRef)(!1),
        qE = EE => {
          DE.current && EE.value !== lE.current.value && EE.value !== UE.current && (UE.current = EE.value, lE.current.onSave(EE.value))
        };
      return (0, uE.useEffect)((() => {
        pE.current && document.activeElement !== pE.current && (pE.current.value = mE)
      }), [mE]), (0, uE.useEffect)((() => {
        const EE = pE.current,
          mE = () => {
            qE(EE)
          };
        return EE.addEventListener("change", mE), () => {
          EE.removeEventListener("change", mE), qE(EE)
        }
      }), []), (0, RE.jsx)("input", {
        ref: pE,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: mE,
        "aria-label": XE,
        onInput: () => {
          DE.current = !0
        },
        onBlur: EE => {
          qE(EE.currentTarget)
        }
      })
    }

    function Em(EE) {
      let {
        manage: mE
      } = EE;
      const {
        lobbyName: XE,
        shownLobbyName: uE
      } = (0, AE.k)("connectedGame");
      return mE.state.you.canSetVisibility && null !== XE ? (0, RE.jsx)(Xm, {
        manage: mE,
        lobbyName: XE,
        worldCode: null !== uE && void 0 !== uE ? uE : XE
      }, XE) : (0, RE.jsx)(um, {
        manage: mE,
        lobbyName: null !== XE && void 0 !== XE ? XE : ""
      })
    }

    function mm(EE) {
      return EE.map((EE => EE.toLowerCase())).sort().join(",")
    }

    function Xm(EE) {
      var mE;
      let {
        manage: XE,
        lobbyName: pE,
        worldCode: lE
      } = EE;
      const {
        t: UE
      } = (0, IE.F)(), {
        settings: DE,
        loading: qE,
        change: CE,
        retry: cE,
        refresh: LE
      } = (0, GE.h)(pE), eE = (0, hE.n)(), {
        state: AE
      } = XE, JE = (0, uE.useRef)(DE);
      JE.current = DE;
      const TE = mm(null !== (mE = AE.whitelist) && void 0 !== mE ? mE : []),
        yE = null !== AE.whitelist;
      (0, uE.useEffect)((() => {
        const EE = JE.current;
        null !== EE && (EE.visibility !== AE.visibility || yE && mm(EE.whitelist) !== TE) && LE()
      }), [AE.visibility, TE, yE, LE]);
      const bE = async (EE, mE) => {
        let XE = null;
        return await CE(EE, mE, {
          quiet: !0,
          onAnswer: EE => {
            XE = EE
          }
        }), XE
      }, HE = (EE, mE) => {
        null !== mE && "error" in mE && XE.showStatus(EE, {
          ok: !1,
          text: [UE(mE.error)]
        })
      }, jE = async EE => {
        if (null === DE || EE === DE.visibility) return;
        (0, OE.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: EE
        });
        const mE = "whitelist" === EE ? (0, VE.h)((0, VE.i)(eE.friends, pE, AE.here.map((EE => EE.name))), YE.g.getRecentlyInvited(pE), DE.whitelist) : [],
          XE = await bE({
            setVisibility: EE
          }, (mE => ({
            ...mE,
            visibility: EE
          })));
        HE("mode", XE), null === XE || "error" in XE || await (async EE => {
          for (const mE of (0, VE.n)(EE, wE.x))
            if (!await CE({
                whitelistAdd: mE
              }, (EE => (0, VE.s)(EE, mE, !0)))) return !1;
          return !0
        })(mE)
      }, zE = (0, uE.useMemo)((() => {
        var EE;
        if (null === DE) return [];
        const mE = null !== (EE = AE.whitelist) && void 0 !== EE ? EE : [];
        return [...mE.filter((EE => (0, VE.k)(DE.whitelist, EE))), ...DE.whitelist.filter((EE => !(0, VE.k)(mE, EE)))]
      }), [DE, AE.whitelist]), QE = XE.statusOf("mode");
      return (0, RE.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, RE.jsxs)(NE.c, {
          className: "LobbyManageBox",
          children: [(0, RE.jsx)(PE.e, {
            label: UE("worldSocial:whoCanJoin")
          }), null === DE && qE && (0, RE.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, RE.jsx)(ME.b, {})
          }), null === DE && !qE && (0, RE.jsx)(oE.j, {
            className: "SmallTextLight",
            onClick: cE,
            children: UE("worldSocial:loadFailed")
          }), null !== DE && (0, RE.jsx)(vE.d, {
            visibility: DE.visibility,
            onPick: EE => {
              jE(EE)
            }
          }), QE && (0, RE.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, RE.jsx)(BE, {
              status: QE
            })
          }), null !== DE && "private" !== DE.visibility && (0, RE.jsx)(nE.d, {
            worldCode: lE,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === DE || void 0 === DE ? void 0 : DE.visibility) && (0, RE.jsx)(dE, {
          state: AE,
          lobbyName: pE,
          listed: zE,
          isListed: EE => (0, VE.k)(DE.whitelist, EE),
          Ry: (EE, mE) => {
            (0, OE.reportAnalyticsClick)(mE ? {
              id: "lobby_manage.whitelist_add",
              value: "KI"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), bE(mE ? {
              whitelistAdd: [EE]
            } : {
              whitelistRemove: EE
            }, (XE => (0, VE.s)(XE, [EE], mE))).then((mE => {
              HE(`whitelist:${EE.toLowerCase()}`, mE)
            }))
          },
          pW: async EE => {
            (0, OE.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const mE = await bE({
              whitelistAdd: [EE]
            }, (mE => (0, VE.s)(mE, [EE], !0)));
            return null === mE ? {
              ok: !1,
              error: UE("worldSocial:changeFailed")
            } : "error" in mE ? {
              ok: !1,
              error: UE(mE.error)
            } : (0, VE.k)(mE.notFound, EE) ? {
              ok: !1,
              error: UE("lobbyManage:noPlayerCalled", {
                playerName: EE
              })
            } : {
              ok: !0
            }
          },
          statusOf: EE => XE.statusOf(`whitelist:${EE.toLowerCase()}`)
        }), "public" === (null === DE || void 0 === DE ? void 0 : DE.visibility) && null !== AE.listing && (0, RE.jsx)(aE, {
          manage: XE,
          listing: AE.listing
        })]
      })
    }

    function um(EE) {
      var mE;
      let {
        manage: XE,
        lobbyName: uE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), {
        state: lE
      } = XE, UE = (0, DE.i)(), qE = null !== (mE = lE.whitelist) && void 0 !== mE ? mE : [];
      return (0, RE.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, RE.jsxs)(NE.c, {
          className: "LobbyManageBox",
          children: [(0, RE.jsx)(PE.e, {
            label: pE("worldSocial:whoCanJoin")
          }), (0, RE.jsx)("div", {
            className: "LobbyManageModeText",
            children: pE(`worldSocial:${lE.visibility}`)
          })]
        }), "whitelist" === lE.visibility && lE.you.canEditWhitelist && (0, RE.jsx)(dE, {
          state: lE,
          lobbyName: uE,
          listed: qE,
          isListed: EE => {
            var mE;
            return null !== (mE = UE.get(EE.toLowerCase())) && void 0 !== mE ? mE : (0, VE.k)(qE, EE)
          },
          Ry: (EE, mE) => {
            (0, OE.reportAnalyticsClick)(mE ? {
              id: "lobby_manage.whitelist_add",
              value: "KI"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const uE = EE.toLowerCase();
            UE.hold(uE, mE, XE.send(mE ? {
              type: "whitelistAdd",
              names: [EE]
            } : {
              type: "whitelistRemove",
              name: EE
            }, `whitelist:${uE}`))
          },
          pW: async EE => {
            (0, OE.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const mE = await XE.send({
              type: "whitelistAdd",
              names: [EE]
            }, "whitelist-field");
            return mE.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, RE.jsx)(iE.c, {
                text: mE.message
              })
            }
          },
          statusOf: EE => XE.statusOf(`whitelist:${EE.toLowerCase()}`)
        }), "public" === lE.visibility && null !== lE.listing && (0, RE.jsx)(aE, {
          manage: XE,
          listing: lE.listing
        })]
      })
    }
    var Om = XE(10156),
      pm = XE(1865);
    const lm = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Um = (0, uE.memo)((function(EE) {
      var mE;
      let {
        rule: XE,
        value: uE,
        status: OE,
        pending: pE,
        hiddenNames: lE,
        l_: UE,
        onAction: DE
      } = EE;
      const {
        t: qE
      } = (0, IE.F)(), CE = EE => UE(XE, EE), cE = (EE, mE) => {
        DE(XE, EE, mE)
      }, LE = QE(qE, XE.label, lE), ME = XE.info ? QE(qE, XE.info, lE) : void 0, eE = XE.placeholder ? QE(qE, XE.placeholder, lE) : void 0, AE = (null !== (mE = XE.options) && void 0 !== mE ? mE : []).map((EE => ({
        value: EE.value,
        label: QE(qE, EE.label, lE)
      }))), PE = Math.max(0, ...AE.map((EE => function(EE) {
        let mE = 0;
        for (const XE of EE) mE += lm.test(XE) ? 2 : 1;
        return mE
      }(EE.label)))), JE = OE && (0, RE.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, RE.jsx)(BE, {
          status: OE
        })
      }), TE = (0, RE.jsxs)("div", {
        className: "SliderText",
        children: [LE, void 0 !== ME && (0, RE.jsx)(pm.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: ME
        })]
      });
      return "toggle" === XE.kind ? (0, RE.jsxs)(RE.Fragment, {
        children: [(0, RE.jsx)(Om.d, {
          label: LE,
          checked: !0 === uE,
          circleInfoText: ME,
          disabled: pE,
          onClick: CE
        }), JE]
      }) : "choice" === XE.kind && AE.length <= 3 ? (0, RE.jsxs)(RE.Fragment, {
        children: [(0, RE.jsx)(Om.f, {
          label: LE,
          options: AE,
          value: String(uE),
          circleInfoText: ME,
          onChange: CE
        }), JE]
      }) : (0, RE.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [TE, "choice" === XE.kind && (0, RE.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": PE
          },
          children: (0, RE.jsx)(jE.e, {
            options: AE,
            value: String(uE),
            disabled: pE,
            revealOnOpen: !0,
            onChange: EE => {
              CE(EE.value)
            }
          })
        }), ("number" === XE.kind || "text" === XE.kind) && (0, RE.jsx)(KE, {
          value: null === uE ? "" : String(uE),
          placeholder: eE,
          ariaLabel: LE,
          onSave: EE => {
            const mE = EE.trim(),
              uE = Number(mE);
            return CE("number" === XE.kind && "" !== mE && Number.isFinite(uE) ? uE : mE)
          }
        }), "action" === XE.kind && (0, RE.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [AE.length > 3 && (0, RE.jsx)(jE.e, {
            options: AE,
            value: {
              value: "",
              label: null !== eE && void 0 !== eE ? eE : LE
            },
            disabled: pE,
            revealOnOpen: !0,
            onChange: EE => {
              cE(EE.value)
            }
          }), AE.length > 0 && AE.length <= 3 && AE.map((EE => (0, RE.jsx)(oE.j, {
            className: "SmallTextLight",
            disabled: pE,
            onClick: () => {
              cE(EE.value)
            },
            children: EE.label
          }, EE.value))), 0 === AE.length && (0, RE.jsx)(oE.j, {
            className: "SmallTextLight",
            disabled: pE,
            onClick: () => {
              cE()
            },
            children: null !== eE && void 0 !== eE ? eE : LE
          })]
        }), "names" === XE.kind && (0, RE.jsx)(Dm, {
          names: Array.isArray(uE) ? uE : [],
          pending: pE,
          onAction: cE
        }), JE]
      })
    }));

    function Dm(EE) {
      let {
        names: mE,
        pending: XE,
        onAction: OE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), lE = (0, uE.useRef)(null), [UE, DE] = (0, uE.useState)(""), qE = () => {
        const EE = UE.trim();
        "" !== EE && (OE(EE, "add"), lE.current && (lE.current.value = ""), DE(""))
      };
      return (0, RE.jsxs)("div", {
        className: "LobbyManageNames",
        children: [mE.map((EE => (0, RE.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, RE.jsx)("span", {
            className: "LobbyManageNameText",
            children: EE
          }), (0, RE.jsx)(oE.j, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: pE("lobbyManage:removeName", {
              name: EE
            }),
            disabled: XE,
            onClick: () => {
              OE(EE, "remove")
            },
            children: (0, RE.jsx)(LE.d, {
              name: "xmark"
            })
          })]
        }, EE))), (0, RE.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, RE.jsx)(sE.e, {
            domRef: lE,
            placeholderText: pE("lobbyManage:namePlaceholder"),
            ariaLabel: pE("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: EE => {
              DE(EE)
            },
            onEnter: qE
          }), (0, RE.jsx)(oE.j, {
            className: "SmallTextLight",
            disabled: XE || "" === UE.trim(),
            onClick: qE,
            children: pE("lobbyManage:addHere")
          })]
        })]
      })
    }
    const qm = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Cm(EE, mE) {
      return qm.map((XE => {
        let {
          group: uE,
          title: OE
        } = XE;
        const pE = EE.filter((EE => EE.group === uE && void 0 === EE.parent)).map((XE => {
          const uE = !0 === mE(XE) ? EE.filter((EE => EE.parent === XE.key)) : [];
          return {
            rule: XE,
            children: uE
          }
        }));
        return {
          group: uE,
          title: OE,
          items: pE
        }
      }))
    }

    function Im(EE) {
      return EE.flatMap((EE => {
        let {
          items: mE
        } = EE;
        return mE.flatMap((EE => {
          let {
            rule: mE,
            children: XE
          } = EE;
          return [mE, ...XE]
        }))
      }))
    }

    function cm(EE) {
      let {
        manage: mE,
        rowsShown: XE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), lE = (0, AE.k)("hiddenPlayerNames"), {
        rules: UE
      } = mE.state, qE = (0, DE.i)(), CE = EE => {
        const mE = qE.get(EE.key);
        return void 0 === mE ? EE.value : mE
      }, cE = Cm(UE, CE), [LE] = (0, uE.useState)((() => Im(cE).map((EE => EE.key)))), ME = XE === 1 / 0 ? null : new Set(LE.slice(0, XE)), eE = EE => null === ME || ME.has(EE.key), {
        hold: oE
      } = qE, JE = (0, uE.useCallback)(((EE, XE) => {
        (0, OE.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: EE.key
        });
        const uE = mE.send({
          type: "setRule",
          key: EE.key,
          value: XE
        }, `rule:${EE.key}`);
        return oE(EE.key, XE, uE), uE
      }), [mE, oE]), TE = (0, uE.useCallback)(((EE, XE, uE) => {
        (0, OE.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: EE.key
        }), mE.send({
          type: "ruleAction",
          key: EE.key,
          ...void 0 === XE ? {} : {
            arg: XE
          },
          ...void 0 === uE ? {} : {
            op: uE
          }
        }, `rule:${EE.key}`, void 0 === uE ? pE("lobbyManage:setJustNow") : void 0)
      }), [mE, pE]), yE = EE => {
        const XE = `rule:${EE.key}`;
        return (0, RE.jsx)(Um, {
          rule: EE,
          value: CE(EE),
          status: mE.statusOf(XE),
          pending: mE.isPending(XE),
          hiddenNames: lE,
          l_: JE,
          onAction: TE
        }, EE.key)
      };
      return (0, RE.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: cE.map((EE => {
          let {
            group: mE,
            title: XE,
            items: OE
          } = EE;
          const lE = OE.filter((EE => {
            let {
              rule: mE
            } = EE;
            return eE(mE)
          }));
          return 0 === lE.length ? null : (0, RE.jsxs)(uE.Fragment, {
            children: [(0, RE.jsx)(PE.e, {
              label: pE(XE)
            }), lE.map((EE => {
              let {
                rule: mE,
                children: XE
              } = EE;
              return 0 === XE.length ? yE(mE) : (0, RE.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [yE(mE), XE.filter(eE).map(yE)]
              }, mE.key)
            }))]
          }, mE)
        }))
      })
    }
    var Lm = XE(38594),
      Mm = XE(38592);

    function em(EE) {
      let {
        sectionRef: mE,
        held: XE,
        heading: uE,
        children: OE
      } = EE;
      return (0, RE.jsxs)("section", {
        ref: mE,
        className: "ScrollSection",
        "data-pad-initial-area": XE || void 0,
        children: [uE && (0, RE.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": XE || void 0,
          "data-pad-unavailable": XE || void 0,
          children: (0, RE.jsx)(PE.e, {
            label: uE
          })
        }), OE]
      })
    }
    var Am = XE(44073);
    const Pm = {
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
      om = 5,
      Jm = (0, uE.memo)((function(EE) {
        let {
          page: mE,
          manage: XE,
          leaderboard: OE,
          focusRequest: pE,
          onFocused: lE,
          ruleRowsShown: UE
        } = EE;
        return "leaderboard" === mE ? (0, RE.jsx)(uE.Suspense, {
          fallback: (0, RE.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, RE.jsx)(ME.b, {})
          }),
          children: OE
        }) : "joining" === mE ? (0, RE.jsx)(Em, {
          manage: XE
        }) : "rules" === mE ? (0, RE.jsx)(cm, {
          manage: XE,
          rowsShown: UE
        }) : (0, RE.jsx)(FE, {
          manage: XE,
          focusRequest: pE,
          onFocused: lE
        })
      }));

    function Tm(EE) {
      let {
        page: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)(), uE = Pm[mE];
      return (0, RE.jsxs)(RE.Fragment, {
        children: [(0, RE.jsx)(LE.d, {
          name: uE.icon
        }), " ", XE(uE.title)]
      })
    }

    function ym(EE) {
      var mE;
      const {
        t: XE
      } = (0, IE.F)(), {
        pages: pE,
        landing: lE
      } = EE, UE = (0, uE.useRef)(null), DE = (0, uE.useRef)(null), qE = (0, uE.useRef)(null), [LE] = (0, uE.useState)(null !== (mE = null === lE || void 0 === lE ? void 0 : lE.page) && void 0 !== mE ? mE : null), ME = null !== LE && pE.includes(LE) ? [LE, ...pE.filter((EE => EE !== LE))] : pE, [AE] = (0, uE.useState)((() => {
        const mE = Im(Cm(EE.manage.state.rules, (EE => EE.value)));
        return Math.max(1, Math.ceil(mE.length / om))
      })), PE = ME.flatMap((EE => "rules" === EE ? Array(AE).fill(EE) : [EE])), oE = function(EE, mE) {
        const [XE, OE] = (0, uE.useState)(EE), pE = XE >= mE;
        return pE && XE !== 1 / 0 && OE(1 / 0), (0, uE.useLayoutEffect)((() => {
          if (pE) return;
          let EE = !0;
          return (0, eE.f)().then((() => {
            EE && OE((EE => EE + 1))
          })), () => {
            EE = !1
          }
        }), [XE, pE]), pE ? 1 / 0 : XE
      }(1, PE.length), JE = PE.slice(0, oE), TE = new Set(JE), yE = oE < PE.length, bE = yE ? JE.filter((EE => "rules" === EE)).length * om : 1 / 0, HE = (0, uE.useRef)(EE.focusRequest);
      HE.current = EE.focusRequest;
      const hE = (0, Am.e)({
          pages: pE,
          bodyRef: UE,
          innerRef: DE,
          tabsRef: qE,
          mountedCount: oE,
          lastMounted: yE ? PE[oE - 1] : null,
          placeFocused: EE => {
            const mE = document.activeElement,
              XE = HE.current,
              uE = null === XE ? null : EE.querySelector(`[data-lobby-manage-row="${CSS.escape(XE.name)}"]`);
            return !!(mE instanceof HTMLElement && null !== uE && void 0 !== uE && uE.contains(mE)) && (mE.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        jE = EE => {
          (0, OE.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: EE
          }), hE.jumpTo(EE)
        };
      (0, uE.useLayoutEffect)((() => {
        null !== lE && pE.includes(lE.page) && jE(lE.page)
      }), [null === lE || void 0 === lE ? void 0 : lE.seq]);
      const {
        onFocused: zE
      } = EE, {
        placeHeld: QE
      } = hE, SE = (0, uE.useCallback)((EE => {
        QE(), zE(EE)
      }), [zE]);
      return (0, RE.jsx)(Mm.b, {
        children: (0, RE.jsxs)("div", {
          ref: UE,
          className: "LobbyManage",
          ...hE.scrollerProps,
          children: [pE.length > 1 && (0, RE.jsx)(Lm.d, {
            tabs: pE.map((EE => ({
              value: EE,
              icon: Pm[EE].icon,
              label: XE(Pm[EE].title)
            }))),
            value: hE.lit,
            ariaLabel: XE("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: jE,
            rowRef: qE
          }), (0, RE.jsx)(cE.d, {}), (0, RE.jsx)("div", {
            ref: DE,
            className: CE()("ScrollSections", {
              Staging: yE
            }),
            children: pE.filter((EE => TE.has(EE))).map((mE => (0, RE.jsx)(em, {
              sectionRef: hE.sectionRef(mE),
              held: mE === hE.held,
              heading: pE.length > 1 && (0, RE.jsx)(Tm, {
                page: mE
              }),
              children: (0, RE.jsx)(Jm, {
                page: mE,
                manage: EE.manage,
                leaderboard: EE.leaderboard,
                focusRequest: EE.focusRequest,
                onFocused: SE,
                ruleRowsShown: "rules" === mE ? bE : 1 / 0
              })
            }, mE)))
          })]
        })
      })
    }

    function bm(EE) {
      return void 0 === (null === EE || void 0 === EE ? void 0 : EE.page) ? null : {
        page: EE.page,
        seq: EE.seq
      }
    }

    function Hm(EE) {
      let {
        leaderboard: mE
      } = EE;
      const XE = (0, DE.e)(),
        qE = (0, UE.g)((0, pE.c)()),
        CE = (0, lE.j)(),
        [IE, cE] = (0, uE.useState)((() => bm(CE))),
        [LE, ME] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        null === CE && (0, OE.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, uE.useEffect)((() => {
        null !== CE && (cE((EE => (null === EE || void 0 === EE ? void 0 : EE.seq) === CE.seq ? EE : bm(CE))), void 0 !== CE.focusName && "players" === CE.page ? ME({
          name: CE.focusName,
          seq: CE.seq
        }) : (0, lE.i)(CE.seq))
      }), [null === CE || void 0 === CE ? void 0 : CE.seq]), null === XE ? null : (0, RE.jsx)(ym, {
        pages: (0, UE.d)(XE.state, qE),
        manage: XE,
        leaderboard: mE,
        focusRequest: LE,
        onFocused: lE.i,
        landing: IE
      })
    }
  },
  41775: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      f: () => DE
    });
    var uE = XE(2018),
      OE = XE(2656),
      pE = XE(2630);
    const lE = 1e4;
    let UE = 0;

    function DE(EE) {
      const mE = ++UE;
      return new Promise((XE => {
        const UE = mE => {
            DE(), clearTimeout(qE), !1 === (null === mE || void 0 === mE ? void 0 : mE.ok) && (0, uE.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: EE.type
            }), XE(mE)
          },
          DE = OE.d.subscribe("lobbyManage", (EE => {
            const XE = function(EE, mE) {
              var XE;
              return null !== (XE = null === EE || void 0 === EE ? void 0 : EE.results.find((EE => EE.requestId === mE))) && void 0 !== XE ? XE : null
            }(EE, mE);
            null !== XE && UE(XE)
          })),
          qE = setTimeout((() => {
            UE(null)
          }), lE);
        pE.gameBridge.send("lobbyManage", {
          ...EE,
          requestId: mE
        })
      }))
    }
    const qE = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class CE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE;
        this.onChange = EE, this.sendAction = mE, this.pending = new Map, this.statuses = new Map
      }
      send(EE, mE, XE) {
        var uE;
        return this.statuses.delete(mE), this.pending.set(mE, (null !== (uE = this.pending.get(mE)) && void 0 !== uE ? uE : 0) + 1), this.sendAction(EE).then((EE => {
          var uE;
          const OE = null !== EE && void 0 !== EE ? EE : {
              requestId: -1,
              ok: !1,
              message: qE
            },
            pE = (null !== (uE = this.pending.get(mE)) && void 0 !== uE ? uE : 1) - 1;
          pE > 0 ? this.pending.set(mE, pE) : this.pending.delete(mE);
          const lE = !OE.ok || OE.message.length > 0 ? OE.message : null === XE ? null : [XE];
          return null !== lE && this.statuses.set(mE, {
            ok: OE.ok,
            text: lE,
            until: Date.now() + 4e3
          }), this.onChange(), OE
        }))
      }
      show(EE, mE) {
        this.statuses.set(EE, {
          ...mE,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(EE) {
        for (const [mE, XE] of this.statuses) XE.until <= EE && this.statuses.delete(mE)
      }
      nextDeadline() {
        let EE = null;
        for (const XE of this.statuses.values()) {
          var mE;
          EE = Math.min(null !== (mE = EE) && void 0 !== mE ? mE : 1 / 0, XE.until)
        }
        return EE
      }
      statusOf(EE, mE) {
        const XE = this.statuses.get(EE);
        return !XE || XE.until <= mE ? null : {
          ok: XE.ok,
          text: XE.text
        }
      }
      isPending(EE) {
        return this.pending.has(EE)
      }
    }
  },
  41782: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      f: () => IE,
      h: () => CE,
      l: () => qE,
      o: () => lE,
      p: () => uE,
      q: () => pE
    });
    const uE = 2;

    function OE(EE, mE, XE) {
      const uE = EE.filter((EE => EE.name !== mE)),
        OE = uE.filter((EE => "none" === EE.role)).sort(((EE, mE) => mE.at - EE.at)),
        pE = uE.filter((EE => "none" !== EE.role)).sort(((EE, mE) => XE.indexOf(EE.role) - XE.indexOf(mE.role) || mE.at - EE.at));
      return [...EE.some((EE => EE.name === mE)) && null !== mE ? [mE] : [], ...[...OE, ...pE].map((EE => EE.name))]
    }

    function pE(EE, mE) {
      const XE = EE.banned.map((EE => EE.name)),
        uE = new Set(XE);
      return {
        here: OE(EE.here, mE, EE.roles.map((EE => EE.role))),
        away: EE.away.filter((EE => !uE.has(EE.name))).map((EE => EE.name)),
        banned: XE
      }
    }

    function lE(EE, mE, XE) {
      const uE = new Set([...EE.here, ...EE.away, ...EE.banned]),
        OE = pE(mE, XE),
        lE = mE => {
          const XE = OE[mE].filter((EE => !uE.has(EE)));
          for (const EE of XE) uE.add(EE);
          return [...EE[mE], ...XE]
        };
      return {
        here: lE("here"),
        away: lE("away"),
        banned: lE("banned")
      }
    }

    function UE(EE, mE) {
      const XE = EE.here.find((EE => EE.name === mE));
      if (XE) return {
        section: "here",
        player: XE
      };
      const uE = EE.banned.find((EE => EE.name === mE));
      if (uE) return {
        section: "banned",
        bannedAt: uE.at
      };
      const OE = EE.away.find((EE => EE.name === mE));
      return OE ? {
        section: "away",
        player: OE
      } : {
        section: "gone"
      }
    }
    const DE = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function qE(EE) {
      const mE = EE.can.roles.filter((mE => "none" !== mE || "none" !== EE.role));
      return mE.some((mE => mE !== EE.role)) ? mE : []
    }

    function CE(EE, mE) {
      if ("banned" === EE.section) return {
        ...DE,
        unban: !0
      };
      if ("gone" === EE.section) return DE;
      const {
        player: XE
      } = EE, uE = "here" === EE.section, OE = qE(XE), pE = uE && mE && null !== XE.gamemode && XE.can.gamemode;
      return {
        gamemode: pE,
        roles: OE,
        fixedRole: 0 !== OE.length || "none" === XE.role && !pE ? null : XE.role,
        kick: uE && XE.can.kick,
        ban: XE.can.ban,
        unban: !1
      }
    }

    function IE(EE, mE) {
      return EE.here.filter((EE => EE.name !== mE && "none" === EE.role && EE.can.kick)).length
    }
  },
  42139: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      i: () => UE
    });
    var uE = XE(86),
      OE = XE(4247),
      pE = XE(41775);

    function lE() {
      const EE = (0, OE.l)("lobbyManage"),
        [mE, XE] = (0, uE.useReducer)((EE => EE + 1), 0),
        [lE] = (0, uE.useState)((() => new pE.c(XE)));
      return (0, uE.useEffect)((() => {
        const EE = lE.nextDeadline();
        if (null === EE) return;
        const mE = setTimeout((() => {
          lE.expire(Date.now()), XE()
        }), Math.max(0, EE - Date.now()));
        return () => {
          clearTimeout(mE)
        }
      })), (0, uE.useMemo)((() => null === EE ? null : {
        state: EE,
        send: (EE, mE, uE) => {
          const OE = lE.send(EE, mE, null !== uE && void 0 !== uE ? uE : null);
          return XE(), OE
        },
        statusOf: EE => lE.statusOf(EE, Date.now()),
        showStatus: (EE, mE) => {
          lE.show(EE, mE)
        },
        isPending: EE => lE.isPending(EE)
      }), [EE, mE, lE])
    }

    function UE() {
      const [EE, mE] = (0, uE.useState)(new Map);
      return {
        get: mE => EE.get(mE),
        hold: (0, uE.useCallback)(((EE, XE, uE) => {
          mE((mE => new Map(mE).set(EE, XE))), uE.then((() => {
            mE((mE => {
              const XE = new Map(mE);
              return XE.delete(EE), XE
            }))
          }))
        }), [])
      }
    }
  },
  44073: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(86);

    function OE(EE) {
      let {
        pages: mE,
        bodyRef: XE,
        innerRef: OE,
        tabsRef: pE,
        mountedCount: lE,
        lastMounted: UE,
        placeFocused: DE
      } = EE;
      const qE = (0, uE.useRef)(new Map),
        [CE, IE] = (0, uE.useState)(null),
        cE = (0, uE.useRef)(CE),
        LE = (0, uE.useRef)(0),
        [ME, eE] = (0, uE.useState)(mE[0]),
        AE = null !== CE && void 0 !== CE ? CE : mE.includes(ME) ? ME : mE[0],
        PE = (0, uE.useRef)(DE);
      PE.current = DE;
      const oE = EE => {
          cE.current = EE, IE(EE)
        },
        JE = EE => {
          var mE;
          const uE = XE.current,
            OE = qE.current.get(EE);
          void 0 !== OE && (!0 !== (null === (mE = PE.current) || void 0 === mE ? void 0 : mE.call(PE, OE)) && (null === OE.previousElementSibling ? uE.scrollTop = 0 : OE.scrollIntoView({
            block: "start"
          })), LE.current = uE.scrollTop)
        },
        TE = () => {
          null !== cE.current && JE(cE.current)
        },
        yE = () => {
          const EE = XE.current,
            uE = EE.getBoundingClientRect().top,
            OE = mE.map((EE => {
              var mE, XE;
              return (null !== (mE = null === (XE = qE.current.get(EE)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().top) && void 0 !== mE ? mE : 1 / 0) - uE
            })),
            pE = null === UE && EE.scrollTop + EE.clientHeight >= EE.scrollHeight - 1;
          eE(mE[function(EE, mE) {
            if (mE) return EE.length - 1;
            const XE = EE.findLastIndex((EE => EE <= 1));
            return Math.max(0, XE)
          }(OE, pE)])
        },
        bE = () => {
          null !== cE.current && (oE(null), yE())
        };
      (0, uE.useLayoutEffect)((() => {
        null === cE.current || mE.includes(cE.current) || bE()
      })), (0, uE.useLayoutEffect)((() => {
        const EE = cE.current;
        null !== EE && (null === UE || mE.indexOf(UE) < mE.indexOf(EE)) && JE(EE)
      }), [lE]), (0, uE.useEffect)((() => {
        const EE = new ResizeObserver(TE);
        return EE.observe(XE.current), EE.observe(OE.current), () => {
          EE.disconnect()
        }
      }), []);
      const HE = (0, uE.useRef)(new Map);
      return {
        lit: AE,
        held: CE,
        jumpTo: EE => {
          oE(EE), JE(EE)
        },
        placeHeld: TE,
        sectionRef: EE => {
          let mE = HE.current.get(EE);
          return void 0 === mE && (mE = mE => {
            mE ? qE.current.set(EE, mE) : qE.current.delete(EE)
          }, HE.current.set(EE, mE)), mE
        },
        scrollerProps: {
          onScroll: () => {
            null === cE.current ? yE() : Math.abs(XE.current.scrollTop - LE.current) > 1 && bE()
          },
          onClick: EE => {
            var mE;
            null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
          },
          onFocus: EE => {
            var mE;
            const XE = null === cE.current ? null : qE.current.get(cE.current);
            !XE || XE.contains(EE.target) || null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);