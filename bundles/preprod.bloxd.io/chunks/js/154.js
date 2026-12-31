export const id = 154;
export const ids = [151, 154];
export const modules = {
  45590: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      LobbyManageView: () => Rp
    });
    var EU = aU(76),
      cU = aU(2038),
      XU = aU(43700),
      dU = aU(5115),
      HU = aU(5122),
      sU = aU(43550),
      hU = aU(1423),
      DU = aU.n(hU),
      vU = aU(1609),
      AU = aU(40402),
      nU = aU(1932),
      MU = aU(2027),
      KU = aU(1203);

    function VU(UU, pU) {
      const [aU, cU] = (0, EU.useState)(UU), XU = aU >= pU;
      return XU && aU !== 1 / 0 && cU(1 / 0), (0, EU.useLayoutEffect)((() => {
        if (XU) return;
        let UU = !0;
        return (0, KU.f)().then((() => {
          UU && cU((UU => UU + 1))
        })), () => {
          UU = !1
        }
      }), [aU, XU]), XU ? 1 / 0 : aU
    }
    var bU = aU(2820),
      CU = aU(4053),
      rU = aU(2018),
      TU = aU(43335),
      fU = aU(4038),
      WU = aU(3986),
      qU = aU(2815),
      lU = aU(43456),
      RU = aU(2243),
      FU = aU(6170),
      PU = aU(43691),
      IU = aU(2716),
      ZU = aU(2370),
      xU = aU(1455);

    function zU(UU) {
      let {
        status: pU
      } = UU;
      return (0, xU.jsx)("span", {
        className: DU()("LobbyManageStatus", {
          LobbyManageStatusRefused: !pU.ok
        }),
        children: (0, xU.jsx)(IU.c, {
          text: pU.text
        })
      })
    }

    function BU(UU) {
      let {
        names: pU,
        cap: aU,
        filterFrom: cU,
        moreLabel: XU,
        reveal: dU = null,
        renderRow: HU
      } = UU;
      const {
        t: sU
      } = (0, vU.J)(), [hU, DU] = (0, EU.useState)(!1), [AU, MU] = (0, EU.useState)(""), KU = hU || null !== dU && pU.indexOf(dU) >= aU, VU = (KU || pU.length <= aU) && null !== cU && pU.length > cU, bU = AU.trim().toLowerCase();
      let rU = KU ? pU : pU.slice(0, aU);
      return VU && "" !== bU && (rU = rU.filter((UU => UU.toLowerCase().includes(bU)))), (0, xU.jsxs)(xU.Fragment, {
        children: [VU && (0, xU.jsx)(ZU.e, {
          className: "LobbyManageFilter",
          placeholderText: sU("lobbyManage:findName"),
          ariaLabel: sU("lobbyManage:findName"),
          onValueChange: UU => {
            MU(UU)
          }
        }), rU.length > 0 && (0, xU.jsx)("div", {
          className: "PlayerRows",
          children: rU.map(((UU, pU) => HU(UU, rU.length - pU)))
        }), !KU && pU.length > aU && (0, xU.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, xU.jsx)(CU.f, {
            label: (0, xU.jsxs)(xU.Fragment, {
              children: [XU, " ", (0, xU.jsx)(nU.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              DU(!0)
            }
          })
        })]
      })
    }

    function uU(UU) {
      let {
        value: pU,
        placeholder: aU,
        ariaLabel: cU,
        maxLength: XU,
        wide: dU = !1,
        onSave: HU
      } = UU;
      const sU = (0, EU.useRef)(null),
        [hU, vU] = (0, EU.useState)(0),
        AU = (0, EU.useRef)(!0),
        nU = (0, EU.useRef)(null),
        MU = (0, EU.useRef)({
          value: pU,
          onSave: HU
        });
      MU.current = {
        value: pU,
        onSave: HU
      };
      const KU = () => {
        const UU = nU.current;
        nU.current = null, null !== UU && UU !== MU.current.value && MU.current.onSave(UU).then((() => {
          AU.current && vU((UU => UU + 1))
        }))
      };
      return (0, EU.useEffect)((() => {
        null === nU.current && sU.current && (sU.current.value = pU)
      }), [pU, hU]), (0, EU.useEffect)((() => () => {
        AU.current = !1, KU()
      }), []), (0, xU.jsx)("div", {
        className: DU()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: dU
        }),
        onBlur: KU,
        children: (0, xU.jsx)(ZU.e, {
          domRef: sU,
          defaultValue: pU,
          placeholderText: aU,
          ariaLabel: cU,
          maxLength: XU,
          onValueChange: UU => {
            nU.current = UU
          },
          onEnter: KU
        })
      })
    }
    const YU = ["mod", "coOwner"],
      NU = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function LU(UU) {
      var pU, aU, XU, dU;
      let {
        name: HU,
        place: hU,
        openedIn: DU,
        isYou: AU,
        manage: MU,
        hiddenNames: KU,
        zIndex: VU
      } = UU;
      const {
        t: bU,
        selectedLanguage: CU
      } = (0, vU.J)(), [IU, ZU] = (0, EU.useState)(null), {
        state: BU
      } = MU, uU = `player:${HU}`, LU = (0, TU.e)(hU, null !== BU.gamemodes), GU = MU.statusOf(uU), SU = MU.isPending(uU), iU = (0, sU.g)(), jU = Date.now(), eU = UU => BU.roles.find((pU => pU.role === UU)), QU = UU => {
        var pU, aU;
        return null !== (pU = null === (aU = eU(UU)) || void 0 === aU ? void 0 : aU.label) && void 0 !== pU ? pU : UU
      }, tU = UU => {
        const pU = NU[UU];
        return void 0 === pU ? void 0 : bU(pU)
      }, JU = "here" === hU.section || "away" === hU.section ? hU.player : null, yU = null !== (pU = iU.get("role")) && void 0 !== pU ? pU : null === JU || void 0 === JU ? void 0 : JU.role, kU = "here" === hU.section ? hU.player.id : null, oU = (0, qU.b)(HU), gU = null === kU ? null !== (aU = (0, WU.e)(HU)) && void 0 !== aU ? aU : (0, lU.j)(HU, null) : (0, WU.i)(kU, HU).playerSocialPreview, mU = function() {
        MU.send(...arguments)
      }, wU = (UU, pU) => {
        iU.hold("role", UU, MU.send({
          type: "setRole",
          name: HU,
          role: UU
        }, uU, pU))
      };
      let OU = null;
      if ("ban" === (null === IU || void 0 === IU ? void 0 : IU.kind)) OU = bU("lobbyManageEntry:banConfirm", {
        playerName: HU
      });
      else if ("role" === (null === IU || void 0 === IU ? void 0 : IU.kind)) {
        var Up;
        OU = `${bU("lobbyManage:roleConfirm",{playerName:HU,role:QU(IU.role)})} ${null!==(Up=tU(IU.role))&&void 0!==Up?Up:""}`
      } else if (GU) OU = (0, xU.jsx)(zU, {
        status: GU
      });
      else if (AU) OU = bU("lobbyManage:you");
      else if ("here" === hU.section) "none" === hU.player.role && jU - hU.player.at < 6e5 && (OU = (0, PU.c)(bU, CU.code, "lobbyManage:joinedAgo", hU.player.at, jU));
      else if ("away" === hU.section) {
        if (hU.player.at > 0) {
          const UU = "kicked" === hU.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          OU = (0, PU.c)(bU, CU.code, UU, hU.player.at, jU)
        }
      } else "banned" === hU.section ? null !== hU.bannedAt && (OU = (0, PU.c)(bU, CU.code, "lobbyManage:bannedAgo", hU.bannedAt, jU)) : "banned" === DU && (OU = bU("lobbyManageEntry:unbanned"));
      return (0, xU.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": HU,
        children: (0, xU.jsxs)(fU.h, {
          playerSocialPreview: gU,
          isFriend: oU,
          onFriendRemoved: UU => {
            RU.e.removeFriendFromState(UU)
          },
          status: OU,
          opensProfileCard: !AU && (0, WU.l)(!0, HU, KU),
          zIndex: VU,
          children: [null !== IU && (0, xU.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === IU.kind && (0, xU.jsxs)(rU.K, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                ZU(null), mU({
                  type: "ban",
                  name: HU
                }, uU)
              },
              children: [(0, xU.jsx)(nU.d, {
                name: "gavel"
              }), (0, xU.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: bU("lobbyManageEntry:ban")
              })]
            }), "role" === IU.kind && (0, xU.jsx)(rU.c, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: IU.role
              },
              onClick: () => {
                ZU(null), wU(IU.role)
              },
              children: bU("lobbyManage:makeRole", {
                role: QU(IU.role)
              })
            }), (0, xU.jsx)(rU.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                ZU(null)
              },
              children: bU("general:cancel")
            })]
          }), null === IU && (0, xU.jsxs)(xU.Fragment, {
            children: [(0, xU.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [LU.gamemode && null !== JU && (0, xU.jsx)(FU.d, {
                options: (null !== (XU = BU.gamemodes) && void 0 !== XU ? XU : []).map((UU => ({
                  value: UU.value,
                  label: (0, PU.b)(bU, UU.label, KU)
                }))),
                value: null !== (dU = iU.get("gamemode")) && void 0 !== dU ? dU : JU.gamemode,
                disabled: SU,
                revealOnOpen: !0,
                onChange: UU => {
                  (0, cU.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: UU.value
                  }), iU.hold("gamemode", UU.value, MU.send({
                    type: "setGamemode",
                    name: HU,
                    gamemode: UU.value
                  }, uU))
                }
              }), LU.roles.length > 0 && null !== JU && (0, xU.jsx)(FU.d, {
                options: [...BU.roles].reverse().filter((UU => LU.roles.includes(UU.role))).map((UU => ({
                  value: UU.role,
                  label: UU.label
                }))),
                value: "none" === yU ? void 0 : yU,
                placeholder: bU("lobbyManageEntry:giveRole"),
                disabled: SU,
                revealOnOpen: !0,
                onChange: UU => {
                  var pU;
                  (pU = UU.value) !== (null === JU || void 0 === JU ? void 0 : JU.role) && (YU.includes(pU) ? ZU({
                    kind: "role",
                    role: pU
                  }) : ((0, cU.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: pU
                  }), wU(pU, tU(pU))))
                }
              }), null !== LU.fixedRole && (0, xU.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: QU(LU.fixedRole)
              })]
            }), (0, xU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [LU.kick && (0, xU.jsxs)(rU.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${bU("lobbyManageEntry:kick")} ${HU}`,
                disabled: SU,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  mU({
                    type: "kick",
                    name: HU
                  }, uU)
                },
                children: [(0, xU.jsx)(nU.d, {
                  name: "person-falling-burst"
                }), (0, xU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bU("lobbyManageEntry:kick")
                })]
              }), LU.ban && (0, xU.jsxs)(rU.O, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${bU("lobbyManageEntry:ban")} ${HU}`,
                disabled: SU,
                padDestructive: !0,
                onClick: () => {
                  ZU({
                    kind: "ban"
                  })
                },
                children: [(0, xU.jsx)(nU.d, {
                  name: "gavel"
                }), (0, xU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bU("lobbyManageEntry:ban")
                })]
              }), LU.unban && (0, xU.jsxs)(rU.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${bU("lobbyManageEntry:unban")} ${HU}`,
                disabled: SU,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  mU({
                    type: "unban",
                    name: HU
                  }, uU)
                },
                children: [(0, xU.jsx)(nU.d, {
                  name: "user-unlock"
                }), (0, xU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bU("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var GU = aU(4070);

    function SU(UU) {
      var pU, aU, cU, XU;
      let {
        manage: dU,
        focusRequest: HU,
        onFocused: sU
      } = UU;
      const {
        t: hU
      } = (0, vU.J)(), DU = (0, bU.l)("players"), AU = (0, bU.l)("hiddenPlayerNames"), MU = (0, EU.useRef)(null), {
        state: KU
      } = dU, VU = null === DU.localId ? null : null !== (pU = null === (aU = DU.byId[DU.localId]) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : null, [fU] = (0, EU.useState)((() => (0, TU.p)(KU, VU))), WU = (0, TU.j)(fU, KU, VU), [qU, lU] = (0, EU.useState)(!1), RU = (0, TU.d)(KU, VU), FU = dU.statusOf("kickAll");
      (0, EU.useEffect)((() => {
        var UU, pU;
        if (null === HU) return;
        const aU = null === (UU = MU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(HU.name)}"]`);
        null === aU || void 0 === aU || aU.scrollIntoView({
          block: "center"
        }), null === aU || void 0 === aU || null === (pU = aU.querySelector(".ProfilePreview")) || void 0 === pU || pU.focus({
          preventScroll: !0
        }), sU(HU.seq)
      }), [null === HU || void 0 === HU ? void 0 : HU.seq]);
      const PU = UU => (pU, aU) => (0, xU.jsx)(LU, {
        name: pU,
        place: (0, TU.c)(KU, pU),
        openedIn: UU,
        isYou: pU === VU,
        manage: dU,
        hiddenNames: AU,
        zIndex: aU
      }, pU);
      return (0, xU.jsxs)("div", {
        ref: MU,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [WU.here.length > 0 && (0, xU.jsxs)(GU.b, {
          className: "LobbyManageBox",
          children: [(0, xU.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, xU.jsx)(CU.f, {
              label: hU("lobbyManage:here"),
              meta: KU.here.length
            }), RU >= TU.m && !qU && (0, xU.jsxs)(rU.O, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: dU.isPending("kickAll"),
              onClick: () => {
                lU(!0)
              },
              children: [(0, xU.jsx)(nU.d, {
                name: "person-falling-burst"
              }), " ", hU("lobbyManage:kickAll")]
            })]
          }), qU && RU >= TU.m && (0, xU.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, xU.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: hU("lobbyManage:kickAllConfirm", {
                count: RU
              })
            }), (0, xU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, xU.jsx)(rU.K, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  lU(!1), dU.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: hU("lobbyManage:kickAll")
              }), (0, xU.jsx)(rU.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  lU(!1)
                },
                children: hU("general:cancel")
              })]
            })]
          }), FU && (0, xU.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, xU.jsx)(zU, {
              status: FU
            })
          }), (0, xU.jsx)(BU, {
            names: WU.here,
            cap: WU.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: PU("here")
          })]
        }), WU.away.length > 0 && (0, xU.jsxs)(GU.b, {
          className: "LobbyManageBox",
          children: [(0, xU.jsx)(CU.f, {
            label: hU("lobbyManage:notHere"),
            meta: WU.away.length
          }), (0, xU.jsx)(BU, {
            names: WU.away,
            cap: 5,
            filterFrom: null,
            moreLabel: hU("lobbyManage:allCount", {
              count: WU.away.length
            }),
            reveal: null !== (cU = null === HU || void 0 === HU ? void 0 : HU.name) && void 0 !== cU ? cU : null,
            renderRow: PU("away")
          })]
        }), WU.banned.length > 0 && (0, xU.jsxs)(GU.b, {
          className: "LobbyManageBox",
          children: [(0, xU.jsx)(CU.f, {
            label: hU("lobbyManage:banned"),
            meta: WU.banned.length
          }), (0, xU.jsx)(BU, {
            names: WU.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: hU("lobbyManage:allCount", {
              count: WU.banned.length
            }),
            reveal: null !== (XU = null === HU || void 0 === HU ? void 0 : HU.name) && void 0 !== XU ? XU : null,
            renderRow: PU("banned")
          })]
        })]
      })
    }
    var iU = aU(8806),
      jU = aU(43433),
      eU = aU(43450),
      QU = aU(43443),
      tU = aU(43435),
      JU = aU(3287),
      yU = aU(43465),
      kU = aU(43469);

    function oU(UU) {
      const pU = new Set;
      for (const aU of UU) pU.add(aU.toLowerCase());
      return pU
    }

    function gU(UU) {
      let {
        refused: pU,
        listed: aU,
        here: EU,
        friends: cU,
        excluded: XU
      } = UU;
      const dU = oU(XU),
        HU = UU => UU.filter((UU => {
          const pU = UU.toLowerCase();
          return !dU.has(pU) && (dU.add(pU), !0)
        }));
      return {
        added: [],
        refused: HU(pU),
        listed: HU(aU),
        suggested: HU([...EU, ...cU])
      }
    }

    function mU(UU, pU, aU) {
      const EU = oU(aU),
        cU = oU([...aU, ...UU.refused, ...UU.listed, ...UU.suggested]),
        XU = aU => [...UU[aU].filter((UU => !EU.has(UU.toLowerCase()))), ...pU[aU].filter((UU => {
          const pU = UU.toLowerCase();
          return !cU.has(pU) && (cU.add(pU), !0)
        }))];
      return {
        added: [...aU],
        refused: XU("refused"),
        listed: XU("listed"),
        suggested: XU("suggested")
      }
    }

    function wU(UU) {
      var pU, aU;
      let {
        state: cU,
        lobbyName: XU,
        listed: dU,
        isListed: HU,
        ZC: sU,
        uF: hU,
        statusOf: DU
      } = UU;
      const {
        t: AU,
        selectedLanguage: nU
      } = (0, vU.J)(), MU = (0, RU.k)(), KU = (0, bU.l)("players"), VU = null === KU.localId ? null : null !== (pU = null === (aU = KU.byId[KU.localId]) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : null, rU = (0, EU.useMemo)((() => (0, tU.j)(MU.friends, XU, cU.here.map((UU => UU.name)))), [MU.friends, XU, cU.here]), TU = new Map(rU.map((UU => [UU.friend.name.toLowerCase(), UU]))), fU = gU({
        refused: cU.refused.map((UU => UU.name)),
        listed: dU,
        here: cU.here.map((UU => UU.name)),
        friends: rU.flatMap((UU => "here" === UU.place ? [] : [UU.friend.name])),
        excluded: [...null === VU ? [] : [VU], ...[...cU.here, ...cU.away].flatMap((UU => "none" === UU.role || (0, tU.l)(dU, UU.name) ? [] : [UU.name]))]
      }), [qU] = (0, EU.useState)(fU), [FU, IU] = (0, EU.useState)([]), ZU = mU(qU, fU, FU), uU = (UU, pU) => {
        var aU, EU;
        const XU = UU.toLowerCase(),
          dU = TU.get(XU),
          hU = cU.here.find((UU => UU.name.toLowerCase() === XU)),
          vU = cU.refused.find((UU => UU.name.toLowerCase() === XU)),
          MU = null !== (aU = null === DU || void 0 === DU ? void 0 : DU(UU)) && void 0 !== aU ? aU : null;
        let KU = null;
        MU ? KU = (0, xU.jsx)(zU, {
          status: MU
        }) : vU ? KU = (0, PU.c)(AU, nU.code, "lobbyManage:triedToJoinAgo", vU.at, Date.now()) : dU && hU ? KU = AU("lobbyManage:friendHere") : dU ? KU = "online" === dU.place ? AU("lobbyManage:friendOnline") : AU("lobbyManage:friend") : hU && (KU = AU("lobbyManage:hereStatus"));
        let VU = null !== (EU = null === dU || void 0 === dU ? void 0 : dU.friend) && void 0 !== EU ? EU : (0, lU.j)(UU, null);
        return !dU && null !== hU && void 0 !== hU && hU.id && (VU = (0, WU.i)(hU.id, hU.name).playerSocialPreview), (0, xU.jsx)(yU.b, {
          playerSocialPreview: VU,
          isFriend: void 0 !== dU,
          hideFriendBadge: !0,
          status: KU,
          zIndex: pU,
          rA: {
            on: HU(UU),
            onChange: pU => {
              sU(UU, pU)
            }
          }
        }, XU)
      }, YU = [...ZU.added, ...ZU.refused];
      return (0, xU.jsxs)(GU.b, {
        className: "LobbyManageBox",
        children: [(0, xU.jsx)(CU.f, {
          label: AU("worldSocial:whitelist"),
          meta: dU.length
        }), (0, xU.jsx)(kU.c, {
          label: AU("lobbyManage:add"),
          icon: "user-check",
          placeholder: AU("socialBar:enterPlayerName"),
          onSubmit: async UU => {
            const pU = await hU(UU);
            return pU.ok && IU((pU => [UU, ...pU])), pU
          }
        }), YU.length > 0 && (0, xU.jsx)("div", {
          className: "PlayerRows",
          children: YU.map(((UU, pU) => uU(UU, YU.length - pU)))
        }), (0, xU.jsx)(BU, {
          names: ZU.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: AU("lobbyManage:allOnWhitelist", {
            count: ZU.listed.length
          }),
          renderRow: uU
        }), (0, xU.jsx)(BU, {
          names: ZU.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: AU("lobbyManage:allCount", {
            count: ZU.suggested.length
          }),
          renderRow: uU
        })]
      })
    }

    function OU(UU) {
      let {
        manage: pU,
        listing: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), XU = (UU, aU) => ((0, cU.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: UU
      }), pU.send({
        type: "setListing",
        field: UU,
        value: aU
      }, `listing:${UU}`)), dU = UU => {
        const aU = pU.statusOf(`listing:${UU}`);
        return aU && !aU.ok && (0, xU.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, xU.jsx)(zU, {
            status: aU
          })
        })
      };
      return (0, xU.jsxs)(GU.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, xU.jsx)(CU.f, {
          label: EU("lobbyManage:inWorldsList")
        }), (0, xU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, xU.jsx)("div", {
            className: "SliderText",
            children: EU("lobbyManage:description")
          }), (0, xU.jsx)(uU, {
            value: aU.description,
            ariaLabel: EU("lobbyManage:description"),
            wide: !0,
            onSave: UU => XU("description", UU)
          })]
        }), dU("description"), (0, xU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, xU.jsx)("div", {
            className: "SliderText",
            children: EU("lobbyManage:emojis")
          }), (0, xU.jsx)(uU, {
            value: aU.emojis,
            ariaLabel: EU("lobbyManage:emojis"),
            onSave: UU => XU("emojis", UU)
          })]
        }), dU("emojis"), (0, xU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, xU.jsx)("div", {
            className: "SliderText",
            children: EU("lobbyManage:colour")
          }), (0, xU.jsx)(Up, {
            value: aU.colour,
            ariaLabel: EU("lobbyManage:colour"),
            onSave: UU => {
              XU("colour", UU)
            }
          })]
        }), dU("colour")]
      })
    }

    function Up(UU) {
      let {
        value: pU,
        ariaLabel: aU,
        onSave: cU
      } = UU;
      const XU = (0, EU.useRef)(null),
        dU = (0, EU.useRef)({
          value: pU,
          onSave: cU
        });
      dU.current = {
        value: pU,
        onSave: cU
      };
      const HU = (0, EU.useRef)(null),
        sU = (0, EU.useRef)(!1),
        hU = UU => {
          sU.current && UU.value !== dU.current.value && UU.value !== HU.current && (HU.current = UU.value, dU.current.onSave(UU.value))
        };
      return (0, EU.useEffect)((() => {
        XU.current && document.activeElement !== XU.current && (XU.current.value = pU)
      }), [pU]), (0, EU.useEffect)((() => {
        const UU = XU.current,
          pU = () => {
            hU(UU)
          };
        return UU.addEventListener("change", pU), () => {
          UU.removeEventListener("change", pU), hU(UU)
        }
      }), []), (0, xU.jsx)("input", {
        ref: XU,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: pU,
        "aria-label": aU,
        onInput: () => {
          sU.current = !0
        },
        onBlur: UU => {
          hU(UU.currentTarget)
        }
      })
    }

    function pp(UU) {
      let {
        manage: pU
      } = UU;
      const {
        lobbyName: aU,
        shownLobbyName: EU
      } = (0, bU.l)("connectedGame");
      return pU.state.you.canSetVisibility && null !== aU ? (0, xU.jsx)(Ep, {
        manage: pU,
        lobbyName: aU,
        worldCode: null !== EU && void 0 !== EU ? EU : aU
      }, aU) : (0, xU.jsx)(cp, {
        manage: pU,
        lobbyName: null !== aU && void 0 !== aU ? aU : ""
      })
    }

    function ap(UU) {
      return UU.map((UU => UU.toLowerCase())).sort().join(",")
    }

    function Ep(UU) {
      var pU;
      let {
        manage: aU,
        lobbyName: XU,
        worldCode: dU
      } = UU;
      const {
        t: HU
      } = (0, vU.J)(), {
        settings: sU,
        loading: hU,
        change: DU,
        retry: AU,
        refresh: nU
      } = (0, jU.i)(XU), KU = (0, RU.k)(), {
        state: VU
      } = aU, bU = (0, EU.useRef)(sU);
      bU.current = sU;
      const TU = ap(null !== (pU = VU.whitelist) && void 0 !== pU ? pU : []),
        fU = null !== VU.whitelist;
      (0, EU.useEffect)((() => {
        const UU = bU.current;
        null !== UU && (UU.visibility !== VU.visibility || fU && ap(UU.whitelist) !== TU) && nU()
      }), [VU.visibility, TU, fU, nU]);
      const WU = async (UU, pU) => {
        let aU = null;
        return await DU(UU, pU, {
          quiet: !0,
          onAnswer: UU => {
            aU = UU
          }
        }), aU
      }, qU = (UU, pU) => {
        null !== pU && "error" in pU && aU.showStatus(UU, {
          ok: !1,
          text: [HU(pU.error)]
        })
      }, lU = async UU => {
        for (const pU of (0, tU.o)(UU, iU.D)) {
          if (!await DU({
              whitelistAdd: pU
            }, (UU => (0, tU.t)(UU, pU, !0)))) return !1
        }
        return !0
      }, FU = async UU => {
        if (null === sU || UU === sU.visibility) return;
        (0, cU.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: UU
        });
        const pU = "whitelist" === UU ? (0, tU.f)((0, tU.j)(KU.friends, XU, VU.here.map((UU => UU.name))), JU.f.getRecentlyInvited(XU), sU.whitelist) : [],
          aU = await WU({
            setVisibility: UU
          }, (pU => ({
            ...pU,
            visibility: UU
          })));
        qU("mode", aU), null === aU || "error" in aU || await lU(pU)
      }, PU = (0, EU.useMemo)((() => {
        var UU;
        if (null === sU) return [];
        const pU = null !== (UU = VU.whitelist) && void 0 !== UU ? UU : [];
        return [...pU.filter((UU => (0, tU.l)(sU.whitelist, UU))), ...sU.whitelist.filter((UU => !(0, tU.l)(pU, UU)))]
      }), [sU, VU.whitelist]), IU = aU.statusOf("mode");
      return (0, xU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, xU.jsxs)(GU.b, {
          className: "LobbyManageBox",
          children: [(0, xU.jsx)(CU.f, {
            label: HU("worldSocial:whoCanJoin")
          }), null === sU && hU && (0, xU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, xU.jsx)(MU.c, {})
          }), null === sU && !hU && (0, xU.jsx)(rU.e, {
            className: "SmallTextLight",
            onClick: AU,
            children: HU("worldSocial:loadFailed")
          }), null !== sU && (0, xU.jsx)(eU.c, {
            visibility: sU.visibility,
            onPick: UU => {
              FU(UU)
            }
          }), IU && (0, xU.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, xU.jsx)(zU, {
              status: IU
            })
          }), null !== sU && "private" !== sU.visibility && (0, xU.jsx)(QU.c, {
            worldCode: dU,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === sU || void 0 === sU ? void 0 : sU.visibility) && (0, xU.jsx)(wU, {
          state: VU,
          lobbyName: XU,
          listed: PU,
          isListed: UU => (0, tU.l)(sU.whitelist, UU),
          ZC: (UU, pU) => {
            (0, cU.reportAnalyticsClick)(pU ? {
              id: "lobby_manage.whitelist_add",
              value: "rA"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), WU(pU ? {
              whitelistAdd: [UU]
            } : {
              whitelistRemove: UU
            }, (aU => (0, tU.t)(aU, [UU], pU))).then((pU => {
              qU(`whitelist:${UU.toLowerCase()}`, pU)
            }))
          },
          uF: async UU => {
            (0, cU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const pU = await WU({
              whitelistAdd: [UU]
            }, (pU => (0, tU.t)(pU, [UU], !0)));
            return null === pU ? {
              ok: !1,
              error: HU("worldSocial:changeFailed")
            } : "error" in pU ? {
              ok: !1,
              error: HU(pU.error)
            } : (0, tU.l)(pU.notFound, UU) ? {
              ok: !1,
              error: HU("lobbyManage:noPlayerCalled", {
                playerName: UU
              })
            } : {
              ok: !0
            }
          },
          statusOf: UU => aU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === (null === sU || void 0 === sU ? void 0 : sU.visibility) && null !== VU.listing && (0, xU.jsx)(OU, {
          manage: aU,
          listing: VU.listing
        })]
      })
    }

    function cp(UU) {
      var pU;
      let {
        manage: aU,
        lobbyName: EU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), {
        state: dU
      } = aU, HU = (0, sU.g)(), hU = null !== (pU = dU.whitelist) && void 0 !== pU ? pU : [];
      return (0, xU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, xU.jsxs)(GU.b, {
          className: "LobbyManageBox",
          children: [(0, xU.jsx)(CU.f, {
            label: XU("worldSocial:whoCanJoin")
          }), (0, xU.jsx)("div", {
            className: "LobbyManageModeText",
            children: XU(`worldSocial:${dU.visibility}`)
          })]
        }), "whitelist" === dU.visibility && dU.you.canEditWhitelist && (0, xU.jsx)(wU, {
          state: dU,
          lobbyName: EU,
          listed: hU,
          isListed: UU => {
            var pU;
            return null !== (pU = HU.get(UU.toLowerCase())) && void 0 !== pU ? pU : (0, tU.l)(hU, UU)
          },
          ZC: (UU, pU) => {
            (0, cU.reportAnalyticsClick)(pU ? {
              id: "lobby_manage.whitelist_add",
              value: "rA"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const EU = UU.toLowerCase();
            HU.hold(EU, pU, aU.send(pU ? {
              type: "whitelistAdd",
              names: [UU]
            } : {
              type: "whitelistRemove",
              name: UU
            }, `whitelist:${EU}`))
          },
          uF: async UU => {
            (0, cU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const pU = await aU.send({
              type: "whitelistAdd",
              names: [UU]
            }, "whitelist-field");
            return pU.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, xU.jsx)(IU.c, {
                text: pU.message
              })
            }
          },
          statusOf: UU => aU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === dU.visibility && null !== dU.listing && (0, xU.jsx)(OU, {
          manage: aU,
          listing: dU.listing
        })]
      })
    }
    var Xp = aU(11293),
      dp = aU(1906);
    const Hp = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;

    function sp(UU) {
      let pU = 0;
      for (const aU of UU) pU += Hp.test(aU) ? 2 : 1;
      return pU
    }
    const hp = (0, EU.memo)((function(UU) {
      var pU;
      let {
        rule: aU,
        value: EU,
        status: cU,
        pending: XU,
        hiddenNames: dU,
        rG: HU,
        onAction: sU
      } = UU;
      const {
        t: hU
      } = (0, vU.J)(), DU = UU => HU(aU, UU), AU = (UU, pU) => {
        sU(aU, UU, pU)
      }, nU = (0, PU.b)(hU, aU.label, dU), MU = aU.info ? (0, PU.b)(hU, aU.info, dU) : void 0, KU = aU.placeholder ? (0, PU.b)(hU, aU.placeholder, dU) : void 0, VU = (null !== (pU = aU.options) && void 0 !== pU ? pU : []).map((UU => ({
        value: UU.value,
        label: (0, PU.b)(hU, UU.label, dU)
      }))), bU = Math.max(0, ...VU.map((UU => sp(UU.label)))), CU = cU && (0, xU.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, xU.jsx)(zU, {
          status: cU
        })
      }), TU = (0, xU.jsxs)("div", {
        className: "SliderText",
        children: [nU, void 0 !== MU && (0, xU.jsx)(dp.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: MU
        })]
      });
      return "toggle" === aU.kind ? (0, xU.jsxs)(xU.Fragment, {
        children: [(0, xU.jsx)(Xp.b, {
          label: nU,
          checked: !0 === EU,
          circleInfoText: MU,
          disabled: XU,
          onClick: DU
        }), CU]
      }) : "choice" === aU.kind && VU.length <= 3 ? (0, xU.jsxs)(xU.Fragment, {
        children: [(0, xU.jsx)(Xp.c, {
          label: nU,
          options: VU,
          value: String(EU),
          circleInfoText: MU,
          onChange: DU
        }), CU]
      }) : (0, xU.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [TU, "choice" === aU.kind && (0, xU.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": bU
          },
          children: (0, xU.jsx)(FU.d, {
            options: VU,
            value: String(EU),
            disabled: XU,
            revealOnOpen: !0,
            onChange: UU => {
              DU(UU.value)
            }
          })
        }), ("number" === aU.kind || "text" === aU.kind) && (0, xU.jsx)(uU, {
          value: null === EU ? "" : String(EU),
          placeholder: KU,
          ariaLabel: nU,
          onSave: UU => {
            const pU = UU.trim(),
              EU = Number(pU);
            return DU("number" === aU.kind && "" !== pU && Number.isFinite(EU) ? EU : pU)
          }
        }), "action" === aU.kind && (0, xU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [VU.length > 3 && (0, xU.jsx)(FU.d, {
            options: VU,
            value: {
              value: "",
              label: null !== KU && void 0 !== KU ? KU : nU
            },
            disabled: XU,
            revealOnOpen: !0,
            onChange: UU => {
              AU(UU.value)
            }
          }), VU.length > 0 && VU.length <= 3 && VU.map((UU => (0, xU.jsx)(rU.e, {
            className: "SmallTextLight",
            disabled: XU,
            onClick: () => {
              AU(UU.value)
            },
            children: UU.label
          }, UU.value))), 0 === VU.length && (0, xU.jsx)(rU.e, {
            className: "SmallTextLight",
            disabled: XU,
            onClick: () => {
              AU()
            },
            children: null !== KU && void 0 !== KU ? KU : nU
          })]
        }), "names" === aU.kind && (0, xU.jsx)(Dp, {
          names: Array.isArray(EU) ? EU : [],
          pending: XU,
          onAction: AU
        }), CU]
      })
    }));

    function Dp(UU) {
      let {
        names: pU,
        pending: aU,
        onAction: cU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), dU = (0, EU.useRef)(null), [HU, sU] = (0, EU.useState)(""), hU = () => {
        const UU = HU.trim();
        "" !== UU && (cU(UU, "add"), dU.current && (dU.current.value = ""), sU(""))
      };
      return (0, xU.jsxs)("div", {
        className: "LobbyManageNames",
        children: [pU.map((UU => (0, xU.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, xU.jsx)("span", {
            className: "LobbyManageNameText",
            children: UU
          }), (0, xU.jsx)(rU.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: XU("lobbyManage:removeName", {
              name: UU
            }),
            disabled: aU,
            onClick: () => {
              cU(UU, "remove")
            },
            children: (0, xU.jsx)(nU.d, {
              name: "xmark"
            })
          })]
        }, UU))), (0, xU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, xU.jsx)(ZU.e, {
            domRef: dU,
            placeholderText: XU("lobbyManage:namePlaceholder"),
            ariaLabel: XU("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: UU => {
              sU(UU)
            },
            onEnter: hU
          }), (0, xU.jsx)(rU.e, {
            className: "SmallTextLight",
            disabled: aU || "" === HU.trim(),
            onClick: hU,
            children: XU("lobbyManage:addHere")
          })]
        })]
      })
    }
    const vp = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Ap(UU, pU) {
      return vp.map((aU => {
        let {
          group: EU,
          title: cU
        } = aU;
        const XU = UU.filter((UU => UU.group === EU && void 0 === UU.parent)).map((aU => {
          const EU = !0 === pU(aU) ? UU.filter((UU => UU.parent === aU.key)) : [];
          return {
            rule: aU,
            children: EU
          }
        }));
        return {
          group: EU,
          title: cU,
          items: XU
        }
      }))
    }

    function np(UU) {
      return UU.flatMap((UU => {
        let {
          items: pU
        } = UU;
        return pU.flatMap((UU => {
          let {
            rule: pU,
            children: aU
          } = UU;
          return [pU, ...aU]
        }))
      }))
    }

    function Mp(UU) {
      let {
        manage: pU,
        rowsShown: aU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), dU = (0, bU.l)("hiddenPlayerNames"), {
        rules: HU
      } = pU.state, hU = (0, sU.g)(), DU = UU => {
        const pU = hU.get(UU.key);
        return void 0 === pU ? UU.value : pU
      }, AU = Ap(HU, DU), [nU] = (0, EU.useState)((() => np(AU).map((UU => UU.key)))), MU = aU === 1 / 0 ? null : new Set(nU.slice(0, aU)), KU = UU => null === MU || MU.has(UU.key), {
        hold: VU
      } = hU, rU = (0, EU.useCallback)(((UU, aU) => {
        (0, cU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        });
        const EU = pU.send({
          type: "setRule",
          key: UU.key,
          value: aU
        }, `rule:${UU.key}`);
        return VU(UU.key, aU, EU), EU
      }), [pU, VU]), TU = (0, EU.useCallback)(((UU, aU, EU) => {
        (0, cU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        }), pU.send({
          type: "ruleAction",
          key: UU.key,
          ...void 0 === aU ? {} : {
            arg: aU
          },
          ...void 0 === EU ? {} : {
            op: EU
          }
        }, `rule:${UU.key}`, void 0 === EU ? XU("lobbyManage:setJustNow") : void 0)
      }), [pU, XU]), fU = UU => {
        const aU = `rule:${UU.key}`;
        return (0, xU.jsx)(hp, {
          rule: UU,
          value: DU(UU),
          status: pU.statusOf(aU),
          pending: pU.isPending(aU),
          hiddenNames: dU,
          rG: rU,
          onAction: TU
        }, UU.key)
      };
      return (0, xU.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: AU.map((UU => {
          let {
            group: pU,
            title: aU,
            items: cU
          } = UU;
          const dU = cU.filter((UU => {
            let {
              rule: pU
            } = UU;
            return KU(pU)
          }));
          return 0 === dU.length ? null : (0, xU.jsxs)(EU.Fragment, {
            children: [(0, xU.jsx)(CU.f, {
              label: XU(aU)
            }), dU.map((UU => {
              let {
                rule: pU,
                children: aU
              } = UU;
              return 0 === aU.length ? fU(pU) : (0, xU.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [fU(pU), aU.filter(KU).map(fU)]
              }, pU.key)
            }))]
          }, pU)
        }))
      })
    }
    var Kp = aU(40115),
      Vp = aU(40111);

    function bp(UU) {
      let {
        sectionRef: pU,
        held: aU,
        heading: EU,
        children: cU
      } = UU;
      return (0, xU.jsxs)("section", {
        ref: pU,
        className: "ScrollSection",
        "data-pad-initial-area": aU || void 0,
        children: [EU && (0, xU.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": aU || void 0,
          "data-pad-unavailable": aU || void 0,
          children: (0, xU.jsx)(CU.f, {
            label: EU
          })
        }), cU]
      })
    }
    var Cp = aU(45521);
    const rp = {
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
      Tp = 5,
      fp = (0, EU.memo)((function(UU) {
        let {
          page: pU,
          manage: aU,
          leaderboard: cU,
          focusRequest: XU,
          onFocused: dU,
          ruleRowsShown: HU
        } = UU;
        return "leaderboard" === pU ? (0, xU.jsx)(EU.Suspense, {
          fallback: (0, xU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, xU.jsx)(MU.c, {})
          }),
          children: cU
        }) : "joining" === pU ? (0, xU.jsx)(pp, {
          manage: aU
        }) : "rules" === pU ? (0, xU.jsx)(Mp, {
          manage: aU,
          rowsShown: HU
        }) : (0, xU.jsx)(SU, {
          manage: aU,
          focusRequest: XU,
          onFocused: dU
        })
      }));

    function Wp(UU) {
      let {
        page: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)(), EU = rp[pU];
      return (0, xU.jsxs)(xU.Fragment, {
        children: [(0, xU.jsx)(nU.d, {
          name: EU.icon
        }), " ", aU(EU.title)]
      })
    }

    function qp(UU) {
      var pU;
      const {
        t: aU
      } = (0, vU.J)(), {
        pages: XU,
        landing: dU
      } = UU, HU = (0, EU.useRef)(null), sU = (0, EU.useRef)(null), hU = (0, EU.useRef)(null), [nU] = (0, EU.useState)(null !== (pU = null === dU || void 0 === dU ? void 0 : dU.page) && void 0 !== pU ? pU : null), MU = null !== nU && XU.includes(nU) ? [nU, ...XU.filter((UU => UU !== nU))] : XU, [KU] = (0, EU.useState)((() => {
        const pU = np(Ap(UU.manage.state.rules, (UU => UU.value)));
        return Math.max(1, Math.ceil(pU.length / Tp))
      })), bU = MU.flatMap((UU => "rules" === UU ? Array(KU).fill(UU) : [UU])), CU = VU(1, bU.length), rU = bU.slice(0, CU), TU = new Set(rU), fU = CU < bU.length, WU = fU ? rU.filter((UU => "rules" === UU)).length * Tp : 1 / 0, qU = (0, EU.useRef)(UU.focusRequest);
      qU.current = UU.focusRequest;
      const lU = (0, Cp.d)({
          pages: XU,
          bodyRef: HU,
          innerRef: sU,
          tabsRef: hU,
          mountedCount: CU,
          lastMounted: fU ? bU[CU - 1] : null,
          placeFocused: UU => {
            const pU = document.activeElement,
              aU = qU.current,
              EU = null === aU ? null : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(aU.name)}"]`);
            return !!(pU instanceof HTMLElement && null !== EU && void 0 !== EU && EU.contains(pU)) && (pU.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        RU = UU => {
          (0, cU.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: UU
          }), lU.jumpTo(UU)
        };
      (0, EU.useLayoutEffect)((() => {
        null !== dU && XU.includes(dU.page) && RU(dU.page)
      }), [null === dU || void 0 === dU ? void 0 : dU.seq]);
      const {
        onFocused: FU
      } = UU, {
        placeHeld: PU
      } = lU, IU = (0, EU.useCallback)((UU => {
        PU(), FU(UU)
      }), [FU]);
      return (0, xU.jsx)(Vp.c, {
        children: (0, xU.jsxs)("div", {
          ref: HU,
          className: "LobbyManage",
          ...lU.scrollerProps,
          children: [XU.length > 1 && (0, xU.jsx)(Kp.c, {
            tabs: XU.map((UU => ({
              value: UU,
              icon: rp[UU].icon,
              label: aU(rp[UU].title)
            }))),
            value: lU.lit,
            ariaLabel: aU("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: RU,
            rowRef: hU
          }), (0, xU.jsx)(AU.d, {}), (0, xU.jsx)("div", {
            ref: sU,
            className: DU()("ScrollSections", {
              Staging: fU
            }),
            children: XU.filter((UU => TU.has(UU))).map((pU => (0, xU.jsx)(bp, {
              sectionRef: lU.sectionRef(pU),
              held: pU === lU.held,
              heading: XU.length > 1 && (0, xU.jsx)(Wp, {
                page: pU
              }),
              children: (0, xU.jsx)(fp, {
                page: pU,
                manage: UU.manage,
                leaderboard: UU.leaderboard,
                focusRequest: UU.focusRequest,
                onFocused: IU,
                ruleRowsShown: "rules" === pU ? WU : 1 / 0
              })
            }, pU)))
          })]
        })
      })
    }

    function lp(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.page) ? null : {
        page: UU.page,
        seq: UU.seq
      }
    }

    function Rp(UU) {
      let {
        leaderboard: pU
      } = UU;
      const aU = (0, sU.e)(),
        hU = (0, HU.h)((0, XU.e)()),
        DU = (0, dU.n)(),
        [vU, AU] = (0, EU.useState)((() => lp(DU))),
        [nU, MU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        null === DU && (0, cU.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, EU.useEffect)((() => {
        null !== DU && (AU((UU => (null === UU || void 0 === UU ? void 0 : UU.seq) === DU.seq ? UU : lp(DU))), void 0 !== DU.focusName && "players" === DU.page ? MU({
          name: DU.focusName,
          seq: DU.seq
        }) : (0, dU.k)(DU.seq))
      }), [null === DU || void 0 === DU ? void 0 : DU.seq]), null === aU ? null : (0, xU.jsx)(qp, {
        pages: (0, HU.f)(aU.state, hU),
        manage: aU,
        leaderboard: pU,
        focusRequest: nU,
        onFocused: dU.k,
        landing: vU
      })
    }
  },
  43329: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      e: () => hU
    });
    var EU = aU(2038),
      cU = aU(2791),
      XU = aU(2760);
    const dU = 1e4;
    let HU = 0;

    function sU(UU, pU) {
      var aU;
      return null !== (aU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === pU))) && void 0 !== aU ? aU : null
    }

    function hU(UU) {
      const pU = ++HU;
      return new Promise((aU => {
        const HU = pU => {
            hU(), clearTimeout(DU), !1 === (null === pU || void 0 === pU ? void 0 : pU.ok) && (0, EU.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: UU.type
            }), aU(pU)
          },
          hU = cU.e.subscribe("lobbyManage", (UU => {
            const aU = sU(UU, pU);
            null !== aU && HU(aU)
          })),
          DU = setTimeout((() => {
            HU(null)
          }), dU);
        XU.gameBridge.send("lobbyManage", {
          ...UU,
          requestId: pU
        })
      }))
    }
    const DU = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class vU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hU;
        this.onChange = UU, this.sendAction = pU, this.pending = new Map, this.statuses = new Map
      }
      send(UU, pU, aU) {
        var EU;
        return this.statuses.delete(pU), this.pending.set(pU, (null !== (EU = this.pending.get(pU)) && void 0 !== EU ? EU : 0) + 1), this.sendAction(UU).then((UU => {
          var EU;
          const cU = null !== UU && void 0 !== UU ? UU : {
              requestId: -1,
              ok: !1,
              message: DU
            },
            XU = (null !== (EU = this.pending.get(pU)) && void 0 !== EU ? EU : 1) - 1;
          XU > 0 ? this.pending.set(pU, XU) : this.pending.delete(pU);
          const dU = !cU.ok || cU.message.length > 0 ? cU.message : null === aU ? null : [aU];
          return null !== dU && this.statuses.set(pU, {
            ok: cU.ok,
            text: dU,
            until: Date.now() + 4e3
          }), this.onChange(), cU
        }))
      }
      show(UU, pU) {
        this.statuses.set(UU, {
          ...pU,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(UU) {
        for (const [pU, aU] of this.statuses) aU.until <= UU && this.statuses.delete(pU)
      }
      nextDeadline() {
        let UU = null;
        for (const aU of this.statuses.values()) {
          var pU;
          UU = Math.min(null !== (pU = UU) && void 0 !== pU ? pU : 1 / 0, aU.until)
        }
        return UU
      }
      statusOf(UU, pU) {
        const aU = this.statuses.get(UU);
        return !aU || aU.until <= pU ? null : {
          ok: aU.ok,
          text: aU.text
        }
      }
      isPending(UU) {
        return this.pending.has(UU)
      }
    }
  },
  43691: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => dU
    });
    var EU = aU(153),
      cU = aU(1609);

    function XU(UU, pU, aU) {
      return pU.map((pU => {
        if ("string" === typeof pU) return pU;
        const EU = "str" in pU ? pU.str : pU;
        return "string" === typeof EU ? EU : "entityName" in EU ? EU.entityName : "translationKey" in EU ? UU(EU.translationKey, (0, cU.w)(EU.params, aU)) : ""
      })).join("")
    }

    function dU(UU, pU, aU, XU, dU) {
      return dU - XU < 6e4 ? UU(`${aU}JustNow`) : UU(aU, {
        time: (0, EU.T)((0, cU.s)(pU, aU), XU, dU)
      })
    }
  },
  43335: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      d: () => vU,
      e: () => DU,
      h: () => hU,
      j: () => dU,
      m: () => EU,
      p: () => XU
    });
    const EU = 2;

    function cU(UU, pU, aU) {
      const EU = UU.filter((UU => UU.name !== pU)),
        cU = EU.filter((UU => "none" === UU.role)).sort(((UU, pU) => pU.at - UU.at)),
        XU = EU.filter((UU => "none" !== UU.role)).sort(((UU, pU) => aU.indexOf(UU.role) - aU.indexOf(pU.role) || pU.at - UU.at));
      return [...UU.some((UU => UU.name === pU)) && null !== pU ? [pU] : [], ...[...cU, ...XU].map((UU => UU.name))]
    }

    function XU(UU, pU) {
      const aU = UU.banned.map((UU => UU.name)),
        EU = new Set(aU);
      return {
        here: cU(UU.here, pU, UU.roles.map((UU => UU.role))),
        away: UU.away.filter((UU => !EU.has(UU.name))).map((UU => UU.name)),
        banned: aU
      }
    }

    function dU(UU, pU, aU) {
      const EU = new Set([...UU.here, ...UU.away, ...UU.banned]),
        cU = XU(pU, aU),
        dU = pU => {
          const aU = cU[pU].filter((UU => !EU.has(UU)));
          for (const UU of aU) EU.add(UU);
          return [...UU[pU], ...aU]
        };
      return {
        here: dU("here"),
        away: dU("away"),
        banned: dU("banned")
      }
    }

    function HU(UU, pU) {
      const aU = UU.here.find((UU => UU.name === pU));
      if (aU) return {
        section: "here",
        player: aU
      };
      const EU = UU.banned.find((UU => UU.name === pU));
      if (EU) return {
        section: "banned",
        bannedAt: EU.at
      };
      const cU = UU.away.find((UU => UU.name === pU));
      return cU ? {
        section: "away",
        player: cU
      } : {
        section: "gone"
      }
    }
    const sU = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function hU(UU) {
      const pU = UU.can.roles.filter((pU => "none" !== pU || "none" !== UU.role));
      return pU.some((pU => pU !== UU.role)) ? pU : []
    }

    function DU(UU, pU) {
      if ("banned" === UU.section) return {
        ...sU,
        unban: !0
      };
      if ("gone" === UU.section) return sU;
      const {
        player: aU
      } = UU, EU = "here" === UU.section, cU = hU(aU), XU = EU && pU && null !== aU.gamemode && aU.can.gamemode;
      return {
        gamemode: XU,
        roles: cU,
        fixedRole: 0 !== cU.length || "none" === aU.role && !XU ? null : aU.role,
        kick: EU && aU.can.kick,
        ban: aU.can.ban,
        unban: !1
      }
    }

    function vU(UU, pU) {
      return UU.here.filter((UU => UU.name !== pU && "none" === UU.role && UU.can.kick)).length
    }
  },
  43550: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      g: () => HU
    });
    var EU = aU(76),
      cU = aU(5093),
      XU = aU(43329);

    function dU() {
      const UU = (0, cU.h)("lobbyManage"),
        [pU, aU] = (0, EU.useReducer)((UU => UU + 1), 0),
        [dU] = (0, EU.useState)((() => new XU.d(aU)));
      return (0, EU.useEffect)((() => {
        const UU = dU.nextDeadline();
        if (null === UU) return;
        const pU = setTimeout((() => {
          dU.expire(Date.now()), aU()
        }), Math.max(0, UU - Date.now()));
        return () => {
          clearTimeout(pU)
        }
      })), (0, EU.useMemo)((() => null === UU ? null : {
        state: UU,
        send: (UU, pU, EU) => {
          const cU = dU.send(UU, pU, null !== EU && void 0 !== EU ? EU : null);
          return aU(), cU
        },
        statusOf: UU => dU.statusOf(UU, Date.now()),
        showStatus: (UU, pU) => {
          dU.show(UU, pU)
        },
        isPending: UU => dU.isPending(UU)
      }), [UU, pU, dU])
    }

    function HU() {
      const [UU, pU] = (0, EU.useState)(new Map);
      return {
        get: pU => UU.get(pU),
        hold: (0, EU.useCallback)(((UU, aU, EU) => {
          pU((pU => new Map(pU).set(UU, aU))), EU.then((() => {
            pU((pU => {
              const aU = new Map(pU);
              return aU.delete(UU), aU
            }))
          }))
        }), [])
      }
    }
  },
  45521: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(76);

    function cU(UU, pU) {
      if (pU) return UU.length - 1;
      const aU = UU.findLastIndex((UU => UU <= 1));
      return Math.max(0, aU)
    }

    function XU(UU) {
      let {
        pages: pU,
        bodyRef: aU,
        innerRef: XU,
        tabsRef: dU,
        mountedCount: HU,
        lastMounted: sU,
        placeFocused: hU
      } = UU;
      const DU = (0, EU.useRef)(new Map),
        [vU, AU] = (0, EU.useState)(null),
        nU = (0, EU.useRef)(vU),
        MU = (0, EU.useRef)(0),
        [KU, VU] = (0, EU.useState)(pU[0]),
        bU = null !== vU && void 0 !== vU ? vU : pU.includes(KU) ? KU : pU[0],
        CU = (0, EU.useRef)(hU);
      CU.current = hU;
      const rU = UU => {
          nU.current = UU, AU(UU)
        },
        TU = UU => {
          var pU;
          const EU = aU.current,
            cU = DU.current.get(UU);
          void 0 !== cU && (!0 !== (null === (pU = CU.current) || void 0 === pU ? void 0 : pU.call(CU, cU)) && (null === cU.previousElementSibling ? EU.scrollTop = 0 : cU.scrollIntoView({
            block: "start"
          })), MU.current = EU.scrollTop)
        },
        fU = () => {
          null !== nU.current && TU(nU.current)
        },
        WU = () => {
          const UU = aU.current,
            EU = UU.getBoundingClientRect().top,
            XU = pU.map((UU => {
              var pU, aU;
              return (null !== (pU = null === (aU = DU.current.get(UU)) || void 0 === aU ? void 0 : aU.getBoundingClientRect().top) && void 0 !== pU ? pU : 1 / 0) - EU
            })),
            dU = null === sU && UU.scrollTop + UU.clientHeight >= UU.scrollHeight - 1;
          VU(pU[cU(XU, dU)])
        },
        qU = () => {
          null !== nU.current && (rU(null), WU())
        };
      (0, EU.useLayoutEffect)((() => {
        null === nU.current || pU.includes(nU.current) || qU()
      })), (0, EU.useLayoutEffect)((() => {
        const UU = nU.current;
        null !== UU && (null === sU || pU.indexOf(sU) < pU.indexOf(UU)) && TU(UU)
      }), [HU]), (0, EU.useEffect)((() => {
        const UU = new ResizeObserver(fU);
        return UU.observe(aU.current), UU.observe(XU.current), () => {
          UU.disconnect()
        }
      }), []);
      const lU = (0, EU.useRef)(new Map);
      return {
        lit: bU,
        held: vU,
        jumpTo: UU => {
          rU(UU), TU(UU)
        },
        placeHeld: fU,
        sectionRef: UU => {
          let pU = lU.current.get(UU);
          return void 0 === pU && (pU = pU => {
            pU ? DU.current.set(UU, pU) : DU.current.delete(UU)
          }, lU.current.set(UU, pU)), pU
        },
        scrollerProps: {
          onScroll: () => {
            null === nU.current ? WU() : Math.abs(aU.current.scrollTop - MU.current) > 1 && qU()
          },
          onClick: UU => {
            var pU;
            null !== (pU = dU.current) && void 0 !== pU && pU.contains(UU.target) || qU()
          },
          onFocus: UU => {
            var pU;
            const aU = null === nU.current ? null : DU.current.get(nU.current);
            !aU || aU.contains(UU.target) || null !== (pU = dU.current) && void 0 !== pU && pU.contains(UU.target) || qU()
          }
        }
      }
    }
  },
  43469: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2370),
      HU = aU(2018),
      sU = aU(2027),
      hU = aU(1932),
      DU = aU(1455);

    function vU(UU) {
      let {
        label: pU,
        icon: aU,
        placeholder: cU,
        onSubmit: vU
      } = UU;
      const AU = (0, EU.useRef)(null),
        [nU, MU] = (0, EU.useState)(""),
        [KU, VU] = (0, EU.useState)("Enter"),
        [bU, CU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        if ("Success" !== KU && "Error" !== KU) return;
        const UU = setTimeout((() => {
          "Success" === KU && AU.current && (AU.current.value = "", MU("")), VU("Enter")
        }), "Success" === KU ? 1e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [KU]);
      const rU = () => {
        const UU = nU.trim();
        "" !== UU && "Enter" === KU && (VU("Loading"), vU(UU).then((UU => {
          AU.current && ("error" in UU ? null === UU.error ? VU("Enter") : (CU(UU.error), VU("Error")) : VU("Success"))
        })))
      };
      return (0, DU.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: UU => {
          UU.target === AU.current && "Escape" !== UU.key && UU.stopPropagation()
        },
        children: [(0, DU.jsxs)("div", {
          className: XU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${KU}`),
          children: ["Loading" === KU && (0, DU.jsx)(sU.c, {}), "Success" === KU && (0, DU.jsx)(hU.d, {
            name: "check"
          }), "Error" === KU && bU]
        }), (0, DU.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, DU.jsx)(dU.e, {
            className: "PlayerSearchInput",
            domRef: AU,
            maxLength: 32,
            placeholderText: cU,
            ariaLabel: cU,
            stopPropagation: !1,
            onValueChange: UU => {
              MU(UU)
            },
            onEnter: rU
          }), (0, DU.jsxs)(HU.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== KU || "" === nU.trim(),
            onClick: rU,
            children: [(0, DU.jsx)(hU.d, {
              name: aU
            }), " ", pU]
          })]
        })]
      })
    }
  },
  43450: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1932),
      sU = aU(1455);
    const hU = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      DU = ["unlisted", "public", "whitelist", "private"];

    function vU(UU) {
      let {
        visibility: pU,
        onPick: aU
      } = UU;
      const {
        t: cU
      } = (0, dU.J)(), vU = (0, EU.useRef)([]), AU = (UU, pU) => {
        const aU = "ArrowRight" === UU.key || "ArrowDown" === UU.key ? 1 : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? -1 : 0;
        var EU;
        0 !== aU && (UU.preventDefault(), null === (EU = vU.current[(pU + aU + DU.length) % DU.length]) || void 0 === EU || EU.focus())
      };
      return (0, sU.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": cU("worldSocial:whoCanJoin"),
        children: DU.map(((UU, EU) => {
          const dU = UU === pU;
          return (0, sU.jsxs)("button", {
            ref: UU => {
              vU.current[EU] = UU
            },
            type: "button",
            className: XU()("WorldSocialTile", {
              WorldSocialTileSelected: dU
            }),
            "aria-pressed": dU,
            tabIndex: dU ? 0 : -1,
            onKeyDown: UU => {
              AU(UU, EU)
            },
            onClick: () => {
              aU(UU)
            },
            children: [(0, sU.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, sU.jsx)(HU.d, {
                name: hU[UU]
              })
            }), (0, sU.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, sU.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: cU(`worldSocial:${UU}`)
              }), (0, sU.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: cU(`worldSocial:${UU}Description`)
              })]
            })]
          }, UU)
        }))
      })
    }
  },
  43465: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU
    });
    var EU = aU(1609),
      cU = aU(4038),
      XU = aU(7609),
      dU = aU(1455);

    function HU(UU) {
      let {
        rA: pU,
        children: aU,
        ...HU
      } = UU;
      const {
        t: sU
      } = (0, EU.J)();
      return (0, dU.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          pU.onChange(!pU.on)
        },
        children: (0, dU.jsx)(cU.h, {
          ...HU,
          opensProfileCard: !1,
          children: (0, dU.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: UU => {
              UU.stopPropagation()
            },
            children: [aU, (0, dU.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, dU.jsx)(XU.b, {
                checked: pU.on,
                disabled: !1,
                ariaLabel: sU("worldSocial:letJoin", {
                  playerName: HU.playerSocialPreview.name
                }),
                onChange: UU => {
                  pU.onChange(UU.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43443: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(1609),
      cU = aU(5138),
      XU = aU(7523),
      dU = aU(40185),
      HU = aU(40192),
      sU = aU(2018),
      hU = aU(1932),
      DU = aU(1455);

    function vU(UU) {
      let {
        worldCode: pU,
        message: aU,
        discordInvite: vU,
        pending: AU
      } = UU;
      const {
        t: nU
      } = (0, EU.J)(), MU = (0, cU.d)(), KU = (0, dU.h)(MU && null === aU);
      return null !== aU ? (0, DU.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, DU.jsx)(hU.d, {
          name: "lock"
        }), (0, DU.jsx)("span", {
          children: aU
        })]
      }) : (0, DU.jsx)(HU.b, {
        kind: MU ? "link" : "code",
        text: MU ? KU : pU,
        label: nU(MU ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: AU,
        extraButton: vU && (0, DU.jsxs)(sU.c, {
          className: "InviteLinkRowCopy",
          disabled: AU,
          onClick: XU.openDiscordInvite,
          children: [(0, DU.jsx)(hU.d, {
            name: "user-plus"
          }), " ", nU("general:invite")]
        })
      })
    }
  },
  43456: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => nU,
      g: () => AU,
      j: () => vU
    });
    var EU = aU(428),
      cU = aU(1609),
      XU = aU(2243),
      dU = aU(4038),
      HU = aU(3450),
      sU = aU(2018),
      hU = aU(43465),
      DU = aU(1455);

    function vU(UU, pU) {
      var aU;
      return {
        isError: !1,
        name: UU,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== pU && void 0 !== pU ? pU : {},
        nameColour: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.nameColour) && void 0 !== aU ? aU : EU.b,
        location: {
          status: "offline"
        }
      }
    }

    function AU(UU) {
      let {
        player: pU,
        isFriend: aU = !1,
        status: EU,
        showLocation: sU = void 0 === EU,
        rA: vU,
        onSendFriendRequest: AU,
        actions: nU,
        zIndex: MU
      } = UU;
      const {
        t: KU
      } = (0, cU.J)();
      let VU = EU;
      null !== vU && void 0 !== vU && vU.on && (VU = (0, DU.jsxs)(DU.Fragment, {
        children: [null !== EU && void 0 !== EU ? EU : (0, DU.jsx)(HU.d, {
          socialPreview: pU
        }), (0, DU.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", KU("worldSocial:canJoin")]
        })]
      }));
      const bU = {
        playerSocialPreview: pU,
        isFriend: aU,
        hideFriendBadge: !0,
        onFriendRemoved: aU ? UU => {
          XU.e.removeFriendFromState(UU)
        } : void 0,
        status: VU,
        showLocation: sU,
        onSendFriendRequest: AU,
        zIndex: MU
      };
      return vU ? (0, DU.jsx)(hU.b, {
        ...bU,
        rA: vU,
        children: nU
      }) : (0, DU.jsx)(dU.h, {
        ...bU,
        opensProfileCard: !1,
        children: nU || void 0
      })
    }

    function nU(UU) {
      let {
        row: pU,
        rA: aU,
        canInvite: EU,
        pending: XU,
        invited: dU,
        onInvite: HU,
        zIndex: hU
      } = UU;
      const {
        t: vU
      } = (0, cU.J)(), nU = "online" === pU.place ? sU.c : sU.e;
      return (0, DU.jsx)(AU, {
        player: pU.friend,
        isFriend: !0,
        status: "here" === pU.place ? vU("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        rA: aU,
        zIndex: hU,
        actions: EU && (0, DU.jsx)(nU, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: XU || dU,
          onClick: HU,
          ariaLabel: `${vU("worldSocial:invite")} ${pU.friend.name}`,
          children: vU(dU ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43433: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      h: () => sU,
      i: () => VU
    });
    var EU = aU(76),
      cU = aU(3308),
      XU = aU(2791),
      dU = aU(1484),
      HU = aU(2265);

    function sU(UU) {
      const pU = {
        lobbyName: UU,
        answer: null,
        response: cU.d.getSocialSettings(UU)
      };
      return pU.response.then((UU => {
        pU.answer = UU
      })), pU
    }
    const hU = new Map;

    function DU(UU) {
      hU.set(UU.lobbyName, UU)
    }

    function vU(UU) {
      var pU;
      const aU = null !== (pU = hU.get(UU)) && void 0 !== pU ? pU : null;
      return null !== aU && void 0 !== aU && aU.answer && "error" in aU.answer ? null : aU
    }
    const AU = new Map;

    function nU() {
      var UU, pU;
      return null !== (UU = null === (pU = dU.userContextManager.peekCurrentUserContextOwner()) || void 0 === pU ? void 0 : pU.whamm) && void 0 !== UU ? UU : null
    }

    function MU(UU) {
      var pU;
      if (!UU) return null;
      const aU = "owner" === UU.you.role || "coOwner" === UU.you.role;
      return {
        visibility: UU.visibility,
        canManage: aU,
        whitelist: aU ? [...null !== (pU = UU.whitelist) && void 0 !== pU ? pU : []] : []
      }
    }

    function KU(UU, pU) {
      if (null !== pU && void 0 !== pU && pU.answer && "settings" in pU.answer) return {
        settings: pU.answer.settings,
        cached: !1
      };
      const aU = MU(XU.e.get("lobbyManage"));
      if (aU) return {
        settings: aU,
        cached: !1
      };
      const EU = AU.get(UU),
        cU = nU(),
        dU = EU && null !== cU && EU.account === cU && !EU.settings.canManage ? EU.settings : null;
      return {
        settings: dU,
        cached: null !== dU
      }
    }

    function VU(UU) {
      const [pU] = (0, EU.useState)((() => vU(UU))), [aU] = (0, EU.useState)((() => KU(UU, pU))), [XU, dU] = (0, EU.useState)(aU.settings), [sU, DU] = (0, EU.useState)(null === aU.settings || aU.cached), [MU, VU] = (0, EU.useState)(!0), bU = (0, EU.useRef)(XU);
      bU.current = XU;
      const CU = (0, EU.useRef)(aU.cached),
        rU = (0, EU.useRef)(0),
        TU = (0, EU.useRef)(0),
        fU = (0, EU.useRef)(!1),
        WU = (0, EU.useRef)(!0),
        qU = (0, EU.useCallback)(((pU, aU) => {
          CU.current = !1, null !== aU && aU === nU() && AU.set(UU, {
            account: aU,
            settings: pU
          })
        }), [UU]),
        lU = (0, EU.useCallback)((async pU => {
          const aU = ++rU.current,
            EU = nU(),
            XU = await (null !== pU && void 0 !== pU ? pU : cU.d.getSocialSettings(UU));
          WU.current && aU === rU.current && (VU(!1), DU(!1), "error" in XU ? CU.current && (CU.current = !1, AU.delete(UU), bU.current = null, dU(null)) : (qU(XU.settings, EU), dU(XU.settings)))
        }), [UU, qU]),
        RU = (0, EU.useCallback)((() => {
          VU(!0), lU()
        }), [lU]),
        FU = (0, EU.useCallback)((() => {
          TU.current > 0 ? fU.current = !0 : lU()
        }), [lU]);
      (0, EU.useEffect)((() => (WU.current = !0, hU.delete(UU), VU(!0), lU(null === pU || void 0 === pU ? void 0 : pU.response), () => {
        WU.current = !1
      })), [lU, UU, pU]);
      const PU = UU => {
        rU.current++, CU.current = !1, VU(!1), DU(!1), bU.current = UU, dU(UU)
      };
      return {
        settings: XU,
        unconfirmed: sU,
        loading: MU,
        retry: RU,
        refresh: FU,
        change: async function(pU, aU) {
          let {
            quiet: EU = !1,
            onAnswer: XU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const dU = bU.current;
          if (null === dU) return !1;
          const sU = nU();
          PU(aU(dU)), TU.current > 0 && (fU.current = !0), TU.current++;
          const hU = await cU.d.setSocialSettings(UU, pU);
          TU.current--;
          const DU = !("error" in hU);
          if (!WU.current) return DU;
          if (null === XU || void 0 === XU || XU(hU), EU);
          else if ("error" in hU) HU.k.showMessage({
            translationKey: hU.error
          });
          else
            for (const UU of hU.notFound) HU.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: UU
              }
            });
          if (TU.current > 0) return DU;
          const vU = fU.current;
          return fU.current = !1, !vU && "settings" in hU ? (qU(hU.settings, sU), PU(hU.settings)) : (vU || PU(dU), lU()), DU
        }
      }
    }
  },
  43435: (UU, pU, aU) => {
    function EU(UU, pU) {
      const aU = pU.toLowerCase();
      for (const EU of UU)
        if (EU.toLowerCase() === aU) return !0;
      return !1
    }

    function cU(UU, pU, aU) {
      const cU = [],
        XU = [],
        dU = [];
      for (const HU of UU) !HU.isError && HU.name && ("inGame" === HU.location.status && HU.location.inLobbyName === pU || EU(aU, HU.name) ? XU.push({
        friend: HU,
        place: "here"
      }) : "offline" === HU.location.status ? dU.push({
        friend: HU,
        place: "offline"
      }) : cU.push({
        friend: HU,
        place: "online"
      }));
      return [...cU, ...XU, ...dU]
    }

    function XU(UU, pU, aU) {
      const cU = [],
        XU = UU.flatMap((UU => "here" === UU.place ? [UU.friend.name] : []));
      for (const dU of [...XU, ...pU]) EU(cU, dU) || EU(aU, dU) || cU.push(dU);
      return cU
    }

    function dU(UU, pU) {
      return null === UU || void 0 === UU || !UU.canManage || EU(UU.whitelist, pU) ? "none" : "whitelist" === UU.visibility ? "required" : "quiet"
    }

    function HU(UU) {
      if (null === UU) return !0;
      const {
        visibility: pU
      } = UU;
      return "public" === pU || "unlisted" === pU || "whitelist" === pU && UU.canManage
    }

    function sU(UU, pU, aU) {
      if (aU) {
        const aU = pU.filter((pU => !EU(UU.whitelist, pU)));
        return {
          ...UU,
          whitelist: [...UU.whitelist, ...aU]
        }
      }
      return {
        ...UU,
        whitelist: UU.whitelist.filter((UU => !EU(pU, UU)))
      }
    }

    function hU(UU, pU) {
      const aU = [];
      for (let EU = 0; EU < UU.length; EU += pU) aU.push(UU.slice(EU, EU + pU));
      return aU
    }
    aU.d(pU, {
      d: () => HU,
      f: () => XU,
      j: () => cU,
      l: () => EU,
      o: () => hU,
      p: () => dU,
      t: () => sU
    })
  },
  43700: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU
    });
    var EU = aU(76),
      cU = aU(5093);

    function XU() {
      const UU = (0, cU.h)("lobbyLeaderboardInfo");
      return (0, EU.useMemo)((() => dU(UU)), [UU])
    }

    function dU(UU) {
      if (null === UU) return null;
      const pU = Object.entries(UU),
        aU = pU.filter((UU => {
          let [, pU] = UU;
          return void 0 !== pU
        }));
      if (aU.length === pU.length) return UU;
      const EU = Object.fromEntries(aU),
        cU = Object.keys(UU).filter((UU => !Object.hasOwn(EU, UU)));
      return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${cU.join(", ")}`), EU
    }
  },
  8806: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      D: () => XU,
      F: () => HU,
      G: () => hU,
      e: () => dU,
      h: () => cU,
      i: () => vU,
      m: () => AU,
      p: () => VU,
      t: () => sU,
      w: () => EU,
      x: () => nU,
      z: () => MU
    });
    const EU = ["public", "unlisted", "private"],
      cU = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      XU = 20,
      dU = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      HU = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      sU = ["default", "customSchematic"],
      hU = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      DU = ["survival", "peaceful", "creative"],
      vU = ["default", "flat", "twoDimensions", "skyGrid"],
      AU = ["dayNight", "fallDamage", "survivalGuns"],
      nU = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function MU(UU) {
      return DU.includes(UU)
    }

    function KU(UU) {
      return vU.includes(UU)
    }
    const VU = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);