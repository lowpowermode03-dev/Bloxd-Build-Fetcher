export const id = 325;
export const ids = [325];
export const modules = {
  44513: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      LobbyManageView: () => dL
    });
    var AI = eI(73),
      XI = eI(1887),
      aI = eI(42712),
      KI = eI(4146),
      SI = eI(4150),
      fI = eI(42553),
      GI = eI(1309),
      uI = eI.n(GI),
      yI = eI(1438),
      TI = eI(39236),
      HI = eI(1771),
      vI = eI(1864),
      cI = eI(1119);
    var JI = eI(2593),
      BI = eI(5416),
      hI = eI(1853),
      pI = eI(42190),
      zI = eI(5274),
      dI = eI(5423),
      CI = eI(2584),
      wI = eI(42452),
      mI = eI(2102),
      UI = eI(5136),
      sI = eI(42708),
      WI = eI(2492),
      FI = eI(2203),
      lI = eI(1336);

    function nI(II) {
      let {
        status: LI
      } = II;
      return (0, lI.jsx)("span", {
        className: uI()("LobbyManageStatus", {
          LobbyManageStatusRefused: !LI.ok
        }),
        children: (0, lI.jsx)(WI.b, {
          text: LI.text
        })
      })
    }

    function DI(II) {
      let {
        names: LI,
        cap: eI,
        filterFrom: XI,
        moreLabel: aI,
        reveal: KI = null,
        renderRow: SI
      } = II;
      const {
        t: fI
      } = (0, yI.C)(), [GI, uI] = (0, AI.useState)(!1), [TI, vI] = (0, AI.useState)(""), cI = GI || null !== KI && LI.indexOf(KI) >= eI, JI = (cI || LI.length <= eI) && null !== XI && LI.length > XI, hI = TI.trim().toLowerCase();
      let pI = cI ? LI : LI.slice(0, eI);
      return JI && "" !== hI && (pI = pI.filter((II => II.toLowerCase().includes(hI)))), (0, lI.jsxs)(lI.Fragment, {
        children: [JI && (0, lI.jsx)(FI.c, {
          className: "LobbyManageFilter",
          placeholderText: fI("lobbyManage:findName"),
          ariaLabel: fI("lobbyManage:findName"),
          onValueChange: II => {
            vI(II)
          }
        }), pI.length > 0 && (0, lI.jsx)("div", {
          className: "PlayerRows",
          children: pI.map(((II, LI) => SI(II, pI.length - LI)))
        }), !cI && LI.length > eI && (0, lI.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, lI.jsx)(BI.e, {
            label: (0, lI.jsxs)(lI.Fragment, {
              children: [aI, " ", (0, lI.jsx)(HI.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              uI(!0)
            }
          })
        })]
      })
    }

    function OI(II) {
      let {
        value: LI,
        placeholder: eI,
        ariaLabel: XI,
        maxLength: aI,
        wide: KI = !1,
        onSave: SI
      } = II;
      const fI = (0, AI.useRef)(null),
        [GI, yI] = (0, AI.useState)(0),
        TI = (0, AI.useRef)(!0),
        HI = (0, AI.useRef)(null),
        vI = (0, AI.useRef)({
          value: LI,
          onSave: SI
        });
      vI.current = {
        value: LI,
        onSave: SI
      };
      const cI = () => {
        const II = HI.current;
        HI.current = null, null !== II && II !== vI.current.value && vI.current.onSave(II).then((() => {
          TI.current && yI((II => II + 1))
        }))
      };
      return (0, AI.useEffect)((() => {
        null === HI.current && fI.current && (fI.current.value = LI)
      }), [LI, GI]), (0, AI.useEffect)((() => () => {
        TI.current = !1, cI()
      }), []), (0, lI.jsx)("div", {
        className: uI()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: KI
        }),
        onBlur: cI,
        children: (0, lI.jsx)(FI.c, {
          domRef: fI,
          defaultValue: LI,
          placeholderText: eI,
          ariaLabel: XI,
          maxLength: aI,
          onValueChange: II => {
            HI.current = II
          },
          onEnter: cI
        })
      })
    }
    const MI = ["mod", "coOwner"],
      NI = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function ZI(II) {
      var LI, eI, aI, KI;
      let {
        name: SI,
        place: GI,
        openedIn: uI,
        isYou: TI,
        manage: vI,
        hiddenNames: cI,
        zIndex: JI
      } = II;
      const {
        t: BI,
        selectedLanguage: WI
      } = (0, yI.C)(), [FI, DI] = (0, AI.useState)(null), {
        state: OI
      } = vI, ZI = `player:${SI}`, jI = (0, pI.i)(GI, null !== OI.gamemodes), QI = vI.statusOf(ZI), iI = vI.isPending(ZI), VI = (0, fI.f)(), EI = Date.now(), xI = II => {
        var LI, eI;
        return null !== (LI = null === (eI = (II => OI.roles.find((LI => LI.role === II)))(II)) || void 0 === eI ? void 0 : eI.label) && void 0 !== LI ? LI : II
      }, YI = II => {
        const LI = NI[II];
        return void 0 === LI ? void 0 : BI(LI)
      }, rI = "here" === GI.section || "away" === GI.section ? GI.player : null, RI = null !== (LI = VI.get("role")) && void 0 !== LI ? LI : null === rI || void 0 === rI ? void 0 : rI.role, qI = "here" === GI.section ? GI.player.id : null, tI = (0, CI.d)(SI), gI = null === qI ? null !== (eI = (0, dI.e)(SI)) && void 0 !== eI ? eI : (0, wI.l)(SI, null) : (0, dI.l)(qI, SI).playerSocialPreview, PI = function() {
        vI.send(...arguments)
      }, bI = (II, LI) => {
        VI.hold("role", II, vI.send({
          type: "setRole",
          name: SI,
          role: II
        }, ZI, LI))
      };
      let kI = null;
      if ("ban" === (null === FI || void 0 === FI ? void 0 : FI.kind)) kI = BI("lobbyManageEntry:banConfirm", {
        playerName: SI
      });
      else if ("role" === (null === FI || void 0 === FI ? void 0 : FI.kind)) {
        var oI;
        kI = `${BI("lobbyManage:roleConfirm",{playerName:SI,role:xI(FI.role)})} ${null!==(oI=YI(FI.role))&&void 0!==oI?oI:""}`
      } else if (QI) kI = (0, lI.jsx)(nI, {
        status: QI
      });
      else if (TI) kI = BI("lobbyManage:you");
      else if ("here" === GI.section) "none" === GI.player.role && EI - GI.player.at < 6e5 && (kI = (0, sI.c)(BI, WI.code, "lobbyManage:joinedAgo", GI.player.at, EI));
      else if ("away" === GI.section) {
        if (GI.player.at > 0) {
          const II = "kicked" === GI.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          kI = (0, sI.c)(BI, WI.code, II, GI.player.at, EI)
        }
      } else "banned" === GI.section ? null !== GI.bannedAt && (kI = (0, sI.c)(BI, WI.code, "lobbyManage:bannedAgo", GI.bannedAt, EI)) : "banned" === uI && (kI = BI("lobbyManageEntry:unbanned"));
      return (0, lI.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": SI,
        children: (0, lI.jsxs)(zI.c, {
          playerSocialPreview: gI,
          isFriend: tI,
          onFriendRemoved: II => {
            mI.d.removeFriendFromState(II)
          },
          status: kI,
          opensProfileCard: !TI && (0, dI.n)(!0, SI, cI),
          zIndex: JI,
          children: [null !== FI && (0, lI.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === FI.kind && (0, lI.jsxs)(hI.N, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                DI(null), PI({
                  type: "ban",
                  name: SI
                }, ZI)
              },
              children: [(0, lI.jsx)(HI.d, {
                name: "gavel"
              }), (0, lI.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: BI("lobbyManageEntry:ban")
              })]
            }), "role" === FI.kind && (0, lI.jsx)(hI.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: FI.role
              },
              onClick: () => {
                DI(null), bI(FI.role)
              },
              children: BI("lobbyManage:makeRole", {
                role: xI(FI.role)
              })
            }), (0, lI.jsx)(hI.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                DI(null)
              },
              children: BI("general:cancel")
            })]
          }), null === FI && (0, lI.jsxs)(lI.Fragment, {
            children: [(0, lI.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [jI.gamemode && null !== rI && (0, lI.jsx)(UI.c, {
                options: (null !== (aI = OI.gamemodes) && void 0 !== aI ? aI : []).map((II => ({
                  value: II.value,
                  label: (0, sI.b)(BI, II.label, cI)
                }))),
                value: null !== (KI = VI.get("gamemode")) && void 0 !== KI ? KI : rI.gamemode,
                disabled: iI,
                revealOnOpen: !0,
                onChange: II => {
                  (0, XI.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: II.value
                  }), VI.hold("gamemode", II.value, vI.send({
                    type: "setGamemode",
                    name: SI,
                    gamemode: II.value
                  }, ZI))
                }
              }), jI.roles.length > 0 && null !== rI && (0, lI.jsx)(UI.c, {
                options: [...OI.roles].reverse().filter((II => jI.roles.includes(II.role))).map((II => ({
                  value: II.role,
                  label: II.label
                }))),
                value: "none" === RI ? void 0 : RI,
                placeholder: BI("lobbyManageEntry:giveRole"),
                disabled: iI,
                revealOnOpen: !0,
                onChange: II => {
                  var LI;
                  (LI = II.value) !== (null === rI || void 0 === rI ? void 0 : rI.role) && (MI.includes(LI) ? DI({
                    kind: "role",
                    role: LI
                  }) : ((0, XI.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: LI
                  }), bI(LI, YI(LI))))
                }
              }), null !== jI.fixedRole && (0, lI.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: xI(jI.fixedRole)
              })]
            }), (0, lI.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [jI.kick && (0, lI.jsxs)(hI.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${BI("lobbyManageEntry:kick")} ${SI}`,
                disabled: iI,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  PI({
                    type: "kick",
                    name: SI
                  }, ZI)
                },
                children: [(0, lI.jsx)(HI.d, {
                  name: "person-falling-burst"
                }), (0, lI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: BI("lobbyManageEntry:kick")
                })]
              }), jI.ban && (0, lI.jsxs)(hI.P, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${BI("lobbyManageEntry:ban")} ${SI}`,
                disabled: iI,
                padDestructive: !0,
                onClick: () => {
                  DI({
                    kind: "ban"
                  })
                },
                children: [(0, lI.jsx)(HI.d, {
                  name: "gavel"
                }), (0, lI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: BI("lobbyManageEntry:ban")
                })]
              }), jI.unban && (0, lI.jsxs)(hI.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${BI("lobbyManageEntry:unban")} ${SI}`,
                disabled: iI,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  PI({
                    type: "unban",
                    name: SI
                  }, ZI)
                },
                children: [(0, lI.jsx)(HI.d, {
                  name: "user-unlock"
                }), (0, lI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: BI("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var jI = eI(5525);

    function QI(II) {
      var LI, eI, XI, aI;
      let {
        manage: KI,
        focusRequest: SI,
        onFocused: fI
      } = II;
      const {
        t: GI
      } = (0, yI.C)(), uI = (0, JI.m)("players"), TI = (0, JI.m)("hiddenPlayerNames"), vI = (0, AI.useRef)(null), {
        state: cI
      } = KI, zI = null === uI.localId ? null : null !== (LI = null === (eI = uI.byId[uI.localId]) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : null, [dI] = (0, AI.useState)((() => (0, pI.v)(cI, zI))), CI = (0, pI.o)(dI, cI, zI), [wI, mI] = (0, AI.useState)(!1), UI = (0, pI.g)(cI, zI), sI = KI.statusOf("kickAll");
      (0, AI.useEffect)((() => {
        var II, LI;
        if (null === SI) return;
        const eI = null === (II = vI.current) || void 0 === II ? void 0 : II.querySelector(`[data-lobby-manage-row="${CSS.escape(SI.name)}"]`);
        null === eI || void 0 === eI || eI.scrollIntoView({
          block: "center"
        }), null === eI || void 0 === eI || null === (LI = eI.querySelector(".ProfilePreview")) || void 0 === LI || LI.focus({
          preventScroll: !0
        }), fI(SI.seq)
      }), [null === SI || void 0 === SI ? void 0 : SI.seq]);
      const WI = II => (LI, eI) => (0, lI.jsx)(ZI, {
        name: LI,
        place: (0, pI.c)(cI, LI),
        openedIn: II,
        isYou: LI === zI,
        manage: KI,
        hiddenNames: TI,
        zIndex: eI
      }, LI);
      return (0, lI.jsxs)("div", {
        ref: vI,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [CI.here.length > 0 && (0, lI.jsxs)(jI.e, {
          className: "LobbyManageBox",
          children: [(0, lI.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, lI.jsx)(BI.e, {
              label: GI("lobbyManage:here"),
              meta: cI.here.length
            }), UI >= pI.s && !wI && (0, lI.jsxs)(hI.P, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: KI.isPending("kickAll"),
              onClick: () => {
                mI(!0)
              },
              children: [(0, lI.jsx)(HI.d, {
                name: "person-falling-burst"
              }), " ", GI("lobbyManage:kickAll")]
            })]
          }), wI && UI >= pI.s && (0, lI.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, lI.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: GI("lobbyManage:kickAllConfirm", {
                count: UI
              })
            }), (0, lI.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, lI.jsx)(hI.N, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  mI(!1), KI.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: GI("lobbyManage:kickAll")
              }), (0, lI.jsx)(hI.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  mI(!1)
                },
                children: GI("general:cancel")
              })]
            })]
          }), sI && (0, lI.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, lI.jsx)(nI, {
              status: sI
            })
          }), (0, lI.jsx)(DI, {
            names: CI.here,
            cap: CI.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: WI("here")
          })]
        }), CI.away.length > 0 && (0, lI.jsxs)(jI.e, {
          className: "LobbyManageBox",
          children: [(0, lI.jsx)(BI.e, {
            label: GI("lobbyManage:notHere"),
            meta: CI.away.length
          }), (0, lI.jsx)(DI, {
            names: CI.away,
            cap: 5,
            filterFrom: null,
            moreLabel: GI("lobbyManage:allCount", {
              count: CI.away.length
            }),
            reveal: null !== (XI = null === SI || void 0 === SI ? void 0 : SI.name) && void 0 !== XI ? XI : null,
            renderRow: WI("away")
          })]
        }), CI.banned.length > 0 && (0, lI.jsxs)(jI.e, {
          className: "LobbyManageBox",
          children: [(0, lI.jsx)(BI.e, {
            label: GI("lobbyManage:banned"),
            meta: CI.banned.length
          }), (0, lI.jsx)(DI, {
            names: CI.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: GI("lobbyManage:allCount", {
              count: CI.banned.length
            }),
            reveal: null !== (aI = null === SI || void 0 === SI ? void 0 : SI.name) && void 0 !== aI ? aI : null,
            renderRow: WI("banned")
          })]
        })]
      })
    }
    var iI = eI(6925),
      VI = eI(42428),
      EI = eI(42445),
      xI = eI(42443),
      YI = eI(42437),
      rI = eI(3006),
      RI = eI(42461),
      qI = eI(42467);

    function tI(II) {
      const LI = new Set;
      for (const eI of II) LI.add(eI.toLowerCase());
      return LI
    }

    function gI(II) {
      var LI, eI;
      let {
        state: XI,
        lobbyName: aI,
        listed: KI,
        isListed: SI,
        eC: fI,
        fn: GI,
        statusOf: uI
      } = II;
      const {
        t: TI,
        selectedLanguage: HI
      } = (0, yI.C)(), vI = (0, mI.i)(), cI = (0, JI.m)("players"), hI = null === cI.localId ? null : null !== (LI = null === (eI = cI.byId[cI.localId]) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : null, pI = (0, AI.useMemo)((() => (0, YI.h)(vI.friends, aI, XI.here.map((II => II.name)))), [vI.friends, aI, XI.here]), zI = new Map(pI.map((II => [II.friend.name.toLowerCase(), II]))), CI = function(II) {
        let {
          refused: LI,
          listed: eI,
          here: AI,
          friends: XI,
          excluded: aI
        } = II;
        const KI = tI(aI),
          SI = II => II.filter((II => {
            const LI = II.toLowerCase();
            return !KI.has(LI) && (KI.add(LI), !0)
          }));
        return {
          added: [],
          refused: SI(LI),
          listed: SI(eI),
          suggested: SI([...AI, ...XI])
        }
      }({
        refused: XI.refused.map((II => II.name)),
        listed: KI,
        here: XI.here.map((II => II.name)),
        friends: pI.flatMap((II => "here" === II.place ? [] : [II.friend.name])),
        excluded: [...null === hI ? [] : [hI], ...[...XI.here, ...XI.away].flatMap((II => "none" === II.role || (0, YI.l)(KI, II.name) ? [] : [II.name]))]
      }), [UI] = (0, AI.useState)(CI), [WI, FI] = (0, AI.useState)([]), OI = function(II, LI, eI) {
        const AI = tI(eI),
          XI = tI([...eI, ...II.refused, ...II.listed, ...II.suggested]),
          aI = eI => [...II[eI].filter((II => !AI.has(II.toLowerCase()))), ...LI[eI].filter((II => {
            const LI = II.toLowerCase();
            return !XI.has(LI) && (XI.add(LI), !0)
          }))];
        return {
          added: [...eI],
          refused: aI("refused"),
          listed: aI("listed"),
          suggested: aI("suggested")
        }
      }(UI, CI, WI), MI = (II, LI) => {
        var eI, AI;
        const aI = II.toLowerCase(),
          KI = zI.get(aI),
          GI = XI.here.find((II => II.name.toLowerCase() === aI)),
          yI = XI.refused.find((II => II.name.toLowerCase() === aI)),
          vI = null !== (eI = null === uI || void 0 === uI ? void 0 : uI(II)) && void 0 !== eI ? eI : null;
        let cI = null;
        vI ? cI = (0, lI.jsx)(nI, {
          status: vI
        }) : yI ? cI = (0, sI.c)(TI, HI.code, "lobbyManage:triedToJoinAgo", yI.at, Date.now()) : KI && GI ? cI = TI("lobbyManage:friendHere") : KI ? cI = "online" === KI.place ? TI("lobbyManage:friendOnline") : TI("lobbyManage:friend") : GI && (cI = TI("lobbyManage:hereStatus"));
        let JI = null !== (AI = null === KI || void 0 === KI ? void 0 : KI.friend) && void 0 !== AI ? AI : (0, wI.l)(II, null);
        return !KI && null !== GI && void 0 !== GI && GI.id && (JI = (0, dI.l)(GI.id, GI.name).playerSocialPreview), (0, lI.jsx)(RI.c, {
          playerSocialPreview: JI,
          isFriend: void 0 !== KI,
          hideFriendBadge: !0,
          status: cI,
          zIndex: LI,
          gy: {
            on: SI(II),
            onChange: LI => {
              fI(II, LI)
            }
          }
        }, aI)
      }, NI = [...OI.added, ...OI.refused];
      return (0, lI.jsxs)(jI.e, {
        className: "LobbyManageBox",
        children: [(0, lI.jsx)(BI.e, {
          label: TI("worldSocial:whitelist"),
          meta: KI.length
        }), (0, lI.jsx)(qI.d, {
          label: TI("lobbyManage:add"),
          icon: "user-check",
          placeholder: TI("socialBar:enterPlayerName"),
          onSubmit: async II => {
            const LI = await GI(II);
            return LI.ok && FI((LI => [II, ...LI])), LI
          }
        }), NI.length > 0 && (0, lI.jsx)("div", {
          className: "PlayerRows",
          children: NI.map(((II, LI) => MI(II, NI.length - LI)))
        }), (0, lI.jsx)(DI, {
          names: OI.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: TI("lobbyManage:allOnWhitelist", {
            count: OI.listed.length
          }),
          renderRow: MI
        }), (0, lI.jsx)(DI, {
          names: OI.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: TI("lobbyManage:allCount", {
            count: OI.suggested.length
          }),
          renderRow: MI
        })]
      })
    }

    function PI(II) {
      let {
        manage: LI,
        listing: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)(), aI = (II, eI) => ((0, XI.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: II
      }), LI.send({
        type: "setListing",
        field: II,
        value: eI
      }, `listing:${II}`)), KI = II => {
        const eI = LI.statusOf(`listing:${II}`);
        return eI && !eI.ok && (0, lI.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, lI.jsx)(nI, {
            status: eI
          })
        })
      };
      return (0, lI.jsxs)(jI.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, lI.jsx)(BI.e, {
          label: AI("lobbyManage:inWorldsList")
        }), (0, lI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, lI.jsx)("div", {
            className: "SliderText",
            children: AI("lobbyManage:description")
          }), (0, lI.jsx)(OI, {
            value: eI.description,
            ariaLabel: AI("lobbyManage:description"),
            wide: !0,
            onSave: II => aI("description", II)
          })]
        }), KI("description"), (0, lI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, lI.jsx)("div", {
            className: "SliderText",
            children: AI("lobbyManage:emojis")
          }), (0, lI.jsx)(OI, {
            value: eI.emojis,
            ariaLabel: AI("lobbyManage:emojis"),
            onSave: II => aI("emojis", II)
          })]
        }), KI("emojis"), (0, lI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, lI.jsx)("div", {
            className: "SliderText",
            children: AI("lobbyManage:colour")
          }), (0, lI.jsx)(bI, {
            value: eI.colour,
            ariaLabel: AI("lobbyManage:colour"),
            onSave: II => {
              aI("colour", II)
            }
          })]
        }), KI("colour")]
      })
    }

    function bI(II) {
      let {
        value: LI,
        ariaLabel: eI,
        onSave: XI
      } = II;
      const aI = (0, AI.useRef)(null),
        KI = (0, AI.useRef)({
          value: LI,
          onSave: XI
        });
      KI.current = {
        value: LI,
        onSave: XI
      };
      const SI = (0, AI.useRef)(null),
        fI = (0, AI.useRef)(!1),
        GI = II => {
          fI.current && II.value !== KI.current.value && II.value !== SI.current && (SI.current = II.value, KI.current.onSave(II.value))
        };
      return (0, AI.useEffect)((() => {
        aI.current && document.activeElement !== aI.current && (aI.current.value = LI)
      }), [LI]), (0, AI.useEffect)((() => {
        const II = aI.current,
          LI = () => {
            GI(II)
          };
        return II.addEventListener("change", LI), () => {
          II.removeEventListener("change", LI), GI(II)
        }
      }), []), (0, lI.jsx)("input", {
        ref: aI,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: LI,
        "aria-label": eI,
        onInput: () => {
          fI.current = !0
        },
        onBlur: II => {
          GI(II.currentTarget)
        }
      })
    }

    function kI(II) {
      let {
        manage: LI
      } = II;
      const {
        lobbyName: eI,
        shownLobbyName: AI
      } = (0, JI.m)("connectedGame");
      return LI.state.you.canSetVisibility && null !== eI ? (0, lI.jsx)(IL, {
        manage: LI,
        lobbyName: eI,
        worldCode: null !== AI && void 0 !== AI ? AI : eI
      }, eI) : (0, lI.jsx)(LL, {
        manage: LI,
        lobbyName: null !== eI && void 0 !== eI ? eI : ""
      })
    }

    function oI(II) {
      return II.map((II => II.toLowerCase())).sort().join(",")
    }

    function IL(II) {
      var LI;
      let {
        manage: eI,
        lobbyName: aI,
        worldCode: KI
      } = II;
      const {
        t: SI
      } = (0, yI.C)(), {
        settings: fI,
        loading: GI,
        change: uI,
        retry: TI,
        refresh: HI
      } = (0, VI.g)(aI), cI = (0, mI.i)(), {
        state: JI
      } = eI, pI = (0, AI.useRef)(fI);
      pI.current = fI;
      const zI = oI(null !== (LI = JI.whitelist) && void 0 !== LI ? LI : []),
        dI = null !== JI.whitelist;
      (0, AI.useEffect)((() => {
        const II = pI.current;
        null !== II && (II.visibility !== JI.visibility || dI && oI(II.whitelist) !== zI) && HI()
      }), [JI.visibility, zI, dI, HI]);
      const CI = async (II, LI) => {
        let eI = null;
        return await uI(II, LI, {
          quiet: !0,
          onAnswer: II => {
            eI = II
          }
        }), eI
      }, wI = (II, LI) => {
        null !== LI && "error" in LI && eI.showStatus(II, {
          ok: !1,
          text: [SI(LI.error)]
        })
      }, UI = async II => {
        if (null === fI || II === fI.visibility) return;
        (0, XI.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: II
        });
        const LI = "whitelist" === II ? (0, YI.g)((0, YI.h)(cI.friends, aI, JI.here.map((II => II.name))), rI.g.getRecentlyInvited(aI), fI.whitelist) : [],
          eI = await CI({
            setVisibility: II
          }, (LI => ({
            ...LI,
            visibility: II
          })));
        wI("mode", eI), null === eI || "error" in eI || await (async II => {
          for (const LI of (0, YI.n)(II, iI.A))
            if (!await uI({
                whitelistAdd: LI
              }, (II => (0, YI.v)(II, LI, !0)))) return !1;
          return !0
        })(LI)
      }, sI = (0, AI.useMemo)((() => {
        var II;
        if (null === fI) return [];
        const LI = null !== (II = JI.whitelist) && void 0 !== II ? II : [];
        return [...LI.filter((II => (0, YI.l)(fI.whitelist, II))), ...fI.whitelist.filter((II => !(0, YI.l)(LI, II)))]
      }), [fI, JI.whitelist]), WI = eI.statusOf("mode");
      return (0, lI.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, lI.jsxs)(jI.e, {
          className: "LobbyManageBox",
          children: [(0, lI.jsx)(BI.e, {
            label: SI("worldSocial:whoCanJoin")
          }), null === fI && GI && (0, lI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, lI.jsx)(vI.e, {})
          }), null === fI && !GI && (0, lI.jsx)(hI.g, {
            className: "SmallTextLight",
            onClick: TI,
            children: SI("worldSocial:loadFailed")
          }), null !== fI && (0, lI.jsx)(EI.b, {
            visibility: fI.visibility,
            onPick: II => {
              UI(II)
            }
          }), WI && (0, lI.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, lI.jsx)(nI, {
              status: WI
            })
          }), null !== fI && "private" !== fI.visibility && (0, lI.jsx)(xI.c, {
            worldCode: KI,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === fI || void 0 === fI ? void 0 : fI.visibility) && (0, lI.jsx)(gI, {
          state: JI,
          lobbyName: aI,
          listed: sI,
          isListed: II => (0, YI.l)(fI.whitelist, II),
          eC: (II, LI) => {
            (0, XI.reportAnalyticsClick)(LI ? {
              id: "lobby_manage.whitelist_add",
              value: "gy"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), CI(LI ? {
              whitelistAdd: [II]
            } : {
              whitelistRemove: II
            }, (eI => (0, YI.v)(eI, [II], LI))).then((LI => {
              wI(`whitelist:${II.toLowerCase()}`, LI)
            }))
          },
          fn: async II => {
            (0, XI.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const LI = await CI({
              whitelistAdd: [II]
            }, (LI => (0, YI.v)(LI, [II], !0)));
            return null === LI ? {
              ok: !1,
              error: SI("worldSocial:changeFailed")
            } : "error" in LI ? {
              ok: !1,
              error: SI(LI.error)
            } : (0, YI.l)(LI.notFound, II) ? {
              ok: !1,
              error: SI("lobbyManage:noPlayerCalled", {
                playerName: II
              })
            } : {
              ok: !0
            }
          },
          statusOf: II => eI.statusOf(`whitelist:${II.toLowerCase()}`)
        }), "public" === (null === fI || void 0 === fI ? void 0 : fI.visibility) && null !== JI.listing && (0, lI.jsx)(PI, {
          manage: eI,
          listing: JI.listing
        })]
      })
    }

    function LL(II) {
      var LI;
      let {
        manage: eI,
        lobbyName: AI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), {
        state: KI
      } = eI, SI = (0, fI.f)(), GI = null !== (LI = KI.whitelist) && void 0 !== LI ? LI : [];
      return (0, lI.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, lI.jsxs)(jI.e, {
          className: "LobbyManageBox",
          children: [(0, lI.jsx)(BI.e, {
            label: aI("worldSocial:whoCanJoin")
          }), (0, lI.jsx)("div", {
            className: "LobbyManageModeText",
            children: aI(`worldSocial:${KI.visibility}`)
          })]
        }), "whitelist" === KI.visibility && KI.you.canEditWhitelist && (0, lI.jsx)(gI, {
          state: KI,
          lobbyName: AI,
          listed: GI,
          isListed: II => {
            var LI;
            return null !== (LI = SI.get(II.toLowerCase())) && void 0 !== LI ? LI : (0, YI.l)(GI, II)
          },
          eC: (II, LI) => {
            (0, XI.reportAnalyticsClick)(LI ? {
              id: "lobby_manage.whitelist_add",
              value: "gy"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const AI = II.toLowerCase();
            SI.hold(AI, LI, eI.send(LI ? {
              type: "whitelistAdd",
              names: [II]
            } : {
              type: "whitelistRemove",
              name: II
            }, `whitelist:${AI}`))
          },
          fn: async II => {
            (0, XI.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const LI = await eI.send({
              type: "whitelistAdd",
              names: [II]
            }, "whitelist-field");
            return LI.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, lI.jsx)(WI.b, {
                text: LI.message
              })
            }
          },
          statusOf: II => eI.statusOf(`whitelist:${II.toLowerCase()}`)
        }), "public" === KI.visibility && null !== KI.listing && (0, lI.jsx)(PI, {
          manage: eI,
          listing: KI.listing
        })]
      })
    }
    var eL = eI(10176),
      AL = eI(1745);
    const XL = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const aL = (0, AI.memo)((function(II) {
      var LI;
      let {
        rule: eI,
        value: AI,
        status: XI,
        pending: aI,
        hiddenNames: KI,
        pR: SI,
        onAction: fI
      } = II;
      const {
        t: GI
      } = (0, yI.C)(), uI = II => SI(eI, II), TI = (II, LI) => {
        fI(eI, II, LI)
      }, HI = (0, sI.b)(GI, eI.label, KI), vI = eI.info ? (0, sI.b)(GI, eI.info, KI) : void 0, cI = eI.placeholder ? (0, sI.b)(GI, eI.placeholder, KI) : void 0, JI = (null !== (LI = eI.options) && void 0 !== LI ? LI : []).map((II => ({
        value: II.value,
        label: (0, sI.b)(GI, II.label, KI)
      }))), BI = Math.max(0, ...JI.map((II => function(II) {
        let LI = 0;
        for (const eI of II) LI += XL.test(eI) ? 2 : 1;
        return LI
      }(II.label)))), pI = XI && (0, lI.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, lI.jsx)(nI, {
          status: XI
        })
      }), zI = (0, lI.jsxs)("div", {
        className: "SliderText",
        children: [HI, void 0 !== vI && (0, lI.jsx)(AL.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: vI
        })]
      });
      return "toggle" === eI.kind ? (0, lI.jsxs)(lI.Fragment, {
        children: [(0, lI.jsx)(eL.e, {
          label: HI,
          checked: !0 === AI,
          circleInfoText: vI,
          disabled: aI,
          onClick: uI
        }), pI]
      }) : "choice" === eI.kind && JI.length <= 3 ? (0, lI.jsxs)(lI.Fragment, {
        children: [(0, lI.jsx)(eL.g, {
          label: HI,
          options: JI,
          value: String(AI),
          circleInfoText: vI,
          onChange: uI
        }), pI]
      }) : (0, lI.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [zI, "choice" === eI.kind && (0, lI.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": BI
          },
          children: (0, lI.jsx)(UI.c, {
            options: JI,
            value: String(AI),
            disabled: aI,
            revealOnOpen: !0,
            onChange: II => {
              uI(II.value)
            }
          })
        }), ("number" === eI.kind || "text" === eI.kind) && (0, lI.jsx)(OI, {
          value: null === AI ? "" : String(AI),
          placeholder: cI,
          ariaLabel: HI,
          onSave: II => {
            const LI = II.trim(),
              AI = Number(LI);
            return uI("number" === eI.kind && "" !== LI && Number.isFinite(AI) ? AI : LI)
          }
        }), "action" === eI.kind && (0, lI.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [JI.length > 3 && (0, lI.jsx)(UI.c, {
            options: JI,
            value: {
              value: "",
              label: null !== cI && void 0 !== cI ? cI : HI
            },
            disabled: aI,
            revealOnOpen: !0,
            onChange: II => {
              TI(II.value)
            }
          }), JI.length > 0 && JI.length <= 3 && JI.map((II => (0, lI.jsx)(hI.g, {
            className: "SmallTextLight",
            disabled: aI,
            onClick: () => {
              TI(II.value)
            },
            children: II.label
          }, II.value))), 0 === JI.length && (0, lI.jsx)(hI.g, {
            className: "SmallTextLight",
            disabled: aI,
            onClick: () => {
              TI()
            },
            children: null !== cI && void 0 !== cI ? cI : HI
          })]
        }), "names" === eI.kind && (0, lI.jsx)(KL, {
          names: Array.isArray(AI) ? AI : [],
          pending: aI,
          onAction: TI
        }), pI]
      })
    }));

    function KL(II) {
      let {
        names: LI,
        pending: eI,
        onAction: XI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), KI = (0, AI.useRef)(null), [SI, fI] = (0, AI.useState)(""), GI = () => {
        const II = SI.trim();
        "" !== II && (XI(II, "add"), KI.current && (KI.current.value = ""), fI(""))
      };
      return (0, lI.jsxs)("div", {
        className: "LobbyManageNames",
        children: [LI.map((II => (0, lI.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, lI.jsx)("span", {
            className: "LobbyManageNameText",
            children: II
          }), (0, lI.jsx)(hI.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: aI("lobbyManage:removeName", {
              name: II
            }),
            disabled: eI,
            onClick: () => {
              XI(II, "remove")
            },
            children: (0, lI.jsx)(HI.d, {
              name: "xmark"
            })
          })]
        }, II))), (0, lI.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, lI.jsx)(FI.c, {
            domRef: KI,
            placeholderText: aI("lobbyManage:namePlaceholder"),
            ariaLabel: aI("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: II => {
              fI(II)
            },
            onEnter: GI
          }), (0, lI.jsx)(hI.g, {
            className: "SmallTextLight",
            disabled: eI || "" === SI.trim(),
            onClick: GI,
            children: aI("lobbyManage:addHere")
          })]
        })]
      })
    }
    const SL = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function fL(II, LI) {
      return SL.map((eI => {
        let {
          group: AI,
          title: XI
        } = eI;
        const aI = II.filter((II => II.group === AI && void 0 === II.parent)).map((eI => {
          const AI = !0 === LI(eI) ? II.filter((II => II.parent === eI.key)) : [];
          return {
            rule: eI,
            children: AI
          }
        }));
        return {
          group: AI,
          title: XI,
          items: aI
        }
      }))
    }

    function GL(II) {
      return II.flatMap((II => {
        let {
          items: LI
        } = II;
        return LI.flatMap((II => {
          let {
            rule: LI,
            children: eI
          } = II;
          return [LI, ...eI]
        }))
      }))
    }

    function uL(II) {
      let {
        manage: LI,
        rowsShown: eI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), KI = (0, JI.m)("hiddenPlayerNames"), {
        rules: SI
      } = LI.state, GI = (0, fI.f)(), uI = II => {
        const LI = GI.get(II.key);
        return void 0 === LI ? II.value : LI
      }, TI = fL(SI, uI), [HI] = (0, AI.useState)((() => GL(TI).map((II => II.key)))), vI = eI === 1 / 0 ? null : new Set(HI.slice(0, eI)), cI = II => null === vI || vI.has(II.key), {
        hold: hI
      } = GI, pI = (0, AI.useCallback)(((II, eI) => {
        (0, XI.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: II.key
        });
        const AI = LI.send({
          type: "setRule",
          key: II.key,
          value: eI
        }, `rule:${II.key}`);
        return hI(II.key, eI, AI), AI
      }), [LI, hI]), zI = (0, AI.useCallback)(((II, eI, AI) => {
        (0, XI.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: II.key
        }), LI.send({
          type: "ruleAction",
          key: II.key,
          ...void 0 === eI ? {} : {
            arg: eI
          },
          ...void 0 === AI ? {} : {
            op: AI
          }
        }, `rule:${II.key}`, void 0 === AI ? aI("lobbyManage:setJustNow") : void 0)
      }), [LI, aI]), dI = II => {
        const eI = `rule:${II.key}`;
        return (0, lI.jsx)(aL, {
          rule: II,
          value: uI(II),
          status: LI.statusOf(eI),
          pending: LI.isPending(eI),
          hiddenNames: KI,
          pR: pI,
          onAction: zI
        }, II.key)
      };
      return (0, lI.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: TI.map((II => {
          let {
            group: LI,
            title: eI,
            items: XI
          } = II;
          const KI = XI.filter((II => {
            let {
              rule: LI
            } = II;
            return cI(LI)
          }));
          return 0 === KI.length ? null : (0, lI.jsxs)(AI.Fragment, {
            children: [(0, lI.jsx)(BI.e, {
              label: aI(eI)
            }), KI.map((II => {
              let {
                rule: LI,
                children: eI
              } = II;
              return 0 === eI.length ? dI(LI) : (0, lI.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [dI(LI), eI.filter(cI).map(dI)]
              }, LI.key)
            }))]
          }, LI)
        }))
      })
    }
    var yL = eI(39005),
      TL = eI(39001);

    function HL(II) {
      let {
        sectionRef: LI,
        held: eI,
        heading: AI,
        children: XI
      } = II;
      return (0, lI.jsxs)("section", {
        ref: LI,
        className: "ScrollSection",
        "data-pad-initial-area": eI || void 0,
        children: [AI && (0, lI.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": eI || void 0,
          "data-pad-unavailable": eI || void 0,
          children: (0, lI.jsx)(BI.e, {
            label: AI
          })
        }), XI]
      })
    }
    var vL = eI(44467);
    const cL = {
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
      JL = 5,
      BL = (0, AI.memo)((function(II) {
        let {
          page: LI,
          manage: eI,
          leaderboard: XI,
          focusRequest: aI,
          onFocused: KI,
          ruleRowsShown: SI
        } = II;
        return "leaderboard" === LI ? (0, lI.jsx)(AI.Suspense, {
          fallback: (0, lI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, lI.jsx)(vI.e, {})
          }),
          children: XI
        }) : "joining" === LI ? (0, lI.jsx)(kI, {
          manage: eI
        }) : "rules" === LI ? (0, lI.jsx)(uL, {
          manage: eI,
          rowsShown: SI
        }) : (0, lI.jsx)(QI, {
          manage: eI,
          focusRequest: aI,
          onFocused: KI
        })
      }));

    function hL(II) {
      let {
        page: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)(), AI = cL[LI];
      return (0, lI.jsxs)(lI.Fragment, {
        children: [(0, lI.jsx)(HI.d, {
          name: AI.icon
        }), " ", eI(AI.title)]
      })
    }

    function pL(II) {
      var LI;
      const {
        t: eI
      } = (0, yI.C)(), {
        pages: aI,
        landing: KI
      } = II, SI = (0, AI.useRef)(null), fI = (0, AI.useRef)(null), GI = (0, AI.useRef)(null), [HI] = (0, AI.useState)(null !== (LI = null === KI || void 0 === KI ? void 0 : KI.page) && void 0 !== LI ? LI : null), vI = null !== HI && aI.includes(HI) ? [HI, ...aI.filter((II => II !== HI))] : aI, [JI] = (0, AI.useState)((() => {
        const LI = GL(fL(II.manage.state.rules, (II => II.value)));
        return Math.max(1, Math.ceil(LI.length / JL))
      })), BI = vI.flatMap((II => "rules" === II ? Array(JI).fill(II) : [II])), hI = function(II, LI) {
        const [eI, XI] = (0, AI.useState)(II), aI = eI >= LI;
        return aI && eI !== 1 / 0 && XI(1 / 0), (0, AI.useLayoutEffect)((() => {
          if (aI) return;
          let II = !0;
          return (0, cI.h)().then((() => {
            II && XI((II => II + 1))
          })), () => {
            II = !1
          }
        }), [eI, aI]), aI ? 1 / 0 : eI
      }(1, BI.length), pI = BI.slice(0, hI), zI = new Set(pI), dI = hI < BI.length, CI = dI ? pI.filter((II => "rules" === II)).length * JL : 1 / 0, wI = (0, AI.useRef)(II.focusRequest);
      wI.current = II.focusRequest;
      const mI = (0, vL.e)({
          pages: aI,
          bodyRef: SI,
          innerRef: fI,
          tabsRef: GI,
          mountedCount: hI,
          lastMounted: dI ? BI[hI - 1] : null,
          placeFocused: II => {
            const LI = document.activeElement,
              eI = wI.current,
              AI = null === eI ? null : II.querySelector(`[data-lobby-manage-row="${CSS.escape(eI.name)}"]`);
            return !!(LI instanceof HTMLElement && null !== AI && void 0 !== AI && AI.contains(LI)) && (LI.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        UI = II => {
          (0, XI.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: II
          }), mI.jumpTo(II)
        };
      (0, AI.useLayoutEffect)((() => {
        null !== KI && aI.includes(KI.page) && UI(KI.page)
      }), [null === KI || void 0 === KI ? void 0 : KI.seq]);
      const {
        onFocused: sI
      } = II, {
        placeHeld: WI
      } = mI, FI = (0, AI.useCallback)((II => {
        WI(), sI(II)
      }), [sI]);
      return (0, lI.jsx)(TL.b, {
        children: (0, lI.jsxs)("div", {
          ref: SI,
          className: "LobbyManage",
          ...mI.scrollerProps,
          children: [aI.length > 1 && (0, lI.jsx)(yL.e, {
            tabs: aI.map((II => ({
              value: II,
              icon: cL[II].icon,
              label: eI(cL[II].title)
            }))),
            value: mI.lit,
            ariaLabel: eI("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: UI,
            rowRef: GI
          }), (0, lI.jsx)(TI.d, {}), (0, lI.jsx)("div", {
            ref: fI,
            className: uI()("ScrollSections", {
              Staging: dI
            }),
            children: aI.filter((II => zI.has(II))).map((LI => (0, lI.jsx)(HL, {
              sectionRef: mI.sectionRef(LI),
              held: LI === mI.held,
              heading: aI.length > 1 && (0, lI.jsx)(hL, {
                page: LI
              }),
              children: (0, lI.jsx)(BL, {
                page: LI,
                manage: II.manage,
                leaderboard: II.leaderboard,
                focusRequest: II.focusRequest,
                onFocused: FI,
                ruleRowsShown: "rules" === LI ? CI : 1 / 0
              })
            }, LI)))
          })]
        })
      })
    }

    function zL(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
        page: II.page,
        seq: II.seq
      }
    }

    function dL(II) {
      let {
        leaderboard: LI
      } = II;
      const eI = (0, fI.b)(),
        GI = (0, SI.e)((0, aI.c)()),
        uI = (0, KI.k)(),
        [yI, TI] = (0, AI.useState)((() => zL(uI))),
        [HI, vI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        null === uI && (0, XI.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, AI.useEffect)((() => {
        null !== uI && (TI((II => (null === II || void 0 === II ? void 0 : II.seq) === uI.seq ? II : zL(uI))), void 0 !== uI.focusName && "players" === uI.page ? vI({
          name: uI.focusName,
          seq: uI.seq
        }) : (0, KI.h)(uI.seq))
      }), [null === uI || void 0 === uI ? void 0 : uI.seq]), null === eI ? null : (0, lI.jsx)(pL, {
        pages: (0, SI.d)(eI.state, GI),
        manage: eI,
        leaderboard: LI,
        focusRequest: HI,
        onFocused: KI.h,
        landing: yI
      })
    }
  },
  42184: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => fI
    });
    var AI = eI(1887),
      XI = eI(2562),
      aI = eI(2532);
    const KI = 1e4;
    let SI = 0;

    function fI(II) {
      const LI = ++SI;
      return new Promise((eI => {
        const SI = LI => {
            fI(), clearTimeout(GI), !1 === (null === LI || void 0 === LI ? void 0 : LI.ok) && (0, AI.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: II.type
            }), eI(LI)
          },
          fI = XI.c.subscribe("lobbyManage", (II => {
            const eI = function(II, LI) {
              var eI;
              return null !== (eI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === LI))) && void 0 !== eI ? eI : null
            }(II, LI);
            null !== eI && SI(eI)
          })),
          GI = setTimeout((() => {
            SI(null)
          }), KI);
        aI.gameBridge.send("lobbyManage", {
          ...II,
          requestId: LI
        })
      }))
    }
    const GI = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class uI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fI;
        this.onChange = II, this.sendAction = LI, this.pending = new Map, this.statuses = new Map
      }
      send(II, LI, eI) {
        var AI;
        return this.statuses.delete(LI), this.pending.set(LI, (null !== (AI = this.pending.get(LI)) && void 0 !== AI ? AI : 0) + 1), this.sendAction(II).then((II => {
          var AI;
          const XI = null !== II && void 0 !== II ? II : {
              requestId: -1,
              ok: !1,
              message: GI
            },
            aI = (null !== (AI = this.pending.get(LI)) && void 0 !== AI ? AI : 1) - 1;
          aI > 0 ? this.pending.set(LI, aI) : this.pending.delete(LI);
          const KI = !XI.ok || XI.message.length > 0 ? XI.message : null === eI ? null : [eI];
          return null !== KI && this.statuses.set(LI, {
            ok: XI.ok,
            text: KI,
            until: Date.now() + 4e3
          }), this.onChange(), XI
        }))
      }
      show(II, LI) {
        this.statuses.set(II, {
          ...LI,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(II) {
        for (const [LI, eI] of this.statuses) eI.until <= II && this.statuses.delete(LI)
      }
      nextDeadline() {
        let II = null;
        for (const eI of this.statuses.values()) {
          var LI;
          II = Math.min(null !== (LI = II) && void 0 !== LI ? LI : 1 / 0, eI.until)
        }
        return II
      }
      statusOf(II, LI) {
        const eI = this.statuses.get(II);
        return !eI || eI.until <= LI ? null : {
          ok: eI.ok,
          text: eI.text
        }
      }
      isPending(II) {
        return this.pending.has(II)
      }
    }
  },
  42708: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => KI
    });
    var AI = eI(441),
      XI = eI(1438);

    function aI(II, LI, eI) {
      return LI.map((LI => {
        if ("string" === typeof LI) return LI;
        const AI = "str" in LI ? LI.str : LI;
        return "string" === typeof AI ? AI : "entityName" in AI ? AI.entityName : "translationKey" in AI ? II(AI.translationKey, (0, XI.s)(AI.params, eI)) : ""
      })).join("")
    }

    function KI(II, LI, eI, aI, KI) {
      return KI - aI < 6e4 ? II(`${eI}JustNow`) : II(eI, {
        time: (0, AI.Y)((0, XI.o)(LI, eI), aI, KI)
      })
    }
  },
  42190: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      g: () => yI,
      i: () => uI,
      m: () => GI,
      o: () => KI,
      s: () => AI,
      v: () => aI
    });
    const AI = 2;

    function XI(II, LI, eI) {
      const AI = II.filter((II => II.name !== LI)),
        XI = AI.filter((II => "none" === II.role)).sort(((II, LI) => LI.at - II.at)),
        aI = AI.filter((II => "none" !== II.role)).sort(((II, LI) => eI.indexOf(II.role) - eI.indexOf(LI.role) || LI.at - II.at));
      return [...II.some((II => II.name === LI)) && null !== LI ? [LI] : [], ...[...XI, ...aI].map((II => II.name))]
    }

    function aI(II, LI) {
      const eI = II.banned.map((II => II.name)),
        AI = new Set(eI);
      return {
        here: XI(II.here, LI, II.roles.map((II => II.role))),
        away: II.away.filter((II => !AI.has(II.name))).map((II => II.name)),
        banned: eI
      }
    }

    function KI(II, LI, eI) {
      const AI = new Set([...II.here, ...II.away, ...II.banned]),
        XI = aI(LI, eI),
        KI = LI => {
          const eI = XI[LI].filter((II => !AI.has(II)));
          for (const II of eI) AI.add(II);
          return [...II[LI], ...eI]
        };
      return {
        here: KI("here"),
        away: KI("away"),
        banned: KI("banned")
      }
    }

    function SI(II, LI) {
      const eI = II.here.find((II => II.name === LI));
      if (eI) return {
        section: "here",
        player: eI
      };
      const AI = II.banned.find((II => II.name === LI));
      if (AI) return {
        section: "banned",
        bannedAt: AI.at
      };
      const XI = II.away.find((II => II.name === LI));
      return XI ? {
        section: "away",
        player: XI
      } : {
        section: "gone"
      }
    }
    const fI = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function GI(II) {
      const LI = II.can.roles.filter((LI => "none" !== LI || "none" !== II.role));
      return LI.some((LI => LI !== II.role)) ? LI : []
    }

    function uI(II, LI) {
      if ("banned" === II.section) return {
        ...fI,
        unban: !0
      };
      if ("gone" === II.section) return fI;
      const {
        player: eI
      } = II, AI = "here" === II.section, XI = GI(eI), aI = AI && LI && null !== eI.gamemode && eI.can.gamemode;
      return {
        gamemode: aI,
        roles: XI,
        fixedRole: 0 !== XI.length || "none" === eI.role && !aI ? null : eI.role,
        kick: AI && eI.can.kick,
        ban: eI.can.ban,
        unban: !1
      }
    }

    function yI(II, LI) {
      return II.here.filter((II => II.name !== LI && "none" === II.role && II.can.kick)).length
    }
  },
  42553: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      f: () => SI
    });
    var AI = eI(73),
      XI = eI(4126),
      aI = eI(42184);

    function KI() {
      const II = (0, XI.j)("lobbyManage"),
        [LI, eI] = (0, AI.useReducer)((II => II + 1), 0),
        [KI] = (0, AI.useState)((() => new aI.e(eI)));
      return (0, AI.useEffect)((() => {
        const II = KI.nextDeadline();
        if (null === II) return;
        const LI = setTimeout((() => {
          KI.expire(Date.now()), eI()
        }), Math.max(0, II - Date.now()));
        return () => {
          clearTimeout(LI)
        }
      })), (0, AI.useMemo)((() => null === II ? null : {
        state: II,
        send: (II, LI, AI) => {
          const XI = KI.send(II, LI, null !== AI && void 0 !== AI ? AI : null);
          return eI(), XI
        },
        statusOf: II => KI.statusOf(II, Date.now()),
        showStatus: (II, LI) => {
          KI.show(II, LI)
        },
        isPending: II => KI.isPending(II)
      }), [II, LI, KI])
    }

    function SI() {
      const [II, LI] = (0, AI.useState)(new Map);
      return {
        get: LI => II.get(LI),
        hold: (0, AI.useCallback)(((II, eI, AI) => {
          LI((LI => new Map(LI).set(II, eI))), AI.then((() => {
            LI((LI => {
              const eI = new Map(LI);
              return eI.delete(II), eI
            }))
          }))
        }), [])
      }
    }
  },
  44467: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(73);

    function XI(II) {
      let {
        pages: LI,
        bodyRef: eI,
        innerRef: XI,
        tabsRef: aI,
        mountedCount: KI,
        lastMounted: SI,
        placeFocused: fI
      } = II;
      const GI = (0, AI.useRef)(new Map),
        [uI, yI] = (0, AI.useState)(null),
        TI = (0, AI.useRef)(uI),
        HI = (0, AI.useRef)(0),
        [vI, cI] = (0, AI.useState)(LI[0]),
        JI = null !== uI && void 0 !== uI ? uI : LI.includes(vI) ? vI : LI[0],
        BI = (0, AI.useRef)(fI);
      BI.current = fI;
      const hI = II => {
          TI.current = II, yI(II)
        },
        pI = II => {
          var LI;
          const AI = eI.current,
            XI = GI.current.get(II);
          void 0 !== XI && (!0 !== (null === (LI = BI.current) || void 0 === LI ? void 0 : LI.call(BI, XI)) && (null === XI.previousElementSibling ? AI.scrollTop = 0 : XI.scrollIntoView({
            block: "start"
          })), HI.current = AI.scrollTop)
        },
        zI = () => {
          null !== TI.current && pI(TI.current)
        },
        dI = () => {
          const II = eI.current,
            AI = II.getBoundingClientRect().top,
            XI = LI.map((II => {
              var LI, eI;
              return (null !== (LI = null === (eI = GI.current.get(II)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().top) && void 0 !== LI ? LI : 1 / 0) - AI
            })),
            aI = null === SI && II.scrollTop + II.clientHeight >= II.scrollHeight - 1;
          cI(LI[function(II, LI) {
            if (LI) return II.length - 1;
            const eI = II.findLastIndex((II => II <= 1));
            return Math.max(0, eI)
          }(XI, aI)])
        },
        CI = () => {
          null !== TI.current && (hI(null), dI())
        };
      (0, AI.useLayoutEffect)((() => {
        null === TI.current || LI.includes(TI.current) || CI()
      })), (0, AI.useLayoutEffect)((() => {
        const II = TI.current;
        null !== II && (null === SI || LI.indexOf(SI) < LI.indexOf(II)) && pI(II)
      }), [KI]), (0, AI.useEffect)((() => {
        const II = new ResizeObserver(zI);
        return II.observe(eI.current), II.observe(XI.current), () => {
          II.disconnect()
        }
      }), []);
      const wI = (0, AI.useRef)(new Map);
      return {
        lit: JI,
        held: uI,
        jumpTo: II => {
          hI(II), pI(II)
        },
        placeHeld: zI,
        sectionRef: II => {
          let LI = wI.current.get(II);
          return void 0 === LI && (LI = LI => {
            LI ? GI.current.set(II, LI) : GI.current.delete(II)
          }, wI.current.set(II, LI)), LI
        },
        scrollerProps: {
          onScroll: () => {
            null === TI.current ? dI() : Math.abs(eI.current.scrollTop - HI.current) > 1 && CI()
          },
          onClick: II => {
            var LI;
            null !== (LI = aI.current) && void 0 !== LI && LI.contains(II.target) || CI()
          },
          onFocus: II => {
            var LI;
            const eI = null === TI.current ? null : GI.current.get(TI.current);
            !eI || eI.contains(II.target) || null !== (LI = aI.current) && void 0 !== LI && LI.contains(II.target) || CI()
          }
        }
      }
    }
  },
  42467: (II, LI, eI) => {
    eI.d(LI, {
      d: () => yI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(2203),
      SI = eI(1853),
      fI = eI(1864),
      GI = eI(1771),
      uI = eI(1336);

    function yI(II) {
      let {
        label: LI,
        icon: eI,
        placeholder: XI,
        onSubmit: yI
      } = II;
      const TI = (0, AI.useRef)(null),
        [HI, vI] = (0, AI.useState)(""),
        [cI, JI] = (0, AI.useState)("Enter"),
        [BI, hI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        if ("Success" !== cI && "Error" !== cI) return;
        const II = setTimeout((() => {
          "Success" === cI && TI.current && (TI.current.value = "", vI("")), JI("Enter")
        }), "Success" === cI ? 1e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [cI]);
      const pI = () => {
        const II = HI.trim();
        "" !== II && "Enter" === cI && (JI("Loading"), yI(II).then((II => {
          TI.current && ("error" in II ? null === II.error ? JI("Enter") : (hI(II.error), JI("Error")) : JI("Success"))
        })))
      };
      return (0, uI.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: II => {
          II.target === TI.current && "Escape" !== II.key && II.stopPropagation()
        },
        children: [(0, uI.jsxs)("div", {
          className: aI()("AddFriendBodyOverlay", `AddFriendBodyOverlay${cI}`),
          children: ["Loading" === cI && (0, uI.jsx)(fI.e, {}), "Success" === cI && (0, uI.jsx)(GI.d, {
            name: "check"
          }), "Error" === cI && BI]
        }), (0, uI.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, uI.jsx)(KI.c, {
            className: "PlayerSearchInput",
            domRef: TI,
            maxLength: 32,
            placeholderText: XI,
            ariaLabel: XI,
            stopPropagation: !1,
            onValueChange: II => {
              vI(II)
            },
            onEnter: pI
          }), (0, uI.jsxs)(SI.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== cI || "" === HI.trim(),
            onClick: pI,
            children: [(0, uI.jsx)(GI.d, {
              name: eI
            }), " ", LI]
          })]
        })]
      })
    }
  },
  42445: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(1336);
    const GI = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      uI = ["unlisted", "public", "whitelist", "private"];

    function yI(II) {
      let {
        visibility: LI,
        onPick: eI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), yI = (0, AI.useRef)([]);
      return (0, fI.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": XI("worldSocial:whoCanJoin"),
        children: uI.map(((II, AI) => {
          const KI = II === LI;
          return (0, fI.jsxs)("button", {
            ref: II => {
              yI.current[AI] = II
            },
            type: "button",
            className: aI()("WorldSocialTile", {
              WorldSocialTileSelected: KI
            }),
            "aria-pressed": KI,
            tabIndex: KI ? 0 : -1,
            onKeyDown: II => {
              ((II, LI) => {
                const eI = "ArrowRight" === II.key || "ArrowDown" === II.key ? 1 : "ArrowLeft" === II.key || "ArrowUp" === II.key ? -1 : 0;
                var AI;
                0 !== eI && (II.preventDefault(), null === (AI = yI.current[(LI + eI + uI.length) % uI.length]) || void 0 === AI || AI.focus())
              })(II, AI)
            },
            onClick: () => {
              eI(II)
            },
            children: [(0, fI.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, fI.jsx)(SI.d, {
                name: GI[II]
              })
            }), (0, fI.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, fI.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: XI(`worldSocial:${II}`)
              }), (0, fI.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: XI(`worldSocial:${II}Description`)
              })]
            })]
          }, II)
        }))
      })
    }
  },
  42461: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI
    });
    var AI = eI(1438),
      XI = eI(5274),
      aI = eI(6636),
      KI = eI(1336);

    function SI(II) {
      let {
        gy: LI,
        children: eI,
        ...SI
      } = II;
      const {
        t: fI
      } = (0, AI.C)();
      return (0, KI.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          LI.onChange(!LI.on)
        },
        children: (0, KI.jsx)(XI.c, {
          ...SI,
          opensProfileCard: !1,
          children: (0, KI.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: II => {
              II.stopPropagation()
            },
            children: [eI, (0, KI.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, KI.jsx)(aI.e, {
                checked: LI.on,
                disabled: !1,
                ariaLabel: fI("worldSocial:letJoin", {
                  playerName: SI.playerSocialPreview.name
                }),
                onChange: II => {
                  LI.onChange(II.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42443: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(2120),
      fI = eI(121),
      GI = eI(26),
      uI = eI(1887),
      yI = eI(5322),
      TI = eI(6539),
      HI = eI(39065),
      vI = eI(1853),
      cI = eI(1771),
      JI = eI(1533),
      BI = eI(1336);

    function hI(II) {
      let {
        worldCode: LI,
        message: eI,
        discordInvite: XI,
        pending: hI
      } = II;
      const {
        t: pI
      } = (0, KI.C)(), {
        isTouchScreen: zI
      } = (0, GI.n)(["isTouchScreen"]), [dI] = (0, AI.useState)(zI), CI = fI.featureFlags.canUseInviteLinks || (0, yI.d)(), wI = (0, HI.i)(CI && null === eI), [mI, UI] = (0, yI.i)(), sI = (0, AI.useRef)(null);
      if (null !== eI) return (0, BI.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, BI.jsx)(cI.d, {
          name: "lock"
        }), (0, BI.jsx)("span", {
          children: eI
        })]
      });
      const WI = CI ? wI : LI,
        FI = dI && CI && (0, yI.e)(),
        lI = II => {
          null !== WI && (0, yI.g)(WI, {
            useShareSheet: II,
            shareText: pI("socialBar:worldLinkShareText"),
            onOutcome: II => {
              if ((0, uI.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== II || CI ? II : "code"
                }), "copied" === II) UI();
              else if ("failed" === II) {
                var LI;
                null === (LI = sI.current) || void 0 === LI || LI.focus(), SI.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, BI.jsxs)("div", {
        className: aI()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: FI
        }),
        children: [!CI && (0, BI.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: pI("worldSocial:worldCode")
        }), (0, BI.jsx)(JI.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: sI,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== WI && void 0 !== WI ? WI : "",
          "aria-label": pI(CI ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, BI.jsxs)(vI.f, {
          className: "WorldSocialCopy",
          disabled: hI || null === WI,
          onClick: () => {
            lI(!1)
          },
          children: [(0, BI.jsx)(cI.d, {
            name: mI ? "check" : "copy"
          }), " ", pI(mI ? "general:copied" : "general:copy")]
        }), XI && (0, BI.jsxs)(vI.f, {
          className: "WorldSocialCopy",
          disabled: hI,
          onClick: TI.openDiscordInvite,
          children: [(0, BI.jsx)(cI.d, {
            name: "user-plus"
          }), " ", pI("general:invite")]
        }), FI && (0, BI.jsxs)(vI.f, {
          className: "WorldSocialShare",
          disabled: hI || null === WI,
          onClick: () => {
            lI(!0)
          },
          children: [(0, BI.jsx)(cI.d, {
            name: "up-from-bracket"
          }), " ", pI("worldSocial:share")]
        })]
      })
    }
  },
  42452: (II, LI, eI) => {
    eI.d(LI, {
      e: () => HI,
      i: () => TI,
      l: () => yI
    });
    var AI = eI(703),
      XI = eI(1438),
      aI = eI(2102),
      KI = eI(5274),
      SI = eI(4810),
      fI = eI(1853),
      GI = eI(42461),
      uI = eI(1336);

    function yI(II, LI) {
      var eI;
      return {
        isError: !1,
        name: II,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== LI && void 0 !== LI ? LI : {},
        nameColour: null !== (eI = null === LI || void 0 === LI ? void 0 : LI.nameColour) && void 0 !== eI ? eI : AI.c,
        location: {
          status: "offline"
        }
      }
    }

    function TI(II) {
      let {
        player: LI,
        isFriend: eI = !1,
        status: AI,
        showLocation: fI = void 0 === AI,
        gy: yI,
        onSendFriendRequest: TI,
        actions: HI,
        zIndex: vI
      } = II;
      const {
        t: cI
      } = (0, XI.C)();
      let JI = AI;
      null !== yI && void 0 !== yI && yI.on && (JI = (0, uI.jsxs)(uI.Fragment, {
        children: [null !== AI && void 0 !== AI ? AI : (0, uI.jsx)(SI.d, {
          socialPreview: LI
        }), (0, uI.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", cI("worldSocial:canJoin")]
        })]
      }));
      const BI = {
        playerSocialPreview: LI,
        isFriend: eI,
        hideFriendBadge: !0,
        onFriendRemoved: eI ? II => {
          aI.d.removeFriendFromState(II)
        } : void 0,
        status: JI,
        showLocation: fI,
        onSendFriendRequest: TI,
        zIndex: vI
      };
      return yI ? (0, uI.jsx)(GI.c, {
        ...BI,
        gy: yI,
        children: HI
      }) : (0, uI.jsx)(KI.c, {
        ...BI,
        opensProfileCard: !1,
        children: HI || void 0
      })
    }

    function HI(II) {
      let {
        row: LI,
        gy: eI,
        canInvite: AI,
        pending: aI,
        invited: KI,
        onInvite: SI,
        zIndex: GI
      } = II;
      const {
        t: yI
      } = (0, XI.C)(), HI = "online" === LI.place ? fI.f : fI.g;
      return (0, uI.jsx)(TI, {
        player: LI.friend,
        isFriend: !0,
        status: "here" === LI.place ? yI("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        gy: eI,
        zIndex: GI,
        actions: AI && (0, uI.jsx)(HI, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: aI || KI,
          onClick: SI,
          ariaLabel: `${yI("worldSocial:invite")} ${LI.friend.name}`,
          children: yI(KI ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42428: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI,
      e: () => fI,
      g: () => HI
    });
    var AI = eI(73),
      XI = eI(3015),
      aI = eI(2562),
      KI = eI(1374),
      SI = eI(2120);

    function fI(II) {
      const LI = {
        lobbyName: II,
        answer: null,
        response: XI.e.getSocialSettings(II)
      };
      return LI.response.then((II => {
        LI.answer = II
      })), LI
    }
    const GI = new Map;

    function uI(II) {
      GI.set(II.lobbyName, II)
    }
    const yI = new Map;

    function TI() {
      var II, LI;
      return null !== (II = null === (LI = KI.userContextManager.peekCurrentUserContextOwner()) || void 0 === LI ? void 0 : LI.whamm) && void 0 !== II ? II : null
    }

    function HI(II) {
      const [LI] = (0, AI.useState)((() => function(II) {
        var LI;
        const eI = null !== (LI = GI.get(II)) && void 0 !== LI ? LI : null;
        return null !== eI && void 0 !== eI && eI.answer && "error" in eI.answer ? null : eI
      }(II))), [eI] = (0, AI.useState)((() => function(II, LI) {
        if (null !== LI && void 0 !== LI && LI.answer && "settings" in LI.answer) return {
          settings: LI.answer.settings,
          cached: !1
        };
        const eI = function(II) {
          var LI;
          if (!II) return null;
          const eI = "owner" === II.you.role || "coOwner" === II.you.role;
          return {
            visibility: II.visibility,
            canManage: eI,
            whitelist: eI ? [...null !== (LI = II.whitelist) && void 0 !== LI ? LI : []] : []
          }
        }(aI.c.get("lobbyManage"));
        if (eI) return {
          settings: eI,
          cached: !1
        };
        const AI = yI.get(II),
          XI = TI(),
          KI = AI && null !== XI && AI.account === XI && !AI.settings.canManage ? AI.settings : null;
        return {
          settings: KI,
          cached: null !== KI
        }
      }(II, LI))), [KI, fI] = (0, AI.useState)(eI.settings), [uI, HI] = (0, AI.useState)(null === eI.settings || eI.cached), [vI, cI] = (0, AI.useState)(!0), JI = (0, AI.useRef)(KI);
      JI.current = KI;
      const BI = (0, AI.useRef)(eI.cached),
        hI = (0, AI.useRef)(0),
        pI = (0, AI.useRef)(0),
        zI = (0, AI.useRef)(!1),
        dI = (0, AI.useRef)(!0),
        CI = (0, AI.useCallback)(((LI, eI) => {
          BI.current = !1, null !== eI && eI === TI() && yI.set(II, {
            account: eI,
            settings: LI
          })
        }), [II]),
        wI = (0, AI.useCallback)((async LI => {
          const eI = ++hI.current,
            AI = TI(),
            aI = await (null !== LI && void 0 !== LI ? LI : XI.e.getSocialSettings(II));
          dI.current && eI === hI.current && (cI(!1), HI(!1), "error" in aI ? BI.current && (BI.current = !1, yI.delete(II), JI.current = null, fI(null)) : (CI(aI.settings, AI), fI(aI.settings)))
        }), [II, CI]),
        mI = (0, AI.useCallback)((() => {
          cI(!0), wI()
        }), [wI]),
        UI = (0, AI.useCallback)((() => {
          pI.current > 0 ? zI.current = !0 : wI()
        }), [wI]);
      (0, AI.useEffect)((() => (dI.current = !0, GI.delete(II), cI(!0), wI(null === LI || void 0 === LI ? void 0 : LI.response), () => {
        dI.current = !1
      })), [wI, II, LI]);
      const sI = II => {
        hI.current++, BI.current = !1, cI(!1), HI(!1), JI.current = II, fI(II)
      };
      return {
        settings: KI,
        unconfirmed: uI,
        loading: vI,
        retry: mI,
        refresh: UI,
        change: async function(LI, eI) {
          let {
            quiet: AI = !1,
            onAnswer: aI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const KI = JI.current;
          if (null === KI) return !1;
          const fI = TI();
          sI(eI(KI)), pI.current > 0 && (zI.current = !0), pI.current++;
          const GI = await XI.e.setSocialSettings(II, LI);
          pI.current--;
          const uI = !("error" in GI);
          if (!dI.current) return uI;
          if (null === aI || void 0 === aI || aI(GI), AI);
          else if ("error" in GI) SI.i.showMessage({
            translationKey: GI.error
          });
          else
            for (const II of GI.notFound) SI.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: II
              }
            });
          if (pI.current > 0) return uI;
          const yI = zI.current;
          return zI.current = !1, !yI && "settings" in GI ? (CI(GI.settings, fI), sI(GI.settings)) : (yI || sI(KI), wI()), uI
        }
      }
    }
  },
  42437: (II, LI, eI) => {
    function AI(II, LI) {
      const eI = LI.toLowerCase();
      for (const AI of II)
        if (AI.toLowerCase() === eI) return !0;
      return !1
    }

    function XI(II, LI, eI) {
      const XI = [],
        aI = [],
        KI = [];
      for (const SI of II) !SI.isError && SI.name && ("inGame" === SI.location.status && SI.location.inLobbyName === LI || AI(eI, SI.name) ? aI.push({
        friend: SI,
        place: "here"
      }) : "offline" === SI.location.status ? KI.push({
        friend: SI,
        place: "offline"
      }) : XI.push({
        friend: SI,
        place: "online"
      }));
      return [...XI, ...aI, ...KI]
    }

    function aI(II, LI, eI) {
      const XI = [],
        aI = II.flatMap((II => "here" === II.place ? [II.friend.name] : []));
      for (const KI of [...aI, ...LI]) AI(XI, KI) || AI(eI, KI) || XI.push(KI);
      return XI
    }

    function KI(II, LI) {
      return null === II || void 0 === II || !II.canManage || AI(II.whitelist, LI) ? "none" : "whitelist" === II.visibility ? "required" : "quiet"
    }

    function SI(II) {
      if (null === II) return !0;
      const {
        visibility: LI
      } = II;
      return "public" === LI || "unlisted" === LI || "whitelist" === LI && II.canManage
    }

    function fI(II, LI, eI) {
      if (eI) {
        const eI = LI.filter((LI => !AI(II.whitelist, LI)));
        return {
          ...II,
          whitelist: [...II.whitelist, ...eI]
        }
      }
      return {
        ...II,
        whitelist: II.whitelist.filter((II => !AI(LI, II)))
      }
    }

    function GI(II, LI) {
      const eI = [];
      for (let AI = 0; AI < II.length; AI += LI) eI.push(II.slice(AI, AI + LI));
      return eI
    }
    eI.d(LI, {
      c: () => SI,
      g: () => aI,
      h: () => XI,
      l: () => AI,
      n: () => GI,
      r: () => KI,
      v: () => fI
    })
  },
  42712: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    var AI = eI(73),
      XI = eI(4126);

    function aI() {
      const II = (0, XI.j)("lobbyLeaderboardInfo");
      return (0, AI.useMemo)((() => function(II) {
        if (null === II) return null;
        const LI = Object.entries(II),
          eI = LI.filter((II => {
            let [, LI] = II;
            return void 0 !== LI
          }));
        if (eI.length === LI.length) return II;
        const AI = Object.fromEntries(eI),
          XI = Object.keys(II).filter((II => !Object.hasOwn(AI, II)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${XI.join(", ")}`), AI
      }(II)), [II])
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);